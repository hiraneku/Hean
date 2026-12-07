import assert from 'node:assert/strict';
import test from 'node:test';
import { Vector2 } from 'three';
import { DelugeImpactFrames } from '../src/engine/DelugeImpactFrames.ts';

const air = new Vector2(.7, .65), stone = new Vector2(.4, .21);

test('contacts in the same step still print two ink frames at their independent anchors', () => {
  const frames = new DelugeImpactFrames();
  frames.strike('air', air, .45);
  frames.strike('terrain', stone, .45);
  assert.equal(frames.sample()?.mode, 1);
  assert.ok(frames.sample()?.center.equals(air));
  frames.update(.060);
  assert.equal(frames.sample()?.mode, 4);
  assert.equal(frames.sample()?.intensity, .45);
  frames.update(.031);
  assert.equal(frames.sample()?.mode, 2);
  assert.ok(frames.sample()?.center.equals(stone));
  frames.update(.047);
  assert.equal(frames.sample()?.mode, 3);
  frames.update(.07);
  assert.equal(frames.sample()?.mode, 61);
  frames.update(.25);
  assert.equal(frames.sample(), null);
});

test('an air miss does not create an ink beat before terrain; zero flash and reset suppress pending frames', () => {
  const frames = new DelugeImpactFrames();
  frames.strike('air', air, 0);
  assert.equal(frames.sample(), null);
  frames.strike('terrain', stone, 1);
  assert.equal(frames.sample()?.mode, 2);
  frames.strike('air', air, 1);
  frames.strike('terrain', stone, 1);
  frames.clear();
  frames.update(.10);
  assert.equal(frames.sample(), null);
});
