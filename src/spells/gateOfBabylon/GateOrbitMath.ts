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

// ============================================================================
// Cinematic relic choreography
// ============================================================================

/** The four beats of a royal relic leaving its Gate. */
export type RevealStage = 'hidden' | 'drawn' | 'peek' | 'windup' | 'snap' | 'flight';

export interface RevealTimeline {
  /** Offsets in seconds from the moment the bolt is spawned. */
  start: number;
  drawnStart: number;
  peekStart: number;
  windupStart: number;
  snapStart: number;
  launchAt: number;
}

/**
 * Builds the staged choreography used by the Gate of Babylon.
 *
 * Narrative beats (all relative to `start`):
 *  1. drawn  — the tip emerges and the whole relic turns out of the aperture
 *  2. peek   — the complete relic, including its grip, is held on display
 *  3. windup — the portal gathers light as the relic retracts and turns to aim
 *  4. snap   — it explodes forward; physics takes over at `launchAt`
 */
export function buildRevealTimeline(opts: {
  start: number;
  drawIn: number;
  peekHold: number;
  windUp: number;
  snap: number;
}): RevealTimeline {
  const start = Math.max(0, opts.start);
  const drawnStart = start;
  const peekStart = drawnStart + Math.max(0.01, opts.drawIn);
  const windupStart = peekStart + Math.max(0, opts.peekHold);
  const snapStart = windupStart + Math.max(0, opts.windUp);
  const launchAt = snapStart + Math.max(0.02, opts.snap);
  return { start, drawnStart, peekStart, windupStart, snapStart, launchAt };
}

/** Total on-screen time before the relic is released. */
export function revealDuration(t: RevealTimeline): number {
  return t.launchAt;
}

export function resolveRevealStage(age: number, t: RevealTimeline): RevealStage {
  if (age < t.start) return 'hidden';
  if (age < t.peekStart) return 'drawn';
  if (age < t.windupStart) return 'peek';
  if (age < t.snapStart) return 'windup';
  if (age < t.launchAt) return 'snap';
  return 'flight';
}

/** Monotonic 0..1 progress between two timeline beats. */
export function stageProgress(age: number, from: number, to: number): number {
  if (to <= from) return age >= to ? 1 : 0;
  return Math.min(1, Math.max(0, (age - from) / (to - from)));
}

export type Ease = 'linear' | 'easeOutCubic' | 'easeInCubic' | 'easeOutBack' | 'easeInOutSine';

export function applyEase(kind: Ease, x: number): number {
  const t = Math.min(1, Math.max(0, x));
  switch (kind) {
    case 'linear':
      return t;
    case 'easeOutCubic': {
      const u = 1 - t;
      return 1 - u * u * u;
    }
    case 'easeInCubic':
      return t * t * t;
    case 'easeOutBack': {
      const c1 = 1.70158;
      const c3 = c1 + 1;
      const u = t - 1;
      return 1 + c3 * u * u * u + c1 * u * u;
    }
    case 'easeInOutSine':
    default:
      return -(Math.cos(Math.PI * t) - 1) * 0.5;
  }
}

export interface RevealPose {
  /** World-space animation offset along the launch direction (always positive = forward). */
  distance: number;
  /** Extra pitch tilt around the launch axis (radians, negative = nose up). */
  pitch: number;
  /** Uniform scale multiplier applied on top of the base relic scale. */
  scale: number;
  /** Amount of the oriented relic's tail clearance to add (0 at the start of the draw). */
  extraction: number;
  /** How far to turn the relic from the shot direction towards its display pose. */
  profile: number;
  /** Charge shared by the relic and the portal during the windup and snap. */
  charge: number;
  /** Whether the relic mesh should be visible at all. */
  visible: boolean;
  /** Current beat, for audio + VFX cueing. */
  stage: RevealStage;
}

/**
 * Samples the full choreography at a given age.
 *
 * Tuned so the silhouette reads: the relic glides out, hovers with a slow bob
 * and a nose-up glint, dips back on the wind-up, then punches forward.
 */
