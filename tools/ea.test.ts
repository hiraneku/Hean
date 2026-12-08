import assert from 'node:assert/strict';
import test from 'node:test';
import * as THREE from 'three';
import { Ea } from '../src/combat/Ea.ts';
import { eaObstacleContacts, eaSphereContact, lockEaPath, type EaVolume } from '../src/combat/EaSweep.ts';
import { EA, EA_BEATS, EA_RITUAL_TIME, EA_TIMES, eaBeamPower, eaRadius, eaRotor, type EaPhase } from '../src/spells/EaConfig.ts';
import { EaRelic } from '../src/vfx/EaRelic.ts';
import { EaKey } from '../src/vfx/EaKey.ts';
import { EA_BLADE_TIP, poseEa } from '../src/vfx/EaPose.ts';
import type { BoxObstacle } from '../src/types/game';

const v = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const path = lockEaPath(v(0, 30), v(0, 0, 1));
const volume = (front: number, previousFront = front, opts: Partial<EaVolume> = {}): EaVolume => ({
  path, front, previousFront, previousOrigin: path.origin, startTime: 0, endTime: 1, radiusScale: 1, ...opts,
});
const near = (a: number, b: number) => assert.ok(Math.abs(a - b) < 1e-4, `${a} ≉ ${b}`);
const hooks = { aim: () => path.dir, barrel: () => path };

function obstacle(center: THREE.Vector3, dimensions: THREE.Vector3, twist = 0): BoxObstacle {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(...dimensions));
  mesh.position.copy(center);
  mesh.rotation.z = twist;
  mesh.updateMatrixWorld();
  const box = new THREE.Box3().setFromObject(mesh);
  return { mesh, box, center: box.getCenter(v()), size: box.getSize(v()), isRotated: twist !== 0 };
}

test('Ea plays the full key-to-beam score, locks only at the aiming hold, and cools after the fragments', () => {
  const ea = new Ea();
  let locks = 0;
  const beats: EaPhase[] = [];
  const aim = path.dir.clone();
  const h = { ...hooks, aim: () => { locks++; return aim; }, beat: (p: EaPhase) => beats.push(p) };
  assert.equal(ea.tryBegin(true, false), false);
  assert.equal(ea.tryBegin(false, true), false);
  assert.equal(ea.tryBegin(true, true), true);
  assert.equal(ea.tryBegin(true, true), false);
  for (const [phase, duration] of EA_BEATS.slice(0, -2)) {
    assert.equal(ea.frame?.phase, phase);
    assert.equal(ea.step(duration, 1, h), null);
    assert.equal(ea.status(true).cooldown, 0);
    if (phase === 'aim') aim.set(1, 0, 0);
  }
  assert.equal(locks, 1);
  const onset = ea.step(.038, 1, h);
  assert.equal(onset?.phase, 'beam');
  assert.equal(onset?.volume.path, path);
  const onsetFront = onset!.volume.front;
  near(onsetFront, EA.speed * .038);
  assert.deepEqual(onset!.direction.toArray(), [0, 0, 1], 'committed bearing is copied');
  ea.cancelRitual();
  assert.equal(ea.frame?.phase, 'beam');
  const held = ea.step(3.0, 1, h);
  assert.equal(held?.volume.front, EA.range);
  assert.equal(held?.volume.previousFront, onsetFront);
  ea.step(EA_TIMES.beam - 3.038, 1, h);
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
  assert.ok(crossing !== null && crossing > .34 && crossing < .39, `late cross: ${crossing}`);
  assert.equal(eaSphereContact(occupying, v(-38, 30, 53), v(38, 30, 53), .5, .31), null, 'first wall wins');
  assert.equal(eaSphereContact(volume(192, 192, { radiusScale: .25 }), v(9, 30, 58), v(9, 30, 58), .5), null, 'fading shrinks real radius');
});

test('a translating barrel samples relative motion, without a giant phantom sweep after warp', () => {
  const ea = new Ea();
  let origin = v(0, 30, 0);
  const h = { ...hooks, barrel: () => lockEaPath(origin, path.dir) };
  ea.tryBegin(true, true);
  ea.step(EA_RITUAL_TIME + .56, 1, h);
  origin = v(10, 30, 0);
  const a = ea.step(.04, 1, h)!.volume;
  const t = eaSphereContact(a, v(10, 30, 15), v(10, 30, 15), .5);
  assert.ok(t !== null && t > .15 && t < .23);
  origin = v(-80, 30, 0);
  const b = ea.step(.04, 1, h)!.volume;
  assert.deepEqual(b.previousOrigin.toArray(), origin.toArray());
  assert.equal(eaSphereContact(b, v(-10, 30, 15), v(-10, 30, 15), .5), null);
});

