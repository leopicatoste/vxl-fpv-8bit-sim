import * as THREE from 'three';
import { PixelTextureSet } from '../graphics/PixelTextures';
import { ActiveFaultSummary } from '../physics/AeroPhysicsEngine';
import { AircraftSpec } from './AircraftCatalog';

export interface BuildStepMeta {
  id: number;
  name: string;
  shortName: string;
  calloutTitle: string;
  calloutSpec: string;
  calloutAnchor: THREE.Vector3;
  description: string;
  cumulativeMassGrams: number;
  twrLabel: string;
  partCount: number;
  cameraYaw: number;
  cameraPitch: number;
  cameraDist: number;
  cameraLookAt: THREE.Vector3;
  cliLogs: string[];
}

export const BUILD_STEPS: BuildStepMeta[] = [
  {
    id: 0,
    name: 'Chasis Carbono 5" True-X, Refuerzos & Tornillería',
    shortName: '1. Chasis True-X (30)',
    calloutTitle: 'TRUE-X 225MM 3K',
    calloutSpec: 'Brazos 5mm · Clamp sándwich · 12× M3',
    calloutAnchor: new THREE.Vector3(0.14, 0.03, 0.14),
    description:
      'Placa base de carbono 3K, 4 patas de espuma, topes frontal/trasero, 4 brazos de 5 mm con cartelas, press-nuts de latón, clamp sándwich y tornillería de titanio.',
    cumulativeMassGrams: 120,
    twrLabel: '0.0 : 1',
    partCount: 30,
    cameraYaw: 0.65,
    cameraPitch: 0.56,
    cameraDist: 1.52,
    cameraLookAt: new THREE.Vector3(0, 0.02, 0),
    cliLogs: [
      '[CAD] Cargando geometría True-X 225mm (5")',
      '[TORQUE] 8× M3 Arm-Lock apretados a 0.65 N·m',
      '[RIG] Frecuencia resonante chasis: 285 Hz [OK]',
    ],
  },
  {
    id: 1,
    name: '4× Motores 2207 1950KV, Imanes N52 & RaceWires',
    shortName: '2. Motores 2207 (40)',
    calloutTitle: '2207 1950KV N52SH',
    calloutSpec: 'Estator 12N14P · Rodamiento EZO · RaceWire',
    calloutAnchor: new THREE.Vector3(0.26, 0.08, -0.26),
    description:
      'Protectores TPU en puntas, 4 tiras LED RaceWire, fundas trenzadas, bases CNC, 16 tornillos M3x8, C-clips, estatores 12N de cobre, anillos magnéticos N52, rodamientos y campanas.',
    cumulativeMassGrams: 264,
    twrLabel: '0.0 : 1',
    partCount: 40,
    cameraYaw: 1.25,
    cameraPitch: 0.42,
    cameraDist: 1.46,
    cameraLookAt: new THREE.Vector3(0, 0.04, 0),
    cliLogs: [
      '[MOTOR] 4× 2207 1950KV instalados (12N14P)',
      '[CHECK] Holgura entrehierro N52SH: 0.15 mm [OK]',
      '[TEST] Continuidad bobinas U-V-W: 48 mΩ [OK]',
    ],
  },
  {
    id: 2,
    name: 'ESC 4-en-1 55A, Soldadura Láser 12 Fases & XT60',
    shortName: '3. ESC & Soldadura (34)',
    calloutTitle: 'BLHELI_32 55A ESC',
    calloutSpec: '12 pads soldados · Cap 1000µF · TVS',
    calloutAnchor: new THREE.Vector3(0.05, 0.06, 0.04),
    description:
      'Gummies de silicona, ESC 55A con disipadores MOSFET, busbars de cobre, shunt y diodo TVS, condensador 1000µF Low-ESR, soldadura láser de 12 fases con gotas de estaño, 4 bridas y XT60.',
    cumulativeMassGrams: 290,
    twrLabel: '0.0 : 1',
    partCount: 34,
    cameraYaw: 2.35,
    cameraPitch: 0.52,
    cameraDist: 1.32,
    cameraLookAt: new THREE.Vector3(0, 0.05, 0.03),
    cliLogs: [
      '[LASER] Soldando 12 fases AWG18 a 380°C...',
      '[ESR] Condensador 1000µF 35V acoplado en XT60',
      '[DMM] Test resistencia VBAT-GND: >2.4 MΩ [SIN CORTO]',
    ],
  },
  {
    id: 3,
    name: 'FC F722 Dual-Gyro, Blackbox, ELRS 2.4GHz & Buzzer',
    shortName: '4. FC F722 & ELRS (22)',
    calloutTitle: 'STM32F722 · 216MHz',
    calloutSpec: 'ICM-42688P 8kHz · ELRS 500Hz · Blackbox',
    calloutAnchor: new THREE.Vector3(0.0, 0.085, -0.02),
    description:
      'Gummies cian, arnés JST-SH 8 pines, controladora STM32F722 con giroscopio ICM-42688P, barómetro, Blackbox 16MB, BEC dual, receptor ELRS con antena T y buzzer autónomo.',
    cumulativeMassGrams: 306,
    twrLabel: '0.0 : 1',
    partCount: 22,
    cameraYaw: -0.58,
    cameraPitch: 0.5,
    cameraDist: 1.28,
    cameraLookAt: new THREE.Vector3(0, 0.06, -0.02),
    cliLogs: [
      '[BUS] Arnés 8-pin ESC ↔ FC conectado (Curr/Tlm)',
      '[RF] ExpressLRS 2.4GHz Diversity en UART2 (500Hz)',
      '[IMU] Giroscopio ICM-42688P SPI 24MHz detectado',
    ],
  },
  {
    id: 4,
    name: 'Sistema FPV Digital HD, Filtro ND, MIPI & Air Unit',
    shortName: '5. FPV HD & VTX (16)',
    calloutTitle: 'AIR UNIT HD · 120FPS',
    calloutSpec: 'Lente ND · MIPI blindado · MicroSD 128GB',
    calloutAnchor: new THREE.Vector3(0.0, 0.065, -0.15),
    description:
      'Jaula frontal CNC con 4 tornillos de pivote, cámara micro FPV con marco ND, cable MIPI blindado, transmisor Air Unit con 7 aletas disipadoras y tarjeta microSD.',
    cumulativeMassGrams: 338,
    twrLabel: '0.0 : 1',
    partCount: 16,
    cameraYaw: -1.15,
    cameraPitch: 0.36,
    cameraDist: 1.38,
    cameraLookAt: new THREE.Vector3(0, 0.06, 0),
    cliLogs: [
      '[FPV] Cámara Micro instalada · Tilt nominal 25°',
      '[VTX] Air Unit Digital en UART1 (MSP DisplayPort)',
      '[STORAGE] MicroSD 128GB U3 montada en VTX [OK]',
    ],
  },
  {
    id: 5,
    name: 'GPS M10, Conectores SMA, Doble RHCP en V & TPU',
    shortName: '6. GPS & Antenas (15)',
    calloutTitle: 'GPS M10 + DUAL RHCP',
    calloutSpec: '28 Satélites · Polarización V-Diversity',
    calloutAnchor: new THREE.Vector3(0.02, 0.14, 0.22),
    description:
      'Soporte trasero TPU, barra LED de carrera, módulo GPS M10 cerámico, 2 conectores dorados SMA, doble antena RHCP en V y faldones laterales TPU.',
    cumulativeMassGrams: 358,
    twrLabel: '0.0 : 1',
    partCount: 15,
    cameraYaw: 2.55,
    cameraPitch: 0.38,
    cameraDist: 1.44,
    cameraLookAt: new THREE.Vector3(0, 0.08, 0.1),
    cliLogs: [
      '[GPS] Módulo M10 UBLOX en UART4 (115200 baud)',
      '[RF] Antenas Dual RHCP 5.8GHz acopladas en SMA',
      '[LED] Barra trasera WS2812B sincronizada [OK]',
    ],
  },
  {
    id: 6,
    name: 'Standoffs, Top Plate, 8 Tornillos & Cámara 4K ND16',
    shortName: '7. Top & Cam 4K (25)',
    calloutTitle: 'CAM 4K60 · ND16',
    calloutSpec: '6× Standoffs CNC · Top Plate 2.5mm',
    calloutAnchor: new THREE.Vector3(0.0, 0.16, -0.116),
    description:
      '6 separadores moleteados anodizados, Top Plate con 8 tornillos avellanados M3, cuña TPU frontal, mini cámara de acción 4K con filtro ND16, pantalla trasera y tornillo lateral.',
    cumulativeMassGrams: 406,
    twrLabel: '0.0 : 1',
    partCount: 25,
    cameraYaw: -0.78,
    cameraPitch: 0.42,
    cameraDist: 1.46,
    cameraLookAt: new THREE.Vector3(0, 0.1, -0.04),
    cliLogs: [
      '[FRAME] Jaula estructural cerrada · Rigidez +340%',
      '[CAM] Cámara 4K60 con filtro ND16 bloqueada a 25°',
      '[CG] Desviación centro de gravedad: < 1.2 mm [OK]',
    ],
  },
  {
    id: 7,
    name: 'Ummagrip, LiPo 6S 1300mAh, Checker & Smoke Stopper',
    shortName: '8. LiPo 6S & Boot (14)',
    calloutTitle: 'LIPO 6S 1300mAh 120C',
    calloutSpec: '25.2V (4.20V/c) · Smoke Stopper PASS',
    calloutAnchor: new THREE.Vector3(0.0, 0.18, 0.03),
    description:
      'Pad de silicona Ummagrip, pack LiPo 6S 120C, comprobador digital de celdas en el balanceador JST-XH, conexión XT60 con prueba Smoke Stopper y doble strap de Kevlar.',
    cumulativeMassGrams: 544,
    twrLabel: '0.0 : 1',
    partCount: 14,
    cameraYaw: 0.92,
    cameraPitch: 0.46,
    cameraDist: 1.5,
    cameraLookAt: new THREE.Vector3(0, 0.11, 0.02),
    cliLogs: [
      '[POWER] Conectando XT60 vía Smoke Stopper 1A...',
      '[VOLT] 6S Pack: 25.20V (4.20V × 6 celdas) [PASS]',
      '[BEC] Raíles 5V (4.99V) y 9V (9.01V) estables',
    ],
  },
  {
    id: 8,
    name: 'Arandelas CNC, 4× Hélices 5" 51466 & Tuercas M5',
    shortName: '9. Hélices 5" & M5 (16)',
    calloutTitle: '51466 TRI-PALA 5"',
    calloutSpec: 'Props-Out · Relación Empuje/Peso 11.2:1',
    calloutAnchor: new THREE.Vector3(0.26, 0.1, 0.26),
    description:
      '4 arandelas de asiento CNC, cuatro hélices tri-pala 51466 Props-Out entrando en espiral sincronizada y 4 tuercas autoblocantes M5 doradas con destello de par.',
    cumulativeMassGrams: 562,
    twrLabel: '11.2 : 1',
    partCount: 16,
    cameraYaw: 0.52,
    cameraPitch: 0.48,
    cameraDist: 1.58,
    cameraLookAt: new THREE.Vector3(0, 0.09, 0),
    cliLogs: [
      '[AERO] Hélices 5.1×4.6×3 montadas (Props-Out)',
      '[BEMT] Empuje estático pico estimado: 61.8 N (6.3 kg)',
      '[TWR] Masa final 562 g → Relación 11.2 : 1 [LISTO]',
    ],
  },
  {
    id: 9,
    name: 'Programación Firmware STM32F722 & Betaflight 4.5 CLI',
    shortName: '10. Flasheo STM32 CLI',
    calloutTitle: 'FLASH BTFL 4.5.1',
    calloutSpec: 'DFU 512KB · DSHOT600 · I-Term Relax',
    calloutAnchor: new THREE.Vector3(0.08, 0.08, 0.0),
    description:
      'Conexión USB-C en modo DFU, transferencia de paquetes hexadecimales al STM32F722, escritura de configuración Betaflight 4.5 CLI (DSHOT600 bidireccional, filtro RPM, linealización de empuje).',
    cumulativeMassGrams: 562,
    twrLabel: '11.2 : 1',
    partCount: 4,
    cameraYaw: 1.18,
    cameraPitch: 0.44,
    cameraDist: 1.38,
    cameraLookAt: new THREE.Vector3(0.03, 0.08, 0),
    cliLogs: [
      '[DFU] STM32F722RET6 (512KB) en modo Bootloader',
      '[FLASH] Escribiendo BTFL_4.5.1_VXL5.hex [100%] OK',
      '[CLI] # set motor_pwm_protocol = DSHOT600',
      '[CLI] # set dshot_bidir = ON   // Filtro RPM 48kHz',
      '[CLI] # set thrust_linear = 40 // Empuje lineal',
      '[CLI] # set iterm_relax = RP   // Parada seca',
      '[CLI] # set fpv_mix_degrees = 25 && save',
    ],
  },
  {
    id: 10,
    name: 'Programación BLHeli_32, Calibración IMU 3-Ejes & Test PID',
    shortName: '11. BLHeli_32 & IMU',
    calloutTitle: 'BLHELI_32 + IMU 3D',
    calloutSpec: '48kHz PWM · Gyro 0.00° · Test M1→M4',
    calloutAnchor: new THREE.Vector3(0.0, 0.18, 0.0),
    description:
      'Barrido láser holográfico, calibración giroscópica 3-ejes XYZ, programación de los 4 ESC BLHeli_32 (Damped Light 48kHz) y pulso secuencial de empuje con osciloscopio PID en vivo.',
    cumulativeMassGrams: 562,
    twrLabel: '11.2 : 1',
    partCount: 4,
    cameraYaw: 0.72,
    cameraPitch: 0.42,
    cameraDist: 1.62,
    cameraLookAt: new THREE.Vector3(0, 0.09, 0),
    cliLogs: [
      '[ESC] Flasheando BLHeli_32 v32.9 (PWM 48kHz)...',
      '[ESC] M1/M4 CW · M2/M3 CCW · Damped Light [ON]',
      '[IMU] Calibrando acelerómetro/giroscopio XYZ...',
      '[PID] Test respuesta escalón 600Hz → Overshoot 0.4%',
      '[SYS] ¡DRON 5" VXL-2207 LISTO PARA VUELO ACRO!',
    ],
  },
];