export function sampleRevealPose(
  age: number,
  t: RevealTimeline,
  cfg: {
    revealDistance: number;
    peekDistance: number;
    windUpPullback: number;
    hoverAmplitude: number;
    peekTilt: number;
    /** Distance from the aperture where physics takes over (must match the bolt's release point). */
    releaseDistance: number;
  }
): RevealPose {
  const stage = resolveRevealStage(age, t);

  if (stage === 'hidden') {
    return { distance: -cfg.revealDistance, pitch: 0, scale: 0.86, extraction: 0, profile: 0, charge: 0, visible: false, stage };
  }

  if (stage === 'drawn') {
    const progress = stageProgress(age, t.drawnStart, t.peekStart);
    const p = applyEase('easeOutCubic', progress);
    return {
      // Tip-first, then the profile swings into view as the tail clears the lip.
      distance: -cfg.revealDistance + (cfg.revealDistance + cfg.peekDistance) * p,
      pitch: -cfg.peekTilt * p,
      scale: 0.86 + 0.14 * p,
      extraction: p,
      profile: applyEase('easeInOutSine', (progress - 0.12) / 0.88),
      charge: 0,
      visible: true,
      stage,
    };
  }

  if (stage === 'peek') {
    const local = age - t.peekStart;
    const envelope = Number.isFinite(t.windupStart)
      ? Math.sin(stageProgress(age, t.peekStart, t.windupStart) * Math.PI)
      : applyEase('easeInOutSine', local / 0.11); // Deluge breathes gently while its release is on hold.
    const bob = Math.sin(local * 16) * cfg.hoverAmplitude * envelope;
    const breathe = Math.sin(local * 9) * 0.012 * envelope;
    return {
      distance: cfg.peekDistance + bob,
      pitch: -cfg.peekTilt + Math.sin(local * 11) * 0.018 * envelope,
      scale: 1 + breathe,
      extraction: 1,
      profile: 1,
      charge: 0,
      visible: true,
      stage,
    };
  }

  if (stage === 'windup') {
    const p = applyEase('easeInOutSine', stageProgress(age, t.windupStart, t.snapStart));
    return {
      // Slow pull back = tension before the throw.
      distance: cfg.peekDistance - cfg.windUpPullback * p,
      pitch: -cfg.peekTilt * (1 + p * 0.6),
      scale: 1 + p * 0.035,
      extraction: 1,
      profile: 1 - 0.66 * p,
      charge: p,
      visible: true,
      stage,
    };
  }

  if (stage === 'snap') {
    const progress = stageProgress(age, t.snapStart, t.launchAt);
    const p = applyEase('easeInCubic', progress);
    // Ease out of the wind-up and land exactly on the physics release point so
    // the hand-off to flight is seamless (no one-frame teleport).
    const from = cfg.peekDistance - cfg.windUpPullback;
    const to = cfg.releaseDistance;
    return {
      distance: from + (to - from) * p,
      pitch: -cfg.peekTilt * (1 - p) * 1.6,
      scale: 1 + (1 - p) * 0.035,
      extraction: 1,
      profile: 0.34 * (1 - applyEase('easeOutCubic', progress)),
      charge: 1 - p,
      visible: true,
      stage,
    };
  }

  return { distance: cfg.releaseDistance, pitch: 0, scale: 1, extraction: 1, profile: 0, charge: 0, visible: true, stage };
}


// ============================================================================
// Orbit scheduling (cinematic gate placement)
// ============================================================================

export interface OrbitSlot {
  angle: number;
  radius: number;
}

/**
 * Keeps consecutive gates evenly spaced around the player instead of letting the
 * RNG stack them on top of each other. A jittered golden-angle ladder gives the
 * "ring of gates" silhouette without ever looking like a fixed conveyor belt.
 */
export function scheduleOrbitAngle(
  previousAngle: number | null,
  roll: number,
  jitter = 0.55,
  maxStep = Math.PI
): number {
  if (previousAngle === null) {
    return sampleOrbitAngle({ baseAngle: 0, arcHalf: Math.PI, rollAngle: roll });
  }
  // Golden-angle step (~137.5°) keeps successive gates far apart, capped so a
  // volley reads as one rotating ring rather than teleporting across the arena.
  const golden = Math.PI * (3 - Math.sqrt(5));
  const side = roll < 0.5 ? -1 : 1;
  const step = Math.min(golden * (0.82 + Math.abs(roll - 0.5) * 2 * jitter), maxStep);
  let angle = previousAngle + side * step;
  while (angle > Math.PI) angle -= Math.PI * 2;
  while (angle < -Math.PI) angle += Math.PI * 2;
  return angle;
}

/**
 * Builds an entire ring of gate slots for a cascade, evenly distributed and
 * tilted so alternating gates sit higher/lower for a corkscrew read.
 */
export function buildOrbitRing(
  shots: number,
  baseAngle: number,
  radius: number,
  spin: number
): OrbitSlot[] {
  const slots: OrbitSlot[] = [];
  for (let i = 0; i < shots; i++) {
    const angle = baseAngle + spin + (i / Math.max(1, shots)) * Math.PI * 2;
    slots.push({
      angle: normalizeAngle(angle),
      radius: radius * (i % 2 === 0 ? 1 : 0.88),
    });
  }
  return slots;
}

