export type VehicleKind = 'quad' | 'fixed_wing';

export type AircraftId = 'tinywhoop_65' | 'quad5_freestyle' | 'plane_jet';

export interface AircraftSpec {
  id: AircraftId;
  name: string;
  shortName: string;
  badge: string;
  kind: VehicleKind;
  description: string;
  massKg: number;
  inertia: [number, number, number]; // Ixx, Iyy, Izz (kg*m^2)
  propRadiusM: number;
  defaultCells: 4 | 6;
  defaultKv: number;
  defaultPitchInch: number;
  defaultCamTiltDeg: number;
  defaultMaxRateDegSec: number;
  thrustScale: number;
  dragScale: number;
  visualScale: number;
  hasDucts: boolean;
  accentHex: number;
  wingAreaM2?: number;
  wingSpanM?: number;
  maxThrustN?: number;
  cruiseSpeedMps?: number;
  stallSpeedMps?: number;
}

export const AIRCRAFT_CATALOG: Record<AircraftId, AircraftSpec> = {
  tinywhoop_65: {
    id: 'tinywhoop_65',
    name: 'TinyWhoop 65mm',
    shortName: 'TinyWhoop',
    badge: 'WHOOP',
    kind: 'quad',
    description:
      'Micro-dron con protectores de hélices, ágil y súper fácil de volar incluso en interiores y espacios cerrados.',
    massKg: 0.24,
    inertia: [0.0011, 0.0019, 0.0011],
    propRadiusM: 0.044,
    defaultCells: 4,
    defaultKv: 2250,
    defaultPitchInch: 3.6,
    defaultCamTiltDeg: 18,
    defaultMaxRateDegSec: 520,
    thrustScale: 0.68,
    dragScale: 1.25,
    visualScale: 0.85,
    hasDucts: true,
    accentHex: 0x38d399,
  },
  quad5_freestyle: {
    id: 'quad5_freestyle',
    name: 'Dron 5" Freestyle 6S',
    shortName: 'Dron 5"',
    badge: '5" 6S',
    kind: 'quad',
    description:
      'El clásico cuadricóptero 5" de fibra de carbono 6S: potencia explosiva, derrapes laterales y acrobacias limpias.',
    massKg: 0.665,
    inertia: [0.0044, 0.0071, 0.0041],
    propRadiusM: 0.0635,
    defaultCells: 6,
    defaultKv: 1950,
    defaultPitchInch: 4.6,
    defaultCamTiltDeg: 25,
    defaultMaxRateDegSec: 650,
    thrustScale: 1.0,
    dragScale: 1.0,
    visualScale: 1.42,
    hasDucts: false,
    accentHex: 0xff6b2b,
  },
  plane_jet: {
    id: 'plane_jet',
    name: 'Avión Jet 6S',
    shortName: 'Avión Jet',
    badge: 'JET 6S',
    kind: 'fixed_wing',
    description:
      'Avión FPV de ala en flecha con postquemador (>245 km/h), frenos aerodinámicos [X] y estabilización súper controlable.',
    massKg: 1.15,
    inertia: [0.022, 0.036, 0.018],
    propRadiusM: 0.075,
    defaultCells: 6,
    defaultKv: 2200,
    defaultPitchInch: 5.0,
    defaultCamTiltDeg: 5,
    defaultMaxRateDegSec: 340,
    thrustScale: 1.0,
    dragScale: 1.0,
    visualScale: 1.32,
    hasDucts: false,
    accentHex: 0xff3b5c,
    wingAreaM2: 0.34,
    wingSpanM: 1.28,
    maxThrustN: 32.0,
    cruiseSpeedMps: 32,
    stallSpeedMps: 11.5,
  },
};

export const AIRCRAFT_LIST: AircraftSpec[] = [
  AIRCRAFT_CATALOG.tinywhoop_65,
  AIRCRAFT_CATALOG.quad5_freestyle,
  AIRCRAFT_CATALOG.plane_jet,
];
