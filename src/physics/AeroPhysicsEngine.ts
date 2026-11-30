import * as THREE from 'three';
import { AIRCRAFT_CATALOG, AircraftId, AircraftSpec, VehicleKind } from '../drone/AircraftCatalog';
import { DynamicAabb, SpatialHashGrid, StaticAabb, WaterZone } from './SpatialHashGrid';
import { ThermalZone, WorldBounds } from '../world/WorldTypes';

export type FlightMode = 'angle' | 'horizon' | 'acro';
export type DamageMode = 'clean' | 'realistic';
export type GogglesRfMode = 'clean' | 'analog' | 'digital';

export interface PidGainsConfig {
  p: number;  // multiplier around 1.0 (0.5..1.8)
  i: number;  // multiplier around 1.0 (0.4..1.8)
  d: number;  // multiplier around 1.0 (0.4..1.8)
  ff: number; // multiplier around 1.0 (0.0..2.0)
}

export interface DroneSetupConfig {
  aircraftId: AircraftId;
  cells: 4 | 6;
  kv: number;
  propPitchInch: number;
  camTiltDeg: number;
  maxRateDegSec: number;
  centerSensDegSec: number;
  rateExpo: number;
  windSpeedMps: number;
  pid: PidGainsConfig;
  damageMode: DamageMode;
  gogglesRfMode: GogglesRfMode;
}

export interface ControlSticks {
  throttle: number; // 0..1
  yaw: number;      // -1..1 (-1 = Left, +1 = Right)
  pitch: number;    // -1..1 (-1 = Pull Back / Nose Up, +1 = Push Forward / Nose Down)
  roll: number;     // -1..1 (-1 = Roll Left, +1 = Roll Right)
}

export type MotorFaultType = 'ok' | 'bent_prop' | 'weak_motor' | 'severed_wire' | 'dead_motor';
export type ImpactSeverityTier = 'none' | 'light' | 'medium' | 'severe' | 'catastrophic';
export type ImpactZone = 'none' | 'm1' | 'm2' | 'm3' | 'm4' | 'top_lipo' | 'front_fpv' | 'belly_fc';

export interface ActiveFaultSummary {
  motorFaults: [MotorFaultType, MotorFaultType, MotorFaultType, MotorFaultType];
  armCracked: [boolean, boolean, boolean, boolean];
  gyroFault: boolean;
  rcLatencyFault: boolean;
  shiftedLipoX: number;
  camTiltOffsetDeg: number;
  camRollOffsetDeg: number;
  vtxGlitchLevel: number; // 0..1 combined impact + RF static
  onFire: boolean;
  powerCut: boolean;
  waterlogged: boolean;
  labels: string[];
  hasAnyDamage: boolean;
  lastHitZone: ImpactZone;
  lastHitFlash: number;
}

export interface AeroTelemetry {
  vehicleKind: VehicleKind;
  airspeedKmh: number;
  altitudeM: number;
  verticalSpeedMps: number;
  angleOfAttackDeg: number;
  slipAngleDeg: number;
  gForce: number;
  translationalLiftPct: number;
  groundEffectMult: number;
  flowRegime:
    | 'Laminar'
    | 'Sust. Traslacional'
    | 'Propwash'
    | 'Anillo Vórtices (VRS)'
    | 'Crucero Ala Fija'
    | 'Pérdida (Stall)'
    | 'Postquemador 6S'
    | 'VTOL Hover'
    | 'VTOL Transición'
    | 'VTOL Avión'
    | 'Aerofreno / Flaps'
    | 'Agua / Skim';
  vrsIntensity: number;
  stallIntensity: number;
  liftForceN: number;
  packVoltage: number;
  cellVoltage: number;
  voltageSag: number;
  currentAmps: number;
  totalThrustN: number;
  throttlePct: number;
  motorRpms: [number, number, number, number];
  motorThrustsN: [number, number, number, number];
  motorVrs: [number, number, number, number];
  // Fixed-wing & VTOL animated controls
  aileronDeflect: number;
  elevatorDeflect: number;
  rudderDeflect: number;
  afterburnerLevel: number;
  vtolTiltBlend: number;   // 0 = Vertical Hover, 1 = Forward Airplane
  airbrakeAmount: number;  // 0..1 deployed airbrake/flaps
  sonicBoomEvent: boolean; // true on frame crossing Mach/Transonic 232 km/h!
  // Setpoint vs Gyro (for real Blackbox & Oscilloscope!)
  setpointRadSec: THREE.Vector3;
  gyroRadSec: THREE.Vector3;
  bodyVelocityLocal: THREE.Vector3;
  bodyDragLocal: THREE.Vector3;
  bodyLiftLocal: THREE.Vector3;
  windWorld: THREE.Vector3;
  // RF & Link Quality Telemetry
  vtxSignalPct: number;
  rssiDbm: number;
  linkQualityPct: number;
  vtxBitrateMbps: number;
  rfOcclusions: number;
  rfGlitchLevel: number;
  // Water & Riding state
  waterSplashEvent: number; // >0 this frame when hitting/skimming water
  isSkimmingWater: boolean;
  inThermalStrength: number; // 0..1 when soaring inside an active thermal updraft!
  ridingPlatformLabel: string;
  // Impact & Faults
  lastImpactSpeedKmh: number;
  lastImpactLabel: string;
  lastImpactTier: ImpactSeverityTier;
  lastFaultTriggered: string;
  destabLevel: number;
  desyncMotorIdx: number;
  propIntegrityPct: number;
  turtleActive: boolean;
  faults: ActiveFaultSummary;
}

/**
 * 600 Hz Multi-Vehicle Rigid-Body Aerodynamics Engine:
 * 1) Quadcopters (65mm Whoop -> 7" LR): Full BEMT Rotor Aerodynamics + Betaflight 4.5 PID + AirMode
 * 2) High-Power Fixed-Wing FPV Jet (VXL-Talon 6S): Airfoil Cl(alpha) + Soft Stall + Induced Drag +
 *    Fly-By-Wire Gain-Scheduled Control + Thrust-Vectoring Assist (240+ km/h yet buttery controllable!)
 * 3) O(1) SpatialHashGrid Static Collisions + Dynamic Moving Platforms (Train/Boats/Cars/Turbines)
 * 4) Water Physics, Thermal Updrafts, Turbine Wake Turbulence, Toggleable Realistic Damage,
 *    Turtle Mode, and 5.8 GHz RF Line-of-Sight Occlusion Propagation!
 */
export class AeroPhysicsEngine {
  public position = new THREE.Vector3(0, 0.56, 0);
  public velocity = new THREE.Vector3(0, 0, 0);
  public quaternion = new THREE.Quaternion();
  public omegaBody = new THREE.Vector3(0, 0, 0);

  public armed = false;
  public flightMode: FlightMode = 'acro';
  public dynamicThrottle = true;
  public fpvAngleMix = false;
  public vtolTargetForward = false; // toggled via [X] on VTOL Osprey
  public airbrakeActive = false;    // toggled via [X] on Plane Jet 6S

  private vtolTiltBlend = 0;
  private airbrakeAmount = 0;
  private wasSupersonic = false;
  private activeThermalLiftMps = 0;
  private worldBounds: WorldBounds = { minX: -250, maxX: 250, minZ: -250, maxZ: 250, maxY: 260 };
  private thermalZones: ThermalZone[] = [];
  private useMegaparkMicroclimate = true;

  public config: DroneSetupConfig = {
    aircraftId: 'quad5_freestyle',
    cells: 6,
    kv: 1950,
    propPitchInch: 4.6,
    camTiltDeg: 30,
    maxRateDegSec: 680,
    centerSensDegSec: 190,
    rateExpo: 0.48,
    windSpeedMps: 2,
    pid: { p: 1.0, i: 1.0, d: 1.0, ff: 1.0 },
    damageMode: 'clean',
    gogglesRfMode: 'clean',
  };

  private pilotHomePos = new THREE.Vector3(0, 1.9, 0);
  private motorOmega = [0, 0, 0, 0];
  private planeThrustCurrentN = 0;
  private pidIntegral = new THREE.Vector3();
  private prevOmegaBody = new THREE.Vector3();
  private filteredDOmega = new THREE.Vector3();
  private prevStickRate = new THREE.Vector3();
  private prevThrottle = 0;
  private throttleDerivLpf = 0;
  private batterySoC = 1.0;
  private simTime = 0;
  private rfCheckAccum = 0;

  // Impact, Realistic Damage & Turtle Mode state
  private destabTimer = 0;
  private destabPeakDuration = 0.85;
  private vtxImpactGlitchTimer = 0;
  private crashBiasTorque = new THREE.Vector3();
  private lastImpactCooldown = 0;
  private lastHitZone: ImpactZone = 'none';
  private lastHitFlashTimer = 0;
  private turtleTimer = 0;
  private waterSplashCooldown = 0;

  private motorFaults: [MotorFaultType, MotorFaultType, MotorFaultType, MotorFaultType] = [
    'ok',
    'ok',
    'ok',
    'ok',
  ];
  private armCracked: [boolean, boolean, boolean, boolean] = [false, false, false, false];
  private gyroFault = false;
  private rcLatencyFault = false;
  private shiftedLipoX = 0;
  private camTiltOffsetDeg = 0;
  private camRollOffsetDeg = 0;
  private onFire = false;
  private powerCut = false;
  private waterlogged = false;

  // Pre-allocated scratch math objects (zero-GC at 600 Hz!)
  private readonly _rotMatrix = new THREE.Matrix4();
  private readonly _invQuat = new THREE.Quaternion();
  private readonly _eulerYXZ = new THREE.Euler(0, 0, 0, 'YXZ');
  private readonly _upWorld = new THREE.Vector3();
  private readonly _cmdVec = new THREE.Vector3();
  private readonly _gyroShock = new THREE.Vector3();
  private readonly _err = new THREE.Vector3();
  private readonly _rawDOmega = new THREE.Vector3();
  private readonly _dStick = new THREE.Vector3();
  private readonly _windWorld = new THREE.Vector3();
  private readonly _relAirVelWorld = new THREE.Vector3();
  private readonly _relAirVelBody = new THREE.Vector3();
  private readonly _netForceBody = new THREE.Vector3();
  private readonly _netTorqueBody = new THREE.Vector3();
  private readonly _hubRotVel = new THREE.Vector3();
  private readonly _vHub = new THREE.Vector3();
  private readonly _fRotor = new THREE.Vector3();
  private readonly _crossTmp = new THREE.Vector3();
  private readonly _hRotor = new THREE.Vector3();
  private readonly _dragBody = new THREE.Vector3();
  private readonly _liftBody = new THREE.Vector3();
  private readonly _iw = new THREE.Vector3();
  private readonly _omegaCrossIw = new THREE.Vector3();
  private readonly _alphaBody = new THREE.Vector3();
  private readonly _axisTmp = new THREE.Vector3();
  private readonly _dq = new THREE.Quaternion();
  private readonly _forceWorld = new THREE.Vector3();
  private readonly _accelWorld = new THREE.Vector3();
  private readonly _preVel = new THREE.Vector3();
  private readonly _normalWorld = new THREE.Vector3();
  private readonly _flatQuat = new THREE.Quaternion();
  private readonly _flatEuler = new THREE.Euler(0, 0, 0, 'YXZ');
  private readonly _forwardWorld = new THREE.Vector3();

