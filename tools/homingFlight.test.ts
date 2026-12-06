import assert from 'node:assert/strict';
import test from 'node:test';
import * as THREE from 'three';
import { ARCANE_BOLT_HOMING, FUGA_ARROW_SPEED, FUGA_HOMING, interceptTime, steerHomingVelocity } from '../src/combat/HomingFlight.ts';
import { sweptContactWindow } from '../src/combat/FlightContact.ts';

const v = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const near = (a: number, b: number) => assert.ok(Math.abs(a - b) < 1e-8, `${a} ≠ ${b}`);

test('intercept estimates crossing and closing targets, with a direct fallback for an outrunner', () => {
  near(interceptTime(v(0, 0, -80), v(60), 100), 1);
  near(interceptTime(v(0, 0, -80), v(0, 0, 100), 100), 0.4);
  assert.equal(interceptTime(v(0, 0, -80), v(0, 0, -120), 100), 0);
  assert.equal(interceptTime(v(), v(0, 0, 21), 100), 0);
});

for (const scenario of [
  { name: 'Fuga', speed: FUGA_ARROW_SPEED, from: v(36, 0, -82), before: v(28, 0, 7), after: v(91, 0, 49), reversal: 0.17, radius: 10.7, curve: 0, strength: 0, deadline: 0.4 },
  { name: 'Rapid Lance', speed: 162, from: v(28, 0, -85), before: v(-12), after: v(68, 0, 76), reversal: 0.21, radius: 5.12, curve: 0, strength: 2.4, deadline: 0.72 },
  { name: 'Octa-Halo Barrage', speed: 136, from: v(20, 0, -165), before: v(-53, 0, 4), after: v(97, 0, 79), reversal: 0.26, radius: 5.18, curve: -1.5, strength: 5.5, deadline: 1.35 },
]) {
  test(`${scenario.name} bends onto a crossing boss before going into a long loop`, () => {
    for (const fps of [25, 60, 120]) {
      const dt = 1 / fps;
      const target = { pos: scenario.from.clone(), vel: scenario.before.clone() };
      const projectile = v();
      const forward = v(0, 0, -1);
      const speed = scenario.speed;
      const velocity = forward.clone().multiplyScalar(speed);
      const tuning = scenario.strength > 0 ? ARCANE_BOLT_HOMING : FUGA_HOMING;
      let impact = false;
      for (let age = dt; age < scenario.deadline; age += dt) {
        if (age - dt >= scenario.reversal) target.vel.copy(scenario.after);
        const prevVelocity = velocity.clone();
        if (scenario.curve && age < 0.26) velocity.applyAxisAngle(v(0, 1), scenario.curve * dt);
        const response = scenario.strength ? scenario.strength * (age > 0.16 ? 1.65 : 1) : tuning.response;
        steerHomingVelocity(velocity, projectile, target, speed, dt, tuning, 1, response);
        near(velocity.length(), speed);
        assert.ok(velocity.angleTo(prevVelocity) < (22 + Math.abs(scenario.curve)) * dt + 1e-8, 'no heading snap');
        const end = projectile.clone().addScaledVector(velocity, dt);
        const targetEnd = target.pos.clone().addScaledVector(target.vel, dt);
        const contact = sweptContactWindow(projectile, end, target.pos, targetEnd, scenario.radius, Infinity);
        if (contact.bodyFraction !== null) {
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

test('a grazed Fuga hit exists between both endpoints, but not through earlier cover', () => {
  const from = v(9.8, 0, 5.9);
  const to = v(9.8, 0, -5.9);
  const radius = 10.7;
  assert.ok(from.length() > radius && to.length() > radius);
  const { bodyFraction } = sweptContactWindow(from, to, v(), v(), radius, Infinity);
  assert.ok(bodyFraction !== null && bodyFraction > 0 && bodyFraction < 0.5);
  assert.equal(sweptContactWindow(from, to, v(), v(), radius, 0.6).bodyFraction, null);
});
