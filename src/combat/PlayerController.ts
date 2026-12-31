import * as THREE from 'three';
import type { GraphicsQuality, RoyalDelugeStatus, SandboxConfig } from '../types/game';
import type { InputManager } from '../engine/InputManager';
import type { ArenaWorld } from '../world/ArenaWorld';
import type { DestructionSystem } from '../world/DestructionSystem';
import type { AudioSystem } from '../engine/AudioSystem';
import type { BarrierBeamForecast, BarrierThreatForecast, HexShieldSystem } from '../vfx/HexShieldSystem';
import type { InfinityVeilSystem } from '../vfx/InfinityVeilSystem.ts';
import type { SonicBoomSystem } from '../vfx/SonicBoom';
import type { ExplosionSystem } from '../vfx/ExplosionSystem';
import type { BoltSweepContact, MagicBeam, MagicBolt, ProjectileSystem } from './ProjectileSystem';
import { RibbonTrail } from '../vfx/RibbonTrail';
import { ArcaneSigil } from '../vfx/ArcaneSigil';
import { GateOfBabylonVFX } from '../vfx/GateOfBabylonVFX';
import type { OrbitAnchor } from '../vfx/GateOfBabylonVFX';
import {
  GATE_OF_BABYLON,
  ROYAL_VARIANT_ORDER,
  ROYAL_VARIANT_SPECS,
  gateVariantSpec,
} from '../spells/gateOfBabylon/GateOfBabylonConfig';
import {
  buildCascadeFormation,
  placeGateOnRing,
  normalizeAngle,
  buildFanFormation,
  createRng,
  createShuffleBag,
  shortestAngleDelta,
  surroundBonus,
  tiltGateNormal,
  treasuryBurstDamage,
} from '../spells/gateOfBabylon/GateOrbitMath';
import type { FormationShot, RevealTimeline } from '../spells/gateOfBabylon/GateOrbitMath';
import type { RoyalWeaponVariantSpec } from '../spells/gateOfBabylon/GateOfBabylonConfig';
import { formationForTrigger, planRoyalReleases } from '../spells/gateOfBabylon/RoyalVolleyMath';
import {
  FIRST_PERSON_GATE_LANES, GATE_LENS_EXTENT, gateLayoutCost, projectGateFootprint, royalRelicDisplayRotation,
} from '../spells/gateOfBabylon/GateView';
import { royalLaunchHeading } from '../spells/gateOfBabylon/RoyalGuidance';
import type { RoyalAimMode, RoyalLaunchPlan } from '../spells/gateOfBabylon/RoyalGuidance';
import { targetInSight } from './TargetSight';
import type { BlinkWarpMode } from '../vfx/ArcaneBlinkVFX';
import type { GrimoireManager } from '../spells/GrimoireManager';
import { getSpellBehavior, hasSpellBehavior } from '../spells/SpellBehavior.ts';
import { DECK_ORDER } from '../spells/SpellTypes';
import type { DeckId } from '../spells/SpellTypes';
import { DELUGE_SITES, ROYAL_DELUGE } from '../spells/gateOfBabylon/RoyalDelugePlan';
import { RoyalDeluge } from './RoyalDeluge';
import { ENKIDU } from '../spells/EnkiduConfig';
import type { DelugeSwordImpact, DelugeSwordTargetMotion } from './DelugeSwordFall';
import type { FlightTarget } from './HomingFlight';
import type { LimitlessPayload, RedPayload } from './LimitlessSystem';
import type { LimitlessCastResult } from '../spells/LimitlessConfig';
import type { StarMagicSystem } from './StarMagicSystem';
import { STAR_MAGIC } from '../spells/StarMagicConfig';
import type {
  StarCastPayload,
  StarChargePayload,
  StarCastResult,
  StarConjunctionResult,
} from '../spells/StarMagicConfig';

const ROYAL_GATE_FIRE_INTERVAL = GATE_OF_BABYLON.fireInterval;


export interface DismantleCastPayload {
  origin: THREE.Vector3;
  direction: THREE.Vector3;
  planeNormal: THREE.Vector3;
  tiltRad: number;
  isOvercharge: boolean;
}

export interface CleaveCastPayload {
  origin: THREE.Vector3;
  direction: THREE.Vector3;
  aimPoint: THREE.Vector3;
  slashIndex: number;
  isOvercharge: boolean;
}

export interface FugaCastPayload {
  origin: THREE.Vector3;
  direction: THREE.Vector3;
  aimPoint: THREE.Vector3;
}

export interface WorldCuttingSlashPayload {
  origin: THREE.Vector3;
  direction: THREE.Vector3;
  planeNormal: THREE.Vector3;
  tiltRad: number;
  isOvercharge: boolean;
}

export interface PlayerCombatHooks {
  onCameraShake: (amount: number, priority?: 'spam' | 'impact') => void;
  onFovPunch: (degrees: number) => void;
  onImpactFrame: (style: 'halftone' | 'silhouette', duration: number, worldPos: THREE.Vector3) => void;
  onHitstop: (duration: number) => void;
  onChroma: (amount: number) => void;
  onFlash: (amount: number) => void;
  onImpactDust: (intensity: number) => void;
  onPerfectDodge: (worldPos: THREE.Vector3) => void;
  onEpicNotice: (text: string, tone: 'cyan' | 'gold' | 'crimson' | 'violet') => void;
  /** Jackpot royal relic left its gate: fire the treasure-evocation flourish. */
  onEvokeRoyalTreasure: (worldPos: THREE.Vector3, direction: THREE.Vector3) => void;
  onDelugeSwordAirHit: (point: THREE.Vector3) => void;
  onDelugeSwordImpact: (impact: DelugeSwordImpact) => void;
  onDismantlePreview: (
    visible: boolean,
    anchorPos: THREE.Vector3,
    forwardDir: THREE.Vector3,
    planeNormal: THREE.Vector3,
    charge: number,
    isOvercharge: boolean
  ) => void;
  onExecuteDismantle: (payload: DismantleCastPayload) => void;
  onExecuteCleave: (payload: CleaveCastPayload) => boolean;
  onFugaBowDraw: (
    visible: boolean,
    anchorPos: THREE.Vector3,
    forwardDir: THREE.Vector3,
    drawProgress: number,
    isFirstPerson: boolean,
    dt: number
  ) => void;
  onExecuteFuga: (payload: FugaCastPayload) => void;
  /** True only for a paid activation, never for turning it off. */
  onToggleEnkidu: (camera: THREE.PerspectiveCamera, canActivate: boolean) => boolean;
  onWcsChant: (
    visible: boolean,
    anchorPos: THREE.Vector3,
    forwardDir: THREE.Vector3,
    planeNormal: THREE.Vector3,
    progress: number,
    isFirstPerson: boolean,
    dt: number
  ) => void;
  onExecuteWorldCuttingSlash: (payload: WorldCuttingSlashPayload) => void;
  onBlinkPreview: (
    visible: boolean,
    originPos: THREE.Vector3,
    targetPos: THREE.Vector3,
    mode: BlinkWarpMode
  ) => void;
  onExecuteBlinkWarp: (
    originPos: THREE.Vector3,
    destPos: THREE.Vector3,
    playerYaw: number,
    mode: BlinkWarpMode
  ) => void;
  onRctHealBurst: (originPos: THREE.Vector3, isMajor: boolean) => void;
  onDomainAmpState: (
    active: boolean,
    anchorPos: THREE.Vector3,
    isFirstPerson: boolean,
    inPerfectWindow: boolean,
    zoneActive: boolean,
    rctHotActive: boolean,
    dt: number
  ) => void;
  onDomainAmpAbsorb: (impactPos: THREE.Vector3, playerPos: THREE.Vector3) => void;
  onBlackFlashCounter: (originPos: THREE.Vector3, absorbCount: number) => void;
  onAirStepBurst: (
    originPos: THREE.Vector3,
    launchDir: THREE.Vector3,
    playerYaw: number,
    isBossChase: boolean,
    chainStage: 1 | 2 | 3
  ) => void;
  onAirStepWakeRing: (pos: THREE.Vector3, dir: THREE.Vector3, chainStage: 1 | 2 | 3) => void;
  onAirStepChainSlash: (
    originPos: THREE.Vector3,
    aimDir: THREE.Vector3,
    planeNormal: THREE.Vector3,
    chainStage: 2 | 3
  ) => void;
  onChainsawState: (
    active: boolean,
    anchorPos: THREE.Vector3,
    forwardDir: THREE.Vector3,
    rightDir: THREE.Vector3,
    upDir: THREE.Vector3,
    isFirstPerson: boolean,
    overdrive: boolean,
    dt: number
  ) => void;
  onChainsawShredProjectile: (impactPos: THREE.Vector3) => void;
  onChainsawMonolithGraze: (hitPos: THREE.Vector3, hitNormal: THREE.Vector3) => void;
  onChainsawBossDriveBy: (hitPos: THREE.Vector3, slashDir: THREE.Vector3) => void;
  onShrineRitualStart: () => void;
  onShrineRitualState: (
    active: boolean,
    anchorPos: THREE.Vector3,
    forward: THREE.Vector3,
    progress: number,
    isFp: boolean,
    rawDt: number
  ) => void;
  onExecuteMalevolentShrine: (anchorPos: THREE.Vector3, facingYaw: number) => void;
  /** Gojo Limitless family: the system owns cooldowns, fusion and mana spend. */
  onLimitlessBlue: (payload: LimitlessPayload) => LimitlessCastResult;
  onLimitlessRedFire: (payload: RedPayload) => LimitlessCastResult;
  canLimitlessRed: () => boolean;
  onLimitlessRedCharge: (
    visible: boolean,
    anchorPos: THREE.Vector3,
    direction: THREE.Vector3,
    ratio: number,
    isFirstPerson: boolean,
    dt: number
  ) => void;
  onLimitlessPurple: (payload: LimitlessPayload) => LimitlessCastResult;
  /** Yuno Star Magic family: the system owns stars, cooldowns and Scutum. */
  onStarPrimary: (payload: StarCastPayload) => StarCastResult;
  canStarHasta: (atrum: boolean) => boolean;
  onStarHastaReject: (atrum: boolean) => void;
  onStarHastaCharge: (
    visible: boolean,
    ratio: number,
    atrum: boolean,
    aimPoint: THREE.Vector3,
    dt: number
  ) => void;
  onStarHastaFire: (payload: StarChargePayload) => StarCastResult;
  canStarFlagellum: (atrum: boolean) => boolean;
  onStarFlagellumReject: (atrum: boolean) => void;
  onStarFlagellumCharge: (
    visible: boolean,
    ratio: number,
    atrum: boolean,
    aimPoint: THREE.Vector3
  ) => void;
  onStarFlagellum: (payload: StarChargePayload) => StarCastResult;
  /** Re-pressing SIGNATURE while the noose winds triggers the early snap. */
  onStarFlagellumSnap?: () => boolean;
  onStarConjunction: (payload: StarCastPayload) => StarConjunctionResult;
  onStarConjunctionChannel: (
    visible: boolean,
    ratio: number,
    playerPos: THREE.Vector3,
    aimPoint: THREE.Vector3
  ) => void;
}

interface DeckCooldownState {
  salvoCooldown: number;
  salvoCurrentMaxCd: number;
  blinkCharges: number;
  blinkRechargeTimer: number;
  rctCooldown: number;
  rctCurrentMaxCd: number;
  airStepCharges: number;
  airStepRechargeTimer: number;
  shrineCooldown: number;
  shrineCurrentMaxCd: number;
}

export class PlayerController {
  public readonly pos = new THREE.Vector3(0, 6.5, 48);
  public readonly vel = new THREE.Vector3();
  public readonly radius = 1.25;

  public yaw = 0;
  public pitch = 0.08;

  public hp = 100;
  public readonly maxHp = 100;
  public mana = 100;
  public readonly maxMana = 100;

  public autoDeflectCount = 0;
  public perfectDodgeCount = 0;
  public wallKickCount = 0;

  // Dash & casting timers
  private dashCooldown = 0;
  private readonly dashMaxCooldown = 0.72;
  private dashBurstTimer = 0;
  private boltFireTimer = 0;
  private gateFireTimer = 0;
  private gateShotSequence = 0;
  private readonly royalDeluge: RoyalDeluge;
  /** Deterministic cosmetic RNG for gate orbits (no wall-clock jitter). */
  private readonly gateRng = createRng(0x9e3779b9);
  /** Weighted bag: every archetype appears before the deck shuffles again. */
  private readonly drawRoyalVariant = createShuffleBag(
    ROYAL_VARIANT_ORDER.map((id) => ({ id, weight: ROYAL_VARIANT_SPECS[id].weight })),
    this.gateRng
  );
  /** Escalates every Nth FIRE trigger into a formation volley. */
  private royalFormationTrigger = 0;
  private treasuryStacks = 0;
  private treasuryTimer = 0;
  private gateAimMode: RoyalAimMode = 'free';
  /** 0..1 gate readiness for the crosshair ring. */
  private gateReadyRatio = 1;
  /** Accessibility scalars written by GameEngine from the sandbox settings. */
  private cameraShakeScale = 1;
  private screenFlashScale = 1;
  private fovPunchScale = 1;

  // Per-Deck Independent Cooldowns & Charges (Deck A & Deck B NEVER block each other's cooldowns!)
  private readonly blinkMaxCharges = 2;
  private readonly blinkRechargeDur = 1.1;
  private readonly airStepMaxCharges = 3;
  private readonly airStepRechargeDur = 0.95;
  private readonly salvoMaxCooldown = 5.0;
  private readonly deckCd: Record<DeckId, DeckCooldownState> = {
    A: {
      salvoCooldown: 0,
      salvoCurrentMaxCd: 5.0,
      blinkCharges: 2,
      blinkRechargeTimer: 0,
      rctCooldown: 0,
      rctCurrentMaxCd: 5.5,
      airStepCharges: 3,
      airStepRechargeTimer: 0,
      shrineCooldown: 0,
      shrineCurrentMaxCd: 16.0,
    },
    B: {
      salvoCooldown: 0,
      salvoCurrentMaxCd: 5.0,
      blinkCharges: 2,
      blinkRechargeTimer: 0,
      rctCooldown: 0,
      rctCurrentMaxCd: 5.5,
      airStepCharges: 3,
      airStepRechargeTimer: 0,
      shrineCooldown: 0,
      shrineCurrentMaxCd: 16.0,
    },
    C: {
      salvoCooldown: 0,
      salvoCurrentMaxCd: 5.0,
      blinkCharges: 2,
      blinkRechargeTimer: 0,
      rctCooldown: 0,
      rctCurrentMaxCd: 5.5,
      airStepCharges: 3,
      airStepRechargeTimer: 0,
      shrineCooldown: 0,
      shrineCurrentMaxCd: 16.0,
    },
    D: {
      salvoCooldown: 0,
      salvoCurrentMaxCd: 5.0,
      blinkCharges: 2,
      blinkRechargeTimer: 0,
      rctCooldown: 0,
      rctCurrentMaxCd: 5.5,
      airStepCharges: 3,
      airStepRechargeTimer: 0,
      shrineCooldown: 0,
      shrineCurrentMaxCd: 16.0,
    },
  };

  private get activeCd(): DeckCooldownState {
    return this.deckCd[this.grimoire.getActiveDeckId()];
  }

  // Arcane Blink hold state
  public bossAttackDamageMult = 1.0;
  private isHoldingBlink = false;
  private blinkHoldTime = 0;
  private blinkAimSoundPlayed = false;
  private readonly blinkHoldThreshold = 0.14;
  private readonly blinkMaxHoldTime = 1.35;
  private blinkCleaveBoostTimer = 0;
  private cleaveSlashIndex = 0;

  // Utility #3: Reverse Cursed Technique (反転術式) + Domain Amplification (領域展延) + Black Flash (黒閃) & Zone 120%
  private rctHotTimer = 0;
  private isHoldingDomainAmp = false;
  private domainAmpHoldTime = 0;
  private readonly domainAmpHoldThreshold = 0.16;
  private readonly domainAmpMaxHold = 1.65;
  private domainAmpActiveTimer = 0; // Covers both Hold stance AND the 0.42s Tap Flash-Guard window!
  private domainAmpPerfectWindow = 0; // First 0.42s of activation -> instant BLACK FLASH COUNTER!
  private domainAmpAbsorbCount = 0;
  private domainAmpTriggeredBlackFlash = false;
  private domainAmpBeamTick = 0;
  private zoneTimer = 0;
  private readonly zoneMaxDuration = 8.0;

  // Utility #2: Cursed Air-Step v2 (3-Stage Sky-Breaker Chain + Sonic Wake Tunnel + Dismantle Chainsaw!)
  private chainsawTimer = 0;
  private chainsawHoldElapsed = 0;
  private chainsawOverdrive = false;
  private chainsawBossHitCd = 0;
  private chainsawWallGrazeCd = 0;
  private airStepBurstTimer = 0;
  private airStepChainCount: 0 | 1 | 2 | 3 = 0;
  private airStepChainWindow = 0;
  private airStepWakeRingsLeft = 0;
  private airStepWakeInterval = 0;
  private readonly airStepWakeDir = new THREE.Vector3(0, 0, -1);
  private airStepActiveStage: 1 | 2 | 3 = 1;

  // Utility #1: Malevolent Shrine (伏魔御廚子 — Open-Barrier Domain Expansion!)
  private isExpandingShrine = false;
  private shrineRitualTimer = 0;
  private readonly shrineRitualDur = 0.56;
  private inShrineDomain = false;

  // Hybrid Ground + Flight Locomotion State (Walk / Super-Sprint / Arcane Leap / Wall-Jump / Power Slide / Double-Tap Take-Off!)
  public movementMode: 'ground' | 'flight' = 'ground';
  public isGrounded = true;
  public isSprinting = false;
  private slideTimer = 0;
  private slideCooldown = 0;
  private readonly slideDir = new THREE.Vector3(0, 0, -1);
  private coyoteTimer = 0;
  private jumpBufferTimer = 0;
  private doubleTapSpaceTimer = 0;
  private airUpHoldTime = 0;
  private walkCycle = 0;
  private smoothBobY = 0;
  private smoothSlideDropY = 0;
  private readonly visualScale = new THREE.Vector3(1, 1, 1);
  private readonly targetScale = new THREE.Vector3(1, 1, 1);
  private jumpStretchTimer = 0;
  private landingDip = 0;
  private squashTimer = 0;
  private fpCameraOffsetY = 0;

  // Section 2A: Signature Slot (Homing Zoltraak Barrage / Fuga / World-Cutting Slash — per-deck cooldown in deckCd!)
  private salvoShotsLeft = 0;
  private salvoShotIndex = 0;
  private salvoFireTimer = 0;
  private salvoVisTimer = 0;
  private isDrawingFuga = false;
  private fugaDrawTimer = 0;
  private readonly fugaDrawDuration = 0.62;
  private isChantingWcs = false;
  private wcsChantTimer = 0;
  private wcsChantStage: 0 | 1 | 2 | 3 = 0;
  private wcsSlashIndex = 0;
  private wcsTiltRad = 0.24;
  private readonly wcsChantDuration = 0.96;
  private readonly salvoSigilOffsets: Array<{ x: number; y: number; z: number; fanX: number; fanY: number }> = [
    { x: -5.2, y: 2.6, z: -1.8, fanX: -0.95, fanY: 0.52 },
    { x: 5.2, y: 2.6, z: -1.8, fanX: 0.95, fanY: 0.52 },
    { x: -4.4, y: 4.5, z: -1.4, fanX: -0.72, fanY: 0.85 },
    { x: 4.4, y: 4.5, z: -1.4, fanX: 0.72, fanY: 0.85 },
    { x: -3.2, y: 0.9, z: -1.5, fanX: -0.88, fanY: 0.14 },
    { x: 3.2, y: 0.9, z: -1.5, fanX: 0.88, fanY: 0.14 },
    { x: -2.2, y: 5.6, z: -1.1, fanX: -0.38, fanY: 0.98 },
    { x: 2.2, y: 5.6, z: -1.1, fanX: 0.38, fanY: 0.98 },
  ];
  private salvoSigils: ArcaneSigil[] = [];
  private salvoPulse: number[] = [];

  // Section 2.1: Perfect Dodge / Air-Parry ("Just Evade") Overcharge State
  public perfectDodgeTimer = 0;
  private perfectDodgeCooldown = 0;

  // Section 2.3A: Wall-Kick Proximity State
  public nearWallForKick = false;

  // Charged Beam state (F / Q / Mobile BEAM)
  private isChargingBeam = false;
  public beamCharge = 0;
  private readonly beamChargeTime = 0.65;
  private beamChargeSoundPlayed = false;

  // Dismantle World-Slicing Charge state (Slot II · HEAVY)
  public dismantleCharge = 0;
  private isChargingDismantle = false;
  private dismantleChargeSoundPlayed = false;
  private dismantleTiltRad = 0.05;
  private readonly dismantleChargeTime = 0.45;

  // Limitless RED compression (Slot II · HEAVY on Deck C)
  private isChargingRed = false;
  private redCharge = 0;
  private redChargeFullyCued = false;
  // Yuno Star Magic: Heavy Hasta hold-charge state.
  public starMagic?: StarMagicSystem;
  private isChargingStarHasta = false;
  private starHastaCharge = 0;
  private starHastaFullyCued = false;
  private isChargingFlagellum = false;
  private starFlagellumCharge = 0;
  private starFlagellumFullyCued = false;
  // Yuno Star Magic: Conjunction hold-to-draw channel state.
  private isChargingConjunction = false;
  private conjCharge = 0;
  /** Shared crosshair solution for Limitless steering / Purple aim; updated once per frame. */
  public readonly limitlessAimPoint = new THREE.Vector3();

  // Anime Knockback / Launch ("Terhempas") State + Queued Snap-Launch after Hitstop Freeze!
  public launchTimer = 0;
  public launchElapsed = 0;
  public launchHeavy = false;
  public readonly launchOriginPos = new THREE.Vector3();
  private slamCooldown = 0;
  private wasWallSlammed = false;
  private wallScrapeTimer = 0;
  private tumbleSpin = new THREE.Vector3();
  private pendingLaunchVel: THREE.Vector3 | null = null;

  // Timers
  private skimTimer = 0;
  private beamShieldTick = 0;
  private hurtInvuln = 0;
  private manualLookCooldown = 0;

  // Visuals
  public readonly group: THREE.Group;
  private bodyMesh: THREE.Mesh;
  private bodyMat: THREE.MeshStandardMaterial;
  private energyBarMesh: THREE.Mesh;
  private energyBarMat: THREE.MeshBasicMaterial;
  private energyStripFlash = 0;
  private energyPulseTime = 0;
  private ribbon: RibbonTrail;
  private castSigil: ArcaneSigil;
  private gateOfBabylonVfx: GateOfBabylonVFX;

  // First-Person Viewmodel Rig (Dual Floating Arcane Hand-Sigils + Smooth Flight Sway & Recoil!)
  private fpVisualActive = false;
  private fpRightFocusSigil: ArcaneSigil;
  private fpLeftFocusSigil: ArcaneSigil;
  // 3D Grimoire 3-Deck Quick-Swap Resonance Ring VFX (3RD & 1ST Person!)
  private grimoireSwapSigil: ArcaneSigil;
  private grimoireSwapTimer = 0;
  private readonly grimoireSwapDur = 0.46;
  private grimoireSwapDeck: DeckId = 'A';
  private fpRightRecoil = 0;
  private fpSwayX = 0;
  private fpSwayY = 0;
  private fpPitchKick = 0;

  // Realistic 3D Quaternion Ragdoll Camera Physics (gimbal-lock-free tumbling on knockback & wall/ground slams!)
  public readonly ragdollQuat = new THREE.Quaternion();
  private ragdollAngVel = new THREE.Vector3();
  public ragdollBlend = 0;
  private readonly ragdollDeltaQuat = new THREE.Quaternion();
  private readonly ragdollAxisTmp = new THREE.Vector3();
  private readonly cameraEuler = new THREE.Euler(0, 0, 0, 'YXZ');
  // Per-frame locomotion scratch. Event/cast code may still allocate its own
  // vectors when it needs to retain them past this update.
  private readonly tmpForward = new THREE.Vector3();
  private readonly tmpRight = new THREE.Vector3();
  private readonly tmpMoveInput = new THREE.Vector3();
  private readonly tmpToBoss = new THREE.Vector3();
  private readonly tmpHorizontalVel = new THREE.Vector3();
  private readonly tmpCurrentDir = new THREE.Vector3();
  private readonly tmpDesiredVel = new THREE.Vector3();
  private readonly tmpVelBeforeHit = new THREE.Vector3();
  private readonly tmpHitNormal = new THREE.Vector3();

  private world: ArenaWorld;
  private destruction: DestructionSystem;
  private audio: AudioSystem;
  private hexShields: HexShieldSystem;
  private infinityVeil?: InfinityVeilSystem;
  private sonicBooms: SonicBoomSystem;
  private explosions: ExplosionSystem;
  private projectiles: ProjectileSystem;
  private grimoire: GrimoireManager;
  private hooks: PlayerCombatHooks;

  constructor(
    scene: THREE.Scene,
    world: ArenaWorld,
    destruction: DestructionSystem,
    audio: AudioSystem,
    hexShields: HexShieldSystem,
    sonicBooms: SonicBoomSystem,
    explosions: ExplosionSystem,
    projectiles: ProjectileSystem,
    grimoire: GrimoireManager,
    hooks: PlayerCombatHooks,
    infinityVeil?: InfinityVeilSystem
  ) {
    this.world = world;
    this.destruction = destruction;
    this.audio = audio;
    this.hexShields = hexShields;
    this.infinityVeil = infinityVeil;
    this.sonicBooms = sonicBooms;
    this.explosions = explosions;
    this.projectiles = projectiles;
    this.grimoire = grimoire;
    this.hooks = hooks;
    this.hexShields.setOnResonanceOvercharge((position) => this.onAegisResonanceOvercharge(position));

    // Iconic crimson-orange vertical mage monolith (exact reference.mp4 & reference2.mp4 silhouette)
    this.group = new THREE.Group();
    const bodyGeo = new THREE.BoxGeometry(1.15, 2.5, 0.95);
    this.bodyMat = new THREE.MeshStandardMaterial({
      color: 0xe83814,
      emissive: 0x460c02,
      roughness: 0.34,
      metalness: 0.12,
    });
    this.bodyMesh = new THREE.Mesh(bodyGeo, this.bodyMat);
    this.bodyMesh.castShadow = true;
    this.bodyMesh.receiveShadow = true;
    this.group.add(this.bodyMesh);

    // Section C10: Iconic Diegetic Vertical White Energy/Mana Strip on Back of Player Monolith (reference2.mp4 f154-f182!)
    // Local +Z faces the camera behind the player; bar scales cleanly from bottom up with live Mana / Auto-Shield Energy.
    const grooveGeo = new THREE.BoxGeometry(0.22, 1.98, 0.024);
    const grooveMat = new THREE.MeshBasicMaterial({ color: 0x1c0705 });
    const grooveMesh = new THREE.Mesh(grooveGeo, grooveMat);
    grooveMesh.position.set(0, 0, 0.476);
    this.group.add(grooveMesh);

    const capPipGeo = new THREE.BoxGeometry(0.145, 0.045, 0.03);
    const capPipMat = new THREE.MeshBasicMaterial({ color: 0x6e3a32 });
    const capPip = new THREE.Mesh(capPipGeo, capPipMat);
    capPip.position.set(0, 0.945, 0.482);
    this.group.add(capPip);

    const barGeo = new THREE.BoxGeometry(0.148, 1.88, 0.034);
    barGeo.translate(0, 0.94, 0); // Pivot at bottom so scale.y drains/fills naturally from bottom!
    this.energyBarMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    this.energyBarMesh = new THREE.Mesh(barGeo, this.energyBarMat);
    this.energyBarMesh.position.set(0, -0.94, 0.485);
    this.group.add(this.energyBarMesh);

    this.group.position.copy(this.pos);
    scene.add(this.group);
    this.gateOfBabylonVfx = new GateOfBabylonVFX(scene, DELUGE_SITES.length);
    this.royalDeluge = new RoyalDeluge(scene, this.gateOfBabylonVfx, this.world, this.projectiles, this.audio, {
      onWave: wave => {
        // Accents mark the score without dragging the aim on every shot.
        this.hooks.onCameraShake([.13, .20, .28, .35][wave], 'spam');
        this.hooks.onFovPunch([1.65, 1.02, 1.29, 1.58][wave]);
        if (wave === 0) this.hooks.onFlash(.065);
        this.hooks.onChroma([.14, .21, .28, .33][wave]);
        this.fpRightRecoil = Math.max(this.fpRightRecoil, .25 + wave * .06);
      },
      onSwordAirHit: point => this.hooks.onDelugeSwordAirHit(point),
      onSwordImpact: impact => this.hooks.onDelugeSwordImpact(impact),
    });
    // Crisp luminous white flight ribbon trail (longer & higher resolution for sweeping curves & crisp wall-drop pivots!)
    this.ribbon = new RibbonTrail(scene, {
      maxPoints: 120,
      width: 0.56,
      maxAge: 1.32,
      color: 0xffffff,
      minSpacing: 0.44,
    });

    // Floating cyan/gold arcane casting circle (seen in reference.mp4 @ 3.61s-3.97s)
    this.castSigil = new ArcaneSigil('cyan', 2.4);
    this.castSigil.setOpacity(0);
    scene.add(this.castSigil.mesh);

    // First-Person Viewmodel Rig: Dual Floating Arcane Hand-Sigils (Right Offense + Left Defense/Resonance)
    this.fpRightFocusSigil = new ArcaneSigil('cyan', 0.56);
    this.fpRightFocusSigil.setOpacity(0);
    this.fpRightFocusSigil.mesh.visible = false;
    scene.add(this.fpRightFocusSigil.mesh);

    this.fpLeftFocusSigil = new ArcaneSigil('cyan', 0.46);
    this.fpLeftFocusSigil.setOpacity(0);
    this.fpLeftFocusSigil.mesh.visible = false;
    scene.add(this.fpLeftFocusSigil.mesh);

    // 3D Grimoire Quick-Swap Resonance Ring (expands & spins rapidly on Deck A <-> Deck B switch!)
    this.grimoireSwapSigil = new ArcaneSigil('cyan', 3.4);
    this.grimoireSwapSigil.setOpacity(0);
    this.grimoireSwapSigil.mesh.visible = false;
    scene.add(this.grimoireSwapSigil.mesh);

    // 2A: 8 Floating Cyan Arcane Halo Circles flanking player's back for Homing Zoltraak Barrage!
    for (let i = 0; i < this.salvoSigilOffsets.length; i++) {
      const s = new ArcaneSigil('cyan', 1.48);
      s.setOpacity(0);
      s.mesh.visible = false;
      scene.add(s.mesh);
      this.salvoSigils.push(s);
      this.salvoPulse.push(0);
    }
  }

