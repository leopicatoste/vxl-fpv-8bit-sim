import * as THREE from 'three';
import { PixelTextureSet } from '../graphics/PixelTextures';
import { RaceGate } from './WorldTypes';

export type GateStyleVariant = 'megapark' | 'apex' | 'custom';

export interface BuildGateOptions {
  index: number;
  gateNumber: number; // 1-based display number (01..24)
  basePosition: THREE.Vector3; // Bottom center of gate opening
  rotY: number;
  width: number;
  height: number;
  variant: GateStyleVariant;
  textures: PixelTextureSet;
  normalOverride?: THREE.Vector3;
}

interface SharedGateMaterials {
  frameDark: THREE.MeshStandardMaterial;
  frameAccent: THREE.MeshStandardMaterial;
  stripe: THREE.MeshStandardMaterial;
  whiteTrim: THREE.MeshStandardMaterial;
  thrusterGlow: THREE.MeshBasicMaterial;
}

const sharedMatsCache = new WeakMap<PixelTextureSet, SharedGateMaterials>();
const badgeTexCache = new Map<string, THREE.CanvasTexture>();

function getSharedMaterials(textures: PixelTextureSet): SharedGateMaterials {
  let cached = sharedMatsCache.get(textures);
  if (cached) return cached;
  cached = {
    frameDark: new THREE.MeshStandardMaterial({ color: 0x1e2636, roughness: 0.45, metalness: 0.3 }),
    frameAccent: new THREE.MeshStandardMaterial({ color: 0xff5a1f, roughness: 0.42 }),
    stripe: new THREE.MeshStandardMaterial({ map: textures.gateStripe, roughness: 0.45 }),
    whiteTrim: new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.45 }),
    thrusterGlow: new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.85 }),
  };
  sharedMatsCache.set(textures, cached);
  return cached;
}

/**
 * Generates a compact, sleek 8-bit pixel LED Gate Number pill ("01" .. "24").
 */
function getGateNumberTexture(gateNumber: number, variant: GateStyleVariant): THREE.CanvasTexture {
  const key = `${variant}_${gateNumber}`;
  const existing = badgeTexCache.get(key);
  if (existing) return existing;

  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 24;
  const ctx = canvas.getContext('2d')!;
  ctx.imageSmoothingEnabled = false;

  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 0, 64, 24);

  const border = variant === 'custom' ? '#ec4899' : variant === 'apex' ? '#facc15' : '#ff5a1f';
  ctx.strokeStyle = border;
  ctx.lineWidth = 2;
  ctx.strokeRect(1, 1, 62, 22);

  // Subtle side pixel accents
  ctx.fillStyle = '#38bdf8';
  ctx.fillRect(5, 6, 3, 12);
  ctx.fillRect(56, 6, 3, 12);

  ctx.fillStyle = '#f8fafc';
  ctx.font = 'bold 14px monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(String(gateNumber).padStart(2, '0'), 32, 13);

  const tex = new THREE.CanvasTexture(canvas);
  tex.magFilter = THREE.NearestFilter;
  tex.minFilter = THREE.NearestFilter;
  tex.generateMipmaps = false;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  badgeTexCache.set(key, tex);
  return tex;
}

/**
 * Builds a sleek, clean & stylish 8-bit FPV racing gate:
 * - Slim dark-slate structural frame with crisp racing stripe outer trim
 * - Subtle chamfered 45-degree corner bevels (upper on grounded gates, all 4 on aerial gates)
 * - Continuous glowing inner LED neon halo (emerald active / gold next / cyan idle)
 * - Compact flush pixel LED number pill ("01".."24") integrated cleanly into the top bar
 * - Neat grounded base shoes (Megapark) or subtle compact hover-glow pads (Apex Circuit)
 */
