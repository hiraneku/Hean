import assert from 'node:assert/strict';
import test from 'node:test';
import { Vector3 } from 'three';
import { CursedSpeech, speechArrival, type SpeechRay, type SpeechRedirect, type SpeechTarget, type SpeechWave } from '../src/combat/CursedSpeech.ts';
import { SpeechBinding, type SpeechCollision } from '../src/combat/SpeechBinding.ts';
import { CURSED_SPEECH as S, SPEECH_BOSS_WORDS, SPEECH_COMMANDS, SPEECH_ORDER, SPEECH_STARTERS, isBossWord, speechWordActive, type SpeechCommand } from '../src/spells/CursedSpeechConfig.ts';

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
  assert.equal(s.tryCast(command, aimAt()), true);
  return s;
}

test('sixteen Japanese titah share a Signature without changing the four original words', () => {
  assert.deepEqual(SPEECH_STARTERS.map(id => SPEECH_COMMANDS[id].japanese), ['動くな', '止まれ', '眠れ', '逃げろ']);
  assert.deepEqual(
    SPEECH_BOSS_WORDS.slice(4).map(id => SPEECH_COMMANDS[id].label),
    ['SILENCE', 'WEAKEN', 'LAUNCH', 'COME HERE', 'BLAST AWAY', 'CRUSH', 'DIE', 'ERASE'],
  );
  assert.deepEqual(
    SPEECH_ORDER.filter(word => !isBossWord(word)).map(id => [SPEECH_COMMANDS[id].category, SPEECH_COMMANDS[id].japanese]),
    [['utility', '砕けろ'], ['utility', '戻れ'], ['utility', '散れ'], ['utility', '時よ止まれ']],
  );
  assert.equal(SPEECH_ORDER.length, 16);
  assert.equal(new Set(SPEECH_ORDER.map(id => SPEECH_COMMANDS[id].rune)).size, 16);
  assert.ok(S.dontMoveRange > S.stopRange && S.stopRange > S.range);
});

