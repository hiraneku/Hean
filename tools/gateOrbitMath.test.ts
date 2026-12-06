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
  applyEase,
  buildOrbitRing,
  buildRevealTimeline,
  placeGateOnRing,
  normalizeAngle,
  resolveCrowding,
  resolveRevealStage,
  separateFromLiveGates,
  sampleRevealPose,
  spreadAcrossFreeArc,
  stageProgress,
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

// ---------------------------------------------------------------------------
// Cinematic choreography
// ---------------------------------------------------------------------------

const TIMELINE = buildRevealTimeline({ start: 0.1, drawIn: 0.2, peekHold: 0.13, windUp: 0.09, snap: 0.05 });
const POSE_CFG = {
  revealDistance: 0.58,
  peekDistance: 0.12,
  windUpPullback: 0.11,
  hoverAmplitude: 0.03,
  peekTilt: 0.1,
  releaseDistance: 0.16,
};

test('reveal timeline advances monotonically and ends after the snap', () => {
  assert.ok(TIMELINE.start <= TIMELINE.drawnStart);
  assert.ok(TIMELINE.drawnStart < TIMELINE.peekStart);
  assert.ok(TIMELINE.peekStart < TIMELINE.windupStart);
  assert.ok(TIMELINE.windupStart < TIMELINE.snapStart);
  assert.ok(TIMELINE.snapStart < TIMELINE.launchAt);
  // 0.1 start + 0.2 draw + 0.13 peek + 0.09 windup + 0.05 snap = 0.57
  assert.ok(Math.abs(TIMELINE.launchAt - 0.57) < 1e-9);
});

test('reveal stages resolve in the cinematic order', () => {
  assert.equal(resolveRevealStage(0.05, TIMELINE), 'hidden');
  assert.equal(resolveRevealStage(0.15, TIMELINE), 'drawn');
  assert.equal(resolveRevealStage(0.4, TIMELINE), 'peek');
  assert.equal(resolveRevealStage(0.47, TIMELINE), 'windup');
  assert.equal(resolveRevealStage(0.54, TIMELINE), 'snap');
  assert.equal(resolveRevealStage(0.6, TIMELINE), 'flight');
});

test('the relic starts hidden, holds on display, then launches forward', () => {
  const hidden = sampleRevealPose(0.05, TIMELINE, POSE_CFG);
  assert.equal(hidden.visible, false);
  assert.ok(hidden.distance < 0);

  const drawn = sampleRevealPose(0.3, TIMELINE, POSE_CFG);
  assert.equal(drawn.visible, true);
  assert.ok(drawn.distance > 0 && drawn.distance < POSE_CFG.peekDistance + 0.01);

  // Peek hovers close to the gate; wind-up pulls back; snap punches forward.
  let minPeek = Infinity;
  let maxPeek = -Infinity;
  for (let t = 0.31; t < 0.43; t += 0.01) {
    const d = sampleRevealPose(t, TIMELINE, POSE_CFG).distance;
    minPeek = Math.min(minPeek, d);
    maxPeek = Math.max(maxPeek, d);
  }
  assert.ok(minPeek > 0.05 && maxPeek < 0.3, 'peek stays near the aperture');

  const windupEnd = sampleRevealPose(TIMELINE.snapStart - 0.001, TIMELINE, POSE_CFG);
  assert.ok(windupEnd.distance < minPeek + 0.02, 'wind-up retreats');

  const snap = sampleRevealPose(TIMELINE.launchAt - 0.001, TIMELINE, POSE_CFG);
  // The last animation frame lands within a centimetre of the physics release
  // point, so the hand-off to flight is visually seamless.
  assert.ok(Math.abs(snap.distance - POSE_CFG.releaseDistance) < 0.02, 'hands off near releaseDistance');
  assert.ok(snap.distance > windupEnd.distance, 'snap accelerates forward');
});

test('easing helpers stay bounded and monotonic where expected', () => {
  for (const ease of ['linear', 'easeOutCubic', 'easeInCubic', 'easeInOutSine'] as const) {
    const a = applyEase(ease, 0.25);
    const b = applyEase(ease, 0.75);
    assert.ok(a >= 0 && a <= 1);
    assert.ok(b >= 0 && b <= 1);
    assert.ok(b > a, `${ease} should increase`);
  }
  // Back overshoots on purpose but is clamped at the endpoints.
  assert.ok(Math.abs(applyEase('easeOutBack', 0)) < 1e-9);
  assert.ok(Math.abs(applyEase('easeOutBack', 1) - 1) < 1e-9);
  assert.equal(stageProgress(0.5, 0.2, 0.6), 0.75);
  assert.equal(stageProgress(0.1, 0.2, 0.6), 0);
  assert.equal(stageProgress(0.9, 0.2, 0.6), 1);
});

