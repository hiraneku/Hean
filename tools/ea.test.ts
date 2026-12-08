import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import test from 'node:test';
import * as THREE from 'three';
import { Ea, eaBossPulse, type EaBeamFrame } from '../src/combat/Ea.ts';
import { clipEaPath, eaContactBearing, eaObstacleContacts, eaSphereContact, lockEaPath, type EaVolume } from '../src/combat/EaSweep.ts';
import { EA, EA_BEATS, EA_PATTERN, EA_RITUAL_TIME, EA_TIMES, eaBeamPower, eaRadius, eaRotor, type EaPhase } from '../src/spells/EaConfig.ts';
import { EaRelic } from '../src/vfx/EaRelic.ts';
import { EaKey } from '../src/vfx/EaKey.ts';
import { EaGroundScorch } from '../src/vfx/EaGroundScorch.ts';
import { EaLattice } from '../src/vfx/EaLattice.ts';
import { aimEaAt, EA_BLADE_TIP, EA_KEY_TIP, eaShot, poseEa } from '../src/vfx/EaPose.ts';
import type { BoxObstacle } from '../src/types/game';

const v = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const path = lockEaPath(v(0, 30), v(0, 0, 1));
const volume = (front: number, previousFront = front, opts: Partial<EaVolume> = {}): EaVolume => ({
  path, front, previousFront, previousOrigin: path.origin, startTime: 0, endTime: 1, radiusScale: 1, ...opts,
});
const near = (a: number, b: number) => assert.ok(Math.abs(a - b) < 1e-4, `${a} ≉ ${b}`);
const hooks = { aim: () => ({ direction: path.dir, bossLocked: false }), barrel: () => path };

function obstacle(center: THREE.Vector3, dimensions: THREE.Vector3, twist = 0): BoxObstacle {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(...dimensions));
  mesh.position.copy(center);
  mesh.rotation.z = twist;
  mesh.updateMatrixWorld();
  const box = new THREE.Box3().setFromObject(mesh);
  return { mesh, box, center: box.getCenter(v()), size: box.getSize(v()), isRotated: twist !== 0 };
}

test('Ea plays the full key-to-beam score and cools after the fragments', () => {
  const ea = new Ea();
  let aimSamples = 0;
  const beats: EaPhase[] = [];
  const aim = path.dir.clone();
  const h = { ...hooks, aim: () => { aimSamples++; return { direction: aim, bossLocked: false }; }, beat: (p: EaPhase) => beats.push(p) };
  assert.equal(ea.tryBegin(true, false), false);
  assert.equal(ea.tryBegin(false, true), false);
  assert.equal(ea.tryBegin(true, true), true);
  assert.equal(ea.tryBegin(true, true), false);
  for (const [phase, duration] of EA_BEATS.slice(0, -2)) {
    assert.equal(ea.frame?.phase, phase);
    assert.equal(ea.step(duration, 1, h), null);
    assert.equal(ea.status(true).cooldown, 0);
  }
  assert.equal(aimSamples, 2);
  const onset = ea.step(.038, 1, h);
  assert.equal(onset?.phase, 'beam');
  assert.equal(onset?.volume.path, path);
  const onsetFront = onset!.volume.front;
  near(onsetFront, EA.speed * .038);
  aim.set(1, 0, 0);
  assert.deepEqual(onset!.direction.toArray(), [0, 0, 1], 'input vector is not aliased');
  aim.copy(path.dir);
  ea.cancelRitual();
  assert.equal(ea.frame?.phase, 'beam');
  assert.equal(EA_TIMES.beam, 8);
  const held = ea.step(6.0, 1, h);
  near(held!.volume.front, EA.speed * 6.038);
  assert.equal(held?.volume.previousFront, onsetFront);
  ea.step(EA_TIMES.beam - 6.038, 1, h);
  assert.equal(ea.frame?.phase, 'dissolve');
  assert.equal(ea.status(true).cooldown, 0);
  ea.cancelRitual();
  assert.equal(ea.frame?.phase, 'dissolve');
  assert.equal(ea.step(EA_TIMES.dissolve, 1, h), null);
  assert.equal(ea.frame, null);
  near(ea.status(true).cooldown, 1);
  assert.equal(ea.tryBegin(true, true), false);
  ea.step(EA.cooldown, 1, h);
  assert.equal(ea.status(true).cooldown, 0);
  assert.equal(ea.tryBegin(true, true), true);
  assert.deepEqual(beats, EA_BEATS.slice(1).map(([name]) => name));
});

