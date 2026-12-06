import assert from 'node:assert/strict';
import test from 'node:test';
import * as THREE from 'three';
import { correctHomingApproach, interceptTime, steerSoftHoming } from '../src/combat/HomingFlight.ts';
import { FUGA_ARROW_SPEED, resolveFugaImpact, steerFugaVelocity } from '../src/combat/FugaFlight.ts';
import { playerBoltContactRadius, sweptContactWindow } from '../src/combat/FlightContact.ts';

const v = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const near = (a: number, b: number) => assert.ok(Math.abs(a - b) < 1e-8, `${a} ≠ ${b}`);

test('intercept estimates crossing and closing targets, with a direct fallback for an outrunner', () => {
  near(interceptTime(v(0, 0, -80), v(60), 100), 1);
  near(interceptTime(v(0, 0, -80), v(0, 0, 100), 100), 0.4);
  assert.equal(interceptTime(v(0, 0, -80), v(0, 0, -120), 100), 0);
  assert.equal(interceptTime(v(), v(0, 0, 21), 100), 0);
});

for (const scenario of [
  { name: 'Fuga', speed: FUGA_ARROW_SPEED, from: v(36, 0, -82), before: v(28, 0, 7), after: v(91, 0, 49), reversal: 0.17, boltRadius: 0, fan: 0, curve: 0, strength: 0, deadline: 0.4 },
  { name: 'Rapid Lance', speed: 162, from: v(28, 0, -85), before: v(-12), after: v(68, 0, 76), reversal: 0.21, boltRadius: 0.72, fan: 0, curve: 0, strength: 2.4, deadline: 0.72 },
  { name: 'Octa-Halo Barrage', speed: 136, from: v(-6, 0, -118), before: v(49), after: v(-46, 0, 46), reversal: 0.37, boltRadius: 0.78, fan: 0.38, curve: -1.5, strength: 5.5, deadline: 0.86 },
  // A sustained crossing at nearly the bolt's own speed used to turn into a long chase.
  { name: 'Octa-Halo Barrage (fast crossing)', speed: 136, from: v(20, 0, -165), before: v(-53, 0, 4), after: v(97, 0, 79), reversal: 0.26, boltRadius: 0.78, fan: 0, curve: -1.5, strength: 5.5, deadline: 1.35 },
]) {
  test(`${scenario.name} bends onto a crossing boss before going into a long loop`, () => {
    for (const fps of [25, 60, 120]) {
      const dt = 1 / fps;
      const target = { pos: scenario.from.clone(), vel: scenario.before.clone(), radius: 3.2 };
      const projectile = v();
      const forward = v(scenario.fan, 0, -1).normalize();
      const radius = playerBoltContactRadius(target.radius, scenario.boltRadius);
      const speed = scenario.speed;
      const velocity = forward.clone().multiplyScalar(speed);
      let impact = false;
      for (let age = dt; age < scenario.deadline; age += dt) {
        if (age - dt >= scenario.reversal) target.vel.copy(scenario.after);
        const prevVelocity = velocity.clone();
        if (scenario.curve && age < 0.26) velocity.applyAxisAngle(v(0, 1), scenario.curve * dt);
        if (scenario.strength) {
          const response = scenario.strength * (age > 0.16 ? 1.65 : 1);
          steerSoftHoming(velocity, projectile, target, speed, dt, response);
          correctHomingApproach(velocity, projectile, target, speed, radius, dt);
        } else {
          steerFugaVelocity(velocity, projectile, target, dt);
        }
        near(velocity.length(), speed);
        assert.ok(velocity.angleTo(prevVelocity) < (22 + Math.abs(scenario.curve)) * dt + 1e-8, 'no heading snap');
        const end = projectile.clone().addScaledVector(velocity, dt);
        const targetEnd = target.pos.clone().addScaledVector(target.vel, dt);
        const hit = scenario.strength
          ? sweptContactWindow(projectile, end, target.pos, targetEnd, radius, Infinity).bodyFraction !== null
          : resolveFugaImpact(projectile, end, target, targetEnd, null) !== null;
        if (hit) {
          assert.ok(velocity.angleTo(forward) > 0.18, 'the flight arc is still visible');
          impact = true;
          break;
        }
        target.pos.copy(targetEnd);
        projectile.copy(end);
      }
      assert.ok(impact, `missed or flew past the target at ${fps} Hz`);
    }
  });
}

