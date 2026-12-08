import assert from 'node:assert/strict';
import test from 'node:test';
import * as THREE from 'three';
import { Ea } from '../src/combat/Ea.ts';
import { eaObstacleContacts, eaSphereContact, lockEaPath, type EaSweep } from '../src/combat/EaSweep.ts';
import { EA, eaRadius } from '../src/spells/EaConfig.ts';
import { EaRelic } from '../src/vfx/EaRelic.ts';
import type { BoxObstacle } from '../src/types/game';

const v = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const path = lockEaPath(v(0, 30), v(0, 0, 1));
const step = (from: number, to: number, endTime = 1): EaSweep => ({ path, from, to, endTime });
const near = (a: number, b: number) => assert.ok(Math.abs(a - b) < 1e-4, `${a} ≉ ${b}`);

function obstacle(center: THREE.Vector3, dimensions: THREE.Vector3, twist = 0): BoxObstacle {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(...dimensions));
  mesh.position.copy(center);
  mesh.rotation.z = twist;
  mesh.updateMatrixWorld();
  const box = new THREE.Box3().setFromObject(mesh);
  return { mesh, box, center: box.getCenter(v()), size: box.getSize(v()), isRotated: twist !== 0 };
}

test('Ea costs one activation, summons, draws, locks the current aim, and travels before fading', () => {
  const ea = new Ea();
  let releases = 0;
  const lock = () => { releases++; return path; };
  assert.equal(ea.tryBegin(true, false), false);
  assert.equal(ea.tryBegin(false, true), false);
  assert.equal(ea.status(true).cooldown, 0);
  assert.equal(ea.tryBegin(true, true), true);
  assert.equal(ea.tryBegin(true, true), false);
  assert.equal(ea.status(true).phase, 'summon');
  assert.equal(ea.step(EA.summonTime, 1, lock), null);
  assert.equal(ea.status(true).phase, 'draw');
  assert.equal(ea.step(EA.drawTime, 1, lock), null);
  assert.equal(ea.status(true).phase, 'release');
  const pulse = ea.step(.04, 1, lock);
  assert.equal(pulse?.path, path);
  assert.equal(pulse?.from, 0);
  near(pulse!.to, .04 * EA.speed);
  ea.cancelRitual();
  assert.equal(ea.status(true).phase, 'release');
  assert.equal(ea.step(1.2, 1, lock)?.to, EA.range);
  assert.equal(ea.status(true).phase, 'wake');
  assert.equal(ea.step(EA.wakeTime, 1, lock), null);
  assert.equal(ea.status(true).phase, null);
  assert.equal(releases, 1);
  assert.ok(ea.status(true).cooldown > 0);
  assert.equal(ea.tryBegin(true, true), false);
});

test('interruption cannot release a late pulse or refund the shared cooldown; reset can', () => {
  const ea = new Ea();
  ea.tryBegin(true, true);
  ea.step(EA.summonTime, 1, () => path);
  ea.cancelRitual();
  assert.equal(ea.status(false).phase, null);
  const cd = ea.status(false).cooldown;
  ea.step(1.4, 2, () => assert.fail('aborted ritual released'));
  near(ea.status(false).cooldown, cd - 2.8 / EA.cooldown);
  assert.equal(ea.status(false).hasMana, false);
  ea.reset();
  assert.equal(ea.tryBegin(true, true), true);
});

test('the front uses swept real-time contact, not a sphere or corridor filled in all at once', () => {
  const sweep = step(94, 106);
  near(eaSphereContact(sweep, v(0, 30, 100), v(0, 30, 100), 2)!, 4 / 12);
  const crossing = eaSphereContact(sweep, v(-36, 30, 100), v(36, 30, 100), .8);
  assert.ok(crossing !== null && crossing > .42 && crossing < .55);
  assert.equal(eaSphereContact(sweep, v(35, 30, 95), v(0, 30, 95), 1), null, 'entered the corridor after the front passed');
  assert.equal(eaSphereContact(sweep, v(0, 30, 12), v(0, 30, 12), 2), null, 'wake cannot hit');
  assert.equal(eaSphereContact(sweep, v(0, 30, 145), v(0, 30, 145), 2), null, 'no damage ahead of the front');
  assert.equal(eaSphereContact(sweep, v(0, 30, 100), v(0, 30, 100), 2, .2), null, 'cannot intercept behind a wall contact in time');
});

