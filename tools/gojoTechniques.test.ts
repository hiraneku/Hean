import assert from 'node:assert/strict';
import test from 'node:test';
import * as THREE from 'three';
import { GojoTechniques } from '../src/combat/GojoTechniques.ts';
import type { AudioSystem } from '../src/engine/AudioSystem';
import type { ArenaWorld } from '../src/world/ArenaWorld';
import type { DestructionSystem } from '../src/world/DestructionSystem';
import type { BossAI } from '../src/combat/BossAI';
import type { BoltSpawnOptions, MagicBolt, ProjectileSystem } from '../src/combat/ProjectileSystem';
import {
  GOJO_BLUE,
  GOJO_PURPLE,
  GOJO_RED,
  cappedPurpleDamage,
  purpleImpactScarKind,
  redShotStats,
  sweptSphereContactFraction,
} from '../src/spells/GojoTechniquesConfig.ts';

test('Reversal Red interpolates tap and full-charge damage, force, speed, mana, and cooldown', () => {
  const tap = redShotStats(0);
  const partial = redShotStats(0.5);
  const full = redShotStats(1);

  assert.equal(tap.damage, GOJO_RED.tapDamage);
  assert.equal(tap.knockback, GOJO_RED.tapKnockback);
  assert.equal(tap.speed, GOJO_RED.tapSpeed);
  assert.equal(tap.manaCost, GOJO_RED.tapManaCost);
  assert.equal(tap.cooldown, GOJO_RED.tapCooldown);
  assert.equal(tap.charged, false);
  assert.ok(partial.damage > tap.damage && partial.damage < full.damage);
  assert.equal(full.damage, GOJO_RED.fullChargeDamage);
  assert.equal(full.knockback, GOJO_RED.fullChargeKnockback);
  assert.equal(full.speed, GOJO_RED.fullChargeSpeed);
  assert.equal(full.manaCost, GOJO_RED.fullChargeManaCost);
  assert.equal(full.cooldown, GOJO_RED.fullChargeCooldown);
  assert.equal(full.charged, true);
  assert.equal(redShotStats(GOJO_RED.minimumCharge).charged, true);
  assert.equal(redShotStats(-2).charge, 0);
  assert.equal(redShotStats(2).charge, 1);
});

test('a swept Red shot detects real Blue-core crossings and ignores off-path segments', () => {
  const center = new THREE.Vector3(0, 0, 0);
  const through = sweptSphereContactFraction(
    new THREE.Vector3(-6, 0, 0),
    new THREE.Vector3(6, 0, 0),
    center,
    GOJO_BLUE.fieldRadius,
  );
  assert.ok(through !== null);
  assert.ok(Math.abs(through - (6 - GOJO_BLUE.fieldRadius) / 12) < 1e-8);
  assert.equal(
    sweptSphereContactFraction(
      new THREE.Vector3(-6, 8, 0),
      new THREE.Vector3(6, 8, 0),
      center,
      GOJO_BLUE.fieldRadius,
    ),
    null,
  );
  assert.equal(
    sweptSphereContactFraction(new THREE.Vector3(0, 0, 0), new THREE.Vector3(8, 0, 0), center, 1),
    0,
  );
});

test('a real swept Red-through-Blue contact fuses only when the Signature gate accepts it', () => {
  const scene = new THREE.Scene();
  let fusionEnabled = false;
  let fusionCalls = 0;
  const spawned: BoltSpawnOptions[] = [];
  const world = {
    raycast: () => null,
  } as unknown as ArenaWorld;
  const destruction = {
    spawnDust() {},
  } as unknown as DestructionSystem;
  const projectiles = {
    bolts: [] as MagicBolt[],
    spawnBolt: (options: BoltSpawnOptions) => {
      spawned.push(options);
      return {} as MagicBolt;
    },
  } as unknown as ProjectileSystem;
  const audio = {
    playMagicBolt() {},
    playBeamFire() {},
  } as unknown as AudioSystem;
  const gojo = new GojoTechniques(
    scene,
    world,
    destruction,
    projectiles,
    audio,
    () => fusionEnabled,
    () => { fusionCalls++; return true; },
  );

  try {
    const origin = new THREE.Vector3();
    const direction = new THREE.Vector3(0, 0, -1);
    gojo.castBlue(origin, direction, new THREE.Vector3(0, 0, -100));
    const boss = {
      pos: new THREE.Vector3(),
      applyGojoBluePull() {},
    } as unknown as BossAI;
    gojo.update(1, boss, new THREE.Vector3(0, 4, 10));

    const red = {
      pos: new THREE.Vector3(0, 0, -50),
      vel: new THREE.Vector3(0, 0, -20),
      radius: 1,
      active: true,
      gojoTechnique: 'red',
    } as MagicBolt;
    assert.equal(gojo.resolveBoltContact(red, red.pos.clone(), Infinity, 0.2), null,
      'fusion cannot resolve beyond an earlier contact fraction');
    assert.equal(gojo.resolveBoltContact(red, red.pos.clone(), Infinity, 1), null,
      'a locked or cooling Signature leaves Blue and Red independent');
    assert.equal(fusionCalls, 0);

    fusionEnabled = true;
    const contact = gojo.resolveBoltContact(red, red.pos.clone(), Infinity, 1);
    assert.equal(contact?.kind, 'fusion');
    assert.equal(fusionCalls, 1);
    assert.equal(spawned.length, 1);
    assert.equal(spawned[0].gojoTechnique, 'purple');
    assert.equal(spawned[0].style, 'hollow_purple');
    assert.ok(spawned[0].origin.distanceTo(red.pos) < 1e-8);
  } finally {
    gojo.dispose();
  }
});

test('Purple damage is devastating but never reduces a living target below one HP', () => {
  assert.equal(cappedPurpleDamage(2400, GOJO_PURPLE.damage), GOJO_PURPLE.damage);
  assert.equal(cappedPurpleDamage(100, GOJO_PURPLE.damage), 99);
  assert.equal(cappedPurpleDamage(1, GOJO_PURPLE.damage), 0);
  assert.equal(cappedPurpleDamage(0, GOJO_PURPLE.damage), 0);
  for (let hp = 2; hp <= 900; hp += 7) {
    const damage = cappedPurpleDamage(hp, GOJO_PURPLE.damage);
    assert.ok(damage >= 0 && hp - damage >= 1);
  }
});

test('Purple impact geometry classifies grazing strikes as crescents and head-on hits as circles', () => {
  const normal = new THREE.Vector3(0, 1, 0);
  assert.equal(purpleImpactScarKind(new THREE.Vector3(0, -1, 0), normal), 'circle');
  assert.equal(purpleImpactScarKind(new THREE.Vector3(1, -0.1, 0), normal), 'crescent');
  assert.equal(purpleImpactScarKind(new THREE.Vector3(), normal), 'circle');
  assert.equal(purpleImpactScarKind(new THREE.Vector3(1, 0, 0), new THREE.Vector3()), 'circle');
});