test('steer while live, latch a Boss late, then opt into free aim without restarting the beam', () => {
  const ea = new Ea(), origin = v(0, 30, 0), view = v(0, 0, 1), target = v(0, 0, 1);
  let inCone = false, tracking = false;
  const stage = {
    aim: (_phase: 'focus' | 'beam', _age: number, wasLocked: boolean, allowLock: boolean) => {
      tracking = wasLocked;
      const bossLocked = allowLock && (inCone || wasLocked);
      return { direction: bossLocked ? target : view, bossLocked };
    },
    barrel: (dir: THREE.Vector3) => lockEaPath(origin, dir),
  };
  ea.tryBegin(true, true);
  const lit = ea.step(EA_RITUAL_TIME + .20, 1, stage)!;
  const front = lit.volume.front;
  assert.ok(!ea.status(true).bossLocked);
  view.set(1, 0, 0);
  const steered = ea.step(.02, 1, stage)!;
  near(steered.direction.angleTo(path.dir), .02 * EA.steerSpeed);
  near(steered.volume.front, front + .02 * EA.speed);
  assert.ok(steered.volume.turn, 'the swept volume also turns');
  inCone = true;
  target.copy(steered.direction);
  assert.ok(ea.step(.04, 1, stage)?.bossLocked);
  const previous = target.clone();
  target.set(.31, .14, .936).normalize();
  inCone = false;
  view.set(-1, 0, 0);
  origin.set(7, 38, -3);
  const tracked = ea.step(.04, 1, stage)!;
  assert.ok(tracking && tracked.bossLocked && ea.status(true).bossLocked);
  assert.ok(tracked.direction.angleTo(target) < previous.angleTo(target));
  near(tracked.volume.path.origin.distanceTo(origin), 0);
  ea.steerManually();
  inCone = true;
  const manual = ea.step(.42, 1, stage)!;
  assert.ok(!tracking && !manual.bossLocked);
  near(manual.direction.angleTo(view), 0);
  assert.ok(manual.age > .7 && ea.status(true).cooldown === 0);
  ea.reset();
  ea.tryBegin(true, true);
  assert.ok(ea.step(EA_RITUAL_TIME + .20, 1, stage)?.bossLocked, 'manual override is per cast');
});

test('a rolling barrel sweeps across a distant sphere instead of using only the new bearing', () => {
  const a = .19, point = v(0, 30, 300);
  const oldDir = v(-Math.sin(a), 0, Math.cos(a)), newDir = v(Math.sin(a), 0, Math.cos(a));
  const fresh = lockEaPath(path.origin, newDir), turn = new THREE.Quaternion().setFromUnitVectors(oldDir, newDir);
  const swept = volume(350, 350, { path: fresh, turn });
  assert.equal(eaSphereContact({ ...swept, turn: undefined }, point, point, 1), null);
  const contact = eaSphereContact(swept, point, point, 1);
  assert.ok(contact !== null && contact > .04 && contact < .3, `hit at ${contact}`);
  near(eaContactBearing(swept, 0).distanceTo(oldDir), 0);
  near(eaContactBearing(swept, .5).distanceTo(path.dir), 0);
  near(eaContactBearing(swept, 1).distanceTo(newDir), 0);
  assert.equal(eaSphereContact(swept, point, point, 1, .04), null);
  assert.equal(eaSphereContact(swept, point, point, 1, 1, .98), null);
  assert.equal(eaSphereContact({ ...swept, front: 250, previousFront: 250 }, point, point, 1), null, 'sweep cannot bypass its cap');
});

test('a long step spends its remainder in the right phase; boss and bolts share the same substep', () => {
  const ea = new Ea();
  ea.tryBegin(true, true);
  ea.step(EA_RITUAL_TIME - .013, 1, hooks);
  const b = ea.step(.04, 1, hooks)!;
  near(b.volume.startTime, .013 / .04);
  near(b.volume.endTime, 1);
  near(b.volume.front, EA.speed * .027);
  assert.equal(eaSphereContact(b.volume, v(0, 30, 4), v(0, 30, 4), .6, .27), null);
  const e = new Ea();
  e.tryBegin(true, true);
  e.step(EA_RITUAL_TIME + EA_TIMES.beam + EA_TIMES.dissolve + 1.25, 1, hooks);
  near(e.status(true).cooldown, .75);
});

