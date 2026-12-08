/** Hean balance, not lore. Cooldown begins when the last fragments disappear. */
export const EA = {
  manaCost: 52,
  cooldown: 5,
  speed: 1340,
  startRadius: 6.8,
  spread: .093,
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

// Real dimensions of the architectural fan; aspect ratio changes the camera,
// never the scale/height of the structure.
export const EA_PATTERN = { height: 216, halfWidth: 46, depth: 93, band: 18.5 } as const;
export const EA_LABEL: Record<EaPhase, string> = {
  summon: 'KUNCI', hover: 'KUNCI', raise: 'KUNCI', unseal: 'POLA', lattice: 'POLA', recall: 'POLA',
  forge: 'TEMPA', reveal: 'EA', charge: 'ISI', aim: 'BIDIK', focus: 'SIAP', beam: 'BELAH', dissolve: 'SERPIH',
};

export interface EaStatus {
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
