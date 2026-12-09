import assert from 'node:assert/strict';
import test from 'node:test';
import { Vector3 } from 'three';
import { CursedSpeech, speechArrival, type SpeechRay, type SpeechTarget, type SpeechWave } from '../src/combat/CursedSpeech.ts';
import { SpeechBinding, type SpeechCollision } from '../src/combat/SpeechBinding.ts';
import { CURSED_SPEECH as S, SPEECH_COMMANDS, SPEECH_ORDER, type SpeechCommand } from '../src/spells/CursedSpeechConfig.ts';

const v = (x = 0, y = 0, z = 0) => new Vector3(x, y, z);
const near = (a: number, b: number, tol = 1e-5) => assert.ok(Math.abs(a - b) < tol, `${a} ≠ ${b}`);
const pose = (z: number, x = 0, y = 0): SpeechTarget => ({ from: v(x, y, z), to: v(x, y, z), radius: 3.2 });
const direction = v(0, 0, 1);
const open: SpeechRay = () => null;
const wall: SpeechRay = (origin, dir, distance) => {
  const hit = (19 - origin.z) / dir.z;
  return hit > 0 && hit <= distance ? { distance: hit, point: origin.clone().addScaledVector(dir, hit), normal: v(0, 0, -1) } : null;
};
const wave = (command: SpeechCommand = 'dont_move', reach: number = S.range): SpeechWave => ({
  command, origin: v(), direction, age: 0, reach, surface: null, touched: false, occluded: false,
});

const aimAt = (origin = v(), dir = direction) => ({ origin, dir });
const step = (s: CursedSpeech, dt: number, target: SpeechTarget, raycast = open, aim = aimAt()) =>
  s.stepWaves(dt, () => aim, target, raycast);

function cast(command: SpeechCommand): CursedSpeech {
  const s = new CursedSpeech();
  s.selected = command;
  assert.equal(s.tryCast(command, aimAt()), true);
  return s;
}

test('four Japanese commands share one Signature and have distinct binding rules', () => {
  assert.deepEqual(SPEECH_ORDER.map(id => SPEECH_COMMANDS[id].japanese), ['動くな', '止まれ', '眠れ', '逃げろ']);
  assert.deepEqual(SPEECH_ORDER.map(id => SPEECH_COMMANDS[id].key), [4, 5, 6, 7]);
  assert.ok(S.dontMoveRange > S.stopRange && S.stopRange > S.range);
});

test('each word snapshots selection and its own bearing only when leaving the caster', () => {
  const s = cast('stop');
  s.selected = 'run_away';
  assert.deepEqual(step(s, .11, pose(110), open, aimAt(v(0, 3, 0), v(1, 0, 0))), []);
  assert.equal(s.status(true, null, 110, 0).caption, null);
  const aim = v(0, 0, -1);
  const [release] = step(s, .09, pose(-67, 0, 5), open, aimAt(v(0, 5, 22), aim));
  assert.ok(release.released && !release.hit);
  assert.equal(s.status(true, null, 110, 0).caption?.command, 'stop');
  assert.ok(s.tryCast('run_away', aimAt()), 'the second word can start while the first is travelling');
  const [second, first] = step(s, .32, pose(-67, 0, 5), open, aimAt(v(82, 0, 100), v(0, 1, 0)));
  assert.ok(second.released && second.wave.command === 'run_away' && !second.hit);
  assert.ok(first.wave.command === 'stop' && first.hit?.point.equals(v(0, 5, -67)));
  assert.equal(s.status(true, null, 110, 0).caption?.command, 'run_away');
  assert.deepEqual(s.waves.map(w => w.direction.toArray()), [[0, 0, -1], [0, 1, 0]]);
  assert.deepEqual(step(s, .02, pose(-67, 0, 5)), []);
});

