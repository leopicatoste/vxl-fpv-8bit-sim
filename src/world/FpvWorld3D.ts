import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { PixelTextureSet } from '../graphics/PixelTextures';
import { DynamicAabb, SpatialHashGrid, WaterZone } from '../physics/SpatialHashGrid';
import { PortalMonument } from './PortalMonument';
import { animateProRaceGates, buildProRaceGate, highlightProRaceGates } from './RaceGateBuilder';
import {
  AabbCollider,
  AtmospherePreset,
  BoostRing,
  CircuitId,
  IFpvWorld,
  PortalTrigger,
  RaceGate,
  SpawnPreset,
  ThermalZone,
  WorldBounds,
  WorldId,
} from './WorldTypes';

export type { AtmospherePreset, CircuitId, SpawnPreset, RaceGate, AabbCollider };

export const SPAWN_PRESETS: SpawnPreset[] = [
  { id: 'airfield', name: 'Aeródromo (Pista)', position: new THREE.Vector3(0, 0.56, 0), headingYawRad: 0, airbornePlane: false },
  { id: 'bando_roof', name: 'Azotea Bando', position: new THREE.Vector3(-64, 24.0, -22), headingYawRad: 0, airbornePlane: true },
  { id: 'dive_tower', name: 'Torre Dive 58m', position: new THREE.Vector3(-64, 59.4, -86), headingYawRad: Math.PI, airbornePlane: true },
  { id: 'dam_crest', name: 'Presa Hidroeléctrica', position: new THREE.Vector3(0, 35.5, -204), headingYawRad: Math.PI, airbornePlane: true },
  { id: 'downtown', name: 'Helipuerto Downtown', position: new THREE.Vector3(220, 68.5, -106), headingYawRad: 0.75, airbornePlane: true },
  { id: 'viaduct', name: 'Viaducto Autopista', position: new THREE.Vector3(-80, 16.4, 98), headingYawRad: -Math.PI * 0.5, airbornePlane: true },
];

export const CIRCUIT_LABELS: Record<CircuitId, string> = {
  grand_tour: 'Grand Tour (16 Gates)',
  bando_tech: 'Bando & Dive Tech (8)',
  viaduct_sprint: 'Viaducto & Estadio (8)',
  harbor_slalom: 'Puerto & Presa Jet (8)',
  apex_grand_circuit: 'Circuito Apex Sky-Canyon (24)',
  custom: 'Mi Circuito 3D (Custom)',
};

interface TrafficVehicle {
  group: THREE.Group;
  dir: 1 | -1;
  speed: number;
  minX: number;
  maxX: number;
}

interface CanalBoat {
  group: THREE.Group;
  dir: 1 | -1;
  speed: number;
  minZ: number;
  maxZ: number;
}

interface SoaringBird {
  group: THREE.Group;
  wingL: THREE.Mesh;
  wingR: THREE.Mesh;
  center: THREE.Vector3;
  radius: number;
  angle: number;
  angularSpeed: number;
  flapPhase: number;
  bobAmp: number;
}

interface RisingPuff {
  mesh: THREE.Mesh;
  origin: THREE.Vector3;
  vel: THREE.Vector3;
  life: number;
  maxLife: number;
  baseScale: number;
}

interface ExclusionRect {
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
}

/**
 * STRICT URBAN MASTERPLAN — Zero-Overlap, Batched-Draw-Call, Anti-Flicker Living 8-Bit Megapark!
 *
 * Urban Partitioning (508m × 508m playable basin, +-254m walls):
 * - Z: -248..-156 -> HYDROELECTRIC DAM (z=-206), Plunge Pool (z=-198..-158), Cable-Stay Bridge (z=-168)
 * - Z: -152..-132 -> DEDICATED RAILWAY CORRIDOR (z=-142, x=-248..+248) w/ East/West Tunnel Portals (100% CLEAR!)
 * - Z: -128..+28  -> 4 STRICTLY SEPARATED MID-CITY DISTRICTS:
 *     1. West Industrial Bando (x: -146..-44): Twin 58m Dive Towers, 3-Story Graffiti Factory, 68m Smokestack, Brick Boiler + 3 Silos
 *     2. Central Airfield (x: -36..+42): Runway, Launchpad, Mega Hangar, Control Tower, Bush Plane, Grandstand, Fuel Tanks
 *     3. Container Harbor & Turquoise Canal (x: +48..+156, z: -130..+64): Container Yard, Canal + Boats, 2 Cranes, Truss Bridge, Lighthouse
 *     4. NE Downtown Skyline Quarter (x: +166..+240, z: -120..-14): 6 Illuminated Skyscrapers + 2 Glass Skywalks (12m+ south of Railway!)
 * - Z: +30..+44   -> MAIN EAST-WEST BOULEVARD (z=+36, x=-132..+112)
 * - Z: +48..+80   -> DRIFT SLALOM & POWERLOOP MEADOW (x=-52..+52)
 * - Z: +84..+112  -> DEDICATED ELEVATED HIGHWAY VIADUCT (z=+98, x=-144..+144, deck y=14m) w/ Tunnel Portals & 10 Live Cars/Trucks!
 * - Z: +124..+232 -> SW Wind Farm Canyon Ridge (x: -232..-106) & SE Stadium Freestyle Bowl (x: +60..+178)
 *
 * Performance & Visual Guarantees:
 * - Static world meshes merged per-material via mergeGeometries() -> ~35 draw calls total (silky 60 FPS, zero stutters!)
 * - Strict anti-Z-fighting Y-elevation layers + polygonOffset on grass terrain -> zero ground flickering at any altitude!
 * - Automatic exclusion-zone & collider check on every tree -> zero clipping anywhere!
 */
export class FpvWorld3D implements IFpvWorld {
  public readonly worldId: WorldId = 'megapark';
  public readonly worldName = 'Megapark 8-Bit';
  public readonly defaultCircuitId: CircuitId = 'grand_tour';
  public readonly bounds: WorldBounds = { minX: -250, maxX: 250, minZ: -250, maxZ: 250, maxY: 260 };
  public readonly spawnPresets: SpawnPreset[] = [
    SPAWN_PRESETS[0],
    SPAWN_PRESETS[1],
    SPAWN_PRESETS[3],
    SPAWN_PRESETS[4],
  ];
  public readonly thermalZones: ThermalZone[] = [];
  public readonly boostRings: BoostRing[] = [];
  public readonly portals: PortalTrigger[] = [];
  private portalMonuments: PortalMonument[] = [];

  public readonly group = new THREE.Group();
  public readonly gates: RaceGate[] = [];
  public readonly colliders: AabbCollider[] = [];
  public spatialGrid!: SpatialHashGrid;
  public readonly waterZones: WaterZone[] = [
    { minX: 118, maxX: 150, minZ: -129, maxZ: 63, surfaceY: 0.34, label: 'Canal del Puerto' },
    { minX: -80, maxX: 80, minZ: -200, maxZ: -159, surfaceY: 0.34, label: 'Embalse de la Presa' },
  ];
  public activeGateIndex = 0;
  public activeCircuitId: CircuitId = 'grand_tour';
  private activeCircuitIndices: number[] = [];

  // Atmosphere & Sky Handles
  private skyMat!: THREE.ShaderMaterial;
  private sunCore!: THREE.Mesh;
  private starField!: THREE.Points;
  private guideLine!: THREE.Line;
  private guideLinePositions = new Float32Array(6);

  // Glowing 3D LED / Contrail Ribbon behind aircraft
  private trailMaxPts = 72;
  private trailPositions = new Float32Array(72 * 3);
  private trailLine!: THREE.Line;
  private trailMat!: THREE.LineBasicMaterial;
  private trailCount = 0;
  private trailSampleAccum = 0;

  // Dynamic Colliders Pool (Zero-GC!)
  private dynamicColliders: DynamicAabb[] = [];

  // Water Splash Voxel Pool + Storm Rain Streaks & Lightning State
  private splashParticles: { mesh: THREE.Mesh; vel: THREE.Vector3; life: number }[] = [];
  private splashCursor = 0;
  private rainDrops: THREE.Mesh[] = [];
  private isStormActive = false;
  private lightningTimer = 5.5;
  private lightningFlashLife = 0;
  private pendingThunderDelay = -1;
  private thunderReady = false;
  private customGates: RaceGate[] = [];

  // Batched geometry buckets for ultra-low draw calls (separate shadow vs non-shadow!)
  private staticBatches = new Map<string, { mat: THREE.Material; castShadow: boolean; geos: THREE.BufferGeometry[] }>();
  private exclusionZones: ExclusionRect[] = [];

  // Living Animated World Actors
  private clouds: THREE.Group[] = [];
  private turbineHubs: THREE.Group[] = [];
  private radarDish?: THREE.Group;
  private lighthouseBeam?: THREE.Group;
  private beaconMeshes: THREE.Mesh[] = [];
  private windSockPivot = new THREE.Group();
  private windSegments: THREE.Mesh[] = [];

  private highwayVehicles: TrafficVehicle[] = [];
  private canalBoats: CanalBoat[] = [];
  private freightTrain?: THREE.Group;
  private trainX = -170;
  private trainSteamOrigin = new THREE.Vector3(-166, 5.4, -142);
  private blimpGroup?: THREE.Group;
  private blimpProps: THREE.Mesh[] = [];
  private craneTrolleys: { group: THREE.Group; baseX: number; phase: number }[] = [];
  private birds: SoaringBird[] = [];

  private smokePuffs: RisingPuff[] = [];
  private sprayPuffs: RisingPuff[] = [];
  private dustParticles: { mesh: THREE.Mesh; vel: THREE.Vector3; life: number }[] = [];
  private dustCursor = 0;
  private speedStreaks: { mesh: THREE.Mesh; life: number }[] = [];
  private streakCursor = 0;

  private mats: Record<string, THREE.Material> = {};

  constructor(private textures: PixelTextureSet) {
    this.initSharedMaterials();
    this.registerMasterUrbanExclusions();
    this.buildBrightSkyCloudsAndBlimp();
    this.buildGroundRoadsAndMountains();
    this.buildLaunchpadAndAirfield();
    this.buildTechHangar();
    this.buildBandoMegaComplex();
    this.buildDowntownSkylineQuarter();
    this.buildContainerHarborAndCanal();
    this.buildHighwayViaductAndTraffic();
    this.buildRailroadAndFreightTrain();
    this.buildWindFarmAndCanyonRidge();
    this.buildFreestyleStadiumBowl();
    this.buildHydroelectricDamAndPylons();
    this.buildEastDimensionalPortal();
    this.buildRaceCircuit16();
    this.buildCollidableForest();
    this.flushBatchedGeometry();
    this.spatialGrid = new SpatialHashGrid(this.colliders, 18);
    this.buildSoaringBirdFlocks();
    this.buildWindSock();
    this.buildParticlePools();
    this.buildFlightTrailAndGuideRibbon();
    this.initDynamicColliderPool();
    this.setCircuit('grand_tour');
  }

