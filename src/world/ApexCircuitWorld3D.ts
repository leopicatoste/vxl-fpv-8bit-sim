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
  WorldLights,
} from './WorldTypes';

interface SlidingPiston {
  group: THREE.Group;
  center: THREE.Vector3;
  axis: THREE.Vector3;
  amp: number;
  speed: number;
  phase: number;
  halfSize: THREE.Vector3;
  label: string;
}

interface SpinningRotorRing {
  hub: THREE.Group;
  center: THREE.Vector3;
  rotY: number;
  speed: number;
  bladeRadius: number;
  label: string;
}

interface SwingingPendulum {
  pivot: THREE.Group;
  pivotPos: THREE.Vector3;
  armLen: number;
  rotY: number;
  maxAngle: number;
  speed: number;
  phase: number;
  bobHalf: THREE.Vector3;
  label: string;
}

interface VerticalCrusher {
  mesh: THREE.Mesh;
  center: THREE.Vector3;
  ampY: number;
  speed: number;
  phase: number;
  halfSize: THREE.Vector3;
  label: string;
}

interface ThermalVisual {
  rings: THREE.Mesh[];
  zone: ThermalZone;
}

interface BoostRingVisual {
  ringGroup: THREE.Group;
  data: BoostRing;
}

interface SoaringEagle {
  group: THREE.Group;
  wingL: THREE.Mesh;
  wingR: THREE.Mesh;
  center: THREE.Vector3;
  radius: number;
  angle: number;
  speed: number;
  flapPhase: number;
}

/**
 * APEX SKY-CANYON GRAND CIRCUIT (1,400m x 1,400m — ~7.6x the area of Megapark!)
 *
 * A massive, ultra-detailed 8-bit voxel racing & gliding wonderland featuring a continuous
 * 3.0 km, 24-Gate Skill Circuit across 8 distinct thematic sectors:
 *   1. Sky-Grid Start/Finish Citadel (Elevated 60m cyber-deck, grandstands, pit bays & Return Portal)
 *   2. Red-Sandstone Titan Slalom & Moving Piston Gauntlet
 *   3. Aero-Vortex Wind Tunnel & Giant Spinning Turbine Rotor Rings
 *   4. Floating Sky-Islands & Glider Archipelago (7 floating islands, waterfalls, temples & Thermal Updrafts!)
 *   5. Pendulum Abyss & Split-Level Scaffolding Megastructures (4 swinging wrecking pendulums!)
 *   6. Emerald Gorge River Skim, Rock Needles, Aqueduct Arches & Triple-Arch Hydro Dam
 *   7. Cyber-Neon Corkscrew Coliseum & Moving Vertical Gate Crushers
 *   8. Apex Sky-Bridge Final Banked Chicane & Central Monumental Waterfall Citadel
 */
export class ApexCircuitWorld3D implements IFpvWorld {
  public readonly worldId: WorldId = 'apex_circuit';
  public readonly worldName = 'Circuito Apex Sky-Canyon';
  public readonly defaultCircuitId: CircuitId = 'apex_grand_circuit';
  public readonly bounds: WorldBounds = { minX: -690, maxX: 690, minZ: -690, maxZ: 690, maxY: 420 };

  public readonly spawnPresets: SpawnPreset[] = [
    { id: 'apex_start', name: 'Parrilla Sky-Grid', position: new THREE.Vector3(0, 62.4, 372), headingYawRad: 0, airbornePlane: true },
    { id: 'apex_islands', name: 'Islas Planeo (145m)', position: new THREE.Vector3(345, 134, -475), headingYawRad: Math.PI * 0.44, airbornePlane: true },
    { id: 'apex_pendulum', name: 'Abismo Péndulos', position: new THREE.Vector3(-155, 102, -455), headingYawRad: Math.PI * 0.72, airbornePlane: true },
    { id: 'apex_gorge', name: 'Garganta Río Esmeralda', position: new THREE.Vector3(-458, 22, -165), headingYawRad: Math.PI, airbornePlane: true },
    { id: 'apex_coliseum', name: 'Coliseo Neón', position: new THREE.Vector3(-375, 42, 290), headingYawRad: -Math.PI * 0.72, airbornePlane: true },
  ];

  public readonly group = new THREE.Group();
  public readonly gates: RaceGate[] = [];
  public readonly colliders: AabbCollider[] = [];
  public readonly spatialGrid!: SpatialHashGrid;
  public readonly waterZones: WaterZone[] = [
    // 480m-long Emerald Gorge River along West Canyon (x: -494..-424, z: -210..+235)
    { minX: -494, maxX: -424, minZ: -210, maxZ: 235, surfaceY: 0.42, label: 'Río Garganta Esmeralda' },
    // Central Citadel Emerald Lake
    { minX: -120, maxX: 90, minZ: -210, maxZ: -60, surfaceY: 0.42, label: 'Lago Ciudadela Central' },
  ];
  public readonly thermalZones: ThermalZone[] = [];
  public readonly boostRings: BoostRing[] = [];
  public readonly portals: PortalTrigger[] = [];
  public activeGateIndex = 0;

  private staticBatches = new Map<string, { mat: THREE.Material; castShadow: boolean; geos: THREE.BufferGeometry[] }>();
  private mats: Record<string, THREE.Material> = {};

  // Sky & Atmosphere handles
  private skyMat!: THREE.ShaderMaterial;
  private sunCore!: THREE.Mesh;
  private starField!: THREE.Points;
  private guideLine!: THREE.Line;
  private guideLinePositions = new Float32Array(9); // active -> next -> next+1!

  // Glowing Flight Trail
  private trailMaxPts = 84;
  private trailPositions = new Float32Array(84 * 3);
  private trailLine!: THREE.Line;
  private trailMat!: THREE.LineBasicMaterial;
  private trailCount = 0;
  private trailSampleAccum = 0;

  // Dynamic Animated Hazards & World Actors
  private portalMonuments: PortalMonument[] = [];
  private slidingPistons: SlidingPiston[] = [];
  private rotorRings: SpinningRotorRing[] = [];
  private pendulums: SwingingPendulum[] = [];
  private crushers: VerticalCrusher[] = [];
  private thermalVisuals: ThermalVisual[] = [];
  private boostRingVisuals: BoostRingVisual[] = [];
  private dynamicColliders: DynamicAabb[] = [];
  private clouds: THREE.Group[] = [];
  private blimps: { group: THREE.Group; radius: number; height: number; speed: number; phase: number }[] = [];
  private eagles: SoaringEagle[] = [];
  private beaconMeshes: THREE.Mesh[] = [];

  // Particle Pools (Water Splashes, Speed Streaks, Storm Rain, Thermal Sparkles)
  private splashParticles: { mesh: THREE.Mesh; vel: THREE.Vector3; life: number }[] = [];
  private splashCursor = 0;
  private speedStreaks: { mesh: THREE.Mesh; life: number }[] = [];
  private streakCursor = 0;
  private rainDrops: THREE.Mesh[] = [];
  private isStormActive = false;
  private lightningTimer = 5.0;
  private lightningFlashLife = 0;
  private pendingThunderDelay = -1;
  private thunderReady = false;

  // Scratch vectors (Zero-GC!)
  private readonly _velDir = new THREE.Vector3();
  private readonly _streakTarget = new THREE.Vector3();

  // Exact 24-Gate Grand Circuit Waypoints (clockwise 3km sky-to-river-to-sky loop!)
  private readonly gateWaypoints: THREE.Vector3[] = [
    new THREE.Vector3(0, 64, 310),       // 1. Start/Finish Citadel Gantry
    new THREE.Vector3(0, 56, 210),       // 2. Launch Ramp Drop-Off
    new THREE.Vector3(0, 44, 110),       // 3. Twin Cable-Stay Arch
    new THREE.Vector3(70, 36, 15),       // 4. Sandstone Canyon Entry
    new THREE.Vector3(165, 30, -55),     // 5. Slalom Trench & Pistons
    new THREE.Vector3(250, 26, -150),    // 6. Canyon Rock Overhang Exit
    new THREE.Vector3(310, 32, -250),    // 7. Wind Tunnel Rotor #1
    new THREE.Vector3(375, 42, -340),    // 8. Wind Tunnel Rotor #2-#3
    new THREE.Vector3(430, 84, -430),    // 9. Mega Thermal Chimney Ascent
    new THREE.Vector3(310, 128, -485),   // 10. Floating Island #1 Temple Arch
    new THREE.Vector3(185, 146, -515),   // 11. Apex Sky-Island Crest
    new THREE.Vector3(45, 134, -505),    // 12. Split Floating Monolith Gap
    new THREE.Vector3(-85, 108, -480),   // 13. Waterfall Island Dive
    new THREE.Vector3(-210, 92, -420),   // 14. Pendulum Abyss Entry
    new THREE.Vector3(-330, 74, -330),   // 15. Twin Pendulum Corridor
    new THREE.Vector3(-435, 52, -220),   // 16. Mega-Crane Scaffolding Exit
    new THREE.Vector3(-460, 22, -110),   // 17. Emerald River Dive Bridge
    new THREE.Vector3(-465, 10, 10),     // 18. River Water-Skim Slalom
    new THREE.Vector3(-445, 14, 135),    // 19. Twin Stone Aqueduct Arches
    new THREE.Vector3(-410, 30, 245),    // 20. Triple-Arch Dam Spillway
    new THREE.Vector3(-320, 40, 345),    // 21. Neon Coliseum Entry
    new THREE.Vector3(-215, 58, 415),    // 22. Helix Climb & Crusher Exit
    new THREE.Vector3(-110, 74, 425),    // 23. High Sky-Bridge Chicane
    new THREE.Vector3(-20, 68, 395),     // 24. Final Apex Approach
  ];

  constructor(private textures: PixelTextureSet) {
    this.initMaterials();
    this.buildGrandSkyCloudsAndBlimps();
    this.buildVastTerrainAndMountainRing();
    this.buildCentralWaterfallCitadel();
    this.buildSector1StartCitadelAndReturnPortal();
    this.buildSector2SandstoneSlalomAndPistons();
    this.buildSector3WindTunnelAndRotors();
    this.buildSector4FloatingSkyIslandsAndThermals();
    this.buildSector5PendulumAbyssAndCranes();
    this.buildSector6EmeraldGorgeRiverAndDam();
    this.buildSector7CyberColiseumAndCrushers();
    this.buildSector8FinalSkyBridgeChicane();
    this.build24RaceGates();
    this.buildBoostRings();
    this.buildThermalColumnVisuals();
    this.buildValleyForestAndDetails();
    this.flushBatchedGeometry();
    this.spatialGrid = new SpatialHashGrid(this.colliders, 26);
    this.buildSoaringEagles();
    this.buildParticlePools();
    this.buildTrailAndGuideLine();
    this.initDynamicColliderPool();
    this.highlightActiveGate(0);
  }

