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
    cooldown: 4.2,
    castRange: 265,
    minCastRange: 9,
    /** The orb stays anchored long enough to be steered or fed a Red. */
    duration: 7.4,
    steerDuration: 3.8,
    steerSpeed: 86,
    pullRadius: 54,
    pullStrength: 31,
    dragRadius: 15,
    dragFactor: 0.62,
    absorbRadius: 7.5,
    maxAbsorb: 14,
  },
  red: {
    manaCost: 18,
    chargedManaCost: 32,
    cooldown: 5.6,
    chargedCooldown: 9.0,
    /** A short, readable wind-up keeps the charged launch dodgeable. */
    windup: 0.16,
    chargedWindup: 0.36,
    speed: 245,
    chargedSpeed: 290,
    maxAge: 1.7,
    radius: 1.85,
    chargedRadius: 2.8,
    damage: 58,
    chargedDamage: 128,
    knockback: 96,
    chargedKnockback: 330,
    launchSeconds: 0.72,
    chargedLaunchSeconds: 1.85,
    blastRadius: 9.5,
    chargedBlastRadius: 16,
    /** Capture envelope around an active Blue; generous enough to feel magnetic. */
    fuseRadius: 24,
  },
  purple: {
    manaCost: 46,
    cooldown: 23,
    /** 48% max HP: lethal only when the Boss is already below half. */
    damageRatio: 0.48,
    fuseRadius: 17,
    chargeTime: 0.86,
    /** How long the fused orb waits for the signature input. */
    holdWindow: 7.5,
    beamLength: 470,
    beamRadius: 3.35,
    beamDuration: 1.05,
    cavityRadius: 5.4,
    cavityLife: 16,
    maxCavities: 5,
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
