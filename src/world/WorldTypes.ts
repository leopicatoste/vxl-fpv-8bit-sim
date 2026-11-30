import * as THREE from 'three';
import { DynamicAabb, SpatialHashGrid, WaterZone } from '../physics/SpatialHashGrid';

export type WorldId = 'megapark' | 'apex_circuit';
export type AtmospherePreset = 'day' | 'sunset' | 'night' | 'fog' | 'storm';
export type CircuitId =
  | 'grand_tour'
  | 'bando_tech'
  | 'viaduct_sprint'
  | 'harbor_slalom'
  | 'apex_grand_circuit'
  | 'custom';

export interface WorldBounds {
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
  maxY: number;
}

export interface ThermalZone {
  x: number;
  z: number;
  minY: number;
  maxY: number;
  radius: number;
  updraftMps: number;
  label: string;
}

export interface BoostRing {
  position: THREE.Vector3;
  forward: THREE.Vector3;
  radius: number;
  boostMps: number;
  label: string;
  cooldown: number;
}

export interface PortalTrigger {
  id: string;
  targetWorld: WorldId;
  label: string;
  position: THREE.Vector3;
  normal: THREE.Vector3;
  width: number;
  height: number;
  accentHex: number;
}

export interface SpawnPreset {
  id: string;
  name: string;
  position: THREE.Vector3;
  headingYawRad: number;
  airbornePlane: boolean;
}

export interface RaceGate {
  index: number;
  position: THREE.Vector3;
  normal: THREE.Vector3;
  width: number;
  height: number;
  beaconMat: THREE.MeshBasicMaterial;
  group: THREE.Group;
  activeOverlay?: THREE.Group;
  chevronMats?: THREE.MeshBasicMaterial[];
  thrusterMeshes?: THREE.Mesh[];
}

export interface AabbCollider {
  min: THREE.Vector3;
  max: THREE.Vector3;
  label?: string;
}

export interface WorldLights {
  ambient: THREE.AmbientLight;
  hemi: THREE.HemisphereLight;
  sun: THREE.DirectionalLight;
  fill: THREE.DirectionalLight;
}

export interface IFpvWorld {
  readonly worldId: WorldId;
  readonly worldName: string;
  readonly group: THREE.Group;
  readonly gates: RaceGate[];
  readonly colliders: AabbCollider[];
  readonly spatialGrid: SpatialHashGrid;
  readonly waterZones: WaterZone[];
  readonly thermalZones: ThermalZone[];
  readonly boostRings: BoostRing[];
  readonly portals: PortalTrigger[];
  readonly bounds: WorldBounds;
  readonly spawnPresets: SpawnPreset[];
  readonly defaultCircuitId: CircuitId;
  activeGateIndex: number;

  getCircuitGateCount(): number;
  getActiveGate(): RaceGate;
  getCircuitGates(): RaceGate[];
  highlightActiveGate(circuitStepIdx: number): void;
  checkGateCrossing(prevPos: THREE.Vector3, nextPos: THREE.Vector3): boolean;
  checkPortalCrossing(prevPos: THREE.Vector3, nextPos: THREE.Vector3): PortalTrigger | null;
  checkBoostRingPass(prevPos: THREE.Vector3, nextPos: THREE.Vector3): BoostRing | null;
  getZoneName(pos: THREE.Vector3): string;
  getDynamicColliders(): DynamicAabb[];
  getTrainPosition(): THREE.Vector3 | null;
  applyAtmosphere(preset: AtmospherePreset, scene: THREE.Scene, lights: WorldLights): void;
  updateDynamicSunShadow(sun: THREE.DirectionalLight, focusPos: THREE.Vector3): void;
  updateFlightTrail(pos: THREE.Vector3, accentHex: number, active: boolean, isNight: boolean, dt: number): void;
  clearFlightTrail(): void;
  emitWaterSplash(pos: THREE.Vector3, intensity?: number): void;
  consumeThunderEvent(): boolean;
  getLightningIntensity(): number;
  updateWorld(
    dronePos: THREE.Vector3,
    droneVel: THREE.Vector3,
    totalThrustN: number,
    windWorld: THREE.Vector3,
    dt: number,
    timeSec: number
  ): void;
}