  private initMaterials(): void {
    const turfTex = this.textures.groundField.clone();
    turfTex.needsUpdate = true;
    turfTex.repeat.set(160, 160);

    this.mats = {
      turf: new THREE.MeshStandardMaterial({
        map: turfTex,
        color: 0x7db36b,
        roughness: 0.92,
        polygonOffset: true,
        polygonOffsetFactor: 4,
        polygonOffsetUnits: 4,
      }),
      sandstone: new THREE.MeshStandardMaterial({ map: this.textures.sandstoneCliff, roughness: 0.88 }),
      sandstoneDark: new THREE.MeshStandardMaterial({ map: this.textures.sandstoneCliff, color: 0x99583e, roughness: 0.92 }),
      cliff: new THREE.MeshStandardMaterial({ map: this.textures.cliffRock, roughness: 0.9 }),
      cliffTop: new THREE.MeshStandardMaterial({ map: this.textures.foliage, color: 0x89cc7a, roughness: 0.86 }),
      temple: new THREE.MeshStandardMaterial({ map: this.textures.templeStone, roughness: 0.78 }),
      cyberDeck: new THREE.MeshStandardMaterial({ map: this.textures.cyberTrack, roughness: 0.52, metalness: 0.2 }),
      road: new THREE.MeshStandardMaterial({ map: this.textures.asphaltRoad, roughness: 0.84 }),
      concrete: new THREE.MeshStandardMaterial({ map: this.textures.concreteBando, roughness: 0.8 }),
      concreteDark: new THREE.MeshStandardMaterial({ map: this.textures.concreteBando, color: 0x6f7e94, roughness: 0.85 }),
      steel: new THREE.MeshStandardMaterial({ map: this.textures.steelTruss, roughness: 0.5 }),
      steelDark: new THREE.MeshStandardMaterial({ color: 0x1e2738, roughness: 0.52, metalness: 0.3 }),
      roofMetal: new THREE.MeshStandardMaterial({ map: this.textures.roofMetal, roughness: 0.54 }),
      hazard: new THREE.MeshStandardMaterial({ map: this.textures.hazardStripe, roughness: 0.5 }),
      checker: new THREE.MeshBasicMaterial({ map: this.textures.raceChecker }),
      sponsor: new THREE.MeshBasicMaterial({ map: this.textures.sponsorBanner }),
      billboard: new THREE.MeshBasicMaterial({ map: this.textures.neonBillboard }),
      skyscraper: new THREE.MeshStandardMaterial({ map: this.textures.skyscraperGlass, roughness: 0.32, metalness: 0.35 }),
      towerWall: new THREE.MeshStandardMaterial({ map: this.textures.towerWall, roughness: 0.7 }),
      water: new THREE.MeshStandardMaterial({ map: this.textures.waterCanal, roughness: 0.2, metalness: 0.18 }),
      waterfall: new THREE.MeshBasicMaterial({ map: this.textures.waterfallPixel }),
      waterFoam: new THREE.MeshBasicMaterial({ color: 0xdff6ff }),
      bark: new THREE.MeshStandardMaterial({ map: this.textures.bark, roughness: 0.88 }),
      foliage: new THREE.MeshStandardMaterial({ map: this.textures.foliage, roughness: 0.8 }),
      pineLeaf: new THREE.MeshStandardMaterial({ map: this.textures.pineFoliage, roughness: 0.82 }),
      orange: new THREE.MeshStandardMaterial({ color: 0xff5a1f, roughness: 0.46 }),
      crimson: new THREE.MeshStandardMaterial({ color: 0xe11d48, roughness: 0.48 }),
      blue: new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.5 }),
      teal: new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.5 }),
      yellow: new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.48 }),
      white: new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.5 }),
      glass: new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.2, metalness: 0.45 }),
      neonCyan: new THREE.MeshBasicMaterial({ color: 0x38bdf8 }),
      neonMint: new THREE.MeshBasicMaterial({ color: 0x38d399 }),
      neonGold: new THREE.MeshBasicMaterial({ color: 0xffd54f }),
      neonMagenta: new THREE.MeshBasicMaterial({ color: 0xd946ef }),
      neonOrange: new THREE.MeshBasicMaterial({ color: 0xff6b2b }),
      beaconRed: new THREE.MeshBasicMaterial({ color: 0xff3b5c }),
      mtnLight: new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.95 }),
      mtnWarm: new THREE.MeshStandardMaterial({ color: 0x9a5b45, roughness: 0.95 }),
      snowCap: new THREE.MeshStandardMaterial({ color: 0xf4f8fc, roughness: 0.85 }),
    };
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
    label = 'Estructura Apex',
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

  // ==================== GRAND 2000m SKY DOME, HIGH CLOUDS & BROADCAST BLIMPS ====================
  private buildGrandSkyCloudsAndBlimps(): void {
    const skyGeo = new THREE.SphereGeometry(1950, 20, 14);
    this.skyMat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: {
        uTopColor: { value: new THREE.Color(0x1464d6) },
        uMidColor: { value: new THREE.Color(0x5ebcf7) },
        uHorizonColor: { value: new THREE.Color(0xeef8ff) },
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
          float band = floor(h * 20.0) / 20.0;
          vec3 col = mix(uHorizonColor, uMidColor, smoothstep(0.0, 0.34, band));
          col = mix(col, uTopColor, smoothstep(0.3, 0.88, band));
          gl_FragColor = vec4(col, 1.0);
        }
      `,
    });
    this.group.add(new THREE.Mesh(skyGeo, this.skyMat));

    const starCount = 520;
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(0.14 + Math.random() * 0.86);
      const r = 1800;
      starPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      starPos[i * 3 + 1] = r * Math.cos(phi);
      starPos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    this.starField = new THREE.Points(
      starGeo,
      new THREE.PointsMaterial({ color: 0xe0f2fe, size: 9.0, sizeAttenuation: true })
    );
    this.starField.visible = false;
    this.group.add(this.starField);

    this.sunCore = new THREE.Mesh(
      new THREE.BoxGeometry(72, 72, 72),
      new THREE.MeshBasicMaterial({ color: 0xfff6b8 })
    );
    this.sunCore.position.set(620, 740, 480);
    this.group.add(this.sunCore);

    // 56 High-Altitude Layered Voxel Clouds drifting above the Floating Islands (y = 215..295m)
    const cloudMat = new THREE.MeshBasicMaterial({ color: 0xf8fbff });
    const cloudShadowMat = new THREE.MeshBasicMaterial({ color: 0xd0e6ff });
    for (let i = 0; i < 56; i++) {
      const cg = new THREE.Group();
      const w = 36 + (i % 6) * 14;
      const d = 22 + (i % 5) * 9;
      const top = new THREE.Mesh(new THREE.BoxGeometry(w, 6.0, d), cloudMat);
      top.position.y = 3.2;
      const bot = new THREE.Mesh(new THREE.BoxGeometry(w + 12, 3.8, d + 8), cloudShadowMat);
      cg.add(top, bot);
      const ang = (i / 56) * Math.PI * 2;
      const dist = 140 + (i % 7) * 125;
      cg.position.set(Math.cos(ang) * dist, 218 + (i % 5) * 18, Math.sin(ang) * dist);
      this.clouds.push(cg);
      this.group.add(cg);
    }

    // 2 Patrolling Apex Grand Prix Broadcast Blimps high overhead (y = 188m & 205m)
    for (let b = 0; b < 2; b++) {
      const blimp = new THREE.Group();
      const hull = new THREE.Mesh(new THREE.BoxGeometry(14, 12, 42), b === 0 ? this.mats.white : this.mats.steelDark);
      const nose = new THREE.Mesh(new THREE.BoxGeometry(10, 9, 6), b === 0 ? this.mats.orange : this.mats.neonCyan);
      nose.position.z = -23;
      const tail = new THREE.Mesh(new THREE.BoxGeometry(9, 8, 7), this.mats.crimson);
      tail.position.z = 23;
      const ledL = new THREE.Mesh(new THREE.BoxGeometry(0.5, 5.4, 28), this.mats.sponsor);
      ledL.position.x = -7.2;
      const ledR = ledL.clone();
      ledR.position.x = 7.2;
      const finV = new THREE.Mesh(new THREE.BoxGeometry(1.0, 17, 8), this.mats.orange);
      finV.position.z = 21;
      const finH = new THREE.Mesh(new THREE.BoxGeometry(18, 1.0, 8), this.mats.orange);
      finH.position.z = 21;
      blimp.add(hull, nose, tail, ledL, ledR, finV, finH);
      this.group.add(blimp);
      this.blimps.push({
        group: blimp,
        radius: b === 0 ? 310 : 480,
        height: b === 0 ? 188 : 208,
        speed: b === 0 ? 0.055 : -0.042,
        phase: b * Math.PI,
      });
    }
  }

  // ==================== 1,400m x 1,400m BASIN FLOOR & DISTANT ALPINE/MESA RING ====================
  private buildVastTerrainAndMountainRing(): void {
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(2400, 2400), this.mats.turf);
    ground.rotation.x = -Math.PI * 0.5;
    ground.receiveShadow = true;
    this.group.add(ground);

    // Subtle canyon desert floor patches under East Sandstone Slalom & SW Coliseum
    this.addVisualBox(190, 0.08, -80, 320, 0.16, 360, this.mats.sandstoneDark);
    this.addVisualBox(-260, 0.08, 370, 290, 0.16, 210, this.mats.concreteDark);

    // Arena Perimeter Canyon Rim Walls at +-698m (low-profile sculpted barriers so map stays bounded)
    const b = 698;
    this.addSolidBox(0, 6, -b, b * 2, 12, 8, this.mats.sandstoneDark, 'Borde Cañón Norte', false);
    this.addSolidBox(0, 6, b, b * 2, 12, 8, this.mats.sandstoneDark, 'Borde Cañón Sur', false);
    this.addSolidBox(-b, 6, 0, 8, 12, b * 2, this.mats.sandstoneDark, 'Borde Cañón Oeste', false);
    this.addSolidBox(b, 6, 0, 8, 12, b * 2, this.mats.sandstoneDark, 'Borde Cañón Este', false);

    // Dramatic 64-Peak Distant Red-Mesa & Snow-Capped Alpine Mountain Ring (r = 780..940m!)
    for (let i = 0; i < 64; i++) {
      const a = (i / 64) * Math.PI * 2;
      const dist = 790 + (i % 4) * 48;
      const h = 115 + ((i * 29) % 165);
      const w = 84 + ((i * 17) % 66);
      const mx = Math.cos(a) * dist;
      const mz = Math.sin(a) * dist;
      const isWarm = i % 3 === 0;
      this.addVisualBox(mx, h * 0.5 - 4, mz, w, h, w, isWarm ? this.mats.mtnWarm : this.mats.mtnLight);
      if (h > 155) {
        this.addVisualBox(mx, h * 0.9, mz, w * 0.58, h * 0.34, w * 0.58, this.mats.snowCap);
      }
    }
  }

  // ==================== CENTRAL MONUMENTAL WATERFALL CITADEL & EMERALD LAKE ====================
  // Occupies the breathtaking center of the 3km circuit (x: -140..+100, z: -260..-40)
  private buildCentralWaterfallCitadel(): void {
    // Central Emerald Lake at y = 0.24 (real WaterZone!)
    const lake = new THREE.Mesh(new THREE.BoxGeometry(210, 0.28, 150), this.mats.water);
    lake.position.set(-15, 0.28, -135);
    lake.receiveShadow = true;
    this.group.add(lake);

    // Colossal 3-Tiered Terraced Mesa Mountain rising 145m in the heart of the circuit!
    const cx = -35;
    const cz = -165;
    this.addSolidBox(cx, 24, cz, 128, 48, 108, this.mats.sandstone, 'Base Ciudadela Central');
    this.addVisualBox(cx, 48.5, cz, 128, 1.0, 108, this.mats.cliffTop);
    this.addSolidBox(cx - 10, 68, cz - 8, 86, 42, 72, this.mats.sandstoneDark, 'Meseta Ciudadela Central');
    this.addVisualBox(cx - 10, 89.5, cz - 8, 86, 1.0, 72, this.mats.cliffTop);
    this.addSolidBox(cx - 12, 112, cz - 10, 48, 46, 44, this.mats.temple, 'Cumbre Ciudadela Central');
    this.addVisualBox(cx - 12, 135.5, cz - 10, 50, 1.2, 46, this.mats.neonGold);

    // Ancient Race Beacon Spire crowning the Central Peak (reaches y = 186m!)
    this.addSolidBox(cx - 12, 152, cz - 10, 16, 32, 16, this.mats.towerWall, 'Torre Faro Central');
    this.addVisualBox(cx - 12, 169, cz - 10, 18, 2.5, 18, this.mats.neonCyan);
    this.addSolidBox(cx - 12, 178, cz - 10, 2.2, 16, 2.2, this.mats.white, 'Aguja Ciudadela');
    this.beaconMeshes.push(this.addLiveMeshBox(cx - 12, 187, cz - 10, 3.6, 3.6, 3.6, this.mats.beaconRed));

    // Twin Cascading 88m Waterfalls pouring down the south cliff face into the Central Emerald Lake!
    for (const wx of [cx - 32, cx + 14]) {
      this.addLiveMeshBox(wx, 44, cz + 55.2, 12, 88, 1.6, this.mats.waterfall);
      this.addVisualBox(wx, 1.6, cz + 58, 18, 3.0, 8, this.mats.waterFoam);
    }

    // Scenic Watchtowers on East/West Mesa Shoulders
    for (const [tx, tz] of [[cx + 42, cz + 26], [cx - 56, cz + 20]]) {
      this.addSolidBox(tx, 58, tz, 9, 20, 9, this.mats.temple, 'Atalaya Ciudadela');
      this.addVisualBox(tx, 69, tz, 11, 1.8, 11, this.mats.orange);
    }
  }

  // ==================== SECTOR 1: SKY-GRID START/FINISH CITADEL & RETURN PORTAL ====================
  private buildSector1StartCitadelAndReturnPortal(): void {
    const deckY = 60.0;

    // Monumental Suspended Cyber-Track Start/Finish Deck (x: -24..+24, z: +205..+405, top = 61.5m!)
    this.addSolidBox(0, deckY, 305, 48, 3.0, 200, this.mats.cyberDeck, 'Plataforma Sky-Grid Salida');
    // Glowing neon side curbs & checkered start grid markings
    this.addVisualBox(-23.2, deckY + 1.65, 305, 1.4, 0.35, 198, this.mats.neonCyan);
    this.addVisualBox(23.2, deckY + 1.65, 305, 1.4, 0.35, 198, this.mats.neonCyan);
    this.addVisualBox(0, deckY + 1.62, 310, 44, 0.2, 6.0, this.mats.checker);
    for (let z = 390; z >= 218; z -= 14) {
      this.addVisualBox(0, deckY + 1.6, z, 1.8, 0.14, 6.5, z % 28 === 0 ? this.mats.neonGold : this.mats.white);
    }

    // 4 Colossal Concrete Bridge Mega-Piers holding up the 60m Sky-Grid Citadel!
    for (const pz of [225, 290, 350, 395]) {
      this.addSolidBox(-18, deckY * 0.5, pz, 7.0, deckY, 7.0, this.mats.concreteDark, 'Pilar Sky-Grid');
      this.addSolidBox(18, deckY * 0.5, pz, 7.0, deckY, 7.0, this.mats.concreteDark, 'Pilar Sky-Grid');
      this.addSolidBox(0, 30, pz, 34, 3.0, 4.0, this.mats.steel, 'Refuerzo Pilar Sky-Grid');
    }

    // Grand Spectator Grandstands & Pit Garages flanking the Start Grid (z: +295..+385)
    const crowdMats = [this.mats.orange, this.mats.yellow, this.mats.blue, this.mats.crimson, this.mats.teal, this.mats.white];
    for (const side of [-1, 1]) {
      const sx = side * 29;
      for (let tier = 0; tier < 4; tier++) {
        this.addSolidBox(
          sx + side * tier * 2.4,
          deckY + 2.2 + tier * 1.6,
          340,
          2.6,
          1.8 + tier * 3.2,
          74,
          tier % 2 === 0 ? this.mats.concrete : this.mats.steelDark,
          'Grada Sky-Grid'
        );
        for (let cz = 308; cz <= 372; cz += 4.2) {
          this.addVisualBox(
            sx + side * tier * 2.4,
            deckY + 3.8 + tier * 3.2,
            cz,
            0.9,
            1.5,
            0.9,
            crowdMats[(Math.abs(Math.round(cz)) + tier) % crowdMats.length]
          );
        }
      }
      // Cantilevered Stadium Roof + Glowing Race Sponsor Banners
      this.addSolidBox(sx + side * 4.5, deckY + 15.5, 340, 12.5, 1.1, 78, this.mats.roofMetal, 'Techo Grada Sky-Grid');
      this.addVisualBox(sx - side * 1.2, deckY + 15.8, 340, 0.8, 2.8, 74, this.mats.sponsor);
    }

    // Colossal Checkered Start/Finish Gantry Arch at z = 310 (100% clear of Gate 1!)
    this.addSolidBox(-25, deckY + 13, 310, 3.6, 26, 4.6, this.mats.steelDark, 'Torre Meta Sky-Grid');
    this.addSolidBox(25, deckY + 13, 310, 3.6, 26, 4.6, this.mats.steelDark, 'Torre Meta Sky-Grid');
    this.addSolidBox(0, deckY + 25.5, 310, 56, 4.8, 5.2, this.mats.steelDark, 'Puente Meta Sky-Grid');
    this.addVisualBox(0, deckY + 25.5, 312.8, 46, 3.6, 0.4, this.mats.checker);
    this.addVisualBox(0, deckY + 25.5, 307.2, 46, 3.6, 0.4, this.mats.checker);
    this.addVisualBox(0, deckY + 28.5, 310, 34, 2.6, 1.4, this.mats.sponsor);

    // Downhill Launch Drop-Off Lip (z = 205 -> 182) with Glowing Ramp Arrows
    this.addSolidBox(0, deckY - 3.2, 194, 34, 2.2, 24, this.mats.cyberDeck, 'Rampa Lanzamiento');
    this.addVisualBox(-16.5, deckY - 1.8, 194, 1.2, 0.6, 24, this.mats.neonGold);
    this.addVisualBox(16.5, deckY - 1.8, 194, 1.2, 0.6, 24, this.mats.neonGold);

    // Twin Cable-Stay Suspension Arch over the Canyon Drop at Gate 3 (0, 44, 110)
    this.addSolidBox(-28, 48, 110, 5.4, 96, 5.4, this.mats.orange, 'Pilar Arco Suspensión');
    this.addSolidBox(28, 48, 110, 5.4, 96, 5.4, this.mats.orange, 'Pilar Arco Suspensión');
    this.addSolidBox(0, 82, 110, 62, 4.2, 4.4, this.mats.steel, 'Viga Superior Arco Suspensión');
    this.addVisualBox(0, 85, 110, 42, 3.4, 1.2, this.mats.sponsor);
    // Suspension Deck below Gate 3 (y = 33m -> plenty of clearance!)
    this.addSolidBox(0, 33, 110, 58, 2.4, 18, this.mats.concrete, 'Puente Suspensión Cañón');

    // WEST RETURN PORTAL WING PLAZA (-64, 60, 360) -> Links cleanly to Start Grid!
    this.addSolidBox(-56, deckY, 360, 54, 2.8, 38, this.mats.cyberDeck, 'Plaza Portal Retorno');
    this.addSolidBox(-72, deckY * 0.5, 360, 8.0, deckY, 8.0, this.mats.concreteDark, 'Pilar Plaza Retorno');
    this.addVisualBox(-48, deckY + 1.55, 360, 26, 0.2, 2.2, this.mats.neonMint);

    // Monumental Return Portal back to Megapark (facing East +X toward Start Grid -> rotY = -PI/2!)
    const returnPortal = new PortalMonument(
      {
        id: 'portal_to_megapark',
        targetWorld: 'megapark',
        label: 'Megapark 8-Bit',
        position: new THREE.Vector3(-68, deckY + 1.4, 360),
        rotY: -Math.PI * 0.5,
        signTexture: this.textures.portalSignMegapark,
        hazardTexture: this.textures.hazardStripe,
        primaryColor: 0x38d399,
        secondaryColor: 0x38bdf8,
        beaconHeight: 140,
        withApproachChevrons: false,
      },
      this.colliders
    );
    this.portalMonuments.push(returnPortal);
    this.portals.push(returnPortal.trigger);
    this.group.add(returnPortal.group);
  }

  // ==================== SECTOR 2: RED-SANDSTONE TITAN SLALOM & SLIDING PISTON GAUNTLET ====================
  private buildSector2SandstoneSlalomAndPistons(): void {
    // Sculpted Flanking Red-Sandstone Canyon Walls curving NE from (30, 35) -> (280, -180)
    const wallSpecs: [number, number, number, number, number, number][] = [
      // Outer Right (SE) Canyon Cliffs
      [95, 36, 72, 44, 72, 42],
      [158, 42, 25, 48, 84, 46],
      [226, 46, -32, 52, 92, 50],
      [296, 48, -110, 50, 96, 54],
      [345, 52, -190, 48, 104, 52],
      // Inner Left (NW) Canyon Buttes (keeping a generous 56m-wide racing trench!)
      [24, 30, -34, 38, 60, 38],
      [96, 38, -98, 46, 76, 42],
      [174, 44, -172, 46, 88, 44],
      [234, 40, -238, 40, 80, 42],
    ];
    for (const [wx, wy, wz, w, h, d] of wallSpecs) {
      this.addSolidBox(wx, wy, wz, w, h, d, this.mats.sandstone, 'Acantilado Cañón Titán');
      this.addVisualBox(wx, wy + h * 0.5 + 0.6, wz, w * 0.94, 1.2, d * 0.94, this.mats.sandstoneDark);
    }

    // 8 Staggered High-Vis Carbon Slalom Pylons along the Canyon Floor (must weave left-right!)
    const slalomPts: [number, number, number][] = [
      [42, 46, 48],
      [96, 42, -12],
      [134, 44, -22],
      [182, 40, -90],
      [212, 42, -96],
      [232, 38, -126],
      [274, 40, -178],
      [290, 42, -214],
    ];
    slalomPts.forEach(([px, h, pz], idx) => {
      this.addSolidBox(px, h * 0.5, pz, 2.8, h, 2.8, idx % 2 === 0 ? this.mats.orange : this.mats.white, 'Pilón Slalom Cañón');
      this.addVisualBox(px, h + 1.4, pz, 3.6, 2.2, 3.6, idx % 2 === 0 ? this.mats.neonCyan : this.mats.neonGold);
    });

    // Natural Sandstone Rock Overhang Bridge at Gate 6 (250, 26, -150) — fly cleanly under!
    this.addSolidBox(222, 24, -130, 14, 48, 16, this.mats.sandstone, 'Pilar Arco Cañón');
    this.addSolidBox(278, 24, -170, 14, 48, 16, this.mats.sandstone, 'Pilar Arco Cañón');
    this.addSolidBox(250, 50, -150, 74, 10, 22, this.mats.sandstoneDark, 'Puente Natural Cañón');
    this.addVisualBox(250, 44.5, -150, 38, 1.4, 22.8, this.mats.neonOrange);

    // 3 LIVE ANIMATED HORIZONTAL SLIDING PISTON BARRIERS (Real dynamic AABB colliders!)
    const pistonSpecs: { pos: THREE.Vector3; axis: THREE.Vector3; amp: number; speed: number; phase: number }[] = [
      { pos: new THREE.Vector3(118, 33, -22), axis: new THREE.Vector3(0.65, 0, 0.76), amp: 16, speed: 1.35, phase: 0 },
      { pos: new THREE.Vector3(204, 28, -98), axis: new THREE.Vector3(0.72, 0, 0.69), amp: 17, speed: 1.55, phase: 2.1 },
      { pos: new THREE.Vector3(280, 29, -198), axis: new THREE.Vector3(0.84, 0, 0.54), amp: 15, speed: 1.45, phase: 4.2 },
    ];
    pistonSpecs.forEach((ps, idx) => {
      const pg = new THREE.Group();
      const body = new THREE.Mesh(new THREE.BoxGeometry(11.0, 14.0, 3.4), this.mats.steelDark);
      const trim = new THREE.Mesh(new THREE.BoxGeometry(11.4, 2.2, 3.8), this.mats.hazard);
      const glow = new THREE.Mesh(new THREE.BoxGeometry(11.6, 1.0, 4.0), this.mats.neonOrange);
      glow.position.y = 5.4;
      const glowBot = glow.clone();
      glowBot.position.y = -5.4;
      pg.add(body, trim, glow, glowBot);
      pg.position.copy(ps.pos);
      this.group.add(pg);
      this.slidingPistons.push({
        group: pg,
        center: ps.pos,
        axis: ps.axis.normalize(),
        amp: ps.amp,
        speed: ps.speed,
        phase: ps.phase,
        halfSize: new THREE.Vector3(5.6, 7.0, 2.2),
        label: `Pistón Móvil Cañón #${idx + 1}`,
      });
    });
  }

  // ==================== SECTOR 3: AERO-VORTEX WIND TUNNEL & SPINNING ROTOR RINGS ====================
  private buildSector3WindTunnelAndRotors(): void {
    // 3 Colossal Industrial Wind-Tunnel Rib Frames + Spinning Obstacle Rotor Blades!
    const rotorSpecs: { pos: THREE.Vector3; rotY: number; speed: number }[] = [
      { pos: new THREE.Vector3(310, 36, -250), rotY: -0.56, speed: 0.72 },
      { pos: new THREE.Vector3(346, 39, -298), rotY: -0.58, speed: -0.82 },
      { pos: new THREE.Vector3(382, 46, -348), rotY: -0.54, speed: 0.92 },
    ];

    rotorSpecs.forEach((rs, idx) => {
      const frame = new THREE.Group();
      frame.position.copy(rs.pos);
      frame.rotation.y = rs.rotY;

      // Outer 36m Octagonal Wind-Tunnel Ring Frame (pure visual + outer posts solid)
      for (let s = 0; s < 8; s++) {
        const a = (s / 8) * Math.PI * 2;
        const seg = new THREE.Mesh(new THREE.BoxGeometry(15.2, 2.4, 4.2), s % 2 === 0 ? this.mats.steelDark : this.mats.concrete);
        seg.position.set(Math.cos(a) * 18.0, Math.sin(a) * 18.0, 0);
        seg.rotation.z = a + Math.PI * 0.5;
        frame.add(seg);
        const coil = new THREE.Mesh(new THREE.BoxGeometry(13.0, 0.65, 4.6), this.mats.neonCyan);
        coil.position.set(Math.cos(a) * 16.5, Math.sin(a) * 16.5, 0);
        coil.rotation.z = a + Math.PI * 0.5;
        frame.add(coil);
      }
      // Support stilts down to ground
      for (const sx of [-16, 16]) {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(3.4, rs.pos.y, 4.0), this.mats.steel);
        leg.position.set(sx, -rs.pos.y * 0.5 - 8, 0);
        frame.add(leg);
      }
      this.group.add(frame);

      // Rotating 2-Blade Cross-Bar Obstacle inside the 34m Ring (leaves huge top/bottom or left/right moving gaps!)
      const hub = new THREE.Group();
      hub.position.copy(rs.pos);
      hub.rotation.y = rs.rotY;
      const core = new THREE.Mesh(new THREE.BoxGeometry(3.2, 3.2, 3.2), this.mats.orange);
      const bladeBar = new THREE.Mesh(new THREE.BoxGeometry(30.0, 2.6, 1.8), this.mats.crimson);
      const bladeTipL = new THREE.Mesh(new THREE.BoxGeometry(4.5, 2.9, 2.1), this.mats.neonGold);
      bladeTipL.position.x = -13.0;
      const bladeTipR = bladeTipL.clone();
      bladeTipR.position.x = 13.0;
      hub.add(core, bladeBar, bladeTipL, bladeTipR);
      this.group.add(hub);

      this.rotorRings.push({
        hub,
        center: rs.pos,
        rotY: rs.rotY,
        speed: rs.speed,
        bladeRadius: 15.0,
        label: `Rotor Túnel Viento #${idx + 1}`,
      });
    });

    // Mega Thermal Updraft Chimney Architecture at (430, z = -430) — launches you up to the Floating Islands!
    const tx = 430;
    const tz = -430;
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const px = tx + Math.cos(a) * 28;
      const pz = tz + Math.sin(a) * 28;
      this.addSolidBox(px, 28, pz, 5.2, 56, 5.2, this.mats.steelDark, 'Torre Chimenea Térmica');
      this.addVisualBox(px, 57, pz, 5.8, 2.4, 5.8, this.mats.neonGold);
    }
    this.addVisualBox(tx, 1.2, tz, 46, 2.2, 46, this.mats.neonCyan);

    // Register Thermal Updraft #1 (Huge vertical chimney lift!)
    this.thermalZones.push({
      x: tx,
      z: tz,
      minY: 8,
      maxY: 162,
      radius: 34,
      updraftMps: 15.5,
      label: 'Chimenea Térmica NE',
    });
  }

  // ==================== SECTOR 4: FLOATING SKY-ISLANDS & GLIDER ARCHIPELAGO ====================
  private buildSector4FloatingSkyIslandsAndThermals(): void {
    const buildFloatingIsland = (
      x: number,
      topY: number,
      z: number,
      w: number,
      d: number,
      withArch: boolean,
      withWaterfall: boolean,
      archRotY = 0
    ) => {
      // Tapered floating voxel rock layers
      this.addSolidBox(x, topY - 4, z, w, 8, d, this.mats.cliff, 'Isla Flotante');
      this.addVisualBox(x, topY + 0.5, z, w + 0.8, 1.0, d + 0.8, this.mats.cliffTop);
      this.addSolidBox(x, topY - 13, z, w * 0.74, 10, d * 0.74, this.mats.sandstoneDark, 'Base Isla Flotante');
      this.addSolidBox(x, topY - 23, z, w * 0.44, 10, d * 0.44, this.mats.cliff, 'Punta Isla Flotante');
      // Glowing levitation crystal core underneath!
      this.addVisualBox(x, topY - 31, z, Math.max(4, w * 0.2), 7.5, Math.max(4, d * 0.2), this.mats.neonCyan);

      // Decorative pine trees around island perimeter (kept well clear of center flight lane!)
      for (const [ox, oz] of [
        [-w * 0.36, -d * 0.34],
        [w * 0.36, -d * 0.34],
        [-w * 0.36, d * 0.34],
        [w * 0.36, d * 0.34],
      ]) {
        this.addSolidBox(x + ox, topY + 3.5, z + oz, 1.4, 6.0, 1.4, this.mats.bark, 'Árbol Isla Flotante', false);
        this.addSolidBox(x + ox, topY + 8.0, z + oz, 5.2, 4.4, 5.2, this.mats.pineLeaf, 'Copa Isla Flotante', false);
      }

      if (withArch) {
        // Ancient Carved Sky-Temple Archway framing the gliding gate!
        const cos = Math.cos(archRotY);
        const sin = Math.sin(archRotY);
        const span = 12.5;
        const p1x = x + -span * cos;
        const p1z = z + span * sin;
        const p2x = x + span * cos;
        const p2z = z + -span * sin;
        this.addSolidBox(p1x, topY + 11, p1z, 3.8, 22, 3.8, this.mats.temple, 'Pilar Templo Aéreo');
        this.addSolidBox(p2x, topY + 11, p2z, 3.8, 22, 3.8, this.mats.temple, 'Pilar Templo Aéreo');
        const lintelW = Math.abs(cos) * 30 + Math.abs(sin) * 5;
        const lintelD = Math.abs(sin) * 30 + Math.abs(cos) * 5;
        this.addSolidBox(x, topY + 23.5, z, lintelW, 3.6, lintelD, this.mats.temple, 'Arco Templo Aéreo');
        this.addVisualBox(x, topY + 25.8, z, lintelW * 0.8, 1.2, lintelD * 0.8, this.mats.neonGold);
      }

      if (withWaterfall) {
        // Dramatic 120m Cascading Sky-Waterfall pouring off the south edge into the valley mist!
        this.addLiveMeshBox(x, topY * 0.5, z + d * 0.5 + 1.2, 9.0, topY, 1.4, this.mats.waterfall);
        this.addVisualBox(x, 1.4, z + d * 0.5 + 2.5, 16, 2.8, 9, this.mats.waterFoam);
      }
    };

    // 7 Floating Sky-Islands spanning the Northern Glider Archipelago!
    buildFloatingIsland(310, 118, -485, 58, 48, true, true, Math.PI * 0.44);    // Island 1 (Gate 10 Temple!)
    buildFloatingIsland(248, 134, -552, 42, 36, false, false);                  // Scenic North Spire Island
    buildFloatingIsland(185, 136, -515, 64, 52, true, true, Math.PI * 0.5);     // Island 2 (Gate 11 Apex Crest!)
    buildFloatingIsland(115, 112, -432, 38, 36, false, true);                   // Scenic Mid-Chasm Waterfall Island
    // Island 3 (Gate 12): SPLIT FLOATING MONOLITH GAP — two giant cliff halves with a 22m vertical cleft between them!
    buildFloatingIsland(45, 122, -505, 52, 54, false, false);
    this.addSolidBox(45, 140, -524, 14, 34, 14, this.mats.temple, 'Monolito Flotante Norte');
    this.addSolidBox(45, 140, -486, 14, 34, 14, this.mats.temple, 'Monolito Flotante Sur');
    this.addVisualBox(45, 158, -524, 15, 1.8, 15, this.mats.neonCyan);
    this.addVisualBox(45, 158, -486, 15, 1.8, 15, this.mats.neonCyan);

    buildFloatingIsland(-85, 98, -480, 62, 50, true, true, Math.PI * 0.46);     // Island 4 (Gate 13 Waterfall Dive!)
    buildFloatingIsland(-15, 142, -578, 44, 38, false, false);                  // Scenic High Horizon Island

    // Register 3 Golden Gliding Thermal Columns between the Floating Islands!
    this.thermalZones.push(
      { x: 252, z: -502, minY: 45, maxY: 175, radius: 28, updraftMps: 13.0, label: 'Térmica Islas Este' },
      { x: 112, z: -510, minY: 50, maxY: 178, radius: 28, updraftMps: 12.5, label: 'Térmica Cumbre Apex' },
      { x: -24, z: -492, minY: 45, maxY: 168, radius: 28, updraftMps: 11.5, label: 'Térmica Monolito' }
    );
  }

  // ==================== SECTOR 5: PENDULUM ABYSS & HANGING SKY-CRANES ====================
  private buildSector5PendulumAbyssAndCranes(): void {
    // 4 Colossal Crimson Suspension Megastructures with LIVE SWINGING PENDULUM HAMMERS!
    const pendSpecs: { pos: THREE.Vector3; rotY: number; armLen: number; speed: number; phase: number }[] = [
      { pos: new THREE.Vector3(-175, 128, -445), rotY: 0.72, armLen: 34, speed: 1.45, phase: 0.0 },
      { pos: new THREE.Vector3(-252, 114, -392), rotY: 0.78, armLen: 34, speed: 1.65, phase: 1.8 },
      { pos: new THREE.Vector3(-355, 98, -305), rotY: 0.85, armLen: 32, speed: 1.55, phase: 3.4 },
      { pos: new THREE.Vector3(-415, 86, -246), rotY: 1.05, armLen: 32, speed: 1.75, phase: 5.0 },
    ];

    pendSpecs.forEach((ps, idx) => {
      // Giant Crimson Suspension Portal Arch spanning across the chasm
      const cos = Math.cos(ps.rotY);
      const sin = Math.sin(ps.rotY);
      const halfSpan = 30;
      const p1x = ps.pos.x - halfSpan * cos;
      const p1z = ps.pos.z + halfSpan * sin;
      const p2x = ps.pos.x + halfSpan * cos;
      const p2z = ps.pos.z - halfSpan * sin;
      this.addSolidBox(p1x, ps.pos.y * 0.5, p1z, 5.2, ps.pos.y + 8, 5.2, this.mats.crimson, 'Torre Péndulo');
      this.addSolidBox(p2x, ps.pos.y * 0.5, p2z, 5.2, ps.pos.y + 8, 5.2, this.mats.crimson, 'Torre Péndulo');
      this.beaconMeshes.push(this.addLiveMeshBox(p1x, ps.pos.y + 6, p1z, 2.2, 2.2, 2.2, this.mats.beaconRed));
      this.beaconMeshes.push(this.addLiveMeshBox(p2x, ps.pos.y + 6, p2z, 2.2, 2.2, 2.2, this.mats.beaconRed));

      // Top crossbar holding the pendulum pivot (pure rotated mesh)
      const beam = new THREE.Mesh(new THREE.BoxGeometry(halfSpan * 2 + 8, 4.0, 4.4), this.mats.steelDark);
      beam.position.copy(ps.pos);
      beam.rotation.y = ps.rotY;
      this.group.add(beam);

      // Animated Swinging Pendulum Arm & Heavy Hazard Hammer Bob!
      const pivot = new THREE.Group();
      pivot.position.copy(ps.pos);
      pivot.rotation.y = ps.rotY;
      const rod = new THREE.Mesh(new THREE.BoxGeometry(1.4, ps.armLen, 1.4), this.mats.steel);
      rod.position.y = -ps.armLen * 0.5;
      const bob = new THREE.Mesh(new THREE.BoxGeometry(12.0, 7.2, 4.6), this.mats.hazard);
      bob.position.y = -ps.armLen;
      const bobGlow = new THREE.Mesh(new THREE.BoxGeometry(12.6, 1.4, 5.0), this.mats.neonOrange);
      bobGlow.position.y = -ps.armLen;
      pivot.add(rod, bob, bobGlow);
      this.group.add(pivot);

      this.pendulums.push({
        pivot,
        pivotPos: ps.pos,
        armLen: ps.armLen,
        rotY: ps.rotY,
        maxAngle: 0.62,
        speed: ps.speed,
        phase: ps.phase,
        bobHalf: new THREE.Vector3(6.2, 3.8, 3.2),
        label: `Péndulo Abismo #${idx + 1}`,
      });
    });

    // Split-Level Mega-Crane Scaffolding Frame at Gate 16 (-435, 52, -220)
    this.addSolidBox(-458, 34, -220, 4.5, 68, 4.5, this.mats.yellow, 'Grúa Gigante Oeste');
    this.addSolidBox(-412, 34, -220, 4.5, 68, 4.5, this.mats.yellow, 'Grúa Gigante Oeste');
    this.addSolidBox(-435, 68, -220, 56, 3.8, 5.5, this.mats.yellow, 'Puente Grúa Gigante');
    this.addSolidBox(-435, 42, -220, 44, 2.2, 4.2, this.mats.hazard, 'Viga Divisoria Nivel');
  }

  // ==================== SECTOR 6: EMERALD GORGE RIVER SKIM, ROCK NEEDLES & HYDRO DAM ====================
  private buildSector6EmeraldGorgeRiverAndDam(): void {
    // 445m Turquoise Gorge River Water Surface (real WaterZone -> Skim & Splash!)
    const river = new THREE.Mesh(new THREE.BoxGeometry(70, 0.3, 445), this.mats.water);
    river.position.set(-459, 0.28, 12.5);
    river.receiveShadow = true;
    this.group.add(river);

    // Towering Sheer Canyon Gorge Cliffs flanking BOTH sides of the Emerald River!
    for (let z = -190; z <= 220; z += 56) {
      const hW = 68 + (Math.abs(z * 13) % 38);
      const hE = 62 + (Math.abs(z * 17) % 42);
      this.addSolidBox(-528, hW * 0.5, z, 68, hW, 56, this.mats.sandstone, 'Pared Garganta Oeste');
      this.addVisualBox(-528, hW + 0.6, z, 68, 1.2, 56, this.mats.cliffTop);
      this.addSolidBox(-392, hE * 0.5, z, 64, hE, 56, this.mats.sandstoneDark, 'Pared Garganta Este');
      this.addVisualBox(-392, hE + 0.6, z, 64, 1.2, 56, this.mats.cliffTop);

      // Side-cliff waterfalls pouring down into the river every 112m!
      if (Math.abs(z) % 112 < 56) {
        this.addLiveMeshBox(-493, hW * 0.45, z, 1.4, hW * 0.9, 10, this.mats.waterfall);
        this.addVisualBox(-490, 1.2, z, 6, 2.2, 14, this.mats.waterFoam);
      }
    }

    // 6 Dramatic Vertical River Rock Needles jutting straight out of the turquoise water (slalom obstacles!)
    const needles: [number, number, number][] = [
      [-478, 28, -72],
      [-442, 34, -36],
      [-482, 30, 44],
      [-438, 36, 82],
      [-476, 26, 174],
      [-434, 30, 198],
    ];
    for (const [nx, nh, nz] of needles) {
      this.addSolidBox(nx, nh * 0.5, nz, 9.5, nh, 9.5, this.mats.cliff, 'Aguja de Roca Río');
      this.addVisualBox(nx, nh + 0.5, nz, 10.2, 1.0, 10.2, this.mats.cliffTop);
      this.addVisualBox(nx, 0.8, nz, 13.5, 0.4, 13.5, this.mats.waterFoam);
    }

    // Suspension Gorge Bridge #1 above Gate 17 (-460, y=38, z=-110) — fly cleanly under!
    this.addSolidBox(-460, 38, -110, 74, 2.8, 10, this.mats.steel, 'Puente Garganta Norte');
    this.addVisualBox(-460, 40.5, -110, 74, 1.4, 10.6, this.mats.orange);

    // Twin Stone Aqueduct Arches above Gate 19 (z = 118 & z = 152) — fly cleanly underneath!
    for (const az of [118, 152]) {
      this.addSolidBox(-484, 18, az, 12, 36, 10, this.mats.temple, 'Pilar Acueducto');
      this.addSolidBox(-414, 18, az, 12, 36, 10, this.mats.temple, 'Pilar Acueducto');
      this.addSolidBox(-449, 34, az, 84, 7.5, 10.5, this.mats.temple, 'Arco Acueducto Piedra');
      this.addVisualBox(-449, 38.4, az, 76, 1.2, 6.0, this.mats.water);
    }

    // Monumental Triple-Arch Gorge Hydro Dam at south exit (z = 232) — soar over the spillway!
    this.addSolidBox(-458, 11, 232, 86, 22, 14, this.mats.concrete, 'Presa Garganta Esmeralda');
    this.addVisualBox(-458, 22.5, 232, 86, 0.8, 12, this.mats.hazard);
    for (const wx of [-476, -456, -436]) {
      this.addLiveMeshBox(wx, 11, 224.2, 9.0, 22, 1.2, this.mats.waterfall);
      this.addVisualBox(wx, 1.4, 222, 12, 2.4, 5, this.mats.waterFoam);
    }
  }

  // ==================== SECTOR 7: CYBER-NEON CORKSCREW COLISEUM & VERTICAL CRUSHERS ====================
  private buildSector7CyberColiseumAndCrushers(): void {
    // Illuminated Cyber-Skyscraper Ring surrounding the SW Coliseum!
    const colTowers: [number, number, number, number, number][] = [
      [-378, 392, 24, 96, 24],
      [-282, 466, 28, 112, 24],
      [-172, 476, 26, 98, 24],
      [-265, 292, 24, 84, 24],
      [-352, 276, 22, 74, 22],
      [-180, 340, 24, 88, 24],
    ];
    colTowers.forEach(([x, z, w, h, d], idx) => {
      this.addSolidBox(x, h * 0.5, z, w, h, d, idx % 2 === 0 ? this.mats.skyscraper : this.mats.towerWall, 'Torre Coliseo Neón');
      this.addVisualBox(x, h + 0.8, z, w + 1.0, 1.6, d + 1.0, idx % 2 === 0 ? this.mats.neonMagenta : this.mats.neonCyan);
      this.addSolidBox(x, h + 9, z, 1.4, 16, 1.4, this.mats.white, 'Antena Coliseo');
      this.beaconMeshes.push(this.addLiveMeshBox(x, h + 17.5, z, 2.2, 2.2, 2.2, this.mats.beaconRed));
    });

    // Giant Coliseum Cyber-Arch framing Gate 21 (-320, 40, 345) & Gate 22 (-215, 58, 415)
    for (const [ax, ay, az] of [[-320, 40, 345], [-215, 58, 415]]) {
      this.addSolidBox(ax - 22, ay * 0.5 + 10, az + 14, 4.2, ay + 24, 4.2, this.mats.steelDark, 'Pilar Arco Coliseo');
      this.addSolidBox(ax + 22, ay * 0.5 + 10, az - 14, 4.2, ay + 24, 4.2, this.mats.steelDark, 'Pilar Arco Coliseo');
      this.addVisualBox(ax, ay + 19, az, 46, 3.2, 4.2, this.mats.neonMagenta);
    }

    // 3 LIVE MOVING VERTICAL GATE CRUSHERS (dive under or vault over!)
    const crushSpecs: { pos: THREE.Vector3; ampY: number; speed: number; phase: number; rotY: number }[] = [
      { pos: new THREE.Vector3(-355, 36, 304), ampY: 11, speed: 1.7, phase: 0, rotY: -0.75 },
      { pos: new THREE.Vector3(-270, 48, 382), ampY: 12, speed: 1.9, phase: 2.1, rotY: -0.95 },
      { pos: new THREE.Vector3(-164, 66, 422), ampY: 10, speed: 1.8, phase: 4.0, rotY: -1.45 },
    ];
    crushSpecs.forEach((cs, idx) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(24.0, 3.6, 3.2), this.mats.neonMagenta);
      m.position.copy(cs.pos);
      m.rotation.y = cs.rotY;
      this.group.add(m);
      this.crushers.push({
        mesh: m,
        center: cs.pos,
        ampY: cs.ampY,
        speed: cs.speed,
        phase: cs.phase,
        halfSize: new THREE.Vector3(10.0, 1.9, 10.0),
        label: `Barrera Láser Vertical #${idx + 1}`,
      });
    });

    // Register Thermal Updraft #5 inside the Coliseum Helix Climb (-240, z = 402)!
    this.thermalZones.push({
      x: -242,
      z: 400,
      minY: 18,
      maxY: 112,
      radius: 30,
      updraftMps: 13.5,
      label: 'Espiral Térmica Coliseo',
    });
  }

  // ==================== SECTOR 8: FINAL APEX SKY-BRIDGE CHICANE ====================
  private buildSector8FinalSkyBridgeChicane(): void {
    // Sleek Glowing Neon Wing-Pylons framing the final banked sprint back onto Sky-Grid!
    const wingPylons: [number, number, number][] = [
      [-138, 62, 412],
      [-138, 62, 444],
      [-76, 62, 404],
      [-76, 62, 438],
      [-38, 62, 378],
      [-4, 62, 414],
    ];
    wingPylons.forEach(([x, y, z], idx) => {
      this.addSolidBox(x, y * 0.5 + 12, z, 3.2, y + 24, 3.2, this.mats.steelDark, 'Pilón Chicane Final');
      this.addVisualBox(x, y + 25, z, 4.0, 3.2, 4.0, idx % 2 === 0 ? this.mats.neonGold : this.mats.neonCyan);
    });
  }

  // ==================== 24 MONUMENTAL PRO-LEAGUE APEX RACE GATES ====================
  private build24RaceGates(): void {
    const count = this.gateWaypoints.length;

    for (let i = 0; i < count; i++) {
      const curr = this.gateWaypoints[i];
      const prev = this.gateWaypoints[(i - 1 + count) % count];
      const next = this.gateWaypoints[(i + 1) % count];
      // Compute smooth tangent heading for every gate so it faces the exact racing line!
      const tangent = next.clone().sub(prev);
      tangent.y = 0;
      if (tangent.lengthSq() < 0.01) tangent.set(0, 0, -1);
      tangent.normalize();
      // Local -Z faces tangent -> rotY = atan2(-tangent.x, -tangent.z)
      const rotY = Math.atan2(-tangent.x, -tangent.z);

      const w = 15.0;
      const h = 11.2;
      const basePos = new THREE.Vector3(curr.x, curr.y - h * 0.5, curr.z);

      const gate = buildProRaceGate({
        index: i,
        gateNumber: i + 1,
        basePosition: basePos,
        rotY,
        width: w,
        height: h,
        variant: 'apex',
        textures: this.textures,
        normalOverride: tangent,
      });
      this.group.add(gate.group);

      // Add solid pillar colliders
      const axisY = new THREE.Vector3(0, 1, 0);
      const lw = new THREE.Vector3(-w * 0.5, h * 0.5, 0).applyAxisAngle(axisY, rotY).add(basePos);
      const rw = new THREE.Vector3(w * 0.5, h * 0.5, 0).applyAxisAngle(axisY, rotY).add(basePos);
      this.colliders.push(
        {
          min: new THREE.Vector3(lw.x - 0.65, basePos.y, lw.z - 0.65),
          max: new THREE.Vector3(lw.x + 0.65, basePos.y + h, lw.z + 0.65),
          label: `Poste Gate Apex ${i + 1}`,
        },
        {
          min: new THREE.Vector3(rw.x - 0.65, basePos.y, rw.z - 0.65),
          max: new THREE.Vector3(rw.x + 0.65, basePos.y + h, rw.z + 0.65),
          label: `Poste Gate Apex ${i + 1}`,
        }
      );

      this.gates.push(gate);
    }
  }

  // ==================== 6 TURBO BOOST RINGS (GLIDE LAUNCHERS & SPEED BURSTS!) ====================
  private buildBoostRings(): void {
    const specs: { pos: THREE.Vector3; target: THREE.Vector3; boostMps: number; label: string }[] = [
      { pos: new THREE.Vector3(0, 56, 172), target: new THREE.Vector3(0, 44, 110), boostMps: 24, label: 'TURBO LANZAMIENTO SKY-GRID' },
      { pos: new THREE.Vector3(280, 29, -202), target: new THREE.Vector3(310, 32, -250), boostMps: 22, label: 'TURBO ENTRADA TÚNEL' },
      { pos: new THREE.Vector3(145, 145, -514), target: new THREE.Vector3(45, 134, -505), boostMps: 26, label: 'TURBO PLANEO CUMBRE APEX' },
      { pos: new THREE.Vector3(-426, 26, 212), target: new THREE.Vector3(-395, 34, 275), boostMps: 25, label: 'TURBO SALTO PRESA' },
      { pos: new THREE.Vector3(-188, 64, 420), target: new THREE.Vector3(-110, 74, 425), boostMps: 24, label: 'TURBO ESPIRAL COLISEO' },
      { pos: new THREE.Vector3(-62, 71, 412), target: new THREE.Vector3(0, 64, 310), boostMps: 26, label: 'TURBO SPRINT FINAL' },
    ];

    for (const s of specs) {
      const fwd = s.target.clone().sub(s.pos).normalize();
      const rg = new THREE.Group();
      rg.position.copy(s.pos);
      rg.lookAt(s.target);

      // Glowing 12-segment gold & magenta hyper-ring!
      for (let k = 0; k < 12; k++) {
        const a = (k / 12) * Math.PI * 2;
        const seg = new THREE.Mesh(
          new THREE.BoxGeometry(3.8, 0.85, 0.85),
          k % 2 === 0 ? this.mats.neonGold : this.mats.neonMagenta
        );
        seg.position.set(Math.cos(a) * 8.2, Math.sin(a) * 8.2, 0);
        seg.rotation.z = a + Math.PI * 0.5;
        rg.add(seg);
      }
      this.group.add(rg);

      const data: BoostRing = {
        position: s.pos,
        forward: fwd,
        radius: 8.6,
        boostMps: s.boostMps,
        label: s.label,
        cooldown: 0,
      };
      this.boostRings.push(data);
      this.boostRingVisuals.push({ ringGroup: rg, data });
    }
  }

  // ==================== VISUAL RISING THERMAL UPDRAFT RINGS ====================
  private buildThermalColumnVisuals(): void {
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xfef08a,
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
    });
    const ringMatCyan = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.34,
      depthWrite: false,
    });

    for (const tz of this.thermalZones) {
      const rings: THREE.Mesh[] = [];
      const ringCount = 6;
      for (let i = 0; i < ringCount; i++) {
        const geo = new THREE.TorusGeometry(tz.radius * (0.48 + (i % 2) * 0.16), 0.48, 4, 12);
        const m = new THREE.Mesh(geo, i % 2 === 0 ? ringMat : ringMatCyan);
        m.rotation.x = Math.PI * 0.5;
        m.position.set(tz.x, tz.minY + (i / ringCount) * (tz.maxY - tz.minY), tz.z);
        this.group.add(m);
        rings.push(m);
      }
      this.thermalVisuals.push({ rings, zone: tz });
    }
  }

  // ==================== SCENIC VALLEY FOREST GROVES ====================
  private buildValleyForestAndDetails(): void {
    // Scatter scenic pine & oak groves across open valley areas cleanly away from river & low gates
    for (let i = 0; i < 110; i++) {
      const a = i * 2.39996; // Golden angle distribution
      const dist = 165 + (i * 4.4);
      const x = Math.cos(a) * dist;
      const z = Math.sin(a) * dist;
      if (Math.abs(x) > 640 || Math.abs(z) > 640) continue;
      // Keep clear of river, lake, start piers, and low gates
      if (x > -525 && x < -370 && z > -220 && z < 260) continue;
      if (x > -150 && x < 120 && z > -240 && z < -30) continue;
      if (Math.abs(x) < 95 && z > 180 && z < 430) continue;
      let tooClose = false;
      for (const g of this.gateWaypoints) {
        if (g.y < 35 && Math.hypot(x - g.x, z - g.z) < 34) {
          tooClose = true;
          break;
        }
      }
      if (tooClose) continue;

      const isPine = i % 2 === 0;
      const trunkH = 6.5 + (i % 4) * 1.8;
      const leafMat = isPine ? this.mats.pineLeaf : this.mats.foliage;
      this.addSolidBox(x, trunkH * 0.5, z, 1.6, trunkH, 1.6, this.mats.bark, 'Tronco Bosque Apex', false);
      this.addSolidBox(x, trunkH + 2.2, z, isPine ? 7.0 : 7.8, 4.6, isPine ? 7.0 : 7.8, leafMat, 'Copa Bosque Apex', false);
      this.addVisualBox(x, trunkH + 6.0, z, isPine ? 4.4 : 5.2, 3.6, isPine ? 4.4 : 5.2, leafMat);
    }
  }

  private buildSoaringEagles(): void {
    const bodyMat = new THREE.MeshBasicMaterial({ color: 0xf8fafc });
    const wingMat = new THREE.MeshBasicMaterial({ color: 0x334155 });
    const centers = [
      new THREE.Vector3(185, 162, -515),
      new THREE.Vector3(-35, 155, -165),
      new THREE.Vector3(-455, 58, 15),
    ];
    for (let f = 0; f < centers.length; f++) {
      for (let b = 0; b < 6; b++) {
        const g = new THREE.Group();
        const body = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.35, 1.8), bodyMat);
        const wingL = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.16, 0.8), wingMat);
        wingL.position.x = -1.25;
        const wingR = wingL.clone();
        wingR.position.x = 1.25;
        g.add(body, wingL, wingR);
        this.group.add(g);
        this.eagles.push({
          group: g,
          wingL,
          wingR,
          center: centers[f].clone().add(new THREE.Vector3(0, (b % 3) * 6, 0)),
          radius: 42 + (b % 4) * 14,
          angle: (b / 6) * Math.PI * 2,
          speed: (f % 2 === 0 ? 0.3 : -0.34) + (b % 3) * 0.04,
          flapPhase: b * 1.2,
        });
      }
    }
  }

  private buildParticlePools(): void {
    const splashGeo = new THREE.BoxGeometry(0.28, 0.28, 0.28);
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

    const streakGeo = new THREE.BoxGeometry(0.07, 0.07, 1.9);
    for (let i = 0; i < 32; i++) {
      const mat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.62 });
      const m = new THREE.Mesh(streakGeo, mat);
      m.visible = false;
      this.group.add(m);
      this.speedStreaks.push({ mesh: m, life: 0 });
    }

    const rainGeo = new THREE.BoxGeometry(0.05, 1.45, 0.05);
    const rainMat = new THREE.MeshBasicMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.48 });
    for (let i = 0; i < 64; i++) {
      const drop = new THREE.Mesh(rainGeo, rainMat);
      drop.visible = false;
      drop.rotation.z = 0.14;
      this.group.add(drop);
      this.rainDrops.push(drop);
    }
  }

  private buildTrailAndGuideLine(): void {
    const gGeo = new THREE.BufferGeometry();
    gGeo.setAttribute('position', new THREE.BufferAttribute(this.guideLinePositions, 3));
    this.guideLine = new THREE.Line(
      gGeo,
      new THREE.LineBasicMaterial({ color: 0x38d399, transparent: true, opacity: 0.58 })
    );
    this.guideLine.frustumCulled = false;
    this.group.add(this.guideLine);

    const tGeo = new THREE.BufferGeometry();
    tGeo.setAttribute('position', new THREE.BufferAttribute(this.trailPositions, 3));
    tGeo.setDrawRange(0, 0);
    this.trailMat = new THREE.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.78 });
    this.trailLine = new THREE.Line(tGeo, this.trailMat);
    this.trailLine.frustumCulled = false;
    this.group.add(this.trailLine);
  }

  private initDynamicColliderPool(): void {
    // 3 Sliding Pistons + 6 Rotor Blade Halves (2 per rotor) + 4 Pendulum Bobs + 3 Vertical Crushers = 16 Dynamic AABBs!
    const total = this.slidingPistons.length + this.rotorRings.length * 2 + this.pendulums.length + this.crushers.length;
    for (let i = 0; i < total; i++) {
      this.dynamicColliders.push({
        min: new THREE.Vector3(),
        max: new THREE.Vector3(),
        velocity: new THREE.Vector3(),
        label: 'Obstáculo Móvil Apex',
        rideable: false,
        actorType: 'hazard',
      });
    }
  }

  // ==================== IFpvWorld INTERFACE METHODS ====================
  public getCircuitGateCount(): number {
    return this.gates.length;
  }

  public getActiveGate(): RaceGate {
    return this.gates[this.activeGateIndex] ?? this.gates[0];
  }

  public getCircuitGates(): RaceGate[] {
    return this.gates;
  }

  public highlightActiveGate(circuitStepIdx: number): void {
    const count = this.gates.length;
    this.activeGateIndex = ((circuitStepIdx % count) + count) % count;
    const nextIdx = (this.activeGateIndex + 1) % count;
    const thirdIdx = (this.activeGateIndex + 2) % count;

    highlightProRaceGates(this.gates, this.activeGateIndex, nextIdx, 0x38bdf8);

    if (this.guideLine) {
      const a = this.gates[this.activeGateIndex].position;
      const b = this.gates[nextIdx].position;
      const c = this.gates[thirdIdx].position;
      this.guideLinePositions[0] = a.x;
      this.guideLinePositions[1] = a.y;
      this.guideLinePositions[2] = a.z;
      this.guideLinePositions[3] = b.x;
      this.guideLinePositions[4] = b.y;
      this.guideLinePositions[5] = b.z;
      this.guideLinePositions[6] = c.x;
      this.guideLinePositions[7] = c.y;
      this.guideLinePositions[8] = c.z;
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
      if (horizDist < gate.width * 0.62 && vertDist < gate.height * 0.65) {
        this.highlightActiveGate((this.activeGateIndex + 1) % this.gates.length);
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

  public checkBoostRingPass(prevPos: THREE.Vector3, nextPos: THREE.Vector3): BoostRing | null {
    const mid = prevPos.clone().lerp(nextPos, 0.5);
    for (const br of this.boostRings) {
      if (br.cooldown > 0) continue;
      if (mid.distanceTo(br.position) < br.radius) {
        br.cooldown = 1.6;
        return br;
      }
    }
    return null;
  }

  public getZoneName(pos: THREE.Vector3): string {
    if (pos.x < -40 && pos.x > -100 && pos.z > 325 && pos.z < 395 && pos.y > 48) return 'PORTAL RETORNO';
    if (Math.abs(pos.x) < 70 && pos.z > 160 && pos.z < 430) return 'SKY-GRID SALIDA';
    if (pos.z < -420 && pos.x > -150 && pos.x < 400) return 'ISLAS PLANEO';
    if (pos.x > 275 && pos.z < -200) return 'TÚNEL VÓRTICE';
    if (pos.x > 30 && pos.z > -220 && pos.z < 90) return 'CAÑÓN SLALOM';
    if (pos.x < -140 && pos.z < -190) return 'ABISMO PÉNDULOS';
    if (pos.x < -375 && pos.z >= -190 && pos.z <= 270) return 'RÍO ESMERALDA';
    if (pos.x < -130 && pos.z > 270) return 'COLISEO NEÓN';
    if (Math.abs(pos.x + 25) < 120 && Math.abs(pos.z + 150) < 110) return 'CIUDADELA CENTRAL';
    return 'CIRCUITO APEX';
  }

  public getDynamicColliders(): DynamicAabb[] {
    return this.dynamicColliders;
  }

  public getTrainPosition(): THREE.Vector3 | null {
    return null;
  }

  public applyAtmosphere(preset: AtmospherePreset, scene: THREE.Scene, lights: WorldLights): void {
    const sunMat = this.sunCore.material as THREE.MeshBasicMaterial;
    const skyScreenMat = this.mats.skyscraper as THREE.MeshStandardMaterial;

    if (preset === 'day') {
      this.isStormActive = false;
      this.skyMat.uniforms.uTopColor.value.setHex(0x1464d6);
      this.skyMat.uniforms.uMidColor.value.setHex(0x5ebcf7);
      this.skyMat.uniforms.uHorizonColor.value.setHex(0xeef8ff);
      scene.background = new THREE.Color(0x6ec3ff);
      scene.fog = new THREE.FogExp2(0xd9f2ff, 0.00046);
      lights.ambient.color.setHex(0xffffff);
      lights.ambient.intensity = 0.62;
      lights.hemi.color.setHex(0xe2f5ff);
      lights.hemi.groundColor.setHex(0x6e8f56);
      lights.hemi.intensity = 1.2;
      lights.sun.color.setHex(0xfff5dc);
      lights.sun.intensity = 2.4;
      lights.fill.color.setHex(0x90d5ff);
      lights.fill.intensity = 0.78;
      this.sunCore.position.set(620, 740, 480);
      sunMat.color.setHex(0xfff6b8);
      this.starField.visible = false;
      skyScreenMat.emissive.setHex(0x000000);
      skyScreenMat.emissiveIntensity = 0;
    } else if (preset === 'sunset') {
      this.isStormActive = false;
      this.skyMat.uniforms.uTopColor.value.setHex(0x2b174d);
      this.skyMat.uniforms.uMidColor.value.setHex(0xd4522f);
      this.skyMat.uniforms.uHorizonColor.value.setHex(0xffbe55);
      scene.background = new THREE.Color(0xd96b43);
      scene.fog = new THREE.FogExp2(0xe8905e, 0.00062);
      lights.ambient.color.setHex(0xffd2b3);
      lights.ambient.intensity = 0.56;
      lights.hemi.color.setHex(0xff9a62);
      lights.hemi.groundColor.setHex(0x3a2d4c);
      lights.hemi.intensity = 1.08;
      lights.sun.color.setHex(0xff9234);
      lights.sun.intensity = 2.65;
      lights.fill.color.setHex(0x9d7bff);
      lights.fill.intensity = 0.85;
      this.sunCore.position.set(-720, 210, -520);
      sunMat.color.setHex(0xff7733);
      this.starField.visible = false;
      skyScreenMat.emissive.setHex(0x38bdf8);
      skyScreenMat.emissiveIntensity = 0.3;
    } else if (preset === 'night') {
      this.isStormActive = false;
      this.skyMat.uniforms.uTopColor.value.setHex(0x050814);
      this.skyMat.uniforms.uMidColor.value.setHex(0x0e1836);
      this.skyMat.uniforms.uHorizonColor.value.setHex(0x1f2654);
      scene.background = new THREE.Color(0x080e20);
      scene.fog = new THREE.FogExp2(0x101936, 0.00072);
      lights.ambient.color.setHex(0x7c93c9);
      lights.ambient.intensity = 0.48;
      lights.hemi.color.setHex(0x5280d1);
      lights.hemi.groundColor.setHex(0x161c2e);
      lights.hemi.intensity = 0.8;
      lights.sun.color.setHex(0x88b4ff);
      lights.sun.intensity = 1.1;
      lights.fill.color.setHex(0xff4d8d);
      lights.fill.intensity = 0.72;
      this.sunCore.position.set(-560, 620, 480);
      sunMat.color.setHex(0xdbeafe);
      this.starField.visible = true;
      skyScreenMat.emissive.setHex(0x38bdf8);
      skyScreenMat.emissiveIntensity = 0.65;
    } else {
      this.isStormActive = preset === 'storm';
      this.skyMat.uniforms.uTopColor.value.setHex(0x0b1120);
      this.skyMat.uniforms.uMidColor.value.setHex(0x1e293b);
      this.skyMat.uniforms.uHorizonColor.value.setHex(0x334155);
      scene.background = new THREE.Color(0x1e293b);
      scene.fog = new THREE.FogExp2(0x283548, 0.00145);
      lights.ambient.color.setHex(0x94a3b8);
      lights.ambient.intensity = 0.48;
      lights.hemi.color.setHex(0x64748b);
      lights.hemi.groundColor.setHex(0x1e293b);
      lights.hemi.intensity = 0.78;
      lights.sun.color.setHex(0xcbd5e1);
      lights.sun.intensity = 1.05;
      lights.fill.color.setHex(0x38bdf8);
      lights.fill.intensity = 0.6;
      this.sunCore.position.set(500, 560, 420);
      sunMat.color.setHex(0x475569);
      this.starField.visible = false;
      skyScreenMat.emissive.setHex(0x38bdf8);
      skyScreenMat.emissiveIntensity = 0.45;
    }
  }

  public updateDynamicSunShadow(sun: THREE.DirectionalLight, focusPos: THREE.Vector3): void {
    const snap = 6.0;
    const sx = Math.round(focusPos.x / snap) * snap;
    const sy = Math.round(focusPos.y / snap) * snap;
    const sz = Math.round(focusPos.z / snap) * snap;
    sun.target.position.set(sx, Math.max(0, sy - 12), sz);
    sun.target.updateMatrixWorld();
    sun.position.set(sx + 95, Math.max(120, sy + 110), sz + 85);
  }

  public clearFlightTrail(): void {
    this.trailCount = 0;
    this.trailLine.geometry.setDrawRange(0, 0);
  }

  public updateFlightTrail(pos: THREE.Vector3, accentHex: number, active: boolean, isNight: boolean, dt: number): void {
    this.trailMat.color.setHex(accentHex);
    this.trailMat.opacity = isNight ? 0.95 : 0.62;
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
      this.trailPositions.copyWithin(0, 3);
      const last = (this.trailMaxPts - 1) * 3;
      this.trailPositions[last] = pos.x;
      this.trailPositions[last + 1] = pos.y;
      this.trailPositions[last + 2] = pos.z;
    }
    this.trailLine.geometry.setDrawRange(0, this.trailCount);
    (this.trailLine.geometry.attributes.position as THREE.BufferAttribute).needsUpdate = true;
  }

  public emitWaterSplash(pos: THREE.Vector3, intensity = 1.0): void {
    const count = Math.round(8 + intensity * 12);
    for (let i = 0; i < count; i++) {
      const p = this.splashParticles[this.splashCursor];
      this.splashCursor = (this.splashCursor + 1) % this.splashParticles.length;
      p.mesh.visible = true;
      p.mesh.position.set(pos.x + (Math.random() - 0.5) * 0.8, 0.45, pos.z + (Math.random() - 0.5) * 0.8);
      const ang = Math.random() * Math.PI * 2;
      const spd = (1.8 + Math.random() * 4.0) * intensity;
      p.vel.set(Math.cos(ang) * spd, (2.4 + Math.random() * 4.4) * intensity, Math.sin(ang) * spd);
      p.life = 0.42 + Math.random() * 0.35;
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

  public updateWorld(
    dronePos: THREE.Vector3,
    droneVel: THREE.Vector3,
    _totalThrustN: number,
    _windWorld: THREE.Vector3,
    dt: number,
    timeSec: number
  ): void {
    // 1. Animate Flowing River & Sky-Waterfalls
    this.textures.waterCanal.offset.y = (timeSec * 0.16) % 1;
    this.textures.waterfallPixel.offset.y = (timeSec * 1.45) % 1;

    // 2. Animate Return Portal Monument & Pro-League Race Gates
    for (const pm of this.portalMonuments) pm.update(dt, timeSec);
    animateProRaceGates(this.gates, this.activeGateIndex, timeSec);

    // 3. Spin Boost Rings & Decay Cooldowns
    for (const bv of this.boostRingVisuals) {
      bv.ringGroup.rotation.z += 1.5 * dt;
      if (bv.data.cooldown > 0) bv.data.cooldown = Math.max(0, bv.data.cooldown - dt);
    }

    // 4. Animate Rising Golden Thermal Updraft Rings!
    for (const tv of this.thermalVisuals) {
      const span = tv.zone.maxY - tv.zone.minY;
      for (let i = 0; i < tv.rings.length; i++) {
        const r = tv.rings[i];
        r.position.y += tv.zone.updraftMps * 1.4 * dt;
        if (r.position.y > tv.zone.maxY) r.position.y = tv.zone.minY;
        const frac = (r.position.y - tv.zone.minY) / span;
        const scale = 0.72 + Math.sin(frac * Math.PI) * 0.45;
        r.scale.setScalar(scale);
        r.rotation.z += 1.2 * dt;
      }
    }

    // 5. Drifting Clouds, Patrolling Blimps, Soaring Eagles & Blinking Aviation Beacons
    for (let i = 0; i < this.clouds.length; i++) {
      this.clouds[i].position.x += (1.6 + (i % 3) * 0.6) * dt;
      if (this.clouds[i].position.x > 960) this.clouds[i].position.x = -960;
    }
    for (const bl of this.blimps) {
      const a = timeSec * bl.speed + bl.phase;
      const x = Math.cos(a) * bl.radius;
      const z = Math.sin(a) * bl.radius;
      const nx = Math.cos(a + Math.sign(bl.speed) * 0.03) * bl.radius;
      const nz = Math.sin(a + Math.sign(bl.speed) * 0.03) * bl.radius;
      bl.group.position.set(x, bl.height + Math.sin(timeSec * 0.6 + bl.phase) * 3.5, z);
      bl.group.rotation.y = Math.atan2(x - nx, z - nz);
    }
    for (const eg of this.eagles) {
      eg.angle += eg.speed * dt;
      const x = eg.center.x + Math.cos(eg.angle) * eg.radius;
      const z = eg.center.z + Math.sin(eg.angle) * eg.radius;
      const y = eg.center.y + Math.sin(timeSec * 1.3 + eg.flapPhase) * 2.4;
      const nx = eg.center.x + Math.cos(eg.angle + Math.sign(eg.speed) * 0.05) * eg.radius;
      const nz = eg.center.z + Math.sin(eg.angle + Math.sign(eg.speed) * 0.05) * eg.radius;
      eg.group.position.set(x, y, z);
      eg.group.rotation.y = Math.atan2(nx - x, nz - z);
      const flap = Math.sin(timeSec * 7.2 + eg.flapPhase) * 0.42;
      eg.wingL.rotation.z = flap;
      eg.wingR.rotation.z = -flap;
    }
    const blinkOn = Math.floor(timeSec * 2.4) % 2 === 0;
    for (const b of this.beaconMeshes) b.visible = blinkOn;

    // 6. Animate & Sync ALL Dynamic Obstacles (Pistons, Spinning Rotors, Swinging Pendulums, Vertical Crushers!)
    let cursor = 0;

    // 6a. Sliding Canyon Pistons
    for (const sp of this.slidingPistons) {
      const offset = Math.sin(timeSec * sp.speed + sp.phase) * sp.amp;
      const velScalar = Math.cos(timeSec * sp.speed + sp.phase) * sp.amp * sp.speed;
      sp.group.position.copy(sp.center).addScaledVector(sp.axis, offset);
      if (cursor < this.dynamicColliders.length) {
        const dc = this.dynamicColliders[cursor++];
        const p = sp.group.position;
        dc.min.set(p.x - sp.halfSize.x, p.y - sp.halfSize.y, p.z - sp.halfSize.z);
        dc.max.set(p.x + sp.halfSize.x, p.y + sp.halfSize.y, p.z + sp.halfSize.z);
        dc.velocity.copy(sp.axis).multiplyScalar(velScalar);
        dc.label = sp.label;
      }
    }

    // 6b. Spinning Wind-Tunnel Rotor Blades (2 dynamic hitboxes per rotor, one on each blade arm!)
    for (const rr of this.rotorRings) {
      rr.hub.rotation.z += rr.speed * dt;
      const ang = rr.hub.rotation.z;
      const cosR = Math.cos(rr.rotY);
      const sinR = Math.sin(rr.rotY);
      for (const side of [-1, 1]) {
        if (cursor >= this.dynamicColliders.length) break;
        const dc = this.dynamicColliders[cursor++];
        const lx = Math.cos(ang) * (rr.bladeRadius * 0.56) * side;
        const ly = Math.sin(ang) * (rr.bladeRadius * 0.56) * side;
        const wx = rr.center.x + lx * cosR;
        const wy = rr.center.y + ly;
        const wz = rr.center.z - lx * sinR;
        dc.min.set(wx - 3.6, wy - 3.6, wz - 2.4);
        dc.max.set(wx + 3.6, wy + 3.6, wz + 2.4);
        dc.velocity.set(-Math.sin(ang) * 8 * side * cosR, Math.cos(ang) * 8 * side, 0);
        dc.label = rr.label;
      }
    }

    // 6c. Swinging Abyss Pendulums
    for (const pd of this.pendulums) {
      const ang = Math.sin(timeSec * pd.speed + pd.phase) * pd.maxAngle;
      const angVel = Math.cos(timeSec * pd.speed + pd.phase) * pd.maxAngle * pd.speed;
      pd.pivot.rotation.z = ang;
      if (cursor < this.dynamicColliders.length) {
        const dc = this.dynamicColliders[cursor++];
        const lx = Math.sin(ang) * pd.armLen;
        const ly = -Math.cos(ang) * pd.armLen;
        const cosR = Math.cos(pd.rotY);
        const sinR = Math.sin(pd.rotY);
        const wx = pd.pivotPos.x + lx * cosR;
        const wy = pd.pivotPos.y + ly;
        const wz = pd.pivotPos.z - lx * sinR;
        dc.min.set(wx - pd.bobHalf.x, wy - pd.bobHalf.y, wz - pd.bobHalf.z);
        dc.max.set(wx + pd.bobHalf.x, wy + pd.bobHalf.y, wz + pd.bobHalf.z);
        const vxLocal = Math.cos(ang) * pd.armLen * angVel;
        const vyLocal = Math.sin(ang) * pd.armLen * angVel;
        dc.velocity.set(vxLocal * cosR, vyLocal, -vxLocal * sinR);
        dc.label = pd.label;
      }
    }

    // 6d. Moving Vertical Gate Crushers
    for (const cr of this.crushers) {
      const offY = Math.sin(timeSec * cr.speed + cr.phase) * cr.ampY;
      const velY = Math.cos(timeSec * cr.speed + cr.phase) * cr.ampY * cr.speed;
      cr.mesh.position.set(cr.center.x, cr.center.y + offY, cr.center.z);
      if (cursor < this.dynamicColliders.length) {
        const dc = this.dynamicColliders[cursor++];
        const p = cr.mesh.position;
        dc.min.set(p.x - cr.halfSize.x, p.y - cr.halfSize.y, p.z - cr.halfSize.z);
        dc.max.set(p.x + cr.halfSize.x, p.y + cr.halfSize.y, p.z + cr.halfSize.z);
        dc.velocity.set(0, velY, 0);
        dc.label = cr.label;
      }
    }

    // 7. Speed Streaks, Water Splashes & Storm Rain
    const speed = droneVel.length();
    if (speed > 14) {
      this._velDir.copy(droneVel).divideScalar(speed);
      const s = this.speedStreaks[this.streakCursor];
      this.streakCursor = (this.streakCursor + 1) % this.speedStreaks.length;
      s.mesh.visible = true;
      s.mesh.position.copy(dronePos).addScaledVector(this._velDir, 8 + Math.random() * 8);
      s.mesh.position.x += (Math.random() - 0.5) * 7.5;
      s.mesh.position.y += (Math.random() - 0.5) * 4.8;
      s.mesh.position.z += (Math.random() - 0.5) * 7.5;
      this._streakTarget.copy(s.mesh.position).add(this._velDir);
      s.mesh.lookAt(this._streakTarget);
      s.life = 0.22;
    }
    for (const s of this.speedStreaks) {
      if (s.life > 0) {
        s.life -= dt;
        if (s.life <= 0) s.mesh.visible = false;
      }
    }
    for (const p of this.splashParticles) {
      if (p.life > 0) {
        p.life -= dt;
        p.vel.y -= 9.5 * dt;
        p.mesh.position.addScaledVector(p.vel, dt);
        if (p.mesh.position.y < 0.32) p.mesh.position.y = 0.32;
        if (p.life <= 0) p.mesh.visible = false;
      }
    }

    if (this.isStormActive) {
      for (let i = 0; i < this.rainDrops.length; i++) {
        const drop = this.rainDrops[i];
        drop.visible = true;
        drop.position.y -= 36 * dt;
        drop.position.x += 4.5 * dt;
        if (drop.position.y < Math.max(0, dronePos.y - 16) || drop.position.distanceToSquared(dronePos) > 46 * 46) {
          drop.position.set(
            dronePos.x + (Math.random() - 0.5) * 46,
            dronePos.y + 8 + Math.random() * 24,
            dronePos.z + (Math.random() - 0.5) * 46
          );
        }
      }
      this.lightningTimer -= dt;
      if (this.lightningTimer <= 0) {
        this.lightningFlashLife = 1.0;
        this.lightningTimer = 4.5 + Math.random() * 6.0;
        this.pendingThunderDelay = 0.45 + Math.random() * 0.7;
      }
      if (this.lightningFlashLife > 0) this.lightningFlashLife = Math.max(0, this.lightningFlashLife - dt * 4.8);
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
  }
}