  public reset(): void {
    this.isChargingConjunction = false;
    this.conjCharge = 0;
    // Start duel planted firmly on the arena floor in Ground Mode (Double-Tap Space / hold UP to take off!)
    this.pos.set(0, this.radius, 76);
    this.vel.set(0, 0, 0);
    this.yaw = 0;
    this.pitch = 0.12;
    this.hp = this.maxHp;
    this.mana = this.maxMana;
    this.bossAttackDamageMult = 1.0;
    this.movementMode = 'ground';
    this.isGrounded = true;
    this.isSprinting = false;
    this.slideTimer = 0;
    this.slideCooldown = 0;
    this.coyoteTimer = 0;
    this.jumpBufferTimer = 0;
    this.doubleTapSpaceTimer = 0;
    this.airUpHoldTime = 0;
    this.walkCycle = 0;
    this.smoothBobY = 0;
    this.smoothSlideDropY = 0;
    this.visualScale.set(1, 1, 1);
    this.jumpStretchTimer = 0;
    this.landingDip = 0;
    this.squashTimer = 0;
    this.fpCameraOffsetY = 0;
    this.dashCooldown = 0;
    this.dashBurstTimer = 0;
    this.boltFireTimer = 0;
    this.gateFireTimer = 0;
    this.gateShotSequence = 0;
    this.royalFormationTrigger = 0;
    this.treasuryStacks = 0;
    this.treasuryTimer = 0;
    this.gateAimMode = 'free';
    this.gateReadyRatio = 1;
    this.gateOfBabylonVfx.reset();
    this.royalDeluge.reset();
    for (const id of DECK_ORDER) {
      this.deckCd[id].salvoCooldown = 0;
      this.deckCd[id].salvoCurrentMaxCd = this.salvoMaxCooldown;
      this.deckCd[id].blinkCharges = this.blinkMaxCharges;
      this.deckCd[id].blinkRechargeTimer = 0;
      this.deckCd[id].rctCooldown = 0;
      this.deckCd[id].rctCurrentMaxCd = 5.5;
      this.deckCd[id].airStepCharges = this.airStepMaxCharges;
      this.deckCd[id].airStepRechargeTimer = 0;
      this.deckCd[id].shrineCooldown = 0;
      this.deckCd[id].shrineCurrentMaxCd = 16.0;
    }
    this.salvoShotsLeft = 0;
    this.salvoShotIndex = 0;
    this.salvoFireTimer = 0;
    this.salvoVisTimer = 0;
    this.isDrawingFuga = false;
    this.fugaDrawTimer = 0;
    this.isChantingWcs = false;
    this.wcsChantTimer = 0;
    this.wcsChantStage = 0;
    for (let i = 0; i < this.salvoSigils.length; i++) {
      this.salvoSigils[i].setOpacity(0);
      this.salvoSigils[i].mesh.visible = false;
      this.salvoPulse[i] = 0;
    }
    this.perfectDodgeTimer = 0;
    this.perfectDodgeCooldown = 0;
    this.nearWallForKick = false;
    this.isChargingBeam = false;
    this.beamCharge = 0;
    this.beamChargeSoundPlayed = false;
    this.hurtInvuln = 0;
    this.launchTimer = 0;
    this.launchElapsed = 0;
    this.launchHeavy = false;
    this.slamCooldown = 0;
    this.wasWallSlammed = false;
    this.wallScrapeTimer = 0;
    this.pendingLaunchVel = null;
    this.energyStripFlash = 0;
    this.energyPulseTime = 0;
    this.energyBarMesh.scale.set(1, 1, 1);
    this.energyBarMat.color.setHex(0xffffff);
    this.autoDeflectCount = 0;
    this.perfectDodgeCount = 0;
    this.wallKickCount = 0;
    this.ribbon.clear();
    this.castSigil.setOpacity(0);
    this.fpRightRecoil = 0;
    this.fpSwayX = 0;
    this.fpSwayY = 0;
    this.fpPitchKick = 0;
    this.ragdollQuat.identity();
    this.ragdollAngVel.set(0, 0, 0);
    this.ragdollBlend = 0;
    this.isHoldingBlink = false;
    this.blinkHoldTime = 0;
    this.blinkAimSoundPlayed = false;
    this.blinkCleaveBoostTimer = 0;
    this.cleaveSlashIndex = 0;
    this.rctHotTimer = 0;
    this.isHoldingDomainAmp = false;
    this.domainAmpHoldTime = 0;
    this.domainAmpActiveTimer = 0;
    this.domainAmpPerfectWindow = 0;
    this.domainAmpAbsorbCount = 0;
    this.domainAmpTriggeredBlackFlash = false;
    this.domainAmpBeamTick = 0;
    this.zoneTimer = 0;
    this.chainsawTimer = 0;
    this.chainsawHoldElapsed = 0;
    this.chainsawOverdrive = false;
    this.chainsawBossHitCd = 0;
    this.chainsawWallGrazeCd = 0;
    this.airStepBurstTimer = 0;
    this.airStepChainCount = 0;
    this.airStepChainWindow = 0;
    this.airStepWakeRingsLeft = 0;
    this.airStepWakeInterval = 0;
    this.airStepActiveStage = 1;
    this.isExpandingShrine = false;
    this.shrineRitualTimer = 0;
    this.inShrineDomain = false;
    this.grimoireSwapTimer = 0;
    this.grimoireSwapSigil.setOpacity(0);
    this.grimoireSwapSigil.mesh.visible = false;
    this.isChargingDismantle = false;
    this.dismantleCharge = 0;
    this.dismantleChargeSoundPlayed = false;
    this.isChargingRed = false;
    this.redCharge = 0;
    this.redChargeFullyCued = false;
    this.dismantleTiltRad = 0.06;
    this.fpRightFocusSigil.setOpacity(0);
    this.fpRightFocusSigil.mesh.visible = false;
    this.fpLeftFocusSigil.setOpacity(0);
    this.fpLeftFocusSigil.mesh.visible = false;
    this.group.position.copy(this.pos);
    this.group.rotation.set(0, 0, 0);
  }

  /**
   * Toggles First-Person visual mode cleanly: hides monolith body & flight ribbon to prevent clipping,
   * and activates the Dual Arcane Hand-Sigil First-Person viewmodel rig!
   */
  public setFirstPersonVisualMode(active: boolean): void {
    this.fpVisualActive = active;
    this.group.visible = !active;
    this.ribbon.mesh.visible = !active;
    if (!active) {
      this.fpRightFocusSigil.mesh.visible = false;
      this.fpLeftFocusSigil.mesh.visible = false;
    }
  }

  public getFirstPersonPitchKick(): number {
    return this.fpPitchKick;
  }

  /**
   * Triggers dramatic 3D Grimoire Quick-Swap ring VFX & hand-sigil pulse when toggling Deck A <-> Deck B!
   */
  public triggerGrimoireSwapVfx(deckId: DeckId): void {
    this.grimoireSwapDeck = deckId;
    this.grimoireSwapTimer = this.grimoireSwapDur;
    this.grimoireSwapSigil.setPalette(deckId === 'A' || deckId === 'D' ? 'cyan' : deckId === 'B' ? 'crimson' : 'violet');
    this.grimoireSwapSigil.mesh.visible = true;
    this.fpRightRecoil = Math.max(this.fpRightRecoil, 0.72);
    // Cancel active heavy charge cleanly if the newly active deck changes heavy spell
    const newHeavy = this.grimoire.getActiveSlotSpellId('heavy');
    const newHeavyBehavior = getSpellBehavior(newHeavy);
    if (this.isChargingBeam && newHeavyBehavior !== 'beam_charge') {
      this.isChargingBeam = false;
      this.beamCharge = 0;
    }
    if (this.isChargingDismantle && newHeavyBehavior !== 'dismantle') {
      this.isChargingDismantle = false;
      this.dismantleCharge = 0;
      this.dismantleChargeSoundPlayed = false;
      this.hooks.onDismantlePreview(false, this.pos, new THREE.Vector3(0, 0, -1), new THREE.Vector3(0, 1, 0), 0, false);
    }
    if (this.isChargingRed && newHeavyBehavior !== 'limitless_red') {
      this.isChargingRed = false;
      this.redCharge = 0;
      this.redChargeFullyCued = false;
      this.hooks.onLimitlessRedCharge(false, this.pos, new THREE.Vector3(0, 0, -1), 0, this.fpVisualActive, 0);
    }
    if (this.isChargingStarHasta && newHeavyBehavior !== 'star_hasta' && newHeavyBehavior !== 'star_hasta_atrum') {
      this.isChargingStarHasta = false;
      this.starHastaCharge = 0;
      this.starHastaFullyCued = false;
      this.hooks.onStarHastaCharge(false, 0, false, this.pos, 0);
    }
    {
      const newSignatureBehavior = getSpellBehavior(this.grimoire.getActiveSlotSpellId('signature'));
      if (this.isChargingFlagellum && newSignatureBehavior !== 'star_flagellum' && newSignatureBehavior !== 'star_flagellum_atrum') {
        this.isChargingFlagellum = false;
        this.starFlagellumCharge = 0;
        this.starFlagellumFullyCued = false;
        this.hooks.onStarFlagellumCharge(false, 0, false, this.pos);
      }
    }
    if (this.isChargingConjunction) {
      this.isChargingConjunction = false;
      this.conjCharge = 0;
      this.hooks.onStarConjunctionChannel(false, 0, this.pos, this.pos);
    }
  }

  /**
   * Conjunction touchdown: the beacon star landed at the designated point and
   * the caster materializes beneath it — behind the boss, in front, anywhere.
   * Fired by StarMagicSystem through GameEngine hooks.
   */
  public executeConjunctionArrival(
    dest: THREE.Vector3,
    _starPos: THREE.Vector3,
    starIndex: number,
    chainCount: number,
    bossPos: THREE.Vector3,
    bossAlive: boolean,
  ): void {
    if (this.hp <= 0) return;
    const forward = this.getCameraForward();
    const threatBefore = this.perfectDodgeCooldown <= 0 && this.checkPerfectDodgeThreat();
    const wasLaunched = this.launchTimer > 0;
    this.pos.copy(dest);
    this.world.resolveSphereCollision(this.pos, this.vel, this.radius);
    this.launchTimer = 0;
    this.pendingLaunchVel = null;
    this.wasWallSlammed = false;
    this.ragdollBlend = 0;
    this.ragdollAngVel.set(0, 0, 0);
    if (wasLaunched) {
      this.vel.copy(forward).multiplyScalar(26);
      this.vel.y = Math.max(this.vel.y, 10);
    } else {
      this.vel.multiplyScalar(0.65).addScaledVector(forward, 6);
    }
    if (this.pos.y > 14) this.movementMode = 'flight';
    this.hurtInvuln = Math.max(this.hurtInvuln, 0.4);
    this.fpRightRecoil = Math.max(this.fpRightRecoil, 0.9);
    this.energyStripFlash = 1.0;
    this.castSigil.setPalette(starIndex >= 4 ? 'violet' : 'cyan');
    this.castSigil.setOpacity(0.95);
    this.castSigil.setCharge(0.7);
    this.castSigil.mesh.scale.setScalar(1.05);

    // Arrival parry: hostile bolts around the destination star shatter.
    const parried = this.projectiles.deflectEnemyProjectilesInSphere(
      this.pos, STAR_MAGIC.conjunction.parryRadius,
    );
    if (parried > 0) {
      this.mana = Math.min(this.maxMana, this.mana + parried * 8);
      this.autoDeflectCount += parried;
    }

    if (bossAlive) {
      const toBoss = bossPos.clone().sub(this.pos);
      const horiz = Math.hypot(toBoss.x, toBoss.z);
      if (horiz > 0.5) {
        this.yaw = Math.atan2(-toBoss.x, -toBoss.z);
        this.pitch = THREE.MathUtils.clamp(Math.atan2(toBoss.y - 0.6, horiz), -1.1, 1.1);
      }
    }

    const tone = starIndex >= 4 ? 'violet' : 'cyan';
    if (threatBefore) {
      this.perfectDodgeTimer = 3.4;
      this.perfectDodgeCooldown = 1.25;
      this.mana = Math.min(this.maxMana, this.mana + 24);
      this.perfectDodgeCount++;
      this.audio.playPerfectDodge();
      this.hooks.onPerfectDodge(this.pos.clone());
      this.hooks.onEpicNotice('CONJUNCTION PERFECT ESCAPE!', 'cyan');
    } else if (chainCount >= 2) {
      this.hooks.onEpicNotice(`「結合」 CONJUNCTION CHAIN ×${chainCount}!`, tone);
    } else if (parried > 0) {
      this.hooks.onEpicNotice(`CONJUNCTION PARRY ×${parried}!`, 'cyan');
    } else {
      this.hooks.onEpicNotice('「結合」 CONJUNCTION!', tone);
    }
  }

  /** GameEngine registers the Star Magic system after construction (boss-order safe). */
  public setStarMagicSystem(system: StarMagicSystem): void {
    this.starMagic = system;
  }

  public isStarScutumActive(): boolean {
    return this.starMagic?.isScutumActive() ?? false;
  }

  /** Activating Scutum cancels a queued/active launch while the barrier holds. */
  public onStarScutumActivated(): void {
    if (!this.isStarScutumActive()) return;
    if (this.launchTimer > 0 || this.pendingLaunchVel !== null || this.ragdollBlend > 0) {
      this.pendingLaunchVel = null;
      this.launchTimer = 0;
      this.launchElapsed = 0;
      this.launchHeavy = false;
      this.ragdollBlend = 0;
      this.ragdollAngVel?.set(0, 0, 0);
      this.vel?.set(0, 0, 0);
    }
  }

  /** True while RED is compressed at the palm, so the blue ghost target hides. */
  public isLimitlessRedCharging(): boolean {
    return this.isChargingRed;
  }

  public getHeavyChargeRatio(): number {
    return Math.max(this.beamCharge, this.dismantleCharge, this.redCharge);
  }

  /** Starlight syphon: calm constellation trickles mana back to the caster. */
  public grantMana(amount: number): void {
    this.mana = Math.min(this.maxMana, this.mana + amount);
  }

  /** Auto-fire path for Hollow Purple pays the same mana cost as a manual cast. */
  public trySpendLimitlessMana(amount: number, sandbox: SandboxConfig): boolean {
    if (sandbox.infiniteMana) return true;
    if (this.mana < amount) return false;
    this.mana = Math.max(0, this.mana - amount);
    this.energyStripFlash = Math.max(this.energyStripFlash, .7);
    return true;
  }

  /** Limitless steering and Purple's final aim need the exact crosshair solution. */
  public getAimPointForLimitless(
    camera: THREE.PerspectiveCamera,
    bossPos: THREE.Vector3,
    targetLock: boolean,
    input?: InputManager,
  ): THREE.Vector3 {
    return this.computeAimPoint(camera, bossPos, targetLock, input);
  }

  public getRoyalDelugeStatus(): RoyalDelugeStatus {
    return this.royalDeluge.status;
  }

  public stepRoyalDelugeFinisher(dt: number, camera: THREE.PerspectiveCamera, bossMotion: DelugeSwordTargetMotion): void {
    this.royalDeluge.stepFinisher(dt, camera, this.pos, bossMotion);
  }

  public settleRoyalDeluge(dt: number): void {
    this.royalDeluge.updateAftermath(dt);
  }

  public abortRoyalDeluge(keepAftermath = false): void {
    this.royalDeluge.abort(keepAftermath);
  }

  public disposeGateOfBabylon(): void {
    this.royalDeluge.dispose();
    this.gateOfBabylonVfx.dispose();
  }

  public isLaunched(): boolean {
    return this.launchTimer > 0;
  }

  public isInfinityActive(): boolean {
    return this.infinityVeil?.active ?? false;
  }

  /** Activating Infinity also cancels a queued or active hit from the previous defense state. */
  public onInfinityActivated(): void {
    if (!this.isInfinityActive()) return;
    const wasLaunched = this.launchTimer > 0 || this.pendingLaunchVel !== null || this.ragdollBlend > 0;
    this.pendingLaunchVel = null;
    this.launchTimer = 0;
    this.launchElapsed = 0;
    this.launchHeavy = false;
    this.ragdollBlend = 0;
    this.ragdollAngVel?.set(0, 0, 0);
    // A launch already in flight is hostile knockback too. Do not leave its
    // velocity behind after the player switches the defense on.
    if (wasLaunched) this.vel?.set(0, 0, 0);
  }

  /** Infinity takes precedence over Hex Aegis, including a beam spawned this frame. */
  private interceptInfinityBeam(beam: MagicBeam): boolean {
    const veil = this.infinityVeil;
    // Active clashes are resolved by ProjectileSystem.stepBeamClash(), which
    // can cancel both beams and their outcome atomically.
    if (!veil?.active || beam.team !== 'boss' || beam.inClash) return false;
    const hit = veil.interceptRay(beam.origin, beam.dir, beam.fullLength, beam.radius);
    if (!hit) return false;
    this.projectiles.nullifyBeam(beam);
    return true;
  }

  /**
   * Scutum beam gate: truncate a hostile beam on the rectangular barrier and
   * drain its integrity. Returns false once the barrier breaks (beam resumes).
   */
  private interceptStarBeam(beam: MagicBeam, dt: number): boolean {
    const star = this.starMagic;
    if (!star?.isScutumActive() || beam.team !== 'boss' || beam.inClash) return false;
    star.syncScutum(this.pos, this.getCameraForward());
    const hit = star.interceptRay(beam.origin, beam.dir, beam.fullLength, beam.radius);
    if (!hit) return false;
    const dps = beam.weakenScaled ? beam.damagePerSecond : beam.damagePerSecond * this.bossAttackDamageMult;
    const stillHolding = star.absorbBeamTick(hit.point, dps * dt, beam.massive);
    if (stillHolding) {
      this.projectiles.truncateBeamAtShield(beam, Math.max(0.5, hit.distance), hit.point);
      if (this.beamShieldTick <= 0) {
        this.beamShieldTick = 0.16;
        this.autoDeflectCount++;
        this.energyStripFlash = 1.0;
        this.hooks.onCameraShake(beam.massive ? 0.3 : 0.14);
      }
      return true;
    }
    beam.blockedByShield = false;
    beam.length = beam.fullLength;
    beam.shieldBlockAge = 0;
    return false;
  }

  /**
   * Nullify a hostile area effect only when its sphere touches the active veil.
   * Returns true when the caller must skip damage, knockback, and impact VFX.
   */
  public nullifyHostileArea(center: THREE.Vector3, attackRadius = 0): boolean {
    const veil = this.infinityVeil;
    if (veil?.active) {
      veil.sync(this.pos);
      if (veil.interceptArea(center, attackRadius) !== null) return true;
    }
    const star = this.starMagic;
    if (star?.isScutumActive()) {
      star.syncScutum(this.pos, this.getCameraForward());
      const hit = star.interceptArea(center, attackRadius);
      if (hit) {
        star.absorbHit(hit.point, 16 + attackRadius * 9);
        return true;
      }
    }
    return false;
  }

  /**
   * Called immediately after BossAI.update() and BEFORE ProjectileSystem.update() / render:
   * Guarantees Frame-0 adaptive Hex Shield blocking & truncation of newly-fired Boss beams (ZERO single-frame pierce flicker!).
   */
  public interceptIncomingBeamsImmediate(sandbox: SandboxConfig): void {
    this.infinityVeil?.sync(this.pos);
    if (this.infinityVeil?.active) {
      for (let i = this.projectiles.beams.length - 1; i >= 0; i--) {
        this.interceptInfinityBeam(this.projectiles.beams[i]);
      }
    }
    const domainAmpActive = this.isDomainAmpActive();
    const chainsawActive = this.chainsawTimer > 0;
    const guardSuppressed = sandbox.autoDefense === false || domainAmpActive || chainsawActive;
    this.hexShields.setTeamSuppressed('player', guardSuppressed ?? false);
    if (this.projectiles.areBossProjectilesFrozen || guardSuppressed) return;

    for (const beam of this.projectiles.beams) {
      if (!beam.active || beam.team !== 'boss' || beam.blockedByShield || beam.inClash || this.projectiles.isBeamTimeFrozen(beam)) continue;
      const emergency = beam.massive || beam.damagePerSecond * 0.28 >= this.hp * 0.42;
      if (!this.canAutoDefendThreat(sandbox, emergency, beam.massive ? 6 : 2)) continue;
      if (beam.massive && (beam.aegisLayersHit ?? 0) >= 3) continue;

      const canPaySacrificialStack = sandbox.infiniteMana || this.mana >= 25 || (beam.aegisLayersHit ?? 0) > 0;
      const hit = beam.massive && canPaySacrificialStack && (beam.aegisLayersHit ?? 0) < 3
        ? this.hexShields.planSacrificialDefenseForBeam(
            this.pos,
            this.getAegisBeamId(beam),
            beam.origin,
            beam.dir,
            beam.fullLength,
            beam.radius,
            beam.massive,
            this.beamThreatForecast()
          )
        : this.hexShields.planDefenseForBeam(
            this.pos,
            beam.origin,
            beam.dir,
            beam.fullLength,
            beam.radius,
            beam.massive,
            'player',
            0x76e8ff,
            this.beamThreatForecast()
          );
      if (!hit) continue;
      this.projectiles.truncateBeamAtShield(beam, hit.distance, hit.point);
      this.hexShields.pulseBarrierHit(hit.barrierIndex, hit.point, hit.normal, 'beam', `beam:${beam.id}`);
    }
  }

  /**
   * Called on the EXACT frame hitstop freeze releases -> instantaneous supersonic snap-launch!
   * Matches reference.mp4 (f25->f26) & reference2.mp4 (f291->f292): freeze dead still during impact frame,
   * then BOOM — rocket away immediately!
   */
  public releaseQueuedLaunch(): void {
    if (this.isInfinityActive()) {
      this.pendingLaunchVel = null;
      return;
    }
    if (!this.pendingLaunchVel) return;
    this.vel.copy(this.pendingLaunchVel);
    const launchDir = this.pendingLaunchVel.clone().normalize();
    this.sonicBooms.spawn(this.pos.clone(), launchDir, 12.0);
    this.audio.playSonicDash();
    this.pendingLaunchVel = null;
  }

  public getCameraForward(target = new THREE.Vector3()): THREE.Vector3 {
    const euler = this.cameraEuler ?? new THREE.Euler(this.pitch, this.yaw, 0, 'YXZ');
    euler.set(this.pitch, this.yaw, 0, 'YXZ');
    return target.set(0, 0, -1).applyEuler(euler).normalize();
  }

  public getCameraRight(target = new THREE.Vector3()): THREE.Vector3 {
    return target.set(Math.cos(this.yaw), 0, -Math.sin(this.yaw)).normalize();
  }

  public getDashCooldownRatio(): number {
    return Math.max(0, Math.min(1, this.dashCooldown / this.dashMaxCooldown));
  }

  /** Keep the idle focus sigil out of Ea’s floating-artifact shot. */
  public hideEaFocusSigil(): void { this.fpRightFocusSigil.mesh.visible = false; }

  public getSpellCooldownRate(): number {
    return (this.zoneTimer > 0 ? 1.35 : 1.0) * (this.inShrineDomain ? 2.0 : 1.0);
  }

  public getSalvoCooldownRatio(): number {
    const cd = this.activeCd;
    return Math.max(0, Math.min(1, cd.salvoCooldown / Math.max(0.1, cd.salvoCurrentMaxCd)));
  }

  public getBlinkCooldownRatio(): number {
    const cd = this.activeCd;
    if (cd.blinkCharges >= this.blinkMaxCharges) return 0;
    return Math.max(0, Math.min(1, cd.blinkRechargeTimer / this.blinkRechargeDur));
  }

  public getBlinkCharges(): number {
    return this.activeCd.blinkCharges;
  }

  public getBlinkMaxCharges(): number {
    return this.blinkMaxCharges;
  }

  public isBlinkAiming(): boolean {
    return this.isHoldingBlink && this.blinkHoldTime >= this.blinkHoldThreshold;
  }

  public getRctCooldownRatio(): number {
    const cd = this.activeCd;
    return Math.max(0, Math.min(1, cd.rctCooldown / Math.max(0.01, cd.rctCurrentMaxCd)));
  }

  public isDomainAmpActive(): boolean {
    return this.domainAmpActiveTimer > 0 || (this.isHoldingDomainAmp && this.domainAmpHoldTime >= this.domainAmpHoldThreshold);
  }

  public getDomainAmpAbsorbs(): number {
    return this.domainAmpAbsorbCount;
  }

  public getZoneTimer(): number {
    return this.zoneTimer;
  }

  public getZoneMaxDuration(): number {
    return this.zoneMaxDuration;
  }

  public getAirStepCharges(): number {
    return this.activeCd.airStepCharges;
  }

  public getAirStepMaxCharges(): number {
    return this.airStepMaxCharges;
  }

  public getAirStepCooldownRatio(): number {
    const cd = this.activeCd;
    if (cd.airStepCharges >= this.airStepMaxCharges) return 0;
    return Math.max(0, Math.min(1, cd.airStepRechargeTimer / this.airStepRechargeDur));
  }

  public isChainsawActive(): boolean {
    return this.chainsawTimer > 0;
  }

  public getShrineCooldownRatio(): number {
    const cd = this.activeCd;
    return Math.max(0, Math.min(1, cd.shrineCooldown / Math.max(0.1, cd.shrineCurrentMaxCd)));
  }

  public isExpandingShrineNow(): boolean {
    return this.isExpandingShrine;
  }

  public getShrineRitualProgress(): number {
    return this.isExpandingShrine
      ? Math.max(0, Math.min(1, this.shrineRitualTimer / Math.max(0.01, this.shrineRitualDur)))
      : 0;
  }

  public setInShrineDomain(inside: boolean): void {
    this.inShrineDomain = inside;
  }

  public isFlying(): boolean {
    return this.movementMode === 'flight';
  }

  public isSliding(): boolean {
    return this.slideTimer > 0;
  }

  public getFirstPersonCameraOffsetY(): number {
    return this.fpCameraOffsetY;
  }

  /** Sandbox debug toggle: draws the Gate of Babylon orbit ring. */
  public setGateDebugVisible(visible: boolean): void {
    this.gateOfBabylonVfx.setDebugVisible(visible);
  }

  public setGateQuality(quality: GraphicsQuality): void {
    this.gateOfBabylonVfx.setQuality(quality);
    this.royalDeluge.setQuality(quality);
  }

  public updateGateReadability(camera: THREE.PerspectiveCamera): void {
    this.gateOfBabylonVfx.updateReadability(camera);
  }

  /** Both HUD and staged releases read the same live acquisition state. */
  public refreshGateTargeting(camera: THREE.PerspectiveCamera): void {
    const needsSight = hasSpellBehavior(this.grimoire.getActiveSlotSpellId('primary'), 'royal_armory') ||
      this.projectiles.bolts.some((bolt) => bolt.stagedReveal !== null && !bolt.royalDeluge);
    const target = needsSight ? this.projectiles.bossTarget?.() : null;
    this.gateAimMode = target && targetInSight(camera, target.pos, target.radius, this.world) ? 'homing' : 'free';
  }

  public getGateAimMode(): RoyalAimMode {
    return this.gateAimMode;
  }

  /** 0..1 gate cooldown ring for the crosshair HUD. */
  public getGateReadyRatio(): number {
    return this.gateReadyRatio;
  }

  /** Accessibility scalars supplied by the engine settings sliders. */
  public setAccessibilityIntensity(shake: number, flash: number, fovPunch: number): void {
    this.cameraShakeScale = THREE.MathUtils.clamp(shake, 0, 1.5);
    this.screenFlashScale = THREE.MathUtils.clamp(flash, 0, 1.5);
    this.royalDeluge.setFlashScale(this.screenFlashScale);
    this.fovPunchScale = THREE.MathUtils.clamp(fovPunch, 0, 1.5);
  }

  /** Only body hits count. The final mark detonates on that very hit. */
  public registerTreasuryHit(): { stacks: number; max: number; burst: number | null } {
    const cfg = GATE_OF_BABYLON.treasury;
    this.treasuryStacks += 1;
    this.treasuryTimer = cfg.stackDuration;
    const burst = treasuryBurstDamage(this.treasuryStacks, cfg.maxStacks, cfg.burstDamage);
    if (burst !== null) {
      // Marks cash in and the Treasury starts collecting again on the next relic.
      this.treasuryStacks = 0;
      this.treasuryTimer = 0;
    }
    return { stacks: Math.min(this.treasuryStacks, cfg.maxStacks), max: cfg.maxStacks, burst };
  }

  public isSalvoActive(): boolean {
    return this.salvoShotsLeft > 0 || this.isDrawingFuga || this.isChantingWcs;
  }