test('every preparation stage can cancel without late ignition; reset clears its shared cooldown', () => {
  for (const [phase] of EA_BEATS.slice(0, -2)) {
    const ea = new Ea();
    ea.tryBegin(true, true);
    const time = EA_BEATS.slice(0, EA_BEATS.findIndex(([name]) => name === phase)).reduce((n, [, d]) => n + d, 0);
    ea.step(time, 1, hooks);
    assert.equal(ea.frame?.phase, phase);
    ea.cancelRitual();
    assert.equal(ea.status(false).phase, null);
    near(ea.status(false).cooldown, 1);
    ea.step(1, 2, { ...hooks, barrel: () => assert.fail('interrupted ritual fired late') });
    near(ea.status(false).cooldown, .60);
    assert.equal(ea.status(false).hasMana, false);
    ea.reset();
    assert.equal(ea.tryBegin(true, true), true);
  }
});

test('ignition advances before touching distant bodies, then the whole held frustum remains live', () => {
  near(eaSphereContact(volume(106, 94), v(0, 30, 100), v(0, 30, 100), 2)!, 4 / 12);
  assert.equal(eaSphereContact(volume(96, 70), v(0, 30, 121), v(0, 30, 121), 2), null);
  const occupying = volume(192);
  assert.equal(eaSphereContact(occupying, v(6, 32, 39), v(6, 32, 39), .3), 0);
  const crossing = eaSphereContact(occupying, v(-38, 30, 53), v(38, 30, 53), .5);
  assert.ok(crossing !== null && crossing > .24 && crossing < .28, `late cross: ${crossing}`);
  assert.equal(eaSphereContact(occupying, v(-38, 30, 53), v(38, 30, 53), .5, .24), null, 'first wall wins');
  assert.equal(eaSphereContact(volume(192, 192, { radiusScale: .25 }), v(11, 30, 58), v(11, 30, 58), .5), null, 'fading shrinks real radius');
});

test('a stationary target takes one pulse every quarter-second, independent of the timestep', () => {
  for (const stepSizes of [[1 / 60], [1 / 30], [.023, .041, .011]]) {
    const ea = new Ea();
    ea.tryBegin(true, true);
    ea.step(EA_RITUAL_TIME - .013, 1, hooks);
    const at = v(0, 30, 75), radius = 1.2, ages: number[] = [];
    let step = 0, first = 0;
    while (ea.frame?.phase !== 'dissolve') {
      const dt = stepSizes[step++ % stepSizes.length];
      const beam = ea.step(dt, 1, hooks);
      if (!beam) continue;
      const pulse = eaBossPulse(beam, dt, at, at, radius);
      if (!pulse) continue;
      ages.push(beam.nextBossPulse - EA.pulseInterval);
      first += Number(pulse.first);
      assert.equal(eaBossPulse(beam, dt, at, at, radius), null);
    }
    assert.equal(first, 1);
    assert.equal(ages.length, 32);
    const arrival = (75 - radius) / EA.speed;
    ages.forEach((age, i) => near(age, arrival + i * EA.pulseInterval));
  }
});

test('a pulse samples only the live substep and never charges while the target is outside', () => {
  const on = v(0, 30, 55), off = v(120, 30, 55);
  const beam: EaBeamFrame = { phase: 'beam', age: .52, direction: path.dir, bossLocked: false,
    volume: volume(100, 100, { startTime: .2, endTime: .8 }), nextBossPulse: .5, terminal: null };
  const pulse = eaBossPulse(beam, .1, on, on, .5)!;
  near(pulse.time, .6); // .02 s before the beam's fractional endTime (.8)
  assert.equal(pulse.first, false);
  near(beam.nextBossPulse, .75);

  beam.volume = volume(100);
  beam.age = .80;
  assert.equal(eaBossPulse(beam, .1, on, off, .5), null, 'left before the interval expired');
  assert.equal(eaBossPulse(beam, .1, off, off, .5), null);
  near(beam.nextBossPulse, .75);
  const late = eaBossPulse(beam, .1, off, on, .5)!;
  assert.ok(late.time > .84 && late.time < .87);
  assert.equal(late.first, false);
  near(beam.nextBossPulse, beam.age - (1 - late.time) * .1 + EA.pulseInterval);
});