  private initSharedMaterials(): void {
    this.textures.groundField.repeat.set(68, 68);
    this.mats = {
      road: new THREE.MeshStandardMaterial({ map: this.textures.asphaltRoad, roughness: 0.86 }),
      roadLight: new THREE.MeshStandardMaterial({ map: this.textures.concreteBando, color: 0x9aa6b5, roughness: 0.84 }),
      stripWhite: new THREE.MeshBasicMaterial({ color: 0xf8f5ec }),
      stripYellow: new THREE.MeshBasicMaterial({ color: 0xfacc15 }),
      concrete: new THREE.MeshStandardMaterial({ map: this.textures.concreteBando, roughness: 0.8 }),
      concreteDark: new THREE.MeshStandardMaterial({ map: this.textures.concreteBando, color: 0x8090a4, roughness: 0.84 }),
      graffiti: new THREE.MeshStandardMaterial({ map: this.textures.bandoGraffiti, roughness: 0.78 }),
      brick: new THREE.MeshStandardMaterial({ map: this.textures.brickFactory, roughness: 0.85 }),
      towerWall: new THREE.MeshStandardMaterial({ map: this.textures.towerWall, roughness: 0.7 }),
      skyscraper: new THREE.MeshStandardMaterial({ map: this.textures.skyscraperGlass, roughness: 0.35, metalness: 0.3 }),
      steel: new THREE.MeshStandardMaterial({ map: this.textures.steelTruss, roughness: 0.52 }),
      steelDark: new THREE.MeshStandardMaterial({ color: 0x263040, roughness: 0.55 }),
      roofMetal: new THREE.MeshStandardMaterial({ map: this.textures.roofMetal, roughness: 0.55 }),
      hazard: new THREE.MeshStandardMaterial({ map: this.textures.hazardStripe, roughness: 0.55 }),
      billboard: new THREE.MeshBasicMaterial({ map: this.textures.neonBillboard }),
      wallLight: new THREE.MeshStandardMaterial({ map: this.textures.concreteBando, color: 0xe2e8f0, roughness: 0.68 }),
      contBlue: new THREE.MeshStandardMaterial({ map: this.textures.containerRib, color: 0x3b82f6, roughness: 0.55 }),
      contOrange: new THREE.MeshStandardMaterial({ map: this.textures.containerRib, color: 0xff6b2b, roughness: 0.55 }),
      contTeal: new THREE.MeshStandardMaterial({ map: this.textures.containerRib, color: 0x14b8a6, roughness: 0.55 }),
      contYellow: new THREE.MeshStandardMaterial({ map: this.textures.containerRib, color: 0xfacc15, roughness: 0.52 }),
      contCrimson: new THREE.MeshStandardMaterial({ map: this.textures.containerRib, color: 0xef4444, roughness: 0.55 }),
      orange: new THREE.MeshStandardMaterial({ color: 0xff5e24, roughness: 0.48 }),
      yellow: new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.48 }),
      blue: new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.56 }),
      teal: new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.56 }),
      crimson: new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.52 }),
      white: new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.5 }),
      glass: new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.2, metalness: 0.45 }),
      water: new THREE.MeshStandardMaterial({ map: this.textures.waterCanal, roughness: 0.22, metalness: 0.15 }),
      waterfall: new THREE.MeshBasicMaterial({ map: this.textures.waterfallPixel }),
      waterFoam: new THREE.MeshBasicMaterial({ color: 0xdff6ff }),
      cliff: new THREE.MeshStandardMaterial({ map: this.textures.cliffRock, roughness: 0.9 }),
      cliffTop: new THREE.MeshStandardMaterial({ map: this.textures.foliage, color: 0x8cc77e, roughness: 0.88 }),
      neonCyan: new THREE.MeshBasicMaterial({ color: 0x38bdf8 }),
      neonMint: new THREE.MeshBasicMaterial({ color: 0x38d399 }),
      neonGold: new THREE.MeshBasicMaterial({ color: 0xffd54f }),
      beaconRed: new THREE.MeshBasicMaterial({ color: 0xff3b5c }),
      bark: new THREE.MeshStandardMaterial({ map: this.textures.bark, roughness: 0.88 }),
      foliage: new THREE.MeshStandardMaterial({ map: this.textures.foliage, roughness: 0.8 }),
      pineLeaf: new THREE.MeshStandardMaterial({ map: this.textures.pineFoliage, roughness: 0.82 }),
      mtnLight: new THREE.MeshStandardMaterial({ color: 0x567ba1, roughness: 0.95 }),
      mtnDark: new THREE.MeshStandardMaterial({ color: 0x456385, roughness: 0.95 }),
      snowCap: new THREE.MeshStandardMaterial({ color: 0xf4f8fc, roughness: 0.85 }),
    };
  }

  /**
   * Registers every major transport corridor, water body, runway & plaza into exclusionZones
   * so trees and foliage can NEVER clip into roads, railways, canals, runways, or race gates!
   */
  private registerMasterUrbanExclusions(): void {
    this.exclusionZones.push(
      { minX: -255, maxX: 255, minZ: -154, maxZ: -130 }, // Dedicated Railway Corridor (z = -142)
      { minX: -154, maxX: 154, minZ: 82, maxZ: 114 },    // Dedicated Elevated Highway Viaduct (z = +98)
      { minX: -18, maxX: 18, minZ: -128, maxZ: 34 },     // Central Runway & Launchpad
      { minX: -140, maxX: 118, minZ: 28, maxZ: 44 },     // Main East-West Boulevard (z = +36)
      { minX: 110, maxX: 162, minZ: -134, maxZ: 72 },    // Turquoise Canal & Quays
      { minX: -102, maxX: 102, minZ: -218, maxZ: -154 }, // Hydroelectric Dam & Plunge Pool
      { minX: -138, maxX: -42, minZ: -104, maxZ: 26 },   // Industrial Bando Yard
      { minX: 48, maxX: 112, minZ: -100, maxZ: 34 },     // Harbor Container Yard
      { minX: 164, maxX: 244, minZ: -126, maxZ: -8 },    // Downtown Tech Skyline Quarter
      { minX: 60, maxX: 180, minZ: 132, maxZ: 222 },     // Stadium Freestyle Bowl
      { minX: -236, maxX: -116, minZ: 122, maxZ: 232 },  // Canyon Plateau & Rock Arch
      { minX: -54, maxX: 54, minZ: 46, maxZ: 78 },       // Drift Slalom Meadow
      { minX: 162, maxX: 252, minZ: 22, maxZ: 78 }       // East Dimensional Portal Plaza & Approach Corridor
    );
  }

  private queueBox(
    cx: number,
    cy: number,
    cz: number,
    w: number,
    h: number,
    d: number,
    mat: THREE.Material,
    castShadow: boolean
  ): void {
    const geo = new THREE.BoxGeometry(w, h, d);
    geo.translate(cx, cy, cz);
    const key = `${mat.uuid}_${castShadow ? 1 : 0}`;
    let bucket = this.staticBatches.get(key);
    if (!bucket) {
      bucket = { mat, castShadow, geos: [] };
      this.staticBatches.set(key, bucket);
    }
    bucket.geos.push(geo);
  }

  private addSolidBox(
    cx: number,
    cy: number,
    cz: number,
    w: number,
    h: number,
    d: number,
    mat: THREE.Material,
    label = 'Estructura',
    castShadow = true
  ): void {
    this.queueBox(cx, cy, cz, w, h, d, mat, castShadow);
    this.colliders.push({
      min: new THREE.Vector3(cx - w * 0.5, cy - h * 0.5, cz - d * 0.5),
      max: new THREE.Vector3(cx + w * 0.5, cy + h * 0.5, cz + d * 0.5),
      label,
    });
  }

  private addVisualBox(
    cx: number,
    cy: number,
    cz: number,
    w: number,
    h: number,
    d: number,
    mat: THREE.Material,
    castShadow = false
  ): void {
    this.queueBox(cx, cy, cz, w, h, d, mat, castShadow);
  }

  private addLiveMeshBox(
    cx: number,
    cy: number,
    cz: number,
    w: number,
    h: number,
    d: number,
    mat: THREE.Material
  ): THREE.Mesh {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    mesh.position.set(cx, cy, cz);
    this.group.add(mesh);
    return mesh;
  }

  /**
   * Merges all static world geometries by material -> reduces 750+ draw calls down to ~35!
   */
  private flushBatchedGeometry(): void {
    for (const bucket of this.staticBatches.values()) {
      if (bucket.geos.length === 0) continue;
      const merged = mergeGeometries(bucket.geos, false);
      for (const g of bucket.geos) g.dispose();
      if (!merged) continue;
      const mesh = new THREE.Mesh(merged, bucket.mat);
      mesh.castShadow = bucket.castShadow;
      mesh.receiveShadow = true;
      this.group.add(mesh);
    }
    this.staticBatches.clear();
  }

  // ==================== SKY, DRIFTING CLOUDS & LIVE PATROLLING VXL-FPV BLIMP ====================
  private buildBrightSkyCloudsAndBlimp(): void {
    const skyGeo = new THREE.SphereGeometry(800, 18, 14);
    const skyMat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: {
        uTopColor: { value: new THREE.Color(0x1f78f0) },
        uMidColor: { value: new THREE.Color(0x70c4ff) },
        uHorizonColor: { value: new THREE.Color(0xe5f7ff) },
      },
      vertexShader: /* glsl */ `
        varying vec3 vWorldPos;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform vec3 uTopColor;
        uniform vec3 uMidColor;
        uniform vec3 uHorizonColor;
        varying vec3 vWorldPos;
        void main() {
          float h = clamp(normalize(vWorldPos).y, 0.0, 1.0);
          float band = floor(h * 18.0) / 18.0;
          vec3 col = mix(uHorizonColor, uMidColor, smoothstep(0.0, 0.34, band));
          col = mix(col, uTopColor, smoothstep(0.3, 0.88, band));
          gl_FragColor = vec4(col, 1.0);
        }
      `,
    });
    this.skyMat = skyMat;
    this.group.add(new THREE.Mesh(skyGeo, skyMat));

    // Pixel Starfield for Neon Night Mode!
    const starCount = 340;
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(0.18 + Math.random() * 0.82);
      const r = 740;
      starPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      starPos[i * 3 + 1] = r * Math.cos(phi);
      starPos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    this.starField = new THREE.Points(
      starGeo,
      new THREE.PointsMaterial({ color: 0xe0f2fe, size: 5.5, sizeAttenuation: true })
    );
    this.starField.visible = false;
    this.group.add(this.starField);

    const sunCore = new THREE.Mesh(
      new THREE.BoxGeometry(34, 34, 34),
      new THREE.MeshBasicMaterial({ color: 0xfff6b8 })
    );
    sunCore.position.set(280, 340, 220);
    this.sunCore = sunCore;
    this.group.add(sunCore);

    const cloudMat = new THREE.MeshBasicMaterial({ color: 0xf8fbff });
    const cloudShadowMat = new THREE.MeshBasicMaterial({ color: 0xd5e9ff });

    for (let i = 0; i < 36; i++) {
      const cGroup = new THREE.Group();
      const w = 18 + (i % 5) * 7;
      const d = 11 + (i % 4) * 5;
      const topBlock = new THREE.Mesh(new THREE.BoxGeometry(w, 3.4, d), cloudMat);
      topBlock.position.y = 2.0;
      const botBlock = new THREE.Mesh(new THREE.BoxGeometry(w + 6, 2.2, d + 4), cloudShadowMat);
      cGroup.add(topBlock, botBlock);

      const angle = (i / 36) * Math.PI * 2;
      const dist = 70 + (i % 6) * 58;
      cGroup.position.set(Math.cos(angle) * dist, 108 + (i % 5) * 18, Math.sin(angle) * dist);
      this.clouds.push(cGroup);
      this.group.add(cGroup);
    }

    // Giant 36m VXL-FPV Blimp patrolling high overhead (y = 82m, safely clear of every spire!)
    const blimp = new THREE.Group();
    const hull = new THREE.Mesh(new THREE.BoxGeometry(11, 9.5, 32), this.mats.white);
    const nose = new THREE.Mesh(new THREE.BoxGeometry(8.2, 7.2, 5), this.mats.orange);
    nose.position.z = -17.5;
    const tail = new THREE.Mesh(new THREE.BoxGeometry(7.2, 6.2, 5.5), this.mats.blue);
    tail.position.z = 17.5;
    const ledL = new THREE.Mesh(new THREE.BoxGeometry(0.4, 4.4, 20), this.mats.billboard);
    ledL.position.set(-5.6, 0, 0);
    const ledR = ledL.clone();
    ledR.position.x = 5.6;
    const finV = new THREE.Mesh(new THREE.BoxGeometry(0.8, 13.5, 6.5), this.mats.orange);
    finV.position.set(0, 0, 16);
    const finH = new THREE.Mesh(new THREE.BoxGeometry(14.5, 0.8, 6.5), this.mats.orange);
    finH.position.set(0, 0, 16);
    const gondola = new THREE.Mesh(new THREE.BoxGeometry(3.4, 2.8, 9.0), this.mats.steelDark);
    gondola.position.set(0, -6.0, -2);
    const winG = new THREE.Mesh(new THREE.BoxGeometry(3.6, 1.1, 6.2), this.mats.neonCyan);
    winG.position.set(0, -5.6, -2.5);
    blimp.add(hull, nose, tail, ledL, ledR, finV, finH, gondola, winG);

    for (const px of [-2.4, 2.4]) {
      const prop = new THREE.Mesh(new THREE.BoxGeometry(0.35, 3.0, 0.45), this.mats.neonGold);
      prop.position.set(px, -6.0, 2.2);
      this.blimpProps.push(prop);
      blimp.add(prop);
    }
    blimp.position.set(0, 82, -20);
    this.blimpGroup = blimp;
    this.group.add(blimp);
  }

  // ==================== ANTI-FLICKER LAYERED GROUND, NON-OVERLAPPING ROADS & MOUNTAINS ====================
  private buildGroundRoadsAndMountains(): void {
    // Layer 0 (y = 0.00): Grass terrain with polygonOffset -> mathematically eliminates Z-fighting at altitude!
    const groundMat = new THREE.MeshStandardMaterial({
      map: this.textures.groundField,
      roughness: 0.9,
      polygonOffset: true,
      polygonOffsetFactor: 4,
      polygonOffsetUnits: 4,
    });
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(960, 960), groundMat);
    ground.rotation.x = -Math.PI * 0.5;
    ground.receiveShadow = true;
    this.group.add(ground);

    // Layer 1 (y = 0.08, top = 0.16): Strictly separated District Concrete Aprons (zero overlap with roads or canal!)
    this.addVisualBox(-90, 0.08, -42, 96, 0.16, 134, this.mats.roadLight);  // Bando Yard (x:-138..-42, z:-109..+25)
    this.addVisualBox(79, 0.08, -32, 62, 0.16, 128, this.mats.roadLight);   // Harbor Yard (x:+48..+110, z:-96..+32)
    this.addVisualBox(202, 0.08, -68, 74, 0.16, 114, this.mats.roadLight);  // Downtown Plaza (x:+165..+239, z:-125..-11)

    // Layer 2 (y = 0.14, top = 0.28): Asphalt Runway & East-West Boulevard (clean 12cm vertical step above aprons!)
    // Main Airfield Runway (x: -7..+7, z: -124..+26 -> stops 18m south of Railway at z=-142!)
    this.addVisualBox(0, 0.14, -49, 14, 0.28, 150, this.mats.road);
    // Main East-West Boulevard (z = +36, x: -132..+112 -> links Bando, Airfield & Harbor cleanly!)
    this.addVisualBox(-10, 0.14, 36, 244, 0.28, 11, this.mats.road);
    // Downtown Coastal Avenue (x = +160..+168, z = -124..+36 -> links Harbor Bridge & Downtown!)
    this.addVisualBox(164, 0.14, -44, 8, 0.28, 160, this.mats.road);

    // Layer 3 (y = 0.305, top = 0.33): Crisp Road Lane Markings (zero Z-fighting!)
    for (let z = 18; z >= -118; z -= 6) {
      this.addVisualBox(0, 0.305, z, 0.55, 0.05, 2.8, this.mats.stripWhite);
    }
    for (let kx = -4.5; kx <= 4.5; kx += 1.8) {
      this.addVisualBox(kx, 0.305, -11, 0.85, 0.05, 3.6, this.mats.stripWhite);
    }
    for (let z = 18; z >= -118; z -= 14) {
      this.addVisualBox(-6.6, 0.38, z, 0.36, 0.24, 0.36, this.mats.neonCyan);
      this.addVisualBox(6.6, 0.38, z, 0.36, 0.24, 0.36, this.mats.neonCyan);
    }
    for (let x = -124; x <= 104; x += 8) {
      this.addVisualBox(x, 0.305, 36, 3.6, 0.05, 0.45, this.mats.stripYellow);
    }

    // Perimeter Arena Concrete Walls at +-254m (with open Railway Tunnel Portals cut cleanly at z = -142!)
    const bound = 254;
    this.addSolidBox(0, 2.8, -bound, bound * 2, 5.6, 2.6, this.mats.concreteDark, 'Muro Perimetral Norte', false);
    this.addSolidBox(0, 2.8, bound, bound * 2, 5.6, 2.6, this.mats.concreteDark, 'Muro Perimetral Sur', false);
    // Split West & East perimeter walls around the Railway Tunnel (z = -150..-134) so train never clips the wall!
    this.addSolidBox(-bound, 2.8, -202, 2.6, 5.6, 104, this.mats.concreteDark, 'Muro Perimetral Oeste', false);
    this.addSolidBox(-bound, 2.8, 60, 2.6, 5.6, 388, this.mats.concreteDark, 'Muro Perimetral Oeste', false);
    this.addSolidBox(bound, 2.8, -202, 2.6, 5.6, 104, this.mats.concreteDark, 'Muro Perimetral Este', false);
    this.addSolidBox(bound, 2.8, 60, 2.6, 5.6, 388, this.mats.concreteDark, 'Muro Perimetral Este', false);

    this.addVisualBox(0, 5.9, -bound, bound * 2, 0.7, 2.8, this.mats.hazard);
    this.addVisualBox(0, 5.9, bound, bound * 2, 0.7, 2.8, this.mats.hazard);

    // Distant Multi-Tier 8-Bit Snow-Capped Mountain Ring (batched!)
    for (let i = 0; i < 40; i++) {
      const angle = (i / 40) * Math.PI * 2;
      const dist = 345 + (i % 4) * 32;
      const h = 50 + ((i * 19) % 72);
      const w = 44 + ((i * 11) % 34);
      const mx = Math.cos(angle) * dist;
      const mz = Math.sin(angle) * dist;
      this.addVisualBox(mx, h * 0.5 - 2, mz, w, h, w, i % 2 === 0 ? this.mats.mtnLight : this.mats.mtnDark);
      if (h > 64) {
        this.addVisualBox(mx, h * 0.9, mz, w * 0.56, h * 0.34, w * 0.56, this.mats.snowCap);
      }
    }
  }

  // ==================== ZONE 1: CENTRAL AIRFIELD (x: -36..+42, z: -124..+28) ====================
  private buildLaunchpadAndAirfield(): void {
    // Launchpad cleanly elevated on top of runway (y = 0.28..0.56 -> zero Z-fighting!)
    this.addVisualBox(0, 0.38, 0, 3.8, 0.2, 3.8, this.mats.steelDark);
    const padTop = new THREE.Mesh(
      new THREE.BoxGeometry(3.2, 0.08, 3.2),
      new THREE.MeshStandardMaterial({ map: this.textures.launchpad, roughness: 0.5 })
    );
    padTop.position.set(0, 0.52, 0);
    padTop.receiveShadow = true;
    this.group.add(padTop);

    for (const [bx, bz] of [[-1.65, -1.65], [1.65, -1.65], [-1.65, 1.65], [1.65, 1.65]]) {
      this.addVisualBox(bx, 0.62, bz, 0.2, 0.24, 0.2, this.mats.neonCyan);
    }

    // Airfield Control Tower at (+26, 0, -24)
    const ctx = 26;
    const ctz = -24;
    this.addSolidBox(ctx, 8.5, ctz, 5.4, 17.0, 5.4, this.mats.towerWall, 'Torre de Control');
    this.addSolidBox(ctx, 18.8, ctz, 8.8, 3.6, 8.8, this.mats.glass, 'Cabina Torre Control');
    this.addSolidBox(ctx, 21.1, ctz, 9.6, 1.0, 9.6, this.mats.steelDark, 'Techo Torre Control');
    this.addVisualBox(ctx, 17.0, ctz, 9.2, 0.65, 9.2, this.mats.hazard);
    this.addSolidBox(ctx, 23.0, ctz, 0.7, 3.0, 0.7, this.mats.white, 'Mástil Radar');
    this.radarDish = new THREE.Group();
    this.radarDish.position.set(ctx, 24.8, ctz);
    this.radarDish.add(new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.9, 0.45), this.mats.orange));
    this.group.add(this.radarDish);

    // Spectator Grandstand West of Runway (-24, 0, -12) with Voxel Spectators
    const crowdColors = [this.mats.orange, this.mats.blue, this.mats.yellow, this.mats.crimson, this.mats.teal, this.mats.white];
    for (let step = 0; step < 3; step++) {
      this.addSolidBox(
        -22 - step * 1.8,
        0.7 + step * 1.1,
        -12,
        2.0,
        1.4 + step * 2.2,
        22.0,
        step % 2 === 0 ? this.mats.concrete : this.mats.steel,
        'Grada FPV'
      );
      for (let cz = -21; cz <= -3; cz += 2.6) {
        if ((Math.round(cz) + step) % 2 === 0) {
          this.addVisualBox(
            -21.6 - step * 1.8,
            2.0 + step * 2.2,
            cz,
            0.65,
            1.15,
            0.65,
            crowdColors[(Math.abs(Math.round(cz)) + step) % crowdColors.length]
          );
        }
      }
    }
    this.addSolidBox(-24.5, 6.4, -12, 7.6, 0.5, 23.0, this.mats.roofMetal, 'Techo Grada FPV');
    this.addVisualBox(-20.7, 6.4, -12, 0.4, 0.75, 22.8, this.mats.hazard);
    for (const dz of [-22, -12, -2]) {
      this.addSolidBox(-27.5, 3.1, dz, 0.6, 6.2, 0.6, this.mats.steelDark, 'Pilar Grada');
    }

    // Parked 8-Bit Bush Plane on East Tarmac (+26, 0, -50)
    const px = 26;
    const pz = -50;
    this.addSolidBox(px, 1.7, pz, 2.2, 1.8, 9.2, this.mats.white, 'Avioneta Estacionada');
    this.addSolidBox(px, 2.4, pz - 1.2, 11.4, 0.35, 2.2, this.mats.orange, 'Ala Avioneta');
    this.addVisualBox(px, 2.7, pz + 4.1, 0.35, 2.2, 1.8, this.mats.crimson);
    this.addVisualBox(px, 1.9, pz + 4.1, 3.8, 0.25, 1.2, this.mats.orange);
    this.addVisualBox(px, 1.7, pz - 4.8, 2.4, 0.28, 0.28, this.mats.steelDark);

    // Twin Airfield Fuel Storage Tanks West of Hangar (-26, 0, -50)
    for (const fz of [-46, -54]) {
      this.addSolidBox(-26, 3.2, fz, 5.2, 6.4, 5.2, this.mats.white, 'Tanque Combustible');
      this.addVisualBox(-26, 4.8, fz, 5.4, 1.1, 5.4, this.mats.hazard);
    }
    this.addSolidBox(-26, 6.8, -50, 2.4, 0.6, 13.0, this.mats.steel, 'Pasarela Tanques');

    // 2 FPV Pit Canopies near Launchpad (+18, 0, +6 & +15)
    for (const pzC of [6, 15]) {
      this.addSolidBox(18, 2.9, pzC, 5.4, 0.4, 5.4, pzC === 6 ? this.mats.contBlue : this.mats.contOrange, 'Carpa Boxes');
      for (const [ox, oz] of [[-2.4, -2.4], [2.4, -2.4], [-2.4, 2.4], [2.4, 2.4]]) {
        this.addSolidBox(18 + ox, 1.4, pzC + oz, 0.28, 2.8, 0.28, this.mats.white, 'Poste Carpa');
      }
    }
  }

  // ==================== MEGA OPEN-ENDED TECH HANGAR (0, 0, -72) ====================
  private buildTechHangar(): void {
    const hz = -72;
    const halfW = 14.5;
    const wallH = 12.5;
    const depth = 36;

    for (const dz of [-16, -5.5, 5.5, 16]) {
      this.addSolidBox(-halfW, wallH * 0.5, hz + dz, 1.8, wallH, 2.0, this.mats.steel, 'Pilar Hangar');
      this.addSolidBox(halfW, wallH * 0.5, hz + dz, 1.8, wallH, 2.0, this.mats.steel, 'Pilar Hangar');
      this.addSolidBox(0, wallH + 0.9, hz + dz, halfW * 2 + 2.6, 1.8, 1.8, this.mats.orange, 'Cercha Techo Hangar');
    }

    this.addSolidBox(-halfW, 10.6, hz, 1.0, 3.8, depth, this.mats.wallLight, 'Pared Superior Hangar');
    this.addSolidBox(halfW, 10.6, hz, 1.0, 3.8, depth, this.mats.wallLight, 'Pared Superior Hangar');
    this.addSolidBox(-8.6, wallH + 2.0, hz, 13.5, 0.9, depth, this.mats.roofMetal, 'Techo Hangar');
    this.addSolidBox(8.6, wallH + 2.0, hz, 13.5, 0.9, depth, this.mats.roofMetal, 'Techo Hangar');
    this.addSolidBox(0, 9.2, hz, halfW * 2 - 2.2, 1.1, 1.2, this.mats.hazard, 'Puente Grúa Interior Hangar');
    this.addVisualBox(0, wallH + 3.8, hz + depth * 0.5 + 0.3, 15.0, 3.6, 0.6, this.mats.billboard);
  }

  // ==================== ZONE 2: WEST INDUSTRIAL BANDO DISTRICT (x: -138..-48, z: -102..+22) ====================
  private buildBandoMegaComplex(): void {
    // A. Twin 58m Dive Towers at (-64, -86) & (-94, -86) with Triple Skybridges
    for (const [tx, tz, lbl] of [
      [-64, -86, 'Torre Dive Este 58m'],
      [-94, -86, 'Torre Dive Oeste 58m'],
    ] as [number, number, string][]) {
      this.addSolidBox(tx, 29, tz, 11.5, 58, 11.5, this.mats.towerWall, lbl);
      for (const hBand of [14, 28, 42, 56]) {
        this.addVisualBox(tx, hBand, tz, 12.1, 1.2, 12.1, this.mats.orange);
      }
      this.addVisualBox(tx, 58.2, tz, 8.8, 0.25, 8.8, this.mats.road);
      this.addSolidBox(tx, 62.5, tz, 0.9, 9.0, 0.9, this.mats.white, 'Antena Torre Dive');
      this.beaconMeshes.push(this.addLiveMeshBox(tx, 67.6, tz, 1.6, 1.6, 1.6, this.mats.beaconRed));
    }
    for (const sy of [18, 34, 50]) {
      this.addSolidBox(-79, sy, -86, 19.0, 1.4, 5.4, this.mats.steel, `Pasarela Gemela ${sy}m`);
      this.addSolidBox(-79, sy + 1.5, -88.5, 19.0, 1.6, 0.45, this.mats.orange, 'Barandilla Pasarela');
      this.addSolidBox(-79, sy + 1.5, -83.5, 19.0, 1.6, 0.45, this.mats.orange, 'Barandilla Pasarela');
    }

    // B. 68m Striped Smoking Smokestack at (-124, 0, -64)
    this.addSolidBox(-124, 34, -64, 5.6, 68, 5.6, this.mats.concrete, 'Chimenea Industrial 68m');
    for (const sy of [16, 32, 48, 62]) {
      this.addVisualBox(-124, sy, -64, 6.0, 3.2, 6.0, this.mats.crimson);
    }
    for (const cy of [26, 48]) {
      this.addSolidBox(-124, cy, -64, 9.4, 0.8, 9.4, this.mats.steel, 'Plataforma Chimenea');
    }
    this.beaconMeshes.push(this.addLiveMeshBox(-124, 69.2, -64, 1.8, 1.8, 1.8, this.mats.beaconRed));

    // C. 3-Story Graffiti Bando Factory at (-64, 0, -22) (spans x:-78..-50, z:-34..-10)
    const bx = -64;
    const bz = -22;
    for (const dx of [-13, -4.3, 4.3, 13]) {
      for (const dz of [-11, 0, 11]) {
        if (Math.abs(dx) < 6 && dz === 0) continue;
        this.addSolidBox(bx + dx, 11.5, bz + dz, 1.7, 23.0, 1.7, this.mats.concrete, 'Columna Fábrica Bando');
      }
    }
    this.addSolidBox(bx + 13.0, 3.8, bz - 5.5, 1.4, 7.6, 9.0, this.mats.graffiti, 'Muro Graffiti Bando');
    this.addSolidBox(bx - 8.6, 11.4, bz + 11.0, 8.6, 7.2, 1.4, this.mats.graffiti, 'Muro Graffiti Bando');
    for (const fy of [7.6, 15.2, 22.8]) {
      this.addSolidBox(bx - 9.2, fy, bz, 9.2, 0.9, 23.8, this.mats.concrete, 'Forjado Fábrica Bando');
      this.addSolidBox(bx + 9.2, fy, bz, 9.2, 0.9, 23.8, this.mats.concrete, 'Forjado Fábrica Bando');
      this.addSolidBox(bx, fy, bz - 8.2, 9.4, 0.9, 7.4, this.mats.concrete, 'Forjado Fábrica Bando');
      this.addSolidBox(bx, fy, bz + 8.2, 9.4, 0.9, 7.4, this.mats.concrete, 'Forjado Fábrica Bando');
    }
    for (const fey of [5.0, 12.5, 20.0]) {
      this.addSolidBox(bx + 15.2, fey, bz + 5.5, 2.6, 0.5, 6.2, this.mats.steel, 'Escalera Incendios Bando');
    }
    this.addSolidBox(bx - 8.5, 25.4, bz - 5, 4.6, 4.2, 4.6, this.mats.steelDark, 'Caseta Ascensor Bando');
    this.addSolidBox(bx + 8.0, 24.4, bz + 5, 3.8, 2.2, 5.2, this.mats.orange, 'Unidad HVAC Bando');
    for (const [wx, wz] of [[-1.5, -1.5], [1.5, -1.5], [-1.5, 1.5], [1.5, 1.5]]) {
      this.addSolidBox(bx + 8 + wx, 25.4, bz - 6 + wz, 0.45, 4.2, 0.45, this.mats.steelDark, 'Pata Depósito Agua');
    }
    this.addSolidBox(bx + 8, 29.2, bz - 6, 4.4, 4.0, 4.4, this.mats.bark, 'Depósito Agua Azotea');
    this.addVisualBox(bx + 8, 31.8, bz - 6, 5.0, 1.2, 5.0, this.mats.roofMetal);
    // Skybridge linking Bando Roof (z=-34) <-> East Dive Tower (z=-80) cleanly!
    this.addSolidBox(-64, 22.8, -57.0, 5.2, 1.2, 46.5, this.mats.orange, 'Pasarela Fábrica-Torre');

    // D. Brick Boiler House (-102, 0, +8) & 3 Storage Silos (-126, 0, -8/+2/+12) + Conveyor
    this.addSolidBox(-102, 6.5, 8, 16.0, 13.0, 12.0, this.mats.brick, 'Nave Calderas Ladrillo');
    this.addSolidBox(-102, 13.5, 8, 17.0, 1.0, 13.0, this.mats.roofMetal, 'Techo Nave Ladrillo');
    this.addVisualBox(-93.8, 4.0, 8, 0.6, 5.2, 4.2, this.mats.neonGold);
    for (let s = 0; s < 3; s++) {
      const sz = -8 + s * 10.0;
      this.addSolidBox(-126, 11.0, sz, 6.2, 22.0, 6.2, this.mats.concrete, 'Silo Industrial 22m');
      this.addVisualBox(-126, 22.4, sz, 6.6, 0.8, 6.6, this.mats.hazard);
    }
    this.addSolidBox(-114, 18.5, 2, 18.0, 2.2, 3.2, this.mats.steel, 'Cinta Transportadora Silos');

    // E. Overhead Pipe Rack at z = -46 linking Factory (-78) <-> Smokestack corridor (-118)
    for (let px = -84; px >= -116; px -= 10) {
      this.addSolidBox(px, 5.5, -50, 1.1, 11.0, 1.1, this.mats.steel, 'Soporte Tuberías');
      this.addSolidBox(px, 5.5, -42, 1.1, 11.0, 1.1, this.mats.steel, 'Soporte Tuberías');
      this.addSolidBox(px, 11.2, -46, 1.2, 1.0, 9.6, this.mats.steelDark, 'Viga Tuberías');
    }
    this.addSolidBox(-100, 12.2, -48, 38.0, 1.3, 1.3, this.mats.yellow, 'Tubería Industrial Amarilla');
    this.addSolidBox(-100, 12.2, -44, 38.0, 1.3, 1.3, this.mats.teal, 'Tubería Industrial Cian');
  }

  // ==================== ZONE 3: NE DOWNTOWN TECH SKYLINE (x: +174..+234, z: -120..-14) ====================
  // Strictly > 12m SOUTH of the Railway Corridor (z = -142) and > 16m EAST of the Canal!
  private buildDowntownSkylineQuarter(): void {
    const towers: [number, number, number, number, number, string][] = [
      [184, -108, 18, 46, 18, 'Rascacielos Tech Norte'],
      [220, -106, 20, 62, 20, 'Torre VXL Central 62m'],
      [184, -68, 16, 38, 16, 'Edificio Cristal Oeste'],
      [220, -66, 18, 52, 18, 'Torre Neon Este 52m'],
      [184, -26, 16, 32, 18, 'Oficinas Puerto'],
      [220, -26, 18, 42, 16, 'Torre Mirador Sur'],
    ];

    towers.forEach(([x, z, w, h, d, lbl], idx) => {
      this.addSolidBox(x, h * 0.5, z, w, h, d, idx % 2 === 0 ? this.mats.skyscraper : this.mats.towerWall, lbl);
      this.addSolidBox(x, h + 2.5, z, w * 0.62, 5.0, d * 0.62, this.mats.steelDark, 'Ático Rascacielos');
      this.addVisualBox(x, h + 0.3, z, w + 0.5, 0.7, d + 0.5, idx % 2 === 0 ? this.mats.neonCyan : this.mats.neonGold);
      if (h >= 46) {
        this.addSolidBox(x, h + 10.5, z, 0.9, 11.0, 0.9, this.mats.white, 'Antena Rascacielos');
        this.beaconMeshes.push(this.addLiveMeshBox(x, h + 16.5, z, 1.5, 1.5, 1.5, this.mats.beaconRed));
      }
    });

    // 2 Elevated Glass Skywalks connecting Downtown Towers
    this.addSolidBox(202, 24.0, -107, 19.0, 3.2, 4.4, this.mats.glass, 'Pasarela Acristalada Downtown');
    this.addSolidBox(202, 34.0, -67, 19.0, 3.2, 4.4, this.mats.glass, 'Pasarela Alta Downtown');
    // Glowing Arcade Neon Billboards facing the Harbor Canal
    this.addVisualBox(175.6, 26.0, -68, 0.6, 6.0, 12.0, this.mats.billboard);
    this.addVisualBox(175.6, 34.0, -108, 0.6, 6.5, 13.0, this.mats.billboard);
  }

  // ==================== ZONE 4: CONTAINER HARBOR, CANAL (z:-130..+64), LIGHTHOUSE & BOATS ====================
  private buildContainerHarborAndCanal(): void {
    // Canal Water strictly bounded inside x: 118..150, z: -130..+64 (stops 12m south of Railway & 34m north of Viaduct!)
    const canalWater = new THREE.Mesh(new THREE.BoxGeometry(32, 0.24, 192), this.mats.water);
    canalWater.position.set(134, 0.22, -33);
    canalWater.receiveShadow = true;
    this.group.add(canalWater);

    // Concrete Quay Walls enclosing the Canal cleanly (zero overlap with Railway or Viaduct!)
    this.addSolidBox(117, 1.2, -33, 2.4, 2.4, 194, this.mats.concreteDark, 'Muelle Oeste Canal', false);
    this.addSolidBox(151, 1.2, -33, 2.4, 2.4, 194, this.mats.concreteDark, 'Muelle Este Canal', false);
    this.addSolidBox(134, 1.2, -130, 36.4, 2.4, 2.4, this.mats.concreteDark, 'Dique Norte Canal', false);
    this.addSolidBox(134, 1.2, 64, 36.4, 2.4, 2.4, this.mats.concreteDark, 'Dique Sur Canal', false);
    this.addVisualBox(117, 2.55, -33, 2.5, 0.28, 194, this.mats.hazard);

    // Corrugated Shipping Container Maze strictly inside x: +52..+100, z: -86..+16
    this.addSolidBox(58, 2.1, -60, 3.8, 4.0, 12.0, this.mats.contBlue, 'Contenedor Azul');
    this.addSolidBox(69, 2.1, -60, 3.8, 4.0, 12.0, this.mats.contTeal, 'Contenedor Verde');
    this.addSolidBox(63.5, 5.9, -60, 15.6, 3.6, 10.0, this.mats.contOrange, 'Contenedor Puente');

    this.addSolidBox(86, 2.1, -48, 12.0, 4.0, 3.8, this.mats.contOrange, 'Contenedor Naranja');
    this.addSolidBox(86, 6.1, -48, 12.0, 4.0, 3.8, this.mats.contYellow, 'Contenedor Amarillo');
    this.addSolidBox(86, 2.1, -30, 12.0, 4.0, 3.8, this.mats.contBlue, 'Contenedor Azul');
    this.addSolidBox(86, 6.1, -30, 12.0, 4.0, 3.8, this.mats.contCrimson, 'Contenedor Rojo');

    this.addSolidBox(60, 2.1, -12, 12.0, 4.0, 3.8, this.mats.contTeal, 'Contenedor Verde');
    this.addSolidBox(60, 2.1, 4, 12.0, 4.0, 3.8, this.mats.contBlue, 'Contenedor Azul');
    this.addSolidBox(60, 6.1, -4, 10.0, 3.8, 19.0, this.mats.contYellow, 'Contenedor Techo');

    // Red-and-White 28m Harbor Lighthouse on NE Canal Headland (156, 0, -124) — 18m south of Railway!
    for (let s = 0; s < 5; s++) {
      this.addSolidBox(
        156,
        2.5 + s * 5.0,
        -124,
        5.0 - s * 0.4,
        5.0,
        5.0 - s * 0.4,
        s % 2 === 0 ? this.mats.crimson : this.mats.white,
        'Faro del Puerto 28m'
      );
    }
    this.addSolidBox(156, 27.5, -124, 3.6, 3.2, 3.6, this.mats.neonGold, 'Linterna Faro');
    this.addSolidBox(156, 29.8, -124, 4.2, 1.4, 4.2, this.mats.crimson, 'Cúpula Faro');
    this.lighthouseBeam = new THREE.Group();
    this.lighthouseBeam.position.set(156, 27.5, -124);
    const beamMat = new THREE.MeshBasicMaterial({ color: 0xfef08a, transparent: true, opacity: 0.28, depthWrite: false });
    const beam1 = new THREE.Mesh(new THREE.BoxGeometry(2.4, 2.2, 34), beamMat);
    beam1.position.z = 18;
    const beam2 = beam1.clone();
    beam2.position.z = -18;
    this.lighthouseBeam.add(beam1, beam2);
    this.group.add(this.lighthouseBeam);

    // Twin 36m Harbor Gantry Cranes at z = -62 & z = +26 with LIVE Sliding Trolleys (y >= 15m -> well above boats!)
    for (const [cz, lbl, phase] of [
      [-62, 'Grúa Portuaria Norte 36m', 0],
      [26, 'Grúa Portuaria Sur 36m', Math.PI],
    ] as [number, string, number][]) {
      this.addSolidBox(102, 17.5, cz - 6, 2.2, 35.0, 2.2, this.mats.yellow, lbl);
      this.addSolidBox(102, 17.5, cz + 6, 2.2, 35.0, 2.2, this.mats.yellow, lbl);
      this.addSolidBox(115, 17.5, cz - 6, 2.2, 35.0, 2.2, this.mats.yellow, lbl);
      this.addSolidBox(115, 17.5, cz + 6, 2.2, 35.0, 2.2, this.mats.yellow, lbl);
      this.addSolidBox(108.5, 20.0, cz - 6, 15.0, 2.0, 2.0, this.mats.hazard, 'Viga Grúa');
      this.addSolidBox(108.5, 20.0, cz + 6, 15.0, 2.0, 2.0, this.mats.hazard, 'Viga Grúa');
      this.addSolidBox(122, 35.8, cz, 50.0, 2.4, 3.6, this.mats.yellow, 'Brazo Grúa Portuaria');

      const trolley = new THREE.Group();
      trolley.position.set(130, 33.0, cz);
      const cab = new THREE.Mesh(new THREE.BoxGeometry(3.8, 3.2, 4.2), this.mats.blue);
      const cable = new THREE.Mesh(new THREE.BoxGeometry(0.45, 14.0, 0.45), this.mats.steelDark);
      cable.position.y = -8.5;
      const load = new THREE.Mesh(
        new THREE.BoxGeometry(4.2, 3.6, 10.0),
        cz < 0 ? this.mats.contCrimson : this.mats.contTeal
      );
      load.position.y = -16.2; // Bottom at y = 15.0m -> 8m above boat masts!
      trolley.add(cab, cable, load);
      this.group.add(trolley);
      this.craneTrolleys.push({ group: trolley, baseX: 128, phase });
    }

    // Steel Truss Arch Bridge spanning Canal at z = -18 (deck y = 10.5m -> boats pass cleanly underneath!)
    const brz = -18;
    this.addSolidBox(134, 10.5, brz, 44.0, 1.8, 12.0, this.mats.concrete, 'Tablero Puente Canal');
    for (const bx of [118, 128, 140, 150]) {
      this.addSolidBox(bx, 16.0, brz - 5.4, 1.2, 10.0, 1.2, this.mats.steel, 'Arco Puente Metálico');
      this.addSolidBox(bx, 16.0, brz + 5.4, 1.2, 10.0, 1.2, this.mats.steel, 'Arco Puente Metálico');
      this.addSolidBox(bx, 21.2, brz, 1.2, 1.2, 12.0, this.mats.orange, 'Cercha Superior Puente');
    }
    this.addSolidBox(134, 21.2, brz - 5.4, 34.0, 1.2, 1.2, this.mats.orange, 'Viga Superior Puente');
    this.addSolidBox(134, 21.2, brz + 5.4, 34.0, 1.2, 1.2, this.mats.orange, 'Viga Superior Puente');

    // LIVE Cargo Barge & Harbor Patrol Boat strictly inside Canal water (z: -116..+52, height <= 6.8m!)
    const barge = new THREE.Group();
    const bHull = new THREE.Mesh(new THREE.BoxGeometry(7.2, 2.2, 20.0), this.mats.steelDark);
    bHull.position.y = 1.3;
    const bDeck = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.4, 19.2), this.mats.crimson);
    bDeck.position.y = 2.5;
    const bBridge = new THREE.Mesh(new THREE.BoxGeometry(5.2, 4.0, 4.0), this.mats.white);
    bBridge.position.set(0, 4.6, 6.8);
    const bGlass = new THREE.Mesh(new THREE.BoxGeometry(5.4, 1.1, 2.4), this.mats.neonCyan);
    bGlass.position.set(0, 5.4, 5.6);
    const bc1 = new THREE.Mesh(new THREE.BoxGeometry(5.4, 2.6, 5.8), this.mats.contOrange);
    bc1.position.set(0, 3.9, -4.8);
    const bc2 = new THREE.Mesh(new THREE.BoxGeometry(5.4, 2.6, 5.8), this.mats.contBlue);
    bc2.position.set(0, 3.9, 1.5);
    const bWake = new THREE.Mesh(new THREE.BoxGeometry(6.0, 0.12, 8.5), this.mats.waterFoam);
    bWake.position.set(0, 0.42, 14.0);
    barge.add(bHull, bDeck, bBridge, bGlass, bc1, bc2, bWake);
    barge.position.set(126, 0, 36);
    this.group.add(barge);
    this.canalBoats.push({ group: barge, dir: -1, speed: 5.0, minZ: -114, maxZ: 50 });

    const patrol = new THREE.Group();
    const pHull = new THREE.Mesh(new THREE.BoxGeometry(3.6, 1.4, 10.0), this.mats.white);
    pHull.position.y = 0.9;
    const pStripe = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.45, 9.6), this.mats.orange);
    pStripe.position.y = 1.3;
    const pCab = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.8, 3.6), this.mats.glass);
    pCab.position.set(0, 2.3, -0.4);
    const pWake = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.12, 7.0), this.mats.waterFoam);
    pWake.position.set(0, 0.42, -8.2);
    patrol.add(pHull, pStripe, pCab, pWake);
    patrol.position.set(142, 0, -90);
    this.group.add(patrol);
    this.canalBoats.push({ group: patrol, dir: 1, speed: 9.2, minZ: -114, maxZ: 50 });
  }

  // ==================== ZONE 5: DEDICATED 280m ELEVATED HIGHWAY VIADUCT (z = +98) + TUNNEL PORTALS + LIVE TRAFFIC ====================
  private buildHighwayViaductAndTraffic(): void {
    const vz = 98;
    const deckY = 14.0;

    this.addSolidBox(0, deckY, vz, 284.0, 2.2, 14.6, this.mats.concrete, 'Autopista Elevada');
    this.addVisualBox(0, deckY + 1.2, vz, 280.0, 0.18, 12.0, this.mats.road);
    for (let hx = -132; hx <= 132; hx += 10) {
      this.addVisualBox(hx, deckY + 1.34, vz, 4.4, 0.08, 0.45, this.mats.stripYellow);
    }
    this.addSolidBox(0, deckY + 1.85, vz - 6.9, 284.0, 1.4, 0.7, this.mats.hazard, 'Quitamiedos Autopista');
    this.addSolidBox(0, deckY + 1.85, vz + 6.9, 284.0, 1.4, 0.7, this.mats.hazard, 'Quitamiedos Autopista');

    // Concrete Highway Tunnel Portals at BOTH ends (x = -144 & x = +144) so cars emerge & vanish seamlessly!
    for (const tx of [-144, 144]) {
      this.addSolidBox(tx, deckY * 0.5, vz, 8.0, deckY + 1.0, 16.4, this.mats.concreteDark, 'Estribo Túnel Autopista');
      this.addSolidBox(tx, deckY + 4.4, vz - 7.4, 8.0, 6.8, 2.2, this.mats.concrete, 'Portal Túnel Autopista');
      this.addSolidBox(tx, deckY + 4.4, vz + 7.4, 8.0, 6.8, 2.2, this.mats.concrete, 'Portal Túnel Autopista');
      this.addSolidBox(tx, deckY + 8.4, vz, 8.4, 2.2, 17.2, this.mats.concreteDark, 'Dintel Túnel Autopista');
      // Dark interior tunnel backing plane
      this.addVisualBox(tx + (tx < 0 ? -3.4 : 3.4), deckY + 4.4, vz, 0.8, 6.8, 13.0, this.mats.steelDark);
    }

    // 11 Twin-Column Piers + Highway Streetlamps + Overhead Neon Billboards
    for (let px = -120; px <= 120; px += 24) {
      this.addSolidBox(px, deckY * 0.5, vz - 4.4, 2.8, deckY, 2.8, this.mats.concreteDark, 'Pilar Viaducto');
      this.addSolidBox(px, deckY * 0.5, vz + 4.4, 2.8, deckY, 2.8, this.mats.concreteDark, 'Pilar Viaducto');
      this.addVisualBox(px, deckY + 4.5, vz - 6.9, 0.35, 6.2, 0.35, this.mats.steelDark);
      this.addVisualBox(px, deckY + 7.5, vz - 5.7, 0.5, 0.35, 2.8, this.mats.steelDark);
      this.addVisualBox(px, deckY + 7.3, vz - 4.6, 0.8, 0.25, 0.8, this.mats.neonGold);

      if (px % 72 === 0) {
        this.addSolidBox(px, deckY + 6.4, vz - 7.1, 0.9, 9.4, 0.9, this.mats.steel, 'Pórtico Señal Autopista');
        this.addSolidBox(px, deckY + 6.4, vz + 7.1, 0.9, 9.4, 0.9, this.mats.steel, 'Pórtico Señal Autopista');
        this.addSolidBox(px, deckY + 11.0, vz, 1.4, 3.0, 15.8, this.mats.billboard, 'Cartel Luminoso Autopista');
      }
    }

    // LIVE 10 Colorful Cars & Semi-Trucks cruising cleanly between the two Tunnel Portals!
    const carMats = [this.mats.crimson, this.mats.blue, this.mats.yellow, this.mats.teal, this.mats.orange, this.mats.white];
    for (let i = 0; i < 10; i++) {
      const dir: 1 | -1 = i % 2 === 0 ? 1 : -1;
      const isTruck = i % 3 === 0;
      const car = new THREE.Group();
      const bodyMat = carMats[i % carMats.length];

      if (isTruck) {
        const cab = new THREE.Mesh(new THREE.BoxGeometry(2.6, 2.2, 2.2), this.mats.orange);
        cab.position.set(dir * 3.4, 1.2, 0);
        const trailer = new THREE.Mesh(new THREE.BoxGeometry(6.8, 2.8, 2.4), this.mats.contBlue);
        trailer.position.set(-dir * 1.4, 1.5, 0);
        const hl = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.45, 1.9), this.mats.neonGold);
        hl.position.set(dir * 4.8, 0.7, 0);
        const tl = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.45, 2.0), this.mats.beaconRed);
        tl.position.set(-dir * 4.9, 0.7, 0);
        car.add(cab, trailer, hl, tl);
      } else {
        const chassis = new THREE.Mesh(new THREE.BoxGeometry(4.4, 1.1, 2.0), bodyMat);
        chassis.position.y = 0.7;
        const cabin = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.85, 1.75), this.mats.glass);
        cabin.position.set(-dir * 0.2, 1.55, 0);
        const hl = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.35, 1.6), this.mats.neonGold);
        hl.position.set(dir * 2.25, 0.7, 0);
        const tl = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.35, 1.6), this.mats.beaconRed);
        tl.position.set(-dir * 2.25, 0.7, 0);
        car.add(chassis, cabin, hl, tl);
      }

      car.position.set(-124 + i * 26, deckY + 1.35, vz + (dir === 1 ? 3.2 : -3.2));
      this.group.add(car);
      this.highwayVehicles.push({
        group: car,
        dir,
        speed: isTruck ? 15 + (i % 3) * 2 : 21 + (i % 4) * 3.5,
        minX: -138,
        maxX: 138,
      });
    }

    // Drift Slalom Pylons & 3 Powerloop Arches in dedicated South Meadow (z: +52..+74)
    for (let i = 0; i < 8; i++) {
      const sx = -42 + i * 12;
      const sz = 54 + (i % 2 === 0 ? -4 : 10);
      this.addSolidBox(sx, 6.0, sz, 1.1, 12.0, 1.1, i % 2 === 0 ? this.mats.orange : this.mats.white, 'Pilón Slalom Drift');
      this.addVisualBox(sx, 12.4, sz, 1.4, 0.8, 1.4, this.mats.neonCyan);
    }
    for (const ax of [-26, 0, 26]) {
      this.addSolidBox(ax - 5.5, 5.5, 70, 1.1, 11.0, 1.1, this.mats.steel, 'Arco Powerloop');
      this.addSolidBox(ax + 5.5, 5.5, 70, 1.1, 11.0, 1.1, this.mats.steel, 'Arco Powerloop');
      this.addSolidBox(ax, 11.2, 70, 12.2, 1.2, 1.2, this.mats.hazard, 'Travesaño Powerloop');
    }
  }

  // ==================== DEDICATED ZERO-OBSTRUCTION RAILWAY CORRIDOR (z = -142) + LIVE FREIGHT TRAIN ====================
  private buildRailroadAndFreightTrain(): void {
    const rz = -142;

    // Raised Stone Ballast Bed (y = 0.0..0.34) & Steel Rails (y = 0.42) — 100% clear across x = -250..+250!
    this.addVisualBox(0, 0.17, rz, 502, 0.34, 5.2, this.mats.concreteDark);
    this.addVisualBox(0, 0.42, rz - 1.15, 502, 0.16, 0.28, this.mats.steel);
    this.addVisualBox(0, 0.42, rz + 1.15, 502, 0.16, 0.28, this.mats.steel);
    for (let tx = -244; tx <= 244; tx += 4.0) {
      this.addVisualBox(tx, 0.36, rz, 0.55, 0.08, 3.6, this.mats.bark);
    }

    // Steel Railway Overpass Frame north of the Canal Bulkhead (x = 114..154, z = -142)
    this.addSolidBox(134, 3.4, rz - 3.2, 42.0, 6.2, 0.9, this.mats.steel, 'Puente Ferroviario Norte');
    this.addSolidBox(134, 3.4, rz + 3.2, 42.0, 6.2, 0.9, this.mats.steel, 'Puente Ferroviario Norte');
    this.addSolidBox(134, 6.8, rz, 42.0, 0.9, 7.2, this.mats.orange, 'Cercha Puente Ferroviario');

    // East & West Concrete Railway Tunnel Portals integrated cleanly into the Perimeter Walls!
    for (const px of [-250, 250]) {
      this.addSolidBox(px, 3.8, rz - 4.4, 8.0, 7.6, 2.4, this.mats.concrete, 'Portal Túnel Tren');
      this.addSolidBox(px, 3.8, rz + 4.4, 8.0, 7.6, 2.4, this.mats.concrete, 'Portal Túnel Tren');
      this.addSolidBox(px, 8.4, rz, 8.4, 2.2, 11.4, this.mats.concreteDark, 'Dintel Túnel Tren');
      this.addVisualBox(px + (px < 0 ? -3.4 : 3.4), 3.8, rz, 0.8, 7.2, 6.4, this.mats.steelDark);
    }

    // LIVE 8-Bit Freight Train (Locomotive + 5 Wagons, ZERO clipping with any building/wall/tree!)
    const train = new THREE.Group();
    const locoBody = new THREE.Mesh(new THREE.BoxGeometry(11.5, 3.4, 3.2), this.mats.crimson);
    locoBody.position.set(0, 2.2, 0);
    const locoCab = new THREE.Mesh(new THREE.BoxGeometry(3.8, 4.4, 3.3), this.mats.steelDark);
    locoCab.position.set(-3.2, 2.9, 0);
    const locoWin = new THREE.Mesh(new THREE.BoxGeometry(4.0, 1.1, 2.5), this.mats.neonGold);
    locoWin.position.set(-3.2, 3.8, 0);
    const locoStripe = new THREE.Mesh(new THREE.BoxGeometry(11.7, 0.65, 3.3), this.mats.hazard);
    locoStripe.position.set(0, 1.3, 0);
    const stack = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.8, 1.1), this.mats.steelDark);
    stack.position.set(3.4, 4.4, 0);
    const headlamp = new THREE.Mesh(new THREE.BoxGeometry(0.4, 1.0, 1.2), this.mats.neonGold);
    headlamp.position.set(5.9, 2.6, 0);
    train.add(locoBody, locoCab, locoWin, locoStripe, stack, headlamp);

    const wagonMats = [this.mats.contBlue, this.mats.contOrange, this.mats.contYellow, this.mats.contTeal, this.mats.contCrimson];
    for (let w = 0; w < 5; w++) {
      const wx = -12.8 - w * 11.8;
      const bed = new THREE.Mesh(new THREE.BoxGeometry(10.6, 0.7, 3.0), this.mats.steelDark);
      bed.position.set(wx, 0.9, 0);
      const cargo = new THREE.Mesh(new THREE.BoxGeometry(9.8, 3.0, 2.9), wagonMats[w]);
      cargo.position.set(wx, 2.7, 0);
      train.add(bed, cargo);
    }

    train.position.set(this.trainX, 0.45, rz);
    this.freightTrain = train;
    this.group.add(train);
  }

  // ==================== ZONE 6: SW WIND FARM RIDGE & CANYON ARCHES (x: -232..-116, z: +124..+228) ====================
  private buildWindFarmAndCanyonRidge(): void {
    this.addSolidBox(-184, 7.0, 182, 84, 14, 76, this.mats.cliff, 'Meseta Cañón');
    this.addVisualBox(-184, 14.35, 182, 84, 0.7, 76, this.mats.cliffTop);
    this.addSolidBox(-190, 19.5, 192, 48, 11, 44, this.mats.cliff, 'Cumbre Cañón');
    this.addVisualBox(-190, 25.35, 192, 48, 0.7, 44, this.mats.cliffTop);

    // Giant Fly-Through Natural Canyon Rock Arch at (-142, 0, +144)
    this.addSolidBox(-156, 11.0, 144, 9.0, 22.0, 10.0, this.mats.cliff, 'Pilar Arco Roca');
    this.addSolidBox(-128, 11.0, 144, 9.0, 22.0, 10.0, this.mats.cliff, 'Pilar Arco Roca');
    this.addSolidBox(-142, 22.5, 144, 38.0, 5.5, 10.5, this.mats.cliff, 'Arco Natural Cañón');
    this.addVisualBox(-142, 25.6, 144, 38.0, 0.8, 10.6, this.mats.cliffTop);

    // 78m Mountain Radio Relay Mast on Summit (-190, 25, +192)
    for (let seg = 0; seg < 6; seg++) {
      this.addSolidBox(
        -190,
        29.5 + seg * 9.0,
        192,
        3.6 - seg * 0.35,
        9.0,
        3.6 - seg * 0.35,
        seg % 2 === 0 ? this.mats.crimson : this.mats.white,
        'Torre Radio Cumbre 78m'
      );
    }
    this.beaconMeshes.push(this.addLiveMeshBox(-190, 80.0, 192, 2.2, 2.2, 2.2, this.mats.beaconRed));

    // 4 Towering 48m Wind Turbines with LIVE SPINNING 3-BLADE ROTORS (100% clear of all buildings & roads!)
    const turbineCoords: [number, number, number][] = [
      [-160, 14, 160],
      [-210, 14, 158],
      [-182, 0, 74],
      [-216, 0, 20],
    ];
    turbineCoords.forEach(([wx, baseY, wz]) => {
      const towerH = 44;
      this.addSolidBox(wx, baseY + towerH * 0.5, wz, 2.8, towerH, 2.8, this.mats.white, 'Torre Aerogenerador');
      this.addSolidBox(wx, baseY + towerH + 1.5, wz, 3.6, 3.4, 7.2, this.mats.wallLight, 'Góndola Aerogenerador');

      const hub = new THREE.Group();
      hub.position.set(wx, baseY + towerH + 1.5, wz - 4.0);
      hub.add(new THREE.Mesh(new THREE.BoxGeometry(2.2, 2.2, 2.4), this.mats.orange));
      for (let b = 0; b < 3; b++) {
        const bladeGroup = new THREE.Group();
        bladeGroup.rotation.z = (b * Math.PI * 2) / 3;
        const blade = new THREE.Mesh(new THREE.BoxGeometry(1.4, 19.0, 0.55), this.mats.white);
        blade.position.y = 10.0;
        const tip = new THREE.Mesh(new THREE.BoxGeometry(1.42, 3.2, 0.58), this.mats.crimson);
        tip.position.y = 18.2;
        bladeGroup.add(blade, tip);
        hub.add(bladeGroup);
      }
      this.turbineHubs.push(hub);
      this.group.add(hub);
    });
  }

  // ==================== ZONE 7: SE STADIUM FREESTYLE BOWL (x: +68..+170, z: +138..+214) ====================
  private buildFreestyleStadiumBowl(): void {
    const sx = 118;
    const sz = 176;
    this.addVisualBox(sx, 0.14, sz, 96, 0.28, 76, this.mats.road);
    this.addVisualBox(sx, 0.30, sz, 76, 0.06, 56, this.mats.roadLight);

    for (const [ox, oz] of [[-44, -34], [44, -34], [-44, 34], [44, 34]]) {
      this.addSolidBox(sx + ox, 15.0, sz + oz, 2.0, 30.0, 2.0, this.mats.steel, 'Torre Iluminación Estadio');
      this.addSolidBox(sx + ox, 30.6, sz + oz, 6.4, 2.8, 2.2, this.mats.neonGold, 'Foco Estadio');
    }

    this.addSolidBox(sx - 24, 15.0, sz, 3.2, 30.0, 3.2, this.mats.blue, 'Pilar Mega-Arco');
    this.addSolidBox(sx + 24, 15.0, sz, 3.2, 30.0, 3.2, this.mats.blue, 'Pilar Mega-Arco');
    this.addSolidBox(sx, 30.6, sz, 52.0, 3.0, 3.4, this.mats.orange, 'Mega-Arco Freestyle 30m');
    this.addVisualBox(sx, 28.9, sz, 44.0, 0.8, 3.7, this.mats.neonCyan);

    for (const hx of [sx - 18, sx + 18]) {
      this.addSolidBox(hx, 8.0, sz - 18, 1.0, 16.0, 1.0, this.mats.steel, 'Soporte Aro Dive');
      this.addSolidBox(hx - 4.5, 16.0, sz - 18, 1.0, 9.0, 1.0, this.mats.neonMint, 'Aro Freestyle');
      this.addSolidBox(hx + 4.5, 16.0, sz - 18, 1.0, 9.0, 1.0, this.mats.neonMint, 'Aro Freestyle');
      this.addSolidBox(hx, 20.5, sz - 18, 10.0, 1.0, 1.0, this.mats.neonMint, 'Aro Freestyle');
      this.addSolidBox(hx, 11.5, sz - 18, 10.0, 1.0, 1.0, this.mats.neonMint, 'Aro Freestyle');
    }
  }

  // ==================== ZONE 8: HYDROELECTRIC DAM (z = -206), ANIMATED WATERFALLS & POWER PYLONS ====================
  private buildHydroelectricDamAndPylons(): void {
    const dz = -206;

    // Downstream Plunge Pool strictly north of Railway (z: -198..-158 -> 16m north of tracks!)
    const damPool = new THREE.Mesh(new THREE.BoxGeometry(160, 0.24, 42), this.mats.water);
    damPool.position.set(0, 0.22, -179);
    damPool.receiveShadow = true;
    this.group.add(damPool);
    // Basin concrete retention edge at z = -158
    this.addSolidBox(0, 0.9, -158, 164, 1.8, 2.0, this.mats.concreteDark, 'Muro Embalse Presa', false);

    this.addSolidBox(0, 22.5, dz, 160.0, 23.0, 14.0, this.mats.concrete, 'Presa Hidroeléctrica 34m');
    this.addSolidBox(-62, 5.5, dz, 36.0, 11.0, 14.0, this.mats.concreteDark, 'Base Presa');
    this.addSolidBox(-18, 5.5, dz, 24.0, 11.0, 14.0, this.mats.concreteDark, 'Pilar Presa');
    this.addSolidBox(18, 5.5, dz, 24.0, 11.0, 14.0, this.mats.concreteDark, 'Pilar Presa');
    this.addSolidBox(62, 5.5, dz, 36.0, 11.0, 14.0, this.mats.concreteDark, 'Base Presa');

    this.addVisualBox(0, 34.2, dz, 160.0, 0.4, 12.0, this.mats.road);
    for (const tx of [-54, 54]) {
      this.addSolidBox(tx, 39.5, dz, 7.2, 11.0, 7.2, this.mats.towerWall, 'Torre Toma Presa');
      this.addVisualBox(tx, 45.4, dz, 7.8, 1.0, 7.8, this.mats.orange);
    }

    // 3 Animated Cascading Pixel Waterfalls + Foam Plunge Basins!
    for (const wx of [-18, 18, -56]) {
      this.addLiveMeshBox(wx, 17.0, dz + 7.6, 9.2, 34.0, 1.2, this.mats.waterfall);
      this.addVisualBox(wx, 1.3, dz + 9.4, 12.0, 2.4, 4.6, this.mats.waterFoam);
    }

    // Cable-Stay Suspension Footbridge across Dam Pool at z = -168 (26m north of Railway!)
    this.addSolidBox(0, 9.0, -168, 88.0, 1.2, 4.6, this.mats.steel, 'Puente Colgante Presa');
    this.addSolidBox(-32, 15.0, -168, 1.6, 30.0, 5.6, this.mats.orange, 'Pilar Puente Colgante');
    this.addSolidBox(32, 15.0, -168, 1.6, 30.0, 5.6, this.mats.orange, 'Pilar Puente Colgante');

    // 5 High-Voltage Steel Transmission Pylons (28m) strictly CLEAR of Railway & Bando buildings!
    const pylonCoords: [number, number][] = [
      [-92, -168],
      [-148, -166],
      [-152, -112],
      [-152, -70],
      [-152, -26],
    ];
    for (const [px, pz] of pylonCoords) {
      this.addSolidBox(px, 14.0, pz, 2.4, 28.0, 2.4, this.mats.steel, 'Torre Alta Tensión 28m');
      this.addSolidBox(px, 23.0, pz, 11.0, 1.0, 1.2, this.mats.steel, 'Cruceta Alta Tensión');
      this.addSolidBox(px, 17.5, pz, 8.6, 1.0, 1.2, this.mats.steel, 'Cruceta Alta Tensión');
    }
  }

  // ==================== EAST DIMENSIONAL RACE PORTAL -> APEX SKY-CANYON CIRCUIT ====================
  private buildEastDimensionalPortal(): void {
    // Concrete & cyber-lit plaza + causeway linking Downtown Coastal Avenue (x=164) to Portal (x=218, z=50)
    this.addVisualBox(212, 0.08, 50, 56, 0.16, 44, this.mats.roadLight);
    this.addVisualBox(186, 0.14, 50, 54, 0.28, 16, this.mats.road);
    // Crisp glowing edge trims along the approach runway
    this.addVisualBox(186, 0.31, 42.4, 50, 0.08, 0.45, this.mats.neonCyan);
    this.addVisualBox(186, 0.31, 57.6, 50, 0.08, 0.45, this.mats.neonCyan);

    // 2 Twin Telemetry Radar Towers flanking the Portal Plaza
    for (const tz of [30, 70]) {
      this.addSolidBox(228, 7.5, tz, 3.6, 15.0, 3.6, this.mats.steelDark, 'Torre Baliza Portal');
      this.addVisualBox(228, 15.8, tz, 4.2, 1.4, 4.2, this.mats.neonCyan);
      this.addSolidBox(228, 18.5, tz, 0.6, 4.4, 0.6, this.mats.white, 'Antena Baliza Portal');
      this.beaconMeshes.push(this.addLiveMeshBox(228, 21.1, tz, 1.3, 1.3, 1.3, this.mats.neonGold));
    }

    // Monumental Stargate Dimensional Portal at East Side (218, 0, 50), facing West (-X)
    const portal = new PortalMonument(
      {
        id: 'portal_to_apex',
        targetWorld: 'apex_circuit',
        label: 'Circuito Apex Sky-Canyon',
        position: new THREE.Vector3(218, 0, 50),
        rotY: Math.PI * 0.5, // local -Z faces -X (West toward Airfield!)
        signTexture: this.textures.portalSignApex,
        hazardTexture: this.textures.hazardStripe,
        primaryColor: 0xa855f7,
        secondaryColor: 0x38bdf8,
        beaconHeight: 165,
        withApproachChevrons: true,
      },
      this.colliders
    );
    this.portalMonuments.push(portal);
    this.portals.push(portal.trigger);
    this.group.add(portal.group);
  }

  // ==================== 16 COLLIDABLE FPV RACE GATES (ALL 100% CLEAR OF TRAIN & OBSTACLES) ====================
  private buildRaceCircuit16(): void {
    const gateSpecs = [
      { pos: new THREE.Vector3(0, 0.28, -24), rotY: 0 },         // 1. Airfield Runway
      { pos: new THREE.Vector3(0, 0.28, -72), rotY: 0 },         // 2. Inside Mega Tech Hangar
      { pos: new THREE.Vector3(0, 0.28, -114), rotY: 0 },        // 3. Runway North End (clear of train!)
      { pos: new THREE.Vector3(38.5, 1.0, -168), rotY: 0 },      // 4. Hydroelectric Dam Spillway (straight & clear of bridge!)
      { pos: new THREE.Vector3(63.5, 0.2, -78), rotY: 0 },       // 5. Harbor Container Tunnel Approach
      { pos: new THREE.Vector3(86, 0.2, -39), rotY: -1.57 },     // 6. Container Canyon Alley
      { pos: new THREE.Vector3(134, 11.6, -18), rotY: -1.57 },   // 7. Over Canal Truss Bridge
      { pos: new THREE.Vector3(108.5, 1.5, 26), rotY: 0 },       // 8. Under South Gantry Crane
      { pos: new THREE.Vector3(118, 1.5, 136), rotY: 0 },        // 9. Stadium Entry
      { pos: new THREE.Vector3(118, 4.0, 176), rotY: 1.57 },     // 10. Under 30m Neon Mega-Arch
      { pos: new THREE.Vector3(48, 1.0, 98), rotY: 1.57 },       // 11. Highway Viaduct Drift East
      { pos: new THREE.Vector3(-48, 1.0, 98), rotY: 1.57 },      // 12. Highway Viaduct Drift West
      { pos: new THREE.Vector3(-142, 4.0, 144), rotY: 0.2 },     // 13. Through Natural Canyon Arch
      { pos: new THREE.Vector3(-126, 4.0, 36), rotY: 0 },        // 14. Boulevard -> Bando Silos
      { pos: new THREE.Vector3(-64, 0.4, -22), rotY: 0 },        // 15. Through 3-Story Bando Factory
      { pos: new THREE.Vector3(-32, 2.0, -34), rotY: 0.85 },     // 16. Return to Airfield Launchpad
    ];

    gateSpecs.forEach((spec, idx) => {
      const w = 8.4;
      const h = 6.2;

      const gate = buildProRaceGate({
        index: idx,
        gateNumber: idx + 1,
        basePosition: spec.pos,
        rotY: spec.rotY,
        width: w,
        height: h,
        variant: 'megapark',
        textures: this.textures,
      });
      this.group.add(gate.group);

      const axisY = new THREE.Vector3(0, 1, 0);
      const leftWorld = new THREE.Vector3(-w * 0.5, h * 0.5, 0).applyAxisAngle(axisY, spec.rotY).add(spec.pos);
      const rightWorld = new THREE.Vector3(w * 0.5, h * 0.5, 0).applyAxisAngle(axisY, spec.rotY).add(spec.pos);
      const topWorld = new THREE.Vector3(0, h, 0).applyAxisAngle(axisY, spec.rotY).add(spec.pos);

      this.colliders.push({
        min: new THREE.Vector3(leftWorld.x - 0.42, spec.pos.y, leftWorld.z - 0.42),
        max: new THREE.Vector3(leftWorld.x + 0.42, spec.pos.y + h, leftWorld.z + 0.42),
        label: `Poste Gate ${idx + 1}`,
      });
      this.colliders.push({
        min: new THREE.Vector3(rightWorld.x - 0.42, spec.pos.y, rightWorld.z - 0.42),
        max: new THREE.Vector3(rightWorld.x + 0.42, spec.pos.y + h, rightWorld.z + 0.42),
        label: `Poste Gate ${idx + 1}`,
      });
      const halfSpanX = Math.max(0.48, Math.abs(Math.cos(spec.rotY)) * (w * 0.5));
      const halfSpanZ = Math.max(0.48, Math.abs(Math.sin(spec.rotY)) * (w * 0.5));
      this.colliders.push({
        min: new THREE.Vector3(topWorld.x - halfSpanX, topWorld.y - 0.42, topWorld.z - halfSpanZ),
        max: new THREE.Vector3(topWorld.x + halfSpanX, topWorld.y + 0.42, topWorld.z + halfSpanZ),
        label: `Arco Gate ${idx + 1}`,
      });

      // Keep trees well clear of every race gate opening!
      this.exclusionZones.push({
        minX: spec.pos.x - 9,
        maxX: spec.pos.x + 9,
        minZ: spec.pos.z - 9,
        maxZ: spec.pos.z + 9,
      });

      this.gates.push(gate);
    });

    this.highlightActiveGate(0);
  }

  public setCircuit(circuitId: CircuitId): void {
    this.activeCircuitId = circuitId;
    if (circuitId === 'custom' && this.customGates.length >= 2) {
      this.gates.forEach((g) => (g.group.visible = false));
      this.customGates.forEach((g) => (g.group.visible = true));
      this.activeCircuitIndices = this.customGates.map((_, i) => i);
      this.highlightActiveGate(0);
      return;
    }
    this.customGates.forEach((g) => (g.group.visible = false));
    if (circuitId === 'grand_tour') {
      this.activeCircuitIndices = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15];
    } else if (circuitId === 'bando_tech') {
      this.activeCircuitIndices = [0, 1, 14, 15, 13, 12, 11, 2];
    } else if (circuitId === 'viaduct_sprint') {
      this.activeCircuitIndices = [0, 10, 11, 12, 8, 9, 7, 15];
    } else {
      this.activeCircuitIndices = [0, 1, 2, 3, 4, 5, 6, 7];
    }

    const activeSet = new Set(this.activeCircuitIndices);
    this.gates.forEach((g, i) => {
      g.group.visible = activeSet.has(i);
    });
    this.highlightActiveGate(0);
  }

  public addCustomGate(pos: THREE.Vector3, rotY: number): number {
    const groundY = Math.max(0.4, pos.y - 3.1);
    const gate = buildProRaceGate({
      index: this.customGates.length,
      gateNumber: this.customGates.length + 1,
      basePosition: new THREE.Vector3(pos.x, groundY, pos.z),
      rotY,
      width: 9.0,
      height: 6.4,
      variant: 'custom',
      textures: this.textures,
    });
    this.group.add(gate.group);
    this.customGates.push(gate);
    if (this.customGates.length >= 2) {
      this.setCircuit('custom');
    }
    return this.customGates.length;
  }

  public clearCustomGates(): void {
    for (const cg of this.customGates) {
      this.group.remove(cg.group);
    }
    this.customGates.length = 0;
    if (this.activeCircuitId === 'custom') {
      this.setCircuit('grand_tour');
    }
  }

  public exportCustomTrackCode(): string {
    const compact = this.customGates.map((g) => [
      Math.round(g.position.x),
      Math.round(g.position.y),
      Math.round(g.position.z),
      Math.round(g.group.rotation.y * 100) / 100,
    ]);
    return btoa(JSON.stringify(compact));
  }

  private getGateSourceList(): RaceGate[] {
    return this.activeCircuitId === 'custom' && this.customGates.length >= 2 ? this.customGates : this.gates;
  }

  public getCircuitGateCount(): number {
    return this.activeCircuitIndices.length || this.gates.length;
  }

  public getActiveGate(): RaceGate {
    const src = this.getGateSourceList();
    const worldIdx = this.activeCircuitIndices[this.activeGateIndex] ?? 0;
    return src[worldIdx] ?? this.gates[0];
  }

  public getNextGateAfterActive(): RaceGate {
    const src = this.getGateSourceList();
    const nextStep = (this.activeGateIndex + 1) % this.getCircuitGateCount();
    const worldIdx = this.activeCircuitIndices[nextStep] ?? 0;
    return src[worldIdx] ?? this.gates[0];
  }

  public getCircuitGates(): RaceGate[] {
    const src = this.getGateSourceList();
    return this.activeCircuitIndices.map((idx) => src[idx]).filter(Boolean);
  }

  public highlightActiveGate(circuitStepIdx: number): void {
    const src = this.getGateSourceList();
    const count = this.getCircuitGateCount();
    this.activeGateIndex = ((circuitStepIdx % count) + count) % count;
    const activeWorldIdx = this.activeCircuitIndices[this.activeGateIndex] ?? 0;
    const nextWorldIdx = this.activeCircuitIndices[(this.activeGateIndex + 1) % count] ?? 0;

    highlightProRaceGates(
      src,
      activeWorldIdx,
      nextWorldIdx,
      this.activeCircuitId === 'custom' ? 0xec4899 : 0x38bdf8
    );

    if (this.guideLine && src[activeWorldIdx] && src[nextWorldIdx]) {
      const a = src[activeWorldIdx].position;
      const b = src[nextWorldIdx].position;
      this.guideLinePositions[0] = a.x;
      this.guideLinePositions[1] = a.y;
      this.guideLinePositions[2] = a.z;
      this.guideLinePositions[3] = b.x;
      this.guideLinePositions[4] = b.y;
      this.guideLinePositions[5] = b.z;
      (this.guideLine.geometry.attributes.position as THREE.BufferAttribute).needsUpdate = true;
    }
  }

  public checkGateCrossing(prevPos: THREE.Vector3, nextPos: THREE.Vector3): boolean {
    const gate = this.getActiveGate();
    if (!gate) return false;

    const toPrev = prevPos.clone().sub(gate.position);
    const toNext = nextPos.clone().sub(gate.position);

    const d1 = toPrev.dot(gate.normal);
    const d2 = toNext.dot(gate.normal);
    if ((d1 >= 0 && d2 < 0) || (d1 <= 0 && d2 > 0)) {
      const mid = prevPos.clone().lerp(nextPos, 0.5);
      const horizDist = Math.hypot(mid.x - gate.position.x, mid.z - gate.position.z);
      const vertDist = Math.abs(mid.y - gate.position.y);
      if (horizDist < gate.width * 0.56 && vertDist < gate.height * 0.58) {
        this.highlightActiveGate((this.activeGateIndex + 1) % this.getCircuitGateCount());
        return true;
      }
    }
    return false;
  }

  public checkPortalCrossing(prevPos: THREE.Vector3, nextPos: THREE.Vector3): PortalTrigger | null {
    for (const pm of this.portalMonuments) {
      if (pm.checkCrossing(prevPos, nextPos)) return pm.trigger;
    }
    return null;
  }

  public checkBoostRingPass(_prevPos: THREE.Vector3, _nextPos: THREE.Vector3): BoostRing | null {
    return null;
  }

  public getZoneName(pos: THREE.Vector3): string {
    if (pos.x > 165 && pos.z > 20 && pos.z < 82) return 'PORTAL APEX';
    if (pos.z < -154) return 'PRESA';
    if (pos.x > 162 && pos.z < 56) return 'DOWNTOWN';
    if (pos.x < -112 && pos.z > 118) return 'CAÑÓN EÓLICO';
    if (pos.x < -40 && pos.z <= 30) return 'BANDO';
    if (pos.x > 46 && pos.z < 68) return 'PUERTO';
    if (pos.x > 55 && pos.z >= 124) return 'ESTADIO';
    if (pos.z >= 82 && pos.z <= 114) return 'VIADUCTO';
    return 'AERÓDROMO';
  }

  public applyAtmosphere(
    preset: AtmospherePreset,
    scene: THREE.Scene,
    lights: { ambient: THREE.AmbientLight; hemi: THREE.HemisphereLight; sun: THREE.DirectionalLight; fill: THREE.DirectionalLight }
  ): void {
    const sunMat = this.sunCore.material as THREE.MeshBasicMaterial;
    const skyScreenMat = this.mats.skyscraper as THREE.MeshStandardMaterial;
    const towerMat = this.mats.towerWall as THREE.MeshStandardMaterial;

    if (preset === 'day') {
      this.isStormActive = false;
      this.skyMat.uniforms.uTopColor.value.setHex(0x1f78f0);
      this.skyMat.uniforms.uMidColor.value.setHex(0x70c4ff);
      this.skyMat.uniforms.uHorizonColor.value.setHex(0xe5f7ff);
      scene.background = new THREE.Color(0x74c6ff);
      scene.fog = new THREE.FogExp2(0xd6f1ff, 0.00092);
      lights.ambient.color.setHex(0xffffff);
      lights.ambient.intensity = 0.58;
      lights.hemi.color.setHex(0xe2f5ff);
      lights.hemi.groundColor.setHex(0x5c8f4d);
      lights.hemi.intensity = 1.18;
      lights.sun.color.setHex(0xfff6e0);
      lights.sun.intensity = 2.35;
      lights.sun.position.set(85, 130, 75);
      lights.fill.color.setHex(0x90d5ff);
      lights.fill.intensity = 0.72;
      this.sunCore.position.set(280, 340, 220);
      sunMat.color.setHex(0xfff6b8);
      this.starField.visible = false;
      skyScreenMat.emissive.setHex(0x000000);
      skyScreenMat.emissiveIntensity = 0;
      towerMat.emissive.setHex(0x000000);
      towerMat.emissiveIntensity = 0;
    } else if (preset === 'sunset') {
      this.isStormActive = false;
      this.skyMat.uniforms.uTopColor.value.setHex(0x2d1b4e);
      this.skyMat.uniforms.uMidColor.value.setHex(0xc84b31);
      this.skyMat.uniforms.uHorizonColor.value.setHex(0xffb84d);
      scene.background = new THREE.Color(0xd96b43);
      scene.fog = new THREE.FogExp2(0xe88b5a, 0.00145);
      lights.ambient.color.setHex(0xffd2b3);
      lights.ambient.intensity = 0.52;
      lights.hemi.color.setHex(0xff9a62);
      lights.hemi.groundColor.setHex(0x3a2d4c);
      lights.hemi.intensity = 1.05;
      lights.sun.color.setHex(0xff9234);
      lights.sun.intensity = 2.65;
      lights.sun.position.set(-140, 46, -110);
      lights.fill.color.setHex(0x9d7bff);
      lights.fill.intensity = 0.85;
      this.sunCore.position.set(-340, 95, -240);
      sunMat.color.setHex(0xff7733);
      this.starField.visible = false;
      skyScreenMat.emissive.setHex(0x38bdf8);
      skyScreenMat.emissiveIntensity = 0.25;
      towerMat.emissive.setHex(0x452b16);
      towerMat.emissiveIntensity = 0.2;
    } else if (preset === 'night') {
      this.isStormActive = false;
      this.skyMat.uniforms.uTopColor.value.setHex(0x050814);
      this.skyMat.uniforms.uMidColor.value.setHex(0x0f1b38);
      this.skyMat.uniforms.uHorizonColor.value.setHex(0x1f2654);
      scene.background = new THREE.Color(0x080e20);
      scene.fog = new THREE.FogExp2(0x101936, 0.00165);
      lights.ambient.color.setHex(0x6e85b7);
      lights.ambient.intensity = 0.42;
      lights.hemi.color.setHex(0x4f78c4);
      lights.hemi.groundColor.setHex(0x161c2e);
      lights.hemi.intensity = 0.75;
      lights.sun.color.setHex(0x88b4ff);
      lights.sun.intensity = 1.05;
      lights.sun.position.set(-80, 120, 90);
      lights.fill.color.setHex(0xff4d8d);
      lights.fill.intensity = 0.65;
      this.sunCore.position.set(-260, 300, 220);
      sunMat.color.setHex(0xdbeafe); // 8-bit Neon Moon
      this.starField.visible = true;
      skyScreenMat.emissive.setHex(0x38bdf8);
      skyScreenMat.emissiveIntensity = 0.55;
      towerMat.emissive.setHex(0x1e3a5f);
      towerMat.emissiveIntensity = 0.35;
    } else if (preset === 'storm') {
      this.isStormActive = true;
      this.skyMat.uniforms.uTopColor.value.setHex(0x0b1120);
      this.skyMat.uniforms.uMidColor.value.setHex(0x1e293b);
      this.skyMat.uniforms.uHorizonColor.value.setHex(0x334155);
      scene.background = new THREE.Color(0x1e293b);
      scene.fog = new THREE.FogExp2(0x283548, 0.0042);
      lights.ambient.color.setHex(0x94a3b8);
      lights.ambient.intensity = 0.45;
      lights.hemi.color.setHex(0x64748b);
      lights.hemi.groundColor.setHex(0x1e293b);
      lights.hemi.intensity = 0.72;
      lights.sun.color.setHex(0xcbd5e1);
      lights.sun.intensity = 0.95;
      lights.sun.position.set(50, 120, 60);
      lights.fill.color.setHex(0x38bdf8);
      lights.fill.intensity = 0.55;
      this.sunCore.position.set(220, 260, 180);
      sunMat.color.setHex(0x475569);
      this.starField.visible = false;
      skyScreenMat.emissive.setHex(0x38bdf8);
      skyScreenMat.emissiveIntensity = 0.45;
      towerMat.emissive.setHex(0x1e3a5f);
      towerMat.emissiveIntensity = 0.25;
    } else {
      this.isStormActive = false;
      // Industrial Fog
      this.skyMat.uniforms.uTopColor.value.setHex(0x64748b);
      this.skyMat.uniforms.uMidColor.value.setHex(0x94a3b8);
      this.skyMat.uniforms.uHorizonColor.value.setHex(0xcbd5e1);
      scene.background = new THREE.Color(0x94a3b8);
      scene.fog = new THREE.FogExp2(0xb8c6d6, 0.0068);
      lights.ambient.color.setHex(0xe2e8f0);
      lights.ambient.intensity = 0.72;
      lights.hemi.color.setHex(0xdbe4ef);
      lights.hemi.groundColor.setHex(0x52616b);
      lights.hemi.intensity = 0.95;
      lights.sun.color.setHex(0xf1f5f9);
      lights.sun.intensity = 1.25;
      lights.sun.position.set(60, 90, 60);
      lights.fill.color.setHex(0x94a3b8);
      lights.fill.intensity = 0.5;
      this.sunCore.position.set(220, 260, 180);
      sunMat.color.setHex(0xe2e8f0);
      this.starField.visible = false;
      skyScreenMat.emissive.setHex(0x000000);
      skyScreenMat.emissiveIntensity = 0;
      towerMat.emissive.setHex(0x000000);
      towerMat.emissiveIntensity = 0;
    }
  }

  // ==================== AUTOMATICALLY VALIDATED COLLIDABLE PINE & OAK GROVES (ZERO CLIPPING!) ====================
  private isAreaClearForTree(x: number, z: number): boolean {
    const r = 4.2;
    if (Math.abs(x) > 242 || Math.abs(z) > 242) return false;
    for (const ex of this.exclusionZones) {
      if (x + r > ex.minX && x - r < ex.maxX && z + r > ex.minZ && z - r < ex.maxZ) {
        return false;
      }
    }
    for (const c of this.colliders) {
      if (c.min.y < 10 && x + r > c.min.x && x - r < c.max.x && z + r > c.min.z && z - r < c.max.z) {
        return false;
      }
    }
    return true;
  }

  private buildCollidableForest(): void {
    const candidates: [number, number][] = [
      // Airfield green fringes
      [-26, -34], [-34, 14], [34, -8], [38, -46], [32, -88], [-32, -104],
      // North valley hills (strictly north of railway z < -158)
      [-116, -172], [-148, -196], [-178, -176], [-212, -192], [-226, -168],
      [118, -174], [148, -192], [182, -176], [216, -186], [228, -214],
      [-132, -222], [134, -222], [188, -220], [-192, -222],
      // East coastal parkland (south of Downtown z > +4)
      [182, 8], [208, 18], [232, 6], [186, 42], [214, 52], [234, 38],
      [184, 78], [214, 88], [234, 76], [198, 124], [226, 134], [202, 168],
      [228, 182], [204, 214], [230, 224], [176, 232],
      // South Parkland & Meadow Woods (strictly south of highway z > 122)
      [38, 134], [14, 152], [-16, 142], [-44, 158], [-74, 144], [-96, 168],
      [-68, 198], [-32, 212], [6, 202], [40, 220], [82, 232], [138, 234],
      [-12, 178], [24, 182], [-56, 178], [-86, 220], [-44, 232],
      // West Industrial & Wind-Farm Foothills (strictly west of x = -164)
      [-172, -108], [-198, -88], [-226, -106], [-232, -68], [-178, -44],
      [-208, -28], [-232, -16], [-172, 18], [-196, 44], [-232, 54],
      [-168, 54], [-108, 56], [-84, 56], [-64, 66], [-216, 98], [-234, 114],
      // Mid-park scenic groves (between Harbor, Boulevard & Slalom)
      [64, 54], [84, 56], [100, 62], [72, 72], [96, 74],
      [-76, 72], [-96, 72], [-116, 70],
    ];

    candidates.forEach(([x, z], idx) => {
      if (!this.isAreaClearForTree(x, z)) return;
      const isPine = idx % 2 === 0;
      const trunkH = isPine ? 4.8 + (idx % 3) * 1.4 : 4.2 + (idx % 3) * 1.2;
      const leafMat = isPine ? this.mats.pineLeaf : this.mats.foliage;

      this.addSolidBox(x, trunkH * 0.5, z, 1.1, trunkH, 1.1, this.mats.bark, 'Tronco de Árbol', false);
      this.addSolidBox(x, trunkH + 1.4, z, isPine ? 4.8 : 5.2, 3.2, isPine ? 4.8 : 5.2, leafMat, 'Copa de Árbol', false);
      this.addSolidBox(x, trunkH + 4.1, z, isPine ? 3.2 : 3.6, 2.6, isPine ? 3.2 : 3.6, leafMat, 'Copa de Árbol', false);
      this.addVisualBox(x, trunkH + 6.2, z, isPine ? 1.6 : 2.0, 2.0, isPine ? 1.6 : 2.0, leafMat);
    });
  }

  // ==================== 2 FLOCKS OF LIVE FLAPPING 8-BIT SOARING BIRDS ====================
  private buildSoaringBirdFlocks(): void {
    const birdMat = new THREE.MeshBasicMaterial({ color: 0xf8fafc });
    const tipMat = new THREE.MeshBasicMaterial({ color: 0x1e293b });
    const centers = [
      new THREE.Vector3(-76, 52, -52),
      new THREE.Vector3(6, 42, -172),
    ];

    for (let f = 0; f < 2; f++) {
      for (let b = 0; b < 7; b++) {
        const g = new THREE.Group();
        const body = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.3, 1.25), birdMat);
        const wingL = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.14, 0.55), b % 2 === 0 ? birdMat : tipMat);
        wingL.position.x = -0.8;
        const wingR = wingL.clone();
        wingR.position.x = 0.8;
        g.add(body, wingL, wingR);
        this.group.add(g);

        this.birds.push({
          group: g,
          wingL,
          wingR,
          center: centers[f].clone().add(new THREE.Vector3(0, (b % 3) * 4.5, 0)),
          radius: 28 + (b % 4) * 9,
          angle: (b / 7) * Math.PI * 2,
          angularSpeed: (f === 0 ? 0.34 : -0.38) + (b % 3) * 0.04,
          flapPhase: b * 1.1,
          bobAmp: 1.4 + (b % 3) * 0.6,
        });
      }
    }
  }

  private buildWindSock(): void {
    const pole = new THREE.Mesh(new THREE.BoxGeometry(0.24, 5.6, 0.24), this.mats.white);
    pole.position.set(-8.5, 2.8, -6.5);
    this.group.add(pole);
    this.colliders.push({
      min: new THREE.Vector3(-8.65, 0, -6.65),
      max: new THREE.Vector3(-8.35, 5.6, -6.35),
      label: 'Poste Manga Viento',
    });

    this.windSockPivot.position.set(-8.5, 5.45, -6.5);
    for (let i = 0; i < 4; i++) {
      const size = 0.46 - i * 0.06;
      const seg = new THREE.Mesh(
        new THREE.BoxGeometry(size, size, 0.48),
        i % 2 === 0 ? this.mats.orange : this.mats.white
      );
      seg.position.set(0, 0, 0.36 + i * 0.46);
      this.windSegments.push(seg);
      this.windSockPivot.add(seg);
    }
    this.group.add(this.windSockPivot);
  }

  private buildParticlePools(): void {
    const smokeGeo = new THREE.BoxGeometry(1.6, 1.6, 1.6);
    const smokeMat = new THREE.MeshBasicMaterial({ color: 0xe2e8f0, transparent: true, opacity: 0.72 });
    const stackTop = new THREE.Vector3(-124, 68.5, -64);
    for (let i = 0; i < 16; i++) {
      const isTrain = i >= 10;
      const m = new THREE.Mesh(smokeGeo, smokeMat);
      this.group.add(m);
      this.smokePuffs.push({
        mesh: m,
        origin: isTrain ? this.trainSteamOrigin : stackTop,
        vel: new THREE.Vector3(1.6, isTrain ? 4.2 : 5.4, 0.6),
        life: (i % 6) * 0.75,
        maxLife: isTrain ? 2.2 : 4.4,
        baseScale: isTrain ? 0.65 : 1.6,
      });
    }

    const sprayGeo = new THREE.BoxGeometry(1.8, 1.8, 1.8);
    const sprayMat = new THREE.MeshBasicMaterial({ color: 0xe0f7ff, transparent: true, opacity: 0.62 });
    const fallXs = [-18, 18, -56];
    for (let i = 0; i < 12; i++) {
      const m = new THREE.Mesh(sprayGeo, sprayMat);
      this.group.add(m);
      this.sprayPuffs.push({
        mesh: m,
        origin: new THREE.Vector3(fallXs[i % 3] + ((i % 4) - 1.5) * 1.6, 1.8, -196),
        vel: new THREE.Vector3((Math.random() - 0.5) * 1.6, 3.2 + (i % 3) * 0.7, 2.0),
        life: (i % 4) * 0.55,
        maxLife: 2.2,
        baseScale: 1.1,
      });
    }

    const dustGeo = new THREE.BoxGeometry(0.18, 0.18, 0.18);
    for (let i = 0; i < 36; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: i % 2 === 0 ? 0xf5ecd6 : 0x76b868,
        transparent: true,
        opacity: 0.8,
      });
      const m = new THREE.Mesh(dustGeo, mat);
      m.visible = false;
      this.group.add(m);
      this.dustParticles.push({ mesh: m, vel: new THREE.Vector3(), life: 0 });
    }

    const streakGeo = new THREE.BoxGeometry(0.06, 0.06, 1.55);
    for (let i = 0; i < 28; i++) {
      const mat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.58 });
      const m = new THREE.Mesh(streakGeo, mat);
      m.visible = false;
      this.group.add(m);
      this.speedStreaks.push({ mesh: m, life: 0 });
    }

    // 8-Bit Voxel Water Splash Pool
    const splashGeo = new THREE.BoxGeometry(0.24, 0.24, 0.24);
    for (let i = 0; i < 40; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: i % 3 === 0 ? 0xffffff : i % 2 === 0 ? 0x7dd3fc : 0x22c7e5,
        transparent: true,
        opacity: 0.88,
      });
      const m = new THREE.Mesh(splashGeo, mat);
      m.visible = false;
      this.group.add(m);
      this.splashParticles.push({ mesh: m, vel: new THREE.Vector3(), life: 0 });
    }

    // 3D Storm Rain Streaks Pool (follows player in Storm mode!)
    const rainGeo = new THREE.BoxGeometry(0.05, 1.35, 0.05);
    const rainMat = new THREE.MeshBasicMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.48 });
    for (let i = 0; i < 64; i++) {
      const drop = new THREE.Mesh(rainGeo, rainMat);
      drop.visible = false;
      drop.rotation.z = 0.14;
      this.group.add(drop);
      this.rainDrops.push(drop);
    }
  }

  public consumeThunderEvent(): boolean {
    if (!this.thunderReady) return false;
    this.thunderReady = false;
    return true;
  }

  public getLightningIntensity(): number {
    return this.lightningFlashLife;
  }

  /**
   * Dynamic Texel-Snapped Sun Shadow Frustum Following!
   * Keeps crisp shadows over Downtown, Hydroelectric Dam, Canyon & Bando across the entire 508m Megapark!
   */
  public updateDynamicSunShadow(sun: THREE.DirectionalLight, focusPos: THREE.Vector3): void {
    const snap = 4.0;
    const sx = Math.round(focusPos.x / snap) * snap;
    const sz = Math.round(focusPos.z / snap) * snap;
    sun.target.position.set(sx, 0, sz);
    sun.target.updateMatrixWorld();
    sun.position.set(sx + 85, 130, sz + 75);
  }

  private buildFlightTrailAndGuideRibbon(): void {
    // 1. Holographic next-gate guide line
    const gGeo = new THREE.BufferGeometry();
    gGeo.setAttribute('position', new THREE.BufferAttribute(this.guideLinePositions, 3));
    this.guideLine = new THREE.Line(
      gGeo,
      new THREE.LineBasicMaterial({ color: 0x38d399, transparent: true, opacity: 0.42 })
    );
    this.group.add(this.guideLine);

    // 2. Vibrant LED / Contrail Flight Trail behind aircraft
    const tGeo = new THREE.BufferGeometry();
    tGeo.setAttribute('position', new THREE.BufferAttribute(this.trailPositions, 3));
    tGeo.setDrawRange(0, 0);
    this.trailMat = new THREE.LineBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.72,
    });
    this.trailLine = new THREE.Line(tGeo, this.trailMat);
    this.trailLine.frustumCulled = false;
    this.group.add(this.trailLine);
  }

  public clearFlightTrail(): void {
    this.trailCount = 0;
    this.trailLine.geometry.setDrawRange(0, 0);
  }

  public emitWaterSplash(pos: THREE.Vector3, intensity = 1.0): void {
    const count = Math.round(8 + intensity * 12);
    for (let i = 0; i < count; i++) {
      const p = this.splashParticles[this.splashCursor];
      this.splashCursor = (this.splashCursor + 1) % this.splashParticles.length;
      p.mesh.visible = true;
      p.mesh.position.set(pos.x + (Math.random() - 0.5) * 0.7, 0.36, pos.z + (Math.random() - 0.5) * 0.7);
      const ang = Math.random() * Math.PI * 2;
      const spd = (1.6 + Math.random() * 3.8) * intensity;
      p.vel.set(Math.cos(ang) * spd, (2.2 + Math.random() * 4.2) * intensity, Math.sin(ang) * spd);
      p.life = 0.42 + Math.random() * 0.35;
    }
  }

  private initDynamicColliderPool(): void {
    // 1 Freight Train + 10 Highway Vehicles + 2 Canal Boats + 2 Crane Loads + 1 Blimp + 4 Turbine Rotors = 20 dynamic boxes!
    const total = 1 + this.highwayVehicles.length + this.canalBoats.length + this.craneTrolleys.length + 1 + this.turbineHubs.length;
    for (let i = 0; i < total; i++) {
      this.dynamicColliders.push({
        min: new THREE.Vector3(),
        max: new THREE.Vector3(),
        velocity: new THREE.Vector3(),
        label: 'Actor Dinámico',
      });
    }
  }

  public getDynamicColliders(): DynamicAabb[] {
    return this.dynamicColliders;
  }

  public getTrainPosition(): THREE.Vector3 {
    return this.freightTrain ? this.freightTrain.position : new THREE.Vector3(this.trainX, 2.5, -142);
  }

  public getBlimpPosition(): THREE.Vector3 {
    return this.blimpGroup ? this.blimpGroup.position : new THREE.Vector3(0, 82, -20);
  }

  public updateFlightTrail(pos: THREE.Vector3, accentHex: number, active: boolean, isNight: boolean, dt: number): void {
    this.trailMat.color.setHex(accentHex);
    this.trailMat.opacity = isNight ? 0.95 : 0.55;
    if (!active) return;

    this.trailSampleAccum += dt;
    if (this.trailSampleAccum < 0.025) return;
    this.trailSampleAccum = 0;

    if (this.trailCount < this.trailMaxPts) {
      const idx = this.trailCount * 3;
      this.trailPositions[idx] = pos.x;
      this.trailPositions[idx + 1] = pos.y;
      this.trailPositions[idx + 2] = pos.z;
      this.trailCount++;
    } else {
      // Shift left by 1 vertex
      this.trailPositions.copyWithin(0, 3);
      const last = (this.trailMaxPts - 1) * 3;
      this.trailPositions[last] = pos.x;
      this.trailPositions[last + 1] = pos.y;
      this.trailPositions[last + 2] = pos.z;
    }
    this.trailLine.geometry.setDrawRange(0, this.trailCount);
    (this.trailLine.geometry.attributes.position as THREE.BufferAttribute).needsUpdate = true;
  }

  // Pre-allocated scratch vectors for zero-GC updateWorld()!
  private readonly _velDir = new THREE.Vector3();
  private readonly _streakTarget = new THREE.Vector3();

  public updateWorld(
    dronePos: THREE.Vector3,
    droneVel: THREE.Vector3,
    totalThrustN: number,
    windWorld: THREE.Vector3,
    dt: number,
    timeSec: number
  ): void {
    // 1. Animated Flowing Canal Water & Fast-Cascading Hydroelectric Dam Waterfalls
    this.textures.waterCanal.offset.y = (timeSec * 0.14) % 1;
    this.textures.waterfallPixel.offset.y = (timeSec * 1.35) % 1;

    // 1b. Animate East Dimensional Portal Monument & Pro Race Gates
    for (const pm of this.portalMonuments) {
      pm.update(dt, timeSec);
    }
    const activeWorldIdx = this.activeCircuitIndices[this.activeGateIndex] ?? 0;
    animateProRaceGates(this.getGateSourceList(), activeWorldIdx, timeSec);

    // 2. Drifting Voxel Clouds
    for (let i = 0; i < this.clouds.length; i++) {
      this.clouds[i].position.x += (1.1 + (i % 3) * 0.45) * dt;
      if (this.clouds[i].position.x > 440) this.clouds[i].position.x = -440;
    }

    // 3. Patrolling Giant VXL-FPV Blimp
    if (this.blimpGroup) {
      const a = timeSec * 0.085;
      const bx = Math.cos(a) * 145;
      const bz = Math.sin(a * 2) * 85 - 20;
      const nextX = Math.cos(a + 0.02) * 145;
      const nextZ = Math.sin((a + 0.02) * 2) * 85 - 20;
      this.blimpGroup.position.set(bx, 82 + Math.sin(timeSec * 0.7) * 2.2, bz);
      this.blimpGroup.rotation.y = Math.atan2(bx - nextX, bz - nextZ);
      for (const prop of this.blimpProps) prop.rotation.z += 22 * dt;
    }

    // 4. Live 2-Lane Highway Traffic (emerges & vanishes cleanly inside Tunnel Portals!)
    for (const v of this.highwayVehicles) {
      v.group.position.x += v.dir * v.speed * dt;
      if (v.dir === 1 && v.group.position.x > v.maxX) v.group.position.x = v.minX;
      if (v.dir === -1 && v.group.position.x < v.minX) v.group.position.x = v.maxX;
    }

    // 5. Live Industrial Freight Train (emerges from West Tunnel Portal -> enters East Tunnel Portal, ZERO building collisions!)
    if (this.freightTrain) {
      this.trainX += 16.5 * dt;
      if (this.trainX > 256) this.trainX = -244;
      this.freightTrain.position.x = this.trainX;
      this.trainSteamOrigin.set(this.trainX + 3.4, 5.4, -142);
    }

    // 6. Live Navigating Canal Cargo Barge & Harbor Patrol Boat (cleanly bounded inside Canal!)
    for (const b of this.canalBoats) {
      b.group.position.z += b.dir * b.speed * dt;
      b.group.position.y = Math.sin(timeSec * 2.4 + b.speed) * 0.12;
      if (b.dir === 1 && b.group.position.z > b.maxZ) b.group.position.z = b.minZ;
      if (b.dir === -1 && b.group.position.z < b.minZ) b.group.position.z = b.maxZ;
    }

    // 7. Live Harbor Crane Trolleys
    for (const ct of this.craneTrolleys) {
      ct.group.position.x = ct.baseX + Math.sin(timeSec * 0.35 + ct.phase) * 14.0;
    }

    // 8. Live Flapping Soaring Bird Flocks
    for (const b of this.birds) {
      b.angle += b.angularSpeed * dt;
      const x = b.center.x + Math.cos(b.angle) * b.radius;
      const z = b.center.z + Math.sin(b.angle) * b.radius;
      const y = b.center.y + Math.sin(timeSec * 1.4 + b.flapPhase) * b.bobAmp;
      const nx = b.center.x + Math.cos(b.angle + Math.sign(b.angularSpeed) * 0.05) * b.radius;
      const nz = b.center.z + Math.sin(b.angle + Math.sign(b.angularSpeed) * 0.05) * b.radius;
      b.group.position.set(x, y, z);
      b.group.rotation.y = Math.atan2(nx - x, nz - z);
      const flap = Math.sin(timeSec * 8.5 + b.flapPhase) * 0.55;
      b.wingL.rotation.z = flap;
      b.wingR.rotation.z = -flap;
    }

    // 9. Wind Turbines, Control Tower Radar, Lighthouse Beam & Aviation Beacons
    for (let i = 0; i < this.turbineHubs.length; i++) {
      this.turbineHubs[i].rotation.z -= (0.9 + (i % 2) * 0.25) * dt;
    }
    if (this.radarDish) this.radarDish.rotation.y += 1.8 * dt;
    if (this.lighthouseBeam) this.lighthouseBeam.rotation.y += 1.15 * dt;

    const blinkOn = Math.floor(timeSec * 2.2) % 2 === 0;
    for (const b of this.beaconMeshes) b.visible = blinkOn;

    // 10. Smokestack Plume, Train Steam & Waterfall Mist Spray
    for (const p of this.smokePuffs) {
      p.life += dt;
      if (p.life >= p.maxLife) p.life = 0;
      const tNorm = p.life / p.maxLife;
      p.mesh.position.set(
        p.origin.x + p.vel.x * p.life + Math.sin(timeSec * 2 + p.life) * 0.8,
        p.origin.y + p.vel.y * p.life,
        p.origin.z + p.vel.z * p.life
      );
      p.mesh.scale.setScalar(p.baseScale * (0.7 + tNorm * 2.3));
    }
    for (const p of this.sprayPuffs) {
      p.life += dt;
      if (p.life >= p.maxLife) p.life = 0;
      const tNorm = p.life / p.maxLife;
      p.mesh.position.set(
        p.origin.x + p.vel.x * p.life,
        p.origin.y + p.vel.y * p.life,
        p.origin.z + p.vel.z * p.life
      );
      p.mesh.scale.setScalar(p.baseScale * (0.6 + tNorm * 1.8));
    }

    // 11. Windsock
    const windSpeed = windWorld.length();
    if (windSpeed > 0.05) {
      this.windSockPivot.rotation.y = Math.atan2(windWorld.x, windWorld.z);
    }
    const droop = THREE.MathUtils.clamp(1.0 - windSpeed / 12, 0.05, 0.85);
    for (let idx = 0; idx < this.windSegments.length; idx++) {
      this.windSegments[idx].position.y = -idx * 0.24 * droop + Math.sin(timeSec * (5 + windSpeed) + idx) * 0.05;
    }

    // 12. Ground-Effect Propwash Dust & High-Speed Air Streaks (Zero-GC!)
    if (dronePos.y < 3.0 && totalThrustN > 2.5) {
      const spawnCount = totalThrustN > 18 ? 2 : 1;
      for (let k = 0; k < spawnCount; k++) {
        const p = this.dustParticles[this.dustCursor];
        this.dustCursor = (this.dustCursor + 1) % this.dustParticles.length;
        const angle = Math.random() * Math.PI * 2;
        const rad = 0.28 + Math.random() * 0.65;
        p.mesh.visible = true;
        p.mesh.position.set(dronePos.x + Math.cos(angle) * rad, 0.34, dronePos.z + Math.sin(angle) * rad);
        const outSpeed = 1.6 + totalThrustN * 0.12;
        p.vel.set(Math.cos(angle) * outSpeed, 0.55 + Math.random() * 1.1, Math.sin(angle) * outSpeed);
        p.life = 0.35 + Math.random() * 0.25;
      }
    }

    for (const p of this.dustParticles) {
      if (p.life > 0) {
        p.life -= dt;
        p.vel.y -= 3.2 * dt;
        p.mesh.position.addScaledVector(p.vel, dt);
        if (p.mesh.position.y < 0.28) p.mesh.position.y = 0.28;
        if (p.life <= 0) p.mesh.visible = false;
      }
    }

    const speed = droneVel.length();
    if (speed > 13) {
      this._velDir.copy(droneVel).divideScalar(speed);
      const s = this.speedStreaks[this.streakCursor];
      this.streakCursor = (this.streakCursor + 1) % this.speedStreaks.length;
      s.mesh.visible = true;
      s.mesh.position
        .copy(dronePos)
        .addScaledVector(this._velDir, 7 + Math.random() * 7);
      s.mesh.position.x += (Math.random() - 0.5) * 6.5;
      s.mesh.position.y += (Math.random() - 0.5) * 4.2;
      s.mesh.position.z += (Math.random() - 0.5) * 6.5;
      this._streakTarget.copy(s.mesh.position).add(this._velDir);
      s.mesh.lookAt(this._streakTarget);
      s.life = 0.2;
    }

    for (const s of this.speedStreaks) {
      if (s.life > 0) {
        s.life -= dt;
        if (s.life <= 0) s.mesh.visible = false;
      }
    }

    // 13. Update Water Splash Voxels & Storm Rain / Lightning!
    for (const p of this.splashParticles) {
      if (p.life > 0) {
        p.life -= dt;
        p.vel.y -= 9.5 * dt;
        p.mesh.position.addScaledVector(p.vel, dt);
        if (p.mesh.position.y < 0.25) p.mesh.position.y = 0.25;
        if (p.life <= 0) p.mesh.visible = false;
      }
    }

    if (this.isStormActive) {
      for (let i = 0; i < this.rainDrops.length; i++) {
        const drop = this.rainDrops[i];
        drop.visible = true;
        drop.position.y -= 34 * dt;
        drop.position.x += 4.5 * dt;
        if (drop.position.y < Math.max(0, dronePos.y - 14) || drop.position.distanceToSquared(dronePos) > 42 * 42) {
          drop.position.set(
            dronePos.x + (Math.random() - 0.5) * 44,
            dronePos.y + 8 + Math.random() * 24,
            dronePos.z + (Math.random() - 0.5) * 44
          );
        }
      }
      this.lightningTimer -= dt;
      if (this.lightningTimer <= 0) {
        this.lightningFlashLife = 1.0;
        this.lightningTimer = 4.5 + Math.random() * 6.5;
        this.pendingThunderDelay = 0.45 + Math.random() * 0.7;
      }
      if (this.lightningFlashLife > 0) {
        this.lightningFlashLife = Math.max(0, this.lightningFlashLife - dt * 4.8);
      }
      if (this.pendingThunderDelay > 0) {
        this.pendingThunderDelay -= dt;
        if (this.pendingThunderDelay <= 0) {
          this.pendingThunderDelay = -1;
          this.thunderReady = true;
        }
      }
    } else {
      if (this.rainDrops.length > 0 && this.rainDrops[0].visible) {
        for (const d of this.rainDrops) d.visible = false;
      }
      this.lightningFlashLife = 0;
    }

    // 14. Sync Zero-GC Dynamic Actor Colliders (Train, Cars, Boats, Cranes, Blimp, Turbine Blades!)
    let cursor = 0;
    if (this.freightTrain && cursor < this.dynamicColliders.length) {
      const dc = this.dynamicColliders[cursor++];
      const tx = this.freightTrain.position.x;
      dc.min.set(tx - 66, 0.45, -143.8);
      dc.max.set(tx + 6.2, 4.65, -140.2);
      dc.velocity.set(16.5, 0, 0);
      dc.label = 'Tren de Mercancías';
      dc.rideable = true;
      dc.actorType = 'train';
    }
    for (const v of this.highwayVehicles) {
      if (cursor >= this.dynamicColliders.length) break;
      const dc = this.dynamicColliders[cursor++];
      const p = v.group.position;
      dc.min.set(p.x - 3.6, p.y, p.z - 1.3);
      dc.max.set(p.x + 3.6, p.y + 2.8, p.z + 1.3);
      dc.velocity.set(v.dir * v.speed, 0, 0);
      dc.label = 'Tráfico Autopista';
      dc.rideable = true;
      dc.actorType = 'car';
    }
    for (let bi = 0; bi < this.canalBoats.length; bi++) {
      if (cursor >= this.dynamicColliders.length) break;
      const b = this.canalBoats[bi];
      const dc = this.dynamicColliders[cursor++];
      const p = b.group.position;
      const isBarge = bi === 0;
      dc.min.set(p.x - (isBarge ? 3.6 : 1.9), 0.3, p.z - (isBarge ? 10 : 5));
      dc.max.set(p.x + (isBarge ? 3.6 : 1.9), isBarge ? 5.2 : 3.2, p.z + (isBarge ? 10 : 5));
      dc.velocity.set(0, 0, b.dir * b.speed);
      dc.label = isBarge ? 'Barcaza Canal' : 'Patrullera Canal';
      dc.rideable = isBarge;
      dc.actorType = 'boat';
    }
    for (const ct of this.craneTrolleys) {
      if (cursor >= this.dynamicColliders.length) break;
      const dc = this.dynamicColliders[cursor++];
      const p = ct.group.position;
      dc.min.set(p.x - 2.3, p.y - 18.0, p.z - 5.2);
      dc.max.set(p.x + 2.3, p.y - 14.2, p.z + 5.2);
      dc.velocity.set(Math.cos(timeSec * 0.35 + ct.phase) * 14.0 * 0.35, 0, 0);
      dc.label = 'Contenedor Grúa';
      dc.rideable = true;
      dc.actorType = 'crane';
    }
    if (this.blimpGroup && cursor < this.dynamicColliders.length) {
      const dc = this.dynamicColliders[cursor++];
      const p = this.blimpGroup.position;
      dc.min.set(p.x - 8, p.y - 6, p.z - 14);
      dc.max.set(p.x + 8, p.y + 6, p.z + 14);
      dc.velocity.set(0, 0, 0);
      dc.label = 'Dirigible VXL-FPV';
      dc.rideable = true;
      dc.actorType = 'blimp';
    }
    for (const hub of this.turbineHubs) {
      if (cursor >= this.dynamicColliders.length) break;
      const dc = this.dynamicColliders[cursor++];
      const p = hub.position;
      // Moving blade tip hitbox synchronized with blade 0 rotation
      const tipAng = hub.rotation.z;
      const bx = p.x + Math.cos(tipAng) * 11;
      const by = p.y + Math.sin(tipAng) * 11;
      dc.min.set(bx - 3.2, by - 3.2, p.z - 1.2);
      dc.max.set(bx + 3.2, by + 3.2, p.z + 1.2);
      dc.velocity.set(-Math.sin(tipAng) * 10, Math.cos(tipAng) * 10, 0);
      dc.label = 'Aspa Aerogenerador';
      dc.rideable = false;
      dc.actorType = 'turbine';
    }
  }
}
