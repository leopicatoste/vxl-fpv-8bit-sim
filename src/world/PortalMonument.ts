import * as THREE from 'three';
import { AabbCollider, PortalTrigger, WorldId } from './WorldTypes';

export interface PortalMonumentConfig {
  id: string;
  targetWorld: WorldId;
  label: string;
  position: THREE.Vector3; // Base center on deck/ground
  rotY: number;            // Opening normal faces local -Z rotated by rotY
  signTexture: THREE.Texture;
  hazardTexture: THREE.Texture;
  primaryColor: number;    // e.g. 0xa855f7 (violet) or 0x38d399 (mint)
  secondaryColor: number;  // e.g. 0x38bdf8 (cyan) or 0xfacc15 (gold)
  beaconHeight?: number;
  withApproachChevrons?: boolean;
}

/**
 * Monumental 8-Bit Sci-Fi Dimensional Portal:
 * - Stepped obsidian/steel dais + 4 plasma energy generator pylons
 * - Massive 24m x 22m chamfered Stargate Arch (18m x 15m clear fly-through opening!)
 * - Dual counter-rotating octagonal voxel energy rings
 * - Custom GLSL swirling pixel-art vortex membrane (double-sided, zero Z-fighting)
 * - Orbiting energy cubes pulled toward the vortex core
 * - Towering translucent sky-beacon beam visible across the entire map
 * - Exact plane-crossing detection (bidirectional, works at 250+ km/h!)
 */
export class PortalMonument {
  public readonly group = new THREE.Group();
  public readonly trigger: PortalTrigger;

  private readonly vortexMat: THREE.ShaderMaterial;
  private readonly outerRing = new THREE.Group();
  private readonly innerRing = new THREE.Group();
  private readonly skyBeamMat: THREE.MeshBasicMaterial;
  private readonly orbitingCubes: { mesh: THREE.Mesh; angle: number; radius: number; speed: number; zOff: number }[] = [];
  private readonly chevronMats: THREE.MeshBasicMaterial[] = [];

