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

/**
 * 「王の財宝 · 全門解放」 GATE OF BABYLON — FULL TREASURY UNSEALING.
 *
 * The King does not aim; he opens the treasury and lets it fire on its own.
 * Real portals (hero gates) launch projectiles, while the mass of the armory is
 * carried by cheap visual-only echo gates that show hilts waiting to be drawn.
 *
 * Escalation follows the source material: a handful, then dozens, then a
 * surrounding ring. The heavy cost is OPENING the gate — not the weapons — so
 * mana is charged once, up front.
 */
export interface GateOfBabylonUnsealingConfig {
  /** Seconds the treasury stays unsealed. */
  duration: number;
  /** Cooldown in seconds, measured from the END of the unsealing. */
  cooldown: number;
  /** Mana charged when the treasury opens (no per-shot cost afterwards). */
  manaCost: number;
  /** How long the opening wave takes to unfold all gates. */
  openTime: number;
  /** How long the closing recline takes before the last volley. */
  closeTime: number;
  /** Damage multiplier on every relic launched by the unsealing. */
  damageScale: number;
  /** Strongest wave must not out-damage a boss phase on its own. */
  maxHeroGates: number;
  /** Minimum angular gap between two hero gates on a shared ring. */
  heroSeparation: number;

  /** Escalation curve, sampled 0..1 across `duration`. */
  ramp: {
    /** Hero gates alive at the start. */
    startGates: number;
    /** Hero gates alive at the climax. */
    peakGates: number;
    /** Echo gates at the start. */
    startEchoes: number;
    /** Echo gates at the climax (visual only, one draw call). */
    peakEchoes: number;
    /** How aggressively the curve accelerates (1 = linear, >1 = late bloom). */
    curve: number;
  };

  /** Relic cadence per hero gate, in seconds. */
  heroFireInterval: number;
  /** Extra simultaneous shots released in the final volley. */
  finisherVolley: number;
  /** Echo gates show weapon hilts rather than empty rings. */
  echoHiltCount: number;
  /** Echo field radius band (metres from the caster). */
  echoRadiusMin: number;
  echoRadiusVariance: number;
  echoHeightMin: number;
  echoHeightVariance: number;
  /** Broadside arc, in degrees, of the surrounding ring at the climax. */
  surroundArcDeg: number;
  /** Speed at which relics curve toward the target (rad/s). */
  relicTurnRate: number;
  /** Portal scale multiplier for gates opened by the unsealing. */
  heroGateScale: number;
  /** Relics launched per hero gate per volley. */
  relicsPerVolley: number;
}

export interface RoyalWeaponVariantSpec {
  id: RoyalWeaponVariant;
  /** Short label shown in HUD / codex. */
  label: string;
  /** Dramatic cast name used for epic notices. */
  castName: string;
  /** Relative draw weight inside the shuffle bag (higher = more common). */
  weight: number;