function addPixelOutline(mesh: THREE.Mesh, color = 0x10141d): void {
  const edges = new THREE.EdgesGeometry(mesh.geometry, 32);
  const line = new THREE.LineSegments(edges, new THREE.LineBasicMaterial({ color }));
  mesh.add(line);
}

interface AnimatedPart {
  obj: THREE.Object3D;
  step: number;
  delay: number;
  duration: number;
  fromOffset: THREE.Vector3;
  spinOnInstall: number;
  explodeDir: THREE.Vector3;
  basePos: THREE.Vector3;
  baseRot: THREE.Euler;
  sparkOnLand?: THREE.Vector3;
  laserType?: 'solder' | 'torque';
  hasSnapped?: boolean;
  hideAfterStep?: number;
  arcHeight?: number;
}

/**
 * Engineering Milestone 165+ Part 5" FPV Quadcopter with:
 * - 4 Corner Robotic Laser Turrets (real 3D plasma soldering beam + magnetic torque beam!)
 * - 3D Streaming Hex Data Packets flying through the USB-C cable into the STM32F722 & ESC!
 * - 3D Holographic XYZ Gyroscope Calibration Gimbal Rings!
 * - Sweeping Laser Calibration Plane + Blueprint Octagonal Ring + Bouncing Welding Sparks!
 */
export class DroneModel3D {
  public readonly root = new THREE.Group();
  public readonly fpvCameraAnchor = new THREE.Object3D();
  public readonly cameraPivot = new THREE.Group();
  private lipoGroup?: THREE.Group;
  private baseCamTiltDeg = 25;

  private motorBells: THREE.Object3D[] = [];
  private propHubs: THREE.Object3D[] = [];
  private propBlurDiscs: THREE.Mesh[] = [];

  // Epic Engineering Factory & Programming FX (hidden during flight!)
  private holoGroup = new THREE.Group();
  private holoOuterRing!: THREE.Mesh;
  private holoScanPlane!: THREE.Mesh;
  private holoBeams: THREE.Mesh[] = [];
  private pulseRing!: THREE.Mesh;
  private pulseLife = 0;

  // 4 Corner Robotic Laser Turrets + Active 3D Laser Beam
  private turretTips: THREE.Vector3[] = [];
  private laserBeamMesh!: THREE.Mesh;
  private laserLife = 0;

  // 3D Streaming USB-C Firmware Data Packets (Step 9 & 10!)
  private dataPacketsGroup = new THREE.Group();
  private dataPackets: THREE.Mesh[] = [];
  private mcuGlowMesh!: THREE.Mesh;

  // 3D Holographic XYZ Gyroscope Calibration Rings (Step 10!)
  private gyroRingsGroup = new THREE.Group();
  private gyroRingX!: THREE.Mesh;
  private gyroRingY!: THREE.Mesh;
  private gyroRingZ!: THREE.Mesh;

  public readonly aeroVectorsGroup = new THREE.Group();
  private thrustArrows: THREE.Group[] = [];
  private vrsRings: THREE.Mesh[] = [];
  private velocityArrow: THREE.Group;
  private dragArrow: THREE.Group;

  private sparksGroup = new THREE.Group();
  private sparkCubes: { mesh: THREE.Mesh; vel: THREE.Vector3; life: number }[] = [];

  // 3D 8-Bit Fire, Smoke, Carbon Debris & Mid-Air Emerald Nano-Repair FX!
  private damageFxGroup = new THREE.Group();
  private fireParticles: { mesh: THREE.Mesh; vel: THREE.Vector3; life: number; isSmoke: boolean }[] = [];
  private debrisShards: { mesh: THREE.Mesh; vel: THREE.Vector3; rotVel: THREE.Vector3; life: number }[] = [];
  private fireCursor = 0;
  private repairShell!: THREE.Mesh;
  private repairPulseLife = 0;
  private wireSparkAccum = 0;

  private animatedParts: AnimatedPart[] = [];
  private ledMeshes: THREE.Mesh[] = [];
  private ductGroup = new THREE.Group();
  private ductMaterials: THREE.MeshStandardMaterial[] = [];
  private nightLight = new THREE.PointLight(0x38bdf8, 0, 22);
  private snapCallback?: (step: number, type: 'snap' | 'solder' | 'boot') => void;

  public readonly motorCoords: THREE.Vector3[] = [
    new THREE.Vector3(0.26, 0.0, 0.26),   // 0: M1 Rear-Right
    new THREE.Vector3(0.26, 0.0, -0.26),  // 1: M2 Front-Right
    new THREE.Vector3(-0.26, 0.0, 0.26),  // 2: M3 Rear-Left
    new THREE.Vector3(-0.26, 0.0, -0.26), // 3: M4 Front-Left
  ];
  public readonly motorSpinDirs = [1, -1, -1, 1];