  public getFugaDrawProgress(): number {
    if (!this.isDrawingFuga) return 0;
    return THREE.MathUtils.clamp(this.fugaDrawTimer / this.fugaDrawDuration, 0, 1);
  }

  public getWcsChantProgress(): number {
    if (!this.isChantingWcs) return 0;
    return THREE.MathUtils.clamp(this.wcsChantTimer / this.wcsChantDuration, 0, 1);
  }

  public getWcsChantStage(): 0 | 1 | 2 | 3 {
    return this.isChantingWcs ? this.wcsChantStage : 0;
  }

  /**
   * Computes the smart Spatial Folding Blink destination:
   * - AMBUSH: if crosshair points toward Boss within 155m -> warps directly behind Boss's blind spot!
   * - PHASE-THROUGH: if aiming at a Titanic monolith -> phases right through to the far side!
   * - ROOFTOP / WARP: lands cleanly on rock ledge or folds 105m through open sky!
   */
  private computeBlinkDestination(
    originPos: THREE.Vector3,
    aimDir: THREE.Vector3,
    bossPos: THREE.Vector3,
    bossAlive: boolean
  ): { dest: THREE.Vector3; mode: BlinkWarpMode } {
    const dir = aimDir.clone().normalize();
    const maxBound = this.world.arenaHalfSize - 22;
    const clampArena = (p: THREE.Vector3): THREE.Vector3 => {
      p.y = THREE.MathUtils.clamp(p.y, 2.6, this.world.maxAltitude - 12);
      p.x = THREE.MathUtils.clamp(p.x, -maxBound, maxBound);
      p.z = THREE.MathUtils.clamp(p.z, -maxBound, maxBound);
      return p;
    };

    // 1. BOSS AMBUSH BLINK (crosshair aimed near Boss within 155m!)
    if (bossAlive) {
      const toBoss = bossPos.clone().sub(originPos);
      const bossDist = toBoss.length();
      if (bossDist > 12 && bossDist <= 155) {
        const toBossDir = toBoss.divideScalar(bossDist);
        if (toBossDir.dot(dir) >= 0.962) {
          const behindDir = new THREE.Vector3(toBossDir.x, 0, toBossDir.z);
          if (behindDir.lengthSq() < 0.01) behindDir.set(0, 0, -1);
          behindDir.normalize();
          const ambushPos = clampArena(
            bossPos.clone().addScaledVector(behindDir, 15.5).add(new THREE.Vector3(0, 3.2, 0))
          );
          if (!this.world.checkSphereHit(ambushPos, 2.2)) {
            return { dest: ambushPos, mode: 'ambush' };
          }
          const elevatedAmbush = clampArena(bossPos.clone().add(new THREE.Vector3(0, 14.5, 0)));
          if (!this.world.checkSphereHit(elevatedAmbush, 2.2)) {
            return { dest: elevatedAmbush, mode: 'ambush' };
          }
        }
      }
    }

    // 2. PHASE-THROUGH MONOLITHS OR OPEN SPATIAL FOLD (~105m)
    const maxBlinkDist = 105.0;
    const wallHit = this.world.raycast(originPos, dir, maxBlinkDist);
    if (wallHit && !wallHit.isGround) {
      const probe = new THREE.Vector3();
      const maxPhaseDist = 122.0;
      for (let d = wallHit.distance + 4.5; d <= maxPhaseDist; d += 3.5) {
        probe.copy(originPos).addScaledVector(dir, d);
        if (probe.y < 2.6 || Math.abs(probe.x) > maxBound || Math.abs(probe.z) > maxBound) break;
        if (!this.world.checkSphereHit(probe, 2.2)) {
          return { dest: clampArena(probe.clone()), mode: 'phase' };
        }
      }

      // If Titanic mountain is thicker than 120m, try perching neatly on its rooftop if reachable!
      const surf = this.world.sampleGroundSurfaceHeight(
        wallHit.point.clone().addScaledVector(dir, 4.0).add(new THREE.Vector3(0, 38, 0)),
        44
      );
      if (surf && surf.onObstacleRoof) {
        const roofDest = clampArena(
          new THREE.Vector3(
            wallHit.point.x + dir.x * 4.0,
            surf.y + 3.2,
            wallHit.point.z + dir.z * 4.0
          )
        );
        if (!this.world.checkSphereHit(roofDest, 2.0)) {
          return { dest: roofDest, mode: 'rooftop' };
        }
      }

      const safeDist = Math.max(3.0, wallHit.distance - 3.2);
      return {
        dest: clampArena(originPos.clone().addScaledVector(dir, safeDist)),
        mode: 'warp',
      };
    }

    const travel = wallHit ? Math.max(3.5, wallHit.distance - 3.0) : maxBlinkDist;
    return {
      dest: clampArena(originPos.clone().addScaledVector(dir, travel)),
      mode: 'warp',
    };
  }

