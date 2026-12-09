import assert from 'node:assert/strict';
import test from 'node:test';
import { JUGON_NAME_LIMIT, JUGON_SLOT_KEYS, JUGON_STORAGE_KEY, JugonDeck, jugonRepeat } from '../src/spells/JugonDeck.ts';
import { SPEECH_STARTERS } from '../src/spells/CursedSpeechConfig.ts';

function storage(seed: Record<string, string> = {}) {
  const values = new Map(Object.entries(seed));
  return {
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => values.set(key, value),
  };
}

test('Jugon defaults preserve the old 4–7 layout in J1 and offer a separate J2', () => {
  const deck = new JugonDeck(null);
  assert.deepEqual(JUGON_SLOT_KEYS, [4, 5, 6, 7]);
  assert.equal(deck.getActivePreset().id, 'J1');
  assert.deepEqual(deck.getActivePreset().slots, SPEECH_STARTERS);
  assert.equal(jugonRepeat(deck.getActivePreset()), 'dont_move');
  assert.equal(deck.swap(), 'J2');
  assert.equal(jugonRepeat(deck.getActivePreset()), 'run_away');
  assert.deepEqual([...deck.getActivePreset().slots].sort(), [...SPEECH_STARTERS].sort());
  assert.notDeepEqual(deck.getActivePreset().slots, deck.getPreset('J1').slots);
});

test('editing swaps existing titah without duplicates, activating, or changing the other preset', () => {
  const deck = new JugonDeck(null);
  const initial = deck.getActivePreset();
  assert.equal(deck.assign('J2', 0, 'run_away'), null);
  assert.deepEqual(deck.assign('J2', 0, 'sleep'), { replaced: 'run_away', swappedWith: 1 });
  assert.deepEqual(deck.getPreset('J2').slots, ['sleep', 'run_away', 'stop', 'dont_move']);
  assert.equal(deck.getActivePreset(), initial);
  assert.equal(deck.getPreset('J2').lastCast, null);
  assert.equal(jugonRepeat(deck.getPreset('J2')), 'sleep', 'no cast yet: read the new first slot');
  deck.activate('J2');
  deck.rememberCast('stop');
  deck.assign('J2', 0, 'stop');
  assert.equal(jugonRepeat(deck.getActivePreset()), 'stop', 'repeat follows the word, not its old slot');
  deck.swap();
  assert.equal(deck.getActivePreset(), initial);
});

test('preset names, layouts, activation and per-preset repeat survive reload without touching A/B', () => {
  const legacy = '{"activeDeck":"B"}';
  const memory = storage({ hean_grimoire_v8: legacy });
  const deck = new JugonDeck(memory);
  deck.rename('J2', '  Taktik   Jarak  ');
  deck.assign('J1', 2, 'run_away');
  deck.rememberCast('run_away');
  deck.activate('J2');
  deck.rememberCast('sleep');
  const restored = new JugonDeck(memory);
  assert.deepEqual(restored.getActivePreset(), deck.getActivePreset());
  assert.equal(restored.getActivePreset().name, 'Taktik Jarak');
  assert.equal(jugonRepeat(restored.getActivePreset()), 'sleep');
  restored.swap();
  assert.deepEqual(restored.getActivePreset().slots, ['dont_move', 'stop', 'run_away', 'sleep']);
  assert.equal(jugonRepeat(restored.getActivePreset()), 'run_away');
  assert.equal(memory.getItem('hean_grimoire_v8'), legacy);
});

test('stale or partial saves recover per slot and cannot restore a hidden or invalid repeat', () => {
  const memory = storage({ [JUGON_STORAGE_KEY]: JSON.stringify({
    active: 'X', presets: {
      J1: { id: 'J2', name: '\t ', slots: ['stop', 'removed', 'stop', 'dont_move', 'sleep'], lastCast: 'removed' },
      J2: { name: 'X'.repeat(100), slots: null, lastCast: 'constructor' },
    },
  }) });
  const deck = new JugonDeck(memory);
  assert.equal(deck.getActivePreset().id, 'J1');
  assert.equal(deck.getActivePreset().name, 'Kontrol');
  assert.deepEqual(deck.getActivePreset().slots, ['stop', 'sleep', 'run_away', 'dont_move']);
  assert.equal(deck.getActivePreset().lastCast, null);
  assert.equal(jugonRepeat(deck.getActivePreset()), 'stop');
  assert.equal(deck.getPreset('J2').name.length, JUGON_NAME_LIMIT);
  assert.equal(jugonRepeat(deck.getPreset('J2')), 'run_away');
  memory.setItem(JUGON_STORAGE_KEY, '{broken');
  assert.deepEqual(new JugonDeck(memory).getActivePreset().slots, SPEECH_STARTERS);
});

test('blocked storage does not prevent editing and switching locally', () => {
  const unavailable = () => { throw new Error('Storage disabled'); };
  const deck = new JugonDeck({ getItem: unavailable, setItem: unavailable });
  assert.equal(deck.swap(), 'J2');
  assert.equal(deck.rename('J2', 'Angin'), true);
  deck.assign('J2', 0, 'stop');
  assert.equal(deck.getActivePreset().name, 'Angin');
  assert.equal(jugonRepeat(deck.getActivePreset()), 'stop');
});

test('new catalogue words replace one slot without modifying the other preset or restoring stale repeat', () => {
  const memory = storage();
  const old = new JugonDeck(memory);
  old.rememberCast('dont_move');
  const unchanged = old.getPreset('J2');
  const deck = new JugonDeck(memory);
  assert.deepEqual(deck.getActivePreset().slots, SPEECH_STARTERS);
  assert.deepEqual(deck.assign('J1', 0, 'crush'), { replaced: 'dont_move', swappedWith: null });
  assert.equal(deck.getActivePreset().lastCast, null);
  deck.assign('J1', 2, 'silence');
  assert.deepEqual(deck.assign('J1', 1, 'crush'), { replaced: 'stop', swappedWith: 0 });
  deck.rememberCast('silence');
  assert.deepEqual(deck.getPreset('J2'), unchanged);
  const restored = new JugonDeck(memory);
  assert.deepEqual(restored.getActivePreset().slots, ['stop', 'crush', 'silence', 'run_away']);
  assert.equal(jugonRepeat(restored.getActivePreset()), 'silence');
});

test('the three utility words are configurable and persist in both Jugon presets', () => {
  const memory = storage();
  const deck = new JugonDeck(memory);
  const words = ['break', 'return', 'scatter'] as const;
  words.forEach((word, i) => deck.assign('J1', i as 0 | 1 | 2, word));
  deck.assign('J2', 0, 'scatter');
  deck.activate('J1');
  deck.rememberCast('return');
  const restored = new JugonDeck(memory);
  assert.deepEqual(restored.getActivePreset().slots, [...words, 'run_away']);
  assert.equal(jugonRepeat(restored.getActivePreset()), 'return');
  restored.swap();
  assert.equal(jugonRepeat(restored.getActivePreset()), 'scatter');
});

test('Weaken, Die, Erase, and Freeze Time are configurable and persist cleanly across Jugon presets', () => {
  const memory = storage();
  const deck = new JugonDeck(memory);
  const words = ['weaken', 'die', 'erase', 'freeze_time'] as const;
  words.forEach((word, i) => deck.assign('J2', i as 0 | 1 | 2 | 3, word));
  deck.activate('J2');
  deck.rememberCast('freeze_time');
  const restored = new JugonDeck(memory);
  assert.deepEqual(restored.getActivePreset().slots, [...words]);
  assert.equal(jugonRepeat(restored.getActivePreset()), 'freeze_time');
});