  constructor(private textures: PixelTextureSet) {
    this.buildFrameStep0();
    this.buildMotorsAndLedsStep1();
    this.buildEscAndSolderingStep2();
    this.buildFcAndElrsStep3();
    this.buildFpvDigitalStep4();
    this.buildGpsAntennasTpuStep5();
    this.buildTopDeckAndActionCamStep6();
    this.buildBatteryAndCheckStep7();
    this.buildPropsAndNutsStep8();
    this.buildUsbDiagnosticStep9();
    this.buildEpicEngineeringRig();

    this.root.add(this.sparksGroup);
    const sparkGeo = new THREE.BoxGeometry(0.015, 0.015, 0.015);
    for (let i = 0; i < 68; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: i % 3 === 0 ? 0xffffff : i % 2 === 0 ? 0xffd54f : 0xff6b2b,
      });
      const cube = new THREE.Mesh(sparkGeo, mat);
      cube.visible = false;
      this.sparksGroup.add(cube);
      this.sparkCubes.push({ mesh: cube, vel: new THREE.Vector3(), life: 0 });
    }

    this.velocityArrow = this.createVoxelArrow(0x38d399);
    this.dragArrow = this.createVoxelArrow(0xff5a1f);
    this.buildAeroVectors();
    this.root.add(this.aeroVectorsGroup);
    this.buildDamageAndRepairFx();
    this.buildPropDuctsAndLight();
  }

  private buildPropDuctsAndLight(): void {
    // Optional Cinewhoop / TinyWhoop protective prop ducts!
    for (const mc of this.motorCoords) {
      const ductMat = new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        roughness: 0.45,
        metalness: 0.15,
        emissive: 0x0c4a6e,
        emissiveIntensity: 0.35,
      });
      this.ductMaterials.push(ductMat);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.195, 0.022, 6, 14), ductMat);
      ring.rotation.x = Math.PI * 0.5;
      ring.position.set(mc.x, 0.075, mc.z);
      this.ductGroup.add(ring);
    }
    this.ductGroup.visible = false;
    this.root.add(this.ductGroup);

    this.nightLight.position.set(0, 0.12, -0.2);
    this.root.add(this.nightLight);
  }

  public applyAircraftStyle(spec: AircraftSpec): void {
    this.root.scale.setScalar(spec.visualScale);
    this.ductGroup.visible = spec.hasDucts;
    for (const m of this.ductMaterials) {
      m.color.setHex(spec.accentHex);
      m.emissive.setHex(spec.accentHex);
    }
    this.setCameraTiltDeg(spec.defaultCamTiltDeg);
  }

  public setNightMode(isNight: boolean): void {
    this.nightLight.intensity = isNight ? 2.8 : 0;
  }

  public applyLiveryAccent(accentHex: number): void {
    for (const m of this.ductMaterials) {
      m.color.setHex(accentHex);
      m.emissive.setHex(accentHex);
    }
    this.nightLight.color.setHex(accentHex);
  }

  private buildDamageAndRepairFx(): void {
    // Pool of 8-Bit Voxel Flame & Smoke cubes for LiPo/ESC Fire!
    const flameGeo = new THREE.BoxGeometry(0.042, 0.042, 0.042);
    const smokeGeo = new THREE.BoxGeometry(0.072, 0.072, 0.072);
    const flameColors = [0xff5a1f, 0xffd54f, 0xffffff, 0xef4444];
    for (let i = 0; i < 42; i++) {
      const isSmoke = i >= 22;
      const mat = new THREE.MeshBasicMaterial({
        color: isSmoke ? (i % 2 === 0 ? 0x1e2430 : 0x334155) : flameColors[i % flameColors.length],
        transparent: true,
        opacity: isSmoke ? 0.72 : 0.92,
      });
      const m = new THREE.Mesh(isSmoke ? smokeGeo : flameGeo, mat);
      m.visible = false;
      this.damageFxGroup.add(m);
      this.fireParticles.push({ mesh: m, vel: new THREE.Vector3(), life: 0, isSmoke });
    }

    // Glowing Emerald-Cyan Nano-Repair Octagonal Pulse Sphere for Mid-Air [F] Repair!
    this.repairShell = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.46, 0),
      new THREE.MeshBasicMaterial({
        color: 0x38d399,
        wireframe: true,
        transparent: true,
        opacity: 0.0,
      })
    );
    this.repairShell.position.set(0, 0.08, 0);
    this.repairShell.visible = false;
    this.damageFxGroup.add(this.repairShell);

    // 8-Bit Carbon & Propeller Debris Shards thrown off on medium/severe impacts!
    const shardGeo = new THREE.BoxGeometry(0.036, 0.01, 0.018);
    const shardColors = [0x1f242e, 0xff6b2b, 0x38bdf8, 0xffd54f];
    for (let i = 0; i < 20; i++) {
      const m = new THREE.Mesh(
        shardGeo,
        new THREE.MeshBasicMaterial({ color: shardColors[i % shardColors.length] })
      );
      m.visible = false;
      this.damageFxGroup.add(m);
      this.debrisShards.push({
        mesh: m,
        vel: new THREE.Vector3(),
        rotVel: new THREE.Vector3(),
        life: 0,
      });
    }

    this.root.add(this.damageFxGroup);
  }

  public emitCrashDebris(zone: string, count = 12): void {
    const origin = new THREE.Vector3(0, 0.06, 0);
    if (zone === 'm1') origin.copy(this.motorCoords[0]);
    else if (zone === 'm2') origin.copy(this.motorCoords[1]);
    else if (zone === 'm3') origin.copy(this.motorCoords[2]);
    else if (zone === 'm4') origin.copy(this.motorCoords[3]);
    else if (zone === 'front_fpv') origin.set(0, 0.06, -0.16);
    else if (zone === 'top_lipo') origin.set(0, 0.16, 0);

    let spawned = 0;
    for (const d of this.debrisShards) {
      if (d.life <= 0) {
        d.mesh.visible = true;
        d.mesh.position.copy(origin);
        d.vel.set(
          (Math.random() - 0.5) * 3.8,
          0.9 + Math.random() * 2.2,
          (Math.random() - 0.5) * 3.8
        );
        d.rotVel.set(Math.random() * 16, Math.random() * 16, Math.random() * 16);
        d.life = 0.45 + Math.random() * 0.35;
        spawned++;
        if (spawned >= count) break;
      }
    }
  }

  public triggerMidAirRepairFx(): void {
    this.repairShell.visible = true;
    this.repairPulseLife = 1.0;
    // Clear active flames immediately & burst bright sparks!
    for (const p of this.fireParticles) {
      p.life = 0;
      p.mesh.visible = false;
    }
    this.emitSnapSparks(new THREE.Vector3(0, 0.09, 0), 26);
  }

  public updateDamageAndRepairFx(faults: ActiveFaultSummary, dt: number, timeSec: number): void {
    // 1. Physically tilt/wobble cracked arms & bent props in 3D!
    for (let i = 0; i < 4; i++) {
      const hub = this.propHubs[i];
      const bell = this.motorBells[i];
      if (!hub || !bell) continue;
      if (faults.armCracked[i]) {
        const signX = Math.sign(this.motorCoords[i].x);
        const signZ = Math.sign(this.motorCoords[i].z);
        const flex = 0.28 + Math.sin(timeSec * 36 + i) * 0.07;
        bell.rotation.z = -signX * flex;
        bell.rotation.x = signZ * flex;
        hub.rotation.z = -signX * flex;
        hub.rotation.x = signZ * flex;
      } else if (faults.motorFaults[i] === 'bent_prop') {
        bell.rotation.x = 0;
        bell.rotation.z = 0;
        hub.rotation.x = Math.sin(timeSec * 45 + i) * 0.14;
        hub.rotation.z = Math.cos(timeSec * 45 + i) * 0.14;
      } else {
        bell.rotation.x = 0;
        bell.rotation.z = 0;
        hub.rotation.x = 0;
        hub.rotation.z = 0;
      }
    }

    // 1.5 Physically slide 6S LiPo pack laterally when shifted CG fault is active, and tilt FPV camera when knocked crooked!
    if (this.lipoGroup) {
      const targetX = faults.shiftedLipoX * 0.036;
      const targetRoll = -faults.shiftedLipoX * 0.14;
      this.lipoGroup.position.x = THREE.MathUtils.lerp(this.lipoGroup.position.x, targetX, Math.min(1, dt * 14));
      this.lipoGroup.rotation.z = THREE.MathUtils.lerp(this.lipoGroup.rotation.z, targetRoll, Math.min(1, dt * 14));
    }
    const targetCamX = THREE.MathUtils.degToRad(this.baseCamTiltDeg + faults.camTiltOffsetDeg);
    const targetCamZ = THREE.MathUtils.degToRad(faults.camRollOffsetDeg);
    this.cameraPivot.rotation.x = THREE.MathUtils.lerp(this.cameraPivot.rotation.x, targetCamX, Math.min(1, dt * 14));
    this.cameraPivot.rotation.z = THREE.MathUtils.lerp(this.cameraPivot.rotation.z, targetCamZ, Math.min(1, dt * 14));

    // 2. Electric Arc Sparks on Severed Phase Wires!
    this.wireSparkAccum += dt;
    if (this.wireSparkAccum > 0.16) {
      this.wireSparkAccum = 0;
      for (let i = 0; i < 4; i++) {
        if (faults.motorFaults[i] === 'severed_wire') {
          this.emitSnapSparks(new THREE.Vector3(this.motorCoords[i].x * 0.55, 0.05, this.motorCoords[i].z * 0.55), 5);
        }
      }
    }

    // 3. 3D Voxel Flames & Thick Black Smoke Plume when 6S LiPo / ESC is ON FIRE!
    if (faults.onFire) {
      for (let k = 0; k < 2; k++) {
        const p = this.fireParticles[this.fireCursor];
        this.fireCursor = (this.fireCursor + 1) % this.fireParticles.length;
        p.mesh.visible = true;
        p.mesh.position.set(
          (Math.random() - 0.5) * 0.11,
          0.11 + Math.random() * 0.06,
          (Math.random() - 0.5) * 0.14
        );
        p.vel.set(
          (Math.random() - 0.5) * 0.7,
          p.isSmoke ? 1.4 + Math.random() * 1.1 : 0.9 + Math.random() * 0.8,
          (Math.random() - 0.5) * 0.7
        );
        p.life = p.isSmoke ? 0.55 : 0.28;
      }
    }

    for (const p of this.fireParticles) {
      if (p.life > 0) {
        p.life -= dt;
        p.mesh.position.addScaledVector(p.vel, dt);
        const s = p.isSmoke ? 1.0 + (0.55 - p.life) * 2.2 : Math.max(0.2, p.life * 3.8);
        p.mesh.scale.setScalar(s);
        if (p.life <= 0) p.mesh.visible = false;
      }
    }

    // 4. Emerald Nano-Repair Holographic Sphere Pulse ([F])!
    if (this.repairPulseLife > 0) {
      this.repairPulseLife = Math.max(0, this.repairPulseLife - dt * 2.2);
      const scale = 0.55 + (1 - this.repairPulseLife) * 1.6;
      this.repairShell.scale.setScalar(scale);
      this.repairShell.rotation.y += dt * 7.5;
      this.repairShell.rotation.x += dt * 4.0;
      (this.repairShell.material as THREE.MeshBasicMaterial).opacity = this.repairPulseLife * 0.9;
      if (this.repairPulseLife <= 0) this.repairShell.visible = false;
    }

    // Keep flight-mode impact/repair sparks & carbon debris animated!
    for (const s of this.sparkCubes) {
      if (s.life > 0) {
        s.life -= dt;
        s.vel.y -= 5.2 * dt;
        s.mesh.position.addScaledVector(s.vel, dt);
        if (s.life <= 0) s.mesh.visible = false;
      }
    }
    for (const d of this.debrisShards) {
      if (d.life > 0) {
        d.life -= dt;
        d.vel.y -= 6.5 * dt;
        d.mesh.position.addScaledVector(d.vel, dt);
        d.mesh.rotation.x += d.rotVel.x * dt;
        d.mesh.rotation.y += d.rotVel.y * dt;
        d.mesh.rotation.z += d.rotVel.z * dt;
        if (d.life <= 0) d.mesh.visible = false;
      }
    }
  }

  public setSnapSoundCallback(cb: (step: number, type: 'snap' | 'solder' | 'boot') => void): void {
    this.snapCallback = cb;
  }

  private buildEpicEngineeringRig(): void {
    // 1. Rotating Octagonal Blueprint Ring
    this.holoOuterRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.49, 0.008, 4, 8),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.78 })
    );
    this.holoOuterRing.rotation.x = Math.PI * 0.5;
    this.holoOuterRing.position.y = 0.004;
    this.holoGroup.add(this.holoOuterRing);

    // 2. 4 Corner Robotic Micro-Assembly Laser Turrets positioned outside the prop arcs!
    const turretMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.75, roughness: 0.35 });
    const turretAccent = new THREE.MeshBasicMaterial({ color: 0xff6b2b });
    const turretCoords = [
      [0.44, 0.44],
      [0.44, -0.44],
      [-0.44, 0.44],
      [-0.44, -0.44],
    ];
    for (const [tx, tz] of turretCoords) {
      const base = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.04, 0.055), turretMat);
      base.position.set(tx, 0.02, tz);
      addPixelOutline(base);
      const pylon = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.24, 0.022), turretMat);
      pylon.position.set(tx, 0.14, tz);
      const emitter = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.036, 0.036), turretAccent);
      emitter.position.set(tx, 0.26, tz);
      addPixelOutline(emitter);
      this.holoGroup.add(base, pylon, emitter);
      this.turretTips.push(new THREE.Vector3(tx, 0.26, tz));
    }

    // 3. Dynamic 3D Laser Beam connecting nearest robotic turret -> active weld/bolt target!
    const beamGeo = new THREE.CylinderGeometry(0.006, 0.006, 1.0, 6);
    beamGeo.translate(0, 0.5, 0);
    beamGeo.rotateX(Math.PI * 0.5);
    this.laserBeamMesh = new THREE.Mesh(
      beamGeo,
      new THREE.MeshBasicMaterial({ color: 0xffd54f, transparent: true, opacity: 0.92 })
    );
    this.laserBeamMesh.visible = false;
    this.holoGroup.add(this.laserBeamMesh);

    // 4. Vertical Motor Axis Alignment Lasers
    const alignMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.22,
      depthWrite: false,
    });
    for (const mc of this.motorCoords) {
      const beam = new THREE.Mesh(new THREE.BoxGeometry(0.007, 0.4, 0.007), alignMat);
      beam.position.set(mc.x, 0.2, mc.z);
      this.holoBeams.push(beam);
      this.holoGroup.add(beam);
    }

    // 5. Sweeping Holographic Calibration Scan Plane
    this.holoScanPlane = new THREE.Mesh(
      new THREE.BoxGeometry(0.8, 0.006, 0.8),
      new THREE.MeshBasicMaterial({
        color: 0x38d399,
        transparent: true,
        opacity: 0.36,
        depthWrite: false,
      })
    );
    this.holoScanPlane.visible = false;
    this.holoGroup.add(this.holoScanPlane);

    // 6. Expanding Golden Shockwave Ring
    this.pulseRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.18, 0.012, 4, 8),
      new THREE.MeshBasicMaterial({ color: 0xffd54f, transparent: true, opacity: 0.0 })
    );
    this.pulseRing.rotation.x = Math.PI * 0.5;
    this.pulseRing.visible = false;
    this.holoGroup.add(this.pulseRing);

    // 7. 3D Streaming Firmware Hex Data Packets (flying down USB-C cable into STM32 & ESC!)
    const pktGeo = new THREE.BoxGeometry(0.016, 0.016, 0.016);
    for (let i = 0; i < 14; i++) {
      const pkt = new THREE.Mesh(
        pktGeo,
        new THREE.MeshBasicMaterial({ color: i % 2 === 0 ? 0x38bdf8 : 0x38d399 })
      );
      this.dataPackets.push(pkt);
      this.dataPacketsGroup.add(pkt);
    }
    // Glowing STM32 MCU flash core halo
    this.mcuGlowMesh = new THREE.Mesh(
      new THREE.BoxGeometry(0.052, 0.018, 0.052),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.65 })
    );
    this.mcuGlowMesh.position.set(0, 0.075, 0);
    this.dataPacketsGroup.add(this.mcuGlowMesh);
    this.dataPacketsGroup.visible = false;
    this.holoGroup.add(this.dataPacketsGroup);

    // 8. 3D Holographic XYZ Gyroscope Calibration Gimbal Rings!
    this.gyroRingsGroup.position.set(0, 0.1, 0);
    this.gyroRingX = new THREE.Mesh(
      new THREE.TorusGeometry(0.36, 0.008, 4, 16),
      new THREE.MeshBasicMaterial({ color: 0xff5a1f, transparent: true, opacity: 0.8 })
    );
    this.gyroRingY = new THREE.Mesh(
      new THREE.TorusGeometry(0.39, 0.008, 4, 16),
      new THREE.MeshBasicMaterial({ color: 0x38d399, transparent: true, opacity: 0.8 })
    );
    this.gyroRingY.rotation.x = Math.PI * 0.5;
    this.gyroRingZ = new THREE.Mesh(
      new THREE.TorusGeometry(0.33, 0.008, 4, 16),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.8 })
    );
    this.gyroRingZ.rotation.y = Math.PI * 0.5;
    this.gyroRingsGroup.add(this.gyroRingX, this.gyroRingY, this.gyroRingZ);
    this.gyroRingsGroup.visible = false;
    this.holoGroup.add(this.gyroRingsGroup);

    this.root.add(this.holoGroup);
  }

  private fireTurretLaser(localTarget: THREE.Vector3, mode: 'solder' | 'torque'): void {
    // Pick the nearest robotic turret to the target component!
    let bestTip = this.turretTips[0];
    let bestDist = Infinity;
    for (const tip of this.turretTips) {
      const d = tip.distanceTo(localTarget);
      if (d < bestDist) {
        bestDist = d;
        bestTip = tip;
      }
    }
    this.laserBeamMesh.position.copy(bestTip);
    this.laserBeamMesh.lookAt(localTarget.clone().applyMatrix4(this.root.matrixWorld));
    // Wait: laserBeamMesh is a child of holoGroup (inside root), so lookAt in local space via quaternion!
    const dir = localTarget.clone().sub(bestTip);
    const len = dir.length();
    this.laserBeamMesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), dir.normalize());
    this.laserBeamMesh.scale.set(mode === 'solder' ? 1.5 : 1.0, mode === 'solder' ? 1.5 : 1.0, len);
    (this.laserBeamMesh.material as THREE.MeshBasicMaterial).color.setHex(
      mode === 'solder' ? 0xffd54f : 0x38bdf8
    );
    this.laserBeamMesh.visible = true;
    this.laserLife = mode === 'solder' ? 0.22 : 0.14;
  }

  private registerPart(
    obj: THREE.Object3D,
    step: number,
    delay: number,
    duration: number,
    fromOffset: THREE.Vector3,
    explodeDir: THREE.Vector3,
    spinOnInstall = 0,
    sparkOnLand?: THREE.Vector3,
    hideAfterStep?: number,
    arcHeight = 0,
    laserType?: 'solder' | 'torque'
  ): void {
    this.root.add(obj);
    this.animatedParts.push({
      obj,
      step,
      delay,
      duration,
      fromOffset,
      spinOnInstall,
      explodeDir,
      basePos: obj.position.clone(),
      baseRot: obj.rotation.clone(),
      sparkOnLand,
      laserType,
      hasSnapped: false,
      hideAfterStep,
      arcHeight,
    });
  }

  // ==================== STEP 0: CHASSIS, LANDING PADS, BUMPERS, 4 ARMS, GUSSETS, PRESS-NUTS, CLAMP & BOLTS ====================
  private buildFrameStep0(): void {
    const carbonMat = new THREE.MeshStandardMaterial({ map: this.textures.carbon, roughness: 0.46, metalness: 0.28 });
    const steelMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.22, metalness: 0.9 });
    const brassMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.28, metalness: 0.85 });
    const tpuDarkMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.75 });
    const foamMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.95 });

    const bottomPlate = new THREE.Group();
    const core = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.01, 0.34), carbonMat);
    addPixelOutline(core);
    const wing = new THREE.Mesh(new THREE.BoxGeometry(0.21, 0.01, 0.17), carbonMat);
    addPixelOutline(wing);
    bottomPlate.add(core, wing);
    bottomPlate.position.set(0, 0.005, 0);
    this.registerPart(bottomPlate, 0, 0.0, 0.18, new THREE.Vector3(0, 0.38, 0), new THREE.Vector3(0, -0.16, 0), 0, new THREE.Vector3(0, 0.01, 0), undefined, 0, 'torque');

    [
      [-0.055, -0.14],
      [0.055, -0.14],
      [-0.055, 0.14],
      [0.055, 0.14],
    ].forEach(([fx, fz], i) => {
      const pad = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.005, 0.024), foamMat);
      pad.position.set(fx, -0.002, fz);
      this.registerPart(pad, 0, 0.05 + i * 0.02, 0.14, new THREE.Vector3(fx * 2, 0, fz * 1.4), new THREE.Vector3(fx * 0.4, -0.2, fz * 0.3));
    });

    const frontLip = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.012, 0.022), tpuDarkMat);
    frontLip.position.set(0, 0.006, -0.181);
    addPixelOutline(frontLip);
    this.registerPart(frontLip, 0, 0.08, 0.16, new THREE.Vector3(0, 0, -0.26), new THREE.Vector3(0, -0.14, -0.12));

    const rearLip = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.012, 0.022), tpuDarkMat);
    rearLip.position.set(0, 0.006, 0.181);
    addPixelOutline(rearLip);
    this.registerPart(rearLip, 0, 0.1, 0.16, new THREE.Vector3(0, 0, 0.26), new THREE.Vector3(0, -0.14, 0.12));

    this.motorCoords.forEach((mc, idx) => {
      const armGroup = new THREE.Group();
      const angle = Math.atan2(mc.x, mc.z);
      const totalLen = Math.hypot(mc.x, mc.z);
      const startR = 0.056;
      const beamLen = totalLen - startR;

      const beam = new THREE.Mesh(new THREE.BoxGeometry(0.044, 0.016, beamLen), carbonMat);
      beam.position.set(0, 0.018, startR + beamLen * 0.5);
      addPixelOutline(beam);

      const pad = new THREE.Mesh(new THREE.BoxGeometry(0.084, 0.016, 0.084), carbonMat);
      pad.position.set(0, 0.018, totalLen);
      addPixelOutline(pad);

      armGroup.add(beam, pad);
      armGroup.rotation.y = angle;

      const radialDir = new THREE.Vector3(mc.x, 0, mc.z).normalize();
      this.registerPart(
        armGroup,
        0,
        0.15 + idx * 0.06,
        0.22,
        radialDir.clone().multiplyScalar(0.42),
        radialDir.clone().multiplyScalar(0.16).add(new THREE.Vector3(0, -0.06, 0)),
        0,
        new THREE.Vector3(mc.x * 0.28, 0.02, mc.z * 0.28),
        undefined,
        0.08,
        'torque'
      );

      const gusset = new THREE.Group();
      const gBlock = new THREE.Mesh(new THREE.BoxGeometry(0.058, 0.008, 0.056), carbonMat);
      gBlock.position.set(0, 0.028, 0.125);
      addPixelOutline(gBlock);
      gusset.add(gBlock);
      gusset.rotation.y = angle;
      this.registerPart(gusset, 0, 0.34 + idx * 0.03, 0.16, new THREE.Vector3(0, 0.24, 0), radialDir.clone().multiplyScalar(0.09).add(new THREE.Vector3(0, 0.02, 0)));
    });

    [
      [0.066, 0.066],
      [-0.066, 0.066],
      [0.066, -0.066],
      [-0.066, -0.066],
    ].forEach(([px, pz], idx) => {
      const pn = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.006, 6), brassMat);
      pn.position.set(px, 0.028, pz);
      this.registerPart(pn, 0, 0.38 + idx * 0.02, 0.14, new THREE.Vector3(0, 0.26, 0), new THREE.Vector3(px * 0.4, -0.02, pz * 0.4), Math.PI * 2);
    });

    const clampPlate = new THREE.Mesh(new THREE.BoxGeometry(0.132, 0.008, 0.132), carbonMat);
    clampPlate.position.set(0, 0.03, 0);
    addPixelOutline(clampPlate);
    this.registerPart(clampPlate, 0, 0.46, 0.18, new THREE.Vector3(0, 0.34, 0), new THREE.Vector3(0, -0.02, 0), 0, new THREE.Vector3(0, 0.032, 0), undefined, 0, 'torque');

    const clampOffsets = [
      [0.055, 0.078],
      [-0.055, 0.078],
      [0.055, -0.078],
      [-0.055, -0.078],
      [0.078, 0.055],
      [-0.078, 0.055],
      [0.078, -0.055],
      [-0.078, -0.055],
    ];
    clampOffsets.forEach(([bx, bz], i) => {
      const bolt = new THREE.Mesh(new THREE.CylinderGeometry(0.0065, 0.0065, 0.007, 6), steelMat);
      bolt.position.set(bx, 0.037, bz);
      this.registerPart(bolt, 0, 0.56 + i * 0.02, 0.15, new THREE.Vector3(0, 0.24, 0), new THREE.Vector3(bx * 0.5, 0.04, bz * 0.5), Math.PI * 4);
    });

    [
      [0.048, 0.048],
      [-0.048, 0.048],
      [0.048, -0.048],
      [-0.048, -0.048],
    ].forEach(([sx, sz], i) => {
      const screw = new THREE.Mesh(new THREE.CylinderGeometry(0.0052, 0.0052, 0.078, 6), steelMat);
      screw.position.set(sx, 0.049, sz);
      this.registerPart(screw, 0, 0.72 + i * 0.03, 0.18, new THREE.Vector3(0, 0.3, 0), new THREE.Vector3(0, 0.01, 0), Math.PI * 5);
    });
  }

  // ==================== STEP 1: 4x MOTORS 2207, SKIDS, RACEWIRES, SLEEVES, C-CLIPS, N52 MAGNETS, BEARINGS & BELLS ====================
  private buildMotorsAndLedsStep1(): void {
    const tpuMat = new THREE.MeshStandardMaterial({ color: 0xff5a1f, roughness: 0.7 });
    const baseMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.75, roughness: 0.35 });
    const boltMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.9, roughness: 0.2 });
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xffd54f, metalness: 0.9, roughness: 0.2 });
    const magnetMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.92, roughness: 0.18 });
    const statorMat = new THREE.MeshStandardMaterial({ map: this.textures.copperCoil, roughness: 0.35, metalness: 0.65 });
    const bellMat = new THREE.MeshStandardMaterial({ map: this.textures.motorBell, roughness: 0.32, metalness: 0.72 });

    this.motorCoords.forEach((mc, idx) => {
      const radialDir = new THREE.Vector3(mc.x, 0, mc.z).normalize();
      const angle = Math.atan2(mc.x, mc.z);
      const stagger = idx * 0.07;
      const isFront = mc.z < 0;

      const skid = new THREE.Group();
      skid.position.set(mc.x, 0.014, mc.z);
      skid.rotation.y = angle;
      const bumperFront = new THREE.Mesh(new THREE.BoxGeometry(0.094, 0.022, 0.016), tpuMat);
      bumperFront.position.set(0, 0, 0.048);
      addPixelOutline(bumperFront);
      const bumperFoot = new THREE.Mesh(new THREE.BoxGeometry(0.088, 0.008, 0.088), tpuMat);
      bumperFoot.position.set(0, -0.009, 0);
      skid.add(bumperFront, bumperFoot);
      this.registerPart(skid, 1, stagger, 0.16, radialDir.clone().multiplyScalar(0.28), radialDir.clone().multiplyScalar(0.18).add(new THREE.Vector3(0, -0.05, 0)), 0, undefined, undefined, 0.06);

      const ledStrip = new THREE.Group();
      const stripPcb = new THREE.Mesh(
        new THREE.BoxGeometry(0.01, 0.008, 0.12),
        new THREE.MeshBasicMaterial({ color: isFront ? 0xff6b2b : 0x38bdf8 })
      );
      stripPcb.position.set(0.026, 0.018, 0.21);
      const sleeve = new THREE.Mesh(new THREE.BoxGeometry(0.01, 0.008, 0.12), new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.8 }));
      sleeve.position.set(-0.026, 0.018, 0.21);
      ledStrip.add(stripPcb, sleeve);
      ledStrip.rotation.y = angle;
      this.registerPart(ledStrip, 1, 0.06 + stagger, 0.16, new THREE.Vector3(0, 0.18, 0), radialDir.clone().multiplyScalar(0.08).add(new THREE.Vector3(0, -0.02, 0)));

      const mBase = new THREE.Mesh(new THREE.CylinderGeometry(0.039, 0.041, 0.01, 8), baseMat);
      mBase.position.set(mc.x, 0.031, mc.z);
      addPixelOutline(mBase);
      this.registerPart(mBase, 1, 0.12 + stagger, 0.16, new THREE.Vector3(0, 0.3, 0), radialDir.clone().multiplyScalar(0.1).add(new THREE.Vector3(0, 0.05, 0)));

      const cClip = new THREE.Mesh(new THREE.TorusGeometry(0.009, 0.003, 5, 8), goldMat);
      cClip.rotation.x = Math.PI * 0.5;
      cClip.position.set(mc.x, 0.006, mc.z);
      this.registerPart(cClip, 1, 0.16 + stagger, 0.14, new THREE.Vector3(0, -0.05, 0), radialDir.clone().multiplyScalar(0.1).add(new THREE.Vector3(0, -0.14, 0)));

      const boltCluster = new THREE.Group();
      boltCluster.position.set(mc.x, 0.002, mc.z);
      for (const [ox, oz] of [
        [0.022, 0.022],
        [-0.022, 0.022],
        [0.022, -0.022],
        [-0.022, -0.022],
      ]) {
        const b = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.005, 0.008, 6), boltMat);
        b.position.set(ox, 0, oz);
        boltCluster.add(b);
      }
      this.registerPart(boltCluster, 1, 0.18 + stagger, 0.16, new THREE.Vector3(0, -0.055, 0), radialDir.clone().multiplyScalar(0.1).add(new THREE.Vector3(0, -0.1, 0)), Math.PI * 4);

      const stator = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.034, 0.022, 8), statorMat);
      stator.position.set(mc.x, 0.047, mc.z);
      this.registerPart(stator, 1, 0.25 + stagger, 0.18, new THREE.Vector3(0, 0.36, 0), radialDir.clone().multiplyScalar(0.12).add(new THREE.Vector3(0, 0.12, 0)));

      const magRing = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 0.016, 8, 1, true), magnetMat);
      magRing.position.set(mc.x, 0.048, mc.z);
      this.registerPart(magRing, 1, 0.34 + stagger, 0.16, new THREE.Vector3(0, 0.34, 0), radialDir.clone().multiplyScalar(0.13).add(new THREE.Vector3(0, 0.16, 0)), Math.PI * 2);

      const bearing = new THREE.Mesh(new THREE.TorusGeometry(0.012, 0.004, 6, 8), boltMat);
      bearing.rotation.x = Math.PI * 0.5;
      bearing.position.set(mc.x, 0.06, mc.z);
      this.registerPart(bearing, 1, 0.38 + stagger, 0.14, new THREE.Vector3(0, 0.32, 0), radialDir.clone().multiplyScalar(0.12).add(new THREE.Vector3(0, 0.19, 0)));

      const bellGroup = new THREE.Group();
      bellGroup.position.set(mc.x, 0.052, mc.z);
      const bell = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.026, 8), bellMat);
      addPixelOutline(bell);
      const spoke1 = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.007, 0.015), new THREE.MeshStandardMaterial({ color: 0xff6b2b, roughness: 0.35 }));
      spoke1.position.y = 0.015;
      const spoke2 = spoke1.clone();
      spoke2.rotation.y = Math.PI * 0.5;
      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.036, 6), boltMat);
      shaft.position.y = 0.028;

      bellGroup.add(bell, spoke1, spoke2, shaft);
      this.motorBells.push(bellGroup);

      this.registerPart(
        bellGroup,
        1,
        0.48 + stagger,
        0.24,
        new THREE.Vector3(0, 0.42, 0),
        radialDir.clone().multiplyScalar(0.14).add(new THREE.Vector3(0, 0.24, 0)),
        Math.PI * 6,
        new THREE.Vector3(mc.x, 0.06, mc.z),
        undefined,
        0,
        'torque'
      );
    });
  }

  // ==================== STEP 2: ESC 55A, LASER SOLDERING 12 PADS, BUSBARS, CAP & XT60 ====================
  private buildEscAndSolderingStep2(): void {
    const gummyMat = new THREE.MeshStandardMaterial({ color: 0xff5a1f, roughness: 0.8 });
    const pcbMat = new THREE.MeshStandardMaterial({ map: this.textures.escPcb, roughness: 0.45 });
    const copperMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.85, roughness: 0.25 });
    const solderMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, metalness: 0.95, roughness: 0.12 });
    const wireBlack = new THREE.MeshStandardMaterial({ color: 0x262c3a, roughness: 0.65 });
    const wireRed = new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.55 });
    const wireAccent = new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.6 });
    const xtYellow = new THREE.MeshStandardMaterial({ color: 0xffd54f, roughness: 0.35 });

    const gummies = new THREE.Group();
    for (const [gx, gz] of [
      [0.048, 0.048],
      [-0.048, 0.048],
      [0.048, -0.048],
      [-0.048, -0.048],
    ]) {
      const g = new THREE.Mesh(new THREE.BoxGeometry(0.017, 0.01, 0.017), gummyMat);
      g.position.set(gx, 0.039, gz);
      gummies.add(g);
    }
    this.registerPart(gummies, 2, 0.0, 0.14, new THREE.Vector3(0, 0.28, 0), new THREE.Vector3(0, 0.02, 0));

    const pcb = new THREE.Mesh(new THREE.BoxGeometry(0.118, 0.008, 0.118), pcbMat);
    pcb.position.set(0, 0.048, 0);
    addPixelOutline(pcb);
    this.registerPart(pcb, 2, 0.08, 0.18, new THREE.Vector3(0, 0.36, 0), new THREE.Vector3(0, 0.05, 0));

    const smdGroup = new THREE.Group();
    for (const [mx, mz] of [
      [-0.022, -0.022],
      [0.022, -0.022],
      [-0.022, 0.022],
      [0.022, 0.022],
    ]) {
      const mos = new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.005, 0.026), new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.8 }));
      mos.position.set(mx, 0.054, mz);
      smdGroup.add(mos);
    }
    const busL = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.004, 0.092), copperMat);
    busL.position.set(-0.044, 0.054, 0);
    const busR = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.004, 0.092), copperMat);
    busR.position.set(0.044, 0.054, 0);
    const shunt = new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.005, 0.014), solderMat);
    shunt.position.set(0, 0.054, 0.044);
    const tvs = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.006, 0.01), new THREE.MeshStandardMaterial({ color: 0x1e293b }));
    tvs.position.set(0, 0.054, 0.024);
    smdGroup.add(busL, busR, shunt, tvs);
    this.registerPart(smdGroup, 2, 0.2, 0.16, new THREE.Vector3(0, 0.26, 0), new THREE.Vector3(0, 0.07, 0));

    const capGroup = new THREE.Group();
    capGroup.position.set(0, 0.048, 0.086);
    const capBody = new THREE.Mesh(
      new THREE.CylinderGeometry(0.015, 0.015, 0.046, 8),
      new THREE.MeshStandardMaterial({ color: 0x1e3a5f, roughness: 0.3, metalness: 0.55 })
    );
    capBody.rotation.z = Math.PI * 0.5;
    addPixelOutline(capBody);
    const capStripe = new THREE.Mesh(new THREE.BoxGeometry(0.047, 0.006, 0.006), new THREE.MeshBasicMaterial({ color: 0xffd54f }));
    capStripe.position.set(0, 0.012, 0.006);
    capGroup.add(capBody, capStripe);
    this.registerPart(capGroup, 2, 0.3, 0.18, new THREE.Vector3(0, 0, 0.28), new THREE.Vector3(0, 0.04, 0.12), 0, new THREE.Vector3(0, 0.052, 0.064), undefined, 0, 'solder');

    this.motorCoords.forEach((mc, idx) => {
      const armWires = new THREE.Group();
      const angle = Math.atan2(mc.x, mc.z);
      const startR = 0.082;
      const endR = Math.hypot(mc.x, mc.z) - 0.044;
      const len = endR - startR;

      const mats = [wireBlack, wireAccent, wireBlack];
      [-0.011, 0, 0.011].forEach((off, wIdx) => {
        const w = new THREE.Mesh(new THREE.BoxGeometry(0.0055, 0.0055, len), mats[wIdx]);
        w.position.set(off, 0.029, startR + len * 0.5);
        armWires.add(w);
      });
      armWires.rotation.y = angle;
      this.registerPart(
        armWires,
        2,
        0.38 + idx * 0.06,
        0.16,
        new THREE.Vector3(0, 0.18, 0),
        new THREE.Vector3(mc.x * 0.2, 0.07, mc.z * 0.2),
        0,
        new THREE.Vector3(mc.x * 0.24, 0.053, mc.z * 0.24),
        undefined,
        0,
        'solder'
      );

      const solderCluster = new THREE.Group();
      const sx = mc.x > 0 ? 0.056 : -0.056;
      const szBase = mc.z > 0 ? 0.025 : -0.025;
      for (const dz of [-0.011, 0, 0.011]) {
        const bead = new THREE.Mesh(new THREE.BoxGeometry(0.009, 0.005, 0.007), solderMat);
        bead.position.set(sx, 0.054, szBase + dz);
        solderCluster.add(bead);
      }
      this.registerPart(solderCluster, 2, 0.46 + idx * 0.06, 0.12, new THREE.Vector3(0, 0.12, 0), new THREE.Vector3(sx * 0.5, 0.09, szBase));

      const zip = new THREE.Group();
      const band = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.026, 0.012), new THREE.MeshStandardMaterial({ color: 0xffd54f, roughness: 0.7 }));
      band.position.set(0, 0.02, 0.21);
      zip.add(band);
      zip.rotation.y = angle;
      this.registerPart(zip, 2, 0.6 + idx * 0.04, 0.14, new THREE.Vector3(0, 0.2, 0), new THREE.Vector3(mc.x * 0.2, 0.11, mc.z * 0.2));
    });

    const xtGroup = new THREE.Group();
    const redLead = new THREE.Mesh(new THREE.BoxGeometry(0.011, 0.011, 0.085), wireRed);
    redLead.position.set(0.018, 0.068, 0.112);
    redLead.rotation.x = 0.34;
    const blkLead = new THREE.Mesh(new THREE.BoxGeometry(0.011, 0.011, 0.085), wireBlack);
    blkLead.position.set(-0.018, 0.068, 0.112);
    blkLead.rotation.x = 0.34;
    const shrinkR = new THREE.Mesh(new THREE.BoxGeometry(0.015, 0.015, 0.022), wireRed);
    shrinkR.position.set(0.018, 0.078, 0.145);
    const shrinkB = new THREE.Mesh(new THREE.BoxGeometry(0.015, 0.015, 0.022), wireBlack);
    shrinkB.position.set(-0.018, 0.078, 0.145);
    const xtPlug = new THREE.Mesh(new THREE.BoxGeometry(0.048, 0.024, 0.032), xtYellow);
    xtPlug.position.set(0, 0.082, 0.162);
    addPixelOutline(xtPlug);
    xtGroup.add(redLead, blkLead, shrinkR, shrinkB, xtPlug);
    this.registerPart(xtGroup, 2, 0.72, 0.22, new THREE.Vector3(0, 0, 0.32), new THREE.Vector3(0, 0.08, 0.18), 0, new THREE.Vector3(0, 0.056, 0.065), undefined, 0, 'solder');
  }

  // ==================== STEP 3: F722 FC + BLACKBOX + BEC + HARNESS + ELRS DIVERSITY + BUZZER ====================
  private buildFcAndElrsStep3(): void {
    const gummyMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.75 });
    const fcMat = new THREE.MeshStandardMaterial({ map: this.textures.fcPcb, roughness: 0.42 });
    const steelMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.85, roughness: 0.2 });

    const fcGummies = new THREE.Group();
    for (const [gx, gz] of [
      [0.048, 0.048],
      [-0.048, 0.048],
      [0.048, -0.048],
      [-0.048, -0.048],
    ]) {
      const g = new THREE.Mesh(new THREE.BoxGeometry(0.015, 0.01, 0.015), gummyMat);
      g.position.set(gx, 0.057, gz);
      fcGummies.add(g);
    }
    this.registerPart(fcGummies, 3, 0.0, 0.15, new THREE.Vector3(0, 0.28, 0), new THREE.Vector3(0, 0.09, 0));

    const ribbon = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.022, 0.008), new THREE.MeshStandardMaterial({ color: 0xf8f5ec, roughness: 0.55 }));
    ribbon.position.set(0, 0.056, -0.063);
    addPixelOutline(ribbon);
    this.registerPart(ribbon, 3, 0.1, 0.16, new THREE.Vector3(0, 0, -0.24), new THREE.Vector3(0, 0.1, -0.08));

    const fcGroup = new THREE.Group();
    fcGroup.position.set(0, 0.066, 0);
    const board = new THREE.Mesh(new THREE.BoxGeometry(0.112, 0.008, 0.112), fcMat);
    addPixelOutline(board);

    const mcu = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.007, 0.036), new THREE.MeshStandardMaterial({ color: 0x2a3140 }));
    mcu.position.set(0, 0.007, 0);
    mcu.rotation.y = Math.PI * 0.25;

    const gyro = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.006, 0.018), new THREE.MeshStandardMaterial({ color: 0x475569 }));
    gyro.position.set(-0.028, 0.007, -0.024);

    const baro = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.007, 0.012), steelMat);
    baro.position.set(0.028, 0.007, -0.026);

    const blackbox = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.006, 0.014), new THREE.MeshStandardMaterial({ color: 0x1e293b }));
    blackbox.position.set(0, 0.007, 0.036);

    const bec5v = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.008, 0.014), new THREE.MeshStandardMaterial({ color: 0x64748b }));
    bec5v.position.set(-0.036, 0.008, -0.004);

    const bootBtn = new THREE.Mesh(new THREE.BoxGeometry(0.01, 0.006, 0.01), new THREE.MeshStandardMaterial({ color: 0xffd54f }));
    bootBtn.position.set(0.032, 0.007, 0.028);

    const usbc = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.01, 0.028), steelMat);
    usbc.position.set(0.052, 0.008, 0);
    addPixelOutline(usbc);

    const ledBlue = new THREE.Mesh(new THREE.BoxGeometry(0.01, 0.007, 0.01), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
    ledBlue.position.set(-0.036, 0.007, 0.024);
    const ledMint = new THREE.Mesh(new THREE.BoxGeometry(0.01, 0.007, 0.01), new THREE.MeshBasicMaterial({ color: 0x38d399 }));
    ledMint.position.set(-0.036, 0.007, 0.008);
    this.ledMeshes.push(ledBlue, ledMint);

    fcGroup.add(board, mcu, gyro, baro, blackbox, bec5v, bootBtn, usbc, ledBlue, ledMint);
    this.registerPart(fcGroup, 3, 0.2, 0.22, new THREE.Vector3(0, 0.36, 0), new THREE.Vector3(0, 0.14, 0), 0, new THREE.Vector3(0, 0.072, 0), undefined, 0, 'torque');

    [
      [0.048, 0.048],
      [-0.048, 0.048],
      [0.048, -0.048],
      [-0.048, -0.048],
    ].forEach(([nx, nz], idx) => {
      const nut = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.007, 6), steelMat);
      nut.position.set(nx, 0.074, nz);
      this.registerPart(nut, 3, 0.42 + idx * 0.03, 0.15, new THREE.Vector3(0, 0.24, 0), new THREE.Vector3(0, 0.18, 0), Math.PI * 5);
    });

    const elrsGroup = new THREE.Group();
    elrsGroup.position.set(0, 0.022, -0.102);
    const rxBoard = new THREE.Mesh(new THREE.BoxGeometry(0.038, 0.008, 0.03), new THREE.MeshStandardMaterial({ color: 0x16a34a }));
    addPixelOutline(rxBoard);
    const uflGold = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.006, 0.008), new THREE.MeshStandardMaterial({ color: 0xffd54f, metalness: 0.9 }));
    uflGold.position.set(0, 0.006, -0.01);
    const tStem = new THREE.Mesh(new THREE.BoxGeometry(0.006, 0.006, 0.084), new THREE.MeshStandardMaterial({ color: 0x1e293b }));
    tStem.position.set(0, 0, -0.052);
    const tBar = new THREE.Mesh(new THREE.BoxGeometry(0.124, 0.009, 0.009), new THREE.MeshStandardMaterial({ color: 0xff5a1f }));
    tBar.position.set(0, 0, -0.094);
    elrsGroup.add(rxBoard, uflGold, tStem, tBar);
    this.registerPart(elrsGroup, 3, 0.56, 0.2, new THREE.Vector3(0, 0, -0.28), new THREE.Vector3(0, 0.03, -0.14));

    const buzzer = new THREE.Group();
    buzzer.position.set(0.056, 0.024, 0.095);
    const bCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.016, 8), new THREE.MeshStandardMaterial({ color: 0x1e293b }));
    addPixelOutline(bCyl);
    const bLed = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.004, 0.008), new THREE.MeshBasicMaterial({ color: 0xef4444 }));
    bLed.position.y = 0.01;
    buzzer.add(bCyl, bLed);
    this.registerPart(buzzer, 3, 0.72, 0.18, new THREE.Vector3(0, 0.24, 0), new THREE.Vector3(0.08, 0.06, 0.08));
  }

  // ==================== STEP 4: CNC CAM CAGE, FPV CAM, MIPI CABLE, VTX AIR UNIT & MICROSD ====================
  private buildFpvDigitalStep4(): void {
    const cageMat = new THREE.MeshStandardMaterial({ color: 0xff6b2b, metalness: 0.62, roughness: 0.32 });
    const camBodyMat = new THREE.MeshStandardMaterial({ color: 0x2a3342, roughness: 0.45 });
    const steelMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.9, roughness: 0.2 });

    [-1, 1].forEach((side, idx) => {
      const plate = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.088, 0.058), cageMat);
      plate.position.set(side * 0.038, 0.054, -0.148);
      addPixelOutline(plate);
      this.registerPart(plate, 4, idx * 0.07, 0.2, new THREE.Vector3(side * 0.3, 0, 0), new THREE.Vector3(side * 0.14, 0.06, -0.1));

      const pivotScrew = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.008, 6), steelMat);
      pivotScrew.rotation.z = Math.PI * 0.5;
      pivotScrew.position.set(side * 0.044, 0.056, -0.152);
      this.registerPart(pivotScrew, 4, 0.34 + idx * 0.05, 0.14, new THREE.Vector3(side * 0.18, 0, 0), new THREE.Vector3(side * 0.18, 0.06, -0.1), Math.PI * 3);
    });

    this.cameraPivot.position.set(0, 0.056, -0.152);
    const camBox = new THREE.Mesh(new THREE.BoxGeometry(0.062, 0.058, 0.042), camBodyMat);
    addPixelOutline(camBox);
    const barrel = new THREE.Mesh(new THREE.BoxGeometry(0.044, 0.044, 0.026), camBodyMat);
    barrel.position.set(0, 0, -0.028);
    addPixelOutline(barrel);
    const focusRing = new THREE.Mesh(new THREE.BoxGeometry(0.048, 0.048, 0.008), new THREE.MeshStandardMaterial({ color: 0xffd54f, metalness: 0.7, roughness: 0.3 }));
    focusRing.position.set(0, 0, -0.036);
    const lensQuad = new THREE.Mesh(new THREE.PlaneGeometry(0.036, 0.036), new THREE.MeshBasicMaterial({ map: this.textures.camLens }));
    lensQuad.position.set(0, 0, -0.042);
    lensQuad.rotation.y = Math.PI;

    this.fpvCameraAnchor.position.set(0, 0.01, -0.058);
    this.cameraPivot.add(camBox, barrel, focusRing, lensQuad, this.fpvCameraAnchor);
    this.setCameraTiltDeg(25);
    this.registerPart(this.cameraPivot, 4, 0.18, 0.22, new THREE.Vector3(0, 0, -0.34), new THREE.Vector3(0, 0.06, -0.18), 0, new THREE.Vector3(0, 0.056, -0.15), undefined, 0, 'torque');

    const mipiCable = new THREE.Mesh(new THREE.BoxGeometry(0.007, 0.007, 0.22), new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.6 }));
    mipiCable.position.set(-0.042, 0.086, -0.01);
    this.registerPart(mipiCable, 4, 0.42, 0.18, new THREE.Vector3(0, 0.22, 0), new THREE.Vector3(-0.08, 0.12, 0));

    const vtxGroup = new THREE.Group();
    vtxGroup.position.set(0, 0.038, 0.132);
    const vtxBody = new THREE.Mesh(new THREE.BoxGeometry(0.084, 0.024, 0.054), new THREE.MeshStandardMaterial({ map: this.textures.vtxHeatSink, metalness: 0.6, roughness: 0.38 }));
    addPixelOutline(vtxBody);
    vtxGroup.add(vtxBody);
    for (let f = -3; f <= 3; f++) {
      const fin = new THREE.Mesh(new THREE.BoxGeometry(0.004, 0.006, 0.052), steelMat);
      fin.position.set(f * 0.011, 0.015, 0);
      vtxGroup.add(fin);
    }
    this.registerPart(vtxGroup, 4, 0.52, 0.22, new THREE.Vector3(0, 0, 0.3), new THREE.Vector3(0, 0.05, 0.14), 0, new THREE.Vector3(0, 0.045, 0.132), undefined, 0, 'torque');

    const sdCard = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.005, 0.02), new THREE.MeshStandardMaterial({ color: 0xff5a1f, roughness: 0.4 }));
    sdCard.position.set(0.045, 0.038, 0.134);
    this.registerPart(sdCard, 4, 0.74, 0.18, new THREE.Vector3(0.22, 0, 0), new THREE.Vector3(0.14, 0.05, 0.14));
  }

  // ==================== STEP 5: GPS M10, GOLD SMA BARRELS, DUAL V-RHCP, TAIL LED & TPU SKIRTS ====================
  private buildGpsAntennasTpuStep5(): void {
    const tpuOrange = new THREE.MeshStandardMaterial({ color: 0xff5a1f, roughness: 0.68 });
    const redMat = new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.35 });
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xffd54f, metalness: 0.9, roughness: 0.2 });

    const tpuMount = new THREE.Mesh(new THREE.BoxGeometry(0.082, 0.036, 0.034), tpuOrange);
    tpuMount.position.set(0, 0.068, 0.185);
    addPixelOutline(tpuMount);
    this.registerPart(tpuMount, 5, 0.0, 0.18, new THREE.Vector3(0, 0, 0.3), new THREE.Vector3(0, 0.1, 0.2));

    const tailLed = new THREE.Mesh(new THREE.BoxGeometry(0.068, 0.01, 0.008), new THREE.MeshBasicMaterial({ color: 0x38d399 }));
    tailLed.position.set(0, 0.068, 0.205);
    this.registerPart(tailLed, 5, 0.14, 0.16, new THREE.Vector3(0, 0, 0.24), new THREE.Vector3(0, 0.1, 0.25));

    const gpsGroup = new THREE.Group();
    gpsGroup.position.set(0, 0.102, 0.214);
    gpsGroup.rotation.x = 0.36;
    const gpsBox = new THREE.Mesh(new THREE.BoxGeometry(0.044, 0.016, 0.044), new THREE.MeshStandardMaterial({ color: 0x262c38 }));
    addPixelOutline(gpsBox);
    const gpsPatch = new THREE.Mesh(new THREE.BoxGeometry(0.034, 0.005, 0.034), new THREE.MeshStandardMaterial({ color: 0xe6d5b8 }));
    gpsPatch.position.y = 0.01;
    gpsGroup.add(gpsBox, gpsPatch);
    this.registerPart(gpsGroup, 5, 0.22, 0.2, new THREE.Vector3(0, 0.2, 0.24), new THREE.Vector3(0, 0.16, 0.26));

    [-1, 1].forEach((side, idx) => {
      const sma = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.018, 6), goldMat);
      sma.position.set(side * 0.032, 0.082, 0.195);
      sma.rotation.z = -side * 0.32;
      sma.rotation.x = -0.45;
      this.registerPart(sma, 5, 0.34 + idx * 0.06, 0.16, new THREE.Vector3(side * 0.1, 0.12, 0.2), new THREE.Vector3(side * 0.1, 0.15, 0.24), Math.PI * 4);

      const antGroup = new THREE.Group();
      antGroup.position.set(side * 0.032, 0.082, 0.195);
      antGroup.rotation.z = -side * 0.32;
      antGroup.rotation.x = -0.45;

      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.0055, 0.0055, 0.13, 6), new THREE.MeshStandardMaterial({ color: 0x1e293b }));
      stem.position.y = 0.065;
      const lolli = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.034, 0.032), redMat);
      lolli.position.y = 0.14;
      addPixelOutline(lolli);
      antGroup.add(stem, lolli);

      this.registerPart(
        antGroup,
        5,
        0.44 + idx * 0.09,
        0.22,
        new THREE.Vector3(side * 0.16, 0.16, 0.26),
        new THREE.Vector3(side * 0.14, 0.2, 0.28),
        Math.PI * 3,
        new THREE.Vector3(side * 0.032, 0.082, 0.195),
        undefined,
        0,
        'torque'
      );
    });

    [-1, 1].forEach((side, idx) => {
      const skirt = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.024, 0.12), tpuOrange);
      skirt.position.set(side * 0.084, 0.022, 0);
      addPixelOutline(skirt);
      this.registerPart(skirt, 5, 0.64 + idx * 0.08, 0.18, new THREE.Vector3(side * 0.26, 0, 0), new THREE.Vector3(side * 0.16, 0.02, 0));
    });
  }

  // ==================== STEP 6: STANDOFFS, TOP PLATE, 8 SCREWS & 4K ACTION CAM ====================
  private buildTopDeckAndActionCamStep6(): void {
    const standoffMat = new THREE.MeshStandardMaterial({ color: 0xff6b2b, metalness: 0.7, roughness: 0.28 });
    const carbonMat = new THREE.MeshStandardMaterial({ map: this.textures.carbon, roughness: 0.46, metalness: 0.28 });
    const steelMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.9, roughness: 0.2 });

    const standoffCoords = [
      [-0.058, -0.112],
      [0.058, -0.112],
      [-0.066, 0.0],
      [0.066, 0.0],
      [-0.058, 0.118],
      [0.058, 0.118],
    ];
    standoffCoords.forEach(([sx, sz], idx) => {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.0085, 0.0085, 0.088, 6), standoffMat);
      post.position.set(sx, 0.054, sz);
      addPixelOutline(post);
      this.registerPart(post, 6, idx * 0.03, 0.16, new THREE.Vector3(0, 0.34, 0), new THREE.Vector3(sx * 0.6, 0.14, sz * 0.3), Math.PI * 2);
    });

    const topPlate = new THREE.Mesh(new THREE.BoxGeometry(0.146, 0.01, 0.33), carbonMat);
    topPlate.position.set(0, 0.103, 0.0);
    addPixelOutline(topPlate);
    this.registerPart(topPlate, 6, 0.2, 0.2, new THREE.Vector3(0, 0.38, 0), new THREE.Vector3(0, 0.22, 0), 0, new THREE.Vector3(0, 0.105, 0), undefined, 0, 'torque');

    const topScrewCoords = [...standoffCoords, [-0.038, -0.148], [0.038, -0.148]];
    const topScrewsGroup = new THREE.Group();
    for (const [sx, sz] of topScrewCoords) {
      const sc = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.007, 0.004, 6), steelMat);
      sc.position.set(sx, 0.11, sz);
      topScrewsGroup.add(sc);
    }
    this.registerPart(topScrewsGroup, 6, 0.36, 0.15, new THREE.Vector3(0, 0.24, 0), new THREE.Vector3(0, 0.25, 0), Math.PI * 3);

    const camMount = new THREE.Mesh(new THREE.BoxGeometry(0.072, 0.018, 0.054), new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.65 }));
    camMount.position.set(0, 0.117, -0.116);
    addPixelOutline(camMount);
    this.registerPart(camMount, 6, 0.46, 0.16, new THREE.Vector3(0, 0.26, -0.06), new THREE.Vector3(0, 0.28, -0.12));

    const actionCam = new THREE.Group();
    actionCam.position.set(0, 0.148, -0.116);
    actionCam.rotation.x = THREE.MathUtils.degToRad(25);
    const acBody = new THREE.Mesh(new THREE.BoxGeometry(0.068, 0.048, 0.038), new THREE.MeshStandardMaterial({ color: 0x1e2430, roughness: 0.4 }));
    addPixelOutline(acBody);
    const acLensBox = new THREE.Mesh(new THREE.BoxGeometry(0.034, 0.034, 0.014), new THREE.MeshStandardMaterial({ color: 0xffd54f, metalness: 0.7 }));
    acLensBox.position.set(-0.014, 0.002, -0.022);
    const acGlass = new THREE.Mesh(new THREE.PlaneGeometry(0.026, 0.026), new THREE.MeshBasicMaterial({ map: this.textures.camLens }));
    acGlass.position.set(-0.014, 0.002, -0.03);
    acGlass.rotation.y = Math.PI;
    const recLed = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.008, 0.006), new THREE.MeshBasicMaterial({ color: 0xef4444 }));
    recLed.position.set(0.02, 0.014, -0.02);
    const rearScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.054, 0.034), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
    rearScreen.position.set(0, 0, 0.02);
    actionCam.add(acBody, acLensBox, acGlass, recLed, rearScreen);
    this.registerPart(actionCam, 6, 0.58, 0.22, new THREE.Vector3(0, 0.34, -0.1), new THREE.Vector3(0, 0.34, -0.16), 0, new THREE.Vector3(0, 0.13, -0.116), undefined, 0, 'torque');

    const thumbScrew = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.026, 6), new THREE.MeshStandardMaterial({ color: 0xff6b2b, metalness: 0.8 }));
    thumbScrew.rotation.z = Math.PI * 0.5;
    thumbScrew.position.set(0.044, 0.122, -0.116);
    this.registerPart(thumbScrew, 6, 0.76, 0.16, new THREE.Vector3(0.22, 0, 0), new THREE.Vector3(0.14, 0.28, -0.12), Math.PI * 4);
  }

  // ==================== STEP 7: UMMAGRIP, 6S LIPO, DIGITAL CELL CHECKER, XT60 & STRAPS ====================
  private buildBatteryAndCheckStep7(): void {
    const steelMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.9, roughness: 0.2 });

    const pad = new THREE.Mesh(new THREE.BoxGeometry(0.102, 0.006, 0.176), new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.9 }));
    pad.position.set(0, 0.111, 0.026);
    this.registerPart(pad, 7, 0.0, 0.16, new THREE.Vector3(0, 0.26, 0), new THREE.Vector3(0, 0.28, 0));

    const lipoGroup = new THREE.Group();
    lipoGroup.position.set(0, 0.151, 0.026);
    const lipoMats = [
      new THREE.MeshStandardMaterial({ map: this.textures.lipoSide, roughness: 0.42 }),
      new THREE.MeshStandardMaterial({ map: this.textures.lipoSide, roughness: 0.42 }),
      new THREE.MeshStandardMaterial({ map: this.textures.lipoTop, roughness: 0.38 }),
      new THREE.MeshStandardMaterial({ color: 0x1e2430, roughness: 0.7 }),
      new THREE.MeshStandardMaterial({ color: 0x262e3d, roughness: 0.45 }),
      new THREE.MeshStandardMaterial({ color: 0x262e3d, roughness: 0.45 }),
    ];
    const pack = new THREE.Mesh(new THREE.BoxGeometry(0.098, 0.074, 0.176), lipoMats);
    addPixelOutline(pack);
    lipoGroup.add(pack);
    this.lipoGroup = lipoGroup;
    this.registerPart(lipoGroup, 7, 0.14, 0.22, new THREE.Vector3(0, 0.42, 0), new THREE.Vector3(0, 0.34, 0.04));

    const balGroup = new THREE.Group();
    balGroup.position.set(-0.056, 0.142, 0.068);
    const balPlug = new THREE.Mesh(new THREE.BoxGeometry(0.015, 0.016, 0.034), new THREE.MeshStandardMaterial({ color: 0xf8fafc }));
    addPixelOutline(balPlug);
    const cellLed = new THREE.Mesh(new THREE.BoxGeometry(0.004, 0.01, 0.022), new THREE.MeshBasicMaterial({ color: 0x38d399 }));
    cellLed.position.set(-0.008, 0, 0);
    balGroup.add(balPlug, cellLed);
    this.registerPart(balGroup, 7, 0.38, 0.16, new THREE.Vector3(-0.22, 0.06, 0), new THREE.Vector3(-0.14, 0.34, 0.06));

    const batXt = new THREE.Mesh(new THREE.BoxGeometry(0.044, 0.022, 0.028), new THREE.MeshStandardMaterial({ color: 0xffd54f }));
    batXt.position.set(0, 0.106, 0.155);
    addPixelOutline(batXt);
    this.registerPart(batXt, 7, 0.52, 0.18, new THREE.Vector3(0, 0.14, 0.16), new THREE.Vector3(0, 0.28, 0.18), 0, new THREE.Vector3(0, 0.095, 0.16), undefined, 0, 'solder');

    [-0.018, 0.068].forEach((sz, idx) => {
      const strapGroup = new THREE.Group();
      const strap = new THREE.Mesh(new THREE.BoxGeometry(0.108, 0.08, 0.026), new THREE.MeshStandardMaterial({ color: 0x1e2430, roughness: 0.85 }));
      strap.position.set(0, 0.151, sz);
      const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.042, 0.008, 0.032), steelMat);
      buckle.position.set(0, 0.193, sz);
      strapGroup.add(strap, buckle);
      this.registerPart(strapGroup, 7, 0.66 + idx * 0.08, 0.18, new THREE.Vector3(0, 0.32, 0), new THREE.Vector3(0, 0.42, sz * 0.2));
    });
  }

  // ==================== STEP 8: 4x CNC WASHERS, 4x 5" TRI-BLADE PROPS & 4x GOLD M5 LOCKNUTS ====================
  private buildPropsAndNutsStep8(): void {
    const propColors = [0x38bdf8, 0xff6b2b, 0x38bdf8, 0xff6b2b];
    const steelMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.9, roughness: 0.2 });

    this.motorCoords.forEach((mc, idx) => {
      const stagger = idx * 0.08;

      const washer = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.003, 8), steelMat);
      washer.position.set(mc.x, 0.069, mc.z);
      this.registerPart(washer, 8, stagger, 0.14, new THREE.Vector3(0, 0.3, 0), new THREE.Vector3(mc.x * 0.4, 0.24, mc.z * 0.4));

      const propAssembly = new THREE.Group();
      propAssembly.position.set(mc.x, 0.076, mc.z);

      const spinHub = new THREE.Group();
      const color = propColors[idx];
      const bladeMat = new THREE.MeshStandardMaterial({ color, transparent: true, opacity: 0.92, roughness: 0.25, metalness: 0.1 });

      const centerRing = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.014, 8), bladeMat);
      addPixelOutline(centerRing);
      spinHub.add(centerRing);

      const dirSign = this.motorSpinDirs[idx];
      for (let b = 0; b < 3; b++) {
        const bladePivot = new THREE.Group();
        bladePivot.rotation.y = (b * Math.PI * 2) / 3;

        const seg1 = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.005, 0.06), bladeMat);
        seg1.position.set(0, 0.002, 0.046);
        seg1.rotation.z = dirSign * 0.34;

        const seg2 = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.004, 0.068), bladeMat);
        seg2.position.set(dirSign * 0.006, 0.0, 0.106);
        seg2.rotation.z = dirSign * 0.24;

        const seg3 = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.004, 0.048), bladeMat);
        seg3.position.set(dirSign * 0.011, -0.002, 0.158);
        seg3.rotation.z = dirSign * 0.16;

        bladePivot.add(seg1, seg2, seg3);
        spinHub.add(bladePivot);
      }

      const blurDisc = new THREE.Mesh(
        new THREE.CylinderGeometry(0.182, 0.182, 0.003, 16),
        new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.0, depthWrite: false })
      );
      blurDisc.position.y = 0.002;
      spinHub.add(blurDisc);

      this.propHubs.push(spinHub);
      this.propBlurDiscs.push(blurDisc);
      propAssembly.add(spinHub);

      this.registerPart(
        propAssembly,
        8,
        0.12 + stagger,
        0.24,
        new THREE.Vector3(0, 0.44, 0),
        new THREE.Vector3(mc.x * 0.45, 0.32, mc.z * 0.45),
        dirSign * Math.PI * 7
      );

      const nut = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.014, 0.012, 6), new THREE.MeshStandardMaterial({ color: 0xffd54f, metalness: 0.85, roughness: 0.2 }));
      nut.position.set(mc.x, 0.089, mc.z);
      addPixelOutline(nut);
      this.registerPart(
        nut,
        8,
        0.38 + stagger,
        0.18,
        new THREE.Vector3(0, 0.34, 0),
        new THREE.Vector3(mc.x * 0.45, 0.42, mc.z * 0.45),
        -dirSign * Math.PI * 8,
        new THREE.Vector3(mc.x, 0.09, mc.z),
        undefined,
        0,
        'torque'
      );
    });
  }

  // ==================== STEP 9 & 10: USB-C PROGRAMMING CABLE ====================
  private buildUsbDiagnosticStep9(): void {
    const usbGroup = new THREE.Group();
    usbGroup.position.set(0.095, 0.074, 0);

    const head = new THREE.Mesh(new THREE.BoxGeometry(0.052, 0.018, 0.032), new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.4 }));
    addPixelOutline(head);
    const cord = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.01, 0.01), new THREE.MeshStandardMaterial({ color: 0x1e293b }));
    cord.position.set(0.18, 0, 0);
    usbGroup.add(head, cord);

    this.registerPart(usbGroup, 9, 0.0, 0.22, new THREE.Vector3(0.38, 0, 0), new THREE.Vector3(0.28, 0, 0), 0, new THREE.Vector3(0.068, 0.074, 0), 10);
  }

  private createVoxelArrow(hexColor: number): THREE.Group {
    const g = new THREE.Group();
    const mat = new THREE.MeshBasicMaterial({ color: hexColor });
    const shaft = new THREE.Mesh(new THREE.BoxGeometry(0.016, 1.0, 0.016), mat);
    shaft.position.y = 0.5;
    const head = new THREE.Mesh(new THREE.ConeGeometry(0.044, 0.13, 4), mat);
    head.position.y = 1.05;
    g.add(shaft, head);
    return g;
  }

  private buildAeroVectors(): void {
    this.motorCoords.forEach((mc) => {
      const arrow = this.createVoxelArrow(0x38bdf8);
      arrow.position.set(mc.x, 0.09, mc.z);
      this.thrustArrows.push(arrow);
      this.aeroVectorsGroup.add(arrow);

      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(0.17, 0.013, 6, 8),
        new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.48 })
      );
      ring.rotation.x = Math.PI * 0.5;
      ring.position.set(mc.x, 0.0, mc.z);
      this.vrsRings.push(ring);
      this.aeroVectorsGroup.add(ring);
    });

    this.velocityArrow.position.set(0, 0.12, 0);
    this.dragArrow.position.set(0, 0.12, 0);
    this.aeroVectorsGroup.add(this.velocityArrow, this.dragArrow);
    this.aeroVectorsGroup.visible = false;
  }

  public setCameraTiltDeg(deg: number): void {
    this.baseCamTiltDeg = deg;
    this.cameraPivot.rotation.x = THREE.MathUtils.degToRad(deg);
    this.cameraPivot.rotation.z = 0;
  }

  public emitSnapSparks(localOrigin: THREE.Vector3, count = 14): void {
    let spawned = 0;
    for (const s of this.sparkCubes) {
      if (s.life <= 0) {
        s.mesh.visible = true;
        s.mesh.position.copy(localOrigin);
        s.vel.set(
          (Math.random() - 0.5) * 2.2,
          0.7 + Math.random() * 1.5,
          (Math.random() - 0.5) * 2.2
        );
        s.life = 0.22 + Math.random() * 0.28;
        spawned++;
        if (spawned >= count) break;
      }
    }
    this.pulseRing.position.set(localOrigin.x, Math.max(0.01, localOrigin.y), localOrigin.z);
    this.pulseRing.visible = true;
    this.pulseLife = 1.0;
  }

  public resetSnapsForStep(step: number): void {
    for (const part of this.animatedParts) {
      if (part.step >= step) {
        part.hasSnapped = false;
      }
    }
  }

  public updateAssemblyState(
    currentStep: number,
    stepProgress: number,
    explodeAmount: number,
    dt: number,
    isFlightMode = false
  ): void {
    const easeOutBackSnap = (x: number): number => {
      const c1 = 1.15;
      const c3 = c1 + 1;
      return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
    };

    this.holoGroup.visible = !isFlightMode;
    if (!isFlightMode) {
      const t = performance.now() * 0.001;
      this.holoOuterRing.rotation.z = t * 0.9;
      const ringMat = this.holoOuterRing.material as THREE.MeshBasicMaterial;
      ringMat.color.setHex(currentStep >= 9 ? 0x38d399 : 0x38bdf8);

      const beamScaleY = 0.25 + (currentStep / 10) * 0.75;
      this.holoBeams.forEach((b, idx) => {
        b.scale.y = beamScaleY;
        b.position.y = 0.2 * beamScaleY;
        const m = b.material as THREE.MeshBasicMaterial;
        m.opacity = 0.14 + 0.1 * Math.sin(t * 6 + idx);
      });

      // Decay active robotic turret laser beam
      if (this.laserLife > 0) {
        this.laserLife -= dt;
        if (this.laserLife <= 0) this.laserBeamMesh.visible = false;
      }

      // STEP 9 (STM32 DFU Flash) & STEP 10 (BLHeli_32): Stream 3D Hex Data Packets down USB-C into MCU & ESC!
      const isFlashing = currentStep === 9 || currentStep === 10;
      this.dataPacketsGroup.visible = isFlashing;
      if (isFlashing) {
        this.mcuGlowMesh.scale.setScalar(1.0 + 0.18 * Math.sin(t * 18));
        this.dataPackets.forEach((pkt, i) => {
          const cycle = (t * 2.4 + i / this.dataPackets.length) % 1;
          if (cycle < 0.65) {
            // Stream inward along USB-C cord (+X -> 0) into STM32 MCU!
            const u = cycle / 0.65;
            pkt.position.set(THREE.MathUtils.lerp(0.42, 0.01, u), 0.075 + Math.sin(u * Math.PI * 4) * 0.008, 0);
          } else {
            // Distribute programmed DSHOT600 packets out from ESC to all 4 motors!
            const u = (cycle - 0.65) / 0.35;
            const mc = this.motorCoords[i % 4];
            pkt.position.set(mc.x * u, THREE.MathUtils.lerp(0.06, 0.04, u), mc.z * u);
          }
        });
      }

      // STEP 10: Sweeping Green Laser Calibration Plane + 3D Holographic XYZ Gyro Gimbal Rings!
      const isCalibrating = currentStep === 10;
      this.holoScanPlane.visible = isCalibrating;
      this.gyroRingsGroup.visible = isCalibrating;
      if (isCalibrating) {
        this.holoScanPlane.position.y = 0.01 + ((t * 0.36) % 0.24);
        // Gyro rings spin rapidly and settle smoothly toward zero-calibrated alignment!
        const settle = Math.max(0.18, 1 - stepProgress);
        this.gyroRingX.rotation.x = Math.sin(t * 4.5) * settle * 1.4;
        this.gyroRingY.rotation.z = t * (0.8 + settle * 2.5);
        this.gyroRingZ.rotation.z = Math.cos(t * 4.0) * settle * 1.4;
      }

      if (this.pulseLife > 0) {
        this.pulseLife = Math.max(0, this.pulseLife - dt * 3.4);
        const s = 0.35 + (1 - this.pulseLife) * 2.1;
        this.pulseRing.scale.set(s, s, 1);
        (this.pulseRing.material as THREE.MeshBasicMaterial).opacity = this.pulseLife * 0.85;
        if (this.pulseLife <= 0) this.pulseRing.visible = false;
      }
    }

    for (let i = 0; i < this.animatedParts.length; i++) {
      const part = this.animatedParts[i];

      if (isFlightMode && part.hideAfterStep !== undefined) {
        part.obj.visible = false;
        continue;
      }

      if (part.step > currentStep) {
        part.obj.visible = false;
        continue;
      }

      let localT = 1.0;
      if (part.step === currentStep) {
        localT = THREE.MathUtils.clamp((stepProgress - part.delay) / part.duration, 0, 1);
      }

      if (localT <= 0.001) {
        part.obj.visible = false;
        continue;
      }

      if (part.step === currentStep && localT >= 0.94 && !part.hasSnapped) {
        part.hasSnapped = true;
        if (part.sparkOnLand) {
          this.emitSnapSparks(part.sparkOnLand, part.laserType === 'solder' ? 18 : 12);
          if (part.laserType) {
            this.fireTurretLaser(part.sparkOnLand, part.laserType);
          }
          const soundType =
            part.step === 7 ? 'boot' : part.laserType === 'solder' ? 'solder' : 'snap';
          this.snapCallback?.(part.step, soundType);
        }
      }

      part.obj.visible = true;
      const eased = easeOutBackSnap(localT);
      const inv = 1 - eased;

      part.obj.position
        .copy(part.basePos)
        .addScaledVector(part.fromOffset, inv)
        .addScaledVector(part.explodeDir, explodeAmount);

      if (part.arcHeight && localT < 1.0) {
        part.obj.position.y += Math.sin(localT * Math.PI) * part.arcHeight;
      }

      part.obj.rotation.copy(part.baseRot);
      if (part.spinOnInstall !== 0) {
        part.obj.rotation.y += part.spinOnInstall * (1 - localT);
      }
    }

    // Bouncing 8-bit sparks
    for (const s of this.sparkCubes) {
      if (s.life > 0) {
        s.life -= dt;
        s.vel.y -= 5.4 * dt;
        s.mesh.position.addScaledVector(s.vel, dt);
        if (s.mesh.position.y < -0.01) {
          s.mesh.position.y = -0.01;
          s.vel.y = Math.abs(s.vel.y) * 0.45;
          s.vel.x *= 0.7;
          s.vel.z *= 0.7;
        }
        if (s.life <= 0) s.mesh.visible = false;
      }
    }

    const blink = Math.floor(performance.now() / (currentStep >= 9 ? 75 : 140)) % 2 === 0;
    if (this.ledMeshes[0]) this.ledMeshes[0].visible = currentStep >= 3;
    if (this.ledMeshes[1]) this.ledMeshes[1].visible = currentStep >= 3 && blink;
  }

  public updateRotorsAndVectors(
    rpms: number[],
    motorThrustsN: number[],
    motorVrsFactor: number[],
    bodyVelLocal: THREE.Vector3,
    bodyDragLocal: THREE.Vector3,
    showVectors: boolean,
    dt: number,
    timeSec: number
  ): void {
    for (let i = 0; i < 4; i++) {
      const rpm = rpms[i];
      const radPerSec = (rpm * Math.PI * 2) / 60;
      const dAngle = radPerSec * dt * this.motorSpinDirs[i];

      if (this.motorBells[i]) {
        this.motorBells[i].rotation.y += dAngle;
      }
      if (this.propHubs[i]) {
        this.propHubs[i].rotation.y += Math.min(Math.abs(dAngle), 1.55) * this.motorSpinDirs[i];
      }
      if (this.propBlurDiscs[i]) {
        const mat = this.propBlurDiscs[i].material as THREE.MeshBasicMaterial;
        mat.opacity = THREE.MathUtils.clamp((rpm - 2200) / 17000, 0, 0.36);
      }
    }

    this.aeroVectorsGroup.visible = showVectors;
    if (!showVectors) return;

    for (let i = 0; i < 4; i++) {
      const thrustN = motorThrustsN[i];
      const vrs = motorVrsFactor[i];
      const arrow = this.thrustArrows[i];
      const len = THREE.MathUtils.clamp(thrustN / 11.5, 0.04, 1.55);
      arrow.visible = thrustN > 0.15;
      arrow.scale.set(1, len, 1);

      const colorHex = vrs > 0.35 ? 0xff3b5c : thrustN > 9.5 ? 0xffd54f : 0x38bdf8;
      arrow.children.forEach((c) => {
        ((c as THREE.Mesh).material as THREE.MeshBasicMaterial).color.setHex(colorHex);
      });

      const ring = this.vrsRings[i];
      ring.visible = thrustN > 0.25;
      const ringMat = ring.material as THREE.MeshBasicMaterial;
      ringMat.color.setHex(vrs > 0.3 ? 0xff3b5c : 0x38bdf8);
      ringMat.opacity = vrs > 0.3 ? 0.85 : 0.38;
      const downCycle = (timeSec * (3.0 + thrustN * 0.28) + i * 0.25) % 1;
      ring.position.y = 0.05 - downCycle * (0.24 + vrs * 0.2);
      const rScale = 1.0 + downCycle * (0.25 + vrs * 0.55);
      ring.scale.set(rScale, rScale, 1);
    }

    const speed = bodyVelLocal.length();
    if (speed > 0.8) {
      this.velocityArrow.visible = true;
      const dir = bodyVelLocal.clone().normalize();
      this.velocityArrow.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
      this.velocityArrow.scale.set(1, THREE.MathUtils.clamp(speed * 0.045, 0.15, 1.45), 1);
    } else {
      this.velocityArrow.visible = false;
    }

    const dragMag = bodyDragLocal.length();
    if (dragMag > 0.25) {
      this.dragArrow.visible = true;
      const dDir = bodyDragLocal.clone().normalize();
      this.dragArrow.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dDir);
      this.dragArrow.scale.set(1, THREE.MathUtils.clamp(dragMag * 0.1, 0.12, 1.35), 1);
    } else {
      this.dragArrow.visible = false;
    }
  }
}