test('each word keeps its identity and snapshots bearing only when leaving the caster', () => {
  const s = cast('stop');
  assert.deepEqual(step(s, .11, pose(110), open, aimAt(v(0, 3, 0), v(1, 0, 0))), []);
  assert.equal(s.status('run_away', true, null, 110, 0).caption, null);
  const aim = v(0, 0, -1);
  const [release] = step(s, .09, pose(-67, 0, 5), open, aimAt(v(0, 5, 22), aim));
  assert.ok(release.released && !release.hit);
  assert.equal(s.status('run_away', true, null, 110, 0).caption?.command, 'stop');
  assert.ok(s.tryCast('run_away', aimAt()), 'the second word can start while the first is travelling');
  const [second, first] = step(s, .32, pose(-67, 0, 5), open, aimAt(v(82, 0, 100), v(0, 1, 0)));
  assert.ok(second.released && second.wave.command === 'run_away' && !second.hit);
  assert.ok(first.wave.command === 'stop' && first.hit?.point.equals(v(0, 5, -67)));
  assert.equal(s.status('run_away', true, null, 110, 0).caption?.command, 'run_away');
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

test('Return keeps its step-start target snapshot and owns redirect contact points', () => {
  const speech = new CursedSpeech();
  const aim = aimAt();
  assert.ok(speech.tryCast('return', aim));
  const from = v(0, 0, 50), to = v(0, 0, 50), velocity = v();
  speech.stepWaves(S.windup, () => aim, { from, to, radius: 3.2, vel: velocity }, open);

  // Later target motion must not change the already captured Return sweep.
  from.set(100, 0, 50);
  to.set(100, 0, 50);
  velocity.set(0, 0, 100);
  const events: SpeechRedirect[] = [];
  const probe = speech.projectileProbe(open, event => events.push(event));
  assert.ok(probe);
  const segmentEnd = v();
  const turn = probe({ pos: v(0, 0, -10), vel: v(0, 0, 100) }, segmentEnd, 1.2, 0);
  assert.ok(turn);
  turn.apply();
  segmentEnd.set(90, 0, 0);

  assert.equal(events.length, 1);
  assert.ok(events[0].point.equals(v()), 'the event owns its contact point');
  assert.ok(events[0].outgoing.dot(direction) > .9999, 'uses the snapshot, not the mutated target');
});

test('cover clips the front; an off-axis victim also needs a clear path from the caster', () => {
  const s = cast('stop');
  const [contact] = step(s, .53, pose(33), wall);
  assert.equal(contact.hit, null);
  assert.ok(contact.wall && contact.wall.distance === 19);
  assert.equal(s.status('stop', true, null, 33, 0).hint, 'cover');
  const sideWall: SpeechRay = (o, d, max) => d.x > .02 ? wall(o, d, max) : null;
  const side = cast('sleep');
  assert.equal(step(side, .37, pose(40, 9), sideWall)[0].hit, null);
  assert.equal(side.waves[0].reach, S.range);
  step(side, .55, pose(42, 9), sideWall);
  assert.equal(side.status('sleep', true, null, 42, 0).hint, 'cover');
  const [visible] = step(cast('sleep'), .51, pose(40, 9));
  assert.ok(visible.hit);
});

test('only that word’s cooldown waits for its own pulse and binding to finish', () => {
  const s = cast('run_away');
  assert.ok(s.tryCast('sleep', aimAt()));
  const status = () => s.status('sleep', true, 'sleep', 251, 2);
  s.tick(1, 0, null, 2);
  assert.equal(status().cooldowns.run_away, SPEECH_COMMANDS.run_away.cooldown);
  assert.equal(status().cooldowns.sleep, SPEECH_COMMANDS.sleep.cooldown);
  step(s, 1.3, pose(251));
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
  assert.equal(s.status('stop', true, null, 130, 0).cooldowns.sleep, SPEECH_COMMANDS.sleep.cooldown);
  assert.ok(step(s, .4, pose(130)).some(e => e.hit));
  s.reset();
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

test('all sixteen titah can travel independently; Silence, Weaken, Freeze Time, and one motion order hold only their own cooldowns', () => {
  const s = new CursedSpeech();
  for (const word of SPEECH_ORDER) assert.ok(s.tryCast(word, aimAt()), word);
  assert.equal(s.waves.length, SPEECH_ORDER.length);
  assert.deepEqual(step(s, .65, pose(71)).filter(e => e.hit).map(e => e.wave.command), SPEECH_BOSS_WORDS);
  assert.equal(s.status('silence', true, 'launch', 71, 0, 5, 8).caption?.command, 'freeze_time');
  assert.ok(s.freezeZone && s.freezeZone.remaining === S.freezeTime);
  step(s, .9, pose(71));
  assert.equal(s.waves.length, 0);
  s.tick(.4, .4, 'launch', 1, true, true);
  const frame = s.status('blast_away', true, 'launch', 71, 0, 5, 8);
  for (const word of SPEECH_ORDER) {
    const active = word === 'silence' || word === 'weaken' || word === 'launch' || word === 'freeze_time';
    assert.equal(speechWordActive(frame, word), active, word);
    near(frame.cooldowns[word], SPEECH_COMMANDS[word].cooldown - (active ? 0 : .4));
  }
});

test('each added word uses the same 190m forward flight, can miss and respects intervening terrain', () => {
  for (const word of SPEECH_BOSS_WORDS.slice(4)) {
    const s = cast(word);
    assert.ok(step(s, .82, pose(186)).some(e => e.hit && e.wave.command === word), word);
    const blocked = cast(word);
    assert.ok(!step(blocked, .83, pose(30), wall).some(e => e.hit), word);
    assert.equal(blocked.status(word, true, null, 30, 0).hint, 'cover');
    const far = cast(word);
    assert.ok(!step(far, .84, pose(S.range + 7)).some(e => e.hit));
    assert.equal(far.status(word, true, null, 200, 0).hint, 'miss');
  }
});

test('Launch follows a vertical ballistic arc and loses control until a real landing', () => {
  for (const dt of [.007, 1 / 60, .04]) {
    const start = v(13, 24, -18), pos = start.clone(), vel = v(40, -25, 55);
    const b = new SpeechBinding('launch', v(0, 2, 0), pos, direction);
    let landed = false, peak = pos.y, rose = false, fell = false;
    for (let i = 0; i < 500 && !landed; i++) {
      landed = b.step(dt, pos, vel, 3.2, floor(0));
      rose ||= vel.y > 0;
      fell ||= vel.y < 0;
      peak = Math.max(peak, pos.y);
      near(pos.x, start.x); near(pos.z, start.z);
    }
    assert.ok(rose && fell && landed && b.landed);
    near(peak - start.y, S.launchSpeed ** 2 / (2 * S.launchGravity), .09);
    assert.ok(peak - start.y > 130);
    near(pos.y, 3.2); near(vel.length(), 0);
  }
});

test('Launch clips an overhead obstruction, including the arena ceiling that clamps without collision', () => {
  for (const isRoof of [true, false]) {
    const pos = v(0, 9, 22), vel = v();
    const launch = new SpeechBinding('launch', v(), pos, direction);
    let struck = false;
    const roof: SpeechCollision = (p, vx, r, normal) => {
      if (p.y + r > 20) {
        struck = true;
        p.y = 20 - r;
        vx.y = 0;
        normal.set(0, -1, 0);
        return isRoof;
      }
      return floor(0)(p, vx, r, normal);
    };
    let peak = 0;
    for (let i = 0; i < 100 && !launch.landed; i++) {
      launch.step(.04, pos, vel, 3.2, roof);
      peak = Math.max(peak, pos.y);
    }
    // An ascent can clip the roof and start to fall within one frame.
    assert.ok(struck && peak > 16.7 && peak <= 16.8);
    near(pos.y, 3.2);
    assert.ok(launch.landed);
  }
});

test('Come Here tracks the moving player in three dimensions, stopping without overshooting the gap', () => {
  const pos = v(2, 32, 177), vel = v(0, -10, 4), player = v(0, 24, 12);
  const pull = new SpeechBinding('come_here', player, pos, direction);
  let finished = false;
  for (let i = 0; i < 120 && !finished; i++) {
    if (i < 12) { player.x += 3.5; player.y += 1.9; }
    finished = pull.step(.027, pos, vel, 3.2, floor(0), .027, player);
    assert.ok(pos.distanceTo(player) >= S.pullGap - 1e-6);
  }
  assert.ok(finished);
  near(pos.distanceTo(player), S.pullGap);
  assert.ok(pos.x > 31 && pos.y > 37);
});

test('Come Here cannot sweep through the back of a thin wall', () => {
  const pos = v(0, 17, 93), vel = v(), player = v(0, 17, 0);
  const pull = new SpeechBinding('come_here', player, pos, direction);
  const thinWall: SpeechCollision = (p, v, r, normal) => {
    if (p.z - r > 60 || p.z + r < 59.7) return false;
    p.z = 60 + r; v.z = 0; normal.set(0, 0, 1);
    return true;
  };
  let indices = 0;
  while (!pull.step(.04, pos, vel, 3.2, thinWall, .04, player)) assert.ok(++indices < 40);
  near(pos.z, 63.2);
});

test('Crush records the actual surface point and incident speed once, before pressure damage', () => {
  for (const dt of [1 / 144, 1 / 60, .04]) {
    const pos = v(2, 141, 3), vel = v();
    const crush = new SpeechBinding('crush', v(), pos, direction);
    assert.equal(crush.step(.08, pos, vel, 3.2, floor(0)), false);
    assert.equal(crush.crushImpact, null);
    assert.ok(pos.y < 115 && vel.y < -385);
    while (!crush.landed) {
      assert.equal(crush.step(dt, pos, vel, 3.2, floor(0)), false);
      if (pos.y > 3.2) assert.equal(crush.crushImpact, null);
      assert.ok(crush.age < S.crushInterval);
    }
    const contact = crush.crushImpact!;
    assert.deepEqual(contact.point.toArray(), [2, 0, 3]);
    assert.deepEqual(contact.normal.toArray(), [0, 1, 0]);
    near(contact.speed, S.crushFallSpeed);
    assert.equal(crush.damageTicks, 0);
    let finished = false;
    for (let i = 0; i < 500 && !finished; i++) finished = crush.step(dt, pos, vel, 3.2, floor(0));
    assert.ok(finished && crush.landed);
    near(crush.age, S.crushTime);
    near(pos.y, 3.2);
    assert.equal(crush.timeLeft, 0);
    assert.equal(crush.crushImpact, contact);
    assert.equal(crush.damageTicks, S.crushTime / S.crushInterval);
  }
});

test('Crush is fixed to the contact column and stops damage at the rim', () => {
  const pos = v(97, 81, -50), vel = v();
  const crush = new SpeechBinding('crush', v(0, 140, 20), pos, direction);
  assert.equal(crush.step(.43, pos, vel, 3.2, floor(0)), false);
  assert.equal(crush.damageTicks, 1);
  vel.x = 182;
  let done = false;
  for (let i = 0; i < 32 && !done; i++) done = crush.step(.026, pos, vel, 3.2, floor(0));
  assert.ok(done && pos.x >= 97 + S.crushRadius);
  assert.ok(crush.age < .8);
  assert.equal(crush.damageTicks, 1);
});

test('Freeze Time anchors on Boss contact or open focal distance, lasts 7 seconds, and releases cooldown on expiry', () => {
  const onBoss = cast('freeze_time');
  const bossEvents = step(onBoss, .45, pose(64, 3, 12));
  assert.equal(bossEvents.length, 1);
  assert.ok(bossEvents[0].freezeStarted);
  near(onBoss.freezeZone!.center.z, 64, 1e-4);
  near(onBoss.freezeZone!.radius, S.freezeRadius);
  near(onBoss.freezeZone!.remaining, S.freezeTime);

  const openSpace = cast('freeze_time');
  const openEvents = step(openSpace, .45, { from: v(0, 0, -500), to: v(0, 0, -500), radius: 0 });
  assert.ok(openEvents.some(e => e.freezeStarted));
  near(openSpace.freezeZone!.center.z, S.freezeAnchorDistance, 1e-4);
  step(openSpace, .9, { from: v(0, 0, -500), to: v(0, 0, -500), radius: 0 });
  assert.equal(openSpace.tick(3.5, 3.5, null, 1), false);
  near(openSpace.freezeZone!.remaining, 3.5);
  near(openSpace.status('freeze_time', true, null, 40, 0).cooldowns.freeze_time, SPEECH_COMMANDS.freeze_time.cooldown);
  assert.equal(openSpace.tick(3.55, 3.55, null, 1), true, 'returns true on the exact tick stasis ends');
  assert.equal(openSpace.freezeZone, null);
  openSpace.tick(1.0, 1.0, null, 1);
  near(openSpace.status('freeze_time', true, null, 40, 0).cooldowns.freeze_time, SPEECH_COMMANDS.freeze_time.cooldown - 1.0);
});

