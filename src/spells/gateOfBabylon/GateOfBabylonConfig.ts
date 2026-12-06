/**
 * 「王の財宝」 GATE OF BABYLON — central tuning sheet.
 *
 * Every number that shapes the royal armory lives here so designers (and the
 * Grimoire codex) can re-balance the spell without hunting through the
 * controller / projectile / VFX files. Keep this file data-only: no THREE
 * imports, no side effects, so it stays cheap to import and easy to reason about.
 */

import type { GraphicsQuality } from '../../types/game';

/** Physical relic archetypes drawn from the Treasury. */
export type RoyalWeaponVariant = 'sword' | 'spear' | 'axe' | 'royal';

export interface RoyalWeaponVariantSpec {
  id: RoyalWeaponVariant;
  /** Short label shown in HUD / codex. */
  label: string;
  /** Relative draw weight inside the shuffle bag (higher = more common). */
  weight: number;

  // --- Flight -------------------------------------------------------------
  damage: number;
  speed: number;
  knockbackForce: number;
  radius: number;
  maxAge: number;
  /** Per-relic multiplier on the guided flight turn-rate cap. */
  homingScale: number;
  /** Contact explosion size (>= 1.8 carves small craters). */
  explosiveScale: number;
  /** Stagger meter contribution per boss hit. */
  staggerWeight: number;
  /** Visual weapon model scale multiplier. */
  modelScale: number;

  // --- Royal reveal staging (cinematic draw choreography) -----------------
  /** How far behind the aperture plane the relic starts (hidden inside). */
  revealDistance: number;
  /** Extra standoff after the tail clears the aperture; the exit is swept. */
  launchOffset: number;
  /** Seconds of the eased draw from concealed tip to full-profile presentation. */
  drawIn: number;
  /** Seconds the whole relic is on display before the wind-up. */
  peekHold: number;
  /** Seconds of reverse tension: the relic pulls back a few centimetres. */
  windUp: number;
  /** Seconds of the explosive snap out of the gate. */
  launch: number;
  /** How far in front of the gate plane the relic halts during the peek. */
  peekDistance: number;
  /** How far the relic retreats during the wind-up beat. */
  windUpPullback: number;
  /** Hover bob amplitude during the peek, world units. */
  hoverAmplitude: number;
  /** Pitch-up tilt during the peek, radians. */
  peekTilt: number;

  // --- Trail --------------------------------------------------------------
  trailWidth: number;
  trailAge: number;

  // --- Impact -------------------------------------------------------------
  /** Royal impact FX scale multiplier. */
  impactScale: number;
  /** Chromatic punch on launch. */
  chroma: number;
  /** Camera shake on launch (before accessibility scaling). */
  shake: number;
  /** Screen flash on launch (before accessibility scaling). */
  flash: number;
  /** FOV kick on launch, degrees. */
  fovPunch: number;
}