test('taper widens in 3D, rejects behind/beyond, and never continues through the floor', () => {
  const still = (s: EaSweep, p: THREE.Vector3) => eaSphereContact(s, p, p, .5);
  assert.equal(still(step(38, 46), v(0, 30 + 17, 42)), null);
  assert.notEqual(still(step(248, 256), v(0, 30 + 17, 252)), null);
  assert.equal(still(step(248, 256), v(0, 30 + 31, 252)), null);
  assert.equal(still(step(0, 10), v(0, 30, -1)), null);
  assert.equal(still(step(290, 300), v(0, 30, 301)), null);
  near(eaRadius(EA.range), EA.endRadius);
  const origin = v(0, 20, 0), aim = v(0, -1, 1), floorPath = lockEaPath(origin, aim);
  origin.set(5, 70, -1); aim.set(1, 0, 0); // later player movement and look cannot steer the release
  assert.equal(floorPath.hitsFloor, true);
  near(floorPath.origin.y + floorPath.dir.y * floorPath.length, 0);
  assert.equal(floorPath.origin.y, 20);
  const s = { path: floorPath, from: 24, to: floorPath.length, endTime: .5 };
  assert.equal(still(s, v(0, 1, 36)), null);
});

test('exact terrain contact catches a wide solid edge without clipping rotated empty corners', () => {
  const edge = obstacle(v(24, 30, 110), v(28, 13, 2));
  const rotatedMiss = obstacle(v(12, 42, 110), v(1, 44, 1), Math.PI / 4);
  const towering = obstacle(v(0, 30, 110), v(88, 86, 2)); // disk entirely inside a large triangle pair
  const later = obstacle(v(0, 30, 170), v(8, 8, 2));
  const behind = obstacle(v(0, 30, -1), v(2, 2, 1));
  const high = obstacle(v(0, 63, 110), v(3, 4, 2));
  const disabled = obstacle(v(0, 30, 111), v(8, 8, 2));
  disabled.intact = false;
  assert.deepEqual(eaObstacleContacts(step(107, 114), [edge, rotatedMiss, towering, later, behind, high, disabled])
    .map(h => h.obstacle), [edge, towering]);
  const [hit] = eaObstacleContacts(step(107, 114), [edge]);
  assert.ok(Math.hypot(hit.point.x, hit.point.y - 30) <= eaRadius(hit.point.z) + 1e-5);
  assert.equal(eaObstacleContacts(step(115, 121), [edge]).length, 0);
});

test('the relic has three independently accelerating rotors and a fixed guard', () => {
  const relic = new EaRelic();
  assert.equal(relic.drums.length, 3);
  const fixed = relic.root.children.filter(o => !relic.drums.includes(o as THREE.Group));
  const orientations = fixed.map(o => o.quaternion.clone());
  relic.animate(1, .1, .144, 0);
  const a = relic.drums.map(o => o.rotation.y);
  relic.animate(1, .2, .288, 0);
  const b = relic.drums.map(o => o.rotation.y);
  relic.animate(1, .9, 1.296, 0);
  const c = relic.drums.map(o => o.rotation.y);
  relic.animate(1, 1, 1.44, 0);
  const d = relic.drums.map(o => o.rotation.y);
  assert.deepEqual(b.map((y, i) => Math.sign(y - a[i])), [1, -1, 1]);
  assert.ok(d.every((y, i) => Math.abs(y - c[i]) > Math.abs(b[i] - a[i])));
  assert.ok(fixed.every((o, i) => o.quaternion.equals(orientations[i])));
  relic.dispose();
});
