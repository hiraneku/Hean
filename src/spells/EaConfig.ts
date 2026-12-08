/** Hean balance, not lore. Cooldown begins when the last fragments disappear. */
export const EA = {
  manaCost: 52,
  cooldown: 5,
  range: 300,
  speed: 880,
  startRadius: 6.4,
  endRadius: 32,
  damage: 420,
  fadeTime: 1.18,
} as const;

/** One score shared by combat, camera, sound, HUD, and the stage VFX. */
export const EA_BEATS = [
  ['summon', 1.06], ['catch', .30], ['raise', .69],
  ['unseal', 1.05], ['lattice', 2.02], ['recall', .72],
  ['forge', .73], ['reveal', .46], ['charge', 2.24],
  ['aim', .62], ['focus', .32], ['beam', 5], ['dissolve', 1.16],
] as const;
export type EaPhase = typeof EA_BEATS[number][0];
export const EA_TIMES = Object.fromEntries(EA_BEATS) as Record<EaPhase, number>;
export const EA_RITUAL_TIME = EA_BEATS.slice(0, -2).reduce((sum, [, duration]) => sum + duration, 0);
export const EA_LABEL: Record<EaPhase, string> = {
  summon: 'KUNCI', catch: 'KUNCI', raise: 'KUNCI', unseal: 'POLA', lattice: 'POLA', recall: 'POLA',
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

export function eaRadius(distance: number): number {
  return EA.startRadius + (EA.endRadius - EA.startRadius) * clamp(distance / EA.range);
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