export const ROYAL_VARIANT_SPECS: Record<RoyalWeaponVariant, RoyalWeaponVariantSpec> = {
  sword: {
    id: 'sword',
    label: 'ROYAL SWORD',
    weight: 42,
    damage: 8.2,
    speed: 200,
    knockbackForce: 21,
    radius: 0.42,
    maxAge: 7.5,
    homingScale: 1.0,
    explosiveScale: 1.55,
    staggerWeight: 9,
    modelScale: 1.0,
    revealDistance: 0.58,
    launchOffset: 0.16,
    drawIn: 0.151,
    peekHold: 0.126,
    windUp: 0.072,
    launch: 0.048,
    peekDistance: 0.21,
    windUpPullback: 0.29,
    hoverAmplitude: 0.028,
    peekTilt: 0.1,
    trailWidth: 0.42,
    trailAge: 0.5,
    impactScale: 1.0,
    chroma: 0.025,
    shake: 0.032,
    flash: 0.0,
    fovPunch: 0.52,
  },
  spear: {
    id: 'spear',
    label: 'HEAVENLY SPEAR',
    weight: 26,
    // Faster and thinner: trades raw damage for velocity and reach.
    damage: 6.4,
    speed: 238,
    knockbackForce: 15,
    radius: 0.34,
    maxAge: 6.5,
    homingScale: 1.2,
    explosiveScale: 1.2,
    staggerWeight: 6,
    modelScale: 1.02,
    revealDistance: 0.68,
    launchOffset: 0.2,
    drawIn: 0.127,
    peekHold: 0.101,
    windUp: 0.061,
    launch: 0.042,
    peekDistance: 0.24,
    windUpPullback: 0.31,
    hoverAmplitude: 0.022,
    peekTilt: 0.14,
    trailWidth: 0.3,
    trailAge: 0.38,
    impactScale: 0.82,
    chroma: 0.02,
    shake: 0.024,
    flash: 0.0,
    fovPunch: 0.42,
  },
  axe: {
    id: 'axe',
    label: 'CRESCENT AXE',
    weight: 22,
    // Slower, heavier: rewards spacing and punishes greedy boss dives.
    damage: 12.6,
    speed: 168,
    knockbackForce: 34,
    radius: 0.5,
    maxAge: 8.0,
    homingScale: 0.78,
    explosiveScale: 2.05,
    staggerWeight: 14,
    modelScale: 1.05,
    revealDistance: 0.5,
    launchOffset: 0.12,
    drawIn: 0.205,
    peekHold: 0.142,
    windUp: 0.100,
    launch: 0.057,
    peekDistance: 0.20,
    windUpPullback: 0.32,
    hoverAmplitude: 0.036,
    peekTilt: 0.17,
    trailWidth: 0.52,
    trailAge: 0.62,
    impactScale: 1.22,
    chroma: 0.04,
    shake: 0.064,
    flash: 0.014,
    fovPunch: 0.76,
  },
  royal: {
    id: 'royal',
    label: 'ROYAL TREASURE',
    weight: 10,
    // Rare jackpot relic: exaggerated silhouette, damage, and feedback.
    damage: 19.5,
    speed: 214,
    knockbackForce: 37,
    radius: 0.56,
    maxAge: 8.0,
    homingScale: 1.35,
    explosiveScale: 3.1,
    staggerWeight: 16,
    modelScale: 1.42,
    revealDistance: 0.72,
    launchOffset: 0.22,
    drawIn: 0.240,
    peekHold: 0.161,
    windUp: 0.111,
    launch: 0.063,
    peekDistance: 0.29,
    windUpPullback: 0.38,
    hoverAmplitude: 0.05,
    peekTilt: 0.13,
    trailWidth: 0.66,
    trailAge: 0.72,
    impactScale: 1.55,
    chroma: 0.085,
    shake: 0.10,
    flash: 0.027,
    fovPunch: 1.25,
  },
};

/** Ordered bag seed — the shuffle bag guarantees every variant appears evenly. */
export const ROYAL_VARIANT_ORDER: RoyalWeaponVariant[] = ['sword', 'spear', 'axe', 'royal'];

export interface GateOfBabylonConfig {
  /** Seconds between gates while FIRE is held. */
  fireInterval: number;
  /** Delay between a gate opening and its relic starting to emerge (seconds). */
  royalRevealDelay: number;
  /** Portal pool size. */
  portalPool: number;
  /** Portal lifetime (open -> close). */
  portalLife: number;
  /**
   * Extra open time added to `portalLife` for one gate, keyed by the delay of
   * the relic stage it is hosting. A gate must outlive the relic's whole reveal
   * (draw-in + peek + wind-up + snap), otherwise the weapon emerges from a hole
   * that has already closed.
   */
  portalLifeHeadroom: number;
  /** How many sequential gate shots make a Royal Cascade. */
  cascadeShots: number;
  /** Delay between physical releases in Cascade. */
  cascadeDelay: number;
  /** Delay between the openings that precede the release sequence. */
  cascadeOpenDelay: number;
  /** How many wide gates a scatter fan opens. */
  fanShots: number;
  /** Angular spread (degrees) between fan shots. */
  fanSpreadDeg: number;
  /** Every Nth FIRE trigger escalates into a formation. */
  formationEvery: number;
  /** Portal tilt toward the camera for readability (0..1). */
  cameraTilt: number;
  /** Crosshair exclusion cone, radians (third person). */
  crosshairExclusion: number;
  /** Minimum angle between two consecutive gates, radians (ring spacing). */
  orbitMinSeparation: number;
  /** Damage bonus earned by overlapping apertures at the time of the cast. */
  surroundBonusPerGate: number;
  surroundBonusMax: number;
  /** Max simultaneous gates that count for the surround bonus. */
  surroundMaxGates: number;
  treasury: {
    maxStacks: number;
    /** Seconds a stack survives without a fresh royal hit. */
    stackDuration: number;
    /** Flat bonus damage when the stacks detonate. */
    burstDamage: number;
    /** Burst VFX scale. */
    burstScale: number;
  };
  lights: {
    /** Point lights lent to the brightest portals, per quality tier. */
    high: number;
    balanced: number;
    lite: number;
    color: number;
    distance: number;
    decay: number;
    /** Base intensity while a portal holds open. */
    baseIntensity: number;
    /** Extra intensity during the relic launch burst. */
    launchBoost: number;
  };
  firstPerson: {
    minDepth: number;
    maxDepth: number;
    /** Radius of the full lens in screen widths, including the outer wave. */
    screenRadius: number;
    portraitScreenRadius: number;
  };
  aim: {
    range: number;
    fallbackRange: number;
    depthAssistCone: number;
  };
  guidance: {
    /** Acquire from the caster, independently of camera direction. */
    acquireRange: number;
    /** Slightly wider exit range to prevent HUD and draw jitter at the boundary. */
    retainRange: number;
    /** Flight ranges are measured from the relic, not the caster. */
    pursuitRange: number;
    reacquireRange: number;
    maxLeadTime: number;
    turnRate: number;
    response: number;
    launchBank: number;
  };
  /** Ring spin while a volley is live (radians/second). */
  orbitSpinSpeed: number;
  /** Ring radius breathing amplitude as a fraction of the orbit radius. */
  orbitRadiusBreath: number;
  thirdPerson: {
    /** Inner radius of the treasury ring, metres. The camera sits ~21.5 m out. */
    radiusMin: number;
    radiusVariance: number;
    /** Height of the ring above the player's feet. */
    heightMin: number;
    heightVariance: number;
    /** Gate scale at the ring radius. */
    scale: number;
    portraitScale: number;
    portraitRadiusScale: number;
    /** Hard cap so wide rings never place a gate inside the camera. */
    maxRadius: number;
    /** Alternating lift so consecutive gates sit at different heights (corkscrew). */
    heightJitter: number;
    /** Caps radius-proportional portal scaling so a wide ring stays consistent. */
    ringScaleGainMax: number;
    /** Width of the debug orbit band, as a fraction of its radius. */
    ringThickness: number;
  };
}