test('a translating barrel samples relative motion, without a giant phantom sweep after warp', () => {
  const ea = new Ea();
  let origin = v(0, 30, 0);
  const h = { ...hooks, barrel: () => lockEaPath(origin, path.dir) };
  ea.tryBegin(true, true);
  ea.step(EA_RITUAL_TIME + .56, 1, h);
  origin = v(10, 30, 0);
  const a = ea.step(.04, 1, h)!.volume;
  const t = eaSphereContact(a, v(14, 30, 15), v(14, 30, 15), .5);
  assert.ok(t !== null && t > .12 && t < .2);
  origin = v(-80, 30, 0);
  const b = ea.step(.04, 1, h)!.volume;
  assert.deepEqual(b.previousOrigin.toArray(), origin.toArray());
  assert.equal(eaSphereContact(b, v(-10, 30, 15), v(-10, 30, 15), .5), null);
});

test('taper widens in 3D and ends on the floor, with no spherical damage beyond its cap', () => {
  const hit = (s: EaVolume, p: THREE.Vector3) => eaSphereContact(s, p, p, .5);
  assert.equal(hit(volume(46), v(0, 47, 42)), null);
  assert.notEqual(hit(volume(256), v(0, 47, 252)), null);
  assert.equal(hit(volume(256), v(0, 77, 252)), null);
  assert.equal(hit(volume(300), v(0, 30, -1)), null);
  assert.equal(hit(volume(300), v(0, 30, 301)), null);
  assert.ok(eaRadius(455) > eaRadius(300));
  assert.ok(eaRadius(100) > (6.8 + .093 * 100) * 1.4);
  assert.equal(hit(volume(140), v(20, 30, 100)), 0, 'new outer mantle is live');
  assert.equal(hit(volume(140), v(28, 30, 100)), null);
  const origin = v(0, 20, 0), aim = v(0, -1, 1), floor = lockEaPath(origin, aim);
  origin.set(5, 70, -1); aim.set(1, 0, 0);
  assert.equal(floor.stop?.kind, 'floor');
  near(floor.origin.y + floor.dir.y * floor.length, 0);
  const s = volume(floor.length, 24, { path: floor, previousOrigin: floor.origin, endTime: .5 });
  assert.equal(hit(s, v(0, 1, 36)), null);
});

test('exact terrain contact holds and catches the solid edge, not the rotated AABB corner', () => {
  const edge = obstacle(v(24, 30, 110), v(28, 13, 2));
  const rotatedMiss = obstacle(v(25, 55, 110), v(1, 44, 1), Math.PI / 4);
  const towering = obstacle(v(0, 30, 110), v(88, 86, 2));
  const later = obstacle(v(0, 30, 170), v(8, 8, 2));
  const behind = obstacle(v(0, 30, -4), v(2, 2, 1));
  const high = obstacle(v(0, 67, 110), v(3, 4, 2));
  const disabled = obstacle(v(0, 30, 111), v(8, 8, 2));
  disabled.intact = false;
  assert.deepEqual(eaObstacleContacts(volume(114), [edge, rotatedMiss, towering, later, behind, high, disabled])
    .map(h => h.obstacle), [edge, towering]);
  const [hit] = eaObstacleContacts(volume(114), [edge]);
  assert.ok(Math.hypot(hit.point.x, hit.point.y - 30) <= eaRadius(hit.point.z) + 1e-5);
  assert.equal(eaObstacleContacts(volume(114, 114, { radiusScale: .32 }), [edge]).length, 0);
});

