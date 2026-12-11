export type SpellSlot = 'primary' | 'heavy' | 'signature' | 'utility';

export type DeckId = 'A' | 'B' | 'C';

/** Cycle order for the grimoire quick-swap and deck tabs. */
export const DECK_ORDER: readonly DeckId[] = ['A', 'B', 'C'] as const;

/**
 * Modular registry of implemented spell IDs.
 * Adding future spells only requires registering a new ID here + in SpellRegistry + its cast behavior!
 */
export type SpellId =
  | 'zoltraak_rapid'
  | 'gate_of_babylon'
  | 'cleave'
  | 'giant_zoltraak_beam'
  | 'dismantle'
  | 'royal_deluge'
  | 'enkidu'
  | 'cursed_speech'
  | 'homing_zoltraak_barrage'
  | 'fuga'
  | 'world_cutting_slash'
  | 'ea_enuma_elish'
  | 'arcane_blink'
  | 'boogie_woogie'
  | 'rct_domain_amp'
  | 'cursed_air_step'
  | 'malevolent_shrine'
  | 'blue_lapse'
  | 'red_reversal'
  | 'hollow_purple';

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
    | 'purple';
  stats: SpellStats;
  summary: string;
  guide: SpellGuide;
}

export interface GrimoireDeck {
  id: DeckId;
  name: string;
  subtitle: string;
  accentHex: string;
  sigilPalette: 'cyan' | 'violet';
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