  // --- Flight -------------------------------------------------------------
  damage: number;
  speed: number;
  knockbackForce: number;
  radius: number;
  maxAge: number;
  /** Multiplier applied on top of the global homing strength. */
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
  /** Where the projectile physics takes over, in front of the aperture. */
  launchOffset: number;
  /** Seconds of the eased draw from hidden to the half-out "peek" pose. */
  drawIn: number;
  /** Seconds the relic hovers half-drawn, glinting, before the wind-up. */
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
    castName: 'ROYAL SWORD',
    weight: 42,
    damage: 8.2,
    speed: 200,
    knockbackForce: 34,
    radius: 0.42,
    maxAge: 7.5,
    homingScale: 1.0,
    explosiveScale: 1.55,
    staggerWeight: 10,
    modelScale: 1.0,
    revealDistance: 0.58,
    launchOffset: 0.16,
    drawIn: 0.2,
    peekHold: 0.13,
    windUp: 0.09,
    launch: 0.05,
    peekDistance: 0.12,
    windUpPullback: 0.11,
    hoverAmplitude: 0.028,
    peekTilt: 0.1,
    trailWidth: 0.42,
    trailAge: 0.5,
    impactScale: 1.0,
    chroma: 0.18,
    shake: 0.13,
    flash: 0.12,
    fovPunch: 3.8,
  },
  spear: {
    id: 'spear',
    label: 'HEAVENLY SPEAR',
    castName: 'HEAVENLY SPEAR',
    weight: 26,
    // Faster and thinner: trades raw damage for velocity and reach.
    damage: 6.4,
    speed: 238,
    knockbackForce: 26,
    radius: 0.34,
    maxAge: 6.5,
    homingScale: 1.2,
    explosiveScale: 1.2,
    staggerWeight: 8,
    modelScale: 1.02,
    revealDistance: 0.68,
    launchOffset: 0.2,
    drawIn: 0.17,
    peekHold: 0.1,
    windUp: 0.07,
    launch: 0.045,
    peekDistance: 0.22,
    windUpPullback: 0.13,
    hoverAmplitude: 0.022,
    peekTilt: 0.14,
    trailWidth: 0.3,
    trailAge: 0.38,
    impactScale: 0.82,
    chroma: 0.14,
    shake: 0.1,
    flash: 0.1,
    fovPunch: 4.6,
  },
  axe: {
    id: 'axe',
    label: 'CRESCENT AXE',
    castName: 'CRESCENT AXE',
    weight: 22,
    // Slower, heavier: rewards spacing and punishes greedy boss dives.
    damage: 12.6,
    speed: 168,
    knockbackForce: 54,
    radius: 0.5,
    maxAge: 8.0,
    homingScale: 0.78,
    explosiveScale: 2.05,
    staggerWeight: 19,
    modelScale: 1.05,
    revealDistance: 0.5,
    launchOffset: 0.12,
    drawIn: 0.26,
    peekHold: 0.16,
    windUp: 0.11,
    launch: 0.055,
    peekDistance: 0.09,
    windUpPullback: 0.09,
    hoverAmplitude: 0.036,
    peekTilt: 0.17,
    trailWidth: 0.52,
    trailAge: 0.62,
    impactScale: 1.22,
    chroma: 0.2,
    shake: 0.18,
    flash: 0.14,
    fovPunch: 2.8,
  },
  royal: {
    id: 'royal',
    label: 'ROYAL TREASURE',
    castName: 'ROYAL TREASURE',
    weight: 10,
    // Rare jackpot relic: exaggerated silhouette, damage, and feedback.
    damage: 19.5,
    speed: 214,
    knockbackForce: 62,
    radius: 0.56,
    maxAge: 8.0,
    homingScale: 1.35,
    explosiveScale: 3.1,
    staggerWeight: 22,
    modelScale: 1.42,
    revealDistance: 0.72,
    launchOffset: 0.22,
    drawIn: 0.3,
    peekHold: 0.2,
    windUp: 0.13,
    launch: 0.06,
    peekDistance: 0.18,
    windUpPullback: 0.15,
    hoverAmplitude: 0.05,
    peekTilt: 0.13,
    trailWidth: 0.66,
    trailAge: 0.72,
    impactScale: 1.55,
    chroma: 0.34,
    shake: 0.26,
    flash: 0.24,
    fovPunch: 6.5,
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
  /** Delay between cascade gates. */
  cascadeDelay: number;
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
  /** Chance a new gate is placed adjacent to the previous one (combat rhythm). */
  /** Largest angular jump a single new gate may make from the previous one. */
  orbitMaxStep: number;
  /** Occluded portals (behind a monolith) dim to this opacity. */
  occludedOpacity: number;
  /** Base damage multiplier granted while 3+ gates are live. */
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
    maxScreenRadius: number;
    minScale: number;
    maxScale: number;
  };
  /** Ring spin while a volley is live (radians/second). */
  orbitSpinSpeed: number;
  /** Ring radius breathing amplitude as a fraction of the orbit radius. */
  orbitRadiusBreath: number;
  /** Full treasury unsealing (heavy slot). */
  unsealing: GateOfBabylonUnsealingConfig;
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
  royalRevealDelay: 0.1,
  portalPool: 15,
  portalLife: 0.7,
  portalLifeHeadroom: 0.16,
  cascadeShots: 4,
  cascadeDelay: 0.055,
  fanShots: 3,
  fanSpreadDeg: 20,
  formationEvery: 8,
  cameraTilt: 0.24,
  crosshairExclusion: (13 * Math.PI) / 180,
  // 46° means up to 6 gates can share the ring without ever crowding
  // (360 - 26° aim cone = 334° / 6 ≈ 55° of usable arc each).
  orbitMinSeparation: (46 * Math.PI) / 180,
  orbitMaxStep: (155 * Math.PI) / 180,
  occludedOpacity: 0.34,
  surroundBonusPerGate: 0.045,
  surroundBonusMax: 0.18,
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
    baseIntensity: 30,
    launchBoost: 55,
  },
  firstPerson: {
    minDepth: 1.2,
    maxDepth: 2.95,
    maxScreenRadius: 0.44,
    minScale: 0.32,
    maxScale: 0.72,
  },
  orbitSpinSpeed: 0.34,
  orbitRadiusBreath: 0.045,
  /** Full treasury unsealing (heavy slot). */
  unsealing: {
    duration: 10,
    cooldown: 14,
    manaCost: 65,
    openTime: 0.85,
    closeTime: 1.5,
    // Doubling relics per volley halves the per-relic budget so a full cast
    // still lands around 1200-1300 on a 2400 HP boss.
    damageScale: 0.2,
    maxHeroGates: 12,
    heroSeparation: (52 * Math.PI) / 180,
    ramp: {
      startGates: 2,
      peakGates: 10,
      startEchoes: 8,
      peakEchoes: 44,
      curve: 1.65,
    },
    heroFireInterval: 0.26,
    finisherVolley: 3,
    echoHiltCount: 3,
    // The third-person camera sits ~21.5 m back, so the armory wall must sit
    // well behind and above the king; the old 7.5 m ring landed on top of the
    // camera and buried the frame in dots.
    echoRadiusMin: 14.5,
    echoRadiusVariance: 7.5,
    echoHeightMin: 3.6,
    echoHeightVariance: 8.0,
    surroundArcDeg: 210,
    relicTurnRate: 2.1,
    heroGateScale: 2.35,
    relicsPerVolley: 2,
  },
  thirdPerson: {
    // A real treasury ring: wide enough to frame Gilgamesh, far enough from the
    // third-person camera (21.5 m back) to read as an arena-scale formation
    // instead of a bracelet around his feet.
    radiusMin: 6.2,
    radiusVariance: 2.8,
    heightMin: 2.0,
    heightVariance: 3.0,
    scale: 1.2,
    portraitScale: 0.95,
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