test('Fuga and Octa-Halo keep their pre-adjustment arc while crossing open space', () => {
  for (const fuga of [true, false]) {
    const speed = fuga ? FUGA_ARROW_SPEED : 136;
    const dt = 0.04;
    const position = v();
    const initial = v(-0.65, 0.05, -1).setLength(speed);
    const velocity = initial.clone();
    const oldVelocity = initial.clone();
    const target = { pos: v(90, 24, -420), vel: v(-36, -9, 20), radius: 3.2 };
    for (let age = dt; age < 0.6; age += dt) {
      const response = fuga ? 3.6 : age > 0.16 ? 5.5 * 1.65 : 5.5;
      const future = target.pos.clone().addScaledVector(target.vel, dt);
      const direction = future.clone().sub(position).normalize();
      if (!fuga && age < 0.26) {
        velocity.applyAxisAngle(v(0, 1), -1.5 * dt);
        oldVelocity.applyAxisAngle(v(0, 1), -1.5 * dt);
      }
      if (!fuga || oldVelocity.clone().normalize().dot(direction) > 0.35) {
        oldVelocity.normalize().lerp(direction, 1 - Math.exp(-response * dt)).setLength(speed);
      }
      if (fuga) {
        steerFugaVelocity(velocity, position, target, dt);
      } else {
        steerSoftHoming(velocity, position, target, speed, dt, response);
        correctHomingApproach(velocity, position, target, speed, 5.18, dt);
      }
      near(velocity.distanceTo(oldVelocity), 0);
      position.addScaledVector(velocity, dt);
      target.pos.copy(future);
    }
    assert.ok(velocity.angleTo(initial) > 0.3, 'the outward arc still bends');
  }
});

test('the final correction leaves an on-course or already departing projectile alone', () => {
  const target = { pos: v(0, 0, -19), vel: v(30) };
  const pos = v();
  const speed = 200;
  const dt = 1 / 60;
  const velocity = v(30, 0, -198).setLength(speed);
  const original = velocity.clone();
  correctHomingApproach(velocity, pos, target, speed, 4.8, dt);
  assert.deepEqual(velocity, original);
  const departing = v(0, 0, 1).setLength(speed);
  correctHomingApproach(departing, pos, target, speed, 4.8, dt);
  assert.deepEqual(departing, v(0, 0, speed));
});

test('a graze that already contacts the boss in this step does not need a turn', () => {
  const from = v(4.75, 0, 6);
  const target = { pos: v(), vel: v() };
  const direction = v(0, 0, -200);
  const dt = 0.04;
  const end = from.clone().addScaledVector(direction, dt);
  assert.notEqual(sweptContactWindow(from, end, target.pos, target.pos, 4.8, Infinity).bodyFraction, null);
  const velocity = direction.clone();
  correctHomingApproach(velocity, from, target, 200, 4.8, dt);
  assert.deepEqual(velocity, direction);
});

test('Fuga keeps the flame at first contact and anchors the pillar at that moment of the boss movement', () => {
  const from = v(8, 30, 20);
  const to = v(8, 30, -20);
  const target = { pos: v(3, 30, -0.7), vel: v(500), radius: 3.2 };
  const targetEnd = v(23, 30, -0.7);
  const wallBehind = { point: v(8, 30, 4), distance: 16 };
  const hit = resolveFugaImpact(from, to, target, targetEnd, wallBehind);
  assert.ok(hit);
  near(hit.point.distanceTo(v(8, 30, 10)), 0);
  near(hit.pillarAnchor.distanceTo(v(8, 30, -0.7)), 0);
  near(hit.pillarAnchor.distanceTo(targetEnd), 15);
});

test('Fuga registers an in-between graze but anchors both effects to an earlier wall', () => {
  const from = v(9.8, 20, 5.9);
  const to = v(9.8, 20, -5.9);
  const target = { pos: v(0, 20), vel: v(), radius: 3.2 };
  assert.ok(from.distanceTo(target.pos) > 10.7 && to.distanceTo(target.pos) > 10.7);
  const hit = resolveFugaImpact(from, to, target, target.pos, null);
  assert.ok(hit && hit.point.z > 0 && hit.point.z < from.z);
  near(hit.point.distanceTo(target.pos), 10.7);
  const wall = { point: v(9.8, 20, 5.3), distance: 0.6 };
  assert.deepEqual(resolveFugaImpact(from, to, target, target.pos, wall), { point: wall.point, pillarAnchor: wall.point });
});