export const GATE_OF_BABYLON: GateOfBabylonConfig = {
  fireInterval: 0.24,
  royalRevealDelay: 0.062,
  portalPool: 15,
  portalLife: 0.62,
  portalLifeHeadroom: 0.21,
  cascadeShots: 4,
  cascadeDelay: 0.055,
  cascadeOpenDelay: 0.052,
  fanShots: 3,
  fanSpreadDeg: 17,
  formationEvery: 8,
  cameraTilt: 0.29,
  crosshairExclusion: (13 * Math.PI) / 180,
  // 46° means up to 6 gates can share the ring without ever crowding
  // (360 - 26° aim cone = 334° / 6 ≈ 55° of usable arc each).
  orbitMinSeparation: (46 * Math.PI) / 180,
  surroundBonusPerGate: 0.045,
  surroundBonusMax: 0.135,
  surroundMaxGates: 3,
  treasury: {
    maxStacks: 6,
    stackDuration: 4.0,
    burstDamage: 34,
    burstScale: 2.6,
  },
  lights: {
    high: 3,
    balanced: 2,
    lite: 1,
    color: 0xffc344,
    distance: 18,
    decay: 1.6,
    baseIntensity: 9,
    launchBoost: 17,
  },
  firstPerson: {
    minDepth: 3.0,
    maxDepth: 4.5,
    screenRadius: 0.149,
    portraitScreenRadius: 0.142,
  },
  aim: {
    range: 380,
    fallbackRange: 240,
    depthAssistCone: (17 * Math.PI) / 180,
  },
  guidance: {
    acquireRange: 200,
    retainRange: 220,
    pursuitRange: 255,
    reacquireRange: 225,
    maxLeadTime: 0.5,
    turnRate: 5.8,
    response: 10.5,
    launchBank: (13 * Math.PI) / 180,
  },
  orbitSpinSpeed: 0.34,
  orbitRadiusBreath: 0.03,
  thirdPerson: {
    // A real treasury ring: wide enough to frame Gilgamesh, far enough from the
    // third-person camera (21.5 m back) to read as an arena-scale formation
    // instead of a bracelet around his feet.
    radiusMin: 6.2,
    radiusVariance: 2.8,
    heightMin: 3.5,
    heightVariance: 3.8,
    scale: 2.07,
    portraitScale: 1.47,
    portraitRadiusScale: 0.78,
    maxRadius: 9.4,
    /** Alternating lift so consecutive gates sit at different heights (corkscrew). */
    heightJitter: 0.8,
    /** Caps radius-proportional portal scaling so a wide ring stays consistent. */
    ringScaleGainMax: 1.22,
    ringThickness: 0.12,
  },
};

export function lightBudgetForQuality(quality: GraphicsQuality): number {
  return quality === 'high'
    ? GATE_OF_BABYLON.lights.high
    : quality === 'balanced'
      ? GATE_OF_BABYLON.lights.balanced
      : GATE_OF_BABYLON.lights.lite;
}

export function gateVariantSpec(variant: RoyalWeaponVariant): RoyalWeaponVariantSpec {
  return ROYAL_VARIANT_SPECS[variant];
}
