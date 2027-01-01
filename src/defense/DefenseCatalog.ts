/**
 * Catalog of player-owned defensive systems.
 *
 * Each defense owns its behavior and tuning data. Hex Aegis is implemented by
 * HexShieldSystem; Infinity Veil has its own toggleable bubble system.
 */
export const DEFENSE_ORDER = ['hex_aegis', 'infinity_veil', 'quartile_scutum', 'quintile_atrum_scutum'] as const;

export type DefenseId = typeof DEFENSE_ORDER[number];
export type DefenseBehavior = 'hex_aegis' | 'infinity_veil' | 'quartile_scutum' | 'quintile_atrum_scutum';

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

export interface StarScutumDefinition extends DefenseMetadata {
  readonly id: 'quartile_scutum' | 'quintile_atrum_scutum';
  readonly behavior: 'quartile_scutum' | 'quintile_atrum_scutum';
  /** Number of living stars the barrier needs (4 gold, or 4 gold + 1 black). */
  readonly starCount: number;
  readonly atrum: boolean;
  /** Barrier integrity pool; absorbs damage until it shatters, then reforms. */
  readonly integrity: number;
  /** Fraction of incoming damage actually paid into the integrity pool. */
  readonly absorbFactor: number;
  /** Flat panel half extents (x width, y height, z thickness) held at the corners by the stars. */
  readonly halfExtents: { readonly x: number; readonly y: number; readonly z: number };
  readonly accentColor: number;
}

export type DefenseDefinition =
  | HexAegisDefinition
  | InfinityVeilDefinition
  | StarScutumDefinition;

export interface DefenseCatalogMap {
  readonly hex_aegis: HexAegisDefinition;
  readonly infinity_veil: InfinityVeilDefinition;
  readonly quartile_scutum: StarScutumDefinition;
  readonly quintile_atrum_scutum: StarScutumDefinition;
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
  quartile_scutum: {
    id: 'quartile_scutum',
    name: 'Quartile Scutum',
    behavior: 'quartile_scutum',
    description: 'Yuno\'s Star Magic defence: when a strike is inbound — a bolt closing on your predicted path, a near-miss orb, a beam crossing at you, or the Archmage telegraphing a heavy strike — living stars rush to the strike lane and weave a FLAT rectangular light panel — four stars holding its corners, end to end — between the caster and the attack, wherever it comes from — front, back, or above. Dormant while you are safe; absorbs into its integrity pool and shatters under sustained pressure before reforming. It only exists while a strike is inbound — and when its integrity runs low it stops chasing the strike lane and locks onto covering the caster first.',
    color: 0x6ecbff,
    starCount: 4,
    atrum: false,
    integrity: 240,
    absorbFactor: 0.62,
    halfExtents: { x: 4.8, y: 3.9, z: 0.45 },
    accentColor: 0xbfe9ff,
  },
  quintile_atrum_scutum: {
    id: 'quintile_atrum_scutum',
    name: 'Quintile Atrum Scutum',
    behavior: 'quintile_atrum_scutum',
    description: 'Five-star Anti-Magic variant: the same reactive flat star panel, its top edge crowned by the black star. Much tougher than Quartile Scutum, but it needs the black star alive to form at all.',
    color: 0x8b6cff,
    starCount: 5,
    atrum: true,
    integrity: 360,
    absorbFactor: 0.45,
    halfExtents: { x: 5.3, y: 4.2, z: 0.5 },
    accentColor: 0xd9ccff,
  },
};

export const DEFENSE_LIST: readonly DefenseDefinition[] = DEFENSE_ORDER.map(id => DEFENSE_CATALOG[id]);

export function isDefenseId(value: unknown): value is DefenseId {
  return typeof value === 'string' && (DEFENSE_ORDER as readonly string[]).includes(value);
}

export function getDefenseDefinition(id: unknown): DefenseDefinition | null {
  return isDefenseId(id) ? DEFENSE_CATALOG[id] : null;
}