  private readonly airDensity = 1.225;
  private readonly rotorInertia = 2.9e-5;

  private readonly hubPositionsM = [
    new THREE.Vector3(0.08, -0.015, 0.08),   // 0: M1 Rear-Right (+1 yaw)
    new THREE.Vector3(0.08, -0.015, -0.08),  // 1: M2 Front-Right (-1 yaw)
    new THREE.Vector3(-0.08, -0.015, 0.08),  // 2: M3 Rear-Left (-1 yaw)
    new THREE.Vector3(-0.08, -0.015, -0.08), // 3: M4 Front-Left (+1 yaw)
  ];
  private readonly yawSigns = [1, -1, -1, 1];

  // Wind turbine positions for wake turbulence simulation
  private readonly turbinePositions: [number, number, number][] = [
    [-160, 58, 160],
    [-210, 58, 158],
    [-182, 44, 74],
    [-216, 44, 20],
  ];

  public telemetry: AeroTelemetry = {
    vehicleKind: 'quad',
    airspeedKmh: 0,
    altitudeM: 0,
    verticalSpeedMps: 0,
    angleOfAttackDeg: 0,
    slipAngleDeg: 0,
    gForce: 1,
    translationalLiftPct: 0,
    groundEffectMult: 1,
    flowRegime: 'Laminar',
    vrsIntensity: 0,
    stallIntensity: 0,
    liftForceN: 0,
    packVoltage: 25.2,
    cellVoltage: 4.2,
    voltageSag: 0,
    currentAmps: 0,
    totalThrustN: 0,
    throttlePct: 0,
    motorRpms: [0, 0, 0, 0],
    motorThrustsN: [0, 0, 0, 0],
    motorVrs: [0, 0, 0, 0],
    aileronDeflect: 0,
    elevatorDeflect: 0,
    rudderDeflect: 0,
    afterburnerLevel: 0,
    vtolTiltBlend: 0,
    airbrakeAmount: 0,
    sonicBoomEvent: false,
    setpointRadSec: new THREE.Vector3(),
    gyroRadSec: new THREE.Vector3(),
    bodyVelocityLocal: new THREE.Vector3(),
    bodyDragLocal: new THREE.Vector3(),
    bodyLiftLocal: new THREE.Vector3(),
    windWorld: new THREE.Vector3(),
    vtxSignalPct: 100,
    rssiDbm: -42,
    linkQualityPct: 100,
    vtxBitrateMbps: 50,
    rfOcclusions: 0,
    rfGlitchLevel: 0,
    waterSplashEvent: 0,
    isSkimmingWater: false,
    inThermalStrength: 0,
    ridingPlatformLabel: '',
    lastImpactSpeedKmh: 0,
    lastImpactLabel: '',
    lastImpactTier: 'none',
    lastFaultTriggered: '',
    destabLevel: 0,
    desyncMotorIdx: -1,
    propIntegrityPct: 100,
    turtleActive: false,
    faults: {
      motorFaults: ['ok', 'ok', 'ok', 'ok'],
      armCracked: [false, false, false, false],
      gyroFault: false,
      rcLatencyFault: false,
      shiftedLipoX: 0,
      camTiltOffsetDeg: 0,
      camRollOffsetDeg: 0,
      vtxGlitchLevel: 0,
      onFire: false,
      powerCut: false,
      waterlogged: false,
      labels: [],
      hasAnyDamage: false,
      lastHitZone: 'none',
      lastHitFlash: 0,
    },
  };

  public getAircraftSpec(): AircraftSpec {
    return AIRCRAFT_CATALOG[this.config.aircraftId];
  }

  public configureWorldEnvironment(
    bounds: WorldBounds,
    thermals: ThermalZone[],
    useMegaparkMicroclimate: boolean,
    homePos?: THREE.Vector3
  ): void {
    this.worldBounds = { ...bounds };
    this.thermalZones = thermals;
    this.useMegaparkMicroclimate = useMegaparkMicroclimate;
    if (homePos) {
      this.pilotHomePos.copy(homePos);
    }
  }

  public applyBoostImpulse(forwardDir: THREE.Vector3, boostMps: number): void {
    const dir = forwardDir.clone().normalize();
    const curAlong = this.velocity.dot(dir);
    const targetSpeed = Math.max(curAlong + boostMps * 0.65, boostMps * 1.45);
    const delta = Math.max(6.0, targetSpeed - curAlong);
    this.velocity.addScaledVector(dir, Math.min(delta, boostMps * 1.1));
    this.velocity.y = Math.max(this.velocity.y, dir.y * boostMps * 0.4 + 2.2);
    this.batterySoC = Math.min(1.0, this.batterySoC + 0.14);
  }

  public setAircraft(id: AircraftId): AircraftSpec {
    const spec = AIRCRAFT_CATALOG[id];
    this.config.aircraftId = id;
    this.config.cells = spec.defaultCells;
    this.config.kv = spec.defaultKv;
    this.config.propPitchInch = spec.defaultPitchInch;
    this.config.camTiltDeg = spec.defaultCamTiltDeg;
    this.config.maxRateDegSec = spec.defaultMaxRateDegSec;
    this.config.centerSensDegSec = spec.kind === 'fixed_wing' ? 140 : 190;
    this.config.rateExpo = spec.kind === 'fixed_wing' ? 0.36 : 0.48;
    this.telemetry.vehicleKind = spec.kind;
    return spec;
  }

  public reset(pos = new THREE.Vector3(0, 0.56, 0), headingYawRad = 0, launchAirborne = false): void {
    this.position.copy(pos);
    this.quaternion.setFromEuler(new THREE.Euler(0, headingYawRad, 0, 'YXZ'));
    this.omegaBody.set(0, 0, 0);
    this.motorOmega = [0, 0, 0, 0];
    this.planeThrustCurrentN = 0;
    this.pidIntegral.set(0, 0, 0);
    this.prevOmegaBody.set(0, 0, 0);
    this.filteredDOmega.set(0, 0, 0);
    this.prevStickRate.set(0, 0, 0);
    this.prevThrottle = 0;
    this.throttleDerivLpf = 0;
    this.batterySoC = 1.0;
    this.turtleTimer = 0;
    this.vtolTargetForward = false;
    this.vtolTiltBlend = 0;
    this.airbrakeActive = false;
    this.airbrakeAmount = 0;
    this.wasSupersonic = false;
    this.clearAllDamage();

    // If spawning an airplane airborne (e.g. Tower / Dam / Helipad), give it instant clean cruise speed!
    const spec = this.getAircraftSpec();
    if (spec.kind === 'fixed_wing' && (launchAirborne || pos.y > 4.0)) {
      const fwd = new THREE.Vector3(0, 0, -1).applyQuaternion(this.quaternion);
      this.velocity.copy(fwd).multiplyScalar(spec.cruiseSpeedMps ?? 28);
      this.planeThrustCurrentN = (spec.maxThrustN ?? 26) * 0.42;
    } else {
      this.velocity.set(0, 0, 0);
    }
  }

  public repairInAir(): boolean {
    const hadAny =
      this.destabTimer > 0.02 ||
      this.vtxImpactGlitchTimer > 0.02 ||
      this.telemetry.faults.hasAnyDamage ||
      this.waterlogged;
    this.clearAllDamage();
    this.omegaBody.multiplyScalar(0.35);
    this.pidIntegral.set(0, 0, 0);
    this.batterySoC = 1.0;
    // Lift gently out of water if waterlogged
    if (this.position.y < 1.1) {
      this.position.y = Math.max(this.position.y, 1.4);
      this.velocity.y = Math.max(this.velocity.y, 2.2);
    }
    return hadAny;
  }

  public triggerTurtleFlip(): boolean {
    const upY = this._upWorld.set(0, 1, 0).applyQuaternion(this.quaternion).y;
    if (upY > 0.35) return false; // Already upright
    this.turtleTimer = 0.42;
    this.omegaBody.z += (this.omegaBody.z >= 0 ? 1 : -1) * 14.5;
    this.velocity.y = Math.max(this.velocity.y, 2.8);
    this.position.y += 0.14;
    return true;
  }

  private clearAllDamage(): void {
    this.destabTimer = 0;
    this.vtxImpactGlitchTimer = 0;
    this.crashBiasTorque.set(0, 0, 0);
    this.lastHitZone = 'none';
    this.lastHitFlashTimer = 0;
    this.motorFaults = ['ok', 'ok', 'ok', 'ok'];
    this.armCracked = [false, false, false, false];
    this.gyroFault = false;
    this.rcLatencyFault = false;
    this.shiftedLipoX = 0;
    this.camTiltOffsetDeg = 0;
    this.camRollOffsetDeg = 0;
    this.onFire = false;
    this.powerCut = false;
    this.waterlogged = false;
  }