test('terrain stops the growing body exactly at the nearer real face, including past the old 300 m range', () => {
  const mountains = obstacle(v(0, 30, 654), v(96, 140, 10));
  const cover = obstacle(v(0, 30, 440), v(48, 72, 12));
  const blocked = clipEaPath(path, 820, 1, [mountains, cover]);
  assert.equal(blocked.stop?.kind, 'terrain');
  assert.equal(blocked.stop?.kind === 'terrain' && blocked.stop.obstacle, cover);
  near(blocked.length, 434);
  near(blocked.stop!.point.z, 434);
  assert.deepEqual(blocked.stop!.normal.toArray(), [0, 0, -1]);
  const s = volume(blocked.length, blocked.length, { path: blocked });
  assert.equal(eaSphereContact(s, v(0, 30, 462), v(0, 30, 462), 3.2), null);
  assert.equal(eaSphereContact(s, v(0, 30, 407), v(0, 30, 407), 3.2), 0);
  assert.equal(clipEaPath(path, 433, 1, [cover]).stop, null);

  // Aim at open sky, or shallow into the ground well beyond an old cap.
  assert.equal(lockEaPath(v(0, 50), v(0, .35, 1)).length, Infinity);
  const ground = lockEaPath(v(0, 50), v(0, -.045, 1));
  assert.ok(ground.length > 1000);
  assert.equal(ground.stop?.kind, 'floor');
  near(ground.stop!.point.y, 0);
  assert.equal(clipEaPath(ground, 3000, 1, [obstacle(v(0, -42, 1400), v(60, 84, 12))]).stop?.kind, 'floor');
});

test('solid flares start on exposed faces, not a leaning rock’s buried corner', () => {
  const almostGround = lockEaPath(v(0, 1.2), v(0, 0, 1));
  const buried = obstacle(v(0, -5, 42), v(18, 6, 3));
  const r = obstacle(v(0, -4, 80), v(2, 16, 2));
  r.mesh.rotation.x = Math.PI / 4;
  r.mesh.updateMatrixWorld();
  r.box.setFromObject(r.mesh).getSize(r.size);
  r.box.getCenter(r.center);
  r.isRotated = true;
  const hit = clipEaPath(almostGround, 210, 1, [buried, r]);
  assert.equal(hit.stop?.kind === 'terrain' && hit.stop.obstacle, r);
  assert.ok(Math.abs(hit.length - (84 - Math.SQRT2)) < .007);
  assert.ok(hit.stop!.point.y > -1e-5);
});

test('the leading face holds at cover and actually travels again when the cover disappears', () => {
  const ea = new Ea(), nearRock = obstacle(v(0, 30, 74), v(16, 25, 6)), farRock = obstacle(v(0, 30, 680), v(130, 140, 20));
  const stage = { ...hooks, stopAtSurface: (p: typeof path, reach: number, width: number) => clipEaPath(p, reach, width, [farRock, nearRock]) };
  ea.tryBegin(true, true);
  near(ea.step(EA_RITUAL_TIME + .8, 1, stage)!.volume.front, 71);
  near(ea.step(.21, 1, stage)!.volume.front, 71);
  nearRock.intact = false;
  const after = ea.step(.02, 1, stage)!.volume;
  near(after.previousFront, 71);
  near(after.front, 71 + .02 * EA.speed);
  assert.equal(after.path.stop, null);
  near(ea.step(1.09, 1, stage)!.volume.front, 670);
});

test('floor scorch burns only reached floor inside the clipped beam, not the air or behind cover', () => {
  const scene = new THREE.Scene();
  const half = 172, scorch = new EaGroundScorch(scene, half);
  const mesh = scene.children[0] as THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial>;
  const texture = mesh.material.uniforms.tScorch.value as THREE.DataTexture;
  const pixels = texture.image.data;
  const burn = (x: number, z: number, channel = 0): number => {
    const n = texture.image.width;
    return pixels[4 * (n * Math.floor((half - z) / (2 * half) * n) + Math.floor((x + half) / (2 * half) * n)) + channel];
  };
  const grazing = lockEaPath(v(0, 16), v(0, 0, 1));
  const cover = obstacle(v(0, 16, 120), v(82, 34, 4));
  const makeVolume = (p: typeof path, front: number): EaVolume => volume(front, front, { path: p, previousOrigin: p.origin });
  const sky = lockEaPath(v(0, 16), v(0, .6, .8));
  scorch.trace(makeVolume(sky, 480), .1);
  assert.equal(mesh.visible, false);
  scorch.beginCast();
  scorch.trace(makeVolume(grazing, 37), .1);
  assert.equal(mesh.visible, false, 'a narrow leading section does not reach the ground');

  const clipped = clipEaPath(grazing, 375, 1, [cover]);
  scorch.trace(makeVolume(clipped, clipped.length), .25);
  assert.equal(mesh.visible, true);
  assert.ok(burn(0, 114) > 18);
  assert.equal(burn(0, 127), 0);
  assert.equal(burn(34, 114), 0);
  const unchanged = texture.version;
  scorch.trace(makeVolume(clipped, clipped.length), .61);
  assert.equal(texture.version, unchanged, 'no re-upload for a stationary footprint');

  cover.intact = false;
  scorch.trace(makeVolume(clipEaPath(grazing, 375, 1, [cover]), 165), .75);
  assert.ok(burn(0, 127) > 21, 'the advancing beam reaches newly exposed floor');
  scorch.dispose();
  assert.equal(mesh.parent, null);
});

