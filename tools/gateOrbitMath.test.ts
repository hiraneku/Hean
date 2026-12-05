/**
 * Node built-in test runner for the pure Gate of Babylon math.
 * Zero dependencies: relies on Node 22's TypeScript type stripping.
 *
 *   npm test
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';

import {
  avoidCrosshairCone,
  buildCascadeFormation,
  buildFanFormation,
  createRng,
  createShuffleBag,
  occlusionOpacity,
  sampleOrbitAngle,
  shortestAngleDelta,
  surroundBonus,
  tiltGateNormal,
  treasuryBurstDamage,
} from '../src/spells/gateOfBabylon/GateOrbitMath.ts';
import { ROYAL_VARIANT_ORDER, ROYAL_VARIANT_SPECS } from '../src/spells/gateOfBabylon/GateOfBabylonConfig.ts';

test('sampleOrbitAngle stays inside the requested arc', () => {
  const rng = createRng(7);
  for (let i = 0; i < 500; i++) {
    const angle = sampleOrbitAngle({ baseAngle: 0.3, arcHalf: 0.5, rollAngle: rng() });
    assert.ok(Math.abs(shortestAngleDelta(0.3, angle)) <= 0.5 + 1e-9);
  }
  // Full orbit wrap never escapes (-π, π]
  for (let i = 0; i < 500; i++) {
    const angle = sampleOrbitAngle({ baseAngle: 3.1, arcHalf: Math.PI, rollAngle: rng() });
    assert.ok(angle > -Math.PI - 1e-9 && angle <= Math.PI + 1e-9);
  }
});

test('avoidCrosshairCone pushes gates out of the aim cone', () => {
  const rng = createRng(99);
  const cone = (12 * Math.PI) / 180;
  for (let i = 0; i < 200; i++) {
    const angle = avoidCrosshairCone(0, Math.PI, 0, cone, rng);
    assert.ok(Math.abs(shortestAngleDelta(0, angle)) > cone);
  }
});

test('shuffle bag covers every variant before repeating the fullest one', () => {
  const rng = createRng(1234);
  const draw = createShuffleBag(
    ROYAL_VARIANT_ORDER.map((id) => ({ id, weight: ROYAL_VARIANT_SPECS[id].weight })),
    rng
  );
  const seen = new Map<string, number>();
  const total = 10000;
  for (let i = 0; i < total; i++) {
    const v = draw();
    seen.set(v, (seen.get(v) ?? 0) + 1);
  }
  for (const id of ROYAL_VARIANT_ORDER) {
    assert.ok((seen.get(id) ?? 0) > 0, `variant ${id} should appear`);
  }
  // Split into windows and confirm rolling variability (not a fixed cycle).
  const windowed = new Set<string>();
  const draw2 = createShuffleBag(
    ROYAL_VARIANT_ORDER.map((id) => ({ id, weight: ROYAL_VARIANT_SPECS[id].weight })),
    createRng(77)
  );
  for (let w = 0; w < 40; w++) {
    const window: string[] = [];
    for (let i = 0; i < 6; i++) window.push(draw2());
    windowed.add(window.join(','));
  }
  assert.ok(windowed.size > 30, 'windows should look varied');
});

test('shuffle bag is deterministic for a fixed seed', () => {
  const make = () =>
    createShuffleBag(
      ROYAL_VARIANT_ORDER.map((id) => ({ id, weight: ROYAL_VARIANT_SPECS[id].weight })),
      createRng(5)
    );
  const a = make();
  const b = make();
  for (let i = 0; i < 50; i++) assert.equal(a(), b());
});

test('cascade formation converges and keeps the first gate at t=0', () => {
  const cascade = buildCascadeFormation(4, 0.055);
  assert.equal(cascade.length, 4);
  assert.equal(cascade[0].delay, 0);
  for (const shot of cascade) {
    assert.equal(shot.converge, 1);
    assert.ok(shot.delay >= 0 && shot.delay < 0.3);
    assert.ok(shot.scaleMultiplier > 0.5 && shot.scaleMultiplier < 1.5);
  }
  for (let i = 1; i < cascade.length; i++) {
    assert.ok(cascade[i].delay > cascade[i - 1].delay);
  }
});

test('fan formation brackets the aim line symmetrically', () => {
  const fan = buildFanFormation(3, 20);
  assert.equal(fan.length, 3);
  assert.ok(Math.abs(fan[0].angleOffset + fan[2].angleOffset) < 1e-9);
  assert.ok(Math.abs(fan[1].angleOffset) < 1e-9);
  for (const shot of fan) assert.ok(shot.converge < 1);
});

test('tiltGateNormal blends toward the camera and stays normalised', () => {
  const launch = { x: 0, y: 0, z: 1 };
  const cam = { x: 1, y: 0, z: 0 };
  const tilted = tiltGateNormal(launch, cam, 0.25);
  const len = Math.hypot(tilted.x, tilted.y, tilted.z);
  assert.ok(Math.abs(len - 1) < 1e-9);
  assert.ok(tilted.x > 0 && tilted.x < 0.4);
  assert.ok(tilted.z > 0.7);

  const none = tiltGateNormal(launch, cam, 0);
  assert.deepEqual(none, launch);
});

test('surround bonus grows with live gates and respects the cap', () => {
  assert.equal(surroundBonus(0, 0.045, 3, 0.18), 0);
  assert.ok(Math.abs(surroundBonus(1, 0.045, 3, 0.18) - 0.045) < 1e-9);
  assert.ok(Math.abs(surroundBonus(3, 0.045, 3, 0.18) - 0.135) < 1e-9);
  assert.ok(Math.abs(surroundBonus(5, 0.045, 3, 0.18) - 0.135) < 1e-9);
  assert.ok(Math.abs(surroundBonus(10, 0.045, 3, 0.1) - 0.1) < 1e-9);
});

test('treasury only detonates at the cap', () => {
  assert.equal(treasuryBurstDamage(5, 6, 34), null);
  assert.equal(treasuryBurstDamage(6, 6, 34), 34);
});

test('occlusion dims blocked portals only', () => {
  assert.equal(occlusionOpacity(true, 0.34), 0.34);
  assert.equal(occlusionOpacity(false, 0.34), 1);
});
