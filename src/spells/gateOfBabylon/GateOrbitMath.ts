/**
 * Pure geometry + deterministic RNG helpers for 「王の財宝」 Gate of Babylon.
 *
 * Everything in this file is free of THREE and of wall-clock randomness, so it
 * can be unit-tested in Node (see tools/gateOrbitMath.test.ts) and reused by the
 * controller, the projectile system, and the boss telegraph checks.
 */

export interface Vec3Like {
  x: number;
  y: number;
  z: number;
}

export interface OrbitSpawnOptions {
  radiusMin: number;
  radiusVariance: number;
  heightMin: number;
  heightVariance: number;
  /** Multiplier applied to the orbit radius (portrait screens shrink it). */
  radiusScale?: number;
  /** Base angle, radians. Forward is angle 0. */
  baseAngle: number;
  /** Half-width of the allowed arc, radians (Math.PI = full 360° orbit). */
  arcHalf: number;
  /** Normalised random in [0,1). */
  rollRadius: number;
  rollAngle: number;
  rollHeight: number;
}

/**
 * Deterministic 32-bit RNG (mulberry32). Small, fast, and good enough for
 * cosmetic variety; keeps tests reproducible and removes Math.random jitter.
 */
export function createRng(seed: number): () => number {
  let t = seed >>> 0;
  return () => {
    t += 0x6d2b79f5;
    let r = t;
    r = Math.imul(r ^ (r >>> 15), r | 1);
    r ^= r + Math.imul(r ^ (r >>> 7), r | 61);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Weighted shuffle bag. Unlike `index % 3`, this guarantees an even distribution
 * of variants over a short window while still feeling unpredictable.
 */
export function createShuffleBag<T extends string>(
  entries: { id: T; weight: number }[],
  roll: () => number
): () => T {
  let bag: T[] = [];

  const refill = (): void => {
    const pool: T[] = [];
    for (const entry of entries) {
      const count = Math.max(1, Math.round(entry.weight));
      for (let i = 0; i < count; i++) pool.push(entry.id);
    }
    // Fisher–Yates
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(roll() * (i + 1));
      const tmp = pool[i];
      pool[i] = pool[j];
      pool[j] = tmp;
    }
    bag = pool;
  };

  refill();

  return () => {
    if (bag.length === 0) refill();
    return bag.pop() as T;
  };
}

/**
 * Returns the angle (radians) of a gate around the player.
 * Forward = 0, side = +π/2, behind = ±π.
 */
export function sampleOrbitAngle(opts: Pick<OrbitSpawnOptions, 'baseAngle' | 'arcHalf' | 'rollAngle'>): number {
  const half = Math.max(0, Math.min(Math.PI, opts.arcHalf));
  const offset = (opts.rollAngle * 2 - 1) * half;
  let angle = opts.baseAngle + offset;
  while (angle > Math.PI) angle -= Math.PI * 2;
  while (angle < -Math.PI) angle += Math.PI * 2;
  return angle;
}

/** Picks a gate orbit radius, portrait screens pull the ring slightly inward. */
export function sampleOrbitRadius(opts: OrbitSpawnOptions): number {
  const scale = opts.radiusScale ?? 1;
  const roll = Math.min(1, Math.max(0, opts.rollRadius));
  return (opts.radiusMin + roll * opts.radiusVariance) * scale;
}

/**
 * Angular distance to the crosshair direction, radians. Used to keep gates out
 * of the player's aim cone so the target never disappears behind VFX.
 */
export function angleBetweenDirections(a: Vec3Like, b: Vec3Like): number {
  const la = Math.hypot(a.x, a.y, a.z);
  const lb = Math.hypot(b.x, b.y, b.z);
  if (la < 1e-6 || lb < 1e-6) return Math.PI;
  const dot = (a.x * b.x + a.y * b.y + a.z * b.z) / (la * lb);
  return Math.acos(Math.min(1, Math.max(-1, dot)));
}

/**
 * Re-rolls an angle until the gate is outside the crosshair cone.
 * Deterministic: uses the supplied roll function.
 */
export function avoidCrosshairCone(
  baseAngle: number,
  arcHalf: number,
  crosshairAngle: number,
  crosshairCone: number,
  roll: () => number,
  attempts = 6
): number {
  let angle = baseAngle;
  for (let i = 0; i < attempts; i++) {
    if (Math.abs(shortestAngleDelta(angle, crosshairAngle)) > crosshairCone) {
      return angle;
    }
    angle = sampleOrbitAngle({ baseAngle, arcHalf, rollAngle: roll() });
  }
  return angle;
}

/** Signed shortest angular difference b - a, in (-π, π]. */
export function shortestAngleDelta(a: number, b: number): number {
  let d = b - a;
  while (d > Math.PI) d -= Math.PI * 2;
  while (d < -Math.PI) d += Math.PI * 2;
  return d;
}

export interface FormationShot {
  /** Seconds after the trigger before the gate opens. */
  delay: number;
  /** Angle offset around the player, radians. */
  angleOffset: number;
  /** Orbit radius multiplier. */
  radiusScale: number;
  /** Portal scale multiplier. */
  scaleMultiplier: number;
  /** Aim convergence: 0 fires straight forward, 1 converges on the aim point. */
  converge: number;
}

/** Royal Cascade: gates open one after another, all converging on the aim point. */
export function buildCascadeFormation(shots: number, delay: number): FormationShot[] {
  const list: FormationShot[] = [];
  for (let i = 0; i < shots; i++) {
    list.push({
      delay: i * delay,
      angleOffset: (i % 2 === 0 ? 1 : -1) * (0.12 + i * 0.08),
      radiusScale: 1.0 + (i % 2) * 0.14,
      scaleMultiplier: 0.92 + (i % 3) * 0.06,
      converge: 1,
    });
  }
  return list;
}

/** Fan: gates spread across an arc so the volley brackets the target. */
export function buildFanFormation(shots: number, spreadDeg: number): FormationShot[] {
  const list: FormationShot[] = [];
  const spread = (spreadDeg * Math.PI) / 180;
  for (let i = 0; i < shots; i++) {
    const t = shots <= 1 ? 0 : i / (shots - 1) - 0.5;
    list.push({
      delay: i * 0.02,
      angleOffset: t * spread * 2,
      radiusScale: 1,
      scaleMultiplier: 0.88,
      converge: 0.72,
    });
  }
  return list;
}

/**
 * Tilt a gate normal toward the camera so the aperture stays readable instead
 * of collapsing into an edge-on sliver. Both vectors are unit length.
 */
export function tiltGateNormal(launchDir: Vec3Like, toCamera: Vec3Like, amount: number): Vec3Like {
  const t = Math.min(1, Math.max(0, amount));
  const x = launchDir.x * (1 - t) + toCamera.x * t;
  const y = launchDir.y * (1 - t) + toCamera.y * t;
  const z = launchDir.z * (1 - t) + toCamera.z * t;
  const len = Math.hypot(x, y, z);
  if (len < 1e-6) return { x: launchDir.x, y: launchDir.y, z: launchDir.z };
  return { x: x / len, y: y / len, z: z / len };
}

/** 0..1 camera occlusion dim factor; `blocked` comes from a single ray test. */
export function occlusionOpacity(blocked: boolean, dimmed: number): number {
  return blocked ? Math.min(1, Math.max(0, dimmed)) : 1;
}

/** Extra damage multiplier for surrounding the target with live gates. */
export function surroundBonus(liveGates: number, perGate: number, maxGates: number, cap: number): number {
  const counted = Math.min(Math.max(0, liveGates), maxGates);
  return Math.min(cap, counted * perGate);
}

/**
 * Encoded treasury stacks -> burst damage. Returns `null` until full so callers
 * can simply test the result instead of duplicating the threshold logic.
 */
export function treasuryBurstDamage(
  stacks: number,
  maxStacks: number,
  burstDamage: number
): number | null {
  if (stacks < maxStacks) return null;
  return burstDamage;
}