  public update(
    dt: number,
    rawDt: number,
    input: InputManager,
    camera: THREE.PerspectiveCamera,
    bossPos: THREE.Vector3,
    bossAlive: boolean,
    sandbox: SandboxConfig,
    autoLook = true,
    deferIncomingThreats = false,
  ): void {
    // 1. Mouse / Touch Look + Smart Soft Target Lock-On
    const mouse = input.consumeMouseDelta();
    if (Math.abs(mouse.x) > 0.0005 || Math.abs(mouse.y) > 0.0005) {
      this.yaw -= mouse.x;
      this.pitch = THREE.MathUtils.clamp(this.pitch - mouse.y, -1.25, 1.25);
      this.manualLookCooldown = 0.42;
      // Subtle First-Person arcane viewmodel inertia sway opposite to camera turn
      this.fpSwayX = THREE.MathUtils.clamp(this.fpSwayX - mouse.x * 1.15, -0.22, 0.22);
      this.fpSwayY = THREE.MathUtils.clamp(this.fpSwayY + mouse.y * 1.15, -0.18, 0.18);
    } else {
      this.manualLookCooldown = Math.max(0, this.manualLookCooldown - dt);
    }
    const swayDecay = Math.exp(-9.5 * dt);
    this.fpSwayX *= swayDecay;
    this.fpSwayY *= swayDecay;
    this.fpRightRecoil = Math.max(0, this.fpRightRecoil - dt * 5.8);
    this.fpPitchKick *= Math.exp(-14.0 * dt);

    if (autoLook && sandbox.targetLock && this.manualLookCooldown <= 0) {
      const toBoss = this.tmpToBoss.subVectors(bossPos, this.pos);
      const horiz = Math.hypot(toBoss.x, toBoss.z);
      if (horiz > 1.5) {
        const desiredYaw = Math.atan2(-toBoss.x, -toBoss.z);
        const desiredPitch = THREE.MathUtils.clamp(Math.atan2(toBoss.y - 0.8, horiz), -1.05, 1.05);
        let diffYaw = desiredYaw - this.yaw;
        while (diffYaw > Math.PI) diffYaw -= Math.PI * 2;
        while (diffYaw < -Math.PI) diffYaw += Math.PI * 2;
        const lockRate = 1 - Math.exp(-6.5 * dt);
        this.yaw += diffYaw * lockRate;
        this.pitch = THREE.MathUtils.lerp(this.pitch, desiredPitch, lockRate);
      }
    }

    const cdMult = this.getSpellCooldownRate();
    this.dashCooldown = Math.max(0, this.dashCooldown - dt * cdMult);
    this.dashBurstTimer = Math.max(0, this.dashBurstTimer - dt);
    this.boltFireTimer = Math.max(0, this.boltFireTimer - dt);
    this.gateFireTimer = Math.max(0, this.gateFireTimer - dt);
    this.salvoVisTimer = Math.max(0, this.salvoVisTimer - dt);
    this.hurtInvuln = Math.max(0, this.hurtInvuln - dt);
    this.beamShieldTick = Math.max(0, this.beamShieldTick - dt);
    this.slamCooldown = Math.max(0, this.slamCooldown - dt);
    this.wallScrapeTimer = Math.max(0, this.wallScrapeTimer - dt);
    this.perfectDodgeTimer = Math.max(0, this.perfectDodgeTimer - dt);
    this.perfectDodgeCooldown = Math.max(0, this.perfectDodgeCooldown - dt);
    this.blinkCleaveBoostTimer = Math.max(0, this.blinkCleaveBoostTimer - dt);
    this.domainAmpActiveTimer = Math.max(0, this.domainAmpActiveTimer - dt);
    this.domainAmpPerfectWindow = Math.max(0, this.domainAmpPerfectWindow - dt);
    this.domainAmpBeamTick = Math.max(0, this.domainAmpBeamTick - dt);
    this.zoneTimer = Math.max(0, this.zoneTimer - dt);
    this.chainsawTimer = Math.max(0, this.chainsawTimer - dt);
    this.chainsawBossHitCd = Math.max(0, this.chainsawBossHitCd - dt);
    this.chainsawWallGrazeCd = Math.max(0, this.chainsawWallGrazeCd - dt);
    this.airStepBurstTimer = Math.max(0, this.airStepBurstTimer - dt);
    if (this.airStepChainWindow > 0) {
      this.airStepChainWindow = Math.max(0, this.airStepChainWindow - dt);
      if (this.airStepChainWindow <= 0) {
        this.airStepChainCount = 0;
      }
    }

    // INDEPENDENT PER-DECK COOLDOWN & CHARGE TICKING (Deck A & Deck B tick simultaneously in background!)
    for (const id of DECK_ORDER) {
      const cd = this.deckCd[id];
      cd.salvoCooldown = Math.max(0, cd.salvoCooldown - dt * cdMult);
      cd.rctCooldown = Math.max(0, cd.rctCooldown - dt * cdMult);
      cd.shrineCooldown = Math.max(0, cd.shrineCooldown - dt * cdMult);
      if (cd.blinkCharges < this.blinkMaxCharges) {
        cd.blinkRechargeTimer -= dt * cdMult;
        if (cd.blinkRechargeTimer <= 0) {
          cd.blinkCharges++;
          cd.blinkRechargeTimer = cd.blinkCharges < this.blinkMaxCharges ? this.blinkRechargeDur : 0;
        }
      }
      if (cd.airStepCharges < this.airStepMaxCharges) {
        cd.airStepRechargeTimer -= dt * cdMult;
        if (cd.airStepRechargeTimer <= 0) {
          cd.airStepCharges++;
          cd.airStepRechargeTimer =
            cd.airStepCharges < this.airStepMaxCharges ? this.airStepRechargeDur : 0;
        }
      }
    }
    const cd = this.activeCd;

    if (this.rctHotTimer > 0) {
      this.rctHotTimer = Math.max(0, this.rctHotTimer - dt);
      this.hp = Math.min(this.maxHp, this.hp + 8.0 * dt);
    }
    this.slideCooldown = Math.max(0, this.slideCooldown - dt);
    this.jumpBufferTimer = Math.max(0, this.jumpBufferTimer - rawDt);
    this.doubleTapSpaceTimer = Math.max(0, this.doubleTapSpaceTimer - rawDt);
    this.landingDip = Math.max(0, this.landingDip - dt * 3.8);
    this.squashTimer = Math.max(0, this.squashTimer - dt * 4.5);
    this.jumpStretchTimer = Math.max(0, this.jumpStretchTimer - dt * 5.0);

    const forward = this.getCameraForward(this.tmpForward);
    const right = this.getCameraRight(this.tmpRight);
    const axes = input.getMoveAxes();
    const moveInput = this.tmpMoveInput.set(0, 0, 0);
    moveInput.addScaledVector(forward, axes.forward);
    moveInput.addScaledVector(right, axes.x);
    moveInput.y += axes.vertical;
    const inputMag = Math.min(1, moveInput.length());
    if (inputMag > 1e-4) moveInput.normalize();

    // Sample BOTH arena floor/monolith rooftops AND nearby vertical walls (Section A2 + Section 2.3A!)
    const preSurf = this.world.sampleGroundSurfaceHeight(this.pos, 5.2);
    const nearWall = this.world.findNearestWall(this.pos, 4.0);
    this.nearWallForKick = nearWall !== null;

    const inBeamClash = this.projectiles.isBeamClashActive();

    // =========================================================================
    // ARCANE BLINK · SPATIAL FOLDING (2-Charge Stack, Flight-Direction Warp & Hold Slow-Mo Beacon)
    // - Warps strictly along your flight direction (WASD/Joystick/Up-Down/Velocity) or Crosshair when hovering!
    // - 105m Phase-Through Solid Monoliths + Boss Blind-Spot Ambush + Arrival Spatial Parry + 5-Ghost Chain!
    // =========================================================================
    const utilitySpell = this.grimoire.getActiveSlotSpellId('utility');
    const utilityBehavior = getSpellBehavior(utilitySpell);
    const blinkCost = 10;
    const canStartBlink =
      utilityBehavior === 'arcane_blink' &&
      !inBeamClash &&
      cd.blinkCharges > 0 &&
      (this.mana >= blinkCost || sandbox.infiniteMana);

    const blinkHeld = input.isBlinkHeld();
    const blinkPressed = input.wasBlinkPressed();

    // Determine natural flight-aligned Blink direction:
    // 1. Active movement keys / joystick / altitude -> warp exactly in that flight direction!
    // 2. No key pressed while flying fast (> 12 m/s) -> warp seamlessly along current flight velocity!
    // 3. Hovering still or aiming slow-mo beacon without strafe -> warp along crosshair!
    const resolveBlinkDirection = (isBeaconAiming: boolean): THREE.Vector3 => {
      if (inputMag > 0.08) {
        return moveInput.clone().normalize();
      }
      if (!isBeaconAiming && this.launchTimer <= 0 && this.vel.lengthSq() > 144) {
        return this.vel.clone().normalize();
      }
      return forward.clone().normalize();
    };

    const executeSpatialBlink = (dest: THREE.Vector3, mode: BlinkWarpMode, chosenDir: THREE.Vector3) => {
      const wasEscaping = this.launchTimer > 0;
      const threatBefore = this.perfectDodgeCooldown <= 0 && this.checkPerfectDodgeThreat();
      const originPos = this.pos.clone();
      const travelVec = dest.clone().sub(originPos);
      const travelDir = travelVec.lengthSq() > 0.01 ? travelVec.normalize() : chosenDir.clone();

      // Teleport instantly while PRESERVING active Dismantle / Beam charge!
      this.pos.copy(dest);
      this.world.resolveSphereCollision(this.pos, this.vel, this.radius);

      // Snap cleanly out of knockback / ragdoll and preserve exhilarating flight momentum along warp vector!
      this.launchTimer = 0;
      this.wasWallSlammed = false;
      this.ragdollBlend = 0;
      this.ragdollAngVel.set(0, 0, 0);

      if (mode === 'ambush' && bossAlive) {
        const toBoss = bossPos.clone().sub(this.pos);
        const horiz = Math.hypot(toBoss.x, toBoss.z);
        if (horiz > 0.5) {
          this.yaw = Math.atan2(-toBoss.x, -toBoss.z);
          this.pitch = THREE.MathUtils.clamp(Math.atan2(toBoss.y - 0.6, horiz), -1.1, 1.1);
        }
        this.vel.copy(toBoss.normalize()).multiplyScalar(32);
      } else {
        // Carry crisp speed along the chosen flight/warp direction!
        const emergeSpeed = Math.max(this.vel.length() * 0.85, mode === 'rooftop' ? 24 : 68);
        this.vel.copy(travelDir).multiplyScalar(Math.min(115, emergeSpeed));
      }

      // Smart mode sync after Blink: high altitude ambush/sky warp auto-engages Flight, rooftop perch lands cleanly!
      if (mode === 'rooftop') {
        this.movementMode = 'ground';
      } else if (this.pos.y > 14 && mode === 'ambush') {
        this.movementMode = 'flight';
      }

      this.hurtInvuln = Math.max(this.hurtInvuln, 0.38);
      this.fpRightRecoil = Math.max(this.fpRightRecoil, 0.72);

      // Consume 1 Blink charge on the ACTIVE deck only (other deck stays untouched!)
      cd.blinkCharges = Math.max(0, cd.blinkCharges - 1);
      if (cd.blinkRechargeTimer <= 0) {
        cd.blinkRechargeTimer = this.blinkRechargeDur;
      }
      if (!sandbox.infiniteMana) {
        this.mana = Math.max(0, this.mana - blinkCost);
      }

      // Arrival Spatial Shock-Pulse: vaporizes & parries nearby Boss bolts around arrival point!
      // Also empowers CLEAVE for 1.65s into OVERCHARGED Spiderweb Mode for brutal Blink-Ambush combos!
      this.blinkCleaveBoostTimer = 1.65;
      const parriedCount = this.projectiles.deflectEnemyProjectilesInSphere(this.pos, 18.5);
      if (parriedCount > 0) {
        this.mana = Math.min(this.maxMana, this.mana + parriedCount * 10);
        this.autoDeflectCount += parriedCount;
      }

      // Colossal Reality Fracture Portals + 5-Ghost Chain + Lightning Ribbons + FOV/Inversion Snap!
      this.hooks.onBlinkPreview(false, originPos, this.pos, mode);
      this.hooks.onExecuteBlinkWarp(originPos, this.pos.clone(), this.yaw, mode);
      this.audio.playArcaneBlink(mode);
      this.hooks.onCameraShake(mode === 'ambush' ? 0.78 : 0.52);

      if (threatBefore) {
        this.perfectDodgeTimer = 3.4;
        this.perfectDodgeCooldown = 1.25;
        this.mana = Math.min(this.maxMana, this.mana + 30);
        this.perfectDodgeCount++;
        this.audio.playPerfectDodge();
        this.hooks.onPerfectDodge(this.pos.clone());
        this.hooks.onEpicNotice('BLINK PERFECT DODGE!', 'cyan');
      } else if (parriedCount > 0) {
        this.hooks.onEpicNotice(`SPATIAL PARRY ×${parriedCount}!`, 'cyan');
      } else if (wasEscaping) {
        this.hooks.onEpicNotice('SPATIAL ESCAPE!', 'violet');
      } else if (mode === 'ambush') {
        this.hooks.onEpicNotice('AMBUSH BLINK!', 'crimson');
      } else if (mode === 'phase') {
        this.hooks.onEpicNotice('PHASE BLINK!', 'cyan');
      } else if (mode === 'rooftop') {
        this.hooks.onEpicNotice('PERCH BLINK', 'violet');
      }
    };

    if (canStartBlink && !this.isHoldingBlink && (blinkPressed || blinkHeld)) {
      this.isHoldingBlink = true;
      this.blinkHoldTime = 0;
      this.blinkAimSoundPlayed = false;
    }

    if (this.isHoldingBlink) {
      if (utilityBehavior !== 'arcane_blink' || inBeamClash) {
        this.isHoldingBlink = false;
        this.blinkHoldTime = 0;
        this.hooks.onBlinkPreview(false, this.pos, this.pos, 'warp');
      } else {
        this.blinkHoldTime += rawDt;
        const isBeaconAim = this.blinkHoldTime >= this.blinkHoldThreshold && blinkHeld;
        const blinkDir = resolveBlinkDirection(isBeaconAim);
        const originPreview = this.fpVisualActive
          ? this.pos.clone().add(new THREE.Vector3(0, 0.85, 0))
          : this.pos.clone();
        const solution = this.computeBlinkDestination(originPreview, blinkDir, bossPos, bossAlive);

        if (isBeaconAim) {
          if (!this.blinkAimSoundPlayed) {
            this.audio.playBlinkAimStart();
            this.blinkAimSoundPlayed = true;
          }
          this.hooks.onBlinkPreview(true, this.pos, solution.dest, solution.mode);
        }

        if (!blinkHeld || this.blinkHoldTime >= this.blinkMaxHoldTime) {
          this.isHoldingBlink = false;
          this.blinkHoldTime = 0;
          this.blinkAimSoundPlayed = false;
          executeSpatialBlink(solution.dest, solution.mode, blinkDir);
        }
      }
    } else {
      this.hooks.onBlinkPreview(false, this.pos, this.pos, 'warp');
    }

    // =========================================================================
    // STAR MAGIC · CONJUNCTION (星魔法「結合」) — teleport beneath a living star.
    // Canon gesture: star overhead, two fingers raised, circle drawn — then Yuno
    // is simply *beneath* another star. Target = star nearest the crosshair aim.
    // =========================================================================
    const conjHeld = blinkHeld;
    if (
      utilityBehavior === 'star_conjunction' && !this.isChargingConjunction &&
      (blinkPressed || conjHeld) && !inBeamClash && this.starMagic
    ) {
      this.isChargingConjunction = true;
      this.conjCharge = 0;
    }
    if (this.isChargingConjunction) {
      if (utilityBehavior !== 'star_conjunction' || inBeamClash || !this.starMagic) {
        this.isChargingConjunction = false;
        this.conjCharge = 0;
        this.hooks.onStarConjunctionChannel(false, 0, this.pos, this.pos);
      } else {
        const conjAim = this.computeAimPoint(camera, bossPos, sandbox.targetLock, input);
        this.conjCharge = Math.min(1, this.conjCharge + rawDt / this.starMagic.conjunctionChargeTime());
        this.hooks.onStarConjunctionChannel(true, this.conjCharge, this.pos, conjAim);
        this.castSigil.setPalette('cyan');
        this.castSigil.setOpacity(0.6 + this.conjCharge * 0.4);
        this.castSigil.setCharge(this.conjCharge);
        this.castSigil.mesh.scale.setScalar(0.7 + this.conjCharge * 0.8);
        if (!conjHeld) {
          this.isChargingConjunction = false;
          const conjRatio = this.conjCharge;
          this.conjCharge = 0;
          const result = this.hooks.onStarConjunction({
            origin: this.pos.clone(),
            direction: forward.clone(),
            aimPoint: conjAim,
            mana: this.mana,
            infiniteMana: sandbox.infiniteMana,
            atrum: false,
            ratio: conjRatio,
          });
          this.hooks.onStarConjunctionChannel(false, 0, this.pos, conjAim);
          if (result.accepted) {
            if (!sandbox.infiniteMana && result.manaCost > 0) {
              this.mana = Math.max(0, this.mana - result.manaCost);
            }
            if (!result.pending && result.dest) {
              this.executeConjunctionArrival(result.dest, result.starPos ?? this.pos.clone(), result.starIndex ?? 0, result.chainCount ?? 1, bossPos, bossAlive);
            } else if (result.pending) {
              // Beacon star is flying to the designated point; the teleport
              // lands via executeConjunctionArrival when it touches down.
              this.fpRightRecoil = Math.max(this.fpRightRecoil, 0.6);
              this.castSigil.setPalette('cyan');
              this.castSigil.setOpacity(0.9);
              this.castSigil.setCharge((result.chainCount ?? 1) >= 2 ? 1 : 0.6);
              this.castSigil.mesh.scale.setScalar(0.9);
            }
          }

        }
      }
    }
   // =========================================================================
    // UTILITY #3: REVERSE CURSED TECHNIQUE (反転術式) + DOMAIN AMPLIFICATION (領域展延)
    // - TAP (< 0.16s): Instant RCT Steam Burst (+34 HP + 12 HoT, Ukemi escape!) + 0.42s Flash-Guard Counter Window!
    // - HOLD (>= 0.16s up to 1.65s): Flowing Liquid Domain Amplification Mantle neutralizing 100% Bolts/Orbs/Beams!
    // - PERFECT COUNTER (first 0.42s OR 3x Absorbs): Triggers BLACK FLASH (黒閃) + 8.0s ZONE STATE (120%)!
    // =========================================================================
    const rctManaCost = this.hp < 35 ? 8 : 16;
    const canStartRctAmp =
      utilityBehavior === 'domain_amp' &&
      !inBeamClash &&
      cd.rctCooldown <= 0 &&
      (this.mana >= rctManaCost || sandbox.infiniteMana);

    const triggerRctSteamHeal = (major: boolean) => {
      const wasLaunched = this.launchTimer > 0;
      const healAmt = major ? 34 : 16;
      this.hp = Math.min(this.maxHp, this.hp + healAmt);
      if (major) {
        this.rctHotTimer = 1.5; // +12 HP additional regeneration over 1.5s (total +46 HP!)
      }
      if (wasLaunched) {
        this.launchTimer = 0;
        this.wasWallSlammed = false;
        this.ragdollBlend = 0;
        this.ragdollAngVel.set(0, 0, 0);
        this.vel.multiplyScalar(0.32);
        this.vel.y = Math.max(this.vel.y, 12);
        this.hurtInvuln = Math.max(this.hurtInvuln, 0.42);
      }
      this.energyStripFlash = 1.0;
      this.fpRightRecoil = Math.max(this.fpRightRecoil, 0.55);
      this.audio.playRctHeal(major);
      this.hooks.onRctHealBurst(this.pos.clone(), major);
      this.hooks.onFlash(major ? 0.14 : 0.08);
      if (wasLaunched) {
        this.hooks.onEpicNotice('「反転術式」 RCT RECOVERY!', 'crimson');
      } else if (major) {
        this.hooks.onEpicNotice(`「反転術式」 RCT +${healAmt} HP`, 'crimson');
      }
    };

    if (canStartRctAmp && !this.isHoldingDomainAmp && (blinkPressed || blinkHeld)) {
      this.isHoldingDomainAmp = true;
      this.domainAmpHoldTime = 0;
      this.domainAmpAbsorbCount = 0;
      this.domainAmpTriggeredBlackFlash = false;
      // Immediately open the 0.42s Perfect Counter Window & Mantle the instant Utility is pressed!
      this.domainAmpActiveTimer = 0.44;
      this.domainAmpPerfectWindow = 0.42;
      if (!sandbox.infiniteMana) {
        this.mana = Math.max(0, this.mana - rctManaCost);
      }
      this.audio.playDomainAmpStart();
      // If pressed while ragdolling/launched, immediately snap-heal Ukemi out of launch!
      if (this.launchTimer > 0) {
        triggerRctSteamHeal(true);
      }
    }

    if (this.isHoldingDomainAmp) {
      if (utilityBehavior !== 'domain_amp' || inBeamClash) {
        this.isHoldingDomainAmp = false;
        this.domainAmpHoldTime = 0;
        this.domainAmpActiveTimer = 0;
      } else {
        this.domainAmpHoldTime += rawDt;
        const holdingStance = blinkHeld && this.domainAmpHoldTime < this.domainAmpMaxHold;
        if (holdingStance) {
          // Keep Domain Amplification mantle live while holding!
          this.domainAmpActiveTimer = Math.max(this.domainAmpActiveTimer, 0.14);
        } else {
          // Released or reached max hold duration!
          const wasQuickTap = this.domainAmpHoldTime < this.domainAmpHoldThreshold;
          this.isHoldingDomainAmp = false;
          this.domainAmpHoldTime = 0;
          if (!this.domainAmpTriggeredBlackFlash) {
            if (wasQuickTap) {
              // Quick TAP: Fire full RCT Steam Heal + preserve remaining 0.42s flash-guard counter window!
              if (this.rctHotTimer <= 0.1) {
                triggerRctSteamHeal(true);
              }
              cd.rctCurrentMaxCd = 5.5;
              cd.rctCooldown = 5.5;
            } else {
              // Released after Hold Stance: mini RCT steam burst if injured, shorter cooldown!
              if (this.hp < this.maxHp * 0.92) {
                triggerRctSteamHeal(false);
              }
              this.domainAmpActiveTimer = 0;
              this.domainAmpPerfectWindow = 0;
              cd.rctCurrentMaxCd = this.domainAmpAbsorbCount > 0 ? 3.2 : 4.2;
              cd.rctCooldown = cd.rctCurrentMaxCd;
            }
          } else {
            this.domainAmpActiveTimer = 0;
            this.domainAmpPerfectWindow = 0;
            cd.rctCurrentMaxCd = 4.2;
            cd.rctCooldown = 4.2;
          }
        }
      }
    }

    const ampVisualActive = this.isDomainAmpActive();
    const ampAnchor = this.fpVisualActive
      ? this.pos.clone().add(new THREE.Vector3(0, 0.35, 0))
      : this.pos.clone();
    this.hooks.onDomainAmpState(
      ampVisualActive,
      ampAnchor,
      this.fpVisualActive,
      this.domainAmpPerfectWindow > 0,
      this.zoneTimer > 0,
      this.rctHotTimer > 0,
      dt
    );

    // =========================================================================
    // UTILITY #2 (v2 OVERHAUL): CURSED AIR-STEP (空中跳躍) + DISMANTLE CHAINSAW (解の鎖鋸)
    // - 3-STAGE ESCALATION CHAIN (within 2.2s):
    //     STEP I  (215 m/s): Shattered-Sky Air-Kick + 4-Ring Sonic Wake Tunnel + Twin Chainsaw Vortices!
    //     STEP II (235 m/s): Triple Micro-Dismantle Razor Fan launched at crosshair/Boss!
    //     STEP III(255 m/s): SKY-BREAKER BLITZ — Giant X-Cross Dismantle Wave SLICING MONOLITHS & BOSS!
    // - Zero-Inertia Instant Sky Pivot (snaps direction 100% instantly unlike normal Dash!)
    // =========================================================================
    const airStepCost = 8;
    const canAirStep =
      utilityBehavior === 'air_step' &&
      !inBeamClash &&
      cd.airStepCharges > 0 &&
      (this.mana >= airStepCost || sandbox.infiniteMana);

    const upVecNow = new THREE.Vector3().crossVectors(right, forward).normalize();

    if (canAirStep && blinkPressed) {
      const wasEscaping = this.launchTimer > 0;
      const threatBefore = this.perfectDodgeCooldown <= 0 && this.checkPerfectDodgeThreat();
      const originPos = this.pos.clone();

      // Advance 3-Stage Air-Step Escalation Chain (1 -> 2 -> 3 -> resets cleanly to 1!)
      const nextStage: 1 | 2 | 3 =
        this.airStepChainWindow > 0
          ? this.airStepChainCount === 1
            ? 2
            : this.airStepChainCount === 2
              ? 3
              : 1
          : 1;
      this.airStepChainCount = nextStage === 3 ? 0 : nextStage;
      this.airStepChainWindow = nextStage === 3 ? 0 : 2.25;
      this.airStepActiveStage = nextStage;

      // Determine Blitz Direction:
      // 1) Aiming straight at Boss (<= 185m) without pulling backward -> SONIC BOSS CHASE!
      // 2) Directional movement keys / joystick held -> 360° ZERO-INERTIA SKY PIVOT along movement!
      // 3) Otherwise -> Supersonic Crosshair Blitz!
      let isBossChase = false;
      let blitzDir = forward.clone().normalize();
      if (bossAlive && axes.forward >= -0.12 && Math.abs(axes.x) < 0.35) {
        const toBoss = bossPos.clone().sub(this.pos);
        const bossDist = toBoss.length();
        if (bossDist > 11 && bossDist <= 185) {
          const bossDir = toBoss.clone().divideScalar(bossDist);
          if (forward.dot(bossDir) > 0.905) {
            isBossChase = true;
            const flank = right.clone().multiplyScalar(cd.airStepCharges % 2 === 0 ? 4.5 : -4.5);
            blitzDir = bossPos.clone().add(flank).sub(this.pos).normalize();
          }
        }
      }
      if (!isBossChase) {
        if (inputMag > 0.08) {
          blitzDir = moveInput.clone().normalize();
        } else {
          blitzDir = forward.clone().normalize();
        }
      }

      // Snap out of knockback / ragdoll (Instant Sonic Air-Recovery Ukemi!) without canceling Dismantle charge!
      this.launchTimer = 0;
      this.wasWallSlammed = false;
      this.ragdollBlend = 0;
      this.ragdollAngVel.set(0, 0, 0);

      // Zero-Inertia Sky-Foothold: instantly cancels all old velocity & snaps cleanly into aerial flight!
      if (isBossChase || !this.isGrounded || blitzDir.y > 0.16 || this.pos.y > 2.5 || nextStage >= 2) {
        this.movementMode = 'flight';
        this.isGrounded = false;
      }

      // Supersonic escalating burst velocity (215 -> 235 -> 255 m/s — drastically faster & snappier than normal Dash!)
      const burstSpeed = (nextStage === 3 ? 255 : nextStage === 2 ? 235 : 215) + (isBossChase ? 15 : 0);
      this.vel.copy(blitzDir).multiplyScalar(burstSpeed);
      if (this.movementMode === 'ground') {
        this.vel.y = Math.max(this.vel.y, 16);
      }
      this.dashBurstTimer = Math.max(this.dashBurstTimer, 0.36);
      this.airStepBurstTimer = 0.38;
      this.hurtInvuln = Math.max(this.hurtInvuln, 0.28);
      this.fpRightRecoil = Math.max(this.fpRightRecoil, 0.72 + nextStage * 0.14);
      this.fpPitchKick = Math.min(0.08, this.fpPitchKick + 0.018 * nextStage);
      this.energyStripFlash = 1.0;

      // Queue 4 chained Sonic Wake Tunnel rings erupting along your path every 0.045s!
      this.airStepWakeRingsLeft = nextStage === 3 ? 5 : 4;
      this.airStepWakeInterval = 0.032;
      this.airStepWakeDir.copy(blitzDir);

      // Consume 1 Air-Step charge on ACTIVE deck only (other deck stays untouched!)
      cd.airStepCharges = Math.max(0, cd.airStepCharges - 1);
      if (cd.airStepRechargeTimer <= 0) {
        cd.airStepRechargeTimer = this.airStepRechargeDur;
      }
      if (!sandbox.infiniteMana) {
        this.mana = Math.max(0, this.mana - airStepCost);
      }

      // Activate Dismantle Chainsaw Guard + 1.65s Overcharged Cleave Spiderweb synergy!
      this.chainsawTimer = nextStage === 3 ? 0.92 : 0.74;
      this.chainsawHoldElapsed = 0;
      this.chainsawOverdrive = nextStage >= 2;
      this.blinkCleaveBoostTimer = 1.75;

      this.audio.playCursedAirStep(isBossChase, nextStage);
      this.hooks.onAirStepBurst(originPos, blitzDir, this.yaw, isBossChase, nextStage);
      this.hooks.onCameraShake(nextStage === 3 ? 1.15 : nextStage === 2 ? 0.72 : 0.52);

      // STEP II & STEP III SPECIAL OFFENSIVE RELEASE!
      if (nextStage === 2 || nextStage === 3) {
        const slashOrigin = this.fpVisualActive
          ? this.pos.clone().add(new THREE.Vector3(0, 0.85, 0)).addScaledVector(forward, 2.8)
          : this.pos.clone().addScaledVector(forward, 3.2).add(new THREE.Vector3(0, 0.7, 0));
        const aimDirNow = isBossChase
          ? bossPos.clone().sub(slashOrigin).normalize()
          : forward.clone().normalize();
        this.hooks.onAirStepChainSlash(slashOrigin, aimDirNow, upVecNow, nextStage);
      }

      if (threatBefore) {
        this.perfectDodgeTimer = Math.max(this.perfectDodgeTimer, 3.4);
        this.perfectDodgeCooldown = 1.25;
        this.mana = Math.min(this.maxMana, this.mana + 26);
        this.perfectDodgeCount++;
        this.audio.playPerfectDodge();
        this.hooks.onPerfectDodge(this.pos.clone());
        this.hooks.onEpicNotice('「空中跳躍」 SONIC PERFECT DODGE!', 'crimson');
      } else if (wasEscaping) {
        this.hooks.onEpicNotice('「空中跳躍」 AIR-STEP RECOVERY!', 'crimson');
      } else if (nextStage === 3) {
        this.hooks.onEpicNotice('「天裂空踏」 SKY-BREAKER III · CROSS DISMANTLE!', 'crimson');
      } else if (nextStage === 2) {
        this.hooks.onEpicNotice('「双空踏」 AIR-STEP II · TRIPLE RAZOR!', 'crimson');
      } else if (isBossChase) {
        this.hooks.onEpicNotice('「空中跳躍 · 鎖鋸」 SONIC BLITZ I!', 'crimson');
      }
    }

    // Spawn chained Sonic Wake Tunnel rings right ahead of player during supersonic Air-Step flight!
    if (this.airStepWakeRingsLeft > 0) {
      this.airStepWakeInterval -= rawDt;
      if (this.airStepWakeInterval <= 0) {
        this.airStepWakeRingsLeft--;
        this.airStepWakeInterval = 0.045;
        const wakePos = this.pos.clone().addScaledVector(this.airStepWakeDir, 5.5);
        this.hooks.onAirStepWakeRing(wakePos, this.airStepWakeDir, this.airStepActiveStage);
      }
    }

    // Hold Utility briefly while Chainsaw is spinning -> extend Dismantle Chainsaw Overdrive up to 1.15s!
    if (utilityBehavior === 'air_step' && blinkHeld && this.chainsawTimer > 0 && this.chainsawHoldElapsed < 0.98) {
      this.chainsawHoldElapsed += rawDt;
      if (this.chainsawHoldElapsed > 0.16 && (this.mana >= 1 || sandbox.infiniteMana)) {
        this.chainsawOverdrive = true;
        this.chainsawTimer = Math.max(this.chainsawTimer, 0.24);
        if (!sandbox.infiniteMana) {
          this.mana = Math.max(0, this.mana - 9.0 * dt);
        }
      }
    } else if (!blinkHeld && this.airStepActiveStage < 2) {
      this.chainsawOverdrive = false;
    }

    // Drive-By Boss Chainsaw Shred Barrage when streaking razor-close past the Boss!
    if (this.chainsawTimer > 0 && this.chainsawBossHitCd <= 0 && bossAlive) {
      if (this.pos.distanceTo(bossPos) <= 17.5) {
        this.chainsawBossHitCd = 0.38;
        const slashDir = this.vel.lengthSq() > 4 ? this.vel.clone().normalize() : forward.clone();
        this.hooks.onChainsawBossDriveBy(bossPos.clone(), slashDir);
      }
    }

    // Monolith Chainsaw Wall-Graze: shaving past solid stone walls shreds rock cubes & sparks!
    if (this.chainsawTimer > 0 && this.chainsawWallGrazeCd <= 0 && nearWall && this.vel.length() > 65) {
      this.chainsawWallGrazeCd = 0.16;
      const grazePt = this.pos.clone().addScaledVector(nearWall.normal, -1.6);
      this.hooks.onChainsawMonolithGraze(grazePt, nearWall.normal);
    }

    const sawAnchor = this.fpVisualActive
      ? this.pos.clone().add(new THREE.Vector3(0, 0.82, 0))
      : this.pos.clone();
    this.hooks.onChainsawState(
      this.chainsawTimer > 0,
      sawAnchor,
      forward,
      right,
      upVecNow,
      this.fpVisualActive,
      this.chainsawOverdrive,
      dt
    );

    // =========================================================================
    // UTILITY #1: MALEVOLENT SHRINE v2 (領域展開 · 伏魔御廚子 — Shibuya Open Domain!)
    // - 0.56s cinematic Domain Expansion ritual (uses rawDt so slow-mo stays snappy!)
    // - Summons 108m Colossal Sculpted Demon Temple at y = 0 + 260m Sure-Hit Cataclysm (14.0s)!
    // - Per-deck independent 18.0s cooldown (30 Mana).
    // =========================================================================
    const shrineManaCost = 30;
    const canStartShrine =
      utilityBehavior === 'shrine_domain' &&
      !inBeamClash &&
      !this.isExpandingShrine &&
      cd.shrineCooldown <= 0 &&
      (this.mana >= shrineManaCost || sandbox.infiniteMana);

    if (canStartShrine && blinkPressed) {
      this.isExpandingShrine = true;
      this.shrineRitualTimer = 0;
      if (!sandbox.infiniteMana) {
        this.mana = Math.max(0, this.mana - shrineManaCost);
      }
      // Cancel knockback cleanly as King of Curses unfolds his Domain!
      if (this.launchTimer > 0) {
        this.launchTimer = 0;
        this.wasWallSlammed = false;
        this.ragdollBlend = 0;
        this.ragdollAngVel.set(0, 0, 0);
        this.vel.multiplyScalar(0.35);
      }
      this.hurtInvuln = Math.max(this.hurtInvuln, 0.95);
      this.energyStripFlash = 1.0;
      this.audio.playShrineChant();
      this.hooks.onShrineRitualStart();
      this.hooks.onCameraShake(0.45);
      this.hooks.onChroma(0.75);
      this.hooks.onEpicNotice('「領域展開」 DOMAIN EXPANSION...', 'crimson');
    } else if (this.isExpandingShrine) {
      if (utilityBehavior !== 'shrine_domain' || inBeamClash) {
        this.isExpandingShrine = false;
        this.shrineRitualTimer = 0;
      } else {
        this.shrineRitualTimer += rawDt;
        const rProg = Math.min(1, this.shrineRitualTimer / this.shrineRitualDur);
        this.hooks.onCameraShake(0.14 + rProg * 0.58);
        this.hooks.onChroma(0.28 + rProg * 0.85);
        if (this.shrineRitualTimer >= this.shrineRitualDur) {
          this.isExpandingShrine = false;
          this.shrineRitualTimer = 0;
          cd.shrineCurrentMaxCd = 18.0;
          cd.shrineCooldown = 18.0;
          this.fpRightRecoil = 2.4;
          this.fpPitchKick = Math.min(0.12, this.fpPitchKick + 0.085);
          this.hooks.onExecuteMalevolentShrine(this.pos.clone(), this.yaw);
        }
      }
    }
    this.hooks.onShrineRitualState(
      this.isExpandingShrine,
      this.pos,
      forward,
      this.getShrineRitualProgress(),
      this.fpVisualActive,
      rawDt
    );

    // 2. Movement Physics: BEAM CLASH STABILIZE / KNOCKBACK LAUNCH / SILKY ARCING ANIME FLIGHT
    if (inBeamClash) {
      // Lock cleanly hovering facing Boss during dramatic Mid-Air Beam Clash tug-of-war!
      this.vel.multiplyScalar(Math.exp(-9.0 * dt));
      const toBoss = bossPos.clone().sub(this.pos);
      const horiz = Math.hypot(toBoss.x, toBoss.z);
      if (horiz > 1.0) {
        const desiredYaw = Math.atan2(-toBoss.x, -toBoss.z);
        const desiredPitch = THREE.MathUtils.clamp(Math.atan2(toBoss.y - 0.5, horiz), -1.0, 1.0);
        let diffYaw = desiredYaw - this.yaw;
        while (diffYaw > Math.PI) diffYaw -= Math.PI * 2;
        while (diffYaw < -Math.PI) diffYaw += Math.PI * 2;
        const rate = 1 - Math.exp(-12 * dt);
        this.yaw += diffYaw * rate;
        this.pitch = THREE.MathUtils.lerp(this.pitch, desiredPitch, rate);
      }
    } else if (this.launchTimer > 0) {
      this.launchTimer = Math.max(0, this.launchTimer - dt);
      this.launchElapsed += dt;

      // Strong gravity pulls launched player cleanly down into ground/rooftop skid or wall drop
      this.vel.y -= 46 * dt;

      const dashPressed = input.wasDashPressed();
      // Section 2.3A: WALL-KICK RECOVERY DASH — kick straight off nearby monolith walls way faster than mid-air Ukemi!
      if (nearWall && this.launchElapsed > 0.14 && dashPressed) {
        this.launchTimer = 0;
        this.wasWallSlammed = false;
        const kickDir = nearWall.normal
          .clone()
          .multiplyScalar(0.82)
          .add(new THREE.Vector3(0, 0.44, 0))
          .addScaledVector(inputMag > 0.08 ? moveInput : forward, 0.36)
          .normalize();
        this.vel.copy(kickDir).multiplyScalar(144);
        this.dashCooldown = this.dashMaxCooldown * 0.58; // 42% faster cooldown on Wall-Kick!
        this.dashBurstTimer = 0.32;
        this.hurtInvuln = Math.max(this.hurtInvuln, 0.36);
        this.energyStripFlash = 1.0;
        this.wallKickCount++;
        this.destruction.spawnCrater(nearWall.point, nearWall.normal, 3.4);
        this.sonicBooms.spawn(this.pos.clone(), kickDir, 11.6);
        this.audio.playWallKick();
        this.hooks.onCameraShake(0.62);
        this.hooks.onChroma(0.9);
        this.hooks.onEpicNotice('WALL-KICK RECOVERY!', 'cyan');
      } else if (this.launchElapsed > 0.42 && dashPressed && this.dashCooldown <= 0) {
        // Air-Dash Ukemi Recovery (after 0.42s stun, tap DASH to snap upright with huge Sonic Boom!)
        this.launchTimer = 0;
        this.wasWallSlammed = false;
        const recoverDir = inputMag > 0.08 ? moveInput.clone() : forward.clone();
        this.vel.copy(recoverDir).multiplyScalar(126);
        this.dashCooldown = this.dashMaxCooldown;
        this.dashBurstTimer = 0.28;
        this.sonicBooms.spawn(this.pos.clone(), recoverDir, 10.8);
        this.audio.playSonicDash();
        this.hooks.onCameraShake(0.55);
        this.hooks.onChroma(0.75);
      } else {
        // Ultra-low air drag while rocketing through the sky so you fly 80-140m!
        // Surface friction works identically on arena floor AND monolith rooftops!
        const onSurface = preSurf !== null && this.pos.y - preSurf.y <= this.radius + 1.1;
        const drag = onSurface ? 1.85 : 0.24;
        this.vel.multiplyScalar(Math.exp(-drag * dt));
      }
    } else {
      // =========================================================================
      // HYBRID GROUND (Walk / Super-Sprint / Jump / Wall-Jump / Power Slide)
      //      <-> FLIGHT MODE (Double-Tap Space or Hold UP in Air / Land via C/DOWN)
      // =========================================================================
      const jumpPressed = input.wasJumpPressed();
      const ascendHeld = input.isAscendHeld();
      const descendHeld = input.isDescendHeld();

      // Horizontal ground-plane movement vector (ignores camera pitch so running stays flat!)
      const flatFwd = new THREE.Vector3(-Math.sin(this.yaw), 0, -Math.cos(this.yaw));
      const flatRight = new THREE.Vector3(Math.cos(this.yaw), 0, -Math.sin(this.yaw));
      const groundInput = new THREE.Vector3()
        .addScaledVector(flatFwd, axes.forward)
        .addScaledVector(flatRight, axes.x);
      const groundInputMag = Math.min(1, groundInput.length());
      if (groundInputMag > 1e-4) groundInput.normalize();

      // Helper to cleanly engage 360° Aerial Flight Mode!
      const engageFlightMode = (boostY = 14) => {
        this.movementMode = 'flight';
        this.isGrounded = false;
        this.isSprinting = false;
        this.slideTimer = 0;
        this.airUpHoldTime = 0;
        this.doubleTapSpaceTimer = 0;
        this.vel.y = Math.max(this.vel.y, boostY);
        this.sonicBooms.spawn(this.pos.clone().add(new THREE.Vector3(0, -1.0, 0)), new THREE.Vector3(0, 1, 0), 7.6);
        this.hooks.onEpicNotice('FLIGHT MODE', 'cyan');
      };

      // Shared Supersonic Dash + Wall-Kick + Perfect Dodge (works seamlessly in BOTH Ground & Flight!)
      if (input.wasDashPressed() && this.dashCooldown <= 0) {
        let dashDir =
          this.movementMode === 'ground'
            ? groundInputMag > 0.08
              ? groundInput.clone()
              : flatFwd.clone()
            : inputMag > 0.08
              ? moveInput.clone()
              : forward.clone();
        let dashSpd = this.movementMode === 'ground' ? 118 : 148;
        let usedWallKick = false;

        if (nearWall && nearWall.distance < 3.5 && dashDir.dot(nearWall.normal) > -0.35) {
          usedWallKick = true;
          dashDir = dashDir
            .clone()
            .addScaledVector(nearWall.normal, 0.58)
            .add(new THREE.Vector3(0, 0.24, 0))
            .normalize();
          dashSpd = 154;
          this.wallKickCount++;
          this.destruction.spawnCrater(nearWall.point, nearWall.normal, 3.0);
          this.audio.playWallKick();
        } else {
          this.audio.playSonicDash();
        }

        this.vel.copy(dashDir).multiplyScalar(dashSpd);
        this.dashCooldown = usedWallKick ? this.dashMaxCooldown * 0.65 : this.dashMaxCooldown;
        this.dashBurstTimer = 0.28;
        this.slideTimer = 0;
        this.sonicBooms.spawn(this.pos.clone(), dashDir, usedWallKick ? 12.2 : 10.6);
        this.hooks.onCameraShake(usedWallKick ? 0.64 : 0.48);
        this.hooks.onChroma(0.75);

        if (this.perfectDodgeCooldown <= 0 && this.checkPerfectDodgeThreat()) {
          this.perfectDodgeTimer = 3.4;
          this.perfectDodgeCooldown = 1.25;
          this.hurtInvuln = Math.max(this.hurtInvuln, 0.45);
          this.mana = Math.min(this.maxMana, this.mana + 35);
          this.energyStripFlash = 1.0;
          this.perfectDodgeCount++;
          this.sonicBooms.spawn(this.pos.clone(), dashDir.clone().negate(), 13.8);
          this.audio.playPerfectDodge();
          this.hooks.onPerfectDodge(this.pos.clone());
          this.hooks.onChroma(1.3);
          this.hooks.onFlash(0.22);
        }

        if (preSurf !== null) {
          this.destruction.spawnSkimDebris(this.pos, this.vel, 1.45, preSurf.y);
        }
      }

      if (this.movementMode === 'ground') {
        const surfNow = this.world.sampleGroundSurfaceHeight(this.pos, 3.0);
        const onFloorNow = surfNow !== null && this.pos.y - surfNow.y <= this.radius + 0.65 && this.vel.y <= 3.5;
        if (onFloorNow) {
          this.isGrounded = true;
          this.coyoteTimer = 0.16;
          this.airUpHoldTime = 0;
        } else {
          this.isGrounded = false;
          this.coyoteTimer = Math.max(0, this.coyoteTimer - dt);
        }

        const executeGroundJump = () => {
          this.vel.y = 26.8;
          this.isGrounded = false;
          this.coyoteTimer = 0;
          this.jumpBufferTimer = 0;
          this.slideTimer = 0;
          this.jumpStretchTimer = 0.24;
          this.squashTimer = 0;
        };

        // 1. Double-Tap Space -> Instant Take-Off into Flight Mode!
        //    Single-Tap Space -> Smooth Arcane Leap (with Jump Buffering + Coyote Time + Wall-Jump!)
        if (jumpPressed) {
          if (this.doubleTapSpaceTimer > 0 && !this.isGrounded) {
            this.jumpBufferTimer = 0;
            engageFlightMode(18);
          } else {
            this.doubleTapSpaceTimer = 0.34;
            if (this.isGrounded || this.coyoteTimer > 0) {
              executeGroundJump();
            } else if (nearWall && nearWall.distance < 4.2) {
              // Smooth Anime Wall-Jump off monolith face!
              this.vel.x = nearWall.normal.x * 34 + groundInput.x * 16;
              this.vel.z = nearWall.normal.z * 34 + groundInput.z * 16;
              this.vel.y = 26.2;
              this.jumpBufferTimer = 0;
              this.jumpStretchTimer = 0.26;
            } else if (this.vel.y < -8 && surfNow !== null && this.pos.y - surfNow.y < this.radius + 3.2) {
              // Pressed jump just before landing -> buffer it for an effortless bunny-hop!
              this.jumpBufferTimer = 0.15;
            } else {
              // Mid-air second jump lifts smoothly into Flight Mode!
              engageFlightMode(16);
            }
          }
        } else if (this.jumpBufferTimer > 0 && this.isGrounded) {
          // Consume buffered jump the exact frame feet touch down!
          executeGroundJump();
        }

        // Also allow holding Space / Mobile UP continuously in mid-air (> 0.28s) to smoothly lift into Flight!
        if (this.movementMode === 'ground' && !this.isGrounded && ascendHeld && this.vel.y < 10) {
          this.airUpHoldTime += rawDt;
          if (this.airUpHoldTime >= 0.28) {
            engageFlightMode(14);
          }
        } else {
          this.airUpHoldTime = 0;
        }
      }

      if (this.movementMode === 'ground') {
        // 2. Smooth Walk / Super-Sprint & Power Slide (C / Ctrl / DOWN while sprinting!)
        const horizVel = this.tmpHorizontalVel.set(this.vel.x, 0, this.vel.z);
        const horizSpd = horizVel.length();
        const wantsSprint =
          groundInputMag > 0.2 &&
          (input.isSprintHeld() || (input.isTouchMode && groundInputMag >= 0.84));
        this.isSprinting = wantsSprint && this.slideTimer <= 0;

        if (
          this.isGrounded &&
          descendHeld &&
          this.slideTimer <= 0 &&
          this.slideCooldown <= 0 &&
          horizSpd > 20
        ) {
          this.slideTimer = 0.64;
          this.slideCooldown = 0.42;
          this.slideDir.copy(horizVel).normalize();
          this.vel.x = this.slideDir.x * Math.min(58, horizSpd + 14);
          this.vel.z = this.slideDir.z * Math.min(58, horizSpd + 14);
        }

        if (this.slideTimer > 0) {
          this.slideTimer = Math.max(0, this.slideTimer - dt);
          if (!this.isGrounded || (!descendHeld && this.slideTimer < 0.3)) {
            this.slideTimer = 0;
          } else {
            // Smooth controlled low-friction Power Slide drift
            const slideDrag = Math.exp(-1.75 * dt);
            this.vel.x *= slideDrag;
            this.vel.z *= slideDrag;
            if (groundInputMag > 0.1) {
              this.vel.x += groundInput.x * 22 * dt;
              this.vel.z += groundInput.z * 22 * dt;
            }
          }
        } else if (this.dashBurstTimer > 0.05) {
          this.vel.x *= Math.exp(-2.2 * dt);
          this.vel.z *= Math.exp(-2.2 * dt);
        } else {
          // Ultra-Smooth Ground Walk (23 m/s) & Super-Sprint (44 m/s) — +20% speed in ZONE 120%!
          const zoneSpdMult = this.zoneTimer > 0 ? 1.2 : 1.0;
          const ampSpdMult = this.isHoldingDomainAmp && this.domainAmpHoldTime >= this.domainAmpHoldThreshold ? 0.72 : 1.0;
          const targetRunSpd = (this.isSprinting ? 44 : 23) * zoneSpdMult * ampSpdMult;
          const isAccelerating = groundInputMag > 0.05;
          const rate = this.isGrounded ? (isAccelerating ? 9.8 : 8.6) : isAccelerating ? 5.6 : 1.8;
          const desiredX = groundInput.x * targetRunSpd * groundInputMag;
          const desiredZ = groundInput.z * targetRunSpd * groundInputMag;
          const blend = 1 - Math.exp(-rate * dt);
          this.vel.x = THREE.MathUtils.lerp(this.vel.x, desiredX, blend);
          this.vel.z = THREE.MathUtils.lerp(this.vel.z, desiredZ, blend);

          // Fluid stride phase progression (NO dragging rock debris particles on normal walk/run!)
          if (this.isGrounded && horizSpd > 1.5) {
            const strideFreq = this.isSprinting ? 12.2 : 8.6;
            const spdFactor = THREE.MathUtils.clamp(horizSpd / 22, 0.25, 1.35);
            this.walkCycle += dt * strideFreq * spdFactor;
          }
        }

        // Fluid Anime Jump Arc Gravity:
        // - Soft hang-time near jump apex (|vel.y| < 7.5 -> -30 m/s²) for silky graceful jumps!
        // - Variable jump height (slightly snappier pull if jump button released while still rising)
        // - Crisp descent (-54 m/s²)
        let gravity = 48;
        if (!this.isGrounded) {
          if (Math.abs(this.vel.y) < 7.5) {
            gravity = 30;
          } else if (this.vel.y > 0 && !ascendHeld) {
            gravity = 64;
          } else if (this.vel.y < 0) {
            gravity = 54;
          }
        }
        this.vel.y -= gravity * dt;
        if (this.vel.y < -120) this.vel.y = -120;
      } else {
        // =========================================================================
        // FLIGHT MODE: Blistering 360° Aerial Magic Flight!
        // =========================================================================
        this.isGrounded = false;
        this.isSprinting = false;
        this.slideTimer = 0;

        const zoneFlightMult = this.zoneTimer > 0 ? 1.2 : 1.0;
        const ampFlightMult = this.isHoldingDomainAmp && this.domainAmpHoldTime >= this.domainAmpHoldThreshold ? 0.68 : 1.0;
        const cruiseSpeed = 66 * zoneFlightMult * ampFlightMult;
        if (this.dashBurstTimer > 0.05) {
          this.vel.multiplyScalar(Math.exp(-1.45 * dt));
          if (inputMag > 0.06) {
            const curSpd = this.vel.length();
            if (curSpd > 8) {
              const curDir = this.tmpCurrentDir.copy(this.vel).divideScalar(curSpd);
              const curveAlpha = 1 - Math.exp(-3.8 * dt);
              curDir.lerp(moveInput, curveAlpha).normalize();
              this.vel.copy(curDir).multiplyScalar(curSpd);
            }
          }
        } else if (inputMag > 0.04) {
          const curSpd = this.vel.length();
          const targetSpd = cruiseSpeed * inputMag;
          if (curSpd > 14) {
            const curDir = this.tmpCurrentDir.copy(this.vel).divideScalar(curSpd);
            const turnAlpha = 1 - Math.exp(-7.4 * dt);
            const newDir = curDir.lerp(moveInput, turnAlpha).normalize();
            const spdAlpha = 1 - Math.exp(-6.2 * dt);
            const newSpd = THREE.MathUtils.lerp(curSpd, Math.max(targetSpd, curSpd * 0.94), spdAlpha);
            this.vel.copy(newDir).multiplyScalar(newSpd);
          } else {
            const desiredVel = this.tmpDesiredVel.copy(moveInput).multiplyScalar(targetSpd);
            this.vel.lerp(desiredVel, 1 - Math.exp(-9.0 * dt));
          }
        } else {
          this.vel.multiplyScalar(Math.exp(-5.2 * dt));
        }

        const maxSpeed =
          this.airStepBurstTimer > 0 ? 270 : this.dashBurstTimer > 0 ? 156 : cruiseSpeed;
        const curSpeed = this.vel.length();
        if (curSpeed > maxSpeed) {
          const clampedSpeed = THREE.MathUtils.lerp(curSpeed, maxSpeed, 1 - Math.exp(-7.8 * dt));
          this.vel.multiplyScalar(clampedSpeed / curSpeed);
        }
      }
    }

    // Integrate & collide against arena floor & monoliths
    const speedBeforeHit = this.vel.length();
    const velBeforeHit = this.tmpVelBeforeHit.copy(this.vel);
    const wasGroundedBefore = this.isGrounded;
    this.pos.addScaledVector(this.vel, dt);
    const hitNormal = this.tmpHitNormal;
    const hitSurface = this.world.resolveSphereCollision(this.pos, this.vel, this.radius, hitNormal);

    // Smooth Automatic Landing & Slope-Stick Detection (Flight -> Ground, plus silky walking down sliced slopes!)
    if (hitSurface && hitNormal.y > 0.42 && this.launchTimer <= 0) {
      const impactDrop = -velBeforeHit.y;
      if (this.movementMode === 'flight' && (input.isDescendHeld() || impactDrop > 6.5) && !input.isAscendHeld()) {
        this.movementMode = 'ground';
        this.isGrounded = true;
        this.landingDip = THREE.MathUtils.clamp(impactDrop / 38, 0.18, 0.85);
        this.squashTimer = 0.28;
      } else if (this.movementMode === 'ground' && !wasGroundedBefore && impactDrop > 10) {
        this.isGrounded = true;
        this.landingDip = THREE.MathUtils.clamp(impactDrop / 46, 0.16, 0.82);
        this.squashTimer = 0.26;
        if (impactDrop > 34) {
          this.hooks.onCameraShake(THREE.MathUtils.clamp(impactDrop / 105, 0.14, 0.38));
        }
      }
    } else if (
      this.movementMode === 'ground' &&
      wasGroundedBefore &&
      this.launchTimer <= 0 &&
      this.vel.y <= 0.5
    ) {
      // Slope-stick: smoothly hug downward sloped sliced slabs so walking down diagonal rocks feels buttery!
      const slopeSurf = this.world.sampleGroundSurfaceHeight(this.pos, this.radius + 1.35);
      if (slopeSurf !== null) {
        const targetY = slopeSurf.y + this.radius;
        const deltaY = this.pos.y - targetY;
        if (deltaY > 0.01 && deltaY <= 1.15) {
          this.pos.y = THREE.MathUtils.lerp(this.pos.y, targetY, 1 - Math.exp(-26 * dt));
          this.vel.y = Math.min(this.vel.y, 0);
          this.isGrounded = true;
        }
      }
    }

    // High-speed WALL SLAM + BOUNCE-DROP (v1 f162-f190) & FLOOR/ROOFTOP CRATER SKID (v2 f28-f68, f296-f312)!
    if (hitSurface && this.launchTimer > 0) {
      const isWall = Math.abs(hitNormal.y) < 0.45;
      const impactIntoSurface = -velBeforeHit.dot(hitNormal);

      if (isWall) {
        if (impactIntoSurface > 18 && this.slamCooldown <= 0) {
          // Dramatic Vertical Monolith Wall Slam -> Crater + Cascading Boulders + Crisp Peel-Off Drop (v1 f172-f185!)
          this.slamCooldown = 0.28;
          this.wasWallSlammed = true;
          const craterRadius = THREE.MathUtils.clamp(impactIntoSurface * 0.14, 5.8, 10.6);
          const craterPos = this.pos.clone().addScaledVector(hitNormal, -this.radius * 0.65);
          const brokenPillars = this.world.damageBreakableNear(craterPos, 4.5, impactIntoSurface > 34 ? 120 : 60);
          for (const p of brokenPillars) {
            this.destruction.shatterPillar(p.center, p.size);
            this.explosions.spawn(p.center, 8.5, 0.75);
          }
          if (brokenPillars.length > 0) {
            this.hooks.onEpicNotice('MONOLITH SHATTERED!', 'gold');
          }
          this.destruction.spawnCrater(craterPos, hitNormal, craterRadius);
          this.destruction.spawnWallScrape(craterPos, hitNormal, velBeforeHit, 1.65);
          this.audio.playExplosion(1.55);
          this.hooks.onCameraShake(1.85);
          this.hooks.onChroma(1.3);
          this.hooks.onImpactDust(THREE.MathUtils.clamp(impactIntoSurface / 42, 0.58, 1.0));
          if (impactIntoSurface > 38) {
            this.hooks.onImpactFrame('silhouette', 0.135, craterPos);
            this.hooks.onHitstop(0.095);
          }

          // Peel cleanly off wall face and drop sharply down toward ground (creating iconic v1 f185->f190 ribbon kink!)
          const tangentVel = velBeforeHit.clone().addScaledVector(hitNormal, impactIntoSurface);
          const peelOut = THREE.MathUtils.clamp(impactIntoSurface * 0.24, 11, 24);
          this.vel.set(
            hitNormal.x * peelOut + tangentVel.x * 0.32,
            Math.min(tangentVel.y * 0.3, -22),
            hitNormal.z * peelOut + tangentVel.z * 0.32
          );
          // Realistic wall-impact ragdoll rebound torque (whips camera tumble abruptly on concrete slam!)
          const wallKick = THREE.MathUtils.clamp(impactIntoSurface * 0.14, 3.4, 9.0);
          this.ragdollAngVel.set(
            -Math.sign(this.ragdollAngVel.x || 1) * wallKick * 0.78 + (Math.random() - 0.5) * 2.2,
            (Math.random() - 0.5) * wallKick * 0.6,
            -Math.sign(this.ragdollAngVel.z || 1) * wallKick * 0.94
          );
        } else if (speedBeforeHit > 16 && this.wallScrapeTimer <= 0) {
          this.destruction.spawnWallScrape(this.pos, hitNormal, velBeforeHit, 1.0);
          this.wallScrapeTimer = 0.065;
        }
      } else if (impactIntoSurface > 20 && this.slamCooldown <= 0) {
        // Floor OR Monolith Rooftop Slam!
        this.slamCooldown = 0.28;
        const craterRadius = THREE.MathUtils.clamp(impactIntoSurface * 0.14, 6.0, 11.2);
        const craterPos = this.pos.clone().addScaledVector(hitNormal, -this.radius * 0.65);
        this.destruction.spawnCrater(craterPos, hitNormal, craterRadius);
        this.audio.playExplosion(1.5);
        this.hooks.onCameraShake(1.75);
        this.hooks.onChroma(1.2);
        this.hooks.onImpactDust(THREE.MathUtils.clamp(impactIntoSurface / 45, 0.5, 0.95));
        if (impactIntoSurface > 42 && !this.wasWallSlammed) {
          this.hooks.onImpactFrame('silhouette', 0.14, craterPos);
          this.hooks.onHitstop(0.10);
        }

        const tangentVel = velBeforeHit.clone().addScaledVector(hitNormal, impactIntoSurface);
        if (this.wasWallSlammed) {
          // Crisp landing pivot stop after falling from wall slam -> sharp 90° ribbon turn (v1 f185 -> f190!)
          this.vel.copy(tangentVel.multiplyScalar(0.42));
          this.vel.y = 0;
          this.wasWallSlammed = false;
          this.ragdollAngVel.multiplyScalar(0.32);
        } else {
          // Keep strong tangential skid velocity along ground OR monolith rooftop to carve a massive rock trench!
          this.vel.copy(tangentVel.multiplyScalar(0.88)).addScaledVector(hitNormal, Math.min(18, impactIntoSurface * 0.18));
          // Ground bounce / skid rolling torque
          const skidImpact = THREE.MathUtils.clamp(impactIntoSurface * 0.11, 1.4, 5.2);
          if (impactIntoSurface > 12) {
            this.ragdollAngVel.x = -Math.sign(this.ragdollAngVel.x || 1) * skidImpact * 0.85;
            this.ragdollAngVel.z *= 0.72;
          }
        }
      } else if (speedBeforeHit > 18 && hitNormal.y > 0.7) {
        this.vel.y = Math.max(0, this.vel.y);
      }
    }

    // Continuous Skid Rock Trench ONLY when knocked back/skidding, supersonic low-altitude FLIGHT, or Dash Burst!
    // Normal Ground Walking / Running stays 100% clean with ZERO dragged rock chunks behind the player!
    const postSurf = this.world.sampleGroundSurfaceHeight(this.pos, 5.2);
    const horizSpeed = Math.hypot(this.vel.x, this.vel.z);
    const shouldSkimDebris =
      (this.launchTimer > 0 && horizSpeed > 15) ||
      (this.movementMode === 'flight' && horizSpeed > 44) ||
      (this.dashBurstTimer > 0.06 && horizSpeed > 52);
    if (postSurf !== null && shouldSkimDebris) {
      this.skimTimer -= dt;
      if (this.skimTimer <= 0) {
        const isKnockSkid = this.launchTimer > 0;
        const intensity = isKnockSkid
          ? THREE.MathUtils.clamp(horizSpeed / 46, 1.0, 2.0)
          : THREE.MathUtils.clamp(horizSpeed / 68, 0.75, 1.5);
        this.destruction.spawnSkimDebris(this.pos, this.vel, intensity, postSurf.y);
        if (isKnockSkid && horizSpeed > 24) {
          this.hooks.onImpactDust(THREE.MathUtils.clamp(horizSpeed / 120, 0.22, 0.44));
        }
        this.skimTimer = isKnockSkid ? 0.022 : this.dashBurstTimer > 0 ? 0.03 : 0.055;
      }
    }

    // 3. Barrier Mana Regeneration (+50% Grounded, +65% ZONE 120%, +140% King's Presence inside Malevolent Shrine!)
    if (sandbox.infiniteMana) {
      this.mana = this.maxMana;
    } else {
      const baseRegen = this.movementMode === 'ground' && this.isGrounded ? 27 : 18;
      const regenRate =
        baseRegen * (this.zoneTimer > 0 ? 1.65 : 1.0) * (this.inShrineDomain ? 2.4 : 1.0);
      this.mana = Math.min(this.maxMana, this.mana + regenRate * dt);
    }
    // King's Supreme Presence: Passive Reverse Cursed Technique +8 HP/s regeneration inside Malevolent Shrine!
    if (this.inShrineDomain && this.hp > 0 && this.hp < this.maxHp) {
      this.hp = Math.min(this.maxHp, this.hp + 8.0 * dt);
    }

    // 4. AUTO-DEFENSE HEX SHIELD & DAMAGE/LAUNCH PROCESSING
    if (!deferIncomingThreats) this.processIncomingThreats(dt, sandbox);

    // 5. Offensive Magic Casting (paused briefly during heavy launch stun)
    const upDir = new THREE.Vector3().crossVectors(right, forward).normalize();
    const eyePos = this.pos.clone().add(new THREE.Vector3(0, 0.85, 0));
    const aimPoint = this.computeAimPoint(camera, bossPos, sandbox.targetLock, input);
    this.limitlessAimPoint.copy(aimPoint);
    const castOrigin = this.fpVisualActive
      ? eyePos
          .clone()
          .addScaledVector(forward, 2.25)
          .addScaledVector(right, 0.92)
          .addScaledVector(upDir, -0.54)
      : this.pos.clone().addScaledVector(right, 1.2).addScaledVector(forward, 1.6);
    const aimDir = aimPoint.clone().sub(castOrigin).normalize();

    const canCast = this.launchTimer <= 0.15 && !inBeamClash;
    const primarySpell = this.grimoire.getActiveSlotSpellId('primary');
    const heavySpell = this.grimoire.getActiveSlotSpellId('heavy');
    const signatureSpell = this.grimoire.getActiveSlotSpellId('signature');
    const primaryBehavior = getSpellBehavior(primarySpell);
    const heavyBehavior = getSpellBehavior(heavySpell);
    const signatureBehavior = getSpellBehavior(signatureSpell);
    const holdsHeavyCharge = heavyBehavior !== 'royal_deluge' && input.isBeamChargeHeld();

    // The same press can dismiss a restraint even while launched or out of mana.
    if (signatureBehavior === 'binding' && this.hp > 0 && input.wasSalvoPressed()) {
      const canActivate = canCast && bossAlive && (sandbox.infiniteMana || this.mana >= ENKIDU.manaCost);
      if (this.hooks.onToggleEnkidu(camera, canActivate)) {
        if (!sandbox.infiniteMana) this.mana -= ENKIDU.manaCost;
        this.energyStripFlash = Math.max(this.energyStripFlash, .76);
      }
    }

    // LIMITLESS · HOLLOW PURPLE (茈) — only fires after BLUE + RED have fused.
    if (signatureBehavior === 'limitless_purple' && canCast && input.wasSalvoPressed()) {
      const result = this.hooks.onLimitlessPurple({
        origin: castOrigin,
        direction: aimDir,
        aimPoint: aimPoint.clone(),
        mana: this.mana,
        infiniteMana: sandbox.infiniteMana,
      });
      if (result.accepted) {
        if (!sandbox.infiniteMana && result.manaCost > 0) {
          this.mana = Math.max(0, this.mana - result.manaCost);
        }
        this.energyStripFlash = 1;
        this.fpRightRecoil = 1.9;
        this.fpPitchKick = Math.min(.1, this.fpPitchKick + .065);
        this.vel.addScaledVector(aimDir, -28);
        this.castSigil.setPalette('violet');
        this.castSigil.setOpacity(1);
        this.castSigil.setCharge(1);
        this.castSigil.mesh.scale.setScalar(1.55);
      }
    }

    // STAR MAGIC · FLAGELLUM (星鞭) — hold to call every star's lash, release to wrap & snap.
    const flagellumBehavior = signatureBehavior === 'star_flagellum' || signatureBehavior === 'star_flagellum_atrum';
    const flagellumAtrum = signatureBehavior === 'star_flagellum_atrum';
    const flagellumTapCost = flagellumAtrum
      ? STAR_MAGIC.flagellum.atrumManaCostPerCoil
      : STAR_MAGIC.flagellum.manaCostPerCoil;
    const flagellumCanAfford = sandbox.infiniteMana || this.mana >= flagellumTapCost;
    const wantsFlagellumCharge =
      flagellumBehavior && canCast && input.isSalvoHeld() &&
      (this.isChargingFlagellum || (flagellumCanAfford && this.hooks.canStarFlagellum(flagellumAtrum)));
    if (wantsFlagellumCharge) {
      if (!this.isChargingFlagellum) {
        this.isChargingFlagellum = true;
        this.starFlagellumCharge = 0;
        this.starFlagellumFullyCued = false;
        this.audio.playStarMagic('hastaCharge', flagellumAtrum);
      }
      this.starFlagellumCharge = Math.min(1, this.starFlagellumCharge + dt / STAR_MAGIC.flagellum.chargeTime);
      if (this.starFlagellumCharge >= 1 && !this.starFlagellumFullyCued) {
        this.starFlagellumFullyCued = true;
        this.hooks.onChroma(0.35);
        this.hooks.onCameraShake(0.18);
      }
      this.hooks.onStarFlagellumCharge(true, this.starFlagellumCharge, flagellumAtrum, aimPoint);
      this.castSigil.setPalette(flagellumAtrum ? 'violet' : 'cyan');
      this.castSigil.setOpacity(0.75 + this.starFlagellumCharge * 0.25);
      this.castSigil.setCharge(this.starFlagellumCharge);
      this.castSigil.mesh.scale.setScalar(0.6 + this.starFlagellumCharge * 1.25);
    } else if (this.isChargingFlagellum) {
      const ratio = this.starFlagellumCharge;
      this.isChargingFlagellum = false;
      this.starFlagellumCharge = 0;
      this.starFlagellumFullyCued = false;
      this.hooks.onStarFlagellumCharge(false, 0, flagellumAtrum, aimPoint);
      if (canCast && flagellumBehavior) {
        const result = this.hooks.onStarFlagellum({
          origin: castOrigin,
          direction: aimDir,
          aimPoint: aimPoint.clone(),
          mana: this.mana,
          infiniteMana: sandbox.infiniteMana,
          atrum: flagellumAtrum,
          ratio,
        });
        if (result.accepted) {
          if (!sandbox.infiniteMana && result.manaCost > 0) {
            this.mana = Math.max(0, this.mana - result.manaCost);
          }
          const chargedFlag = ratio >= 0.6;
          this.energyStripFlash = Math.max(this.energyStripFlash, chargedFlag ? 0.9 : 0.55);
          this.fpRightRecoil = chargedFlag ? 1.8 : 1.2;
          this.fpPitchKick = Math.min(0.09, this.fpPitchKick + (chargedFlag ? 0.05 : 0.028));
          if (!this.isGrounded) this.vel.addScaledVector(aimDir, chargedFlag ? -15 : -6);
          this.castSigil.setPalette(flagellumAtrum ? 'violet' : 'cyan');
          this.castSigil.setOpacity(1);
          this.castSigil.setCharge(1);
          this.castSigil.mesh.scale.setScalar(1.35);
        }
      }
    } else {
      this.hooks.onStarFlagellumCharge(false, 0, flagellumAtrum, aimPoint);
      if (flagellumBehavior && canCast && input.wasSalvoPressed()) {
        // A fresh press while the coils are still winding = snap the noose
        // early (pin sooner, forfeit tension). Otherwise the usual reject.
        if (this.hooks.onStarFlagellumSnap?.()) {
          // consumed by the early snap
        } else if (!flagellumCanAfford) this.hooks.onEpicNotice('MANA TIDAK CUKUP', 'gold');
        else this.hooks.onStarFlagellumReject(flagellumAtrum);
      }
    }

    // 2A: SIGNATURE SLOT (Key E / 3 or mobile)
    const fugaManaCost = this.perfectDodgeTimer > 0 ? 18 : 34;
    if (signatureBehavior === 'fuga_arrow') {
      if (
        canCast &&
        input.wasSalvoPressed() &&
        cd.salvoCooldown <= 0 &&
        !this.isDrawingFuga &&
        (this.mana >= fugaManaCost || sandbox.infiniteMana)
      ) {
        this.isDrawingFuga = true;
        this.fugaDrawTimer = 0;
        if (!sandbox.infiniteMana) {
          this.mana = Math.max(0, this.mana - fugaManaCost);
        }
        this.energyStripFlash = 1.0;
        this.audio.playFugaOpen();
        this.hooks.onEpicNotice('「開」 FUGA · OPEN!', 'gold');
      } else if (this.isDrawingFuga) {
        this.fugaDrawTimer += dt;
        const drawProg = THREE.MathUtils.clamp(this.fugaDrawTimer / this.fugaDrawDuration, 0, 1);
        const bowAnchor = this.fpVisualActive
          ? eyePos
              .clone()
              .addScaledVector(forward, 2.65)
              .addScaledVector(right, 0.22)
              .addScaledVector(upDir, -0.24)
          : this.pos
              .clone()
              .addScaledVector(forward, 3.1)
              .add(new THREE.Vector3(0, 0.65, 0));

        this.hooks.onFugaBowDraw(true, bowAnchor, forward, drawProg, this.fpVisualActive, dt);

        // Release automatically at peak full draw (0.62s) — or quick-release if tapped again after 0.30s!
        const quickRelease = input.wasSalvoPressed() && this.fugaDrawTimer >= 0.3;
        if (this.fugaDrawTimer >= this.fugaDrawDuration || quickRelease) {
          this.isDrawingFuga = false;
          this.fugaDrawTimer = 0;
          cd.salvoCurrentMaxCd = 7.5;
          cd.salvoCooldown = 7.5;
          this.hooks.onFugaBowDraw(false, bowAnchor, forward, 0, this.fpVisualActive, dt);

          const arrowOrigin = this.fpVisualActive
            ? eyePos.clone().addScaledVector(forward, 3.0)
            : this.pos.clone().addScaledVector(forward, 3.8).add(new THREE.Vector3(0, 0.65, 0));
          const arrowDir = aimPoint.clone().sub(arrowOrigin).normalize();
          this.fpRightRecoil = 1.6;
          this.fpPitchKick = Math.min(0.085, this.fpPitchKick + 0.05);
          this.vel.addScaledVector(arrowDir, -18);
          this.hooks.onExecuteFuga({
            origin: arrowOrigin,
            direction: arrowDir,
            aimPoint: aimPoint.clone(),
          });
        }
      } else {
        this.hooks.onFugaBowDraw(false, this.pos, forward, 0, this.fpVisualActive, dt);
      }
    } else if (this.isDrawingFuga) {
      this.isDrawingFuga = false;
      this.fugaDrawTimer = 0;
      this.hooks.onFugaBowDraw(false, this.pos, forward, 0, this.fpVisualActive, dt);
    }

    // 2A-WCS: SUKUNA'S WORLD-CUTTING SLASH (世界を断つ斬撃) — 3-Stage Shinjuku Chant -> Reality Bisect!
    const wcsManaCost = this.perfectDodgeTimer > 0 ? 18 : 38;
    const wcsTiltPattern = [0.0, -0.24, 0.24, -0.08];
    if (signatureBehavior === 'world_slash') {
      if (
        canCast &&
        input.wasSalvoPressed() &&
        cd.salvoCooldown <= 0 &&
        !this.isChantingWcs &&
        (this.mana >= wcsManaCost || sandbox.infiniteMana)
      ) {
        this.isChantingWcs = true;
        this.wcsChantTimer = 0;
        this.wcsChantStage = 1;
        this.wcsTiltRad = wcsTiltPattern[this.wcsSlashIndex % wcsTiltPattern.length];
        this.wcsSlashIndex++;
        if (!sandbox.infiniteMana) {
          this.mana = Math.max(0, this.mana - wcsManaCost);
        }
        this.energyStripFlash = 1.0;
        this.audio.playWcsChant(1);
        this.hooks.onCameraShake(0.22);
        this.hooks.onEpicNotice('「龍鱗」 DRAGON SCALES', 'crimson');
      } else if (this.isChantingWcs) {
        const tilt = this.wcsTiltRad;
        const wcsPlaneNormal = upDir
          .clone()
          .multiplyScalar(Math.cos(tilt))
          .addScaledVector(right, Math.sin(tilt))
          .normalize();
        this.wcsChantTimer += rawDt;
        const prog = THREE.MathUtils.clamp(this.wcsChantTimer / this.wcsChantDuration, 0, 1);

        // Stage 2: RECOIL (0.31s)
        if (this.wcsChantStage === 1 && this.wcsChantTimer >= 0.31) {
          this.wcsChantStage = 2;
          this.audio.playWcsChant(2);
          this.hooks.onCameraShake(0.32);
          this.hooks.onChroma(0.45);
          this.hooks.onEpicNotice('「反発」 RECOIL', 'crimson');
        }
        // Stage 3: TWIN METEORS (0.62s)
        if (this.wcsChantStage === 2 && this.wcsChantTimer >= 0.62) {
          this.wcsChantStage = 3;
          this.audio.playWcsChant(3);
          this.hooks.onCameraShake(0.42);
          this.hooks.onChroma(0.75);
          this.hooks.onEpicNotice('「番の流星」 TWIN METEORS', 'violet');
        }

        const chantAnchor = this.fpVisualActive
          ? eyePos
              .clone()
              .addScaledVector(forward, 3.15)
              .addScaledVector(upDir, -0.14)
          : this.pos
              .clone()
              .addScaledVector(forward, 3.6)
              .add(new THREE.Vector3(0, 0.75, 0));

        this.hooks.onWcsChant(true, chantAnchor, forward, wcsPlaneNormal, prog, this.fpVisualActive, rawDt);

        // Auto-unleash at full 3-chant completion (0.96s) — or quick-release right after Twin Meteors (>=0.68s)!
        const quickRelease = input.wasSalvoPressed() && this.wcsChantTimer >= 0.68;
        if (this.wcsChantTimer >= this.wcsChantDuration || quickRelease) {
          const isOvercharge = this.perfectDodgeTimer > 0 || this.zoneTimer > 0 || this.inShrineDomain;
          this.isChantingWcs = false;
          this.wcsChantTimer = 0;
          this.wcsChantStage = 0;
          cd.salvoCurrentMaxCd = 8.5;
          cd.salvoCooldown = 8.5;
          this.hooks.onWcsChant(false, chantAnchor, forward, wcsPlaneNormal, 0, this.fpVisualActive, dt);

          const slashOrigin = this.fpVisualActive
            ? eyePos.clone().addScaledVector(forward, 2.2)
            : this.pos.clone().addScaledVector(forward, 2.6).add(new THREE.Vector3(0, 0.6, 0));
          const slashDir = aimPoint.clone().sub(slashOrigin).normalize();
          // Re-orthogonalize cutting plane normal against exact aim slashDir
          const exactRight = new THREE.Vector3().crossVectors(slashDir, wcsPlaneNormal);
          if (exactRight.lengthSq() > 1e-4) {
            exactRight.normalize();
          } else {
            exactRight.copy(right);
          }
          const exactNormal = new THREE.Vector3().crossVectors(exactRight, slashDir).normalize();

          this.fpRightRecoil = 1.9;
          this.fpPitchKick = Math.min(0.095, this.fpPitchKick + 0.062);
          this.vel.addScaledVector(slashDir, -24);
          this.hooks.onExecuteWorldCuttingSlash({
            origin: slashOrigin,
            direction: slashDir,
            planeNormal: exactNormal,
            tiltRad: this.wcsTiltRad,
            isOvercharge,
          });
        }
      } else {
        this.hooks.onWcsChant(false, this.pos, forward, upDir, 0, this.fpVisualActive, dt);
      }
    } else if (this.isChantingWcs) {
      this.isChantingWcs = false;
      this.wcsChantTimer = 0;
      this.wcsChantStage = 0;
      this.hooks.onWcsChant(false, this.pos, forward, upDir, 0, this.fpVisualActive, dt);
    }

    const salvoManaCost = this.perfectDodgeTimer > 0 ? 12 : 24;
    if (
      signatureBehavior === 'homing_barrage' &&
      canCast &&
      input.wasSalvoPressed() &&
      cd.salvoCooldown <= 0 &&
      this.salvoShotsLeft <= 0 &&
      (this.mana >= salvoManaCost || sandbox.infiniteMana)
    ) {
      cd.salvoCurrentMaxCd = this.salvoMaxCooldown;
      cd.salvoCooldown = this.salvoMaxCooldown;
      this.salvoShotsLeft = 12;
      this.salvoShotIndex = 0;
      this.salvoFireTimer = 0.08;
      this.salvoVisTimer = 1.25;
      if (!sandbox.infiniteMana) {
        this.mana = Math.max(0, this.mana - salvoManaCost);
      }
      this.energyStripFlash = 1.0;
      this.audio.playSalvoSummon();
      this.hooks.onCameraShake(0.36);
      this.hooks.onChroma(0.42);
    }

    // Update & Fire from the 8 Floating Halo Arcane Circles (positioned flanking player's FOV in First-Person!)
    if (this.salvoShotsLeft > 0 || this.salvoVisTimer > 0) {
      const appearT = THREE.MathUtils.clamp((1.25 - this.salvoVisTimer) / 0.14, 0, 1);
      const fadeOutT = this.salvoShotsLeft > 0 ? 1 : THREE.MathUtils.clamp(this.salvoVisTimer / 0.42, 0, 1);
      const baseOpacity = Math.min(appearT, fadeOutT) * 0.96;

      for (let i = 0; i < this.salvoSigils.length; i++) {
        const cfg = this.salvoSigilOffsets[i];
        const sig = this.salvoSigils[i];
        this.salvoPulse[i] = Math.max(0, this.salvoPulse[i] - dt * 5.2);

        const spreadExpand = 0.72 + appearT * 0.28 + this.salvoPulse[i] * 0.12;
        const bob = Math.sin(this.energyPulseTime * 7.0 + i * 0.9) * 0.18;
        const worldPos = this.fpVisualActive
          ? eyePos
              .clone()
              .addScaledVector(right, cfg.x * 0.96 * spreadExpand)
              .addScaledVector(upDir, (cfg.y - 3.0) * 0.72 * spreadExpand + bob)
              .addScaledVector(forward, 3.6 + (i % 4) * 0.35)
          : this.pos
              .clone()
              .addScaledVector(right, cfg.x * spreadExpand)
              .addScaledVector(upDir, (cfg.y - 1.2) * spreadExpand + bob)
              .addScaledVector(forward, cfg.z);

        sig.mesh.visible = baseOpacity > 0.02;
        sig.mesh.position.copy(worldPos);
        sig.mesh.lookAt(bossPos);
        sig.setOpacity(baseOpacity);
        sig.setCharge(0.55 + this.salvoPulse[i] * 0.45);
        sig.mesh.scale.setScalar((0.55 + appearT * 0.45) * (1.0 + this.salvoPulse[i] * 0.36));
        sig.update(dt);
      }

      if (this.salvoShotsLeft > 0) {
        this.salvoFireTimer -= dt;
        if (this.salvoFireTimer <= 0) {
          const idx = this.salvoShotIndex % this.salvoSigils.length;
          const cfg = this.salvoSigilOffsets[idx];
          const origin = this.salvoSigils[idx].mesh.position.clone();

          // Fan outward dramatically into an anime wing arc, then curve sharply into Boss!
          const launchDir = forward
            .clone()
            .multiplyScalar(0.56)
            .addScaledVector(right, cfg.fanX * 0.72)
            .addScaledVector(upDir, cfg.fanY * 0.56)
            .normalize();
          const curveAxis = new THREE.Vector3()
            .crossVectors(launchDir, forward)
            .normalize();
          if (curveAxis.lengthSq() < 0.01) curveAxis.copy(upDir);

          this.projectiles.spawnBolt({
            team: 'player',
            style: 'arcane_lance',
            origin,
            direction: launchDir,
            speed: 136,
            damage: 20,
            knockbackForce: 54,
            radius: 0.78,
            homingStrength: 5.5,
            curveAxis,
            curveStrength: 1.5,
            explosiveScale: 2.15,
            withTrail: true,
            trailAge: 0.58,
            trailWidth: 0.62,
            colorCore: 0xf4ffff,
            colorGlow: 0x3ce2ff,
          });

          this.salvoPulse[idx] = 1.0;
          this.audio.playMagicBolt(false);
          this.salvoShotsLeft--;
          this.salvoShotIndex++;
          this.salvoFireTimer = 0.052;
          if (this.salvoShotsLeft === 0) {
            this.salvoVisTimer = Math.max(this.salvoVisTimer, 0.42);
          }
        }
      }
    } else {
      for (let i = 0; i < this.salvoSigils.length; i++) {
        if (this.salvoSigils[i].mesh.visible) {
          this.salvoSigils[i].mesh.visible = false;
        }
      }
    }

    // LIMITLESS · BLUE (蒼) — anchor, then tap again to steer the sink 360°.
    if (primaryBehavior === 'limitless_blue' && canCast && input.wasFirePressed() && !holdsHeavyCharge) {
      const result = this.hooks.onLimitlessBlue({
        origin: castOrigin,
        direction: aimDir,
        aimPoint: aimPoint.clone(),
        mana: this.mana,
        infiniteMana: sandbox.infiniteMana,
      });
      if (result.accepted) {
        if (!sandbox.infiniteMana && result.manaCost > 0) {
          this.mana = Math.max(0, this.mana - result.manaCost);
        }
        this.castSigil.setPalette('cyan');
        this.castSigil.setOpacity(.9);
        this.castSigil.setCharge(.48);
        this.castSigil.mesh.scale.setScalar(.62);
        this.fpRightRecoil = 1.05;
        this.fpPitchKick = Math.min(.04, this.fpPitchKick + .018);
      }
    }

    const royalGateEquipped = primaryBehavior === 'royal_armory';

    // STAR MAGIC · PRIMARY — living stars fire individual beams in rotation.
    if (
      primaryBehavior === 'star_primary' &&
      canCast &&
      input.isFireHeld() &&
      !holdsHeavyCharge &&
      !this.isChargingBeam &&
      !this.isChargingDismantle &&
      !this.isChargingStarHasta &&
      this.boltFireTimer <= 0
    ) {
      const result = this.hooks.onStarPrimary({
        origin: castOrigin,
        direction: aimDir,
        aimPoint: aimPoint.clone(),
        mana: this.mana,
        infiniteMana: sandbox.infiniteMana,
        atrum: false,
      });
      if (result.accepted) {
        if (!sandbox.infiniteMana && result.manaCost > 0) {
          this.mana = Math.max(0, this.mana - result.manaCost);
        }
        this.boltFireTimer = STAR_MAGIC.primary.fireInterval;
        this.fpRightRecoil = Math.min(1.1, this.fpRightRecoil + 0.55);
        this.fpPitchKick = Math.min(0.04, this.fpPitchKick + 0.012);
        this.castSigil.setPalette('cyan');
        this.castSigil.setOpacity(0.8);
        this.castSigil.setCharge(0.4);
        this.castSigil.mesh.scale.setScalar(0.58);
      } else {
        // Gated by star regeneration: retry soon instead of every frame.
        this.boltFireTimer = 0.16;
      }
    }

    // Rapid Zoltraak Bolts OR Hybrid Adaptive CLEAVE (LMB / Mobile FIRE) — data-driven via Grimoire Primary slot!
    if (
      primaryBehavior === 'cleave' &&
      canCast &&
      input.isFireHeld() &&
      !this.isChargingBeam &&
      !this.isChargingDismantle &&
      this.boltFireTimer <= 0
    ) {
      const cleaveOver =
        this.perfectDodgeTimer > 0 ||
        this.blinkCleaveBoostTimer > 0 ||
        this.zoneTimer > 0 ||
        this.inShrineDomain;
      const wasTrueCleave = this.hooks.onExecuteCleave({
        origin: castOrigin,
        direction: aimDir,
        aimPoint,
        slashIndex: this.cleaveSlashIndex++,
        isOvercharge: cleaveOver,
      });
      this.boltFireTimer = wasTrueCleave ? 0.24 : 0.145;
      this.fpRightRecoil = Math.min(1.35, this.fpRightRecoil + (wasTrueCleave ? 0.92 : 0.52));
      this.fpPitchKick = Math.min(0.055, this.fpPitchKick + (wasTrueCleave ? 0.022 : 0.01));
      this.castSigil.setPalette('crimson');
      this.castSigil.setOpacity(wasTrueCleave ? 0.92 : 0.62);
      this.castSigil.mesh.scale.setScalar(wasTrueCleave ? 1.15 : 0.72);
    } else if (
      royalGateEquipped &&
      canCast &&
      (input.wasFirePressed() || input.isFireHeld()) &&
      !this.isChargingBeam &&
      !this.isChargingDismantle &&
      !holdsHeavyCharge &&
      this.gateFireTimer <= 0
    ) {
      // Fire immediately when ready; held FIRE repeats on cooldown, while taps during cooldown are dropped.
      this.gateFireTimer = ROYAL_GATE_FIRE_INTERVAL;
      this.refreshGateTargeting(camera);
      this.fireRoyalVolley(camera, forward, this.snapshotRoyalRay(camera, bossPos, bossAlive));
    } else if (
      primaryBehavior === 'rapid_lance' &&
      canCast &&
      input.isFireHeld() &&
      !this.isChargingBeam &&
      !this.isChargingDismantle &&
      this.boltFireTimer <= 0
    ) {
      this.projectiles.spawnBolt({
        team: 'player',
        style: 'arcane_lance',
        origin: castOrigin,
        direction: aimDir,
        speed: 162,
        damage: 11,
        knockbackForce: 32,
        radius: 0.72,
        homingStrength: sandbox.targetLock ? 3.5 : 2.4,
        explosiveScale: 1.75,
        withTrail: true,
        colorCore: 0xf4feff,
        colorGlow: 0x35d0ff,
      });
      this.audio.playMagicBolt(false);
      this.boltFireTimer = 0.135;
      this.fpRightRecoil = 1.0;
      this.fpPitchKick = Math.min(0.032, this.fpPitchKick + 0.011);
      this.castSigil.setPalette('cyan');
      this.castSigil.setOpacity(0.84);
      this.castSigil.setCharge(0.35);
      this.castSigil.mesh.scale.setScalar(0.56);
    }

    // Charged Giant Piercing Beam (F / Q / Mobile BEAM) — data-driven via Grimoire Heavy slot!
    const wantsCharge = heavyBehavior === 'beam_charge' && canCast && input.isBeamChargeHeld();
    const isInstantOvercharge = this.perfectDodgeTimer > 0;
    const manaCost = isInstantOvercharge ? 12 : 30;
    if (wantsCharge && (this.mana >= (isInstantOvercharge ? 10 : 24) || sandbox.infiniteMana || this.isChargingBeam)) {
      if (!this.isChargingBeam) {
        this.isChargingBeam = true;
        this.beamCharge = 0;
        this.beamChargeSoundPlayed = false;
      }
      if (!this.beamChargeSoundPlayed) {
        this.audio.playBeamCharge();
        this.beamChargeSoundPlayed = true;
      }
      const chargeTime = isInstantOvercharge ? 0.12 : this.beamChargeTime;
      this.beamCharge = Math.min(1, this.beamCharge + dt / chargeTime);
      this.castSigil.setPalette('cyan');
      this.castSigil.setOpacity(0.96);
      this.castSigil.setCharge(this.beamCharge);
      this.castSigil.mesh.scale.setScalar(0.65 + this.beamCharge * (isInstantOvercharge ? 1.55 : 1.2));

      if (this.beamCharge >= 1) {
        const beamOrigin = this.fpVisualActive
          ? eyePos.clone().addScaledVector(forward, 2.75).addScaledVector(upDir, -0.34)
          : this.pos.clone().addScaledVector(forward, 2.8);
        const beamDir = aimPoint.clone().sub(beamOrigin).normalize();
        this.projectiles.spawnBeam({
          team: 'player',
          origin: beamOrigin,
          direction: beamDir,
          maxLength: 520,
          radius: isInstantOvercharge ? 2.85 : 2.3,
          duration: isInstantOvercharge ? 0.82 : 0.65,
          damagePerSecond: isInstantOvercharge ? 195 : 155,
          knockbackForce: isInstantOvercharge ? 185 : 155,
          massive: true,
          colorCore: 0xffffff,
          colorOuter: isInstantOvercharge ? 0x6ef8ff : 0x35d6ff,
        });
        if (!sandbox.infiniteMana) {
          this.mana = Math.max(0, this.mana - manaCost);
        }
        if (isInstantOvercharge) {
          this.perfectDodgeTimer = 0;
        }
        this.fpRightRecoil = 1.4;
        this.fpPitchKick = Math.min(0.085, this.fpPitchKick + 0.055);
        this.vel.addScaledVector(beamDir, -22);
        this.hooks.onCameraShake(isInstantOvercharge ? 1.28 : 1.05);
        this.hooks.onChroma(isInstantOvercharge ? 1.25 : 1.0);
        this.hooks.onFlash(isInstantOvercharge ? 0.3 : 0.24);
        this.isChargingBeam = false;
        this.beamCharge = 0;
      }
    } else if (this.isChargingBeam) {
      this.isChargingBeam = false;
      this.beamCharge = 0;
    }

    // HEAVY SPELL II: DISMANTLE — Hold to aim Spatial Severance Line + Cyan Surge, Release (or Full Overcharge) to Slice World!
    const wantsDismantle = heavyBehavior === 'dismantle' && canCast && input.isBeamChargeHeld();
    const dismantleManaCost = isInstantOvercharge ? 12 : 28;
    const canAffordDismantle =
      this.mana >= (isInstantOvercharge ? 10 : 22) || sandbox.infiniteMana || this.isChargingDismantle;

    // Dynamically tilt the cut plane naturally (~±10°) based on strafe velocity so cuts look dynamic & anime!
    const lateralSpeed = this.vel.dot(right);
    const targetTilt = THREE.MathUtils.clamp(-lateralSpeed * 0.0022 + 0.045, -0.22, 0.22);
    if (!this.isChargingDismantle) {
      this.dismantleTiltRad = targetTilt;
    } else {
      this.dismantleTiltRad = THREE.MathUtils.lerp(this.dismantleTiltRad, targetTilt, 1 - Math.exp(-5.0 * dt));
    }

    // Build exact 3D cut plane normal (nearly vertical + subtle dramatic diagonal roll around forward axis)
    const slicePlaneNormal = upDir
      .clone()
      .multiplyScalar(Math.cos(this.dismantleTiltRad))
      .addScaledVector(right, Math.sin(this.dismantleTiltRad))
      .normalize();

    const triggerDismantleRelease = () => {
      const origin = this.fpVisualActive
        ? eyePos.clone().addScaledVector(forward, 1.5)
        : this.pos.clone().add(new THREE.Vector3(0, 0.8, 0));
      const sliceDir = aimPoint.clone().sub(origin).normalize();
      if (!sandbox.infiniteMana) {
        this.mana = Math.max(0, this.mana - dismantleManaCost);
      }
      if (isInstantOvercharge) {
        this.perfectDodgeTimer = 0;
      }
      this.fpRightRecoil = 1.55;
      this.fpPitchKick = Math.min(0.09, this.fpPitchKick + 0.055);
      this.vel.addScaledVector(sliceDir, -14);
      this.hooks.onDismantlePreview(false, origin, sliceDir, slicePlaneNormal, 0, false);
      this.hooks.onExecuteDismantle({
        origin,
        direction: sliceDir,
        planeNormal: slicePlaneNormal.clone(),
        tiltRad: this.dismantleTiltRad,
        isOvercharge: isInstantOvercharge,
      });
      this.isChargingDismantle = false;
      this.dismantleCharge = 0;
      this.dismantleChargeSoundPlayed = false;
    };

    if (wantsDismantle && canAffordDismantle) {
      if (!this.isChargingDismantle) {
        this.isChargingDismantle = true;
        this.dismantleCharge = 0;
        this.dismantleChargeSoundPlayed = false;
      }
      if (!this.dismantleChargeSoundPlayed) {
        this.audio.playDismantleCharge();
        this.dismantleChargeSoundPlayed = true;
      }
      const dChargeTime = isInstantOvercharge ? 0.11 : this.dismantleChargeTime;
      this.dismantleCharge = Math.min(1, this.dismantleCharge + dt / dChargeTime);

      const previewAnchor = this.fpVisualActive
        ? eyePos.clone().addScaledVector(forward, 6.2).addScaledVector(upDir, -0.15)
        : this.pos.clone().addScaledVector(forward, 7.5).add(new THREE.Vector3(0, 0.8, 0));
      this.hooks.onDismantlePreview(
        true,
        previewAnchor,
        forward,
        slicePlaneNormal,
        this.dismantleCharge,
        isInstantOvercharge
      );

      this.castSigil.setPalette('crimson');
      this.castSigil.setOpacity(0.88);
      this.castSigil.setCharge(this.dismantleCharge);
      this.castSigil.mesh.scale.setScalar(0.55 + this.dismantleCharge * 0.9);

      // Auto-release smoothly if Overcharged or held slightly past full charge for snappy mobile feel!
      if (isInstantOvercharge && this.dismantleCharge >= 1) {
        triggerDismantleRelease();
      }
    } else if (this.isChargingDismantle) {
      if (this.dismantleCharge >= 0.42 && canCast) {
        triggerDismantleRelease();
      } else {
        this.isChargingDismantle = false;
        this.dismantleCharge = 0;
        this.dismantleChargeSoundPlayed = false;
        this.hooks.onDismantlePreview(false, this.pos, forward, slicePlaneNormal, 0, false);
      }
    } else {
      this.hooks.onDismantlePreview(false, this.pos, forward, slicePlaneNormal, 0, false);
    }

    // LIMITLESS · RED (赫) — hold to compress, release to launch. The tap is a
    // quick shove; the full charge is a slower wind-up so it stays dodgeable.
    const wantsRedCharge =
      heavyBehavior === 'limitless_red' && canCast && input.isBeamChargeHeld() &&
      (this.isChargingRed || this.hooks.canLimitlessRed());
    if (wantsRedCharge) {
      if (!this.isChargingRed) {
        this.isChargingRed = true;
        this.redCharge = 0;
        this.redChargeFullyCued = false;
        this.audio.playLimitlessRedCharge();
      }
      this.redCharge = Math.min(1, this.redCharge + dt / .92);
      if (this.redCharge >= 1 && !this.redChargeFullyCued) {
        this.redChargeFullyCued = true;
        this.audio.playLimitlessRedCharged();
      }
      const anchor = this.fpVisualActive
        ? eyePos.clone().addScaledVector(forward, 1.95).addScaledVector(right, .48).addScaledVector(upDir, -.32)
        : this.pos.clone().addScaledVector(forward, 2.2).addScaledVector(right, .9).add(new THREE.Vector3(0, .3, 0));
      this.hooks.onLimitlessRedCharge(true, anchor, aimDir, this.redCharge, this.fpVisualActive, dt);
      this.castSigil.setPalette('crimson');
      this.castSigil.setOpacity(.72 + this.redCharge * .28);
      this.castSigil.setCharge(this.redCharge);
      this.castSigil.mesh.scale.setScalar(.58 + this.redCharge * 1.15);
    } else if (this.isChargingRed) {
      const ratio = this.redCharge;
      this.isChargingRed = false;
      this.redCharge = 0;
      this.redChargeFullyCued = false;
      this.hooks.onLimitlessRedCharge(false, this.pos, aimDir, 0, this.fpVisualActive, dt);
      if (canCast && heavyBehavior === 'limitless_red') {
        const result = this.hooks.onLimitlessRedFire({
          origin: castOrigin,
          direction: aimDir,
          aimPoint: aimPoint.clone(),
          mana: this.mana,
          infiniteMana: sandbox.infiniteMana,
          ratio,
        });
        if (result.accepted) {
          if (!sandbox.infiniteMana && result.manaCost > 0) {
            this.mana = Math.max(0, this.mana - result.manaCost);
          }
          const charged = ratio >= .55;
          this.fpRightRecoil = charged ? 1.7 : .7;
          this.fpPitchKick = Math.min(.09, this.fpPitchKick + (charged ? .055 : .022));
          if (!this.isGrounded) this.vel.addScaledVector(aimDir, charged ? -16 : -5);
          else this.vel.addScaledVector(aimDir, charged ? -7 : -2.2);
          this.energyStripFlash = Math.max(this.energyStripFlash, charged ? .82 : .36);
        }
      }
    } else {
      this.hooks.onLimitlessRedCharge(false, this.pos, aimDir, 0, this.fpVisualActive, dt);
    }

    // STAR MAGIC · HASTA (星槍) — hold to converge starlight, release to fire.
    const hastaBehavior = heavyBehavior === 'star_hasta' || heavyBehavior === 'star_hasta_atrum';
    const hastaAtrum = heavyBehavior === 'star_hasta_atrum';
    const hastaTapCost = STAR_MAGIC.hasta.manaCost + (hastaAtrum ? 6 : 0);
    const hastaCanAfford = sandbox.infiniteMana || this.mana >= hastaTapCost;
    const wantsHastaCharge =
      hastaBehavior && canCast && input.isBeamChargeHeld() &&
      (this.isChargingStarHasta || (hastaCanAfford && this.hooks.canStarHasta(hastaAtrum)));
    if (wantsHastaCharge) {
      if (!this.isChargingStarHasta) {
        this.isChargingStarHasta = true;
        this.starHastaCharge = 0;
        this.starHastaFullyCued = false;
        this.audio.playStarMagic('hastaCharge', hastaAtrum);
      }
      this.starHastaCharge = Math.min(1, this.starHastaCharge + dt / STAR_MAGIC.hasta.chargeTime);
      if (this.starHastaCharge >= 1 && !this.starHastaFullyCued) {
        this.starHastaFullyCued = true;
        this.hooks.onChroma(0.35);
        this.hooks.onCameraShake(0.18);
      }
      this.hooks.onStarHastaCharge(true, this.starHastaCharge, hastaAtrum, aimPoint, dt);
      this.castSigil.setPalette(hastaAtrum ? 'violet' : 'cyan');
      this.castSigil.setOpacity(0.75 + this.starHastaCharge * 0.25);
      this.castSigil.setCharge(this.starHastaCharge);
      this.castSigil.mesh.scale.setScalar(0.6 + this.starHastaCharge * 1.25);
    } else if (this.isChargingStarHasta) {
      const ratio = this.starHastaCharge;
      this.isChargingStarHasta = false;
      this.starHastaCharge = 0;
      this.starHastaFullyCued = false;
      this.hooks.onStarHastaCharge(false, 0, hastaAtrum, aimPoint, dt);
      if (canCast && hastaBehavior) {
        const result = this.hooks.onStarHastaFire({
          origin: castOrigin,
          direction: aimDir,
          aimPoint: aimPoint.clone(),
          mana: this.mana,
          infiniteMana: sandbox.infiniteMana,
          atrum: hastaAtrum,
          ratio,
        });
        if (result.accepted) {
          if (!sandbox.infiniteMana && result.manaCost > 0) {
            this.mana = Math.max(0, this.mana - result.manaCost);
          }
          const chargedHasta = ratio >= 0.55;
          this.fpRightRecoil = chargedHasta ? 1.8 : 1.1;
          this.fpPitchKick = Math.min(0.095, this.fpPitchKick + (chargedHasta ? 0.055 : 0.03));
          if (!this.isGrounded) this.vel.addScaledVector(aimDir, chargedHasta ? -18 : -8);
          this.energyStripFlash = Math.max(this.energyStripFlash, chargedHasta ? 0.9 : 0.55);
        }
      }
    } else {
      this.hooks.onStarHastaCharge(false, 0, hastaAtrum, aimPoint, dt);
      if (hastaBehavior && canCast && input.wasHeavyPressed()) {
        if (!hastaCanAfford) this.hooks.onEpicNotice('MANA TIDAK CUKUP', 'gold');
        else this.hooks.onStarHastaReject(hastaAtrum);
      }
    }

    // HEAVY: One fresh press commits the score in world space. The shower keeps
    // firing while the caster moves, lets go, swaps decks, or uses Primary.
    const startedDeluge = this.royalDeluge.update(
      dt, cdMult, input.wasHeavyPressed(), heavyBehavior === 'royal_deluge' && canCast && bossAlive && this.hp > 0,
      sandbox.infiniteMana || this.mana >= ROYAL_DELUGE.manaCost, camera, this.pos,
      () => {
        const target = this.projectiles.bossTarget?.();
        if (target && targetInSight(camera, target.pos, target.radius, this.world)) {
          return { mode: 'homing', focus: target.pos.clone() };
        }
        return { mode: 'free', focus: this.snapshotRoyalRay(camera, bossPos, bossAlive) };
      },
    );
    if (startedDeluge) {
      if (!sandbox.infiniteMana) this.mana -= ROYAL_DELUGE.manaCost;
      this.energyStripFlash = Math.max(this.energyStripFlash, .84);
      this.fpRightRecoil = Math.max(this.fpRightRecoil, .32);
      this.hooks.onCameraShake(.18, 'spam');
      this.hooks.onFovPunch(1.25);
      this.hooks.onFlash(.055);
    }
    const delugeGesture = this.isChargingBeam || this.isChargingDismantle ? 0 : this.royalDeluge.opening;

    // 6. Update Visuals (Silky Continuous Sine Run-Bob / Elastic Jump Stretch & Land Squash / Flight Banking!)
    const horizSpdNow = Math.hypot(this.vel.x, this.vel.z);
    const runRatio = THREE.MathUtils.clamp((horizSpdNow - 2) / 24, 0, 1);
    const targetBobY =
      this.movementMode === 'ground' && this.isGrounded && this.slideTimer <= 0
        ? (0.5 - 0.5 * Math.cos(this.walkCycle * 2)) * (this.isSprinting ? 0.22 : 0.13) * runRatio
        : 0;
    const targetSlideDropY = this.slideTimer > 0 ? -0.56 : 0;

    const animSmooth = 1 - Math.exp(-15 * dt);
    this.smoothBobY = THREE.MathUtils.lerp(this.smoothBobY, targetBobY, animSmooth);
    this.smoothSlideDropY = THREE.MathUtils.lerp(this.smoothSlideDropY, targetSlideDropY, animSmooth);

    // Smooth First-Person Camera Vertical Offset (Silky Head-Bob + Slide Dip + Landing Thud!)
    const targetFpOffY =
      (this.slideTimer > 0 ? -0.7 : 0) - this.landingDip * 0.36 + this.smoothBobY * 0.55;
    this.fpCameraOffsetY = THREE.MathUtils.lerp(
      this.fpCameraOffsetY,
      targetFpOffY,
      1 - Math.exp(-14 * dt)
    );

    this.group.position.copy(this.pos);
    this.group.position.y += this.smoothBobY + this.smoothSlideDropY;

    // Silky lerped squash-and-stretch (never snaps harshly!)
    const squashAmt = this.squashTimer * 0.42;
    const stretchAmt = this.jumpStretchTimer * 0.45;
    if (this.slideTimer > 0) {
      this.targetScale.set(1.08, 0.72, 1.14);
    } else if (stretchAmt > 0.01) {
      this.targetScale.set(1 - stretchAmt * 0.18, 1 + stretchAmt * 0.28, 1 - stretchAmt * 0.18);
    } else if (squashAmt > 0.01) {
      this.targetScale.set(1 + squashAmt * 0.32, 1 - squashAmt * 0.26, 1 + squashAmt * 0.32);
    } else {
      this.targetScale.set(1, 1, 1);
    }
    this.visualScale.lerp(this.targetScale, 1 - Math.exp(-18 * dt));
    this.group.scale.copy(this.visualScale);

    if (this.launchTimer > 0) {
      this.group.rotation.x += this.tumbleSpin.x * dt;
      this.group.rotation.y += this.tumbleSpin.y * dt;
      this.group.rotation.z += this.tumbleSpin.z * dt;

      const onSurfaceNow = postSurf !== null && this.pos.y - postSurf.y <= this.radius + 1.1;
      const angDamp = Math.exp(-(onSurfaceNow ? 2.6 : 0.52) * dt);
      this.ragdollAngVel.multiplyScalar(angDamp);
      const angSpeed = this.ragdollAngVel.length();
      if (angSpeed > 0.01) {
        this.ragdollAxisTmp.copy(this.ragdollAngVel).divideScalar(angSpeed);
        this.ragdollDeltaQuat.setFromAxisAngle(this.ragdollAxisTmp, angSpeed * dt);
        this.ragdollQuat.multiply(this.ragdollDeltaQuat).normalize();
      }
      this.ragdollBlend = Math.min(1, this.ragdollBlend + dt * 12.0);
    } else {
      const localVelRight = this.vel.dot(right);
      const localVelFwd = this.vel.dot(forward);
      let targetRoll = THREE.MathUtils.clamp(-localVelRight * 0.012, -0.48, 0.48);
      let targetPitch = THREE.MathUtils.clamp(-localVelFwd * 0.008, -0.34, 0.34);

      if (this.movementMode === 'ground') {
        if (this.slideTimer > 0) {
          targetPitch = 0.66;
          targetRoll = THREE.MathUtils.clamp(-localVelRight * 0.016, -0.32, 0.32);
        } else if (this.isGrounded) {
          targetPitch = THREE.MathUtils.clamp(-localVelFwd * (this.isSprinting ? 0.008 : 0.005), -0.3, 0.14);
          targetRoll += Math.sin(this.walkCycle) * (this.isSprinting ? 0.06 : 0.032) * runRatio;
        } else {
          // Graceful mid-air jump pitch arc
          targetPitch = THREE.MathUtils.clamp(-localVelFwd * 0.0055 + this.vel.y * 0.004, -0.26, 0.22);
        }
      }

      this.group.rotation.order = 'YXZ';
      this.group.rotation.y = this.yaw;
      const bankSmooth = 1 - Math.exp(-11.5 * dt);
      this.group.rotation.z = THREE.MathUtils.lerp(this.group.rotation.z, targetRoll, bankSmooth);
      this.group.rotation.x = THREE.MathUtils.lerp(this.group.rotation.x, targetPitch, bankSmooth);

      if (this.ragdollBlend > 0.001) {
        this.ragdollBlend *= Math.exp(-10.5 * dt);
        if (this.ragdollBlend < 0.005) this.ragdollBlend = 0;
      }
    }

    this.bodyMat.emissive.setHex(this.hurtInvuln > 0 ? 0xffffff : 0x3b0800);

    // Update Diegetic Vertical White Energy/Mana Strip on back of player monolith (reference2.mp4 f154-f182!)
    this.energyPulseTime += dt;
    this.energyStripFlash = Math.max(0, this.energyStripFlash - dt * 5.2);
    const manaRatio = sandbox.infiniteMana ? 1 : THREE.MathUtils.clamp(this.mana / this.maxMana, 0, 1);
    const targetBarY = Math.max(0.03, manaRatio);
    const barSmooth = 1 - Math.exp(-16 * dt);
    this.energyBarMesh.scale.y = THREE.MathUtils.lerp(this.energyBarMesh.scale.y, targetBarY, barSmooth);
    this.energyBarMesh.scale.x = 1 + this.energyStripFlash * 0.28 + (this.isChargingBeam ? this.beamCharge * 0.22 : 0);

    if (this.perfectDodgeTimer > 0) {
      const pulse = 0.5 + 0.5 * Math.sin(this.energyPulseTime * 22);
      this.energyBarMat.color.setRGB(0.62 + 0.38 * pulse, 0.96, 0.72 + 0.28 * (1 - pulse));
    } else if (this.isChargingBeam) {
      const pulse = 0.5 + 0.5 * Math.sin(this.energyPulseTime * 28);
      this.energyBarMat.color.setRGB(0.68 + 0.32 * pulse, 0.96, 1.0);
    } else if (this.energyStripFlash > 0.05) {
      this.energyBarMat.color.setRGB(0.76 + 0.24 * (1 - this.energyStripFlash), 0.96, 1.0);
    } else if (!sandbox.infiniteMana && manaRatio < 0.25) {
      const warn = 0.5 + 0.5 * Math.sin(this.energyPulseTime * 18);
      this.energyBarMat.color.setRGB(1.0, 0.52 + 0.48 * warn, 0.38 + 0.62 * warn);
    } else {
      this.energyBarMat.color.setHex(0xffffff);
    }

    this.ribbon.addPoint(this.pos);
    this.ribbon.update(dt, camera.position);

    this.castSigil.update(dt);
    this.gateOfBabylonVfx.update(dt);
    // Royal treasury bookkeeping: stacks decay unless refreshed, gate readiness
    // drives the crosshair ring.
    if (this.treasuryStacks > 0) {
      this.treasuryTimer = Math.max(0, this.treasuryTimer - dt);
      if (this.treasuryTimer <= 0) {
        this.treasuryStacks = 0;
      }
    }
    this.gateReadyRatio = canCast && !this.isChargingBeam && !this.isChargingDismantle && !holdsHeavyCharge
      ? 1 - this.gateFireTimer / ROYAL_GATE_FIRE_INTERVAL
      : 0;
    // 3D Grimoire Quick-Swap Resonance Ring animation (works in both 3RD & 1ST Person!)
    if (this.grimoireSwapTimer > 0) {
      this.grimoireSwapTimer = Math.max(0, this.grimoireSwapTimer - dt);
      const t = 1 - this.grimoireSwapTimer / this.grimoireSwapDur;
      const alpha = Math.sin(t * Math.PI) * 0.94;
      this.grimoireSwapSigil.mesh.visible = alpha > 0.02;
      this.grimoireSwapSigil.setOpacity(alpha);
      this.grimoireSwapSigil.setCharge(0.55 + (1 - t) * 0.45);
      if (this.fpVisualActive) {
        this.grimoireSwapSigil.mesh.position
          .copy(eyePos)
          .addScaledVector(forward, 2.35 + t * 1.45)
          .addScaledVector(upDir, -0.18);
        this.grimoireSwapSigil.mesh.lookAt(aimPoint);
        this.grimoireSwapSigil.mesh.scale.setScalar(0.32 + t * 0.72);
      } else {
        this.grimoireSwapSigil.mesh.position.copy(this.pos);
        this.grimoireSwapSigil.mesh.rotation.set(Math.PI / 2, 0, t * 4.5);
        this.grimoireSwapSigil.mesh.scale.setScalar(0.55 + t * 1.35);
      }
      this.grimoireSwapSigil.update(dt * (this.grimoireSwapDeck === 'B' ? -3.4 : 3.4));
    } else if (this.grimoireSwapSigil.mesh.visible) {
      this.grimoireSwapSigil.mesh.visible = false;
    }

    const deckSigilPalette =
      primaryBehavior === 'star_primary' || this.grimoire.getActiveDeckId() === 'D'
        ? 'cyan'
        : primaryBehavior === 'royal_armory' || delugeGesture > 0
          ? 'gold'
          : primaryBehavior === 'cleave'
            ? 'crimson'
            : this.grimoire.getActiveDeckId() === 'B'
              ? 'violet'
              : 'cyan';
    if (this.fpVisualActive) {
      // First-Person Mode: replace bulky 3rd-person cast sigil with sleek Dual Arcane Hand-Sigil Viewmodel!
      this.castSigil.setOpacity(0);
      this.castSigil.mesh.visible = false;

      const chargeT = this.getHeavyChargeRatio();
      const isAnyHeavyCharge = this.isChargingBeam || this.isChargingDismantle || this.isChargingRed || this.isChargingStarHasta;
      const handClearance = isAnyHeavyCharge ? 0 : this.royalDeluge.viewmodelClearance;
      const handSpan = Math.min(1, camera.aspect / .90);
      const idleBobY = Math.sin(this.energyPulseTime * 3.2) * 0.032;
      const idleBobX = Math.cos(this.energyPulseTime * 2.1) * 0.022;
      const speedNorm = THREE.MathUtils.clamp(this.vel.length() / 120, 0, 1);

      // Right Arcane Casting Sigil: glides inward when charging Beam or sweeps wide when drawing Dismantle!
      const handX = this.isChargingDismantle ? THREE.MathUtils.lerp(.96, 1.38, chargeT) : THREE.MathUtils.lerp(.96, .04, chargeT);
      const rRight = THREE.MathUtils.lerp(handX, 1.16 * handSpan, handClearance) + this.fpSwayX + idleBobX;
      const rUp = THREE.MathUtils.lerp(THREE.MathUtils.lerp(-.56, -.24, chargeT), -.98, handClearance) + this.fpSwayY + idleBobY;
      const rFwd = THREE.MathUtils.lerp(2.28, 2.55, chargeT) - this.fpRightRecoil * 0.28 - speedNorm * 0.14;
      const rPos = eyePos
        .clone()
        .addScaledVector(forward, rFwd)
        .addScaledVector(right, rRight)
        .addScaledVector(upDir, rUp);

      const fpActivePalette = this.isChargingDismantle || this.isChargingRed
        ? 'crimson'
        : this.perfectDodgeTimer > 0
          ? 'gold'
          : deckSigilPalette;

      this.fpRightFocusSigil.mesh.visible = this.launchTimer <= 0.1;
      this.fpRightFocusSigil.mesh.position.copy(rPos);
      this.fpRightFocusSigil.mesh.lookAt(aimPoint);
      this.fpRightFocusSigil.setPalette(fpActivePalette);
      this.fpRightFocusSigil.setOpacity(
        isAnyHeavyCharge ? 0.95 : 0.42 + this.fpRightRecoil * 0.54 + (this.perfectDodgeTimer > 0 ? 0.22 : 0)
      );
      this.fpRightFocusSigil.setCharge(
        isAnyHeavyCharge ? chargeT : 0.22 + this.fpRightRecoil * 0.65 + (this.perfectDodgeTimer > 0 ? 0.35 : 0)
      );
      this.fpRightFocusSigil.mesh.scale.setScalar(
        isAnyHeavyCharge ? 0.92 + chargeT * (this.perfectDodgeTimer > 0 ? 1.25 : 0.95)
          : THREE.MathUtils.lerp(.76 + this.fpRightRecoil * .28, .30 + this.fpRightRecoil * .14, handClearance)
      );
      this.fpRightFocusSigil.update(dt * (1.2 + chargeT * 2.2 + this.fpRightRecoil * 1.8));

      // Left Arcane Casting Sigil: strictly for ACTIVE magic (beam/dismantle convergence & overdrive),
      // NEVER twitches or reacts to passive Auto-Defense Hex Shield!
      const lRight = (this.isChargingDismantle ? THREE.MathUtils.lerp(-1.04, -1.38, chargeT) : THREE.MathUtils.lerp(-1.04, -.04, chargeT))
        + this.fpSwayX * .85 - idleBobX;
      const lUp = THREE.MathUtils.lerp(-.66, -.24, chargeT) + this.fpSwayY * .85 + idleBobY * .8;
      const lFwd = THREE.MathUtils.lerp(2.18, 2.88, chargeT) - speedNorm * 0.12;
      const lPos = eyePos
        .clone()
        .addScaledVector(forward, lFwd)
        .addScaledVector(right, lRight)
        .addScaledVector(upDir, lUp);

      const leftActiveVisible =
        this.launchTimer <= 0.1 && (isAnyHeavyCharge || this.perfectDodgeTimer > 0 || this.salvoShotsLeft > 0);
      this.fpLeftFocusSigil.mesh.visible = leftActiveVisible;
      if (leftActiveVisible) {
        this.fpLeftFocusSigil.mesh.position.copy(lPos);
        this.fpLeftFocusSigil.mesh.lookAt(aimPoint);
        this.fpLeftFocusSigil.setPalette(fpActivePalette);
        this.fpLeftFocusSigil.setOpacity(isAnyHeavyCharge ? 0.84 : 0.48);
        this.fpLeftFocusSigil.setCharge(isAnyHeavyCharge ? chargeT * 0.9 : 0.35);
        this.fpLeftFocusSigil.mesh.scale.setScalar(
          isAnyHeavyCharge ? 0.72 + chargeT * 0.88 : 0.68
        );
        this.fpLeftFocusSigil.update(-dt * (1.1 + chargeT * 2.0));
      }
    } else {
      this.castSigil.mesh.visible = true;
      this.castSigil.setPalette(deckSigilPalette);
      const sigilPos = this.pos
        .clone()
        .addScaledVector(forward, 2.5)
        .addScaledVector(right, this.isChargingBeam || this.isChargingDismantle ? 0 : 0.9);
      this.castSigil.mesh.position.copy(sigilPos);
      this.castSigil.mesh.lookAt(aimPoint);
      if (delugeGesture > 0 && this.boltFireTimer <= 0 && this.gateFireTimer <= 0) {
        this.castSigil.setOpacity(.34 * delugeGesture);
        this.castSigil.setCharge(.55 * delugeGesture);
        this.castSigil.mesh.scale.setScalar(.40);
      } else if (
        !this.isChargingBeam &&
        !this.isChargingDismantle &&
        this.boltFireTimer <= 0 &&
        this.gateFireTimer <= 0
      ) {
        const curOp = this.castSigil.getOpacity();
        this.castSigil.setOpacity(Math.max(0, curOp - dt * 4.5));
      }
    }

    // Crisp 3D anime wind-streak lines streaking past during high-speed flight & dashes (reference.mp4 f72-f186!)
    const speedNow = this.vel.length();
    if (speedNow > 44 && Math.random() < Math.min(0.85, (speedNow - 38) * 0.015)) {
      this.sonicBooms.spawnWindStreak(this.pos, this.vel);
    }

    this.audio.updateWind(speedNow);
  }

