import assert from 'node:assert/strict';
import test from 'node:test';
import { GrimoireManager } from '../src/spells/GrimoireManager.ts';
import { SPELL_LIST } from '../src/spells/SpellRegistry.ts';
import { GrimoireUI } from '../src/ui/GrimoireUI.ts';
import type { DeckId, GrimoireState, SpellSlot, SpellId } from '../src/spells/SpellTypes';

const KEY = 'hean_grimoire_v8';

function withStorage(saved: string | null, check: (storage: Map<string, string>) => void): void {
  const storage = new Map<string, string>();
  if (saved !== null) storage.set(KEY, saved);
  const windowDescriptor = Object.getOwnPropertyDescriptor(globalThis, 'window');
  Object.defineProperty(globalThis, 'window', { configurable: true, value: { localStorage: {
    getItem: (key: string) => storage.get(key) ?? null,
    setItem: (key: string, value: string) => storage.set(key, value),
  } } });
  try {
    check(storage);
  } finally {
    if (windowDescriptor) Object.defineProperty(globalThis, 'window', windowDescriptor);
    else Reflect.deleteProperty(globalThis, 'window');
  }
}

test('a fresh deck keeps the Beam; Royal Deluge is a manual Heavy choice', () => withStorage(null, storage => {
  const grimoire = new GrimoireManager();
  assert.equal(grimoire.getActiveDeckId(), 'A');
  assert.equal(grimoire.getActiveSlotSpellId('heavy'), 'giant_zoltraak_beam');
  assert.equal(grimoire.buildActiveHudSnapshot().slots.heavy.shortLabel, 'BEAM');
  assert.equal(grimoire.getActiveSlotSpellId('primary'), 'zoltraak_rapid');
  assert.equal(grimoire.getDeck('B').slots.heavy, 'dismantle');
  assert.equal(storage.has(KEY), false);
}));

test('saved Beam and empty slots are kept; Grimoire equip only changes the chosen Heavy', () => {
  const decks: Record<DeckId, { slots: Record<SpellSlot, SpellId | null> }> = {
    A: { slots: { primary: 'gate_of_babylon', heavy: 'giant_zoltraak_beam', signature: 'homing_zoltraak_barrage', utility: null } },
    B: { slots: { primary: 'cleave', heavy: null, signature: 'world_cutting_slash', utility: 'malevolent_shrine' } },
  };
  const saved = JSON.stringify({ activeDeck: 'B', decks });
  withStorage(saved, storage => {
    const grimoire = new GrimoireManager();
    assert.equal(grimoire.getActiveDeckId(), 'B');
    for (const id of ['A', 'B'] as const) assert.deepEqual(grimoire.getDeck(id).slots, decks[id].slots);
    assert.equal(storage.get(KEY), saved);
    assert.ok(grimoire.equipSpell(grimoire.getActiveDeckId(), 'royal_deluge'));
    const persisted = JSON.parse(storage.get(KEY)!) as GrimoireState;
    assert.deepEqual(persisted.decks.A.slots, decks.A.slots);
    assert.deepEqual(persisted.decks.B.slots, { ...decks.B.slots, heavy: 'royal_deluge' });
    assert.equal(persisted.activeDeck, 'B');
    const reopened = new GrimoireManager();
    assert.equal(reopened.getActiveSlotSpellId('heavy'), 'royal_deluge');
    assert.equal(reopened.buildActiveHudSnapshot().slots.heavy.shortLabel, 'DELUGE');
    assert.deepEqual(reopened.getDeck('A').slots, decks.A.slots);
  });
});