test('words can overlap in windup and resolve multiple hits this frame in contact order', () => {
  const s = cast('dont_move');
  assert.ok(s.tryCast('sleep', aimAt()), 'windup does not lock other titah');
  assert.ok(!s.tryCast('sleep', aimAt()), 'same word cannot double-cast');
  assert.deepEqual(s.waves.map(w => w.command), ['dont_move', 'sleep']);
  s.reset();
  assert.ok(s.tryCast('dont_move', aimAt()));
  step(s, .29, pose(100));
  assert.ok(s.tryCast('stop', aimAt(v(0, 0, 95))));
  step(s, .19, pose(100), open, aimAt(v(0, 0, 95)));
  const hits = step(s, .05, pose(100));
  assert.deepEqual(hits.map(e => e.wave.command), ['stop', 'dont_move']);
  assert.ok(hits[0].hit && hits[1].hit && hits[0].hit.fraction < hits[1].hit.fraction);
});

test('a moving sphere can cross the radial mantle between ticks, not behind the spent pulse', () => {
  const w = wave();
  const across = { from: v(-42, 0, 49), to: v(42, 0, 49), radius: 3.2 };
  const fraction = speechArrival(w, .13, .21, across);
  assert.ok(fraction !== null && fraction > .24 && fraction < .53);
  assert.equal(speechArrival(w, .36, .41, across), null);
  assert.equal(speechArrival(w, -.2, -.1, pose(0)), null);
  assert.equal(speechArrival(w, 0, .55, pose(60, 35)), null);
  assert.ok(speechArrival(w, 0, .7, pose(185)) !== null, 'connects beyond the old 164 m');
  assert.equal(speechArrival(w, 0, 1, pose(S.range + 4)), null);
  assert.equal(speechArrival(w, 0, .8, pose(-10)), null);
  const stationary = speechArrival(w, 0, .5, pose(110));
  assert.ok(stationary !== null);
  near(stationary * .5 * S.speed, 110 - 3.2);
});

test('cover clips the front; an off-axis victim also needs a clear path from the caster', () => {
  const s = cast('stop');
  const [contact] = step(s, .53, pose(33), wall);
  assert.equal(contact.hit, null);
  assert.ok(contact.wall && contact.wall.distance === 19);
  assert.equal(s.status(true, null, 33, 0).hint, 'cover');
  const sideWall: SpeechRay = (o, d, max) => d.x > .02 ? wall(o, d, max) : null;
  const side = cast('sleep');
  assert.equal(step(side, .37, pose(40, 9), sideWall)[0].hit, null);
  assert.equal(side.waves[0].reach, S.range);
  step(side, .55, pose(42, 9), sideWall);
  assert.equal(side.status(true, null, 42, 0).hint, 'cover');
  const [visible] = step(cast('sleep'), .51, pose(40, 9));
  assert.ok(visible.hit);
});

test('only that word’s cooldown waits for its own pulse and binding to finish', () => {
  const s = cast('run_away');
  assert.ok(s.tryCast('sleep', aimAt()));
  const status = () => s.status(true, 'sleep', 251, 2);
  s.tick(1, 0, null, 2);
  assert.equal(status().cooldowns.run_away, SPEECH_COMMANDS.run_away.cooldown);
  assert.equal(status().cooldowns.sleep, SPEECH_COMMANDS.sleep.cooldown);
  step(s, 1.3, pose(251));
  s.selected = 'sleep';
  assert.equal(status().hint, 'miss');
  assert.equal(status().caption?.command, 'sleep');
  s.tick(.5, 2, 'sleep', 2);
  assert.equal(status().caption, null);
  near(status().cooldowns.run_away, SPEECH_COMMANDS.run_away.cooldown - 1);
  assert.equal(status().cooldowns.sleep, SPEECH_COMMANDS.sleep.cooldown);
  assert.ok(!s.tryCast('run_away', aimAt()));
  assert.ok(s.canCast('stop') && s.canCast('dont_move'));
  s.tick(2, 0, 'sleep', 2);
  assert.ok(s.tryCast('run_away', aimAt()));
  assert.ok(!s.tryCast('sleep', aimAt()));
  s.tick(.5, 0, 'run_away', 1);
  near(status().cooldowns.sleep, SPEECH_COMMANDS.sleep.cooldown - .5);
});

