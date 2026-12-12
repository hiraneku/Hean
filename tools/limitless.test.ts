import assert from 'node:assert/strict';
import test from 'node:test';
import { LIMITLESS } from '../src/spells/LimitlessConfig.ts';

test('Hollow Purple cannot erase a healthy Boss from full HP', () => {
  const bossMax = 2400;
  const damage = bossMax * LIMITLESS.purple.damageRatio;
  assert.ok(damage < bossMax, 'a full-health Boss must survive one cast');
  assert.ok(LIMITLESS.purple.damageRatio >= .42, 'Purple still has to feel enormous');
  assert.ok(LIMITLESS.purple.damageRatio <= .5, 'the 50% line is the execution threshold');
});

test('charged Red is a real launch, but keeps a readable wind-up', () => {
  assert.ok(LIMITLESS.red.chargedKnockback > LIMITLESS.red.knockback * 2.5);
  assert.ok(LIMITLESS.red.chargedKnockback >= 600, 'charged Red sends the Boss across the arena');
  assert.ok(LIMITLESS.red.chargedLaunchSeconds >= 2.4);
  assert.ok(LIMITLESS.red.chargedLaunchSeconds > LIMITLESS.red.launchSeconds * 2);
  assert.ok(LIMITLESS.red.chargedWindup > LIMITLESS.red.windup);
  assert.ok(LIMITLESS.red.chargedWindup >= .24, 'the Boss must get a dodge window');
  assert.ok(LIMITLESS.red.chargedManaCost > LIMITLESS.red.manaCost);
});

test('Blue is a control field with a bounded sweep and generous fusion envelope', () => {
  assert.ok(LIMITLESS.blue.pullRadius > LIMITLESS.blue.dragRadius);
  assert.ok(LIMITLESS.blue.captureRadius < LIMITLESS.blue.pullRadius);
  assert.ok(LIMITLESS.blue.cooldown <= 3);
  assert.ok(LIMITLESS.red.cooldown <= 4.2);
  assert.ok(LIMITLESS.red.chargedCooldown <= 7);
  assert.ok(LIMITLESS.blue.steerDuration > 0);
  assert.ok(LIMITLESS.blue.maxAbsorb > 0);
  assert.ok(LIMITLESS.red.fuseRadius > LIMITLESS.purple.fuseRadius);
  assert.ok(LIMITLESS.purple.holdWindow > LIMITLESS.purple.chargeTime);
  assert.ok(LIMITLESS.purple.cooldown <= 16, 'Purple cooldown stays in the new fast-cast band');
  assert.ok(LIMITLESS.purple.cooldown > 8, 'Purple still cannot be spammed every second');
  assert.ok(LIMITLESS.purple.beamRadius >= 5.5, 'Hollow Purple fires as a thick anime-scale corridor');
  assert.ok(LIMITLESS.purple.cavityRadius >= LIMITLESS.purple.beamRadius * 2, 'the wall opening matches the Purple beam width');
});