test('taper widens in 3D and ends on the floor, with no spherical damage beyond its cap', () => {
  const hit = (s: EaVolume, p: THREE.Vector3) => eaSphereContact(s, p, p, .5);
  assert.equal(hit(volume(46), v(0, 47, 42)), null);
  assert.notEqual(hit(volume(256), v(0, 47, 252)), null);
  assert.equal(hit(volume(256), v(0, 61, 252)), null);
  assert.equal(hit(volume(300), v(0, 30, -1)), null);
  assert.equal(hit(volume(300), v(0, 30, 301)), null);
  near(eaRadius(EA.range), EA.endRadius);
  const origin = v(0, 20, 0), aim = v(0, -1, 1), floor = lockEaPath(origin, aim);
  origin.set(5, 70, -1); aim.set(1, 0, 0);
  assert.ok(floor.hitsFloor);
  near(floor.origin.y + floor.dir.y * floor.length, 0);
  const s = volume(floor.length, 24, { path: floor, previousOrigin: floor.origin, endTime: .5 });
  assert.equal(hit(s, v(0, 1, 36)), null);
});

test('exact terrain contact holds and catches the solid edge, not the rotated AABB corner', () => {
  const edge = obstacle(v(24, 30, 110), v(28, 13, 2));
  const rotatedMiss = obstacle(v(12, 42, 110), v(1, 44, 1), Math.PI / 4);
  const towering = obstacle(v(0, 30, 110), v(88, 86, 2));
  const later = obstacle(v(0, 30, 170), v(8, 8, 2));
  const behind = obstacle(v(0, 30, -4), v(2, 2, 1));
  const high = obstacle(v(0, 63, 110), v(3, 4, 2));
  const disabled = obstacle(v(0, 30, 111), v(8, 8, 2));
  disabled.intact = false;
  assert.deepEqual(eaObstacleContacts(volume(114), [edge, rotatedMiss, towering, later, behind, high, disabled])
    .map(h => h.obstacle), [edge, towering]);
  const [hit] = eaObstacleContacts(volume(114), [edge]);
  assert.ok(Math.hypot(hit.point.x, hit.point.y - 30) <= eaRadius(hit.point.z) + 1e-5);
  assert.equal(eaObstacleContacts(volume(114, 114, { radiusScale: .32 }), [edge]).length, 0);
});

test('the gauntlet and relic share the grip; the actual crown is the gameplay barrel even down at ground level', () => {
  const player = v(7, 1.25, 11), dir = v(0, -.94, -.34).normalize(), right = v(1, 0, 0);
  const c = poseEa({ phase: 'catch', age: .19 }, player, dir, right);
  near(c.key.clone().addScaledVector(c.axis, -.69 * c.scale).distanceTo(c.grip), 0);
  const aim = poseEa({ phase: 'beam', age: 2, direction: dir }, player, v(0, 0, 1), right);
  const crown = v(0, EA_BLADE_TIP * aim.scale, 0).applyQuaternion(aim.rotation).add(aim.guard);
  near(crown.distanceTo(aim.tip), 0);
  near(aim.axis.distanceTo(dir), 0);
  assert.ok(aim.tip.y >= .25);
});

test('Babylon key is bevelled solid geometry with a true rectangular window', () => {
  const key = new EaKey();
  key.root.updateMatrixWorld(true);
  const ray = (x: number, y: number) => new THREE.Raycaster(v(x, y, 1), v(0, 0, -1)).intersectObject(key.root, true);
  assert.ok(ray(-.50, 1.48).length > 0);
  assert.equal(ray(-.23, 1.47).length, 0, 'not a painted black rectangle');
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
  const before = eaRotor('beam', 4.4), almost = eaRotor('beam', 4.97), final = eaRotor('dissolve', 0);
  assert.ok(before.speed > almost.speed && almost.speed > final.speed);
  near(eaRotor('beam', EA_TIMES.beam).angle, final.angle);
  near(eaRotor('charge', EA_TIMES.charge).angle, eaRotor('aim', 0).angle);
  assert.equal(eaBeamPower(EA_TIMES.beam), 0);
  assert.ok(eaBeamPower(2.8) > eaBeamPower(4.45));
  assert.ok(fixed.every((o, i) => o.quaternion.equals(rotations[i])));
  relic.dispose();
});