  private triggerImpact(
    preImpactVelWorld: THREE.Vector3,
    label: string,
    impactNormalWorld: THREE.Vector3
  ): void {
    const vNormal = Math.max(0, -preImpactVelWorld.dot(impactNormalWorld));
    const vTotal = preImpactVelWorld.length();
    const vTangential = Math.sqrt(Math.max(0, vTotal * vTotal - vNormal * vNormal));
    const effectiveImpactMps = vNormal + vTangential * 0.14;
    const impactKmh = effectiveImpactMps * 3.6;

    if (impactKmh < 16 || this.lastImpactCooldown > 0) return;
    this.lastImpactCooldown = 0.4;

    let tier: ImpactSeverityTier = 'light';
    if (impactKmh >= 125) tier = 'catastrophic';
    else if (impactKmh >= 85) tier = 'severe';
    else if (impactKmh >= 46) tier = 'medium';

    const severity = THREE.MathUtils.clamp((impactKmh - 16) / 100, 0.12, 1.0);

    const hitDirIntoDroneBody = impactNormalWorld
      .clone()
      .negate()
      .applyQuaternion(this.quaternion.clone().invert())
      .normalize();

    let struckMotor = 0;
    let bestDot = -Infinity;
    for (let i = 0; i < 4; i++) {
      const d = this.hubPositionsM[i].clone().normalize().dot(hitDirIntoDroneBody);
      if (d > bestDot) {
        bestDot = d;
        struckMotor = i;
      }
    }

    let zone: ImpactZone = (['m1', 'm2', 'm3', 'm4'] as ImpactZone[])[struckMotor];
    if (hitDirIntoDroneBody.y > 0.62) zone = 'top_lipo';
    else if (hitDirIntoDroneBody.y < -0.68) zone = 'belly_fc';
    else if (hitDirIntoDroneBody.z < -0.68) zone = 'front_fpv';

    this.lastHitZone = zone;
    this.lastHitFlashTimer = 0.55;

    const spec = this.getAircraftSpec();
    const spinScale = spec.kind === 'fixed_wing' ? 0.45 : 1.0;
    const spinMag = (2.8 + severity * 7.2) * spinScale;
    const signX = hitDirIntoDroneBody.z >= 0 ? 1 : -1;
    const signZ = hitDirIntoDroneBody.x >= 0 ? -1 : 1;
    this.omegaBody.x += signX * spinMag * (0.35 + Math.random() * 0.35);
    this.omegaBody.z += signZ * spinMag * (0.35 + Math.random() * 0.35);
    this.omegaBody.y += (Math.random() < 0.5 ? -1 : 1) * spinMag * (0.2 + Math.random() * 0.25);

    const addedDuration =
      tier === 'light' ? 0.32 : tier === 'medium' ? 0.6 : tier === 'severe' ? 0.9 : 1.15;
    this.destabTimer = Math.min(1.15, Math.max(this.destabTimer, addedDuration));
    this.destabPeakDuration = Math.max(0.35, this.destabTimer);

    this.crashBiasTorque.set(
      (Math.random() - 0.5) * 0.11 * severity,
      (Math.random() - 0.5) * 0.06 * severity,
      (Math.random() - 0.5) * 0.11 * severity
    );

    if (impactKmh >= 30) {
      this.vtxImpactGlitchTimer = Math.max(this.vtxImpactGlitchTimer, 0.35 + severity * 0.55);
    }

    let faultLabel =
      tier === 'light'
        ? 'Roce ligero'
        : tier === 'medium'
          ? 'Sacudida + Glitch VTX'
          : 'Rebote fuerte + Estática VTX';

    // Realistic Hardcore Component Damage Mode (toggleable!)
    if (this.config.damageMode === 'realistic' && tier !== 'light') {
      if (zone === 'top_lipo') {
        this.shiftedLipoX = THREE.MathUtils.clamp(
          this.shiftedLipoX + (Math.random() < 0.5 ? -0.8 : 0.8),
          -1.2,
          1.2
        );
        faultLabel = 'LiPo desplazada (CG descentrado)';
        if (tier === 'catastrophic') {
          this.onFire = true;
          faultLabel = '¡FUEGO LIPO 6S! Pulsa [F]';
        }
      } else if (zone === 'front_fpv') {
        this.camTiltOffsetDeg = THREE.MathUtils.clamp(
          this.camTiltOffsetDeg + (Math.random() - 0.5) * 20,
          -18,
          18
        );
        this.camRollOffsetDeg = THREE.MathUtils.clamp(
          this.camRollOffsetDeg + (Math.random() - 0.5) * 26,
          -20,
          20
        );
        faultLabel = 'Cámara FPV torcida';
      } else if (zone === 'belly_fc') {
        this.gyroFault = true;
        faultLabel = 'Ruido en Giroscopio IMU';
      } else if (spec.kind === 'quad') {
        if (tier === 'medium') {
          if (this.motorFaults[struckMotor] === 'ok') {
            this.motorFaults[struckMotor] = 'bent_prop';
            faultLabel = `Hélice M${struckMotor + 1} doblada`;
          } else {
            this.motorFaults[struckMotor] = 'weak_motor';
            faultLabel = `Motor M${struckMotor + 1} debilitado`;
          }
        } else if (tier === 'severe') {
          this.armCracked[struckMotor] = true;
          this.motorFaults[struckMotor] = Math.random() < 0.5 ? 'severed_wire' : 'weak_motor';
          faultLabel =
            this.motorFaults[struckMotor] === 'severed_wire'
              ? `Brazo M${struckMotor + 1} + Fase cortada!`
              : `Brazo M${struckMotor + 1} fisurado`;
        } else {
          this.armCracked[struckMotor] = true;
          this.motorFaults[struckMotor] = 'dead_motor';
          if (Math.random() < 0.45) this.onFire = true;
          faultLabel = this.onFire
            ? `¡M${struckMotor + 1} MUERTO + FUEGO ESC!`
            : `¡Motor M${struckMotor + 1} deshabilitado!`;
        }
      } else {
        // Fixed-wing realistic damage: bent wing/trim offset or fire on catastrophic
        this.shiftedLipoX = THREE.MathUtils.clamp(
          this.shiftedLipoX + (Math.random() - 0.5) * 1.1,
          -1,
          1
        );
        if (tier === 'catastrophic') {
          this.onFire = true;
          faultLabel = '¡SOBRECALENTAMIENTO TURBINA! [F]';
        } else {
          faultLabel = 'Ala desalineada (Trim afectado)';
        }
      }
    }

    if (impactKmh > this.telemetry.lastImpactSpeedKmh) {
      this.telemetry.lastImpactSpeedKmh = impactKmh;
      this.telemetry.lastImpactLabel = label;
      this.telemetry.lastImpactTier = tier;
      this.telemetry.lastFaultTriggered = faultLabel;
    }
  }

  public getMassKg(): number {
    const spec = this.getAircraftSpec();
    if (spec.kind === 'fixed_wing') {
      return this.config.cells === 6 ? spec.massKg : spec.massKg * 0.92;
    }
    const cellFactor = this.config.cells === 6 ? 1.0 : 0.925;
    return spec.massKg * cellFactor;
  }

  public step(
    dtFrame: number,
    sticks: ControlSticks,
    spatialGrid: SpatialHashGrid,
    dynamicColliders: DynamicAabb[],
    waterZones: WaterZone[]
  ): void {
    const clampedDt = Math.min(dtFrame, 0.05);
    const subSteps = 10;
    const h = clampedDt / subSteps;

    this.telemetry.lastImpactSpeedKmh = 0;
    this.telemetry.lastImpactLabel = '';
    this.telemetry.lastImpactTier = 'none';
    this.telemetry.lastFaultTriggered = '';
    this.telemetry.waterSplashEvent = 0;
    this.telemetry.sonicBoomEvent = false;
    this.telemetry.ridingPlatformLabel = '';

    for (let s = 0; s < subSteps; s++) {
      this.simTime += h;
      this.stepSingle(h, sticks, spatialGrid, dynamicColliders, waterZones);
    }

    // Update 5.8 GHz RF Link & ELRS LQ at ~15 Hz (zero hot-loop overhead!)
    this.rfCheckAccum += clampedDt;
    if (this.rfCheckAccum >= 0.065) {
      this.rfCheckAccum = 0;
      this.updateRfPropagation(spatialGrid);
    }
  }

  private updateRfPropagation(spatialGrid: SpatialHashGrid): void {
    const dist = this.position.distanceTo(this.pilotHomePos);
    const occlusions = spatialGrid.countRfOcclusions(this.pilotHomePos, this.position);

    // Realistic free-space path loss + concrete/steel building attenuation
    const distLossDb = 20 * Math.log10(Math.max(1, dist));
    const wallLossDb = occlusions * 11.5;
    const rssiDbm = THREE.MathUtils.clamp(-34 - distLossDb * 0.72 - wallLossDb, -108, -32);

    const sigFromRssi = THREE.MathUtils.clamp((rssiDbm + 104) / 68, 0, 1);
    const signalPct = Math.round(sigFromRssi * 100);
    const lqPct = Math.round(THREE.MathUtils.clamp(100 - Math.max(0, (dist - 160) * 0.14) - occlusions * 4.5, 42, 100));
    const bitrateMbps = THREE.MathUtils.clamp(50 * Math.pow(sigFromRssi, 0.85), 4.2, 50.0);

    let rfGlitch = 0;
    if (this.config.gogglesRfMode !== 'clean') {
      rfGlitch = THREE.MathUtils.clamp((0.68 - sigFromRssi) / 0.62, 0, 0.92);
      if (occlusions >= 2) rfGlitch = Math.max(rfGlitch, 0.22 * occlusions);
      rfGlitch = Math.min(0.95, rfGlitch);
    }

    this.telemetry.vtxSignalPct = signalPct;
    this.telemetry.rssiDbm = Math.round(rssiDbm);
    this.telemetry.linkQualityPct = lqPct;
    this.telemetry.vtxBitrateMbps = Math.round(bitrateMbps * 10) / 10;
    this.telemetry.rfOcclusions = occlusions;
    this.telemetry.rfGlitchLevel = rfGlitch;
  }

  public evaluateActualRateDeg(stick: number, maxRateDeg?: number, centerSensDeg?: number, expo?: number): number {
    const maxR = maxRateDeg ?? this.config.maxRateDegSec;
    const cenR = Math.min(maxR, centerSensDeg ?? this.config.centerSensDegSec);
    const ex = expo ?? this.config.rateExpo;
    const abs = Math.abs(stick);
    const movement = abs * (Math.pow(abs, 3) * ex + abs * (1 - ex));
    return cenR * stick + (maxR - cenR) * Math.sign(stick) * movement;
  }

  private actualRatesRad(stick: number, maxRateDeg: number, centerSensDeg: number, expo: number): number {
    return THREE.MathUtils.degToRad(this.evaluateActualRateDeg(stick, maxRateDeg, centerSensDeg, expo));
  }

  private computeWindAndMicroclimate(t: number, out: THREE.Vector3): THREE.Vector3 {
    const base = this.config.windSpeedMps;
    if (base <= 0.01) {
      out.set(0, 0, 0);
    } else {
      const dirAngle = 0.65 + 0.14 * Math.sin(t * 0.17);
      const gustMag =
        base *
        (1.0 +
          0.16 * Math.sin(t * 0.83) +
          0.1 * Math.cos(t * 1.97) +
          0.05 * Math.sin(t * 4.3));
      const vertGust = base * 0.05 * Math.sin(t * 1.41 + 1.2);
      out.set(Math.sin(dirAngle) * gustMag, vertGust, Math.cos(dirAngle) * gustMag);
    }

    this.activeThermalLiftMps = 0;

    if (this.useMegaparkMicroclimate) {
      // Thermal updraft above 68m Industrial Smokestack (-124, -64)
      const dStack = Math.hypot(this.position.x + 124, this.position.z + 64);
      if (dStack < 14 && this.position.y > 40 && this.position.y < 135) {
        const strength = (1 - dStack / 14) * 5.2;
        out.y += strength;
        this.activeThermalLiftMps = Math.max(this.activeThermalLiftMps, strength);
      }

      // Dam waterfall updraft/downdraft mist turbulence (z ~ -194, x in -65..35)
      if (Math.abs(this.position.z + 194) < 14 && this.position.x > -68 && this.position.x < 35 && this.position.y < 42) {
        out.y += Math.sin(t * 7.5 + this.position.x * 0.3) * 2.4;
        out.z += 2.2;
      }

      // Wind turbine rotor wake turbulence
      for (let i = 0; i < this.turbinePositions.length; i++) {
        const [tx, ty, tz] = this.turbinePositions[i];
        const dx = this.position.x - tx;
        const dy = this.position.y - ty;
        const dz = this.position.z - tz;
        const dSq = dx * dx + dy * dy + dz * dz;
        if (dSq < 24 * 24) {
          const wake = (1 - Math.sqrt(dSq) / 24) * (2.5 + base * 0.45);
          out.x += Math.sin(t * 19 + i) * wake;
          out.y += Math.cos(t * 15 + i) * wake;
        }
      }
    }

    // Active World Thermal Updraft Columns (soaring & gliding zones!)
    for (let i = 0; i < this.thermalZones.length; i++) {
      const tz = this.thermalZones[i];
      if (this.position.y < tz.minY || this.position.y > tz.maxY) continue;
      const dist = Math.hypot(this.position.x - tz.x, this.position.z - tz.z);
      if (dist < tz.radius) {
        const radialFalloff = 1 - Math.pow(dist / tz.radius, 1.6);
        const topFade = this.position.y > tz.maxY - 14 ? Math.max(0, (tz.maxY - this.position.y) / 14) : 1;
        const liftMps = tz.updraftMps * radialFalloff * topFade;
        out.y += liftMps;
        // Subtle inward swirling vortex centering feel
        if (dist > 1.5) {
          const swirl = radialFalloff * 1.4;
          out.x += (-(this.position.z - tz.z) / dist) * swirl;
          out.z += ((this.position.x - tz.x) / dist) * swirl;
        }
        if (liftMps > this.activeThermalLiftMps) {
          this.activeThermalLiftMps = liftMps;
        }
      }
    }

    return out;
  }

