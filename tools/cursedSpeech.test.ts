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
  command, origin: v(), direction, age: 0, reach, surface: null, touched: false,
});

function cast(command: SpeechCommand): CursedSpeech {
  const s = new CursedSpeech();
  s.selected = command;
  assert.equal(s.tryCast(true, true, v(), direction), true);
  return s;
}

test('four Japanese commands share one cast, and the declared binding rules differ', () => {
  assert.deepEqual(SPEECH_ORDER.map(id => SPEECH_COMMANDS[id].japanese), ['動くな', '止まれ', '眠れ', '逃げろ']);
  assert.deepEqual(SPEECH_ORDER.map(id => SPEECH_COMMANDS[id].key), [4, 5, 6, 7]);
  assert.ok(S.dontMoveRange > S.stopRange && S.stopRange > S.range);
});

test('the word snapshots selection, origin and bearing only when leaving the caster', () => {
  const s = cast('stop');
  s.selected = 'run_away';
  assert.equal(s.stepWave(.11, v(0, 3, 0), v(1, 0, 0), pose(110), open).released, false);
  assert.equal(s.status(true, null, 110, 0).caption, null);
  const aim = v(0, 0, -1);
  const release = s.stepWave(.09, v(0, 5, 22), aim, pose(-67, 0, 5), open);
  assert.ok(release.released && !release.hit);
  assert.equal(s.status(true, null, 110, 0).caption?.command, 'stop');
  assert.equal(s.wave?.command, 'stop');
  const first = s.stepWave(.32, v(82, 0, 100), v(0, 1, 0), pose(-67, 0, 5), open);
  assert.ok(first.hit?.equals(v(0, 5, -67)));
  assert.equal(s.stepWave(.02, v(), direction, pose(-67, 0, 5), open).hit, null);
});

test('a moving sphere can cross the radial mantle between ticks, not behind the spent pulse', () => {
  const w = wave();
  const across = { from: v(-42, 0, 49), to: v(42, 0, 49), radius: 3.2 };
  const fraction = speechArrival(w, .13, .21, across);
  assert.ok(fraction !== null && fraction > .24 && fraction < .53);
  assert.equal(speechArrival(w, .36, .41, across), null);
  assert.equal(speechArrival(w, -.2, -.1, pose(0)), null);
  assert.equal(speechArrival(w, 0, .55, pose(60, 35)), null);
  assert.equal(speechArrival(w, 0, 1, pose(180)), null);
  assert.equal(speechArrival(w, 0, .8, pose(-10)), null);
  const stationary = speechArrival(w, 0, .5, pose(110));
  assert.ok(stationary !== null);
  near(stationary * .5 * S.speed, 110 - 3.2);
});

test('cover clips the front; an off-axis victim also needs a clear path from the caster', () => {
  const s = cast('stop');
  const hit = s.stepWave(.53, v(), direction, pose(33), wall);
  assert.equal(hit.hit, null);
  assert.ok(hit.wall && hit.wall.distance === 19);
  assert.equal(s.status(true, null, 33, 0).hint, 'cover');
  const sideWall: SpeechRay = (o, d, max) => d.x > .02 ? wall(o, d, max) : null;
  const side = cast('sleep');
  assert.equal(side.stepWave(.37, v(), direction, pose(40, 9), sideWall).hit, null);
  assert.equal(side.wave?.reach, S.range);
  side.stepWave(.55, v(), direction, pose(42, 9), sideWall);
  assert.equal(side.status(true, null, 42, 0).hint, 'cover');
  const visible = cast('sleep').stepWave(.51, v(), direction, pose(40, 9), open);
  assert.ok(visible.hit);
});

test('misses and cancels use the shared cooldown, and captions are independent of the binding duration', () => {
  const s = cast('run_away');
  s.selected = 'sleep';
  assert.equal(s.tryCast(true, true, v(), direction), false);
  s.stepWave(1.2, v(), direction, pose(251), open);
  const status = () => s.status(true, null, 251, 0);
  assert.equal(status().hint, 'miss');
  assert.equal(status().caption?.command, 'run_away');
  s.tick(2, 2, true, 2);
  assert.equal(status().caption, null);
  assert.equal(status().cooldown, SPEECH_COMMANDS.run_away.cooldown);
  s.tick(2, 0, false, 2);
  assert.equal(status().cooldown, 0);
  assert.equal(s.tryCast(true, false, v(), direction), false);
  assert.equal(s.tryCast(false, true, v(), direction), false);
  assert.equal(s.tryCast(true, true, v(), direction), true);
  s.cancelWindup();
  assert.equal(s.wave, null);
  assert.equal(status().cooldown, SPEECH_COMMANDS.sleep.cooldown);
  s.reset();
  assert.equal(status().selected, 'sleep');
  assert.equal(status().cooldown, 0);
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
  assert.ok(sleep.landed && sleep.rejectsImpact);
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
