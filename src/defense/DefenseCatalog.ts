/**
 * Catalog of player-owned defensive systems.
 *
 * Each defense owns its behavior and tuning data. Hex Aegis is implemented by
 * HexShieldSystem; Infinity Veil has its own toggleable bubble system.
 */
export const DEFENSE_ORDER = ['hex_aegis', 'infinity_veil'] as const;

export type DefenseId = typeof DEFENSE_ORDER[number];
export type DefenseBehavior = 'hex_aegis' | 'infinity_veil';

export interface DefenseMetadata {
  readonly id: DefenseId;
  readonly name: string;
  readonly behavior: DefenseBehavior;
  readonly description: string;
  readonly color: number;
}

export interface HexAegisDefinition extends DefenseMetadata {
  readonly id: 'hex_aegis';
  readonly behavior: 'hex_aegis';
  /** Distance from the defender's center to each panel center, in world units. */
  readonly guardRadius: number;
  /** Base visual/collision size of a normal guard panel. */
  readonly panelScale: number;
  /** Offsets in the panel plane; [0, 0] is the incoming lane. */
  readonly arcOffsets: readonly (readonly [number, number])[];
  /** Tangent offset multiplier around the incoming lane. */
  readonly arcSpread: number;
  readonly duration: number;
  readonly maxPanelsPerTeam: number;
  /** Preserve the existing funded-bolt layer depths while exposing them to the catalog. */
  readonly sacrificialBoltOffsets: readonly number[];
  /** Preserve the existing funded-beam layer depths while exposing them to the catalog. */
  readonly sacrificialBeamOffsets: readonly number[];
}

export interface InfinityVeilDefinition extends DefenseMetadata {
  readonly id: 'infinity_veil';
  readonly behavior: 'infinity_veil';
  /** Radius of the original, toggleable nullification bubble. */
  readonly radius: number;
  readonly accentColor: number;
}

export type DefenseDefinition = HexAegisDefinition | InfinityVeilDefinition;

export interface DefenseCatalogMap {
  readonly hex_aegis: HexAegisDefinition;
  readonly infinity_veil: InfinityVeilDefinition;
}

export const DEFENSE_CATALOG: DefenseCatalogMap = {
  hex_aegis: {
    id: 'hex_aegis',
    name: 'Hex Aegis',
    behavior: 'hex_aegis',
    description: 'Cyan honeycomb panels form a compact protective arc around the character instead of one distant lane guard.',
    color: 0x76e8ff,
    guardRadius: 3.6,
    panelScale: 5.0,
    arcOffsets: [
      [0, 0],
      [1, 0],
      [-1, 0],
      [0, 1],
    ],
    arcSpread: 0.62,
    duration: 1.12,
    maxPanelsPerTeam: 6,
    sacrificialBoltOffsets: [10.0, 5.5, 2.2],
    sacrificialBeamOffsets: [11.0, 6.0, 1.5],
  },
  infinity_veil: {
    id: 'infinity_veil',
    name: 'Infinity Veil',
    behavior: 'infinity_veil',
    description: 'An original toggleable nullification bubble inspired by the high-level Infinity concept. It has no cooldown and neutralizes incoming attacks while active.',
    color: 0x9f7cff,
    radius: 4.2,
    accentColor: 0xb8f6ff,
  },
};

export const DEFENSE_LIST: readonly DefenseDefinition[] = DEFENSE_ORDER.map(id => DEFENSE_CATALOG[id]);

export function isDefenseId(value: unknown): value is DefenseId {
  return typeof value === 'string' && (DEFENSE_ORDER as readonly string[]).includes(value);
}

export function getDefenseDefinition(id: unknown): DefenseDefinition | null {
  return isDefenseId(id) ? DEFENSE_CATALOG[id] : null;
}