export function buildProRaceGate(opts: BuildGateOptions): RaceGate {
  const { index, gateNumber, basePosition, rotY, width: w, height: h, variant, textures } = opts;
  const isAerial = variant === 'apex';
  const mats = getSharedMaterials(textures);

  const g = new THREE.Group();
  g.position.copy(basePosition);
  g.rotation.y = rotY;

  const halfW = w * 0.5;
  const thick = isAerial ? 0.82 : 0.52;
  const depth = isAerial ? 0.96 : 0.62;
  const bevelLen = isAerial ? 2.1 : 1.15;
  const bevelOff = bevelLen * 0.36;

  const beaconColor = index === 0 ? 0x38d399 : variant === 'custom' ? 0xec4899 : 0x38bdf8;
  const beaconMat = new THREE.MeshBasicMaterial({ color: beaconColor });

  const addBox = (
    px: number,
    py: number,
    pz: number,
    bw: number,
    bh: number,
    bd: number,
    mat: THREE.Material,
    rz = 0,
    parent: THREE.Object3D = g
  ): THREE.Mesh => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, bd), mat);
    m.position.set(px, py, pz);
    if (rz !== 0) m.rotation.z = rz;
    parent.add(m);
    return m;
  };

  // 1. Sleek Side Pillars + Subtle Racing Stripe Outer Face
  for (const side of [-1, 1]) {
    const sx = side * halfW;
    addBox(sx, h * 0.5, 0, thick, h, depth, mats.frameDark);
    // Clean recessed racing stripe trim on outer face
    addBox(sx + side * (thick * 0.52), h * 0.5, 0, thick * 0.16, h * 0.78, depth * 0.76, mats.stripe);
    // Small sleek corner crown accent cap
    addBox(sx, h + thick * 0.42, 0, thick * 1.18, thick * 0.36, depth * 1.12, mats.frameAccent);
  }

  // 2. Clean Top Bar + Compact Flush LED Number Pill (stays super low-profile!)
  addBox(0, h, 0, w + thick, thick, depth, mats.frameDark);
  addBox(0, h + thick * 0.48, 0, w * 0.65, thick * 0.22, depth * 0.85, mats.whiteTrim);

  const pillW = isAerial ? 3.2 : 1.9;
  const pillH = isAerial ? 1.15 : 0.72;
  const pillY = h + thick * 0.52 + pillH * 0.28;
  const pillMat = new THREE.MeshBasicMaterial({ map: getGateNumberTexture(gateNumber, variant) });
  addBox(0, pillY, 0, pillW + 0.2, pillH + 0.16, depth * 0.72, mats.frameDark);
  const frontBadge = new THREE.Mesh(new THREE.PlaneGeometry(pillW, pillH), pillMat);
  frontBadge.position.set(0, pillY, depth * 0.38 + 0.03);
  const backBadge = new THREE.Mesh(new THREE.PlaneGeometry(pillW, pillH), pillMat);
  backBadge.position.set(0, pillY, -(depth * 0.38 + 0.03));
  backBadge.rotation.y = Math.PI;
  g.add(frontBadge, backBadge);

  // 3. Subtle 45-Degree Chamfered Upper Corners (gives a clean, refined arch silhouette)
  const gusThick = thick * 0.62;
  addBox(-halfW + bevelOff, h - bevelOff, 0, bevelLen, gusThick, depth * 0.9, mats.frameDark, Math.PI * 0.25);
  addBox(halfW - bevelOff, h - bevelOff, 0, bevelLen, gusThick, depth * 0.9, mats.frameDark, -Math.PI * 0.25);
  // Crisp inner diagonal neon line
  addBox(-halfW + bevelOff + gusThick * 0.36, h - bevelOff - gusThick * 0.36, 0, bevelLen * 0.88, gusThick * 0.34, depth * 1.08, beaconMat, Math.PI * 0.25);
  addBox(halfW - bevelOff - gusThick * 0.36, h - bevelOff - gusThick * 0.36, 0, bevelLen * 0.88, gusThick * 0.34, depth * 1.08, beaconMat, -Math.PI * 0.25);

  const thrusterMeshes: THREE.Mesh[] = [];

  if (isAerial) {
    // 4A. Aerial Apex Gate: Clean Bottom Bar + Lower 45-deg Bevels + Minimal Hover Glow Pads
    addBox(0, 0, 0, w + thick, thick * 0.85, depth, mats.frameDark);
    addBox(-halfW + bevelOff, bevelOff, 0, bevelLen, gusThick, depth * 0.9, mats.frameDark, -Math.PI * 0.25);
    addBox(halfW - bevelOff, bevelOff, 0, bevelLen, gusThick, depth * 0.9, mats.frameDark, Math.PI * 0.25);
    addBox(-halfW + bevelOff + gusThick * 0.36, bevelOff + gusThick * 0.36, 0, bevelLen * 0.88, gusThick * 0.34, depth * 1.08, beaconMat, -Math.PI * 0.25);
    addBox(halfW - bevelOff - gusThick * 0.36, bevelOff + gusThick * 0.36, 0, bevelLen * 0.88, gusThick * 0.34, depth * 1.08, beaconMat, Math.PI * 0.25);

    for (const side of [-1, 1]) {
      const px = side * halfW;
      addBox(px, -thick * 0.6, 0, thick * 1.35, 0.45, depth * 1.25, mats.frameAccent);
      const glow = addBox(px, -thick * 0.6 - 0.55, 0, thick * 0.72, 0.72, thick * 0.72, mats.thrusterGlow);
      thrusterMeshes.push(glow);
    }
  } else {
    // 4B. Grounded Megapark Gate: Neat Compact Footplates + Subtle Threshold Glow
    for (const side of [-1, 1]) {
      addBox(side * halfW, 0.22, 0, thick * 1.8, 0.44, depth * 1.9, mats.frameDark);
      addBox(side * halfW, 0.48, 0, thick * 1.4, 0.16, depth * 1.45, mats.frameAccent);
    }
    addBox(0, 0.08, 0, w - 0.6, 0.12, 0.36, beaconMat);
  }

  // 5. Continuous Glowing Inner Neon Halo
  const ledThick = isAerial ? 0.28 : 0.18;
  const ledDepth = depth * 1.08;
  addBox(0, h - thick * 0.52, 0, w - bevelLen * 1.15, ledThick, ledDepth, beaconMat);
  const sideLedH = isAerial ? h - bevelLen * 1.2 : h - bevelLen * 0.75;
  const sideLedY = isAerial ? h * 0.5 : (h - bevelLen * 0.48) * 0.5 + 0.12;
  addBox(-halfW + thick * 0.52, sideLedY, 0, ledThick, sideLedH, ledDepth, beaconMat);
  addBox(halfW - thick * 0.52, sideLedY, 0, ledThick, sideLedH, ledDepth, beaconMat);
  if (isAerial) {
    addBox(0, thick * 0.46, 0, w - bevelLen * 1.15, ledThick, ledDepth, beaconMat);
  }

  // 6. Clean Active-Gate-Only Pulsing Corner Accent Pips (subtle, zero clutter!)
  const activeOverlay = new THREE.Group();
  const pipMat = new THREE.MeshBasicMaterial({ color: 0x6ee7b7 });
  const pipSize = isAerial ? 0.55 : 0.34;
  const pipX = halfW + thick * 0.95;
  const pipTop = h + thick * 0.65;
  const pipBot = isAerial ? -thick * 0.4 : 0.65;
  for (const sx of [-1, 1]) {
    addBox(sx * pipX, pipTop, 0, pipSize, pipSize, pipSize, pipMat, 0, activeOverlay);
    addBox(sx * pipX, pipBot, 0, pipSize, pipSize, pipSize, pipMat, 0, activeOverlay);
  }
  activeOverlay.visible = index === 0;
  g.add(activeOverlay);

  const normal =
    opts.normalOverride?.clone() ??
    new THREE.Vector3(0, 0, -1).applyAxisAngle(new THREE.Vector3(0, 1, 0), rotY);

  return {
    index,
    position: basePosition.clone().add(new THREE.Vector3(0, h * 0.5, 0)),
    normal,
    width: w,
    height: h,
    beaconMat,
    group: g,
    activeOverlay,
    thrusterMeshes,
  };
}

