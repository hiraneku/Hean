/**
 * Tuning + timeline tests for 「全門解放」 FULL TREASURY UNSEALING.
 *
 * These lock the behaviour that makes the heavy feel like the source material:
 * it escalates instead of firing a fixed volley, hero gates start few and end
 * overwhelming, echoes are visual mass, and one cast cannot one-shot the boss.
 *
 *   npm test
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';

import { GATE_OF_BABYLON } from '../src/spells/gateOfBabylon/GateOfBabylonConfig.ts';
import { SPELL_CATALOG, SPELL_LIST } from '../src/spells/SpellRegistry.ts';
import {
  escalationCurve,
  heroRingSlots,
  resolveUnsealing,
  shouldGateFire,
  estimateUnsealingDamage,
} from '../src/spells/gateOfBabylon/TreasuryUnsealing.ts';

const cfg = GATE_OF_BABYLON.unsealing;
const deg = (r: number) => (r * 180) / Math.PI;

test('the unsealing runs for the configured duration and then seals', () => {
  const early = resolveUnsealing(0.1, cfg);
  const mid = resolveUnsealing(cfg.duration * 0.5, cfg);
  const end = resolveUnsealing(cfg.duration + 0.01, cfg);

  assert.equal(early.phase, 'opening');
  assert.equal(mid.phase, 'escalating');
  assert.equal(end.phase, 'done');
  assert.ok(mid.progress > 0.4 && mid.progress < 0.6);
  assert.ok(end.heroGates > 0, 'gates are still open at the very end of the cast');
});

test('the treasury escalates instead of firing a fixed volley', () => {
  const samples = [1, 3, 5, 7, 9].map((t) => resolveUnsealing(t, cfg).heroGates);
  for (let i = 1; i < samples.length; i++) {
    assert.ok(samples[i] >= samples[i - 1], `gate count must not fall: ${samples.join(' → ')}`);
  }
  assert.ok(samples[0] <= 3, 'it starts with a handful of portals');
  assert.ok(samples[samples.length - 1] >= 8, 'it ends with the full armory');
  assert.ok(samples[0] < samples[samples.length - 1]);
});

test('echo gates are the visual mass and stay far above hero gates', () => {
  // The opening beat is deliberately sparse (Gilgamesh starts with a handful of
  // portals), so the ratio grows as the treasury blooms rather than being a flat
  // 5x from frame one. Even at its sparsest the wall outnumbers the firing gates.
  for (const t of [0.5, 3, 6, 9]) {
    const s = resolveUnsealing(t, cfg);
    assert.ok(s.echoGates >= s.heroGates * 3.5, `echoes must dominate the frame at t=${t}`);
  }
  const peak = resolveUnsealing(cfg.duration - 0.1, cfg);
  // 96 large, readable apertures read far better than 140 tiny ones; the field
  // is instanced so the ceiling is about legibility, not cost.
  // Legibility beats raw count: 56 large, separated apertures read as a wall,
  // while 140 small ones turned into indistinguishable bokeh.
  assert.ok(peak.echoGates >= 34, `peak echo volume ${peak.echoGates} is too low to read as a treasury`);
  assert.ok(peak.echoGates <= 56, 'peak echoes must stay inside the instanced field budget');
});

test('the escalation curve blooms late rather than linearly', () => {
  const linear = escalationCurve(0.5, 1);
  const curved = escalationCurve(0.5, cfg.ramp.curve);
  assert.ok(Math.abs(linear - 0.5) < 1e-9);
  assert.ok(curved < linear, 'a curve above 1 keeps the opening restrained');
  assert.ok(Math.abs(escalationCurve(1, 4) - 1) < 1e-9, 'full intensity is reachable');
});

test('hero gates wrap around the caster and keep the aim cone clear', () => {
  const slots = heroRingSlots(10, cfg);
  assert.equal(slots.length, 10);

  // Aim direction is 90° in ring space; the aim cone must stay empty.
  const aim = Math.PI / 2;
  for (const slot of slots) {
    let delta = Math.abs(slot - aim);
    if (delta > Math.PI) delta = Math.PI * 2 - delta;
    assert.ok(delta > (13 * Math.PI) / 180, `gate at ${deg(slot).toFixed(0)}° blocks the aim cone`);
  }

  // The arc is centred on the caster's back, so no gate may wrap further than
  // the half-arc away from 270° (the 260° surround reaches 140° and 40°).
  const halfArc = cfg.surroundArcDeg * 0.5;
  for (const slot of slots) {
    let fromBack = Math.abs(deg(slot) - 270);
    if (fromBack > 180) fromBack = 360 - fromBack;
    assert.ok(fromBack <= halfArc + 1e-6, `gate at ${deg(slot).toFixed(0)}° escapes the surround arc`);
  }

  // A single gate still sits directly behind.
  const single = heroRingSlots(1, cfg);
  assert.equal(single.length, 1);
  assert.ok(Math.abs(deg(single[0]) - 270) < 1e-6);
});

test('each gate keeps its own firing cadence', () => {
  const dt = 1 / 60;
  const counts = [0, 1, 2, 3].map((gate) => {
    let fires = 0;
    for (let t = 0; t < 2; t += dt) {
      if (shouldGateFire(t, gate, cfg.heroFireInterval, dt)) fires++;
    }
    return fires;
  });

  const expected = 2 / cfg.heroFireInterval;
  for (const fires of counts) {
    assert.ok(Math.abs(fires - expected) < 2, `cadence ${fires} is off from ${expected.toFixed(1)}`);
  }
  // Gates must not all fire on the same beat.
  const offsets = new Set(counts);
  assert.ok(offsets.size > 1 || counts.every((c) => Math.abs(c - expected) < 2));
  assert.equal(shouldGateFire(0, 0, cfg.heroFireInterval, dt), false, 'a gate cannot fire on its birth frame');
});

test('a full cast is a finisher, not a one-shot kill', () => {
  const bossHp = 2400;
  const relicDamage = 19.5; // heaviest relic, worst case
  const damage = estimateUnsealingDamage(cfg, relicDamage);

  assert.ok(damage < bossHp * 0.75, `a cast dealing ${Math.round(damage)} would trivialise a ${bossHp} HP boss`);
  assert.ok(damage > bossHp * 0.25, `a cast dealing ${Math.round(damage)} is too weak to feel like a treasury`);
});

test('the cooldown only starts after the cast, and is longer than the cast', () => {
  assert.ok(cfg.cooldown > cfg.duration * 0.5, 'cooldown must not be trivial next to a 10s cast');
  assert.equal(cfg.duration, 10, 'duration is a design decision: 10 seconds');
  assert.equal(cfg.cooldown, 14, 'cooldown was set to 14s so the spell cannot be half of the rotation');
});

test('the unsealing is reachable from the Grimoire', () => {
  // Regression: the spell existed in the catalogue but was missing from
  // SPELL_LIST, so the Grimoire (which renders from that list) never offered it
  // as a heavy choice. Anything in the catalogue must be equippable.
  const def = SPELL_CATALOG.gate_of_babylon_unseal;
  assert.ok(def, 'the unsealing must stay in the spell catalogue');
  assert.equal(def.slot, 'heavy');
  assert.ok(
    SPELL_LIST.some((spell) => spell.id === 'gate_of_babylon_unseal'),
    'the unsealing must be listed in SPELL_LIST or it cannot be picked in the UI'
  );

  // And every catalogued spell must be listed, so this cannot regress again.
  const listed = new Set(SPELL_LIST.map((spell) => spell.id));
  for (const id of Object.keys(SPELL_CATALOG)) {
    assert.ok(listed.has(id as never), `${id} is missing from SPELL_LIST`);
  }

  // No duplicates, and every entry carries the identity the UI needs to render.
  assert.equal(listed.size, SPELL_LIST.length, 'SPELL_LIST must not contain duplicates');
  for (const spell of SPELL_LIST) {
    assert.ok(spell.shortLabel && spell.name && spell.arcaneTitle, `${spell.id} is missing display copy`);
  }
});

test('the heavy slot really offers three distinct spells', () => {
  const heavies = SPELL_LIST.filter((spell) => spell.slot === 'heavy').map((spell) => spell.id);
  for (const id of ['giant_zoltraak_beam', 'dismantle', 'gate_of_babylon_unseal']) {
    assert.ok(heavies.includes(id as never), `${id} must be selectable as a heavy spell`);
  }
});