export function normalizeAngle(angle: number): number {
  let a = angle;
  while (a > Math.PI) a -= Math.PI * 2;
  while (a < -Math.PI) a += Math.PI * 2;
  return a;
}


/**
 * The widest empty arc between the live gates (used by formations so a cascade
 * never stacks on gates that are already open).
 */
export function largestFreeArc(
  liveAngles: number[],
  crosshairAngle: number,
  crosshairCone: number
): { start: number; end: number; center: number; size: number } {
  // Crosshair wedge: pick the representation (centred on +π or -π) that sits
  // furthest from the live gates, then add both of its edges as virtual gates.
  const wedgeA = normalizeAngle(crosshairAngle - crosshairCone);
  const wedgeB = normalizeAngle(crosshairAngle + crosshairCone);
  const wedgeA2 = wedgeA + Math.PI * 2;
  const wedgeB2 = wedgeB + Math.PI * 2;

  const tryBlockers = (offsets: number[]): { start: number; end: number; center: number; size: number } => {
    const sorted = offsets.sort((a, b) => a - b);
    let best = { start: sorted[0], end: sorted[0], center: sorted[0], size: -1 };
    for (let i = 0; i < sorted.length; i++) {
      const start = sorted[i];
      const end = i + 1 < sorted.length ? sorted[i + 1] : sorted[0] + Math.PI * 2;
      const size = end - start;
      if (size > best.size) {
        const center = normalizeAngle(start + size * 0.5);
        best = { start, end, center, size };
      }
    }
    return best;
  };

  let best = { start: 0, end: 0, center: 0, size: -1 };
  const attempts: number[][] = [];
  // Both ways of representing the excluded wedge.
  attempts.push([...liveAngles.map((a) => normalizeAngle(a)), wedgeA, wedgeB]);
  attempts.push([...liveAngles.map((a) => normalizeAngle(a)), wedgeA2, wedgeB2]);
  for (const offsets of attempts) {
    const cand = tryBlockers(offsets);
    if (cand.size > best.size) best = cand;
  }
  if (best.size < 0) {
    return { start: -Math.PI, end: Math.PI, center: 0, size: Math.PI * 2 };
  }
  return best;
}

/** Spreads `count` formation gates evenly across the largest free arc. */
export function spreadAcrossFreeArc(
  liveAngles: number[],
  crosshairAngle: number,
  crosshairCone: number,
  count: number,
  spanFraction = 0.62
): number[] {
  if (count <= 0) return [];
  const arc = largestFreeArc(liveAngles, crosshairAngle, crosshairCone);
  const usable = Math.min(arc.size * spanFraction, Math.PI * 1.35);
  const angles: number[] = [];
  for (let i = 0; i < count; i++) {
    const t = count === 1 ? 0.5 : i / (count - 1);
    angles.push(normalizeAngle(arc.center - usable * 0.5 + usable * t));
  }
  return angles;
}

/**
 * Places a new gate on the ring while respecting a minimum separation from the
 * gates already alive. `avoid` lets the crosshair cone win over even spacing.
 * Returns the chosen angle and the index of the nearest existing gate (used by
 * the player controller to chain the new gate into a real ring).
 */
export function placeGateOnRing(opts: {
  liveAngles: number[];
  minSeparation: number;
  crosshairAngle: number;
  crosshairCone: number;
  roll: () => number;
  attempts?: number;
}): { angle: number; newRing: boolean } {
  const { liveAngles, minSeparation, crosshairAngle, crosshairCone, roll } = opts;
  const attempts = opts.attempts ?? 14;

  const coneOk = (angle: number): boolean =>
    Math.abs(shortestAngleDelta(angle, crosshairAngle)) > crosshairCone;

  const separation = (angle: number): number => {
    let nearest = Math.PI * 2;
    for (const live of liveAngles) {
      nearest = Math.min(nearest, Math.abs(shortestAngleDelta(angle, live)));
    }
    return nearest;
  };

  if (liveAngles.length === 0) {
    for (let i = 0; i < attempts; i++) {
      const angle = sampleOrbitAngle({ baseAngle: 0, arcHalf: Math.PI, rollAngle: roll() });
      if (coneOk(angle)) return { angle, newRing: true };
    }
    return { angle: crosshairAngle + Math.PI, newRing: true };
  }

  // Preferred: grow the ring from the newest gate with a golden-angle step.
  const anchor = liveAngles[liveAngles.length - 1];
  for (let i = 0; i < attempts; i++) {
    const angle = scheduleOrbitAngle(anchor, roll(), 0.55, 2.7);
    if (coneOk(angle) && separation(angle) >= minSeparation) {
      return { angle, newRing: false };
    }
  }

  // Random ring slots that clear both constraints.
  for (let i = 0; i < attempts; i++) {
    const angle = sampleOrbitAngle({ baseAngle: 0, arcHalf: Math.PI, rollAngle: roll() });
    if (coneOk(angle) && separation(angle) >= minSeparation) {
      return { angle, newRing: true };
    }
  }

  // Crowded: pick the middle of the widest REAL gap (gates + the crosshair
  // wedge both block). This is the best separation the geometry allows.
  const resolved = resolveCrowding(liveAngles, crosshairAngle, crosshairCone);
  return { angle: resolved.angle, newRing: true };
}

