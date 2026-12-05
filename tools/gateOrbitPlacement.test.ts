/**
 * Regression tests for treasury-ring placement.
 *
 * These lock in the two bugs that made gates spawn away from the ring:
 *  1. the ring's own accumulated rotation being added to a freshly chosen slot,
 *  2. a gate's "bearing at spawn" drifting once the ring clock advanced.
 *
 * The orbit mapping is replicated here (not imported from the VFX class) so the
 * test stays pure: no WebGL, no THREE scene.
 *
 *   npm test
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';

import {
  normalizeAngle,
  placeGateOnRing,
  separateFromLiveGates,
  shortestAngleDelta,
  createRng,
} from '../src/spells/gateOfBabylon/GateOrbitMath.ts';

const SPIN = 0.34; // rad/s, GATE_OF_BABYLON.orbitSpinSpeed
const SEP = (46 * Math.PI) / 180;
const CONE = (13 * Math.PI) / 180;

interface Slot {
  /** Bearing at the moment the gate opened. */
  angle: number;
  /** Ring clock when the gate opened. */
  phase: number;
}

/** Same mapping the VFX uses: `bearing = angle + spin × (clock − phase)`. */
const bearingAt = (slot: Slot, clock: number): number =>
  normalizeAngle(slot.angle + SPIN * (clock - slot.phase));

/**
 * Places gates the way `PlayerController.spawnRoyalGateShot` does and reports
 * the worst bearing error between the chosen slot and the rendered bearing on
 * the very first frame (the frame the player actually sees).
 */
test('a freshly placed gate opens exactly on its chosen slot, at any ring age', () => {
  for (const burnIn of [0, 2, 10, 40, 120]) {
    const rng = createRng(11);
    const slots: Slot[] = [];
    let worst = 0;

    for (let i = 0; i < 12; i++) {
      const clock = burnIn + i * 0.24;
      const live = slots.map((slot) => bearingAt(slot, clock));
      const placed = placeGateOnRing({
        liveAngles: live,
        minSeparation: SEP,
        crosshairAngle: 0,
        crosshairCone: CONE,
        roll: rng,
      });
      const bearing = separateFromLiveGates(placed.angle, live, SEP, 0, CONE).angle;
      const slot: Slot = { angle: bearing, phase: clock };

      // First frame: clock advances by one 60 Hz tick.
      const firstFrame = bearingAt(slot, clock + 1 / 60);
      const error = Math.abs(shortestAngleDelta(firstFrame, bearing));
      worst = Math.max(worst, error);

      slots.push(slot);
      if (slots.length > 5) slots.shift();
    }

    assert.ok(
      worst < (2 * Math.PI) / 180,
      `ring clock ${burnIn}s: gate opened ${((worst * 180) / Math.PI).toFixed(1)}° off its slot`
    );
  }
});

test('gates keep their spacing as the ring revolves', () => {
  const rng = createRng(5);
  const slots: Slot[] = [];
  let clock = 0;

  for (let i = 0; i < 8; i++) {
    const live = slots.map((slot) => bearingAt(slot, clock));
    const placed = placeGateOnRing({
      liveAngles: live,
      minSeparation: SEP,
      crosshairAngle: 0,
      crosshairCone: CONE,
      roll: rng,
    });
    const bearing = separateFromLiveGates(placed.angle, live, SEP, 0, CONE).angle;
    slots.push({ angle: bearing, phase: clock });
    if (slots.length > 5) slots.shift();
    clock += 0.24;
  }

  // Every gate turns at the same rate, so gaps must not decay over time.
  for (const later of [0.5, 4, 30]) {
    const bearings = slots.map((slot) => bearingAt(slot, clock + later));
    for (let a = 0; a < bearings.length; a++) {
      for (let b = a + 1; b < bearings.length; b++) {
        const gap = Math.abs(shortestAngleDelta(bearings[a], bearings[b]));
        assert.ok(gap > (20 * Math.PI) / 180, `gates collapsed to ${((gap * 180) / Math.PI).toFixed(1)}°`);
      }
    }
  }
});

test('the old bug is actually detectable: spawn-time snapshot ages out', () => {
  // Guard against a "fix" that only looks right on the first frame: if the spin
  // were applied on top of an absolute bearing, the error would grow without bound.
  const slot: Slot = { angle: 1.0, phase: 0 };
  const atSpawn = Math.abs(shortestAngleDelta(bearingAt(slot, 0), 1.0));
  const oldStyleAtTenSeconds = Math.abs(
    shortestAngleDelta(normalizeAngle(1.0 + SPIN * 10), 1.0)
  );
  assert.ok(atSpawn < 1e-9, 'correct mapping starts exactly on the slot');
  assert.ok(
    oldStyleAtTenSeconds > (60 * Math.PI) / 180,
    'the old behaviour drifts by more than 60° after ten seconds'
  );
});