  private stepSingle(
    dt: number,
    sticks: ControlSticks,
    spatialGrid: SpatialHashGrid,
    dynamicColliders: DynamicAabb[],
    waterZones: WaterZone[]
  ): void {
    const spec = this.getAircraftSpec();
    const mass = this.getMassKg();
    const [Ixx, Iyy, Izz] = spec.inertia;

    // Decay timers
    if (this.lastImpactCooldown > 0) this.lastImpactCooldown = Math.max(0, this.lastImpactCooldown - dt);
    if (this.lastHitFlashTimer > 0) this.lastHitFlashTimer = Math.max(0, this.lastHitFlashTimer - dt);
    if (this.destabTimer > 0) this.destabTimer = Math.max(0, this.destabTimer - dt);
    if (this.vtxImpactGlitchTimer > 0) this.vtxImpactGlitchTimer = Math.max(0, this.vtxImpactGlitchTimer - dt);
    if (this.turtleTimer > 0) this.turtleTimer = Math.max(0, this.turtleTimer - dt);
    if (this.waterSplashCooldown > 0) this.waterSplashCooldown = Math.max(0, this.waterSplashCooldown - dt);

    const destabLevel =
      this.destabTimer > 0 ? THREE.MathUtils.clamp(this.destabTimer / this.destabPeakDuration, 0, 1) : 0;

    const rotMatrix = this._rotMatrix.makeRotationFromQuaternion(this.quaternion);
    const invQuat = this._invQuat.copy(this.quaternion).invert();
    const eulerYXZ = this._eulerYXZ.setFromQuaternion(this.quaternion, 'YXZ');
    const upWorldY = this._upWorld.set(0, 1, 0).applyQuaternion(this.quaternion).y;

    const windWorld = this.computeWindAndMicroclimate(this.simTime, this._windWorld);
    const relAirVelWorld = this._relAirVelWorld.copy(this.velocity).sub(windWorld);
    const relAirVelBody = this._relAirVelBody.copy(relAirVelWorld).applyQuaternion(invQuat);

    const netForceBody = this._netForceBody.set(0, 0, 0);
    const netTorqueBody = this._netTorqueBody.set(0, 0, 0);
    this._liftBody.set(0, 0, 0);

    // Battery electrical model
    const cellOpenV = 3.6 + 0.6 * this.batterySoC;
    const openPackV = cellOpenV * this.config.cells;
    const internalResOhm = this.config.cells === 6 ? 0.024 : 0.02;

    let totalThrustN = 0;
    let totalCurrentA = 0.8;
    let sumTranslationalBoost = 0;
    let maxVrs = 0;
    let stallIntensity = 0;
    let liftForceN = 0;
    let groundEffectMult = 1.0;

    if (spec.kind === 'fixed_wing') {
      // =========================================================================
      // HIGH-POWER CONTROLLABLE FIXED-WING FPV JET / SPORT AIRPLANE AERODYNAMICS
      // =========================================================================
      const forwardSpeed = Math.max(0, -relAirVelBody.z); // -Z is nose forward!
      const totalAirspeed = relAirVelBody.length();
      const dynamicPressure = 0.5 * this.airDensity * totalAirspeed * totalAirspeed;
      const wingArea = spec.wingAreaM2 ?? 0.34;
      const wingSpan = spec.wingSpanM ?? 1.28;
      const aspectRatio = (wingSpan * wingSpan) / wingArea;

      // Ground effect boosts lift & reduces induced drag near runway
      const aglPlane = Math.max(0.15, this.position.y - 0.35);
      const geFactor = THREE.MathUtils.clamp(1.0 + 0.24 * Math.exp(-aglPlane / (wingSpan * 0.65)), 1.0, 1.24);
      groundEffectMult = geFactor;

      // 1. High-Power 6S EDF / Pusher Thruster (27.5 N peak -> TWR ~2.4:1 -> 250+ km/h!)
      const powerAvailable = this.armed && !this.powerCut && !this.waterlogged;
      const kvScale = this.config.kv / spec.defaultKv;
      const cellScale = this.config.cells === 6 ? 1.0 : 0.72;
      const maxThrustN = (spec.maxThrustN ?? 27.5) * kvScale * cellScale;

      // Angle-mode stall guard keeps minimum cruise throttle in flight so beginners never stall accidentally!
      let cmdThrottle = powerAvailable ? sticks.throttle : 0;
      if (powerAvailable && this.flightMode === 'angle' && this.position.y > 2.0 && forwardSpeed < 16) {
        cmdThrottle = Math.max(cmdThrottle, 0.38);
      }
      // Smooth responsive throttle curve (fine cruise control 0..70%, explosive afterburner punch 75..100%)
      const thrustCurve = cmdThrottle < 0.7 ? cmdThrottle * 0.82 : 0.574 + ((cmdThrottle - 0.7) / 0.3) * 0.426;
      const targetThrust = powerAvailable ? maxThrustN * thrustCurve : 0;
      const tauThr = targetThrust > this.planeThrustCurrentN ? 0.14 : 0.22;
      this.planeThrustCurrentN = THREE.MathUtils.lerp(
        this.planeThrustCurrentN,
        targetThrust,
        Math.min(1, dt / tauThr)
      );
      totalThrustN = this.planeThrustCurrentN;

      // Thrust vector along -Z (nose forward)
      netForceBody.z -= totalThrustN;

      // Motor RPMs & electrical draw (twin-EDF / pusher readout)
      const edfNorm = maxThrustN > 0 ? this.planeThrustCurrentN / maxThrustN : 0;
      const edfRpm = powerAvailable ? 4200 + edfNorm * 38500 : 0;
      this.telemetry.motorRpms[0] = edfRpm;
      this.telemetry.motorRpms[1] = edfRpm * 0.99;
      this.telemetry.motorRpms[2] = 0;
      this.telemetry.motorRpms[3] = 0;
      this.telemetry.motorThrustsN[0] = totalThrustN * 0.5;
      this.telemetry.motorThrustsN[1] = totalThrustN * 0.5;
      this.telemetry.motorThrustsN[2] = 0;
      this.telemetry.motorThrustsN[3] = 0;
      this.telemetry.afterburnerLevel = powerAvailable ? THREE.MathUtils.smoothstep(cmdThrottle, 0.62, 0.96) : 0;
      totalCurrentA = powerAvailable ? 4.5 + Math.pow(edfNorm, 1.9) * 108 : 0.8;

      // Smoothly deploy / retract Airbrake & Landing Flaps ([X])!
      this.airbrakeAmount = THREE.MathUtils.lerp(
        this.airbrakeAmount,
        this.airbrakeActive ? 1.0 : 0.0,
        Math.min(1, dt * 6.0)
      );
      this.telemetry.airbrakeAmount = this.airbrakeAmount;
      this.telemetry.vtolTiltBlend = 1.0;

      // 2. Authentic Airfoil Lift Cl(alpha) + Flaps Boost + Soft Progressive Stall + Sideforce
      const alphaRad =
        forwardSpeed > 1.5
          ? Math.atan2(-relAirVelBody.y, Math.max(1.2, forwardSpeed))
          : 0;
      const betaRad =
        forwardSpeed > 1.5
          ? Math.atan2(relAirVelBody.x, Math.max(1.2, forwardSpeed))
          : 0;

      const alphaCrit = THREE.MathUtils.degToRad(19.5 + this.airbrakeAmount * 3.0);
      const absAlpha = Math.abs(alphaRad);
      const flapClBoost = this.airbrakeAmount * 0.42;
      let cl = 0;
      if (absAlpha <= alphaCrit) {
        cl = 0.24 + flapClBoost + 4.7 * alphaRad;
      } else {
        const stallBlend = THREE.MathUtils.smoothstep(absAlpha, alphaCrit, THREE.MathUtils.degToRad(34));
        stallIntensity = stallBlend * THREE.MathUtils.clamp(totalAirspeed / 12, 0.2, 1.0);
        const linearCl = 0.24 + flapClBoost + 4.7 * Math.sign(alphaRad) * alphaCrit;
        const postStallCl = Math.sin(2 * alphaRad) * 0.95;
        cl = THREE.MathUtils.lerp(linearCl, postStallCl, stallBlend);
      }

      // Compute Lift perpendicular to airflow in body Y/Z plane
      const liftMag = dynamicPressure * wingArea * cl * geFactor;
      liftForceN = liftMag;
      const cosA = Math.cos(alphaRad);
      const sinA = Math.sin(alphaRad);
      const liftY = liftMag * cosA;
      const liftZ = -liftMag * sinA;
      netForceBody.y += liftY;
      netForceBody.z += liftZ;
      this._liftBody.set(0, liftY, liftZ);

      // Induced Drag + Parasitic Drag + Deployed Airbrake Drag!
      const cd0 = 0.029 + this.airbrakeAmount * 0.16;
      const oswaldE = 0.82;
      const cdInduced = (cl * cl) / (Math.PI * aspectRatio * oswaldE * geFactor);
      const cdStall = stallIntensity * 0.42;
      const cdTotal = cd0 + cdInduced + cdStall;
      const dragMag = dynamicPressure * wingArea * cdTotal;

      if (totalAirspeed > 0.2) {
        this._dragBody
          .copy(relAirVelBody)
          .multiplyScalar(-dragMag / totalAirspeed);
      } else {
        this._dragBody.set(0, 0, 0);
      }
      // Vertical fuselage & lateral fuselage keel force (natural directional stability + crisp knife-edge!)
      const cyBeta = -1.65 * betaRad;
      const sideForceX = dynamicPressure * wingArea * cyBeta;
      this._dragBody.x += sideForceX;
      // Extra vertical flat-plate drag when falling vertically
      this._dragBody.y -= 0.5 * this.airDensity * (wingArea * 0.85) * relAirVelBody.y * Math.abs(relAirVelBody.y);
      netForceBody.add(this._dragBody);

      // 3. Fly-By-Wire (FBW) Control Law + Dynamic Pressure Gain Scheduling
      // Convention:
      // - Pitch stick +1 (Up/Forward) = Nose Down (same as FPV quad!) -> -omegaX
      // - Pitch stick -1 (Pull Back)  = Nose Up (climb!)              -> +omegaX
      // - Roll stick  +1 (Right)      = Roll Right                    -> -omegaZ
      // - Yaw stick   +1 (Right)      = Yaw Right (rudder)            -> -omegaY
      const maxRateDeg = Math.min(this.config.maxRateDegSec, 440);
      const cenSens = Math.min(this.config.centerSensDegSec, 150);
      const expo = this.config.rateExpo;

      // Speed-adaptive rate scaling: crisp & easy to aim at 240 km/h without twitchiness!
      const speedScale = THREE.MathUtils.clamp(1.18 - (totalAirspeed / 75) * 0.34, 0.72, 1.15);

      const acroPitchCmd = -this.actualRatesRad(sticks.pitch, maxRateDeg * 0.78, cenSens * 0.85, expo) * speedScale;
      const acroRollCmd = -this.actualRatesRad(sticks.roll, maxRateDeg * 1.12, cenSens * 1.1, expo) * speedScale;
      const acroYawCmd = -this.actualRatesRad(sticks.yaw, maxRateDeg * 0.58, cenSens * 0.7, expo) * speedScale;

      // Angle / Horizon FBW Envelope
      const maxBankRad = THREE.MathUtils.degToRad(58);
      const maxPitchRad = THREE.MathUtils.degToRad(36);
      const targetPitchAngle = -sticks.pitch * maxPitchRad;
      const targetRollAngle = -sticks.roll * maxBankRad;
      const anglePitchCmd = THREE.MathUtils.clamp((targetPitchAngle - eulerYXZ.x) * 4.8, -3.8, 3.8);
      const angleRollCmd = THREE.MathUtils.clamp((targetRollAngle - eulerYXZ.z) * 5.6, -5.2, 5.2);

      let cmdOmegaX = acroPitchCmd;
      let cmdOmegaZ = acroRollCmd;
      let cmdOmegaY = acroYawCmd;

      // Auto-coordinated turn rudder when banking (feels SO good and natural on a plane!)
      const bankSin = -Math.sin(eulerYXZ.z);
      const coordTurnYaw =
        forwardSpeed > 8 && upWorldY > 0.15
          ? -bankSin * (1.25 / Math.max(1.0, forwardSpeed * 0.055)) * THREE.MathUtils.clamp(upWorldY, 0, 1)
          : 0;

      if (this.flightMode === 'angle') {
        cmdOmegaX = anglePitchCmd;
        cmdOmegaZ = angleRollCmd;
        cmdOmegaY = THREE.MathUtils.clamp(acroYawCmd + coordTurnYaw, -3.5, 3.5);
      } else if (this.flightMode === 'horizon') {
        const deflect = Math.max(Math.abs(sticks.pitch), Math.abs(sticks.roll));
        const acroW = THREE.MathUtils.smoothstep(deflect, 0.52, 0.9);
        cmdOmegaX = THREE.MathUtils.lerp(anglePitchCmd, acroPitchCmd, acroW);
        cmdOmegaZ = THREE.MathUtils.lerp(angleRollCmd, acroRollCmd, acroW);
        cmdOmegaY = THREE.MathUtils.clamp(acroYawCmd + coordTurnYaw * (1 - acroW * 0.65), -4.2, 4.2);
      } else {
        // Pure ACRO: subtle natural adverse-yaw cancellation so banked turns carve cleanly
        cmdOmegaY = THREE.MathUtils.clamp(acroYawCmd + coordTurnYaw * 0.35, -4.8, 4.8);
      }

      // Stall nose-drop protection in Angle mode
      if (this.flightMode === 'angle' && stallIntensity > 0.1) {
        cmdOmegaX -= stallIntensity * 1.4;
      }

      this._cmdVec.set(cmdOmegaX, cmdOmegaY, cmdOmegaZ);
      this.telemetry.setpointRadSec.copy(this._cmdVec);

      // Control surface authority = aerodynamic airflow (dynamic pressure) + low-speed thrust-vectoring jet wash!
      const aeroAuthority = THREE.MathUtils.clamp(totalAirspeed / 16.0, 0.18, 1.35);
      const tvAuthority = powerAvailable ? 0.35 + edfNorm * 0.55 : 0.08;
      const totalAuthority = Math.min(1.4, aeroAuthority + tvAuthority * 0.45) * (1 - destabLevel * 0.3);

      const err = this._err.copy(this._cmdVec).sub(this.omegaBody);
      const kpScale = this.config.pid.p;
      const kdScale = this.config.pid.d;

      // Crisp, well-damped FBW torque generation (zero wobble at 250 km/h!)
      const pitchTorque = THREE.MathUtils.clamp((err.x * 0.42 * kpScale - this.omegaBody.x * 0.045 * kdScale) * totalAuthority, -1.65, 1.65);
      const rollTorque = THREE.MathUtils.clamp((err.z * 0.46 * kpScale - this.omegaBody.z * 0.042 * kdScale) * totalAuthority, -1.85, 1.85);
      const yawTorque = THREE.MathUtils.clamp((err.y * 0.36 * kpScale - this.omegaBody.y * 0.055 * kdScale) * totalAuthority, -1.35, 1.35);

      netTorqueBody.x += pitchTorque;
      netTorqueBody.y += yawTorque;
      netTorqueBody.z += rollTorque;

      // Natural aerodynamic weathervane stability (pitch & yaw align softly with relative wind!)
      const stabGain = THREE.MathUtils.clamp(dynamicPressure * wingArea * 0.0085, 0, 0.38);
      netTorqueBody.x -= alphaRad * stabGain * 0.72;
      netTorqueBody.y -= betaRad * stabGain * 1.15;
      // Realistic damage asymmetric wing roll trim if damaged
      if (Math.abs(this.shiftedLipoX) > 0.05) {
        netTorqueBody.z -= this.shiftedLipoX * 0.14;
      }

      // Smooth control surface visual deflections for PlaneModel3D!
      this.telemetry.aileronDeflect = THREE.MathUtils.lerp(this.telemetry.aileronDeflect, sticks.roll, Math.min(1, dt * 24));
      this.telemetry.elevatorDeflect = THREE.MathUtils.lerp(this.telemetry.elevatorDeflect, sticks.pitch, Math.min(1, dt * 24));
      this.telemetry.rudderDeflect = THREE.MathUtils.lerp(this.telemetry.rudderDeflect, sticks.yaw, Math.min(1, dt * 24));

      // Runway rolling takeoff nose-up boost when accelerating on ground!
      if (this.position.y < 0.72 && powerAvailable && forwardSpeed > 7.5 && sticks.pitch < -0.05) {
        netForceBody.y += mass * 9.81 * 0.42 * (-sticks.pitch);
      }

      if (destabLevel > 0.01) {
        netTorqueBody.addScaledVector(this.crashBiasTorque, destabLevel);
      }
      // Rotational aero damping
      netTorqueBody.x -= 0.014 * this.omegaBody.x;
      netTorqueBody.y -= 0.018 * this.omegaBody.y;
      netTorqueBody.z -= 0.012 * this.omegaBody.z;
    } else {
      // =========================================================================
      // QUADCOPTER 600 HZ BEMT + BETAFLIGHT 4.5 PID ENGINE (ALL 5 QUAD CLASSES)
      // =========================================================================
      this.telemetry.aileronDeflect = 0;
      this.telemetry.elevatorDeflect = 0;
      this.telemetry.rudderDeflect = 0;
      this.telemetry.afterburnerLevel = 0;

      const maxRateDeg = this.config.maxRateDegSec;
      const cenSens = this.config.centerSensDegSec;
      const expo = this.config.rateExpo;
      const maxBankRad = THREE.MathUtils.degToRad(50);
      const levelKp = 7.2;

      const acroPitchRate = -this.actualRatesRad(sticks.pitch, maxRateDeg, cenSens, expo);
      const acroRollRate = -this.actualRatesRad(sticks.roll, maxRateDeg, cenSens, expo);
      const acroYawRate = -this.actualRatesRad(sticks.yaw, Math.min(maxRateDeg * 0.85, 580), cenSens * 0.95, expo * 0.88);

      const bankSin = -Math.sin(eulerYXZ.z);
      let cmdOmegaY = acroYawRate;

      if (this.flightMode === 'acro') {
        if (this.fpvAngleMix && upWorldY > 0.2) {
          const tiltSin = Math.sin(THREE.MathUtils.degToRad(this.config.camTiltDeg));
          const carveWeight = 1.0 - THREE.MathUtils.smoothstep(Math.abs(sticks.roll), 0.72, 0.98) * 0.6;
          const stickTurnYaw = acroRollRate * (0.62 + tiltSin * 0.5) * carveWeight;
          const bankFollowYaw = -bankSin * 2.1 * THREE.MathUtils.clamp(upWorldY, 0, 1);
          cmdOmegaY = THREE.MathUtils.clamp(acroYawRate + stickTurnYaw + bankFollowYaw, -6.5, 6.5);
        }
      } else {
        const directSteer = acroYawRate + (this.fpvAngleMix ? -sticks.roll * 3.4 : 0);
        const bankSteer = this.fpvAngleMix ? -bankSin * 2.1 : 0;
        cmdOmegaY = THREE.MathUtils.clamp(directSteer + bankSteer * 0.5, -5.8, 5.8);
      }

      const maxRateRad = THREE.MathUtils.degToRad(maxRateDeg);
      const targetPitchAngle = -sticks.pitch * maxBankRad;
      const targetRollAngle = -sticks.roll * maxBankRad;
      const anglePitchRate = THREE.MathUtils.clamp((targetPitchAngle - eulerYXZ.x) * levelKp, -maxRateRad, maxRateRad);
      const angleRollRate = THREE.MathUtils.clamp((targetRollAngle - eulerYXZ.z) * levelKp, -maxRateRad, maxRateRad);

      let cmdOmegaX = acroPitchRate;
      let cmdOmegaZ = acroRollRate;

      if (this.flightMode === 'angle') {
        cmdOmegaX = anglePitchRate;
        cmdOmegaZ = angleRollRate;
      } else if (this.flightMode === 'horizon') {
        const deflect = Math.max(Math.abs(sticks.pitch), Math.abs(sticks.roll));
        const acroWeight = THREE.MathUtils.smoothstep(deflect, 0.48, 0.88);
        cmdOmegaX = THREE.MathUtils.lerp(anglePitchRate, acroPitchRate, acroWeight);
        cmdOmegaZ = THREE.MathUtils.lerp(angleRollRate, acroRollRate, acroWeight);
      }

      const motorThrustCmds = [0, 0, 0, 0];
      const rawThrDeriv = (sticks.throttle - this.prevThrottle) / dt;
      this.prevThrottle = sticks.throttle;
      this.throttleDerivLpf = THREE.MathUtils.lerp(this.throttleDerivLpf, rawThrDeriv, Math.min(1, dt * 18));
      const antiGravityGain = 1.0 + THREE.MathUtils.clamp(Math.abs(this.throttleDerivLpf) * 0.36, 0, 1.45);
      const throttleBoost = THREE.MathUtils.clamp(this.throttleDerivLpf * 0.036, -0.03, 0.1);

      const powerAvailable = this.armed && !this.powerCut && !this.waterlogged;
      this._cmdVec.set(cmdOmegaX, cmdOmegaY, cmdOmegaZ);
      this.telemetry.setpointRadSec.copy(this._cmdVec);

      if (powerAvailable) {
        const gyroNoiseAmp = destabLevel + (this.gyroFault ? 0.45 : 0);
        const gyroShock =
          gyroNoiseAmp > 0.01
            ? this._gyroShock.set(
                Math.sin(this.simTime * 28) * 2.4 * gyroNoiseAmp,
                Math.cos(this.simTime * 22) * 1.6 * gyroNoiseAmp,
                Math.sin(this.simTime * 33 + 1.1) * 2.4 * gyroNoiseAmp
              )
            : this._gyroShock.set(0, 0, 0);

        const err = this._err.copy(this._cmdVec).sub(this.omegaBody).add(gyroShock);
        const rawDOmega = this._rawDOmega.copy(this.omegaBody).sub(this.prevOmegaBody).divideScalar(dt);
        this.prevOmegaBody.copy(this.omegaBody);
        this.filteredDOmega.lerp(rawDOmega, Math.min(1, dt * 125));

        const dStick = this._dStick.copy(this._cmdVec).sub(this.prevStickRate).divideScalar(dt);
        this.prevStickRate.copy(this._cmdVec);

        const relaxX = Math.max(0, 1 - Math.abs(cmdOmegaX) / 2.4);
        const relaxY = Math.max(0, 1 - Math.abs(cmdOmegaY) / 2.2);
        const relaxZ = Math.max(0, 1 - Math.abs(cmdOmegaZ) / 2.4);
        this.pidIntegral.x = THREE.MathUtils.clamp(this.pidIntegral.x + err.x * dt * relaxX * antiGravityGain, -0.26, 0.26);
        this.pidIntegral.y = THREE.MathUtils.clamp(this.pidIntegral.y + err.y * dt * relaxY, -0.24, 0.24);
        this.pidIntegral.z = THREE.MathUtils.clamp(this.pidIntegral.z + err.z * dt * relaxZ * antiGravityGain, -0.26, 0.26);

        const pidAuthority = 1.0 - destabLevel * 0.28;
        const pM = this.config.pid.p;
        const iM = this.config.pid.i;
        const dM = this.config.pid.d;
        const ffM = this.config.pid.ff;

        const kpPR = 0.088 * pidAuthority * pM;
        const kiPR = 0.13 * pidAuthority * iM;
        const kdPR = 0.0034 * (1.0 - destabLevel * 0.35) * dM;
        const kfPR = 0.0024 * ffM;

        const kpYaw = 0.135 * pidAuthority * pM;
        const kiYaw = 0.14 * pidAuthority * iM;
        const kdYaw = 0.0021 * (1.0 - destabLevel * 0.3) * dM;
        const kfYaw = 0.0018 * ffM;

        const pidPitch = THREE.MathUtils.clamp(
          kpPR * err.x + kiPR * this.pidIntegral.x - kdPR * this.filteredDOmega.x + kfPR * dStick.x,
          -0.48,
          0.48
        );
        const pidRoll = THREE.MathUtils.clamp(
          kpPR * err.z + kiPR * this.pidIntegral.z - kdPR * this.filteredDOmega.z + kfPR * dStick.z,
          -0.48,
          0.48
        );
        const pidYaw = THREE.MathUtils.clamp(
          kpYaw * err.y + kiYaw * this.pidIntegral.y - kdYaw * this.filteredDOmega.y + kfYaw * dStick.y,
          -0.34,
          0.34
        );

        const idleThrust = 0.006;
        const boostedStick = THREE.MathUtils.clamp(sticks.throttle + throttleBoost, 0, 1);
        let baseThrust = idleThrust + Math.pow(boostedStick, 1.82) * (1 - idleThrust);

        if (this.dynamicThrottle && this.flightMode !== 'acro') {
          const isNeutral = Math.abs(sticks.throttle - 0.33) < 0.025;
          if (upWorldY > 0.35 && isNeutral) {
            const maxRefThrust = (this.config.cells === 6 ? 63.0 : 34.0) * spec.thrustScale;
            const hoverThrust = (mass * 9.81) / Math.max(8, maxRefThrust);
            baseThrust = THREE.MathUtils.clamp(
              hoverThrust / Math.max(0.55, upWorldY) - this.velocity.y * 0.028,
              idleThrust,
              0.78
            );
          }
        }

        const prMix = [
          -pidPitch + pidRoll,
          +pidPitch + pidRoll,
          -pidPitch - pidRoll,
          +pidPitch - pidRoll,
        ];
        const yawMix = [+pidYaw, -pidYaw, -pidYaw, +pidYaw];

        let minPR = Infinity;
        let maxPR = -Infinity;
        for (const v of prMix) {
          if (v < minPR) minPR = v;
          if (v > maxPR) maxPR = v;
        }
        const prSpan = maxPR - minPR;
        const prScale = prSpan > 0.88 ? 0.88 / prSpan : 1.0;

        const combined = [0, 0, 0, 0];
        let minOut = Infinity;
        let maxOut = -Infinity;
        for (let i = 0; i < 4; i++) {
          const v = baseThrust + prMix[i] * prScale + yawMix[i];
          combined[i] = v;
          if (v < minOut) minOut = v;
          if (v > maxOut) maxOut = v;
        }

        let shift = 0;
        if (maxOut > 1.0) shift = 1.0 - maxOut;
        else if (minOut < idleThrust) shift = idleThrust - minOut;

        for (let i = 0; i < 4; i++) {
          motorThrustCmds[i] = THREE.MathUtils.clamp(combined[i] + shift, idleThrust, 1.0);
        }
      } else {
        this.pidIntegral.set(0, 0, 0);
      }

      const motorSpeedDuty = [0, 0, 0, 0];
      for (let i = 0; i < 4; i++) {
        let duty = powerAvailable ? Math.sqrt(motorThrustCmds[i]) : 0;
        if (this.motorFaults[i] === 'dead_motor' || this.motorFaults[i] === 'severed_wire') {
          duty = 0;
        } else if (this.motorFaults[i] === 'weak_motor') {
          duty *= 0.62;
        }
        motorSpeedDuty[i] = duty;
      }

      const noLoadMaxRpm = this.config.kv * openPackV * 0.92;
      const noLoadMaxOmega = (noLoadMaxRpm * Math.PI * 2) / 60;

      for (let i = 0; i < 4; i++) {
        if (powerAvailable) {
          const duty = motorSpeedDuty[i];
          const normRpm = this.motorOmega[i] / Math.max(1, noLoadMaxOmega);
          const accelCurrent = Math.max(0, duty - normRpm) * 42;
          const propLoadCurrent =
            Math.pow(normRpm, 2.75) *
            (this.config.cells === 6 ? 42 : 29) *
            (this.config.propPitchInch / 4.6) *
            spec.thrustScale;
          totalCurrentA += accelCurrent + propLoadCurrent;
        }
      }
      totalCurrentA = Math.min(totalCurrentA, 175);
      const voltageSagTmp = Math.min(openPackV * 0.19, totalCurrentA * internalResOhm);
      const loadedPackV = openPackV - voltageSagTmp;

      const agl = Math.max(0.06, this.position.y - 0.34);
      const upAlignment = Math.max(0, upWorldY);
      const propRadiusM = spec.propRadiusM;
      const propAreaM2 = Math.PI * propRadiusM * propRadiusM;
      const rEff = propRadiusM * 2.1;
      const ratioSq = Math.pow(rEff / (4 * agl), 2) * upAlignment;
      groundEffectMult = 1.0 / Math.max(0.76, 1.0 - Math.min(0.24, ratioSq));

      const maxLoadedOmega = ((this.config.kv * loadedPackV * 0.92) * Math.PI * 2) / 60;
      const pitchFactor = this.config.propPitchInch / 4.6;
      const ctBase = 0.0342 * pitchFactor * spec.thrustScale;
      const cqBase = 0.0058 * Math.pow(pitchFactor, 1.15) * spec.thrustScale;

      for (let i = 0; i < 4; i++) {
        const targetOmega = powerAvailable ? motorSpeedDuty[i] * maxLoadedOmega : 0;
        const errOmega = targetOmega - this.motorOmega[i];
        const tauMotor = powerAvailable ? (errOmega >= 0 ? 0.021 : 0.03) : 0.2;
        this.motorOmega[i] = Math.max(0, this.motorOmega[i] + (errOmega / tauMotor) * dt);

        const omega = this.motorOmega[i];
        this.telemetry.motorRpms[i] = (omega * 60) / (Math.PI * 2);

        if (omega < 5) {
          this.telemetry.motorThrustsN[i] = 0;
          this.telemetry.motorVrs[i] = 0;
          continue;
        }

        const hubRotVel = this._hubRotVel.crossVectors(this.omegaBody, this.hubPositionsM[i]);
        const vHub = this._vHub.copy(relAirVelBody).add(hubRotVel);
        const vAxial = vHub.y;
        const vHoriz = Math.hypot(vHub.x, vHub.z);

        const tipSpeed = omega * propRadiusM;
        const tHoverStatic = 0.5 * this.airDensity * propAreaM2 * tipSpeed * tipSpeed * ctBase;
        const vh = Math.max(0.25, Math.sqrt(tHoverStatic / (2 * this.airDensity * propAreaM2)));

        let thrustMult = 1.0;
        let vrsLocal = 0.0;
        let tLiftLocal = 0.0;

        if (this.motorFaults[i] === 'bent_prop') thrustMult *= 0.74;
        if (this.armCracked[i]) thrustMult *= 0.88;

        const normVz = vAxial / vh;
        const normVh = vHoriz / vh;

        if (normVh > 0.22) {
          tLiftLocal = 0.2 * (1 - Math.exp(-0.58 * (normVh - 0.22)));
          thrustMult += tLiftLocal;
        }

        if (normVz > 0) {
          const advanceAxial = vAxial / Math.max(8, tipSpeed * 0.36);
          thrustMult *= Math.max(0.34, 1.0 - 0.4 * advanceAxial);
        } else if (normVz > -1.85 && normVz < -0.35 && normVh < 1.32) {
          const axialBell = Math.exp(-Math.pow((normVz + 1.02) / 0.46, 2));
          const horizClearance = Math.max(0, 1 - normVh / 1.32);
          vrsLocal = axialBell * horizClearance;

          const phase = this.simTime * 36 + i * 1.85;
          const vortexOsc = 0.65 * Math.sin(phase) + 0.35 * Math.cos(phase * 1.73 + i);
          thrustMult *= 1.0 - vrsLocal * 0.18 + vrsLocal * 0.1 * vortexOsc;
        } else if (normVz <= -1.85) {
          thrustMult *= 1.12;
        }

        const thrustN = Math.max(0, tHoverStatic * thrustMult * groundEffectMult);
        this.telemetry.motorThrustsN[i] = thrustN;
        this.telemetry.motorVrs[i] = vrsLocal;

        totalThrustN += thrustN;
        sumTranslationalBoost += tLiftLocal;
        if (vrsLocal > maxVrs) maxVrs = vrsLocal;

        netForceBody.y += thrustN;

        const hForceCoeff = 0.000014 * omega;
        const hx = -vHub.x * hForceCoeff;
        const hz = -vHub.z * hForceCoeff;
        netForceBody.x += hx;
        netForceBody.z += hz;

        const rPos = this.hubPositionsM[i];
        const fRotor = this._fRotor.set(hx, thrustN, hz);
        netTorqueBody.add(this._crossTmp.crossVectors(rPos, fRotor));

        const advanceRatio = vHoriz / Math.max(12, tipSpeed);
        const flapGain = 0.0085 * thrustN * advanceRatio;
        if (vHoriz > 0.6) {
          netTorqueBody.x += (-vHub.z / vHoriz) * flapGain;
          netTorqueBody.z += (vHub.x / vHoriz) * flapGain;
        }

        const aeroTorqueMag =
          0.5 * this.airDensity * propAreaM2 * tipSpeed * tipSpeed * propRadiusM * cqBase;
        const accelReaction = this.rotorInertia * (errOmega / tauMotor) * 0.58;
        netTorqueBody.y += this.yawSigns[i] * (aeroTorqueMag + accelReaction);

        const hRotor = this._hRotor.set(0, this.rotorInertia * this.yawSigns[i] * omega, 0);
        netTorqueBody.add(this._crossTmp.crossVectors(this.omegaBody, hRotor).negate());
      }

      // Shifted LiPo CG roll bias when realistic damage is active
      if (Math.abs(this.shiftedLipoX) > 0.05) {
        netTorqueBody.z -= this.shiftedLipoX * 0.048 * mass * 9.81;
      }

      const dScale = spec.dragScale;
      const cdAreaX = 0.0064 * dScale;
      const cdAreaY = 0.025 * dScale;
      const cdAreaZ = 0.0072 * dScale;

      const dragBody = this._dragBody.set(
        -0.5 * this.airDensity * cdAreaX * relAirVelBody.x * Math.abs(relAirVelBody.x),
        -0.5 * this.airDensity * cdAreaY * relAirVelBody.y * Math.abs(relAirVelBody.y),
        -0.5 * this.airDensity * cdAreaZ * relAirVelBody.z * Math.abs(relAirVelBody.z)
      );
      netForceBody.add(dragBody);

      netTorqueBody.x += dragBody.z * 0.011;
      netTorqueBody.z -= dragBody.x * 0.011;

      if (destabLevel > 0.01) {
        netTorqueBody.addScaledVector(this.crashBiasTorque, destabLevel);
      }

      netTorqueBody.x -= 0.0011 * this.omegaBody.x * Math.abs(this.omegaBody.x) + 0.00035 * this.omegaBody.x;
      netTorqueBody.y -= 0.0014 * this.omegaBody.y * Math.abs(this.omegaBody.y) + 0.0005 * this.omegaBody.y;
      netTorqueBody.z -= 0.0011 * this.omegaBody.z * Math.abs(this.omegaBody.z) + 0.00035 * this.omegaBody.z;
    }

    // Battery discharge & sag finalization
    totalCurrentA = Math.min(totalCurrentA, 175);
    const voltageSag = Math.min(openPackV * 0.19, totalCurrentA * internalResOhm);
    const loadedPackV = openPackV - voltageSag;
    this.batterySoC = Math.max(0.35, this.batterySoC - totalCurrentA * dt * 0.000012);

    // 6-DOF Rigid-Body Euler + Quaternion Integration
    const Iw = this._iw.set(
      Ixx * this.omegaBody.x,
      Iyy * this.omegaBody.y,
      Izz * this.omegaBody.z
    );
    const omegaCrossIw = this._omegaCrossIw.crossVectors(this.omegaBody, Iw);
    const alphaBody = this._alphaBody.set(
      (netTorqueBody.x - omegaCrossIw.x) / Ixx,
      (netTorqueBody.y - omegaCrossIw.y) / Iyy,
      (netTorqueBody.z - omegaCrossIw.z) / Izz
    );

    this.omegaBody.addScaledVector(alphaBody, dt);
    this.omegaBody.clampScalar(-34, 34);

    const omegaMag = this.omegaBody.length();
    if (omegaMag > 1e-6) {
      const axis = this._axisTmp.copy(this.omegaBody).divideScalar(omegaMag);
      this._dq.setFromAxisAngle(axis, omegaMag * dt);
      this.quaternion.multiply(this._dq).normalize();
    }

    const forceWorld = this._forceWorld.copy(netForceBody).applyMatrix4(rotMatrix);
    // Smooth thermal updraft buoyancy assist so both gliders/jets & quads soar thrillingly inside thermal columns!
    const thermalAccelY =
      this.activeThermalLiftMps > 0.2
        ? Math.max(0, (this.activeThermalLiftMps - this.velocity.y) * (spec.kind === 'fixed_wing' ? 1.45 : 1.85))
        : 0;
    const accelWorld = this._accelWorld.set(
      forceWorld.x / mass,
      forceWorld.y / mass - 9.81 + Math.min(18.0, thermalAccelY),
      forceWorld.z / mass
    );

    this.velocity.addScaledVector(accelWorld, dt);
    this.position.addScaledVector(this.velocity, dt);

    // =========================================================================
    // WATER PHYSICS (Canal & Hydroelectric Dam Plunge Pool)
    // =========================================================================
    let inWater = false;
    let isSkimming = false;
    for (let w = 0; w < waterZones.length; w++) {
      const wz = waterZones[w];
      if (
        this.position.x > wz.minX &&
        this.position.x < wz.maxX &&
        this.position.z > wz.minZ &&
        this.position.z < wz.maxZ &&
        this.position.y < wz.surfaceY + 0.52
      ) {
        inWater = true;
        const horizSpeedKmh = Math.hypot(this.velocity.x, this.velocity.z) * 3.6;
        if (this.position.y < wz.surfaceY + 0.28) {
          this.position.y = wz.surfaceY + 0.28;
          if (horizSpeedKmh > 32) {
            // Thrilling Water Skim / Hydroplane!
            isSkimming = true;
            if (this.velocity.y < 0) this.velocity.y = Math.abs(this.velocity.y) * 0.42 + 1.1;
            this.velocity.x *= Math.pow(0.82, dt);
            this.velocity.z *= Math.pow(0.82, dt);
            if (this.waterSplashCooldown <= 0) {
              this.telemetry.waterSplashEvent = Math.max(this.telemetry.waterSplashEvent, 0.7);
              this.waterSplashCooldown = 0.14;
            }
          } else {
            // Splash down!
            this.velocity.multiplyScalar(Math.pow(0.08, dt));
            if (this.velocity.y < 0) this.velocity.y = 0;
            if (this.waterSplashCooldown <= 0) {
              this.telemetry.waterSplashEvent = 1.0;
              this.waterSplashCooldown = 0.45;
            }
            if (this.config.damageMode === 'realistic') {
              this.waterlogged = true;
              this.telemetry.lastFaultTriggered = '¡ESC MOJADO EN AGUA! Pulsa [F]';
            }
          }
        } else if (horizSpeedKmh > 25 && this.waterSplashCooldown <= 0) {
          isSkimming = true;
          this.telemetry.waterSplashEvent = 0.45;
          this.waterSplashCooldown = 0.18;
        }
        break;
      }
    }
    this.telemetry.isSkimmingWater = isSkimming;
    this.telemetry.inThermalStrength = THREE.MathUtils.clamp(this.activeThermalLiftMps / 12.0, 0, 1);

    // =========================================================================
    // GROUND & RUNWAY COLLISION
    // =========================================================================
    const onPad = Math.abs(this.position.x) < 1.8 && Math.abs(this.position.z) < 1.8;
    const floorY = onPad ? 0.56 : 0.28;

    if (!inWater && this.position.y < floorY) {
      this.position.y = floorY;
      const preVel = this._preVel.copy(this.velocity);
      const impactV = Math.abs(this.velocity.y);
      const upY = this._upWorld.set(0, 1, 0).applyQuaternion(this.quaternion).y;

      if (spec.kind === 'fixed_wing') {
        // Plane wheels/skids allow smooth runway rollouts & gentle landings!
        if (this.armed && (impactV > 6.2 || upY < 0.25)) {
          this.triggerImpact(preVel, 'Pista / Suelo', this._normalWorld.set(0, 1, 0));
        }
        if (this.velocity.y < -3.2) {
          this.velocity.y = -this.velocity.y * 0.28;
        } else if (this.velocity.y < 0) {
          this.velocity.y = 0;
        }
        // Low rolling friction along runway when aligned, smooth wheel steering
        const fwd = this._forwardWorld.set(0, 0, -1).applyQuaternion(this.quaternion);
        fwd.y = 0;
        if (fwd.lengthSq() > 0.01) fwd.normalize();
        const fwdSpd = this.velocity.x * fwd.x + this.velocity.z * fwd.z;
        const latX = this.velocity.x - fwd.x * fwdSpd;
        const latZ = this.velocity.z - fwd.z * fwdSpd;
        // Kill lateral tire slip smoothly while preserving forward rollout speed!
        const rollDecay = this.armed && sticks.throttle > 0.1 ? 0.94 : 0.45;
        const newFwd = fwdSpd * Math.pow(rollDecay, dt);
        this.velocity.x = fwd.x * newFwd + latX * Math.pow(0.05, dt);
        this.velocity.z = fwd.z * newFwd + latZ * Math.pow(0.05, dt);
        if (upY > 0.35) {
          this._flatEuler.set(Math.max(-0.08, Math.min(0.18, eulerYXZ.x)), eulerYXZ.y, 0, 'YXZ');
          this._flatQuat.setFromEuler(this._flatEuler);
          this.quaternion.slerp(this._flatQuat, Math.min(1, 10 * dt));
        }
      } else {
        if (this.armed && (impactV > 4.4 || (upY < 0.15 && preVel.length() > 4.8))) {
          this.triggerImpact(preVel, 'Suelo', this._normalWorld.set(0, 1, 0));
        }

        if (this.velocity.y < -2.4) {
          this.velocity.y = -this.velocity.y * 0.34;
          this.omegaBody.x += THREE.MathUtils.clamp(-relAirVelBody.z * 0.24, -5.2, 5.2);
          this.omegaBody.z += THREE.MathUtils.clamp(relAirVelBody.x * 0.24, -5.2, 5.2);
        } else if (this.velocity.y < 0) {
          this.velocity.y = 0;
        }

        const skidDecay = onPad ? 0.14 : 0.12;
        this.velocity.x *= Math.pow(skidDecay, dt);
        this.velocity.z *= Math.pow(skidDecay, dt);
        if (destabLevel < 0.15 && this.turtleTimer <= 0) {
          this.omegaBody.multiplyScalar(Math.pow(0.06, dt));
        }

        if (!this.armed && upY > 0.35) {
          this._flatEuler.set(0, eulerYXZ.y, 0, 'YXZ');
          this._flatQuat.setFromEuler(this._flatEuler);
          this.quaternion.slerp(this._flatQuat, Math.min(1, 12 * dt));
        }
      }
    }

    // =========================================================================
    // O(1) SPATIAL HASH STATIC COLLISIONS + DYNAMIC MOVING PLATFORMS
    // =========================================================================
    const margin = spec.kind === 'fixed_wing' ? 0.56 : 0.36;
    const nearbyStatic = spatialGrid.queryPoint(this.position.x, this.position.z, margin + 0.5);
    for (let b = 0; b < nearbyStatic.length; b++) {
      this.resolveAabbCollision(nearbyStatic[b], margin, null, dt);
    }

    for (let d = 0; d < dynamicColliders.length; d++) {
      this.resolveAabbCollision(dynamicColliders[d], margin, dynamicColliders[d], dt);
    }

    // Dynamic World Arena Bounds
    this.position.x = THREE.MathUtils.clamp(this.position.x, this.worldBounds.minX, this.worldBounds.maxX);
    this.position.z = THREE.MathUtils.clamp(this.position.z, this.worldBounds.minZ, this.worldBounds.maxZ);
    this.position.y = Math.min(this.position.y, this.worldBounds.maxY);

    // =========================================================================
    // TELEMETRY SNAPSHOT
    // =========================================================================
    const airspeedMps = relAirVelBody.length();
    const forwardSpeed = -relAirVelBody.z;
    const aoaRad =
      airspeedMps > 0.6 ? Math.atan2(-relAirVelBody.y, Math.max(0.2, Math.abs(forwardSpeed))) : 0;
    const slipRad =
      airspeedMps > 1.2 ? Math.atan2(relAirVelBody.x, Math.max(0.5, Math.abs(forwardSpeed))) : 0;
    const specificForceG = netForceBody.length() / (mass * 9.81);

    let regime: AeroTelemetry['flowRegime'] = 'Laminar';
    if (isSkimming) regime = 'Agua / Skim';
    else if (spec.kind === 'fixed_wing') {
      if (stallIntensity > 0.25) regime = 'Pérdida (Stall)';
      else if (this.airbrakeAmount > 0.3) regime = 'Aerofreno / Flaps';
      else if (this.telemetry.afterburnerLevel > 0.25) regime = 'Postquemador 6S';
      else regime = 'Crucero Ala Fija';
    } else {
      if (maxVrs > 0.42) regime = 'Anillo Vórtices (VRS)';
      else if (maxVrs > 0.16) regime = 'Propwash';
      else if (sumTranslationalBoost * 0.25 > 0.03) regime = 'Sust. Traslacional';
    }

    // Sonic Boom Event detection when crossing 232 km/h on Jet!
    const airspeedKmhNow = airspeedMps * 3.6;
    if (airspeedKmhNow >= 232 && !this.wasSupersonic && spec.kind === 'fixed_wing') {
      this.wasSupersonic = true;
      this.telemetry.sonicBoomEvent = true;
    } else if (airspeedKmhNow < 208) {
      this.wasSupersonic = false;
    }

    // Build active damage labels & integrity summary
    const labels: string[] = [];
    let intactProps = 4;
    for (let i = 0; i < 4; i++) {
      if (this.motorFaults[i] !== 'ok') {
        intactProps--;
        labels.push(`M${i + 1}:${this.motorFaults[i].toUpperCase()}`);
      }
      if (this.armCracked[i]) labels.push(`ARM${i + 1}`);
    }
    if (this.gyroFault) labels.push('GYRO NOISE');
    if (Math.abs(this.shiftedLipoX) > 0.1) labels.push('CG SHIFT');
    if (Math.abs(this.camRollOffsetDeg) > 2) labels.push('CAM TILT');
    if (this.onFire) labels.push('FIRE 6S');
    if (this.waterlogged) labels.push('WATERLOG');

    const impactGlitch = Math.min(1, this.vtxImpactGlitchTimer / 0.85);

    this.telemetry.vehicleKind = spec.kind;
    this.telemetry.airspeedKmh = airspeedMps * 3.6;
    this.telemetry.altitudeM = Math.max(0, this.position.y - 0.56);
    this.telemetry.verticalSpeedMps = this.velocity.y;
    this.telemetry.angleOfAttackDeg = THREE.MathUtils.radToDeg(aoaRad);
    this.telemetry.slipAngleDeg = THREE.MathUtils.radToDeg(slipRad);
    this.telemetry.gForce = this.position.y <= floorY + 0.005 && !this.armed ? 1.0 : specificForceG;
    this.telemetry.translationalLiftPct = Math.round(sumTranslationalBoost * 25);
    this.telemetry.groundEffectMult = groundEffectMult;
    this.telemetry.flowRegime = regime;
    this.telemetry.vrsIntensity = maxVrs;
    this.telemetry.stallIntensity = stallIntensity;
    this.telemetry.liftForceN = liftForceN;
    this.telemetry.packVoltage = loadedPackV;
    this.telemetry.cellVoltage = loadedPackV / this.config.cells;
    this.telemetry.voltageSag = voltageSag;
    this.telemetry.currentAmps = totalCurrentA;
    this.telemetry.totalThrustN = totalThrustN;
    this.telemetry.throttlePct = Math.round(sticks.throttle * 100);
    this.telemetry.destabLevel = destabLevel;
    this.telemetry.propIntegrityPct = Math.round((intactProps / 4) * 100);
    this.telemetry.turtleActive = this.turtleTimer > 0;
    this.telemetry.gyroRadSec.copy(this.omegaBody);
    this.telemetry.bodyVelocityLocal.copy(relAirVelBody);
    this.telemetry.bodyDragLocal.copy(this._dragBody);
    this.telemetry.bodyLiftLocal.copy(this._liftBody);
    this.telemetry.windWorld.copy(windWorld);

    const f = this.telemetry.faults;
    f.motorFaults = [...this.motorFaults];
    f.armCracked = [...this.armCracked];
    f.gyroFault = this.gyroFault;
    f.rcLatencyFault = this.rcLatencyFault;
    f.shiftedLipoX = this.shiftedLipoX;
    f.camTiltOffsetDeg = this.camTiltOffsetDeg;
    f.camRollOffsetDeg = this.camRollOffsetDeg;
    f.vtxGlitchLevel = Math.max(impactGlitch, this.telemetry.rfGlitchLevel);
    f.onFire = this.onFire;
    f.powerCut = this.powerCut;
    f.waterlogged = this.waterlogged;
    f.labels = labels;
    f.hasAnyDamage = labels.length > 0;
    f.lastHitZone = this.lastHitZone;
    f.lastHitFlash = THREE.MathUtils.clamp(this.lastHitFlashTimer / 0.55, 0, 1);
  }