/** Gentle ring rotation so a held volley feels like a deployed treasury. */
export function ringSpin(time: number, speed: number): number {
  return time * speed;
}

/** Breathing orbit radius: the ring inhales and exhales around the player. */
export function ringRadius(radius: number, time: number, breath: number): number {
  return radius * (1 + Math.sin(time * 1.7) * breath);
}

/**
 * Pushes a freshly placed gate away from any live gate that ended up too close
 * (formations, ring spin and the crosshair guard can all nudge angles). Returns
 * a nudged angle plus how much it moved.
 */
export function separateFromLiveGates(
  angle: number,
  liveAngles: number[],
  minSeparation: number,
  crosshairAngle = 0,
  crosshairCone = 0
): { angle: number; moved: number } {
  if (liveAngles.length === 0) return { angle, moved: 0 };

  const gapFrom = (a: number): number => {
    let nearest = Math.PI * 2;
    for (const live of liveAngles) nearest = Math.min(nearest, Math.abs(shortestAngleDelta(a, live)));
    return nearest;
  };

  if (gapFrom(angle) >= minSeparation) return { angle, moved: 0 };

  // Bisect away from the nearest neighbour first (keeps the volley ordered).
  let nearest = liveAngles[0];
  let nearestGap = Math.PI * 2;
  for (const live of liveAngles) {
    const gap = Math.abs(shortestAngleDelta(angle, live));
    if (gap < nearestGap) {
      nearestGap = gap;
      nearest = live;
    }
  }
  const away = shortestAngleDelta(nearest, angle) >= 0 ? 1 : -1;
  for (let step = 1; step <= 16; step++) {
    const delta = away * step * (minSeparation * 0.2);
    const trial = normalizeAngle(angle + delta);
    if (Math.abs(shortestAngleDelta(trial, crosshairAngle)) <= crosshairCone) continue;
    if (gapFrom(trial) >= minSeparation) {
      return { angle: trial, moved: Math.abs(delta) };
    }
  }

  // Ring genuinely full: fall back to the midpoint of the widest real gap so the
  // formation degrades gracefully instead of stacking gates on one another.
  const resolved = resolveCrowding(liveAngles, crosshairAngle, crosshairCone);
  return { angle: resolved.angle, moved: Math.abs(shortestAngleDelta(angle, resolved.angle)) };
}

// ============================================================================
// Crowding resolver
// ============================================================================

/**
 * Guaranteed non-crowding placement.
 *
 * Treats each living gate + the crosshair wedge as blockers, finds the widest
 * real gap, and returns its midpoint. When the requested minimum separation
 * cannot physically fit (a dense ring of 6 gates in ~334° of usable arc), it
 * degrades gracefully to the best available gap instead of stacking gates.
 *
 * Returns the angle and the separation actually achieved (radians).
 */
export function resolveCrowding(
  liveAngles: number[],
  crosshairAngle: number,
  crosshairCone: number
): { angle: number; achieved: number } {
  const wedgeA = normalizeAngle(crosshairAngle - crosshairCone);
  const wedgeB = normalizeAngle(crosshairAngle + crosshairCone);
  const blockers = [...liveAngles.map((a) => normalizeAngle(a)), wedgeA, wedgeB].sort((a, b) => a - b);

  let bestAngle = wedgeA;
  let bestGap = -1;
  for (let i = 0; i < blockers.length; i++) {
    const start = blockers[i];
    const end = i + 1 < blockers.length ? blockers[i + 1] : blockers[0] + Math.PI * 2;
    const gap = end - start;
    if (gap > bestGap) {
      bestGap = gap;
      bestAngle = normalizeAngle(start + gap * 0.5);
    }
  }
  // Achieved separation = half of the widest gap (equidistant from both sides).
  return { angle: bestAngle, achieved: bestGap * 0.5 };
}