test('steering a low beam adds scorch to new ground without moving the barrel', () => {
  const scene = new THREE.Scene(), scorch = new EaGroundScorch(scene, 172);
  const mesh = scene.children[0] as THREE.Mesh<THREE.BufferGeometry, THREE.ShaderMaterial>;
  const texture = mesh.material.uniforms.tScorch.value as THREE.DataTexture;
  const origin = v(0, 6, 0);
  const trace = (dir: THREE.Vector3, age: number) => scorch.trace(volume(110, 110, {
    path: lockEaPath(origin, dir), previousOrigin: origin,
  }), age);
  trace(v(0, 0, 1), .2);
  const before = texture.image.data.slice();
  trace(v(1, 0, 0), .5);
  assert.ok(texture.image.data.some((channel, i) => channel > before[i]));
  assert.ok(texture.image.data.every((channel, i) => channel >= before[i]));
  scorch.dispose();
});

test('a cooled impact and earlier scars coexist in world space until Reset Arena', () => {
  const scene = new THREE.Scene(), half = 92;
  const scorch = new EaGroundScorch(scene, half);
  const mesh = scene.children[0] as THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial>;
  const texture = mesh.material.uniforms.tScorch.value as THREE.DataTexture;
  const pixels = texture.image.data;
  const floor = lockEaPath(v(0, 19, -20), v(0, -.7, 1));
  scorch.strike(floor.stop!.point, floor.dir, eaRadius(floor.length));
  const first = pixels.slice();
  assert.ok(mesh.visible && first.some((value, i) => i % 4 === 1 && value > 225));
  const next = lockEaPath(v(-58, 9, 42), v(0, -1, 0));
  scorch.beginCast();
  scorch.strike(next.stop!.point, next.dir, eaRadius(next.length));
  assert.ok(pixels.some((value, i) => i % 4 === 1 && value > first[i]));
  assert.ok(pixels.every((value, i) => value >= first[i]));
  // Reset clears the same atlas rather than adding a mesh or a texture per cast.
  scorch.reset();
  assert.equal(mesh.visible, false);
  assert.ok(pixels.every(value => value === 0));
  assert.deepEqual(scene.children, [mesh]);
  const version = texture.version;
  scorch.reset();
  assert.equal(texture.version, version);
  let disposed = false;
  texture.addEventListener('dispose', () => { disposed = true; });
  scorch.dispose();
  assert.ok(disposed);
  assert.equal(scene.children.length, 0);
});

test('a small floating key contrasts with Ea and the visible crown stays on the real barrel', () => {
  const player = v(7, 1.25, 11), dir = v(0, -.94, -.34).normalize(), right = v(1, 0, 0);
  const c = poseEa({ phase: 'hover', age: .19 }, player, dir, right);
  near(c.key.clone().addScaledVector(c.axis, -.69 * c.keyScale).distanceTo(c.floatAnchor), 0);
  near(c.key.clone().addScaledVector(c.axis, EA_KEY_TIP * c.keyScale).distanceTo(c.keyTip), 0);
  assert.ok(c.keyScale < c.scale / 2 && c.scale > 1);
  const aim = poseEa({ phase: 'beam', age: 2, direction: dir }, player, v(0, 0, 1), right);
  const crown = v(0, EA_BLADE_TIP * aim.scale, 0).applyQuaternion(aim.rotation).add(aim.guard);
  near(crown.distanceTo(aim.tip), 0);
  near(aim.axis.distanceTo(dir), 0);
  assert.ok(aim.tip.y >= .25);
  const settle = poseEa({ phase: 'summon', age: EA_TIMES.summon }, player, dir, right);
  const held = poseEa({ phase: 'hover', age: 0 }, player, dir, right);
  near(settle.key.distanceTo(held.key), 0);
});

