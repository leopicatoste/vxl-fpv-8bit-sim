import * as THREE from 'three';
import { GogglesRfMode } from '../physics/AeroPhysicsEngine';

export type RetroMode = 'medium' | 'pure8bit' | 'crisp';

/**
 * Upgraded 8-Bit Retro Post-Processing Pipeline:
 * - Nearest-neighbor low/med/HD pixel buffer + 4x4 Bayer ordered dithering
 * - Selective 8-Bit Emissive Bloom (makes Neon Night, Sunset, Gates, Afterburner & Lasers glow!)
 * - Authentic FPV Goggles RF Modes:
 *   * Clean: razor-sharp 8-bit
 *   * Analog 5.8GHz: subtle CRT barrel lens, chromatic aberration, rolling static bars & RF snow
 *   * Digital HD (O3): Focus-Mode peripheral macroblock pixelation when bitrate drops
 */
export class RetroPostPipeline {
  private renderTarget: THREE.WebGLRenderTarget;
  private postScene: THREE.Scene;
  private postCamera: THREE.OrthographicCamera;
  private postMaterial: THREE.ShaderMaterial;
  private mode: RetroMode = 'medium';
  private width = window.innerWidth;
  private height = window.innerHeight;

  constructor() {
    this.renderTarget = new THREE.WebGLRenderTarget(640, 360, {
      minFilter: THREE.NearestFilter,
      magFilter: THREE.NearestFilter,
      type: THREE.UnsignedByteType,
      depthBuffer: true,
    });

    this.postCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    this.postScene = new THREE.Scene();

    this.postMaterial = new THREE.ShaderMaterial({
      uniforms: {
        tDiffuse: { value: this.renderTarget.texture },
        uResolution: { value: new THREE.Vector2(640, 360) },
        uColorSteps: { value: 38.0 },
        uDitherStrength: { value: 0.24 },
        uBloomStrength: { value: 0.22 },
        uBloomThreshold: { value: 0.72 },
        uTime: { value: 0.0 },
        uRfMode: { value: 0 }, // 0=clean, 1=analog, 2=digital
        uRfGlitch: { value: 0.0 },
        uRainLevel: { value: 0.0 },
      },
      vertexShader: /* glsl */ `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = vec4(position.xy, 0.0, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform sampler2D tDiffuse;
        uniform vec2 uResolution;
        uniform float uColorSteps;
        uniform float uDitherStrength;
        uniform float uBloomStrength;
        uniform float uBloomThreshold;
        uniform float uTime;
        uniform int uRfMode;
        uniform float uRfGlitch;
        uniform float uRainLevel;
        varying vec2 vUv;

        float hash12(vec2 p) {
          vec3 p3 = fract(vec3(p.xyx) * 0.1031);
          p3 += dot(p3, p3.yzx + 33.33);
          return fract((p3.x + p3.y) * p3.z);
        }

        float bayer4x4(vec2 pos) {
          int x = int(mod(pos.x, 4.0));
          int y = int(mod(pos.y, 4.0));
          int index = x + y * 4;
          float m[16];
          m[0] = 0.0;  m[1] = 8.0;  m[2] = 2.0;  m[3] = 10.0;
          m[4] = 12.0; m[5] = 4.0;  m[6] = 14.0; m[7] = 6.0;
          m[8] = 3.0;  m[9] = 11.0; m[10] = 1.0; m[11] = 9.0;
          m[12] = 15.0; m[13] = 7.0; m[14] = 13.0; m[15] = 5.0;
          for (int i = 0; i < 16; i++) {
            if (i == index) return (m[i] / 16.0) - 0.5;
          }
          return 0.0;
        }

        vec3 linearToSrgbCrisp(vec3 x) {
          vec3 exposed = x * 1.18;
          vec3 mapped = (exposed * (2.51 * exposed + 0.03)) / (exposed * (2.43 * exposed + 0.59) + 0.14);
          mapped = clamp(mapped, 0.0, 1.0);
          return pow(mapped, vec3(1.0 / 2.2));
        }

        vec3 sampleBloom(vec2 uv) {
          vec2 texel = 2.6 / uResolution;
          vec3 acc = vec3(0.0);
          vec2 offs[8];
          offs[0] = vec2(texel.x, 0.0);
          offs[1] = vec2(-texel.x, 0.0);
          offs[2] = vec2(0.0, texel.y);
          offs[3] = vec2(0.0, -texel.y);
          offs[4] = vec2(texel.x, texel.y) * 1.6;
          offs[5] = vec2(-texel.x, texel.y) * 1.6;
          offs[6] = vec2(texel.x, -texel.y) * 1.6;
          offs[7] = vec2(-texel.x, -texel.y) * 1.6;
          for (int i = 0; i < 8; i++) {
            vec3 c = linearToSrgbCrisp(texture2D(tDiffuse, clamp(uv + offs[i], 0.001, 0.999)).rgb);
            float lum = max(c.r, max(c.g, c.b));
            acc += c * smoothstep(uBloomThreshold, 1.0, lum);
          }
          return acc * (0.125 * uBloomStrength);
        }

        void main() {
          vec2 uv = vUv;

          // Animated FPV Lens Raindrops sliding down the camera glass during Storm!
          if (uRainLevel > 0.02) {
            vec2 grid = vec2(12.0, 7.0);
            vec2 gv = uv * grid;
            float colId = floor(gv.x);
            gv.y += uTime * (0.55 + fract(sin(colId * 91.7) * 43758.5) * 0.65);
            vec2 cell = fract(gv) - 0.5;
            float dropDist = length(cell * vec2(1.0, 1.5));
            float dropMask = smoothstep(0.22, 0.06, dropDist) * step(0.55, hash12(vec2(colId, floor(gv.y))));
            uv += cell * dropMask * 0.045 * uRainLevel;
          }

          // Analog 5.8 GHz Goggles: subtle CRT barrel distortion + horizontal sync wobble
          if (uRfMode == 1) {
            vec2 centered = uv - 0.5;
            float r2 = dot(centered, centered);
            uv = 0.5 + centered * (1.0 + 0.14 * r2);
            if (uRfGlitch > 0.04) {
              float tearLine = step(0.86 - uRfGlitch * 0.35, hash12(vec2(floor(uv.y * 90.0), floor(uTime * 24.0))));
              uv.x += tearLine * (hash12(vec2(uv.y, uTime)) - 0.5) * 0.06 * uRfGlitch;
            }
          }

          // Digital HD Goggles Focus Mode: macroblock edge pixelation when signal drops
          if (uRfMode == 2 && uRfGlitch > 0.08) {
            float edgeDist = length((uv - 0.5) * vec2(1.4, 1.1));
            float focusMask = smoothstep(0.32, 0.85, edgeDist);
            float blockScale = mix(1.0, 1.0 + uRfGlitch * 14.0, focusMask);
            vec2 blockRes = max(vec2(24.0), uResolution / blockScale);
            uv = (floor(uv * blockRes) + 0.5) / blockRes;
          }

          vec2 safeUv = clamp(uv, 0.001, 0.999);
          vec3 linearCol;
          if (uRfMode == 1) {
            float ca = 0.0022 + uRfGlitch * 0.006;
            linearCol.r = texture2D(tDiffuse, clamp(safeUv + vec2(ca, 0.0), 0.001, 0.999)).r;
            linearCol.g = texture2D(tDiffuse, safeUv).g;
            linearCol.b = texture2D(tDiffuse, clamp(safeUv - vec2(ca, 0.0), 0.001, 0.999)).b;
          } else {
            linearCol = texture2D(tDiffuse, safeUv).rgb;
          }

          vec3 srgb = linearToSrgbCrisp(linearCol);

          // Add selective 8-bit emissive bloom
          if (uBloomStrength > 0.01) {
            srgb += sampleBloom(safeUv);
          }

          // Gentle saturation boost for vibrant arcade 8-bit palette
          float luma = dot(srgb, vec3(0.299, 0.587, 0.114));
          srgb = clamp(mix(vec3(luma), srgb, 1.14), 0.0, 1.0);

          // Analog static snow & rolling interference bar
          if (uRfMode == 1 && uRfGlitch > 0.03) {
            float snow = hash12(floor(safeUv * uResolution) + fract(uTime * 19.0) * 100.0);
            float rollBar = smoothstep(0.92, 1.0, sin(safeUv.y * 14.0 - uTime * 9.0) * 0.5 + 0.5);
            srgb = mix(srgb, vec3(snow), uRfGlitch * (0.28 + rollBar * 0.35));
          }

          // Analog vignette
          if (uRfMode == 1) {
            float vig = 1.0 - dot((vUv - 0.5) * 1.15, (vUv - 0.5) * 1.15);
            srgb *= clamp(vig, 0.52, 1.0);
          }

          vec2 pixelCoord = floor(safeUv * uResolution);
          float dither = bayer4x4(pixelCoord) * (uDitherStrength / uColorSteps);
          vec3 col = clamp(srgb + dither, 0.0, 1.0);
          col = floor(col * uColorSteps + 0.5) / uColorSteps;
          gl_FragColor = vec4(col, 1.0);
        }
      `,
      depthWrite: false,
      depthTest: false,
    });

    const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.postMaterial);
    this.postScene.add(quad);
    this.resize(window.innerWidth, window.innerHeight);
  }

  public setBloomForAtmosphere(isNight: boolean, isSunset: boolean, isStorm = false): void {
    this.postMaterial.uniforms.uRainLevel.value = isStorm ? 1.0 : 0.0;
    if (isNight) {
      this.postMaterial.uniforms.uBloomStrength.value = 0.85;
      this.postMaterial.uniforms.uBloomThreshold.value = 0.54;
    } else if (isSunset) {
      this.postMaterial.uniforms.uBloomStrength.value = 0.48;
      this.postMaterial.uniforms.uBloomThreshold.value = 0.66;
    } else if (isStorm) {
      this.postMaterial.uniforms.uBloomStrength.value = 0.58;
      this.postMaterial.uniforms.uBloomThreshold.value = 0.62;
    } else {
      this.postMaterial.uniforms.uBloomStrength.value = 0.22;
      this.postMaterial.uniforms.uBloomThreshold.value = 0.76;
    }
  }

  public setGogglesRfState(mode: GogglesRfMode, glitchLevel: number, elapsedSec: number): void {
    this.postMaterial.uniforms.uRfMode.value = mode === 'analog' ? 1 : mode === 'digital' ? 2 : 0;
    this.postMaterial.uniforms.uRfGlitch.value = THREE.MathUtils.clamp(glitchLevel, 0, 1);
    this.postMaterial.uniforms.uTime.value = elapsedSec;
  }

  public cycleMode(): RetroMode {
    if (this.mode === 'medium') this.mode = 'pure8bit';
    else if (this.mode === 'pure8bit') this.mode = 'crisp';
    else this.mode = 'medium';

    this.resize(this.width, this.height);
    return this.mode;
  }

  public getModeLabel(): string {
    if (this.mode === 'pure8bit') return '8-Bit: Clásico';
    if (this.mode === 'crisp') return '8-Bit: Nativo HD';
    return '8-Bit: Hi-Res';
  }

  public resize(width: number, height: number): void {
    this.width = Math.max(1, width);
    this.height = Math.max(1, height);

    let pixelScale = 1.45;
    let colorSteps = 38.0;
    let dither = 0.24;

    if (this.mode === 'pure8bit') {
      pixelScale = 2.6;
      colorSteps = 18.0;
      dither = 0.58;
    } else if (this.mode === 'crisp') {
      pixelScale = 1.0;
      colorSteps = 64.0;
      dither = 0.08;
    }

    const rtW = Math.max(360, Math.floor(this.width / pixelScale));
    const rtH = Math.max(202, Math.floor(this.height / pixelScale));

    this.renderTarget.setSize(rtW, rtH);
    this.postMaterial.uniforms.uResolution.value.set(rtW, rtH);
    this.postMaterial.uniforms.uColorSteps.value = colorSteps;
    this.postMaterial.uniforms.uDitherStrength.value = dither;
  }

  public render(renderer: THREE.WebGLRenderer, scene: THREE.Scene, camera: THREE.Camera): void {
    renderer.setRenderTarget(this.renderTarget);
    renderer.clear();
    renderer.render(scene, camera);

    renderer.setRenderTarget(null);
    renderer.render(this.postScene, this.postCamera);
  }
}
