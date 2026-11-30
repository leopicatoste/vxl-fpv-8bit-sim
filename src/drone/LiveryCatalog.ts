export type LiveryId = 'tamiya_orange' | 'cyber_neon' | 'stealth_carbon' | 'topgun_gold' | 'sakura_drift';

export interface LiverySpec {
  id: LiveryId;
  name: string;
  primaryHex: number;
  secondaryHex: number;
  accentHex: number;
  trailHex: number;
}

export const LIVERY_CATALOG: Record<LiveryId, LiverySpec> = {
  tamiya_orange: {
    id: 'tamiya_orange',
    name: 'Tamiya Orange Pro',
    primaryHex: 0xf1f5f9,
    secondaryHex: 0xff3b5c,
    accentHex: 0xff6b2b,
    trailHex: 0xff6b2b,
  },
  cyber_neon: {
    id: 'cyber_neon',
    name: 'Cyber Neon 2099',
    primaryHex: 0x0f172a,
    secondaryHex: 0x38bdf8,
    accentHex: 0x38d399,
    trailHex: 0x38bdf8,
  },
  stealth_carbon: {
    id: 'stealth_carbon',
    name: 'Stealth Carbon Ops',
    primaryHex: 0x1e293b,
    secondaryHex: 0x334155,
    accentHex: 0xe2e8f0,
    trailHex: 0x94a3b8,
  },
  topgun_gold: {
    id: 'topgun_gold',
    name: 'Top Gun Gold Ace',
    primaryHex: 0xe2e8f0,
    secondaryHex: 0x1e3a5f,
    accentHex: 0xfacc15,
    trailHex: 0xfacc15,
  },
  sakura_drift: {
    id: 'sakura_drift',
    name: 'Sakura Tokyo Drift',
    primaryHex: 0xfdf2f8,
    secondaryHex: 0xec4899,
    accentHex: 0xa855f7,
    trailHex: 0xec4899,
  },
};

export const LIVERY_LIST: LiverySpec[] = Object.values(LIVERY_CATALOG);
