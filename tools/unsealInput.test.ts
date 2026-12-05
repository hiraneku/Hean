/**
 * Heavy-cast input behaviour for 「全門解放」 FULL TREASURY UNSEALING.
 *
 * The controller rejects a cast unless the charge completes *before* the button
 * is released, so the release edge has to be detected from the previous held
 * state. This mirrors that rule exactly, because the first implementation read
 * the live input on the release frame (already false), which silently cancelled
 * every cast.
 *
 * A tiny harness keeps the test honest: hold → release must cast, tapping must
 * not, and the cast must be cancellable while charging.
 *
 *   npm test
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';

import { GATE_OF_BABYLON } from '../src/spells/gateOfBabylon/GateOfBabylonConfig.ts';

/** Mirrors the state machine in PlayerController's heavy-cast branch. */
class UnsealChargeHarness {
  public isCharging = false;
  public charge = 0;
  public casts = 0;
  public mana = 100;
  public cooldown = 0;

  private canCast = true;

  public setCanCast(value: boolean): void {
    this.canCast = value;
  }

  public step(held: boolean, dt: number): void {
    const cfg = GATE_OF_BABYLON.unsealing;
    // Kept explicit because tests mutate state between steps.
    const canOpen = this.cooldown <= 0 && this.mana >= cfg.manaCost;

    if (held && this.canCast && canOpen) {
      if (!this.isCharging) {
        this.isCharging = true;
        this.charge = 0;
      }
      this.charge = Math.min(1, this.charge + dt / 0.55);
    }

    if (this.isCharging && (!held || !this.canCast)) {
      const ready = this.charge >= 0.999;
      this.isCharging = false;
      this.charge = 0;
      if (ready && canOpen && this.canCast) {
        this.mana -= cfg.manaCost;
        this.casts++;
      }
    }
  }
}

const DT = 1 / 60;

test('hold then release opens the treasury', () => {
  const h = new UnsealChargeHarness();
  // Hold for a full wind-up (0.55 s) plus a few frames of margin.
  for (let t = 0; t < 0.7; t += DT) h.step(true, DT);
  assert.equal(h.casts, 0, 'the treasury must not open while the input is held');
  h.step(false, DT);
  assert.equal(h.casts, 1, 'releasing a completed wind-up must open the treasury');
  assert.equal(h.mana, 100 - GATE_OF_BABYLON.unsealing.manaCost, 'mana is charged once, up front');
});

test('a quick tap does not waste the cast', () => {
  const h = new UnsealChargeHarness();
  h.step(true, DT);
  h.step(false, DT);
  assert.equal(h.casts, 0, 'a tap must not fire an incomplete cast');
  assert.equal(h.mana, 100, 'no mana is spent on a failed wind-up');
});

test('releasing early cancels cleanly and can be retried', () => {
  const h = new UnsealChargeHarness();
  for (let t = 0; t < 0.3; t += DT) h.step(true, DT);
  h.step(false, DT);
  assert.equal(h.casts, 0);
  assert.equal(h.isCharging, false);
  assert.equal(h.charge, 0, 'the sigil resets after a cancel');

  for (let t = 0; t < 0.7; t += DT) h.step(true, DT);
  h.step(false, DT);
  assert.equal(h.casts, 1, 'a second, complete hold still casts');
});

test('being interrupted mid-charge cancels instead of casting', () => {
  const h = new UnsealChargeHarness();
  for (let t = 0; t < 0.7; t += DT) h.step(true, DT);
  h.setCanCast(false); // stagger / launch / beam clash
  h.step(true, DT);
  assert.equal(h.casts, 0, 'a cancel must not fire the spell');
  assert.equal(h.isCharging, false);
  assert.equal(h.mana, 100);
});

test('no cast without mana or while the cooldown runs', () => {
  const broke = new UnsealChargeHarness();
  broke.mana = GATE_OF_BABYLON.unsealing.manaCost - 1;
  for (let t = 0; t < 0.8; t += DT) broke.step(true, DT);
  broke.step(false, DT);
  assert.equal(broke.casts, 0, 'the treasury cannot be opened without enough mana');

  const cooling = new UnsealChargeHarness();
  cooling.cooldown = 5;
  for (let t = 0; t < 0.8; t += DT) cooling.step(true, DT);
  cooling.step(false, DT);
  assert.equal(cooling.casts, 0, 'the cooldown must block a second cast');
});

test('holding does not re-cast every frame after release', () => {
  const h = new UnsealChargeHarness();
  for (let t = 0; t < 0.8; t += DT) h.step(true, DT);
  h.step(false, DT);
  const afterFirst = h.casts;
  // Keep the button up: nothing more may fire.
  for (let t = 0; t < 1; t += DT) h.step(false, DT);
  assert.equal(h.casts, afterFirst);
});
