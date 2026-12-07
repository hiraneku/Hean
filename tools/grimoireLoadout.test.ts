import assert from 'node:assert/strict';
import test from 'node:test';
import { GrimoireManager } from '../src/spells/GrimoireManager.ts';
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

test('a new duel has Royal Deluge on Heavy without replacing any Primary or Deck B defaults', () => withStorage(null, storage => {
  const grimoire = new GrimoireManager();
  assert.equal(grimoire.getActiveDeckId(), 'A');
  assert.equal(grimoire.getActiveSlotSpellId('heavy'), 'royal_deluge');
  assert.equal(grimoire.buildActiveHudSnapshot().slots.heavy.shortLabel, 'DELUGE');
  assert.equal(grimoire.getActiveSlotSpellId('primary'), 'zoltraak_rapid');
  assert.equal(grimoire.getDeck('B').slots.heavy, 'dismantle');
  assert.equal(storage.has(KEY), false);
}));

test('saved Beam and empty slots are kept; explicit menu equip only changes the active Heavy', () => {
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
    assert.equal(new GrimoireManager().getActiveSlotSpellId('heavy'), 'royal_deluge');
  });
});