  /** Preserve the aimed pixel if the relic has no lock when it actually launches. */
  private snapshotRoyalRay(camera: THREE.PerspectiveCamera, bossPos: THREE.Vector3, bossAlive: boolean): THREE.Vector3 {
    const cfg = GATE_OF_BABYLON.aim;
    const forward = camera.getWorldDirection(new THREE.Vector3());
    const cover = this.world.raycast(camera.position, forward, cfg.range);
    const toBoss = bossPos.clone().sub(camera.position);
    const depth = toBoss.dot(forward);
    const distance = toBoss.length();
    // Outside acquisition range, use the indicated pixel at the boss's depth when
    // it is near the ray. This fixes parallax without snapping to its centre.
    const nearRay = bossAlive && distance > 3 && distance < cfg.range && depth / distance > Math.cos(cfg.depthAssistCone);
    const rayDepth = nearRay ? Math.min(cover?.distance ?? Infinity, depth) : cover?.distance ?? cfg.fallbackRange;
    return camera.position.clone().addScaledVector(forward, rayDepth);
  }

  /** The trigger count, HUD forecast and Codex all use the same formation rule. */
  private fireRoyalVolley(camera: THREE.PerspectiveCamera, forward: THREE.Vector3, rayPoint: THREE.Vector3): void {
    const g = GATE_OF_BABYLON;
    const name = formationForTrigger(++this.royalFormationTrigger, g.formationEvery);
    const formation = name === 'cascade'
      ? buildCascadeFormation(g.cascadeShots, g.cascadeOpenDelay)
      : name === 'fan' ? buildFanFormation(g.fanShots, g.fanSpreadDeg) : [null];
    const shots = formation.map((shot) => ({ shot, spec: gateVariantSpec(this.drawRoyalVariant()) }));
    const timelines = planRoyalReleases(
      shots.map(({ shot, spec }) => ({ ...spec, openDelay: shot?.delay ?? 0 })),
      g.royalRevealDelay,
      name === 'cascade' ? g.cascadeDelay : name === 'fan' ? 0 : null
    );
    // Freeze the damage bonus at cast; no speculative bonus from unopened formation slots.
    const bonus = surroundBonus(this.gateOfBabylonVfx.countActivePortals(), g.surroundBonusPerGate, g.surroundMaxGates, g.surroundBonusMax);
    for (let i = 0; i < shots.length; i++) {
      const { shot, spec } = shots[i];
      this.spawnRoyalGateShot(camera, forward, rayPoint, spec, timelines[i], bonus, shot, i);
    }
    this.energyStripFlash = Math.max(this.energyStripFlash, name ? 0.75 : 0.48);
    this.fpRightRecoil = Math.min(0.6, this.fpRightRecoil + 0.105);
    if (!this.fpVisualActive) {
      this.castSigil.setPalette('gold');
      this.castSigil.setOpacity(0.32);
      this.castSigil.setCharge(0.28);
      this.castSigil.mesh.scale.setScalar(0.48);
    }
    if (name) {
      this.hooks.onEpicNotice(name === 'cascade' ? 'ROYAL CASCADE · FOURFOLD' : 'ROYAL FAN · BRACKETING VOLLEY', 'gold');
    }
  }