test('placeGateOnRing keeps gates apart and never in the crosshair cone', () => {
  const rng = createRng(4242);
  const live: number[] = [];
  const cone = (13 * Math.PI) / 180;
  const sep = (46 * Math.PI) / 180;
  for (let i = 0; i < 40; i++) {
    const { angle } = placeGateOnRing({
      liveAngles: live,
      minSeparation: sep,
      crosshairAngle: 0,
      crosshairCone: cone,
      roll: rng,
    });
    assert.ok(Math.abs(shortestAngleDelta(0, angle)) > cone, 'outside aim cone');
    // Separation is guaranteed while the ring still has room; once it is
    // genuinely full the placement degrades to the widest gap, never a stack.
    for (const other of live) {
      assert.ok(
        Math.abs(shortestAngleDelta(angle, other)) >= Math.min(sep, (20 * Math.PI) / 180),
        'never stacks onto another gate'
      );
    }
    live.push(angle);
    if (live.length > 5) live.shift();
  }
});

test('a dense ring still never spawns two gates on the same spot', () => {
  const rng = createRng(9001);
  const live: number[] = [];
  const cone = (13 * Math.PI) / 180;
  const sep = (46 * Math.PI) / 180;
  let closest = Math.PI;
  for (let i = 0; i < 500; i++) {
    const { angle } = placeGateOnRing({
      liveAngles: live,
      minSeparation: sep,
      crosshairAngle: 0,
      crosshairCone: cone,
      roll: rng,
    });
    for (const other of live) {
      closest = Math.min(closest, Math.abs(shortestAngleDelta(angle, other)));
    }
    live.push(angle);
    if (live.length > 5) live.shift();
  }
  assert.ok(closest > (25 * Math.PI) / 180, `closest gates ${((closest * 180) / Math.PI).toFixed(1)}deg apart`);
});

test('formation slots spread across the free arc instead of stacking', () => {
  const cone = (13 * Math.PI) / 180;
  const live = [0.5, 2.4, -1.9];
  const slots = spreadAcrossFreeArc(live, 0, cone, 4);
  assert.equal(slots.length, 4);
  for (let i = 1; i < slots.length; i++) {
    const gap = Math.abs(shortestAngleDelta(slots[i - 1], slots[i]));
    assert.ok(gap > (25 * Math.PI) / 180, `slot ${i} too close`);
  }
  for (const slot of slots) {
    assert.ok(Math.abs(shortestAngleDelta(slot, 0)) > cone, 'formation avoids the aim cone');
  }
});

test('a cascade on an already busy ring never stacks gates', () => {
  const cone = (13 * Math.PI) / 180;
  const sep = (46 * Math.PI) / 180;
  const rng = createRng(3);
  const live: number[] = [];
  let worst = Math.PI;

  const place = (fixed?: number) => {
    let angle = fixed !== undefined
      ? normalizeAngle(fixed)
      : placeGateOnRing({
          liveAngles: live,
          minSeparation: sep,
          crosshairAngle: 0,
          crosshairCone: cone,
          roll: rng,
        }).angle;
    angle = separateFromLiveGates(angle, live, sep, 0, cone).angle;
    assert.ok(Math.abs(shortestAngleDelta(angle, 0)) > cone, 'placement never enters the aim cone');
    let nearest = Math.PI;
    for (const other of live) nearest = Math.min(nearest, Math.abs(shortestAngleDelta(angle, other)));
    worst = Math.min(worst, nearest);
    live.push(angle);
    if (live.length > 5) live.shift();
  };

  for (let i = 0; i < 30; i++) place();
  for (let c = 0; c < 8; c++) {
    const slots = spreadAcrossFreeArc(live, 0, cone, 4);
    for (const slot of slots) place(slot);
  }
  assert.ok(worst > (24 * Math.PI) / 180, `worst cascade spacing ${((worst * 180) / Math.PI).toFixed(1)}deg`);
});

test('resolveCrowding returns the middle of the widest real gap', () => {
  const cone = (13 * Math.PI) / 180;
  const live = [1.0, 2.2];
  const { angle, achieved } = resolveCrowding(live, 0, cone);
  assert.ok(Math.abs(shortestAngleDelta(angle, 0)) > cone);
  assert.ok(achieved > 0.9);
});

test('orbit ring wraps a full circle with staggered radii', () => {
  const ring = buildOrbitRing(4, 0, 3, 0.5);
  assert.equal(ring.length, 4);
  // Neighbouring slots are evenly spaced by a quarter turn (angles wrap).
  for (let i = 1; i < 4; i++) {
    const step = Math.abs(shortestAngleDelta(ring[i - 1].angle, ring[i].angle));
    assert.ok(Math.abs(step - Math.PI / 2) < 1e-9, `slot ${i} spacing`);
  }
  assert.ok(ring[0].radius > ring[1].radius, 'alternating radius breathes');
});
