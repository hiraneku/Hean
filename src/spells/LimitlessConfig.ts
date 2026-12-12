/**
 * Gojo Satoru's Limitless family — tuned around HEAN's 100 HP / 100 MP duel
 * and the Archmage's 2400 HP pool.
 *
 * Design guardrails:
 *  - Blue is control, not damage: it bends trajectories and drags the Boss.
 *  - Red is pure repulsion: a tap is a shove, a full charge is a launch.
 *  - Purple is a union of both: huge damage, but it can never erase a healthy
 *    Boss in one cast, and its corridor always leaves the world readable.
 */
export const LIMITLESS = {
  blue: {
    manaCost: 16,
    cooldown: 2.6,
    castRange: 285,
    minCastRange: 20,
    /** The orb stays anchored long enough to be steered or fed a Red. */
    duration: 7.8,
    steerDuration: 4.0,
    steerSpeed: 92,
    pullRadius: 58,
    pullStrength: 35,
    dragRadius: 18,
    dragFactor: 0.58,
    captureRadius: 36,
    absorbRadius: 7.5,
    maxAbsorb: 14,
  },
  red: {
    manaCost: 18,
    chargedManaCost: 32,
    cooldown: 3.8,
    chargedCooldown: 6.4,
    /** A short, readable wind-up keeps the charged launch dodgeable. */
    windup: 0.14,
    chargedWindup: 0.34,
    speed: 255,
    chargedSpeed: 305,
    maxAge: 1.9,
    radius: 1.85,
    chargedRadius: 2.8,
    damage: 62,
    chargedDamage: 136,
    knockback: 200,
    chargedKnockback: 620,
    launchSeconds: 0.95,
    chargedLaunchSeconds: 2.5,
    blastRadius: 10.5,
    chargedBlastRadius: 18,
    /** Capture envelope around an active Blue; generous enough to feel magnetic. */
    fuseRadius: 28,
  },
  purple: {
    manaCost: 46,
    cooldown: 14,
    /** 48% max HP: lethal only when the Boss is already below half. */
    damageRatio: 0.48,
    fuseRadius: 18,
    chargeTime: 0.8,
    /** How long the fused orb waits for the signature input. */
    holdWindow: 8.0,
    beamLength: 520,
    /** Thick anime-scale corridor; every wall it crosses is cut at this width. */
    beamRadius: 6.0,
    beamDuration: 1.45,
    cavityRadius: 14.0,
    cavityLife: 26,
    maxCavities: 8,
  },
  fusion: {
    slowMo: 0.3,
    /** Blue is consumed and the pair collapses into a single violet core. */
    collapseRadius: 6.5,
  },
} as const;

export type LimitlessKind = 'blue' | 'red' | 'purple';

export interface LimitlessCastResult {
  accepted: boolean;
  manaCost: number;
  reason?: 'cooldown' | 'mana' | 'not-ready' | 'busy';
}

export interface LimitlessHud {
  /** True when the active deck actually carries any Limitless spell. */
  visible: boolean;
  blue: {
    cooldownRatio: number;
    cooldown: number;
    active: boolean;
    steering: boolean;
    canPlace: boolean;
  };
  red: {
    cooldownRatio: number;
    cooldown: number;
    chargeRatio: number;
    charged: boolean;
  };
  purple: {
    cooldownRatio: number;
    cooldown: number;
    fused: boolean;
    armed: boolean;
    chargeRatio: number;
    autoFireIn: number;
  };
  /** BLUE → RED → PURPLE fusion chain, sampled for the HUD. */
  chain: {
    blue: boolean;
    red: boolean;
    purple: boolean;
  };
}