  private placeRoyalGate(
    camera: THREE.PerspectiveCamera,
    forward: THREE.Vector3,
    formation: FormationShot | null,
    index: number
  ): { origin: THREE.Vector3; scale: number; orbit?: OrbitAnchor } {
    const cfg = GATE_OF_BABYLON;
    const portrait = camera.aspect < 0.95;
    const samples = this.gateOfBabylonVfx.getPlacementSamples();
    camera.updateMatrixWorld();
    const occupied = samples.flatMap(({ position, scale }) => {
      const f = projectGateFootprint(camera, position, scale * GATE_LENS_EXTENT);
      return f ? [f] : [];
    });
    const cameraRight = new THREE.Vector3(1, 0, 0).applyQuaternion(camera.quaternion);
    if (this.fpVisualActive) {
      const fp = cfg.firstPerson;
      const depth = THREE.MathUtils.lerp(fp.minDepth, fp.maxDepth, this.gateRng());
      const halfHeight = depth / camera.projectionMatrix.elements[5];
      const halfWidth = halfHeight * camera.aspect;
      const radius = 2 * (portrait ? fp.portraitScreenRadius : fp.screenRadius);
      const scale = Math.min(0.92, radius * halfWidth / GATE_LENS_EXTENT) * (formation?.scaleMultiplier ?? 1);
      const camForward = camera.getWorldDirection(new THREE.Vector3());
      const camUp = new THREE.Vector3(0, 1, 0).applyQuaternion(camera.quaternion);
      const base = camera.position.clone().addScaledVector(camForward, depth);
      const lanes = FIRST_PERSON_GATE_LANES.map(([x, y], i) => {
        const origin = base.clone().addScaledVector(cameraRight, x * halfWidth).addScaledVector(camUp, y * halfHeight);
        const f = projectGateFootprint(camera, origin, scale * GATE_LENS_EXTENT)!;
        const preferredSide = this.gateShotSequence % 2 === 0 ? -1 : 1;
        const cost = gateLayoutCost(f, occupied, camera.aspect) + i * 0.025 + (Math.sign(x) === preferredSide ? 0 : 0.095);
        return { origin, scale, cost };
      }).sort((a, b) => a.cost - b.cost);
      return lanes.find((p) => this.isGateAirspaceClear(camera, p.origin)) ?? this.pullGateInFrontOfCover(camera, lanes[0]);
    }

    const tp = cfg.thirdPerson;
    const ringForward = new THREE.Vector3(forward.x, 0, forward.z);
    if (ringForward.lengthSq() < 1e-5) ringForward.set(0, 0, -1);
    ringForward.normalize();
    const ringRight = new THREE.Vector3().crossVectors(ringForward, new THREE.Vector3(0, 1, 0));
    const liveBearings = samples.filter((p) => p.orbiting).map(({ position }) => {
      const offset = position.clone().sub(this.pos);
      return Math.atan2(offset.dot(ringForward), offset.dot(ringRight));
    });
    const front = Math.PI / 2; // ring angle 0 is screen-right, not forward
    const preferred = formation
      ? index % 2 === 0 ? 0 : Math.PI
      : placeGateOnRing({
          liveAngles: liveBearings,
          minSeparation: cfg.orbitMinSeparation,
          crosshairAngle: front,
          crosshairCone: cfg.crosshairExclusion,
          roll: this.gateRng,
        }).angle;
    const radius = Math.min(tp.maxRadius,
      (tp.radiusMin + this.gateRng() * tp.radiusVariance) * (portrait ? tp.portraitRadiusScale : 1) * (formation?.radiusScale ?? 1));
    const tier = formation ? (index < 2 ? tp.heightJitter * 3.6 : -tp.heightJitter * 0.95) : (this.gateShotSequence % 2) * tp.heightJitter;
    const height = tp.heightMin + this.gateRng() * tp.heightVariance + tier;
    const scale = (portrait ? tp.portraitScale : tp.scale) * (formation?.scaleMultiplier ?? 1)
      * THREE.MathUtils.clamp(radius / tp.radiusMin, 1, tp.ringScaleGainMax);
    const angles = Array.from({ length: 16 }, (_, i) => {
      const angle = normalizeAngle(preferred + (i * Math.PI) / 8);
      const orbit: OrbitAnchor = {
        center: this.pos.clone(), angle, radius, height,
        spin: cfg.orbitSpinSpeed, spinPhase: this.gateOfBabylonVfx.clock,
        right: ringRight, forward: ringForward,
      };
      const origin = GateOfBabylonVFX.orbitPositionAt(orbit, orbit.spinPhase);
      const f = projectGateFootprint(camera, origin, scale * GATE_LENS_EXTENT);
      const angularCrowding = liveBearings.reduce((cost, bearing) => cost + Math.max(0,
        1 - Math.abs(shortestAngleDelta(angle, bearing)) / cfg.orbitMinSeparation), 0);
      const cost = (f ? gateLayoutCost(f, occupied, camera.aspect) : 9) + angularCrowding * 0.62
        + (1 - Math.cos(angle - preferred)) * 0.16;
      return { origin, orbit, scale, cost };
    }).sort((a, b) => a.cost - b.cost);
    return angles.find((p) => this.isGateAirspaceClear(camera, p.origin)) ?? this.pullGateInFrontOfCover(camera, angles[0]);
  }

