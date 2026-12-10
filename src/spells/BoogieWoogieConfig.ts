import * as THREE from 'three';

export const BOOGIE_WOOGIE = {
  maxCharges: 4,
  rechargeDuration: 1.35,
  manaCost: 8,
  perfectDodgeManaBonus: 22,
  range: 215,
  holdThreshold: 0.16,
  maxHoldDuration: 1.55,
  chainLock: 0.12,
  feintCooldown: 0.62,
  disorientDuration: 0.78,
  blindspotDamageMult: 1.25,
  blindspotBonusStagger: 18,
  feintBaitDuration: 0.88,
  imbueDuration: 9.0,
  pebbleSpeed: 145,
  pebbleGravity: 24,
  pebbleLifetime: 3.8,
  pebbleRadius: 0.65,
  maxPebbles: 3,
  friendlyFireRadius: 72,
  hitstop: 0.036,
} as const;

export type BoogieEntityKind =
  | 'player'
  | 'boss'
  | 'projectile'
  | 'fuga'
  | 'funnel'
  | 'rubble'
  | 'pebble';

export interface BoogieTargetCandidate {
  id: string;
  kind: BoogieEntityKind;
  label: string;
  pos: THREE.Vector3;
  radius: number;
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
}

export interface BoogieSwapOutcome {
  kind: 'swap';
  entityA: { id: string; kind: BoogieEntityKind; label: string; from: THREE.Vector3; to: THREE.Vector3 };
  entityB: { id: string; kind: BoogieEntityKind; label: string; from: THREE.Vector3; to: THREE.Vector3 };
  tacticalPair: boolean;
}

export interface BoogieFeintOutcome {
  kind: 'feint';
  origin: THREE.Vector3;
  pebbleSpawned: boolean;
}

export type BoogieStepOutcome = BoogieSwapOutcome | BoogieFeintOutcome | null;
