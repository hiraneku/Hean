import assert from 'node:assert/strict';
import test from 'node:test';
import * as THREE from 'three';
import { delugeContactAge, delugeTipY, lockDelugeSword, refreshDelugeSurface, sweptDelugeBladeHits } from '../src/combat/DelugeSwordFall.ts';
import { DELUGE_FINALE as SWORD } from '../src/spells/gateOfBabylon/RoyalDelugePlan.ts';
import { forgeDelugeSword } from '../src/vfx/RoyalRelicForge.ts';

const sword = forgeDelugeSword(SWORD.swordLength);
const profile = sword.bladeProfile;
sword.mesh.geometry.dispose();
sword.mesh.material.dispose();
const pos = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const radius = 3.2;
const forward = pos(0, 0, -1);
const open = { maxAltitude: 320, arenaHalfSize: 560, raycast: () => null };
const drop = (world = open, eye = pos(0, 100, 200)) => lockDelugeSword(world, pos(0, 50, 0), eye, forward);
const dt = .04;

test('a flying Boss crossing the thin side of the visible blade is swept between snapshots', () => {
  const age = SWORD.gateLead + .65;
  const fall = drop();
  const y = delugeTipY(fall, age) + 80;
  const from = pos(0, y, -18), to = pos(0, y, 18);
  const reaches = (start: THREE.Vector3, end: THREE.Vector3) =>
    sweptDelugeBladeHits(open, fall, profile, { from: start, to: end, radius }, age, dt, delugeContactAge(fall));
  assert.equal(reaches(from, from), false);
  assert.equal(reaches(to, to), false);
  assert.equal(reaches(from, to), true);
  const pastEdge = pos(38, y, 0);
  assert.ok(pastEdge.x < SWORD.radius);
  assert.equal(reaches(pastEdge, pastEdge), false, 'inside the eventual AoE is not inside the blade');
  const outsidePoint = pos(12, delugeTipY(fall, age) + 1, 0);
  assert.equal(reaches(outsidePoint, outsidePoint), false, 'the tip is tapered, not a blunt box');
});

test('the blade sweep and rendered face use the same locked yaw', () => {
  const fall = drop(open, pos(200, 100, 0));
  const age = SWORD.gateLead + .70;
  const y = delugeTipY(fall, age) + 110;
  const reaches = (point: THREE.Vector3) =>
    sweptDelugeBladeHits(open, fall, profile, { from: point, to: point, radius }, age, dt, delugeContactAge(fall));
  assert.equal(reaches(pos(15, y, 0)), false, 'thin side faces the opening camera');
  assert.equal(reaches(pos(0, y, 15)), true, 'the broad face extends across the other axis');
});

test('no blade strike before it emerges or after the exact roof contact', () => {
  const roof = 74;
  let intact = true;
  const world = {
    ...open,
    raycast: (origin: THREE.Vector3, dir: THREE.Vector3, max: number) => {
      if (!intact || Math.abs(dir.y) < 1e-6) return null;
      const distance = (roof - origin.y) / dir.y;
      if (distance < 0 || distance >= max) return null;
      return { point: origin.clone().addScaledVector(dir, distance), normal: pos(0, -Math.sign(dir.y), 0), distance, isGround: false };
    },
  };
  const fall = lockDelugeSword(world, pos(0, 50, 0), pos(0, 30, 200), forward);
  const contactAge = delugeContactAge(fall);
  const reaches = (from: THREE.Vector3, to: THREE.Vector3, age: number, contact = contactAge) =>
    sweptDelugeBladeHits(world, fall, profile, { from, to, radius }, age, dt, contact);
  const above = pos(0, roof + 20, 0);
  assert.equal(reaches(above, above, SWORD.gateLead), false);
  const standing = pos(0, roof + radius, 0);
  assert.equal(reaches(standing, standing, contactAge), false, 'not flying when the blade passes');
  const below = pos(0, roof - 4, 0);
  assert.equal(reaches(below, below, contactAge + .01), false);
  const grazingBelow = pos(0, roof - .1, 0);
  assert.equal(reaches(grazingBelow, grazingBelow, contactAge + .01), false, 'solid roof blocks a grazing hit');
  assert.equal(reaches(pos(0, roof + 40, 26), pos(0, roof + 40, 0), contactAge + .034), false, 'crosses into the lane after the surface wins');
  assert.equal(reaches(above, above, contactAge + .01), true, 'flying Boss above the intact roof is hit before the tip lands');

  intact = false;
  refreshDelugeSurface(world, fall);
  const extended = delugeContactAge(fall);
  assert.ok(extended > contactAge);
  assert.equal(reaches(below, below, contactAge + .035, extended), true, 'the same sweep continues below a roof that no longer exists');
});

test('floor contact is not an airborne strike against a grounded Boss', () => {
  const fall = drop();
  const contact = delugeContactAge(fall);
  const point = pos(0, radius, 0);
  assert.equal(sweptDelugeBladeHits(open, fall, profile, { from: point, to: point, radius }, contact + .02, dt, contact), false);
});
