/**
 * 「王の財宝 · 全門解放」 FULL TREASURY UNSEALING — pure scheduling math.
 *
 * The Gate of Babylon never fires a fixed volley; it opens a treasury and lets
 * the armory fire on its own. In the source material the volume escalates —
 * a handful of portals, then dozens, then a surrounding ring — and every hero
 * projectile is retrieved back into the vault afterwards.
 *
 * This module owns the shape of that escalation so the controller only has to
 * render it. No THREE, no DOM: cheap to import and directly testable.
 */

import type { GateOfBabylonUnsealingConfig } from './GateOfBabylonConfig';

export type UnsealingPhase = 'idle' | 'opening' | 'escalating' | 'climax' | 'closing' | 'done';

export interface UnsealingState {
  /** Seconds since the treasury opened. */
  age: number;
  /** 0..1 progress across the whole unsealing. */
  progress: number;
  phase: UnsealingPhase;
  /** Hero gates that should be open right now (real, firing portals). */
  heroGates: number;
  /** Echo gates that should be visible right now (visual only). */
  echoGates: number;
  /** Ramp 0..1 with the escalation curve applied. */
  intensity: number;
  /** True during the final simultaneous volley. */
  finisher: boolean;
}

/** Clamped 0..1 position of `t` inside `[from, to]`. */
export function phaseProgress(t: number, from: number, to: number): number {
  if (to <= from) return t >= to ? 1 : 0;
  return Math.min(1, Math.max(0, (t - from) / (to - from)));
}

/**
 * Escalation curve.
 *
 * `curve > 1` keeps the early seconds restrained and lets the treasury bloom
 * late — matching the anime, where Gilgamesh starts with a couple of portals
 * and only opens the full armory once he is serious.
 */
export function escalationCurve(t: number, curve: number): number {
  const x = Math.min(1, Math.max(0, t));
  const k = Math.max(0.0001, curve);
  return Math.pow(x, k);
}

/** Linear interpolation helper (kept local so the module stays dependency-free). */
function mix(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/**
 * Resolve the whole unsealing at a given age.
 *
 * Timeline (defaults from config):
 *   0                 → opening, gates unfold behind the king
 *   openTime          → escalating, hero gates appear one by one
 *   duration-closeTime→ climax, the surrounding ring is complete
 *   duration          → closing, final simultaneous volley
 */
export function resolveUnsealing(
  age: number,
  cfg: GateOfBabylonUnsealingConfig
): UnsealingState {
  const duration = Math.max(0.2, cfg.duration);
  const closeTime = Math.min(cfg.closeTime, duration * 0.5);
  const climaxAt = duration - closeTime;
  const progress = Math.min(1, Math.max(0, age / duration));

  // Before the gates finish unfolding, the treasury is only warming up.
  const rampT = escalationCurve(
    phaseProgress(age, cfg.openTime * 0.5, climaxAt),
    cfg.ramp.curve
  );

  const heroGates = Math.round(
    mix(cfg.ramp.startGates, cfg.ramp.peakGates, rampT)
  );
  const echoGates = Math.round(
    mix(cfg.ramp.startEchoes, cfg.ramp.peakEchoes, rampT)
  );

  let phase: UnsealingPhase;
  if (age < 0) phase = 'idle';
  else if (age < cfg.openTime) phase = 'opening';
  else if (age < climaxAt) phase = 'escalating';
  else if (age < duration) phase = 'climax';
  else phase = 'done';

  // Closing gets its own beat: the ring holds while the last volley lands.
  const closing = phase === 'climax' || phase === 'done';

  return {
    age,
    progress,
    phase,
    heroGates: Math.min(cfg.maxHeroGates, Math.max(0, heroGates)),
    echoGates: Math.max(0, echoGates),
    intensity: rampT,
    finisher: closing,
  };
}

/**
 * Hero gate ring slots for `count` portals, wrapped behind the caster.
 *
 * Uses the treasury ring convention shared with the volley code:
 * `x = right`, `z = forward`, i.e. 90° points down the aim line. Behind the
 * king is therefore 270°, and the arc is centred there so the aim cone stays
 * clear. Returned bearings are normalised to [0, 2π).
 */
export function heroRingSlots(count: number, cfg: GateOfBabylonUnsealingConfig): number[] {
  const n = Math.max(1, Math.floor(count));
  const arc = (cfg.surroundArcDeg * Math.PI) / 180;
  // Centre the arc on 270° (behind the caster), clamped to the useful range.
  const span = Math.min(arc, Math.PI * 2 - 0.2);
  const behind = Math.PI * 1.5;
  const start = behind - span * 0.5;
  if (n === 1) return [behind];
  const slots: number[] = [];
  for (let i = 0; i < n; i++) {
    const raw = start + (span * i) / (n - 1);
    const wrapped = ((raw % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
    slots.push(wrapped);
  }
  return slots;
}

/**
 * Per-gate firing cadence.
 *
 * Gates do not fire in lockstep — a shared beat would read as a single machine
 * gun. Each gate gets a small deterministic offset so the volley sounds and
 * looks like an armory, not a metronome.
 */
export function gateFireOffset(index: number, interval: number): number {
  // Golden-ratio staggering keeps offsets from ever lining up.
  const phi = 0.6180339887498949;
  return ((index * phi) % 1) * interval;
}

/**
 * Whether this gate crossed a fire beat on the current frame.
 *
 * Cadence only — the final simultaneous volley is triggered once by the
 * controller, so it must not be expressed here (a per-frame `true` would fire
 * a relic every tick).
 */
export function shouldGateFire(
  gateAge: number,
  gateIndex: number,
  interval: number,
  dt: number
): boolean {
  if (gateAge <= 0) return false;
  const step = Math.max(0.05, interval);
  const offset = gateFireOffset(gateIndex, step);
  const beat = Math.floor((gateAge + offset) / step);
  const previous = Math.floor((gateAge + offset - Math.max(1e-4, dt)) / step);
  return beat !== previous;
}

/**
 * Damage budget sanity check used by tuning tests.
 *
 * Rough expected output of a full unsealing: average hero gates over the window
 * × shots per gate × per-relic damage. Kept here so balance is verifiable.
 */
export function estimateUnsealingDamage(
  cfg: GateOfBabylonUnsealingConfig,
  relicDamage: number
): number {
  const duration = Math.max(0.2, cfg.duration);
  const closeTime = Math.min(cfg.closeTime, duration * 0.5);
  const activeWindow = duration - cfg.openTime * 0.5 - closeTime * 0.5;

  // Sample the ramp to find the mean number of hero gates.
  let sum = 0;
  const samples = 40;
  for (let i = 0; i < samples; i++) {
    const age = cfg.openTime * 0.5 + (activeWindow * i) / (samples - 1);
    sum += resolveUnsealing(age, cfg).heroGates;
  }
  const meanGates = sum / samples;
  const shotsPerGate = activeWindow / Math.max(0.05, cfg.heroFireInterval);
  return meanGates * shotsPerGate * relicDamage * cfg.damageScale;
}
