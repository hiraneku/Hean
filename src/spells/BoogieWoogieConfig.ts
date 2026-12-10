import * as THREE from 'three';

export const BOOGIE_WOOGIE = {
  maxCharges: 7,
  rechargeDuration: 1.28,
  manaCost: 8,
  perfectDodgeManaBonus: 22,
  range: 215,
  holdThreshold: 0.16,
  maxHoldDuration: 1.55,
  chainLock: 0.11,
  feintCooldown: 0.58,
  disorientDuration: 0.78,
  blindspotDamageMult: 1.25,
  blindspotBonusStagger: 18,
  feintBaitDuration: 0.92,
  imbueDuration: 9.5,
  pebbleSpeed: 148,
  pebbleGravity: 24,
  pebbleLifetime: 4.2,
  pebbleRadius: 0.68,
  maxPebbles: 4,
  friendlyFireRadius: 74,
  hitstop: 0.036,

  // 530,000 IQ Upgrades: Polyrhythm, Conditioning Mindgame, Smart Flank Ricochet & Guillotine Crush
  maxRhythmStacks: 4,
  rhythmWindow: 4.0,
  rhythmRechargeBonusPerStack: 0.15,
  rhythmDisorientBonusPerStack: 0.11,

  maxConditioningStacks: 3,
  conditioningDecayTime: 8.5,
  mindgameBreakThreshold: 2,
  mindgameBreakDisorient: 1.45,
  mindgameDamageMult: 1.45,
  mindgameBreakStagger: 42,
  mindgameHitStagger: 28,

  flankRicochetRange: 110,
  flankRicochetAssist: 0.54,
  flankOffsetDist: 10.5,

  guillotineBaseDamage: 48,
  guillotineStagger: 34,
  guillotineSlamSpeed: 34,
} as const;

export type BoogieEntityKind =
  | 'player'
  | 'boss'
  | 'projectile'
  | 'fuga'
  | 'funnel'
  | 'rubble'
  | 'pebble'
  | 'barrier';

export type BoogieIntentMode = 'swap' | 'counter' | 'delivery' | 'trap' | 'feint';

export type BoogieSmartReason =
  | 'normal'
  | 'counter_rescue'
  | 'finisher_delivery'
  | 'trap_zone'
  | 'tactical_pair';

export interface BoogieTrapZone {
  center: THREE.Vector3;
  radius: number;
  label: string;
}

export interface BoogieTargetCandidate {
  id: string;
  kind: BoogieEntityKind;
  label: string;
  pos: THREE.Vector3;
  radius: number;
  team?: 'player' | 'boss';
  vel?: THREE.Vector3;
  /** High-impact player finisher (Fuga arrow, Heavy Cleave/Orb, etc.) eligible for 530,000 IQ Delivery Clap. */
  isFinisher?: boolean;
  /** Executes this entity's half of an instantaneous spatial transposition. */
  applySwap: (
    newPos: THREE.Vector3,
    oldPartnerPos: THREE.Vector3,
    partnerKind: BoogieEntityKind
  ) => void;
}

export interface BoogieStatus {
  charges: number;
  maxCharges: number;
  cooldownRatio: number; // 0 = ready / full, 1 = just started recharging with 0 charges
  aiming: boolean;
  feintReady: boolean;
  anchorLabel: string | null;
  targetLabel: string | null;
  blindspotActive: boolean;
  hasPebble: boolean;
  rhythmStacks: number;
  conditioningStacks: number;
  mindgamePrimed: boolean;
  intentMode: BoogieIntentMode;
  intentLabel: string | null;
}

export interface BoogieSwapOutcome {
  kind: 'swap';
  entityA: { id: string; kind: BoogieEntityKind; label: string; from: THREE.Vector3; to: THREE.Vector3 };
  entityB: { id: string; kind: BoogieEntityKind; label: string; from: THREE.Vector3; to: THREE.Vector3 };
  tacticalPair: boolean;
  smartReason: BoogieSmartReason;
  rhythmStacks: number;
  disorientBonus: number;
  adaptedPenalty: number;
}

export interface BoogieFeintOutcome {
  kind: 'feint';
  origin: THREE.Vector3;
  pebbleSpawned: boolean;
  mindgameBreak: boolean;
}

export type BoogieStepOutcome = BoogieSwapOutcome | BoogieFeintOutcome | null;