  private isGateAirspaceClear(camera: THREE.PerspectiveCamera, point: THREE.Vector3): boolean {
    if (point.y < 0.2) return false;
    const ray = point.clone().sub(camera.position);
    const length = ray.length();
    return length > 0.2 && !this.world.raycast(camera.position, ray.divideScalar(length), length + 0.12);
  }

  private pullGateInFrontOfCover(camera: THREE.PerspectiveCamera, gate: { origin: THREE.Vector3; scale: number }): { origin: THREE.Vector3; scale: number } {
    const ray = gate.origin.clone().sub(camera.position);
    const length = ray.length();
    if (length < 0.25) return gate;
    ray.divideScalar(length);
    const hit = this.world.raycast(camera.position, ray, length + 0.12);
    if (!hit) return gate;
    const clearance = 0.40 / Math.max(0.25, -ray.dot(hit.normal));
    const depth = Math.max(camera.near * 1.5, hit.distance - clearance);
    return {
      origin: camera.position.clone().addScaledVector(ray, depth),
      scale: Math.min(gate.scale, gate.scale * depth / length),
    };
  }

  private spawnRoyalGateShot(
    camera: THREE.PerspectiveCamera,
    forward: THREE.Vector3,
    rayPoint: THREE.Vector3,
    spec: RoyalWeaponVariantSpec,
    timeline: RevealTimeline,
    bonus: number,
    formation: FormationShot | null,
    index: number
  ): void {
    const cfg = GATE_OF_BABYLON;
    const { origin, scale, orbit } = this.placeRoyalGate(camera, forward, formation, index);
    const gateIndex = this.gateShotSequence++;
    const delay = formation?.delay ?? 0;
    const variant = spec.id;
    const firstPerson = this.fpVisualActive;
    const panAt = (point: THREE.Vector3): number => {
      const right = new THREE.Vector3(1, 0, 0).applyQuaternion(camera.quaternion);
      return right.dot(point.clone().sub(camera.position).normalize());
    };
    const side = panAt(origin) < 0 ? -1 : 1;
    const bankRight = this.getCameraRight();
    const fan = formation && formation.converge < 1 ? formation : null;
    const bank = fan ? fan.angleOffset * 1.20 : side * cfg.guidance.launchBank;
    const snapshot = rayPoint.clone();
    if (fan) {
      const lateral = Math.tan(fan.angleOffset) * (1 - fan.converge) * this.pos.distanceTo(rayPoint);
      snapshot.addScaledVector(bankRight, THREE.MathUtils.clamp(lateral, -12, 12));
    }
    const aimFrom = (point: THREE.Vector3): RoyalLaunchPlan => {
      const target = this.gateAimMode === 'homing' ? this.projectiles.bossTarget?.() ?? null : null;
      if (target) {
        return { direction: royalLaunchHeading(point, target, spec.speed, bank, bankRight, forward), mode: 'homing' };
      }
      const dir = snapshot.clone().sub(point);
      return { direction: dir.lengthSq() > 1e-5 ? dir.normalize() : forward.clone(), mode: 'free' };
    };
    const launchDir = aimFrom(origin).direction;
    const displayRotation = royalRelicDisplayRotation(camera.quaternion, side, variant);
    // Pick the visible side once. This still follows the shot but doesn't flip
    // its clipping plane when a dodging boss passes across the portal's edge.
    const faceSide = camera.position.clone().sub(origin).dot(launchDir) < 0 ? -1 : 1;
    const facingAt = (point: THREE.Vector3, direction: THREE.Vector3, display = 1): THREE.Vector3 => {
      const toCamera = camera.position.clone().sub(point).normalize().multiplyScalar(faceSide);
      const facing = tiltGateNormal(direction, toCamera, cfg.cameraTilt + display * 0.09);
      return new THREE.Vector3(facing.x, facing.y, facing.z);
    };
    const handle = this.gateOfBabylonVfx.openPortal(origin, facingAt(origin, launchDir), {
      scale,
      delay,
      life: Math.max(cfg.portalLife, timeline.launchAt - delay + cfg.portalLifeHeadroom),
      orbit,
      seed: gateIndex,
      variant,
      onOpen: (point) => this.audio.playGateOfBabylonOpen(gateIndex, panAt(point), index > 0),
    });

    const visualScale = spec.modelScale * (firstPerson ? 0.68 : 1.08);
    this.projectiles.spawnBolt({
      team: 'player',
      style: 'royal_weapon',
      weaponVariant: variant,
      origin,
      direction: launchDir,
      speed: spec.speed,
      damage: spec.damage * (1 + bonus),
      knockbackForce: spec.knockbackForce,
      radius: spec.radius,
      visualScale,
      explosiveScale: spec.explosiveScale,
      maxAge: spec.maxAge,
      withTrail: true,
      trailAge: spec.trailAge,
      trailWidth: spec.trailWidth * (firstPerson ? 1.28 : 1.84),
      royalReveal: {
        timeline,
        displayRotation,
        maxDrawSpan: scale * (firstPerson ? 2.70 : 3.30),
        peekDistance: spec.peekDistance,
        windUpPullback: spec.windUpPullback,
        hoverAmplitude: spec.hoverAmplitude,
        peekTilt: spec.peekTilt,
        revealDistance: spec.revealDistance,
        launchOffset: spec.launchOffset * (firstPerson ? Math.min(1, scale) : 1),
        anchor: (lookback) => this.gateOfBabylonVfx.portalPosition(handle, lookback),
        aim: aimFrom,
        orientAperture: (point, dir, pose) => {
          const normal = facingAt(point, dir, pose.profile);
          this.gateOfBabylonVfx.aimPortal(handle, normal, pose.charge);
          return normal;
        },
        onPeek: (point) => {
          this.gateOfBabylonVfx.glintPortal(handle);
          this.audio.playGateOfBabylonGlint(variant, panAt(point));
        },
        onLaunch: (point, direction) => {
          this.gateOfBabylonVfx.pulsePortal(handle);
          this.audio.playGateOfBabylonLaunch(variant, panAt(point));
          this.energyStripFlash = Math.max(this.energyStripFlash, variant === 'royal' ? 0.92 : 0.56);
          this.hooks.onCameraShake(spec.shake * this.cameraShakeScale, 'spam');
          if (spec.flash > 0) this.hooks.onFlash(spec.flash * this.screenFlashScale);
          this.hooks.onFovPunch(spec.fovPunch * this.fovPunchScale);
          this.hooks.onChroma(spec.chroma);
          if (variant === 'royal') this.hooks.onEvokeRoyalTreasure(point, direction);
        },
      },
    });
  }

  private computeAimPoint(
    camera: THREE.PerspectiveCamera,
    bossPos: THREE.Vector3,
    targetLock: boolean,
    input?: InputManager
  ): THREE.Vector3 {
    const camDir = new THREE.Vector3(0, 0, -1).applyQuaternion(camera.quaternion).normalize();
    const toBoss = bossPos.clone().sub(camera.position);
    const bossDist = toBoss.length();
    if (bossDist > 3 && bossDist < 380) {
      const dot = camDir.dot(toBoss.clone().divideScalar(bossDist));
      // Touch players get a slightly wider lock cone (cos 14°) while FIRE is held
      // so a thumb-width of drift does not waste the volley.
      const touchAssist = !!input?.isTouchMode && input?.isFireHeld();
      const threshold = touchAssist ? 0.972 : targetLock ? 0.955 : 0.99;
      if (dot > threshold) {
        return bossPos.clone();
      }
    }
    const envHit = this.world.raycast(camera.position, camDir, 380);
    if (envHit) return envHit.point;
    return camera.position.clone().addScaledVector(camDir, 240);
  }

  private triggerDomainAmpAbsorption(impactPos: THREE.Vector3, heavyThreat: boolean): void {
    this.domainAmpAbsorbCount++;
    this.autoDeflectCount++;
    this.energyStripFlash = 1.0;
    this.mana = Math.min(this.maxMana, this.mana + (heavyThreat ? 14 : 8));
    this.audio.playDomainAmpAbsorb();
    this.hooks.onDomainAmpAbsorb(impactPos.clone(), this.pos.clone());
    this.hooks.onCameraShake(heavyThreat ? 0.34 : 0.16);

    // PERFECT TIMING (within first 0.42s) OR >= 3 Attacks Neutralized -> UNLEASH BLACK FLASH COUNTER (黒閃)!!
    const isPerfectCounter = this.domainAmpPerfectWindow > 0;
    if (!this.domainAmpTriggeredBlackFlash && (isPerfectCounter || this.domainAmpAbsorbCount >= 3)) {
      this.domainAmpTriggeredBlackFlash = true;
      this.domainAmpActiveTimer = 0;
      this.domainAmpPerfectWindow = 0;
      this.isHoldingDomainAmp = false;
      this.domainAmpHoldTime = 0;
      this.activeCd.rctCurrentMaxCd = 4.2;
      this.activeCd.rctCooldown = 4.2;

      // Enter ZONE STATE (120% Potential for 8.0s) + Instant Heal/Mana/Overcharge/Invuln!
      this.zoneTimer = this.zoneMaxDuration;
      this.hp = Math.min(this.maxHp, this.hp + 35);
      this.mana = Math.min(this.maxMana, this.mana + 45);
      this.perfectDodgeTimer = Math.max(this.perfectDodgeTimer, 4.5);
      this.perfectDodgeCount++;
      this.hurtInvuln = Math.max(this.hurtInvuln, 0.72);
      this.fpRightRecoil = 1.65;
      this.fpPitchKick = Math.min(0.09, this.fpPitchKick + 0.055);

      this.hooks.onBlackFlashCounter(this.pos.clone(), this.domainAmpAbsorbCount);
    } else if (!this.domainAmpTriggeredBlackFlash && this.domainAmpAbsorbCount === 1) {
      this.hooks.onEpicNotice('「領域展延」 NULLIFIED! (1/3)', 'crimson');
    } else if (!this.domainAmpTriggeredBlackFlash && this.domainAmpAbsorbCount === 2) {
      this.hooks.onEpicNotice('「領域展延」 NULLIFIED! (2/3)', 'crimson');
    }
  }

