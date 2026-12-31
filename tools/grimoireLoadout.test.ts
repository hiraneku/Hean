import assert from 'node:assert/strict';
import test from 'node:test';
import { GrimoireManager } from '../src/spells/GrimoireManager.ts';
import { SPELL_LIST } from '../src/spells/SpellRegistry.ts';
import type { DeckId, GrimoireState, SpellSlot, SpellId } from '../src/spells/SpellTypes';

const KEY = 'hean_grimoire_v9';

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
  const decks: Record<'A' | 'B', { slots: Record<SpellSlot, SpellId | null> }> = {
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

test('HUD snapshot is cached between frames and rebuilt after any deck edit', () => withStorage(null, () => {
  const grimoire = new GrimoireManager();
  const first = grimoire.buildActiveHudSnapshot();
  assert.equal(grimoire.buildActiveHudSnapshot(), first, 'the per-frame HUD read must not allocate');
  assert.ok(grimoire.equipSpell('A', 'royal_deluge'));
  const second = grimoire.buildActiveHudSnapshot();
  assert.notEqual(second, first);
  assert.equal(second.slots.heavy.shortLabel, 'DELUGE');
  assert.equal(grimoire.buildActiveHudSnapshot(), second);
  assert.equal(grimoire.swapActiveDeck(), 'B');
  assert.equal(grimoire.buildActiveHudSnapshot().activeDeck, 'B');
  assert.notEqual(grimoire.buildActiveHudSnapshot(), second);
}));

test('Deck C carries the full Limitless family and quick-swap cycles A → B → C → D → A', () => withStorage(null, () => {
  const grimoire = new GrimoireManager();
  const c = grimoire.getDeck('C');
  assert.equal(c.slots.primary, 'blue_lapse');
  assert.equal(c.slots.heavy, 'red_reversal');
  assert.equal(c.slots.signature, 'hollow_purple');
  assert.equal(c.slots.utility, 'arcane_blink');
  assert.equal(c.name, 'DECK C · LIMITLESS');
  assert.equal(grimoire.getActiveDeckId(), 'A');
  assert.equal(grimoire.swapActiveDeck(), 'B');
  assert.equal(grimoire.swapActiveDeck(), 'C');
  assert.equal(grimoire.swapActiveDeck(), 'D');
  assert.equal(grimoire.swapActiveDeck(), 'A');
  assert.equal(grimoire.getDeck('B').slots.primary, 'cleave');
  // Deck D carries Yuno's Star Magic family.
  const d = grimoire.getDeck('D');
  assert.equal(d.slots.primary, 'starlight_barrage');
  assert.equal(d.slots.heavy, 'quartile_hasta');
  assert.equal(d.slots.signature, 'quartile_flagellum');
  assert.equal(d.slots.utility, 'star_conjunction');
}));

test('the catalog exposes Blue, Red and Purple in their signature slots', () => {
  assert.equal(SPELL_LIST.length, 26);
  for (const [id, slot] of [
    ['blue_lapse', 'primary'],
    ['red_reversal', 'heavy'],
    ['hollow_purple', 'signature'],
  ] as const) {
    const spell = SPELL_LIST.find((entry) => entry.id === id);
    assert.ok(spell, `${id} missing from SPELL_LIST`);
    assert.equal(spell!.slot, slot);
    assert.equal(spell!.guide.mechanics.length >= 3, true);
  }
});

function memoryStorage(seed: Record<string, string> = {}) {
  const values = new Map(Object.entries(seed));
  return {
    values,
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => values.set(key, value),
  };
}

test('legacy v8 loadouts migrate to v9 without deleting the legacy save', () => {
  const legacy = JSON.stringify({
    activeDeck: 'B',
    decks: {
      A: { slots: { primary: 'gate_of_babylon', heavy: null } },
      B: { slots: { signature: 'enkidu' } },
    },
  });
  const storage = memoryStorage({ hean_grimoire_v8: legacy });
  const grimoire = new GrimoireManager(storage);
  assert.equal(grimoire.getActiveDeckId(), 'B');
  assert.equal(grimoire.getDeck('A').slots.primary, 'gate_of_babylon');
  assert.equal(grimoire.getDeck('A').slots.heavy, null);
  assert.equal(grimoire.getDeck('B').slots.signature, 'enkidu');
  assert.equal(grimoire.getDeck('C').slots.primary, 'blue_lapse');
  assert.equal(storage.values.get('hean_grimoire_v8'), legacy);
  assert.equal(JSON.parse(storage.values.get(KEY)!).activeDeck, 'B');
});

test('a corrupt current save falls back to a valid legacy save', () => {
  const legacy = JSON.stringify({ activeDeck: 'C', decks: { A: { slots: { utility: null } } } });
  const storage = memoryStorage({ [KEY]: '{broken', hean_grimoire_v8: legacy });
  const grimoire = new GrimoireManager(storage);
  assert.equal(grimoire.getActiveDeckId(), 'C');
  assert.equal(grimoire.getDeck('A').slots.utility, null);
  assert.ok(storage.values.has(KEY));
});

test('invalid slot targets and blocked storage cannot corrupt or prevent editing', () => {
  const storage = memoryStorage();
  const grimoire = new GrimoireManager(storage);
  const before = { ...grimoire.getDeck('A').slots };
  assert.equal(grimoire.equipSpell('A', 'royal_deluge', 'primary'), false);
  assert.equal(grimoire.clearSlot('A', 'invalid' as SpellSlot), false);
  assert.deepEqual(grimoire.getDeck('A').slots, before);

  const blocked = new GrimoireManager({
    getItem: () => { throw new Error('blocked'); },
    setItem: () => { throw new Error('blocked'); },
  });
  assert.doesNotThrow(() => blocked.equipSpell('A', 'royal_deluge'));
  assert.equal(blocked.getDeck('A').slots.heavy, 'royal_deluge');
});