  private resolveAabbCollision(
    box: StaticAabb,
    margin: number,
    dyn: DynamicAabb | null,
    dt: number
  ): void {
    if (
      this.position.x > box.min.x - margin &&
      this.position.x < box.max.x + margin &&
      this.position.y > box.min.y - margin &&
      this.position.y < box.max.y + margin &&
      this.position.z > box.min.z - margin &&
      this.position.z < box.max.z + margin
    ) {
      const dxMin = Math.abs(this.position.x - (box.min.x - margin));
      const dxMax = Math.abs(box.max.x + margin - this.position.x);
      const dzMin = Math.abs(this.position.z - (box.min.z - margin));
      const dzMax = Math.abs(box.max.z + margin - this.position.z);
      const dyMin = Math.abs(this.position.y - (box.min.y - margin));
      const dyMax = Math.abs(box.max.y + margin - this.position.y);

      // Relative impact velocity accounts for moving train / cars / boats!
      this._preVel.copy(this.velocity);
      if (dyn) this._preVel.sub(dyn.velocity);

      const minPen = Math.min(dxMin, dxMax, dzMin, dzMax, dyMin, dyMax);
      const normalWorld = this._normalWorld.set(0, 1, 0);

      if (minPen === dyMax) {
        this.position.y = box.max.y + margin;
        normalWorld.set(0, 1, 0);
        if (dyn && dyn.rideable) {
          // Riding a moving platform (Freight Train roof / Cargo Barge deck)!
          this.position.addScaledVector(dyn.velocity, dt);
          this.velocity.x = THREE.MathUtils.lerp(this.velocity.x, dyn.velocity.x, Math.min(1, 14 * dt));
          this.velocity.z = THREE.MathUtils.lerp(this.velocity.z, dyn.velocity.z, Math.min(1, 14 * dt));
          if (this.velocity.y < 0) this.velocity.y = 0;
          this.telemetry.ridingPlatformLabel = box.label || 'Plataforma Móvil';
        } else {
          if (this.velocity.y < 0) this.velocity.y = -this.velocity.y * 0.36;
          this.velocity.x *= 0.82;
          this.velocity.z *= 0.82;
        }
      } else if (minPen === dyMin) {
        this.position.y = box.min.y - margin;
        normalWorld.set(0, -1, 0);
        if (this.velocity.y > 0) this.velocity.y = -this.velocity.y * 0.42;
      } else if (minPen === dxMin) {
        this.position.x = box.min.x - margin;
        normalWorld.set(-1, 0, 0);
        this.velocity.x = (dyn ? dyn.velocity.x : 0) - Math.abs(this._preVel.x) * 0.48 - 1.1;
      } else if (minPen === dxMax) {
        this.position.x = box.max.x + margin;
        normalWorld.set(1, 0, 0);
        this.velocity.x = (dyn ? dyn.velocity.x : 0) + Math.abs(this._preVel.x) * 0.48 + 1.1;
      } else if (minPen === dzMin) {
        this.position.z = box.min.z - margin;
        normalWorld.set(0, 0, -1);
        this.velocity.z = (dyn ? dyn.velocity.z : 0) - Math.abs(this._preVel.z) * 0.48 - 1.1;
      } else {
        this.position.z = box.max.z + margin;
        normalWorld.set(0, 0, 1);
        this.velocity.z = (dyn ? dyn.velocity.z : 0) + Math.abs(this._preVel.z) * 0.48 + 1.1;
      }

      this.triggerImpact(this._preVel, box.label || 'Obstáculo', normalWorld);
    }
  }
}