  constructor(cfg: PortalMonumentConfig, collidersOut: AabbCollider[]) {
    this.group.position.copy(cfg.position);
    this.group.rotation.y = cfg.rotY;

    const openW = 18.0;
    const openH = 15.0;
    const centerY = 10.2;

    const darkSteel = new THREE.MeshStandardMaterial({ color: 0x1b2232, roughness: 0.45, metalness: 0.45 });
    const midSteel = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.5, metalness: 0.35 });
    const hazardMat = new THREE.MeshStandardMaterial({ map: cfg.hazardTexture, roughness: 0.55 });
    const primMat = new THREE.MeshBasicMaterial({ color: cfg.primaryColor });
    const secMat = new THREE.MeshBasicMaterial({ color: cfg.secondaryColor });
    const goldMat = new THREE.MeshBasicMaterial({ color: 0xfacc15 });
    const signMat = new THREE.MeshBasicMaterial({ map: cfg.signTexture });

    const addLocalBox = (
      lx: number,
      ly: number,
      lz: number,
      w: number,
      h: number,
      d: number,
      mat: THREE.Material,
      solid = false,
      label = 'Marco Portal Dimensional'
    ) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
      m.position.set(lx, ly, lz);
      m.castShadow = solid;
      m.receiveShadow = true;
      this.group.add(m);
      if (solid) {
        // Compute world AABB for rotated local box
        const axisY = new THREE.Vector3(0, 1, 0);
        const worldCenter = new THREE.Vector3(lx, ly, lz).applyAxisAngle(axisY, cfg.rotY).add(cfg.position);
        const cos = Math.abs(Math.cos(cfg.rotY));
        const sin = Math.abs(Math.sin(cfg.rotY));
        const halfX = (w * cos + d * sin) * 0.5;
        const halfZ = (w * sin + d * cos) * 0.5;
        collidersOut.push({
          min: new THREE.Vector3(worldCenter.x - halfX, worldCenter.y - h * 0.5, worldCenter.z - halfZ),
          max: new THREE.Vector3(worldCenter.x + halfX, worldCenter.y + h * 0.5, worldCenter.z + halfZ),
          label,
        });
      }
      return m;
    };

    // 1. Monumental Stepped Dais Platform (flush with ground/deck)
    addLocalBox(0, 0.45, 0, 30.0, 0.9, 22.0, darkSteel, false);
    addLocalBox(0, 1.05, 0, 26.0, 0.5, 16.0, midSteel, false);
    addLocalBox(0, 1.38, -7.8, 25.6, 0.24, 0.8, hazardMat, false);
    addLocalBox(0, 1.38, 7.8, 25.6, 0.24, 0.8, hazardMat, false);
    // Glowing threshold strip right under the portal arch
    addLocalBox(0, 1.42, 0, openW + 2.0, 0.22, 2.2, secMat, false);

    // 2. Massive Stargate Pillars & Chamfered Top Arch (100% clear opening inside x: -9..+9, y: 2.2..17.8!)
    const pillarX = openW * 0.5 + 2.2; // +-11.2m
    addLocalBox(-pillarX, 11.0, 0, 3.6, 20.0, 4.4, darkSteel, true, 'Pilar Izquierdo Portal');
    addLocalBox(pillarX, 11.0, 0, 3.6, 20.0, 4.4, darkSteel, true, 'Pilar Derecho Portal');
    // Armored buttresses
    addLocalBox(-pillarX - 2.4, 5.5, 0, 2.2, 9.0, 6.8, midSteel, true, 'Contrafuerte Portal');
    addLocalBox(pillarX + 2.4, 5.5, 0, 2.2, 9.0, 6.8, midSteel, true, 'Contrafuerte Portal');
    // Top Lintel Crown (bottom at y = 18.8m -> generous clearance!)
    addLocalBox(0, 20.6, 0, openW + 9.2, 3.6, 4.8, darkSteel, true, 'Dintel Portal Dimensional');
    addLocalBox(0, 23.0, 0, openW + 4.4, 1.4, 3.2, midSteel, false);

    // Glowing vertical plasma conduits along both pillars
    for (const sx of [-1, 1]) {
      addLocalBox(sx * (pillarX - 1.85), 10.6, 0, 0.45, 16.4, 1.6, secMat, false);
      addLocalBox(sx * pillarX, 10.6, -2.3, 1.1, 16.0, 0.35, primMat, false);
      addLocalBox(sx * pillarX, 10.6, 2.3, 1.1, 16.0, 0.35, primMat, false);
      // Corner generator pods with glowing caps
      for (const sz of [-6.8, 6.8]) {
        addLocalBox(sx * (pillarX + 1.2), 3.6, sz, 2.0, 5.2, 2.0, midSteel, true, 'Generador Portal');
        addLocalBox(sx * (pillarX + 1.2), 6.7, sz, 1.5, 1.2, 1.5, primMat, false);
      }
    }

    // 3. Illuminated Overhead Holographic Signs (both front & back faces!)
    addLocalBox(0, 20.8, -2.6, 15.6, 3.8, 0.35, signMat, false);
    addLocalBox(0, 20.8, 2.6, 15.6, 3.8, 0.35, signMat, false);

    // 4. Dual Counter-Rotating Octagonal Voxel Energy Rings
    this.outerRing.position.set(0, centerY, 0);
    this.innerRing.position.set(0, centerY, 0);
    const buildRing = (target: THREE.Group, count: number, radiusX: number, radiusY: number, segW: number, mat: THREE.Material) => {
      for (let i = 0; i < count; i++) {
        const a = (i / count) * Math.PI * 2;
        const m = new THREE.Mesh(new THREE.BoxGeometry(segW, 0.65, 0.65), mat);
        m.position.set(Math.cos(a) * radiusX, Math.sin(a) * radiusY, 0);
        m.rotation.z = a + Math.PI * 0.5;
        target.add(m);
      }
    };
    buildRing(this.outerRing, 12, 9.2, 7.6, 3.2, primMat);
    buildRing(this.innerRing, 8, 8.2, 6.7, 2.6, secMat);
    this.group.add(this.outerRing, this.innerRing);

    // 5. Custom GLSL Swirling 8-Bit Hyper-Dimensional Vortex Shader!
    this.vortexMat = new THREE.ShaderMaterial({
      side: THREE.DoubleSide,
      transparent: true,
      depthWrite: false,
      uniforms: {
        uTime: { value: 0 },
        uColorA: { value: new THREE.Color(cfg.primaryColor) },
        uColorB: { value: new THREE.Color(cfg.secondaryColor) },
      },
      vertexShader: /* glsl */ `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uTime;
        uniform vec3 uColorA;
        uniform vec3 uColorB;
        varying vec2 vUv;
        void main() {
          // Quantized 8-bit pixel grid inside the swirling vortex!
          vec2 pUv = floor(vUv * 40.0) / 40.0;
          vec2 p = pUv * 2.0 - 1.0;
          float r = length(p);
          if (r > 0.98) discard;
          float angle = atan(p.y, p.x);
          float swirl = sin(angle * 5.0 + r * 14.0 - uTime * 4.5) * 0.5 + 0.5;
          float rings = sin(r * 22.0 - uTime * 6.0) * 0.5 + 0.5;
          float core = smoothstep(0.45, 0.0, r);
          vec3 col = mix(uColorA, uColorB, swirl * 0.65 + rings * 0.35);
          col = mix(col, vec3(1.0, 0.97, 0.82), core * 0.72 + smoothstep(0.82, 0.96, r) * 0.6);
          float alpha = smoothstep(0.98, 0.72, r) * (0.48 + 0.36 * rings + core * 0.25);
          gl_FragColor = vec4(col, alpha);
        }
      `,
    });
    const vortexPlane = new THREE.Mesh(new THREE.PlaneGeometry(openW - 0.6, openH - 0.6), this.vortexMat);
    vortexPlane.position.set(0, centerY, 0);
    this.group.add(vortexPlane);

    // 6. Orbiting Energy Voxel Cubes
    const cubeGeo = new THREE.BoxGeometry(0.85, 0.85, 0.85);
    for (let i = 0; i < 14; i++) {
      const m = new THREE.Mesh(cubeGeo, i % 3 === 0 ? goldMat : i % 2 === 0 ? primMat : secMat);
      this.group.add(m);
      this.orbitingCubes.push({
        mesh: m,
        angle: (i / 14) * Math.PI * 2,
        radius: 6.8 + (i % 4) * 1.4,
        speed: (i % 2 === 0 ? 1.1 : -0.95) * (0.8 + (i % 3) * 0.25),
        zOff: ((i % 5) - 2) * 1.1,
      });
    }

    // 7. Towering Vertical Sky-Beacon Beam (visible from across the entire map!)
    const beamH = cfg.beaconHeight ?? 150;
    this.skyBeamMat = new THREE.MeshBasicMaterial({
      color: cfg.primaryColor,
      transparent: true,
      opacity: 0.22,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const beamCore = new THREE.Mesh(new THREE.BoxGeometry(2.6, beamH, 2.6), this.skyBeamMat);
    beamCore.position.set(0, 23.5 + beamH * 0.5, 0);
    const beamHalo = new THREE.Mesh(
      new THREE.BoxGeometry(6.2, beamH * 0.9, 6.2),
      new THREE.MeshBasicMaterial({
        color: cfg.secondaryColor,
        transparent: true,
        opacity: 0.1,
        depthWrite: false,
      })
    );
    beamHalo.position.set(0, 23.5 + beamH * 0.45, 0);
    this.group.add(beamCore, beamHalo);

    // 8. Optional Animated Approach Runway Chevron Guides leading into the Portal
    if (cfg.withApproachChevrons) {
      for (let i = 0; i < 4; i++) {
        const cz = -15 - i * 10;
        const cMat = new THREE.MeshBasicMaterial({ color: cfg.secondaryColor });
        this.chevronMats.push(cMat);
        // Left & right guide pylons flanking the approach corridor (100% clear center!)
        const pL = new THREE.Mesh(new THREE.BoxGeometry(0.7, 4.2, 0.7), darkSteel);
        pL.position.set(-10.5, 2.1, cz);
        const pR = pL.clone();
        pR.position.x = 10.5;
        const lL = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.4, 0.9), cMat);
        lL.position.set(-10.5, 4.6, cz);
        const lR = lL.clone();
        lR.position.x = 10.5;
        const floorStrip = new THREE.Mesh(new THREE.BoxGeometry(8.0, 0.12, 0.9), cMat);
        floorStrip.position.set(0, 0.34, cz);
        this.group.add(pL, pR, lL, lR, floorStrip);
      }
    }

    // 9. Exact World-Space Portal Trigger Volume
    const axisY = new THREE.Vector3(0, 1, 0);
    const normal = new THREE.Vector3(0, 0, -1).applyAxisAngle(axisY, cfg.rotY).normalize();
    this.trigger = {
      id: cfg.id,
      targetWorld: cfg.targetWorld,
      label: cfg.label,
      position: cfg.position.clone().add(new THREE.Vector3(0, centerY, 0)),
      normal,
      width: openW,
      height: openH,
      accentHex: cfg.primaryColor,
    };
  }

  public update(dt: number, timeSec: number): void {
    this.vortexMat.uniforms.uTime.value = timeSec;
    this.outerRing.rotation.z += 0.65 * dt;
    this.innerRing.rotation.z -= 1.05 * dt;
    this.skyBeamMat.opacity = 0.17 + Math.sin(timeSec * 3.2) * 0.06;

    const centerY = 10.2;
    for (const c of this.orbitingCubes) {
      c.angle += c.speed * dt;
      const pulse = 1.0 + Math.sin(timeSec * 2.6 + c.angle) * 0.1;
      c.mesh.position.set(
        Math.cos(c.angle) * c.radius * pulse,
        centerY + Math.sin(c.angle) * (c.radius * 0.82) * pulse,
        c.zOff + Math.sin(timeSec * 3.0 + c.angle) * 0.9
      );
      c.mesh.rotation.x += 1.6 * dt;
      c.mesh.rotation.y += 2.1 * dt;
    }

    // Cascading approach runway lights pulsing INTO the portal!
    if (this.chevronMats.length > 0) {
      const wave = Math.floor(timeSec * 5.0) % this.chevronMats.length;
      for (let i = 0; i < this.chevronMats.length; i++) {
        // i=3 is farthest out, i=0 is closest to portal -> chase inward!
        const lit = this.chevronMats.length - 1 - wave === i;
        this.chevronMats[i].color.setHex(lit ? 0xfacc15 : 0x38bdf8);
      }
    }
  }

  public checkCrossing(prevPos: THREE.Vector3, nextPos: THREE.Vector3): boolean {
    const tr = this.trigger;
    const toPrev = prevPos.clone().sub(tr.position);
    const toNext = nextPos.clone().sub(tr.position);
    const d1 = toPrev.dot(tr.normal);
    const d2 = toNext.dot(tr.normal);

    // Check plane crossing OR entering tight proximity of the vortex membrane
    const crossed = (d1 >= 0 && d2 < 0) || (d1 <= 0 && d2 > 0);
    const insideSlab = Math.abs(d2) < 2.2;
    if (crossed || insideSlab) {
      const sample = crossed ? prevPos.clone().lerp(nextPos, 0.5) : nextPos;
      const dx = sample.x - tr.position.x;
      const dz = sample.z - tr.position.z;
      // Project onto portal tangent axis (perpendicular to normal in XZ)
      const tangX = -tr.normal.z;
      const tangZ = tr.normal.x;
      const lateral = Math.abs(dx * tangX + dz * tangZ);
      const depth = Math.abs(dx * tr.normal.x + dz * tr.normal.z);
      const vert = Math.abs(sample.y - tr.position.y);
      if (lateral < tr.width * 0.52 && vert < tr.height * 0.52 && depth < 3.4) {
        return true;
      }
    }
    return false;
  }
}
