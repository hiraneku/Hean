/** Hean balance, not lore. Cooldown begins when the last fragments disappear. */
export const EA = {
  manaCost: 52,
  cooldown: 5,
  speed: 1340,
  startRadius: 10.2,
  spread: .132,
  steerSpeed: 4.6, // radians per simulated second
  trackSpeed: 8.2,
  lockCosine: .979,
  assistCosine: .957,
  pushSpeed: 96,
  pushTime: .48,
  damagePerPulse: 32,
  pulseInterval: .25,
  fadeTime: 1.48,
} as const;

/** One score shared by combat, camera, sound, HUD, and the stage VFX. */
export const EA_BEATS = [
  ['summon', 1.32], ['hover', .46], ['raise', .76],
  ['unseal', 1.68], ['lattice', 2.38], ['recall', 2.02],
  ['forge', .96], ['reveal', .62], ['charge', 2.54],
  ['aim', .78], ['focus', .39], ['beam', 8], ['dissolve', 1.39],
] as const;
export type EaPhase = typeof EA_BEATS[number][0];
export const EA_TIMES = Object.fromEntries(EA_BEATS) as Record<EaPhase, number>;
let cursor = 0;
export const EA_OFFSETS = Object.fromEntries(EA_BEATS.map(([phase, duration]) => {
  const start = cursor;
  cursor += duration;
  return [phase, start];
})) as Record<EaPhase, number>;
export const EA_RITUAL_TIME = EA_OFFSETS.beam;

// Keep the original fan as the foundation. The skyward terraces have their
// own widths and heights in metres; these are additions, not a scale factor.
const patternBase = { height: 57, halfWidth: 30, depth: 37 } as const;
const patternTiers = [[80, 39], [109, 50], [139, 60], [168, 64], [193, 62], [216, 54]] as const;
export const EA_PATTERN = {
  base: patternBase, tiers: patternTiers, height: patternTiers[patternTiers.length - 1][0],
  depth: 112, band: 9.2, foundationBeat: .44,
} as const;

export const EA_LABEL: Record<EaPhase, string> = {
  summon: 'KUNCI', hover: 'KUNCI', raise: 'KUNCI', unseal: 'POLA', lattice: 'POLA', recall: 'POLA',
  forge: 'TEMPA', reveal: 'EA', charge: 'ISI', aim: 'BIDIK', focus: 'SIAP', beam: 'BELAH', dissolve: 'SERPIH',
};

export interface EaStatus {
  bossLocked: boolean;
  phase: EaPhase | null;
  cooldown: number; // 0 = ready, 1 = just started
  hasMana: boolean;
}

const clamp = (x: number): number => Math.max(0, Math.min(1, x));
export const eaEase = (x: number, from = 0, to = 1): number => {
  const t = clamp((x - from) / (to - from));
  return t * t * (3 - 2 * t);
};

/** Zero velocity and acceleration on each end of a scored move. */
export function eaGlide(x: number, from = 0, to = 1): number {
  const t = clamp((x - from) / (to - from));
  return t ** 3 * (10 - 15 * t + 6 * t * t);
}

export function eaRadius(distance: number): number {
  return EA.startRadius + EA.spread * Math.max(0, distance);
}

export function eaPatternDepth(height: number): number {
  const { base } = EA_PATTERN;
  const above = Math.max(0, height - base.height);
  return Math.min(height, base.height) * base.depth / base.height +
    above * (EA_PATTERN.depth - base.depth) / (EA_PATTERN.height - base.height);
}

/** Approximate outer span for framing and motes, not a transform on the mesh. */
export function eaPatternHalfSpan(height: number): number {
  const { base, tiers } = EA_PATTERN;
  if (height <= base.height) return base.halfWidth * eaEase(height, 0, 26);
  let y0: number = base.height, w0: number = base.halfWidth;
  for (const [y, w] of tiers) {
    if (height <= y) return w0 + (w - w0) * ((height - y0) / (y - y0));
    y0 = y; w0 = w;
  }
  return w0;
}

// Open the original fan first, then send the same light front into the new
// rails as the camera pulls back. The front is continuous at the old rim.
export function eaPatternRise(progress: number): number {
  const { base, band, height, foundationBeat } = EA_PATTERN;
  const rim = base.height + 6.5;
  return -band + (rim + band) * eaEase(progress, .02, foundationBeat) +
    (height + band - rim) * eaEase(progress, foundationBeat, 1);
}

// Downward mask front, in metres above the key. The mesh does not contract.
export function eaPatternFront(progress: number): number {
  return (EA_PATTERN.height + EA_PATTERN.band * 2) * (1 - eaEase(progress)) - EA_PATTERN.band;
}

export function eaBeamPower(age: number): number {
  return (1 - eaEase(age, EA_TIMES.beam - EA.fadeTime, EA_TIMES.beam)) * (.66 + .34 * eaEase(age, 0, .14));
}

/** Analytic drum angle: no time jumps at cuts, accelerates quadratically,
 * coasts through the aiming beat, and decelerates to an actual stop. */
export function eaRotor(phase: EaPhase, age: number): { angle: number; speed: number } {
  const v = 19.5;
  const charge = EA_TIMES.charge;
  if (phase === 'charge') {
    const t = clamp(age / charge);
    return { angle: v * charge * t ** 3 / 3, speed: t * t };
  }
  const base = charge / 3;
  if (phase === 'aim') return { angle: v * (base + age), speed: 1 };
  if (phase === 'focus') return { angle: v * (base + EA_TIMES.aim + age), speed: 1 };
  const on = EA_TIMES.beam - EA.fadeTime;
  if (phase === 'beam' || phase === 'dissolve') {
    const b = phase === 'dissolve' ? EA_TIMES.beam : age;
    const t = clamp((b - on) / EA.fadeTime);
    return { angle: v * (base + EA_TIMES.aim + EA_TIMES.focus + Math.min(b, on) + EA.fadeTime * (t - t ** 3 + .5 * t ** 4)),
      speed: 1 - eaEase(t) };
  }
  return { angle: 0, speed: 0 };
}