test('tracking corrects the muzzle offset after strafing, climbing and crossing the target', () => {
  const right = v(1, 0, 0), forward = v(0, 0, -1), target = v(1, 41, -68);
  for (const player of [v(0, 34, 24), v(-38, 62, 20), v(18, 26, -96)]) {
    const aim = aimEaAt('beam', .24, player, forward, right, target);
    const from = poseEa({ phase: 'beam', age: .24, direction: aim }, player, forward, right).tip;
    assert.ok(target.clone().sub(from).normalize().dot(aim) > .99998);
  }
});

test('the original geometric fan stays at the old coordinates; added terraces reach the sky in every preset', () => {
  const lattice = new EaLattice();
  type Mesh = THREE.Mesh<THREE.BufferGeometry, THREE.ShaderMaterial>;
  const base = lattice.root.getObjectByName('Babylon · original geometric fan') as Mesh;
  const upper = lattice.root.getObjectByName('Babylon · skyward terraces') as Mesh;
  const verts = (mesh: Mesh) => mesh.geometry.getAttribute('position').array as Float32Array;
  // Snapshot the original v2 positions as little-endian float32 values. The
  // 2,180 legacy segments must be unchanged even with extra layers enabled.
  const oldFan = verts(base).subarray(0, 2180 * 12);
  const bytes = Buffer.alloc(oldFan.length * 4);
  oldFan.forEach((value, i) => bytes.writeFloatLE(value, i * 4));
  assert.equal(createHash('sha256').update(bytes).digest('hex'),
    '3bebf99edcc02b11c8b8939ab69dfb2c10b8a51b5a5c9e342e94dfece438415d');
  assert.equal(base.material.uniforms.uWidth.value, .129);
  base.geometry.computeBoundingBox();
  upper.geometry.computeBoundingBox();
  const baseBox = base.geometry.boundingBox!, crownBox = upper.geometry.boundingBox!;
  assert.ok(baseBox.max.y <= EA_PATTERN.base.height && baseBox.getSize(v()).x >= 59);
  assert.ok(crownBox.min.y < baseBox.max.y && crownBox.min.y > baseBox.max.y * .66, 'joins the old rim');
  assert.ok(crownBox.getSize(v()).x > 125, 'additional lanes extend the width');
  near(crownBox.max.y, EA_PATTERN.height);

  // The primary new rail is anchored on an existing outer step, not a
  // second enlarged fan floating above it.
  for (const sign of [-1, 1]) {
    const { halfWidth, height, depth } = EA_PATTERN.base;
    const join = v(sign * .884 * halfWidth, .999 * height, -.999 * depth);
    for (const mesh of [base, upper]) {
      const data = verts(mesh);
      assert.ok(data.some((x, i) => i % 3 === 0 && Math.abs(x-join.x) < 1e-5 &&
        Math.abs(data[i+1]-join.y) < 1e-5 && Math.abs(data[i+2]-join.z) < 1e-5));
    }
  }
  let lastCount = 0;
  for (const quality of ['lite', 'balanced', 'high'] as const) {
    lattice.setQuality(quality);
    lattice.update(1, 0, 0, true);
    const count = upper.geometry.drawRange.count / 6;
    assert.ok(count > lastCount);
    lastCount = count;
    let top = 0;
    const data = verts(upper);
    for (let i = 1; i < count * 12; i += 3) top = Math.max(top, data[i]);
    near(top, EA_PATTERN.height);
  }
  lattice.dispose();
});