test('cancelling windups keeps released words and charges only their respective cooldowns', () => {
  const s = cast('stop');
  step(s, .22, pose(130));
  assert.ok(s.tryCast('sleep', aimAt()));
  s.cancelWindups();
  assert.deepEqual(s.waves.map(w => w.command), ['stop']);
  assert.equal(s.status(true, null, 130, 0).cooldowns.sleep, SPEECH_COMMANDS.sleep.cooldown);
  assert.ok(step(s, .4, pose(130)).some(e => e.hit));
  s.reset();
  assert.equal(s.selected, 'stop');
  assert.ok(SPEECH_ORDER.every(id => s.canCast(id)));
});

test('Don’t Move and Stop have no hidden stun timer, and break at separate distances', () => {
  const pos = v(0, 43, 38), vel = v(6, 4, 9);
  const anchored = new SpeechBinding('dont_move', v(), pos, direction);
  const paused = new SpeechBinding('stop', v(), pos, direction);
  const noTerrain: SpeechCollision = () => assert.fail('stationary restraint cannot push into terrain');
  for (const b of [anchored, paused]) {
    for (let i = 0; i < 900; i++) assert.equal(b.step(1 / 60, pos, vel, 3.2, noTerrain), false);
    assert.deepEqual(pos.toArray(), [0, 43, 38]);
    assert.equal(vel.length(), 0);
    assert.ok(!b.outOfRange((S.stopRange - .01) ** 2));
  }
  assert.equal(anchored.rejectsImpact, false);
  assert.equal(paused.rejectsImpact, true);
  assert.ok(paused.outOfRange(S.stopRange ** 2));
  assert.ok(!anchored.outOfRange(S.stopRange ** 2));
  assert.ok(anchored.outOfRange(S.dontMoveRange ** 2));
});

const floor = (height: number): SpeechCollision => (pos, vel, radius, normal) => {
  if (pos.y >= height + radius) return false;
  pos.y = height + radius;
  vel.y = 0;
  normal.set(0, 1, 0);
  return true;
};

test('Sleep falls, rests exactly on support and wakes on the six-second duel clock even under slow motion', () => {
  const pos = v(12, 82, 13), vel = v(31, 0, 61);
  const sleep = new SpeechBinding('sleep', v(), pos, direction);
  for (let i = 0; i < 119; i++) assert.equal(sleep.step(1 / 125, pos, vel, 3.2, floor(18), .05), false);
  assert.ok(sleep.landed && !sleep.rejectsImpact);
  near(pos.y, 21.2);
  near(sleep.sleepLeft, .05);
  assert.deepEqual([pos.x, pos.z, vel.length()], [12, 13, 0]);
  assert.ok(sleep.step(0, pos, vel, 3.2, floor(18), .05), 'hitstop does not extend sleep');
  near(sleep.sleepLeft, 0);
});

test('Sleep drops again if a sliced roof is no longer under the body', () => {
  const pos = v(0, 76, 0), vel = v();
  const s = new SpeechBinding('sleep', v(), pos, direction);
  for (let i = 0; i < 70; i++) s.step(.02, pos, vel, 3.2, floor(37));
  assert.ok(s.landed);
  near(pos.y, 40.2);
  for (let i = 0; i < 60; i++) s.step(.02, pos, vel, 3.2, floor(0));
  assert.ok(s.landed);
  near(pos.y, 3.2);
});

test('Run Away has a frame-rate independent distance and obeys an early solid contact', () => {
  for (const dt of [.007, .01667, .04]) {
    const pos = v(4, 35, 10), vel = v(6, 5, 9);
    const start = pos.clone();
    const s = new SpeechBinding('run_away', v(1, 92, 1), pos, direction);
    let done = false;
    for (let i = 0; !done && i * dt <= 1.3; i++) done = s.step(dt, pos, vel, 3.2, () => false);
    assert.ok(done);
    near(pos.distanceTo(start), S.retreatDistance);
    near(pos.clone().sub(start).normalize().dot(s.axis), 1);
    near(pos.y, start.y);
  }
  const pos = v(0, 14, 3), vel = v();
  const s = new SpeechBinding('run_away', v(), pos, direction);
  let count = 0;
  while (!s.step(.04, pos, vel, 3.2, (p, _v, r, normal) => {
    if (p.z + r <= 36) return false;
    p.z = 36 - r;
    normal.set(0, 0, -1);
    return true;
  })) assert.ok(++count < 80);
  near(pos.z, 32.8);
  assert.equal(vel.length(), 0);
});
