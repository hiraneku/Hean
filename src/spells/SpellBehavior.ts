import type { SpellId } from './SpellTypes.ts';

/**
 * Gameplay behaviors are registered independently from the visual catalog.
 * A new spell can reuse an existing behavior without changing combat dispatch.
 */
export type SpellBehavior =
  | 'rapid_lance'
  | 'royal_armory'
  | 'cleave'
  | 'beam_charge'
  | 'dismantle'
  | 'royal_deluge'
  | 'binding'
  | 'jugon'
  | 'homing_barrage'
  | 'fuga_arrow'
  | 'world_slash'
  | 'ea_beam'
  | 'arcane_blink'
  | 'smart_clap'
  | 'domain_amp'
  | 'air_step'
  | 'shrine_domain'
  | 'limitless_blue'
  | 'limitless_red'
  | 'limitless_purple'
  | 'star_primary'
  | 'star_hasta'
  | 'star_hasta_atrum'
  | 'star_flagellum'
  | 'star_flagellum_atrum'
  | 'star_conjunction';

/** The complete ID -> behavior registry. Keep every spell represented here. */
export const SPELL_BEHAVIORS: Record<SpellId, SpellBehavior> = {
  zoltraak_rapid: 'rapid_lance',
  gate_of_babylon: 'royal_armory',
  cleave: 'cleave',
  giant_zoltraak_beam: 'beam_charge',
  dismantle: 'dismantle',
  royal_deluge: 'royal_deluge',
  enkidu: 'binding',
  cursed_speech: 'jugon',
  homing_zoltraak_barrage: 'homing_barrage',
  fuga: 'fuga_arrow',
  world_cutting_slash: 'world_slash',
  ea_enuma_elish: 'ea_beam',
  arcane_blink: 'arcane_blink',
  boogie_woogie: 'smart_clap',
  rct_domain_amp: 'domain_amp',
  cursed_air_step: 'air_step',
  malevolent_shrine: 'shrine_domain',
  blue_lapse: 'limitless_blue',
  red_reversal: 'limitless_red',
  hollow_purple: 'limitless_purple',
  starlight_barrage: 'star_primary',
  quartile_hasta: 'star_hasta',
  quintile_atrum_hasta: 'star_hasta_atrum',
  quartile_flagellum: 'star_flagellum',
  quintile_atrum_flagellum: 'star_flagellum_atrum',
  star_conjunction: 'star_conjunction',
};

export function getSpellBehavior(id: SpellId | null | undefined): SpellBehavior | null {
  return id ? SPELL_BEHAVIORS[id] ?? null : null;
}

export function hasSpellBehavior(
  id: SpellId | null | undefined,
  behavior: SpellBehavior,
): boolean {
  return getSpellBehavior(id) === behavior;
}