test('the original fan and new terraces reveal and dissolve at one world-height front', () => {
  const lattice = new EaLattice();
  const meshes = lattice.root.children.filter(o => (o as THREE.Mesh).material) as THREE.Mesh<THREE.BufferGeometry, THREE.ShaderMaterial>[];
  const frozen = meshes.map(mesh => mesh.geometry.getAttribute('position').array.slice());
  const front = (reveal: number, recall: number) => {
    lattice.update(reveal, recall, 3, true);
    const uniforms = meshes[0].material.uniforms;
    for (const mesh of meshes) {
      near(mesh.material.uniforms.uDrop.value, uniforms.uDrop.value);
      near(mesh.material.uniforms.uReveal.value, uniforms.uReveal.value);
    }
    return { rise: uniforms.uReveal.value, drop: uniforms.uDrop.value };
  };
  const rise = [0, EA_PATTERN.foundationBeat, .62, .87, 1].map(r => front(r, 0).rise);
  assert.ok(rise[0] < 0 && rise[4] > EA_PATTERN.height);
  assert.ok(rise.every((h, i) => i === 0 || h > rise[i - 1]));
  assert.ok(rise[1] > EA_PATTERN.base.height && rise[1] < EA_PATTERN.tiers[0][0]);
  const drop = [0, .36, .62, .87, 1].map(r => front(1, r).drop);
  assert.ok(drop[0] > EA_PATTERN.height && drop[4] < 0);
  assert.ok(drop.every((h, i) => i === 0 || h < drop[i - 1]));
  assert.ok(drop[3] < EA_PATTERN.base.height && drop[3] > 0, 'the lower fan lingers after the loft fades');
  assert.equal(lattice.root.visible, false);
  assert.deepEqual(lattice.root.scale.toArray(), [1, 1, 1]);
  assert.deepEqual(lattice.root.position.toArray(), [0, 0, 0]);
  assert.deepEqual(meshes.map(mesh => mesh.geometry.getAttribute('position').array), frozen);
  lattice.dispose();
});

test('the camera score has no positional or FOV cuts between beats', () => {
  const transition = EA_TIMES.unseal * EA_PATTERN.foundationBeat;
  const fanShot = (age: number) => eaShot({ phase: 'unseal', age } as never);
  const left = fanShot(transition - .0001), right = fanShot(transition + .0001);
  for (const k of Object.keys(left) as (keyof typeof left)[]) near(left[k], right[k]);
  assert.ok(fanShot(EA_TIMES.unseal).back > fanShot(transition).back);
  for (let i = 1; i < EA_BEATS.length; i++) {
    const [phase, age] = EA_BEATS[i - 1], [next] = EA_BEATS[i];
    const a = eaShot({ phase, age } as never);
    const b = eaShot({ phase: next, age: 0 } as never);
    for (const k of Object.keys(a) as (keyof typeof a)[]) near(a[k], b[k]);
  }
});

test('Babylon key is bevelled solid geometry with a true rectangular window', () => {
  const key = new EaKey();
  key.root.updateMatrixWorld(true);
  const ray = (x: number, y: number) => new THREE.Raycaster(v(x, y, 1), v(0, 0, -1)).intersectObject(key.root, true);
  assert.ok(ray(-.50, 1.48).length > 0);
  for (const [x, y] of [[-.23, 1.47], [-.14, 1.021], [.17, 1.39]]) {
    assert.equal(ray(x, y).length, 0, 'not a painted black rectangle');
  }
  key.dispose();
});

test('three rotors accelerate in opposite directions, then stop continuously before dissolve', () => {
  const relic = new EaRelic();
  assert.equal(relic.drums.length, 3);
  const fixed = relic.root.children.filter(o => !relic.drums.includes(o as THREE.Group));
  const rotations = fixed.map(o => o.quaternion.clone());
  const at = (phase: EaPhase, age: number): number[] => {
    const state = eaRotor(phase, age); relic.animate(state.angle, state.speed);
    return relic.drums.map(o => o.rotation.y);
  };
  const a = at('charge', .15), b = at('charge', .35), c = at('charge', 1.7), d = at('charge', 1.9);
  assert.deepEqual(b.map((y, i) => Math.sign(y - a[i])), [1, -1, 1]);
  assert.ok(d.every((y, i) => Math.abs(y - c[i]) > Math.abs(b[i] - a[i])));
  const before = eaRotor('beam', EA_TIMES.beam - .7), almost = eaRotor('beam', EA_TIMES.beam - .03), final = eaRotor('dissolve', 0);
  assert.ok(before.speed > almost.speed && almost.speed > final.speed);
  near(eaRotor('beam', EA_TIMES.beam).angle, final.angle);
  near(eaRotor('charge', EA_TIMES.charge).angle, eaRotor('aim', 0).angle);
  assert.equal(eaBeamPower(EA_TIMES.beam), 0);
  near(eaBeamPower(6.25), 1);
  assert.ok(eaBeamPower(6.25) > eaBeamPower(EA_TIMES.beam - .55));
  assert.ok(fixed.every((o, i) => o.quaternion.equals(rotations[i])));
  relic.dispose();
});
