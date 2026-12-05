import assert from 'node:assert/strict';
import test from 'node:test';
import * as THREE from 'three';
import { GATE_OF_BABYLON as gate, ROYAL_VARIANT_SPECS as variants } from '../src/spells/gateOfBabylon/GateOfBabylonConfig.ts';
import {
  canAcquireRoyalTarget, canPursueRoyalTarget, royalInterceptTime, royalLaunchHeading, steerRoyalVelocity,
} from '../src/spells/gateOfBabylon/RoyalGuidance.ts';
import { royalContactWindow } from '../src/spells/gateOfBabylon/RoyalVolleyMath.ts';

const v = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const near = (a: number, b: number, epsilon = 1e-8) => assert.ok(Math.abs(a - b) < epsilon, `${a} ≠ ${b}`);

test('auto-acquisition works in any direction, only on a live boss within the caster range', () => {
  const caster = v(20, 60, 40);
  const edge = gate.guidance.acquireRange;
  assert.ok(canAcquireRoyalTarget(caster, v(20, 60, 40 + edge), true));
  assert.ok(canAcquireRoyalTarget(caster, v(20 - edge, 60, 40), true));
  assert.ok(canAcquireRoyalTarget(caster, v(20, 60 + edge, 40), true));
  assert.equal(canAcquireRoyalTarget(caster, v(20 + edge + 0.01, 60, 40), true), false);
  assert.equal(canAcquireRoyalTarget(caster, v(10, 60, 45), false), false);
});

test('only a live target within pursuit distance can continue steering a guided bolt', () => {
  const pos = v();
  assert.equal(canPursueRoyalTarget(pos, null), false);
  assert.equal(canPursueRoyalTarget(pos, { pos: v(gate.guidance.pursuitRange + 0.01), vel: v() }), false);
  assert.ok(canPursueRoyalTarget(pos, { pos: v(gate.guidance.pursuitRange), vel: v() }));
});

test('intercept time leads a strafe, handles equal speeds and falls back to direct aim for an outrunning target', () => {
  near(royalInterceptTime(v(0, 0, -80), v(60), 100), 1);
  near(royalInterceptTime(v(0, 0, -80), v(0, 0, 100), 100), 0.4);
  assert.equal(royalInterceptTime(v(0, 0, -80), v(0, 0, -120), 100), 0);
  assert.equal(royalInterceptTime(v(), v(0, 0, 21), 100), 0);
});

test('guided Fan leaves different angles and the launch bank vanishes point-blank', () => {
  const target = { pos: v(0, 0, -90), vel: v() };
  const forward = v(0, 0, -1);
  const bank = 0.34;
  const right = v(1, 0, 0);
  const leftLane = royalLaunchHeading(v(), target, 200, -bank, right, forward);
  const rightLane = royalLaunchHeading(v(), target, 200, bank, right, forward);
  near(leftLane.angleTo(rightLane), 2 * bank);
  near(leftLane.length(), 1);
  target.pos.z = -4;
  near(royalLaunchHeading(v(), target, 200, bank, right, forward).angleTo(forward), 0);
});

test('a target directly behind the current trajectory produces a bounded turn with constant speed', () => {
  const start = v(0, 0, -238);
  const velocity = start.clone();
  const dt = 1 / 25;
  steerRoyalVelocity(velocity, v(), { pos: v(0, 0, 90), vel: v() }, 238, variants.spear.homingScale, dt);
  const turn = velocity.angleTo(start);
  assert.ok(turn > 0.01 && turn < gate.guidance.turnRate * variants.spear.homingScale * dt + 1e-8);
  near(velocity.length(), 238);
});

test('guided relics catch a lateral dodge at 25 and 60 Hz without altering the body sweep', () => {
  for (const dt of [1 / 25, 1 / 60]) {
    for (const spec of Object.values(variants)) {
      const pos = v();
      const target = { pos: v(86, 9, 40), vel: v(-10, 7, 36) };
      const initial = royalLaunchHeading(pos, target, spec.speed, 0.34, v(1), v(0, 0, -1));
      const velocity = initial.clone().multiplyScalar(spec.speed);
      let hit = false;
      let bent = 0;
      for (let sim = 0; sim < 1.6; sim += dt) {
        const old = target.pos.clone();
        if (sim >= 0.28) target.vel.set(-33, -8, 0);
        target.pos.addScaledVector(target.vel, dt);
        steerRoyalVelocity(velocity, pos, target, spec.speed, spec.homingScale, dt);
        bent = Math.max(bent, velocity.angleTo(initial));
        const end = pos.clone().addScaledVector(velocity, dt);
        const { bodyFraction } = royalContactWindow(pos, end, old, target.pos, 4.4 + spec.radius, Infinity);
        if (bodyFraction !== null) {
          hit = true;
          break;
        }
        pos.copy(end);
      }
      assert.ok(bent > 0.18, `flight should curve: ${spec.id} ${dt}`);
      assert.equal(hit, true, `${spec.id} missed at ${1 / dt} Hz`);
    }
  }
});