test('Enkidu is a manual Signature choice, persists in either deck, and leaves other slots unchanged', () => withStorage(null, storage => {
  const grimoire = new GrimoireManager();
  assert.equal(grimoire.getActiveSlotSpellId('signature'), 'homing_zoltraak_barrage');
  assert.equal(grimoire.getDeck('B').slots.signature, 'world_cutting_slash');
  const a = { ...grimoire.getDeck('A').slots };
  const b = { ...grimoire.getDeck('B').slots };
  assert.ok(grimoire.equipSpell('B', 'enkidu'));
  assert.ok(grimoire.setActiveDeck('B'));
  assert.equal(grimoire.buildActiveHudSnapshot().slots.signature.shortLabel, 'ENKIDU');
  const saved = JSON.parse(storage.get(KEY)!);
  assert.deepEqual(saved.decks.A.slots, a);
  assert.deepEqual(saved.decks.B.slots, { ...b, signature: 'enkidu' });
  assert.equal(new GrimoireManager().getActiveSlotSpellId('signature'), 'enkidu');
}));

test('Ea is opt-in Utility and round-trips without replacing either default Utility', () => withStorage(null, () => {
  const grimoire = new GrimoireManager();
  assert.equal(grimoire.getDeck('A').slots.utility, 'arcane_blink');
  assert.equal(grimoire.getDeck('B').slots.utility, 'malevolent_shrine');
  const b = { ...grimoire.getDeck('B').slots };
  assert.ok(grimoire.equipSpell('B', 'ea_enuma_elish'));
  assert.ok(grimoire.setActiveDeck('B'));
  const reopened = new GrimoireManager();
  const hud = reopened.buildActiveHudSnapshot();
  assert.equal(hud.slots.utility.shortLabel, 'EA');
  assert.equal(hud.slots.utility.spellId, 'ea_enuma_elish');
  assert.deepEqual(reopened.getDeck('B').slots, { ...b, utility: 'ea_enuma_elish' });
  assert.equal(reopened.getDeck('A').slots.utility, 'arcane_blink');
}));

test('Gojo techniques lead the Grimoire catalog in their intended slots', () => {
  assert.deepEqual(SPELL_LIST.slice(0, 3).map(spell => [spell.id, spell.slot]), [
    ['lapse_blue', 'primary'],
    ['reversal_red', 'heavy'],
    ['hollow_purple', 'signature'],
  ]);
});

test('the Grimoire renders all Gojo techniques in a featured section before deck setup, with no kit button', () => withStorage(null, () => {
  const container = {
    innerHTML: '',
    addEventListener: () => undefined,
  } as unknown as HTMLElement;
  new GrimoireUI(container, new GrimoireManager(), () => {}, () => {}, () => {});

  const gojoSection = container.innerHTML.indexOf('class="g-gojo-feature"');
  const deckSetup = container.innerHTML.indexOf('class="g-topbar"');
  assert.ok(gojoSection >= 0 && gojoSection < deckSetup, 'Gojo techniques should appear before the deck controls');
  for (const spellId of ['lapse_blue', 'reversal_red', 'hollow_purple']) {
    assert.match(container.innerHTML, new RegExp(`class="g-gojo-technique[^\"]*"[^>]*data-spell="${spellId}"`));
  }
  assert.doesNotMatch(container.innerHTML, /GOJO KIT|equip-gojo-kit/);
}));

test('one opt-in Jugon Signature persists, without replacing the other deck or other slots', () => withStorage(null, () => {
  const g = new GrimoireManager();
  const a = { ...g.getDeck('A').slots }, b = { ...g.getDeck('B').slots };
  assert.equal(a.signature, 'homing_zoltraak_barrage');
  assert.equal(b.signature, 'world_cutting_slash');
  assert.ok(g.equipSpell('A', 'cursed_speech'));
  assert.deepEqual(SPELL_LIST.filter(spell => spell.id === 'cursed_speech').map(spell => spell.slot), ['signature']);
  const reopened = new GrimoireManager();
  assert.deepEqual(reopened.getDeck('A').slots, { ...a, signature: 'cursed_speech' });
  assert.deepEqual(reopened.getDeck('B').slots, b);
  assert.equal(reopened.buildActiveHudSnapshot().slots.signature.shortLabel, 'JUGON');
}));