  public processIncomingThreats(dt: number, sandbox: SandboxConfig, useLiveBoltTrace = false): void {
    this.infinityVeil?.sync(this.pos);
    this.hexShields.updatePlayerGuardAnchor(this.pos);
    if (this.infinityVeil?.active) {
      for (let i = this.projectiles.beams.length - 1; i >= 0; i--) {
        this.interceptInfinityBeam(this.projectiles.beams[i]);
      }
    }
    const domainAmpActive = this.isDomainAmpActive();
    const chainsawActive = this.chainsawTimer > 0;
    const guardSuppressed = sandbox.autoDefense === false || domainAmpActive || chainsawActive || (this.starMagic?.isScutumSelected() ?? false);
    this.hexShields.setTeamSuppressed('player', guardSuppressed);
    if (this.projectiles.areBossProjectilesFrozen) return;

    // When a projectile word is passing, each leg is checked by the actual
    // flight step. Don't spend a shot here on a path it hasn't taken yet.
    if (!useLiveBoltTrace) {
      for (let i = this.projectiles.bolts.length - 1; i >= 0; i--) {
        const b = this.projectiles.bolts[i];
        if (!b.active || b.team !== 'boss' || b.dispersed || b.stagedReveal || this.projectiles.isBoltTimeFrozen(b)) continue;
        const nextPos = b.pos.clone().addScaledVector(b.vel, dt);
        const contact = this.resolveBossBoltSweep(b, nextPos, sandbox);
        if (contact && contact.kind !== 'shield') this.projectiles.removeBoltAt(i);
      }
    }

    // B) Check Boss Beams — DOMAIN AMPLIFICATION NULLIFY & PROACTIVE HEX SHIELD BLOCKING
    for (const bm of this.projectiles.beams) {
      if (!bm.active || bm.team !== 'boss' || bm.inClash || this.projectiles.isBeamTimeFrozen(bm)) continue;

      // 0. DOMAIN AMPLIFICATION (領域展延): Swallows even Phase-3 Massive Cataclysm Beams & triggers BLACK FLASH!
      if (domainAmpActive) {
        const toP = this.pos.clone().sub(bm.origin);
        const proj = THREE.MathUtils.clamp(toP.dot(bm.dir), 0, bm.fullLength);
        const closest = bm.origin.clone().addScaledVector(bm.dir, proj);
        if (closest.distanceTo(this.pos) <= bm.radius * 1.15 + this.radius + 4.2) {
          const stopDist = Math.max(1.5, proj - 3.0);
          const contactPt = bm.origin.clone().addScaledVector(bm.dir, stopDist);
          this.projectiles.truncateBeamAtShield(bm, stopDist, contactPt);
          if (this.domainAmpBeamTick <= 0) {
            this.domainAmpBeamTick = 0.18;
            this.triggerDomainAmpAbsorption(contactPt, bm.massive);
          }
          continue;
        }
      }

      // 0b. STAR SCUTUM: rectangular barrier truncates the beam and absorbs its pressure.
      if (this.interceptStarBeam(bm, dt)) continue;

      // 1. Predict the moving Player's future crossing point; reserve three sacrificial layers for a well-funded Massive Beam.
      const emergencyBeam = bm.massive || bm.damagePerSecond * 0.28 >= this.hp * 0.42;
      const canAutoDefendBeam = !guardSuppressed && this.canAutoDefendThreat(sandbox, emergencyBeam, bm.massive ? 6 : 2);
      const layersHit = bm.aegisLayersHit ?? 0;
      const canAffordTripleStack = sandbox.infiniteMana || this.mana >= 25 || layersHit > 0;
      if (canAutoDefendBeam && bm.massive && canAffordTripleStack && layersHit < 3) {
        this.getAegisBeamId(bm);
        this.hexShields.planSacrificialDefenseForBeam(
          this.pos,
          bm.aegisThreatId!,
          bm.origin,
          bm.dir,
          bm.fullLength,
          bm.radius,
          true,
          this.beamThreatForecast()
        );
      } else if (canAutoDefendBeam && !(bm.massive && layersHit >= 3)) {
        this.hexShields.planDefenseForBeam(
          this.pos,
          bm.origin,
          bm.dir,
          bm.fullLength,
          bm.radius,
          bm.massive,
          'player',
          0x76e8ff,
          this.beamThreatForecast()
        );
      }

      // 2. Check if an active player Hex Shield intercepts this beam -> STOP & TRUNCATE BEAM ON SHIELD FACE!
      const shieldHit = this.hexShields.interceptBeam(bm.origin, bm.dir, bm.fullLength, 'player');
      if (shieldHit) {
        this.projectiles.truncateBeamAtShield(bm, shieldHit.distance, shieldHit.point);
        const glancing = Math.abs(bm.dir.dot(shieldHit.normal)) < 0.90;

        if (!sandbox.infiniteMana) {
          const drainScale = bm.weakenScaled ? 0.5 : this.bossAttackDamageMult;
          const latticeDiscount = this.hexShields.getResonanceStatus('player').progress >= 2 ? 0.72 : 1;
          const grazeDiscount = glancing ? 0.40 : 1;
          this.mana = Math.max(0, this.mana - (bm.massive ? 44 : 24) * drainScale * latticeDiscount * grazeDiscount * dt);
        }

        if (this.beamShieldTick <= 0) {
          this.hexShields.pulseBarrierHit(shieldHit.barrierIndex, shieldHit.point, shieldHit.normal, 'beam', `beam:${bm.id}`);
          this.audio.playHexDeflect(false);
          this.autoDeflectCount++;
          this.energyStripFlash = 1.0;
          this.hooks.onCameraShake(glancing ? 0.13 : bm.massive ? 0.38 : 0.2);
          if (glancing) {
            const lateral = this.vel.clone().addScaledVector(bm.dir, -this.vel.dot(bm.dir));
            this.hexShields.spawnGlancingDeflection(shieldHit.point, bm.dir, lateral, bm.massive ? 10 : 7.5);
          }
          this.beamShieldTick = 0.13;
        }

        // A moving, sloped guard turns beam pressure into a lateral surf instead of a full body shove.
        if (glancing) {
          const lateral = this.vel.clone().addScaledVector(bm.dir, -this.vel.dot(bm.dir));
          if (lateral.lengthSq() < 1e-4) lateral.crossVectors(bm.dir, shieldHit.normal);
          if (lateral.lengthSq() > 1e-4) this.vel.addScaledVector(lateral.normalize(), (bm.massive ? 18 : 10) * dt);
        } else {
          this.vel.addScaledVector(bm.dir, (bm.massive ? 26 : 14) * dt);
        }

        // A funded Massive Beam consumes its sacrificial faces in sequence, then reaches the Player at 40% damage / 30% knockback.
        const outOfMana = !sandbox.infiniteMana && this.mana <= 1.0;
        const massiveBreak = bm.massive && bm.shieldBlockAge > 0.28 && !(sandbox.infiniteMana && sandbox.godMode);
        if (outOfMana || massiveBreak) {
          const sacrificed = bm.massive && bm.aegisThreatId !== undefined &&
            this.hexShields.shatterSacrificialBeamLayer(shieldHit.barrierIndex, bm.aegisThreatId);
          if (sacrificed) {
            bm.aegisBaseDamagePerSecond ??= bm.damagePerSecond;
            bm.aegisBaseKnockback ??= bm.knockbackForce;
            bm.aegisLayersHit = Math.min(3, (bm.aegisLayersHit ?? 0) + 1);
            bm.damagePerSecond = bm.aegisBaseDamagePerSecond * (1 - 0.20 * bm.aegisLayersHit);
            bm.knockbackForce = bm.aegisBaseKnockback * (1 - 0.70 * bm.aegisLayersHit / 3);
            if (!sandbox.infiniteMana) this.mana = Math.max(0, this.mana - 5);
          } else {
            this.hexShields.shatterBarrierAt(shieldHit.barrierIndex);
          }
          this.audio.playShieldBreak();
          bm.blockedByShield = false;
          bm.length = bm.fullLength;
          bm.shieldBlockAge = 0;
          bm.shieldImpactTick = 0;
          if (sacrificed && (bm.aegisLayersHit ?? 0) < 3) continue;
        } else {
          // Beam stopped dead at the active shield face; the player takes no damage while this layer holds.
          continue;
        }
      }

      // 3. Direct Unblocked Beam Hit Check (uses TRUNCATED bm.length so blocked beams can NEVER hit player!)
      const toP = this.pos.clone().sub(bm.origin);
      const proj = THREE.MathUtils.clamp(toP.dot(bm.dir), 0, bm.length);
      const closest = bm.origin.clone().addScaledVector(bm.dir, proj);
      const dist = closest.distanceTo(this.pos);
      const hitThreshold = bm.radius * 1.15 + this.radius;

      if (dist < hitThreshold) {
        if (this.infinityVeil?.active) {
          const infinityHit = this.infinityVeil.interceptRay(bm.origin, bm.dir, bm.fullLength, bm.radius);
          if (infinityHit) {
            this.projectiles.nullifyBeam(bm);
            continue;
          }
        }
        if (!bm.hasTriggeredImpact) {
          bm.hasTriggeredImpact = true;
          this.audio.playShieldBreak();
          this.hexShields.spawnCluster(
            this.pos.clone().addScaledVector(bm.dir, -4.4),
            bm.dir.clone().negate(),
            {
              team: 'player',
              scale: 4.8,
              duration: 0.45,
              shatter: true,
              sparkCount: 22,
            }
          );
          this.explosions.spawn(this.pos, bm.massive ? 12.5 : 8.5, 0.95, 'energy_clash');
          this.audio.playExplosion(1.9);
          this.hooks.onImpactFrame('halftone', 0.175, this.pos);
          this.hooks.onHitstop(0.15);
        }
        const launchVel = bm.dir.clone().multiplyScalar(bm.knockbackForce);
        launchVel.y = Math.min(launchVel.y + 2, -16);
        const effDps = bm.weakenScaled ? bm.damagePerSecond : bm.damagePerSecond * this.bossAttackDamageMult;
        this.launchPlayer(effDps * 0.42, launchVel, bm.massive ? 1.55 : 1.15, true, sandbox, true);
      }
    }
  }

  private isPrioritizingManaForCast(): boolean {
    return this.isChargingBeam || this.isDrawingFuga || this.isChantingWcs;
  }

  /** Reserve mana for committed casts and ignore harmless chip threats when critically low. */
  private canAutoDefendThreat(sandbox: SandboxConfig, emergency = false, estimatedCost = 2): boolean {
    if (!sandbox.autoDefense || this.launchTimer > 0) return false;
    if (sandbox.infiniteMana) return true;
    if (this.mana < 3) return false;
    if (!emergency && this.mana <= this.maxMana * 0.18) return false;
    const castReserve = this.isPrioritizingManaForCast() ? this.maxMana * 0.18 : 0;
    return emergency || this.mana - estimatedCost >= castReserve;
  }

  private pushAegisGrazing(incomingDir: THREE.Vector3, normal: THREE.Vector3, impulse: number): void {
    const incoming = incomingDir.clone().normalize();
    const lateral = this.vel.clone().addScaledVector(incoming, -this.vel.dot(incoming));
    if (lateral.lengthSq() < 1e-4) lateral.crossVectors(incoming, normal);
    if (lateral.lengthSq() > 1e-4) this.vel.addScaledVector(lateral.normalize(), impulse);
  }

  private barrierThreatForecast(bolt: MagicBolt): BarrierThreatForecast {
    return {
      defenderVelocity: this.vel,
      defenderRadius: this.radius,
      boltRadius: bolt.radius,
      boltSpeed: bolt.speed,
      boltAge: bolt.age,
      homingStrength: bolt.homingStrength,
      curveStrength: bolt.curveStrength,
      curveAxis: bolt.curveAxis,
      isPathBlocked: (from: THREE.Vector3, to: THREE.Vector3): boolean => {
        const delta = to.clone().sub(from);
        const length = delta.length();
        if (length < 0.05) return false;
        const hit = this.world.raycast(from, delta.divideScalar(length), length);
        return !!hit && hit.distance < length - 0.22;
      },
    };
  }

  private getAegisBeamId(beam: MagicBeam): number {
    if (beam.aegisThreatId === undefined) beam.aegisThreatId = beam.id;
    return beam.aegisThreatId;
  }

  private beamThreatForecast(): BarrierBeamForecast {
    return {
      defenderVelocity: this.vel,
      defenderRadius: this.radius,
      isPathBlocked: (from: THREE.Vector3, to: THREE.Vector3): boolean => {
        const delta = to.clone().sub(from);
        const length = delta.length();
        if (length < 0.05) return false;
        const hit = this.world.raycast(from, delta.divideScalar(length), length);
        return !!hit && hit.distance < length - 0.22;
      },
    };
  }

  /** Fire a restrained three-dart snap-counter at the nearest visible Funnel or Boss. */
  public onAegisResonanceOvercharge(origin: THREE.Vector3): void {
    const candidates: { target: FlightTarget; funnel: boolean }[] = [];
    const funnelTargets = this.projectiles.aegisFunnelTargets?.() ?? [];
    const bossTarget = this.projectiles.bossTarget?.() ?? null;
    for (const target of funnelTargets) candidates.push({ target, funnel: true });
    if (bossTarget) candidates.push({ target: bossTarget, funnel: false });
    const visible = candidates.filter(({ target }) => {
      const offset = target.pos.clone().sub(origin);
      const distance = offset.length();
      if (distance < 1.5) return false;
      const obstruction = this.world.raycast(origin, offset.divideScalar(distance), Math.max(0, distance - target.radius - 0.35));
      return !obstruction;
    });
    visible.sort((a, b) => a.target.pos.distanceToSquared(origin) - b.target.pos.distanceToSquared(origin));
    const selected = visible[0];
    if (!selected) return;

    const target = selected.target;
    const forward = target.pos.clone().sub(origin);
    if (forward.lengthSq() < 1e-4) return;
    forward.normalize();
    const right = new THREE.Vector3().crossVectors(forward, new THREE.Vector3(0, 1, 0));
    if (right.lengthSq() < 1e-4) right.set(1, 0, 0);
    right.normalize();
    const up = new THREE.Vector3().crossVectors(right, forward).normalize();

    for (let i = -1; i <= 1; i++) {
      const spread = right.clone().multiplyScalar(i * 0.095).addScaledVector(up, i === 0 ? 0 : 0.025);
      const direction = forward.clone().add(spread).normalize();
      this.projectiles.spawnBolt({
        team: 'player',
        style: 'arcane_lance',
        origin: origin.clone().addScaledVector(direction, 1.4).addScaledVector(right, i * 0.28),
        direction,
        speed: 142,
        damage: 8.5,
        knockbackForce: 18,
        radius: 0.31,
        homingStrength: 4.8,
        aegisTarget: target,
        aegisCounterShot: selected.funnel,
        maxAge: 3.2,
        explosiveScale: 0.8,
        withTrail: true,
        trailAge: 0.24,
        trailWidth: 0.25,
        colorCore: 0xfff4c1,
        colorGlow: 0xffcf64,
      });
    }
    this.autoDeflectCount += 3;
    this.energyStripFlash = 1;
    this.hooks.onEpicNotice(selected.funnel ? 'AEGIS RESONANCE · FUNNEL PRISM ×3!' : 'AEGIS RESONANCE · BOSS COUNTER ×3!', 'gold');
    this.hooks.onCameraShake(0.28, 'spam');
  }

  public resolveBossBoltSweep(b: MagicBolt, end: THREE.Vector3, sandbox: SandboxConfig, wallDistance = Infinity): BoltSweepContact | null {
    this.infinityVeil?.sync(this.pos);
    // Infinity is checked before wall/freeze/body gates: an attack spawned or
    // frozen inside the veil is still a contact on this frame.
    if (this.infinityVeil?.active && b.team === 'boss') {
      const hit = this.infinityVeil.interceptSegment(b.pos, end, b.radius, wallDistance);
      if (hit) return { kind: 'nullify', point: hit.point };
    }
    if (b.team === 'boss' && this.starMagic?.isScutumActive() && wallDistance > 0) {
      const segLen = b.pos.distanceTo(end);
      const clampedEnd = wallDistance < segLen && segLen > 0
        ? b.pos.clone().lerp(end, wallDistance / segLen)
        : end;
      const hit = this.starMagic.interceptSegment(b.pos, clampedEnd, b.radius);
      if (hit) {
        const boltDmg = b.weakenScaled ? b.damage : b.damage * this.bossAttackDamageMult;
        this.starMagic.absorbHit(hit.point, boltDmg);
        return { kind: 'nullify', point: hit.point };
      }
    }
    if (wallDistance <= 0 || this.projectiles.isBoltTimeFrozen(b)) return null;
    const domainAmpActive = this.isDomainAmpActive();
    const chainsawActive = this.chainsawTimer > 0;
    const heavyThreat = b.heavyOrb || b.piercesDefense;
    const expectedDamage = b.weakenScaled ? b.damage : b.damage * this.bossAttackDamageMult;
    const emergencyThreat = heavyThreat || expectedDamage >= this.hp * 0.42;
    const canAutoDefend = !domainAmpActive && !chainsawActive &&
      this.canAutoDefendThreat(sandbox, emergencyThreat, heavyThreat ? 25 : 1.8);
    const step = end.clone().sub(b.pos);
    const lengthSq = step.lengthSq();
    const fraction = Math.min(1, lengthSq > 1e-6 ? wallDistance / Math.sqrt(lengthSq) : 1);
    const point = lengthSq > 1e-6
      ? b.pos.clone().addScaledVector(step, THREE.MathUtils.clamp(this.pos.clone().sub(b.pos).dot(step) / lengthSq, 0, fraction))
      : b.pos;
    const distance = this.pos.distanceTo(point);

    // 0. DOMAIN AMPLIFICATION (領域展延): Neutralizes ALL incoming Boss bolts & Heavy Cataclysm Orbs (even piercesDefense!)
    if (domainAmpActive && distance <= this.radius + b.radius + 4.4) {
      const isHeavy = b.heavyOrb || b.piercesDefense || b.style === 'curved_arc';
      this.triggerDomainAmpAbsorption(point, isHeavy);
      return { kind: 'nullify', point };
    }

    // Chainsaw Guard spends the shot at the swept contact, not at the predicted endpoint.
    if (chainsawActive && distance <= this.radius + b.radius + 5.2) {
      this.autoDeflectCount++;
      this.mana = Math.min(this.maxMana, this.mana + 7);
      this.energyStripFlash = 1.0;
      this.audio.playChainsawShred(b.heavyOrb);
      this.hooks.onChainsawShredProjectile(point);
      this.hooks.onCameraShake(b.heavyOrb ? 0.28 : 0.12);
      return { kind: 'nullify', point };
    }

    // 1. PREDICTIVE PASSIVE AEGIS: forecast moving / curving attacks, clip forecasts behind cover,
    // and reserve three sequential sacrificial faces for a funded piercing / heavy shot.
    let sacrificialLayersHitThisStep = 0;
    const sacrificialPanels = this.hexShields?.getActiveSacrificialLayerCount(b.id) ?? 0;
    const canFundSacrificialStack = sandbox.infiniteMana || this.mana >= 25 || (b.aegisLayerHits ?? 0) > 0;
    if (this.hexShields && heavyThreat && (b.aegisLayerHits ?? 0) < 3 &&
      (sacrificialPanels > 0 || (canAutoDefend && canFundSacrificialStack))) {
      if (canAutoDefend && canFundSacrificialStack && sacrificialPanels === 0) {
        this.hexShields.planSacrificialDefenseForThreat(
          this.pos,
          b.id,
          b.pos,
          b.vel,
          this.barrierThreatForecast(b)
        );
      }
      const layerHits = this.hexShields.interceptSacrificialLayers(b.pos, end, b.radius, 'player', b.id, wallDistance);
      if (layerHits.length > 0) {
        b.aegisBaseDamage ??= b.damage;
        b.aegisBaseKnockback ??= b.knockbackForce;
        b.aegisLayerHits = Math.min(3, (b.aegisLayerHits ?? 0) + layerHits.length);
        b.damage = b.aegisBaseDamage * (1 - 0.20 * b.aegisLayerHits);
        b.knockbackForce = b.aegisBaseKnockback * (1 - 0.70 * b.aegisLayerHits / 3);
        sacrificialLayersHitThisStep = layerHits.length;
        this.autoDeflectCount += layerHits.length;
        this.energyStripFlash = 1;
        if (!sandbox.infiniteMana) this.mana = Math.max(0, this.mana - 5 * layerHits.length);
        let grazingNormal: THREE.Vector3 | null = null;
        for (const layerHit of layerHits) {
          this.audio.playHexDeflect(true);
          const grazing = Math.abs(b.vel.clone().normalize().dot(layerHit.normal)) < 0.90;
          if (grazing) {
            grazingNormal ??= layerHit.normal;
            this.hexShields.spawnGlancingDeflection(layerHit.point, b.vel, this.vel, 5.8);
          }
        }
        if (grazingNormal) this.pushAegisGrazing(b.vel, grazingNormal, 6.0);
        this.hooks.onCameraShake(0.16 + 0.06 * layerHits.length, 'spam');
        if (b.aegisLayerHits >= 3) this.hooks.onEpicNotice('TRIPLE AEGIS · IMPACT REDUCED', 'gold');
      }
    }

    if (!b.piercesDefense && sacrificialLayersHitThisStep === 0) {
      if (canAutoDefend) {
        this.hexShields.planDefenseForThreat(
          this.pos,
          b.id,
          b.pos,
          b.vel,
          'player',
          0x76e6ff,
          this.barrierThreatForecast(b)
        );
      }

      const hitKind = b.style === 'curved_arc' ? 'heavy' : 'bolt';
      const shieldHit = this.hexShields.interceptBolt(b.pos, end, b.radius, 'player', hitKind, wallDistance, `bolt:${b.id}`);
      if (shieldHit) {
        this.projectiles.absorbBoltOnShield(b, shieldHit.point, shieldHit.normal);
        this.audio.playHexDeflect(false);
        this.autoDeflectCount++;
        this.energyStripFlash = 1.0;
        const grazing = Math.abs(b.vel.clone().normalize().dot(shieldHit.normal)) < 0.90;
        const latticeDiscount = (shieldHit.resonanceCount ?? 0) >= 2 ? 0.34 : 1;
        if (!sandbox.infiniteMana) this.mana = Math.max(0, this.mana - (grazing ? 0.72 : 1.8) * latticeDiscount);
        if (grazing) {
          this.hexShields.spawnGlancingDeflection(shieldHit.point, b.vel, this.vel, 5.8);
          this.pushAegisGrazing(b.vel, shieldHit.normal, 6.0);
        }
        this.hooks.onCameraShake(grazing ? 0.045 : 0.08, 'spam');
        return { kind: 'shield', point: shieldHit.point };
      }
    }

    if (distance < this.radius + b.radius + (b.heavyOrb ? 2.4 : 0.45)) {
      // A direct hit is also the final AoE boundary. If a heavy impact overlaps
      // the veil, suppress its explosion, hitstop, and knockback before they run.
      if (this.infinityVeil?.active && this.infinityVeil.interceptArea(point, b.explosiveScale)) {
        return { kind: 'nullify', point };
      }
      const hitDir = b.vel.clone().normalize();
      const boltDmg = b.weakenScaled ? b.damage : b.damage * this.bossAttackDamageMult;
      if (this.starMagic?.isScutumActive() && this.starMagic.interceptArea(point, b.explosiveScale)) {
        this.starMagic.absorbHit(point, boltDmg);
        return { kind: 'nullify', point };
      }
      if (b.heavyOrb) {
        // Iconic reference2.mp4 @ 10.01s -> 11.63s sequence!
        // Shatter shield -> Colossal Cel Explosion -> True Freeze Hit-Pause + 4-Stage Impact Frame -> Instant 200 m/s Snap-Launch!
        const n = hitDir.clone().negate();
        this.hexShields.spawnCluster(this.pos.clone().addScaledVector(n, 3.6), n, {
          team: 'player',
          scale: 4.2,
          duration: 0.45,
          shatter: true,
          sparkCount: 24,
        });
        this.sonicBooms.spawnClashStarburst(this.pos, this.pos.clone().addScaledVector(n, 20), 9.5);
        this.audio.playShieldBreak();
        this.explosions.spawn(this.pos, 13.5, 1.05);
        this.audio.playExplosion(2.0);
        this.hooks.onImpactFrame('halftone', 0.17, this.pos);
        this.hooks.onHitstop(0.145);

        const launchVel = hitDir.clone().multiplyScalar(b.knockbackForce);
        launchVel.y = Math.min(launchVel.y, -38);
        this.launchPlayer(boltDmg, launchVel, 1.55, true, sandbox, true);
      } else {
        // Regular bolt direct hit -> crisp brief hit-pause + snap knockback!
        this.explosions.spawn(point, 3.6, 0.48);
        this.audio.playExplosion(0.95);
        this.hooks.onImpactFrame('silhouette', 0.125, point);
        this.hooks.onHitstop(0.105);
        const directHitKnockback = Math.max(125, b.aegisBaseKnockback ?? b.knockbackForce) *
          (b.aegisLayerHits ? 1 - 0.70 * b.aegisLayerHits / 3 : 1);
        const launchVel = hitDir.clone().multiplyScalar(directHitKnockback);
        launchVel.y += 10;
        this.launchPlayer(boltDmg, launchVel, 0.95, false, sandbox, true);
      }
      return { kind: 'body', point };
    }
    return null;
  }

  private launchPlayer(
    damage: number,
    launchVelocity: THREE.Vector3,
    stunDuration: number,
    heavy: boolean,
    sandbox: SandboxConfig,
    waitForHitstop = false
  ): void {
    // Final safety gate for every current hostile damage path (bolts, beams,
    // piercing meteors, and beam-clash outcomes). No HP, stun, or knockback.
    if (this.isInfinityActive()) {
      this.infinityVeil!.sync(this.pos);
      this.infinityVeil!.nullifyAt(this.pos.clone(), new THREE.Vector3(0, 1, 0));
      return;
    }
    if (this.hurtInvuln > 0) return;
    if (!sandbox.godMode) {
      const effDmg = this.inShrineDomain ? damage * 0.65 : damage;
      this.hp = Math.max(0, this.hp - effDmg);
    }
    this.hurtInvuln = heavy ? 0.65 : 0.35;
    this.launchTimer = Math.max(this.launchTimer, stunDuration);
    this.launchElapsed = 0;
    this.launchHeavy = heavy;
    this.launchOriginPos.copy(this.pos);
    this.slamCooldown = 0;
    this.wasWallSlammed = false;
    this.isChargingBeam = false;
    this.beamCharge = 0;

    if (waitForHitstop) {
      // Lock player dead still during impact-frame hit-pause, then SNAP-ROCKET instantly on release!
      this.vel.set(0, 0, 0);
      this.pendingLaunchVel = launchVelocity.clone();
    } else {
      this.vel.copy(launchVelocity);
      this.pendingLaunchVel = null;
    }

    this.tumbleSpin.set(
      (Math.random() - 0.5) * 16 + 8,
      (Math.random() - 0.5) * 14,
      (Math.random() - 0.5) * 16 + 7
    );

    // Initialize realistic First-Person Ragdoll Camera quaternion seamlessly from live eye orientation
    // and impart directional impact torque (head whips backward on frontal hit, rolls sideways on flank hit!)
    if (this.ragdollBlend < 0.25) {
      this.ragdollQuat.setFromEuler(new THREE.Euler(this.pitch, this.yaw, 0, 'YXZ'));
    }
    const launchDir = launchVelocity.clone().normalize();
    const fwd = this.getCameraForward();
    const rgt = this.getCameraRight();
    const frontFactor = -launchDir.dot(fwd); // > 0 when blasted backwards
    const sideFactor = launchDir.dot(rgt); // > 0 when blasted rightwards
    const torqueMag = heavy ? 6.8 : 4.6;
    const pitchImpulse = (Math.abs(frontFactor) > 0.25 ? Math.sign(frontFactor) : 1) * torqueMag * (0.72 + Math.random() * 0.38);
    const rollImpulse = (Math.abs(sideFactor) > 0.2 ? -Math.sign(sideFactor) : Math.random() < 0.5 ? 1 : -1) * torqueMag * (0.62 + Math.random() * 0.42);
    const yawImpulse = (Math.random() - 0.5) * torqueMag * 0.55;
    this.ragdollAngVel.set(pitchImpulse, yawImpulse, rollImpulse);
    this.ragdollBlend = 1.0;

    this.hooks.onCameraShake(heavy ? 1.75 : 0.85);
    this.hooks.onChroma(heavy ? 1.65 : 0.85);
    this.hooks.onFlash(heavy ? 0.36 : 0.16);
  }

  /** Returns true if an enemy projectile or beam is about to strike the player right as Boogie Woogie claps. */
  public isThreatNearForPerfectClap(): boolean {
    return this.perfectDodgeCooldown <= 0 && this.checkPerfectDodgeThreat();
  }

  /** Grants Perfect Clap rewards (Instant Overcharge + Mana restore + Rank counter). */
  public triggerPerfectClapReward(manaBonus: number): void {
    this.perfectDodgeTimer = 3.4;
    this.perfectDodgeCooldown = 1.25;
    this.mana = Math.min(this.maxMana, this.mana + manaBonus);
    this.perfectDodgeCount++;
    this.energyStripFlash = 1.0;
    this.audio.playPerfectDodge();
    this.hooks.onPerfectDodge(this.pos.clone());
  }

  /**
   * Executes the Player's side of a Boogie Woogie (`Fugi Yūgi`) instantaneous spatial swap!
   * Safely resolves arena clearance, breaks aerial ragdoll launch, empowers Cleave Overcharge,
   * and pivots camera bearing onto `lookAtPos` so the player immediately faces the Boss's blindspot!
   */
  public applyBoogieSwap(newPos: THREE.Vector3, lookAtPos: THREE.Vector3 | null): void {
    const safeY = Math.max(1.35, newPos.y);
    this.pos.set(newPos.x, safeY, newPos.z);
    this.world.resolveSphereCollision(this.pos, this.vel, this.radius, new THREE.Vector3());
    if (this.pos.y > 9.5) {
      this.movementMode = 'flight';
      this.isGrounded = false;
    }
    if (this.launchTimer > 0) {
      this.launchTimer = 0;
      this.pendingLaunchVel = null;
      this.ragdollBlend = 0;
      this.vel.multiplyScalar(0.35);
    } else {
      this.vel.multiplyScalar(0.45);
    }
    this.hurtInvuln = Math.max(this.hurtInvuln, 0.36);
    this.blinkCleaveBoostTimer = Math.max(this.blinkCleaveBoostTimer, 1.65);
    this.fpRightRecoil = Math.max(this.fpRightRecoil, 0.58);

    if (lookAtPos) {
      const toTarget = lookAtPos.clone().sub(this.pos);
      if (toTarget.lengthSq() > 0.25) {
        toTarget.normalize();
        this.yaw = Math.atan2(-toTarget.x, -toTarget.z);
        this.pitch = Math.asin(THREE.MathUtils.clamp(toTarget.y, -0.82, 0.82));
      }
    }
  }

  /**
   * Section 2.1: Checks if any hostile Boss bolt or beam is critically close on the frame DASH is pressed.
   */
  private checkPerfectDodgeThreat(): boolean {
    if (this.projectiles.areBossProjectilesFrozen) return false;
    for (const b of this.projectiles.bolts) {
      if (!b.active || b.team !== 'boss' || b.dispersed || this.projectiles.isBoltTimeFrozen(b)) continue;
      const threshold = b.heavyOrb ? 20.0 : 12.0;
      const dist = b.pos.distanceTo(this.pos);
      if (dist <= threshold) {
        return true;
      }
    }

    for (const bm of this.projectiles.beams) {
      if (!bm.active || bm.team !== 'boss' || bm.inClash || this.projectiles.isBeamTimeFrozen(bm)) continue;
      const toP = this.pos.clone().sub(bm.origin);
      const proj = THREE.MathUtils.clamp(toP.dot(bm.dir), 0, bm.length);
      const closest = bm.origin.clone().addScaledVector(bm.dir, proj);
      if (closest.distanceTo(this.pos) <= bm.radius + 8.0) {
        return true;
      }
    }
    return false;
  }

  /**
   * Section 2.2: Handles Player reaction when a Mid-Air Beam Clash finishes!
   */
  public onBeamClashOutcome(
    outcome: 'player_win' | 'boss_win' | 'draw',
    clashPoint: THREE.Vector3,
    bossPos: THREE.Vector3,
    sandbox: SandboxConfig
  ): void {
    const awayFromBoss = this.pos.clone().sub(bossPos);
    if (awayFromBoss.lengthSq() < 0.01) awayFromBoss.set(0, 0, 1);
    awayFromBoss.normalize();
    if (this.isInfinityActive()) {
      // No clash outcome—including a draw recoil or a boss-win launch—can move
      // or damage the player while the veil is active.
      this.infinityVeil!.nullifyAt(clashPoint.clone(), awayFromBoss.clone().negate());
      return;
    }
    if (this.isStarScutumActive()) {
      this.starMagic!.syncScutum(this.pos, this.getCameraForward());
      this.starMagic!.absorbHit(clashPoint.clone(), outcome === 'boss_win' ? 30 : 14);
      return;
    }

    if (outcome === 'player_win') {
      this.mana = Math.min(this.maxMana, this.mana + 25);
      this.energyStripFlash = 1.0;
      this.vel.copy(awayFromBoss).multiplyScalar(28);
      this.hurtInvuln = Math.max(this.hurtInvuln, 0.5);
    } else if (outcome === 'boss_win') {
      const n = awayFromBoss.clone().negate();
      this.hexShields.spawnCluster(this.pos.clone().addScaledVector(n, 3.6), n, {
        team: 'player',
        scale: 4.8,
        duration: 0.45,
        shatter: true,
        sparkCount: 24,
      });
      this.audio.playShieldBreak();
      this.explosions.spawn(this.pos, 13.0, 1.05, 'energy_clash');
      this.hooks.onImpactFrame('halftone', 0.175, this.pos);
      this.hooks.onHitstop(0.145);
      const launchVel = awayFromBoss.multiplyScalar(175);
      launchVel.y = Math.min(launchVel.y, -18);
      this.launchPlayer(24 * this.bossAttackDamageMult, launchVel, 1.45, true, sandbox, true);
    } else {
      // Neutral mid-air draw: dramatic recoil pushback without heavy damage
      this.explosions.spawn(clashPoint, 10.5, 0.92, 'energy_clash');
      this.vel.copy(awayFromBoss).multiplyScalar(58).add(new THREE.Vector3(0, 10, 0));
      this.hooks.onCameraShake(1.1);
      this.hooks.onFlash(0.28);
    }
  }
}