/**
 * Updates gate LED colors & active corner accent pips when active gate advances.
 */
export function highlightProRaceGates(
  gates: RaceGate[],
  activeWorldIdx: number,
  nextWorldIdx: number,
  idleColorHex: number
): void {
  gates.forEach((g, i) => {
    const isActive = i === activeWorldIdx;
    const isNext = i === nextWorldIdx;
    const col = isActive ? 0x38d399 : isNext ? 0xffd54f : idleColorHex;
    g.beaconMat.color.setHex(col);
    if (g.activeOverlay) {
      g.activeOverlay.visible = isActive;
    }
  });
}

/**
 * Zero-GC per-frame subtle pulse on the active gate pips & aerial hover-glow pads.
 */
export function animateProRaceGates(gates: RaceGate[], activeWorldIdx: number, timeSec: number): void {
  const activeGate = gates[activeWorldIdx];
  if (activeGate?.activeOverlay) {
    const pulse = 1.0 + Math.sin(timeSec * 5.0) * 0.04;
    activeGate.activeOverlay.scale.set(pulse, pulse, 1);
  }

  for (let i = 0; i < gates.length; i++) {
    const thr = gates[i].thrusterMeshes;
    if (!thr || thr.length === 0) continue;
    const flicker = 0.8 + Math.sin(timeSec * 18.0 + i * 1.5) * 0.2;
    for (let j = 0; j < thr.length; j++) {
      thr[j].scale.y = flicker;
    }
  }
}
