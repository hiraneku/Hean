export const SPELL_SLOT_ORDER = ['primary', 'heavy', 'signature', 'utility'] as const;
export type SpellSlot = typeof SPELL_SLOT_ORDER[number];

export type DeckId = 'A' | 'B' | 'C' | 'D';

/** Cycle order for the grimoire quick-swap and deck tabs. */
export const DECK_ORDER: readonly DeckId[] = ['A', 'B', 'C', 'D'] as const;

export function isDeckId(value: unknown): value is DeckId {
  return typeof value === 'string' && (DECK_ORDER as readonly string[]).includes(value);
}

export function isSpellSlot(value: unknown): value is SpellSlot {
  return typeof value === 'string' && (SPELL_SLOT_ORDER as readonly string[]).includes(value);
}

/**
 * The single ordered source of truth for implemented spell IDs.
 * Keep this list in catalog order; SpellRegistry derives its type and list from it.
 */
export const SPELL_ORDER = [
  'zoltraak_rapid',
  'gate_of_babylon',
  'cleave',
  'giant_zoltraak_beam',
  'royal_deluge',
  'dismantle',
  'homing_zoltraak_barrage',
  'enkidu',
  'cursed_speech',
  'fuga',
  'world_cutting_slash',
  'ea_enuma_elish',
  'arcane_blink',
  'boogie_woogie',
  'rct_domain_amp',
  'cursed_air_step',
  'malevolent_shrine',
  'blue_lapse',
  'red_reversal',
  'hollow_purple',
  'starlight_barrage',
  'quartile_hasta',
  'quintile_atrum_hasta',
  'quartile_flagellum',
  'quintile_atrum_flagellum',
  'star_conjunction',
] as const;

export type SpellId = typeof SPELL_ORDER[number];

export function isSpellId(value: unknown): value is SpellId {
  return typeof value === 'string' && (SPELL_ORDER as readonly string[]).includes(value);
}

export interface SpellStats {
  power: number; // 0..100
  speed: number; // 0..100
  control: number; // 0..100
  impact: number; // 0..100
}

export interface SpellGuide {
  pc: string;
  mobile: string;
  mechanics: string[];
  proTip: string;
}

export interface SpellDefinition {
  id: SpellId;
  name: string;
  arcaneTitle: string;
  shortLabel: string;
  slot: SpellSlot;
  element: string;
  castType: string;
  manaCostLabel: string;
  cooldownLabel: string;
  colorHex: string;
  accentHex: string;
  sigilPalette: 'cyan' | 'gold' | 'crimson' | 'violet';
  sigilVariant:
    | 'lance'
    | 'gate'
    | 'deluge'
    | 'cleave'
    | 'beam'
    | 'dismantle'
    | 'enkidu'
    | 'speech'
    | 'barrage'
    | 'fuga'
    | 'wcs'
    | 'ea'
    | 'blink'
    | 'boogie'
    | 'rct_amp'
    | 'air_step'
    | 'shrine'
    | 'blue'
    | 'red'
    | 'purple'
    | 'star'
    | 'star_whip'
    | 'star_conjunction'
    | 'star_atrum';
  stats: SpellStats;
  summary: string;
  guide: SpellGuide;
}

export interface GrimoireDeck {
  id: DeckId;
  name: string;
  subtitle: string;
  accentHex: string;
  sigilPalette: 'cyan' | 'gold' | 'crimson' | 'violet';
  slots: Record<SpellSlot, SpellId | null>;
}

export interface GrimoireState {
  activeDeck: DeckId;
  decks: Record<DeckId, GrimoireDeck>;
}

export interface ActiveDeckSlotHud {
  slot: SpellSlot;
  spellId: SpellId | null;
  shortLabel: string;
  name: string;
  colorHex: string;
  equipped: boolean;
}

export interface ActiveGrimoireHud {
  activeDeck: DeckId;
  activeDeckName: string;
  activeDeckAccent: string;
  slots: Record<SpellSlot, ActiveDeckSlotHud>;
}
