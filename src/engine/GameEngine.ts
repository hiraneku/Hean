import * as THREE from 'three';
import type {
  ArenaTheme,
  EpicNotice,
  EpicNoticeTone,
  GraphicsQuality,
  HudState,
  ImpactFrameStyle,
  SandboxConfig,
} from '../types/game';
import { detectTouchDevice, InputManager } from './InputManager';
import { AudioSystem } from './AudioSystem';
import { PostProcessor } from './PostProcessor';
import { constrainCameraBoom } from './CameraBoom';
import { ArenaWorld } from '../world/ArenaWorld';
import { DestructionSystem } from '../world/DestructionSystem';
import { MonolithSlicer } from '../world/MonolithSlicer';
import { HexShieldSystem } from '../vfx/HexShieldSystem';
import { InfinityVeilSystem } from '../vfx/InfinityVeilSystem.ts';
import { isDefenseId, type DefenseId } from '../defense/DefenseCatalog.ts';
import { ExplosionSystem } from '../vfx/ExplosionSystem';
import { SonicBoomSystem } from '../vfx/SonicBoom';
import { DismantleSlashVFX } from '../vfx/DismantleSlashVFX';
import { CleaveVFX } from '../vfx/CleaveVFX';
import { FugaVFX } from '../vfx/FugaVFX';
import { WorldCuttingSlashVFX } from '../vfx/WorldCuttingSlashVFX';
import { ArcaneBlinkVFX } from '../vfx/ArcaneBlinkVFX';
import { RctDomainAmpVFX } from '../vfx/RctDomainAmpVFX';
import { CursedAirStepVFX } from '../vfx/CursedAirStepVFX';
import { MalevolentShrineVFX } from '../vfx/MalevolentShrineVFX';
import { EnkiduVFX } from '../vfx/EnkiduVFX';
import { Enkidu } from '../combat/Enkidu';
import { CursedSpeech, canSpeechBreak, type SpeechAim, type SpeechRay, type SpeechRedirect } from '../combat/CursedSpeech';
import type { SpeechTurnProbe } from '../combat/SpeechProjectile';
import { CursedSpeechVFX } from '../vfx/CursedSpeechVFX';
import { CURSED_SPEECH, SPEECH_COMMANDS, isBossWord, type SpeechCommand, type SpeechSlam } from '../spells/CursedSpeechConfig';
import { Ea, eaBossPulse, type EaBearing, type EaBeamFrame } from '../combat/Ea';
import { clipEaPath, eaContactBearing, lockEaPath, type EaPath } from '../combat/EaSweep';
import { EA, EA_PATTERN, EA_TIMES, eaBeamPower, eaEase, eaPatternHalfSpan, eaRadius, eaRotor, type EaPhase } from '../spells/EaConfig';
import { EaVFX } from '../vfx/EaVFX';
import { aimEaAt, eaShot, poseEa } from '../vfx/EaPose';
import { BoogieWoogie } from '../combat/BoogieWoogie';
import { BOOGIE_WOOGIE, type BoogieTargetCandidate, type BoogieTrapZone } from '../spells/BoogieWoogieConfig';
import { BoogieWoogieVFX } from '../vfx/BoogieWoogieVFX';
import { ProjectileSystem } from '../combat/ProjectileSystem';
import type { FlightTarget } from '../combat/HomingFlight';
import { FUGA_WALL_REACH, resolveFugaImpact } from '../combat/FugaFlight';
import { targetInSight } from '../combat/TargetSight';
import type { DelugeSwordImpact } from '../combat/DelugeSwordFall';
import { DELUGE_FINALE } from '../spells/gateOfBabylon/RoyalDelugePlan';
import {
  PlayerController,
  type CleaveCastPayload,
  type DismantleCastPayload,
  type FugaCastPayload,
  type WorldCuttingSlashPayload,
} from '../combat/PlayerController';
import { BossAI } from '../combat/BossAI';
import { GrimoireManager } from '../spells/GrimoireManager';
import { getSpellBehavior, hasSpellBehavior } from '../spells/SpellBehavior.ts';
import type { SpellBehavior } from '../spells/SpellBehavior.ts';
import { JugonDeck, jugonRepeat } from '../spells/JugonDeck';
import { DECK_ORDER } from '../spells/SpellTypes.ts';
import type { DeckId } from '../spells/SpellTypes';
import { LimitlessSystem } from '../combat/LimitlessSystem';
import { LimitlessVFX } from '../vfx/LimitlessVFX';
import { StarMagicSystem } from '../combat/StarMagicSystem';
import { StarMagicVFX } from '../vfx/StarMagicVFX';

const SPEECH_UP = new THREE.Vector3(0, 1, 0);
const SPEECH_DOWN = new THREE.Vector3(0, -1, 0);
const NO_SPEECH_TURN: SpeechTurnProbe = () => null;
const LIMITLESS_SLOTS = ['primary', 'heavy', 'signature'] as const;

export class GameEngine {
  private readonly bossFlight: FlightTarget;
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private post: PostProcessor;

  public readonly input: InputManager;
  public readonly audio: AudioSystem;
  public readonly grimoire: GrimoireManager;
  public readonly jugonDeck = new JugonDeck();
  private world: ArenaWorld;
  private destruction: DestructionSystem;
  private monolithSlicer: MonolithSlicer;
  private hexShields: HexShieldSystem;
  private readonly infinityVeil: InfinityVeilSystem;
  private activeDefense: DefenseId = 'hex_aegis';
  private defenseListeners = new Set<(id: DefenseId) => void>();
  private explosions: ExplosionSystem;
  private sonicBooms: SonicBoomSystem;
  private dismantleVfx: DismantleSlashVFX;
  private cleaveVfx: CleaveVFX;
  private fugaVfx: FugaVFX;
  private worldCuttingSlashVfx: WorldCuttingSlashVFX;
  private blinkVfx: ArcaneBlinkVFX;
  private rctAmpVfx: RctDomainAmpVFX;
  private airStepVfx: CursedAirStepVFX;
  private shrineVfx: MalevolentShrineVFX;
  private readonly enkiduVfx: EnkiduVFX;
  private readonly enkidu: Enkidu;
  private readonly speech = new CursedSpeech();
  private readonly speechVfx: CursedSpeechVFX;
  private readonly speechRay: SpeechRay = (origin, dir, length) => this.world.raycast(origin, dir, length);
  private jugonCastCommands: SpeechCommand[] = [];
  private readonly ea = new Ea();
  private readonly eaVfx: EaVFX;
  private readonly boogie = new BoogieWoogie();
  private readonly boogieVfx: BoogieWoogieVFX;
  private shrineDustStacks = 0;
  private shrineBossTickTimer = 0;
  private shrineMonolithTickTimer = 0;
  private shrineInterceptTimer = 0;
  private shrineSlowMoTimer = 0;
  private shrineAftershockTimer = 0;
  private projectiles: ProjectileSystem;
  private player: PlayerController;
  private boss: BossAI;
  private limitlessVfx: LimitlessVFX;
  private starMagicVfx: StarMagicVFX;
  public readonly starMagic: StarMagicSystem;
  public readonly limitless: LimitlessSystem;

  public readonly isMobile: boolean;

  public sandbox: SandboxConfig;

  private rafId = 0;
  private lastTime = 0;
  private hitstopTimer = 0;
  private perfectDodgeSlowTimer = 0;
  private limitlessSlowMoTimer = 0;
  private limitlessSlowMoScale = .34;
  private readonly lensPoint = new THREE.Vector3();
  private readonly lensEdge = new THREE.Vector3();
  private readonly lensDir = new THREE.Vector3();
  private readonly lensRight = new THREE.Vector3();
  private blinkFovPunch = 0;
  private cameraShake = 0;
  /** Priority layer: small gate spam must never out-shake a boss hit. */
  private cameraShakeImpact = 0;
  private effectShakeScale = 1;
  private effectFlashScale = 1;
  private effectFovScale = 1;
  private currentFov = 72;
  private currentCamPos = new THREE.Vector3(0, 12, 70);
  private currentLookTarget = new THREE.Vector3(0, 12, 0);
  private currentCamDist = 22;
  private fpCurrentRoll = 0;
  private eaCameraPitch = 0;
  private eaShoulder = 1;
  private eaShoulderTarget = 1;
  private eaShoulderTimer = 0;
  private fpBobTime = 0;
  private readonly fpBaseQuat = new THREE.Quaternion();
  private readonly fpShakeQuat = new THREE.Quaternion();
  private readonly fpRagdollQuat = new THREE.Quaternion();
  private readonly fpEulerTmp = new THREE.Euler(0, 0, 0, 'YXZ');
  // Per-frame camera scratch vectors: the camera runs every frame, so it must
  // not hand the GC a new dozen Vector3s at 60-120 fps.
  private readonly fpEyePos = new THREE.Vector3();
  private readonly fpFinalPos = new THREE.Vector3();
  private readonly camForward = new THREE.Vector3();
  private readonly camRight = new THREE.Vector3();
  private readonly camPivot = new THREE.Vector3();
  private readonly camBackDir = new THREE.Vector3();
  private readonly camFinalPos = new THREE.Vector3();
  // Ea shoulder camera scratch: the 2-3 cost candidates run every 200 ms and
  // used to clone a dozen vectors each time.
  private readonly eaHeading = new THREE.Vector3();
  private readonly eaEye = new THREE.Vector3();
  private readonly eaLook = new THREE.Vector3();
  private readonly eaLead = new THREE.Vector3();
  private readonly eaAimPoint = new THREE.Vector3();
  private readonly eaDesired = new THREE.Vector3();
  private readonly eaProbe = new THREE.Vector3();
  private readonly eaOcclusionDir = new THREE.Vector3();
  private readonly eaRelicProbe = new THREE.Vector3();
  private readonly prevFreezeCenter = new THREE.Vector3();
  private readonly speechOffset = new THREE.Vector3();
  private readonly speechRight = new THREE.Vector3();
  private hadFreezeZone = false;
  private resizeRaf = 0;
  private viewportWidth = 0;
  private viewportHeight = 0;
  private viewportDpr = 0;
  private matchStatus: 'playing' | 'victory' | 'defeat' = 'playing';
  private duelTime = 0;
  private beamClashWins = 0;
  private demoOrbitTime = 0;

  // Stage 10 (D3): Minimalist Anime Epic Moment Notification state
  private epicNotice: EpicNotice | null = null;
  private epicNoticeTimer = 0;
  private epicNoticeSeq = 0;

  // FPS measurement
  private fpsFrames = 0;
  private fpsAccum = 0;
  private currentFps = 60;

  private onHudUpdate?: (state: HudState) => void;
  private onLockChange?: (locked: boolean) => void;

  constructor(
    container: HTMLElement,
    onHudUpdate?: (state: HudState) => void,
    onLockChange?: (locked: boolean) => void
  ) {
    this.onHudUpdate = onHudUpdate;
    this.onLockChange = onLockChange;
    this.isMobile = detectTouchDevice();

    this.sandbox = {
      autoDefense: true,
      infiniteMana: false,
      godMode: false,
      bossActive: true,
      bossDifficulty: 'normal',
      arenaTheme: 'daylight',
      graphicsQuality: this.isMobile ? 'balanced' : 'high',
      cameraSensitivity: 1.0,
      baseFov: 74,
      impactFrames: true,
      slowMo: false,
      targetLock: this.isMobile, // Auto-enabled on HP for effortless 3D aerial dogfights!
      firstPerson: false,
      ragdollCamera: true,
      showTouchControls: this.isMobile,
      effectIntensity: { cameraShake: 1, screenFlash: 1, fovPunch: 1 },
      showGateDebug: false,
    };

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    this.renderer = new THREE.WebGLRenderer({
      antialias: false,
      stencil: false,
      powerPreference: 'high-performance',
    });
    this.renderer.setSize(width, height);
    // Single source of truth for DPR caps (see getEffectiveDpr): HP Balanced
    // is capped at 1.05 to cut fill-rate for stable 55-60 FPS.
    this.renderer.localClippingEnabled = true; // Gate relics emerge through individual aperture planes.
    this.renderer.setPixelRatio(this.getEffectiveDpr(this.sandbox.graphicsQuality));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = this.isMobile ? THREE.PCFShadowMap : THREE.PCFSoftShadowMap;
    this.renderer.autoClear = false;
    container.appendChild(this.renderer.domElement);

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(72, width / height, 0.3, 3200);

    this.post = new PostProcessor(
      this.renderer,
      Math.floor(width * this.renderer.getPixelRatio()),
      Math.floor(height * this.renderer.getPixelRatio()),
      this.isMobile
    );

    this.audio = new AudioSystem();
    this.grimoire = new GrimoireManager();
    this.input = new InputManager(this.renderer.domElement, (locked) => {
      if (locked) this.audio.unlock();
      this.onLockChange?.(locked);
    });

    this.world = new ArenaWorld(this.scene, this.isMobile);
    this.destruction = new DestructionSystem(this.scene);
    this.monolithSlicer = new MonolithSlicer(this.scene, this.destruction, this.audio);
    this.hexShields = new HexShieldSystem(this.scene);
    this.infinityVeil = new InfinityVeilSystem(this.scene);
    this.explosions = new ExplosionSystem(this.scene);
    this.sonicBooms = new SonicBoomSystem(this.scene);
    this.dismantleVfx = new DismantleSlashVFX(this.scene);
    this.cleaveVfx = new CleaveVFX(this.scene, this.isMobile);
    this.fugaVfx = new FugaVFX(this.scene, this.isMobile);
    this.worldCuttingSlashVfx = new WorldCuttingSlashVFX(this.scene, this.isMobile);
    this.blinkVfx = new ArcaneBlinkVFX(this.scene);
    this.rctAmpVfx = new RctDomainAmpVFX(this.scene);
    this.airStepVfx = new CursedAirStepVFX(this.scene);
    this.shrineVfx = new MalevolentShrineVFX(this.scene);
    this.enkiduVfx = new EnkiduVFX(this.scene);
    this.speechVfx = new CursedSpeechVFX(this.scene);
    this.eaVfx = new EaVFX(this.scene, this.world.arenaHalfSize);
    this.boogieVfx = new BoogieWoogieVFX(this.scene);

    this.projectiles = new ProjectileSystem(
      this.scene,
      this.world,
      this.destruction,
      this.explosions,
      this.audio,
      (pos, _normal, _scale, massive) => {
        if (massive) {
          this.triggerImpactFrame('halftone', 0.085, pos);
          this.triggerHitstop(0.055);
          this.addCameraShake(1.1);
          this.post.addFlash(0.26);
        }
      },
      this.hexShields,
      this.infinityVeil
    );
    this.projectiles.onPlayerBoltHitObstacle = (obs, point) => {
      this.boogie.imbueObstacle(obs, point);
    };

    this.player = new PlayerController(
      this.scene,
      this.world,
      this.destruction,
      this.audio,
      this.hexShields,
      this.sonicBooms,
      this.explosions,
      this.projectiles,
      this.grimoire,
      {
        onCameraShake: (a, priority) => this.addCameraShake(a, priority),
        onFovPunch: (degrees) => {
          this.blinkFovPunch = Math.max(this.blinkFovPunch, degrees * this.effectFovScale);
        },
        onImpactFrame: (style, dur, pos) => this.triggerImpactFrame(style, dur, pos),
        onHitstop: (dur) => this.triggerHitstop(dur),
        onChroma: (a) => this.post.addChromaPunch(a),
        onFlash: (a) => this.post.addFlash(a * this.effectFlashScale),
        onImpactDust: (a) => this.post.addImpactDust(a),
        onPerfectDodge: () => {
          this.perfectDodgeSlowTimer = 0.38;
        },
        onEpicNotice: (text, tone) => this.pushEpicNotice(text, tone),
        onDismantlePreview: (vis, pos, fwd, normal, charge, over) => {
          this.dismantleVfx.setChargePreview(vis, pos, fwd, normal, charge, over);
        },
        onExecuteDismantle: (payload) => this.executeDismantle(payload),
        onExecuteCleave: (payload) => this.executeCleave(payload),
        onFugaBowDraw: (vis, pos, fwd, prog, fp, dt) => {
          this.fugaVfx.setBowDraw(vis, pos, fwd, prog, fp, dt);
        },
        onExecuteFuga: (payload) => this.executeFuga(payload),
        onToggleEnkidu: (camera, canActivate) => {
          if (this.enkidu.deactivate()) return false; // only a new cast costs mana
          return canActivate && this.enkidu.tryCast(this.player.pos, camera, this.boss.getEnkiduLeadVelocity(this.sandbox.bossActive));
        },
        onWcsChant: (vis, pos, fwd, norm, prog, fp, dt) => {
          this.worldCuttingSlashVfx.setChantState(vis, pos, fwd, norm, prog, fp, dt);
        },
        onExecuteWorldCuttingSlash: (payload) => this.executeWorldCuttingSlash(payload),
        onBlinkPreview: (vis, origin, target, mode) => {
          this.blinkVfx.setBeaconPreview(vis, origin, target, mode, this.camera.position);
        },
        onExecuteBlinkWarp: (origin, dest, yaw, mode) => {
          this.blinkVfx.spawnWarp(origin, dest, yaw, mode);
          this.post.triggerBlinkWarp();
          this.blinkFovPunch = mode === 'ambush' ? 24 : 20;
          // Elastic zip camera: let 3rd-person camera visibly streak past the 5-ghost afterimage chain!
          this.currentCamPos.lerp(dest, 0.34);
        },
        onRctHealBurst: (originPos, isMajor) => {
          this.rctAmpVfx.spawnRctHealBurst(originPos, isMajor);
        },
        onDomainAmpState: (active, anchorPos, isFp, inPerfect, zoneActive, rctHotActive, dt) => {
          this.rctAmpVfx.setDomainAmplification(active, anchorPos, isFp, inPerfect, dt);
          this.rctAmpVfx.emitPassiveAuras(anchorPos, zoneActive, rctHotActive, isFp, dt);
          this.post.setDomainAmpTint(active ? (inPerfect ? 0.95 : 0.65) : 0);
          this.post.setZoneAuraTint(zoneActive ? 0.82 : 0);
        },
        onDomainAmpAbsorb: (impactPos, playerPos) => {
          this.rctAmpVfx.triggerDomainAmpAbsorb(impactPos, playerPos);
        },
        onBlackFlashCounter: (originPos, absorbCount) => {
          this.executeBlackFlashCounter(originPos, absorbCount);
        },
        onAirStepBurst: (originPos, launchDir, yaw, isBossChase, chainStage) => {
          this.airStepVfx.spawnAirStepBurst(originPos, launchDir, yaw, isBossChase, chainStage);
          const fovBoost = chainStage === 3 ? 28 : chainStage === 2 ? 21 : isBossChase ? 18 : 15;
          this.blinkFovPunch = Math.max(this.blinkFovPunch, fovBoost);
          this.post.addChromaPunch(chainStage === 3 ? 1.65 : chainStage === 2 ? 1.15 : 0.72);
          this.post.addFlash(chainStage === 3 ? 0.24 : chainStage === 2 ? 0.14 : 0.08);
          if (chainStage === 3) {
            this.triggerHitstop(0.055);
          }
        },
        onAirStepWakeRing: (pos, dir, chainStage) => {
          this.airStepVfx.spawnSonicWakeRing(pos, dir, chainStage);
        },
        onAirStepChainSlash: (originPos, aimDir, planeNormal, chainStage) => {
          this.executeAirStepChainSlash(originPos, aimDir, planeNormal, chainStage);
        },
        onChainsawState: (active, anchorPos, fwd, rgt, up, isFp, overdrive, dt) => {
          this.airStepVfx.setChainsawState(active, anchorPos, fwd, rgt, up, isFp, overdrive, dt);
        },
        onChainsawShredProjectile: (impactPos) => {
          this.shrineDustStacks = Math.min(5, this.shrineDustStacks + 1);
          this.airStepVfx.spawnChainsawShred(impactPos, false);
          this.post.addChromaPunch(0.32);
        },
        onChainsawMonolithGraze: (hitPos, hitNormal) => {
          this.airStepVfx.spawnChainsawShred(hitPos, false);
          this.cleaveVfx.spawnCubeShatter(hitPos, hitNormal, false, 8);
          this.audio.playChainsawShred(false);
          this.addCameraShake(0.22);
        },
        onChainsawBossDriveBy: (hitPos, slashDir) => {
          if (this.boss.isDefeated()) return;
          const res = this.boss.takeCleaveHit(55, slashDir, true, true);
          if (res.hit) {
            this.shrineDustStacks = Math.min(5, this.shrineDustStacks + 1);
            this.airStepVfx.spawnChainsawShred(hitPos, true);
            this.cleaveVfx.spawnMalevolentSlashBurst(hitPos, 20.5, true, 7);
            this.audio.playChainsawShred(true);
            this.addCameraShake(res.staggered ? 1.15 : 0.75);
            this.post.addChromaPunch(1.05);
            this.post.addFlash(0.16);
            this.triggerHitstop(res.staggered ? 0.07 : 0.04);
            this.pushEpicNotice(
              res.staggered ? '「解の鎖鋸」 CHAINSAW STAGGER BREAK!' : '「解の鎖鋸」 CHAINSAW SHRED BARRAGE!',
              'crimson',
              1.45
            );
          }
        },
        onShrineRitualStart: () => {
          this.shrineSlowMoTimer = 0.56;
        },
        onShrineRitualState: (active, anchorPos, fwd, prog, isFp, rawDt) => {
          this.shrineVfx.setRitualState(active, anchorPos, fwd, prog, isFp, rawDt);
          this.post.setShrineRitualTint(active ? prog : 0);
        },
        onExecuteMalevolentShrine: (anchorPos, facingYaw) => {
          this.executeMalevolentShrine(anchorPos, facingYaw);
        },
        onDelugeSwordAirHit: point => {
          if (!this.boss.takeDelugeSwordAirHit(point)) return;
          if (this.sandbox.impactFrames) this.post.triggerDelugeImpact('air', point, this.camera, this.effectFlashScale);
          const near = 1 - THREE.MathUtils.smoothstep(point.distanceTo(this.player.pos), 30, 230);
          this.addCameraShake(.96 * near, 'impact');
        },
        onDelugeSwordImpact: impact => this.resolveDelugeSwordImpact(impact),
        onEvokeRoyalTreasure: (worldPos, direction) => {
          // A rare seal, local to the aperture. Save freeze frames for confirmed breaks / marks.
          this.projectiles.spawnRoyalImpact(worldPos, direction.clone().negate(), 0.78, 'royal');
        },
        onLimitlessBlue: (payload) => this.limitless.tryBlue(payload),
        onLimitlessRedFire: (payload) => this.limitless.tryRed(payload),
        canLimitlessRed: () => this.limitless.canStartRed(),
        onLimitlessRedCharge: (visible, anchorPos, direction, ratio, _fp, dt) => {
          this.limitless.updateRedCharge(visible ? anchorPos : null, direction, ratio, this.camera, dt, this.player.limitlessAimPoint);
        },
        onLimitlessPurple: (payload) => this.limitless.tryPurple(payload),
        onStarPrimary: (payload) => this.starMagic.tryPrimary(payload),
        canStarHasta: (atrum) => this.starMagic.canStartHasta(atrum),
        onStarHastaReject: (atrum) => this.starMagic.rejectHasta(atrum),
        onStarHastaCharge: (visible, ratio, atrum, aimPoint) => {
          this.starMagic.updateHastaCharge(visible, ratio, atrum, aimPoint);
        },
        onStarHastaFire: (payload) => this.starMagic.tryHasta(payload),
        canStarFlagellum: (atrum) => this.starMagic.canFlagellum(atrum),
        onStarFlagellumReject: (atrum) => this.starMagic.rejectFlagellum(atrum),
        onStarFlagellumCharge: (visible, ratio, atrum, aimPoint) => {
          this.starMagic.updateFlagellumCharge(visible, ratio, atrum, aimPoint);
        },
        onStarFlagellum: (payload) => this.starMagic.tryFlagellum(payload),
        onStarFlagellumSnap: () => this.starMagic.snapFlagellumEarly(),
        onStarConjunction: (payload) => this.starMagic.tryConjunction(payload),
        onStarConjunctionChannel: (visible, ratio, playerPos, aimPoint) => {
          this.starMagic.updateConjunctionChannel(visible, ratio, playerPos, aimPoint);
        },
      },
      this.infinityVeil
    );

    this.boss = new BossAI(
      this.scene,
      this.world,
      this.destruction,
      this.audio,
      this.hexShields,
      this.explosions,
      this.projectiles,
      {
        onRoyalTreasuryHit: () => this.player.registerTreasuryHit(),
        onCameraShake: (a) => this.addCameraShake(a),
        onImpactFrame: (style, dur, pos) => this.triggerImpactFrame(style, dur, pos),
        onHitstop: (dur) => this.triggerHitstop(dur),
        onEnkiduImpact: (point, direction) => this.enkidu.breakOnImpact(point, direction),
        onSpeechSlam: (word, point, normal, power) => this.resolveSpeechSlam(word, point, normal, power),
        onFlash: (a) => this.post.addFlash(a * this.effectFlashScale),
        onEpicNotice: (text, tone) => this.pushEpicNotice(text, tone),
      }
    );

    this.enkidu = new Enkidu(this.world, this.boss, (cue, point, rank, cast) => {
      this.enkiduVfx.cue(cue, point, cast);
      const offset = point.clone().sub(this.camera.position);
      const distance = offset.length();
      const right = new THREE.Vector3().setFromMatrixColumn(this.camera.matrixWorld, 0);
      const pan = distance > 0 ? offset.dot(right) / distance : 0;
      this.audio.playEnkidu(cue, pan, 1 / (1 + distance * .007), rank);
    });
    this.bossFlight = { pos: new THREE.Vector3(), vel: new THREE.Vector3(), radius: this.boss.radius };
    this.limitlessVfx = new LimitlessVFX(this.scene, this.isMobile);
    this.limitless = new LimitlessSystem(
      this.world, this.projectiles, this.destruction, this.boss, this.limitlessVfx, this.audio,
      {
        onNotice: (text, tone, seconds) => this.pushEpicNotice(text, tone, seconds),
        onImpactFrame: (style, dur, pos) => this.triggerImpactFrame(style, dur, pos),
        onHitstop: (dur) => this.triggerHitstop(dur),
        onCameraShake: (amount) => this.addCameraShake(amount),
        onChroma: (amount) => this.post.addChromaPunch(amount),
        onFlash: (amount) => this.post.addFlash(amount * this.effectFlashScale),
        onFovPunch: (degrees) => {
          this.blinkFovPunch = Math.max(this.blinkFovPunch, degrees * this.effectFovScale);
        },
        onSlowMo: (seconds, scale) => {
          this.limitlessSlowMoTimer = Math.max(this.limitlessSlowMoTimer, seconds);
          this.limitlessSlowMoScale = scale;
        },
        onSpendMana: (amount) => this.player.trySpendLimitlessMana(amount, this.sandbox),
      },
    );
    this.starMagicVfx = new StarMagicVFX(this.scene, this.isMobile);
    this.starMagic = new StarMagicSystem(
      this.world, this.projectiles, this.destruction, this.boss, this.starMagicVfx, this.audio,
      {
        onNotice: (text, tone, seconds) => this.pushEpicNotice(text, tone, seconds),
        onImpactFrame: (style, dur, pos) => this.triggerImpactFrame(style, dur, pos),
        onHitstop: (dur) => this.triggerHitstop(dur),
        onCameraShake: (amount) => this.addCameraShake(amount),
        onChroma: (amount) => this.post.addChromaPunch(amount),
        onFlash: (amount) => this.post.addFlash(amount * this.effectFlashScale),
        onFovPunch: (degrees) => {
          this.blinkFovPunch = Math.max(this.blinkFovPunch, degrees * this.effectFovScale);
        },
        onSlowMo: (seconds, scale) => {
          this.limitlessSlowMoTimer = Math.max(this.limitlessSlowMoTimer, seconds);
          this.limitlessSlowMoScale = scale;
        },
        onStarIdleMana: (amount) => this.player.grantMana(amount),
        onConjunctionArrive: (arrival) => {
          this.player.executeConjunctionArrival(
            arrival.dest, arrival.starPos, arrival.starIndex, arrival.chainCount,
            arrival.bossPos, arrival.bossAlive,
          );
        },
      },
    );
    this.player.setStarMagicSystem(this.starMagic);
    this.projectiles.bossTarget = () => this.matchStatus === 'playing' && !this.boss.isDefeated() ? this.boss : null;
    this.projectiles.aegisFunnelTargets = () =>
      this.matchStatus === 'playing' ? this.boss.collectAegisCounterFunnels() : [];
    this.projectiles.resolvePlayerContact = (bolt, end, wallDistance, stepStart, stepEnd) => {
      if (this.matchStatus !== 'playing') return null;
      const center = stepStart > 0 ? this.bossFlight.pos.clone().lerp(this.boss.pos, stepStart) : this.bossFlight.pos;
      const endCenter = stepEnd < 1 ? this.bossFlight.pos.clone().lerp(this.boss.pos, stepEnd) : this.boss.pos;
      return this.boss.resolvePlayerBoltSweep(bolt, end, wallDistance, center, endCenter);
    };

    this.resetMatch();
    this.setGraphicsQuality(this.sandbox.graphicsQuality);
    this.setCameraSensitivity(this.sandbox.cameraSensitivity);
    window.addEventListener('resize', this.handleResize);
    this.lastTime = performance.now();
    this.rafId = requestAnimationFrame(this.loop);
  }

  public startPlay(): void {
    this.audio.unlock();
    this.input.startSession(this.input.isTouchMode || this.sandbox.showTouchControls);
  }

  public pausePlay(): void {
    this.input.pauseSession();
    this.audio.setEaLoop(null);
    this.audio.setLimitlessBlueLoop(false, 0);
  }

  public resetMatch(): void {
    this.input.clearHeavyPress();
    this.matchStatus = 'playing';
    this.duelTime = 0;
    this.beamClashWins = 0;
    this.hitstopTimer = 0;
    this.perfectDodgeSlowTimer = 0;
    this.limitlessSlowMoTimer = 0;
    this.cameraShake = 0;
    this.cameraShakeImpact = 0;
    this.epicNotice = null;
    this.epicNoticeTimer = 0;
    this.monolithSlicer.reset(this.world.obstacles);
    this.dismantleVfx.reset();
    this.cleaveVfx.reset();
    this.fugaVfx.reset();
    this.worldCuttingSlashVfx.reset();
    this.blinkVfx.reset();
    this.rctAmpVfx.reset();
    this.airStepVfx.reset();
    this.shrineVfx.reset();
    this.limitless.reset();
    this.starMagic.reset();
    this.post.clearGravityLens();
    this.audio.setLimitlessBlueLoop(false, 0);
    this.enkidu.reset();
    this.enkiduVfx.reset();
    this.speech.reset();
    this.speechVfx.reset();
    this.post.setSpeechLens(null, this.camera);
    this.ea.reset();
    this.eaVfx.reset();
    this.boogie.reset();
    this.boogieVfx.reset();
    this.audio.setEaLoop(null);
    this.post.setEaGrade(0, true);
    this.world.setEaSky(0, null, 0);
    this.eaCameraPitch = 0;
    this.eaShoulder = this.eaShoulderTarget = 1;
    this.eaShoulderTimer = 0;
    this.shrineDustStacks = 0;
    this.shrineBossTickTimer = 0;
    this.shrineMonolithTickTimer = 0;
    this.shrineInterceptTimer = 0;
    this.shrineSlowMoTimer = 0;
    this.shrineAftershockTimer = 0;
    this.blinkFovPunch = 0;
    this.post.setBlinkAimTint(0);
    this.post.setWcsChantTint(0);
    this.post.setZoneAuraTint(0);
    this.post.setDomainAmpTint(0);
    this.post.setShrineDomainTint(0);
    this.post.setShrineRitualTint(0);
    this.post.clearDelugeImpact();
    this.post.clearSpeechImpact();
    this.world.resetBreakables();
    this.destruction.reset();
    this.hexShields.reset();
    this.infinityVeil.reset();
    this.explosions.reset();
    this.sonicBooms.reset();
    this.projectiles.reset();
    this.player.reset();
    this.boss.reset();
    // Keep the selected defense across a rematch, but rebuild its runtime state.
    this.applyDefense(this.activeDefense ?? 'hex_aegis', null);
    this.bossFlight.pos.copy(this.boss.pos);
    this.bossFlight.vel.set(0, 0, 0);
    this.currentCamDist = this.camera.aspect < 1 ? 25.0 : 21.5;
    this.currentCamPos.set(0, 13.5, this.player.pos.z + this.currentCamDist);
    this.updateCamera(0.016, false, true);
  }

  public setArenaTheme(theme: ArenaTheme): void {
    this.sandbox.arenaTheme = theme;
    this.world.setTheme(theme);
  }

  private getEffectiveDpr(quality: GraphicsQuality): number {
    const raw = window.devicePixelRatio || 1;
    if (quality === 'high') {
      return Math.min(raw, this.isMobile ? 1.35 : 2.0);
    }
    if (quality === 'balanced') {
      return Math.min(raw, this.isMobile ? 1.05 : 1.5);
    }
    return Math.min(raw, this.isMobile ? 0.82 : 1.0);
  }

  /**
   * Accessibility knobs for the Gate of Babylon (and every camera-reactive hit).
   * Values are 0..1.5 so players can soften or exaggerate the treasure storm.
   */
  public setEffectIntensity(shake: number, flash: number, fovPunch: number): void {
    const s = THREE.MathUtils.clamp(shake, 0, 1.5);
    const f = THREE.MathUtils.clamp(flash, 0, 1.5);
    const p = THREE.MathUtils.clamp(fovPunch, 0, 1.5);
    this.effectShakeScale = s;
    this.effectFlashScale = f;
    this.effectFovScale = p;
    if (f === 0) {
      this.post.clearDelugeImpact();
      this.post.clearSpeechImpact();
    }
    this.player.setAccessibilityIntensity(s, f, p);
  }

  /** Sandbox debug overlay for the Gate of Babylon orbit ring. */
  public setGateDebugVisible(visible: boolean): void {
    this.sandbox.showGateDebug = visible;
    this.player.setGateDebugVisible(visible);
  }

  public setGraphicsQuality(quality: GraphicsQuality): void {
    this.sandbox.graphicsQuality = quality;
    const dpr = this.getEffectiveDpr(quality);
    const parent = this.renderer.domElement.parentElement;
    const width = parent?.clientWidth || window.innerWidth;
    const height = parent?.clientHeight || window.innerHeight;

    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(width, height);
    this.viewportWidth = width;
    this.viewportHeight = height;
    this.viewportDpr = dpr;
    this.renderer.shadowMap.enabled = quality !== 'lite';
    // Resize the shadow map with the preset so HP Balanced/Lite actually
    // saves fill-rate instead of keeping the construction-time size.
    const shadowSize = quality === 'high' ? (this.isMobile ? 1024 : 2048) : 1024;
    this.world.setShadowMapSize(shadowSize);
    this.renderer.shadowMap.needsUpdate = true;

    this.post.setQuality(quality, Math.floor(width * dpr), Math.floor(height * dpr));
    // Gate aperture lights and artifact wake detail share the graphics preset.
    this.player.setGateQuality(quality);
    this.projectiles.setRoyalQuality(quality);
    this.enkiduVfx.setQuality(quality);
    this.speechVfx.setQuality(quality);
    this.eaVfx.setQuality(quality);
    this.limitlessVfx.setQuality(quality);
    const qScale = quality === 'high' ? 1.0 : quality === 'balanced' ? 0.72 : 0.45;
    this.destruction.setQualityScale(qScale);
    this.world.setQualityScale(qScale);
  }

  public setCameraSensitivity(mult: number): void {
    const clamped = THREE.MathUtils.clamp(mult, 0.4, 2.2);
    this.sandbox.cameraSensitivity = clamped;
    this.input.sensitivity = 0.0021 * clamped;
    this.input.touchSensitivity = 0.0052 * clamped;
  }

  public setBaseFov(deg: number): void {
    this.sandbox.baseFov = THREE.MathUtils.clamp(Math.round(deg), 60, 105);
  }

  public setFirstPerson(enabled: boolean): void {
    this.sandbox.firstPerson = enabled;
    const fpActive = enabled && this.input.isPlayActive && !this.projectiles.isBeamClashActive();
    this.player.setFirstPersonVisualMode(fpActive);
    if (!enabled) {
      this.fpCurrentRoll = 0;
    }
    this.updateCamera(0.016, false, true);
  }

  public toggleFirstPerson(): void {
    this.setFirstPerson(!this.sandbox.firstPerson);
  }

  public getActiveDefense(): DefenseId {
    return this.activeDefense ?? 'hex_aegis';
  }

  /** Keep menu and Grimoire selectors synchronized with every defense change. */
  public subscribeDefense(listener: (id: DefenseId) => void): () => void {
    if (!this.defenseListeners) this.defenseListeners = new Set();
    this.defenseListeners.add(listener);
    listener(this.getActiveDefense());
    return () => { this.defenseListeners.delete(listener); };
  }

  public isInfinityVeilActive(): boolean {
    return this.infinityVeil.active;
  }

  /** Apply one and only one player defense, including its existing VFX state. */
  private applyDefense(id: DefenseId, notice: 'defense' | 'infinity' | null): void {
    const previous = this.activeDefense ?? 'hex_aegis';
    const infinity = id === 'infinity_veil';
    const starScutum = id === 'quartile_scutum' || id === 'quintile_atrum_scutum';
    const nonHex = id !== 'hex_aegis';
    const selectionChanged = previous !== id;
    const veilChanged = this.infinityVeil.active !== infinity;
    const starChanged = starScutum && (previous !== id || !this.starMagic?.isScutumSelected());

    this.activeDefense = id;
    if (this.sandbox) this.sandbox.autoDefense = !nonHex;
    this.hexShields?.setTeamSuppressed('player', nonHex);
    if (nonHex && previous === 'hex_aegis') this.hexShields?.quenchTeam('player');

    this.infinityVeil.setActive(infinity);
    this.infinityVeil.sync(this.player.pos);
    this.starMagic?.setScutumDefense(starScutum ? id : null);
    if (infinity && veilChanged) this.player.onInfinityActivated();
    if (starScutum && starChanged) this.player.onStarScutumActivated();
    if (selectionChanged || veilChanged || starChanged) {
      for (const listener of this.defenseListeners ?? []) listener(id);
    }

    if (notice && (selectionChanged || veilChanged || starChanged)) {
      if (!starScutum) this.audio.playHexDeflect(infinity);
      const label = id === 'hex_aegis' ? 'HEX AEGIS'
        : id === 'infinity_veil' ? 'INFINITY VEIL'
          : id === 'quartile_scutum' ? 'QUARTILE SCUTUM'
            : 'QUINTILE ATRUM SCUTUM';
      const tone = id === 'hex_aegis' ? 'cyan'
        : id === 'quartile_scutum' ? 'gold'
          : 'violet';
      if (notice === 'defense') {
        this.pushEpicNotice(`DEFENCE · ${label} · ACTIVE`, tone, 1.35);
      } else {
        this.pushEpicNotice(
          infinity ? 'INFINITY VEIL · ON · ALL ATTACKS NULLIFIED' : 'INFINITY VEIL · OFF',
          'violet',
          1.35,
        );
      }
    }
  }

  /** Select the active player defense; choosing one disables the other. */
  public setActiveDefense(id: DefenseId): DefenseId {
    if (!isDefenseId(id)) return this.getActiveDefense();
    this.applyDefense(id, 'defense');
    return id;
  }

  /** Toggle immediately: Infinity has no cooldown, mana cost, or duration. */
  public setInfinityVeilActive(active: boolean): boolean {
    const current = this.getActiveDefense();
    const id: DefenseId = active
      ? 'infinity_veil'
      : current === 'infinity_veil' ? 'hex_aegis' : current;
    this.applyDefense(id, 'infinity');
    return active;
  }

  public toggleInfinityVeil(): boolean {
    return this.setInfinityVeilActive(!this.infinityVeil.active);
  }

  private deckNoticeTone(deckId: DeckId): 'cyan' | 'crimson' | 'violet' | 'gold' {
    return deckId === 'A' ? 'cyan' : deckId === 'B' ? 'crimson' : deckId === 'D' ? 'gold' : 'violet';
  }

  public swapGrimoireDeck(): DeckId {
    const next = this.grimoire.swapActiveDeck();
    const deck = this.grimoire.getDeck(next);
    this.limitless.onDeckChanged();
    this.starMagic.onDeckChanged();
    this.player.triggerGrimoireSwapVfx(next);
    this.audio.playGrimoireSwap(next !== 'A');
    this.post.addChromaPunch(0.45);
    this.pushEpicNotice(`GRIMOIRE · ${deck.name}`, this.deckNoticeTone(next), 1.35);
    return next;
  }

  public setActiveGrimoireDeck(deckId: DeckId): void {
    const changed = this.grimoire.setActiveDeck(deckId);
    if (!changed) return;
    const deck = this.grimoire.getDeck(deckId);
    this.limitless.onDeckChanged();
    this.starMagic.onDeckChanged();
    this.player.triggerGrimoireSwapVfx(deckId);
    this.audio.playGrimoireSwap(deckId !== 'A');
    this.post.addChromaPunch(0.45);
    this.pushEpicNotice(`GRIMOIRE · ${deck.name}`, this.deckNoticeTone(deckId), 1.35);
  }

  private resolveDelugeSwordImpact(impact: DelugeSwordImpact): void {
    const { point, normal } = impact;
    const hit = this.boss.takeDelugeSwordHit(impact);
    this.destruction.spawnDelugeLanding(point, normal, DELUGE_FINALE.radius);
    const broken = this.world.damageBreakableNear(point, DELUGE_FINALE.stoneRadius, DELUGE_FINALE.damage);
    for (const p of broken) this.destruction.shatterPillar(p.center, p.size);
    if (this.sandbox.impactFrames) this.post.triggerDelugeImpact('terrain', point, this.camera, this.effectFlashScale);
    const near = 1 - THREE.MathUtils.smoothstep(point.distanceTo(this.player.pos), 75, DELUGE_FINALE.waveReach * 1.8);
    this.addCameraShake(3.05 * near, 'impact');
    this.blinkFovPunch = Math.max(this.blinkFovPunch, 5.4 * near * this.effectFovScale);
    this.post.addImpactDust(.36 * near * this.effectFlashScale);
    this.pushEpicNotice(hit ? 'ROYAL TREASURE · TELAK' : 'ROYAL TREASURE · BENTURAN', 'gold', 1.15);
  }

  /**
   * Manual showcase trigger for testing both impact frame styles on demand.
   */
  public triggerImpactFrame(style: ImpactFrameStyle, duration: number, worldPos?: THREE.Vector3): void {
    if (!this.sandbox.impactFrames) return;
    this.post.triggerImpactFrame(style, duration, worldPos, this.camera);
    this.audio.playImpactFrameSnap();
  }

  /**
   * Executes World-Slicing DISMANTLE (reference4_Dismantle.mp4):
   * - Real 3D plane-slicing of every monolith tower/pillar in path (molten gold seams + slide-off physics!)
   * - Severs enemy projectiles & deals heavy knockback slash to Boss
   * - 4-Stage Dismantle Impact Frame (Blue Lightning -> White Slash -> Black Starburst -> Dissolve)
   * - Space-Warp Bubble Refraction + Triple Horizontal Shockwave Rings + Razor/Vacuum Audio!
   */
  private executeDismantle(payload: DismantleCastPayload): void {
    const { origin, direction, planeNormal, tiltRad, isOvercharge } = payload;

    // 1. REAL 3D MONOLITH PLANE SLICING across the Colossal Titanic canyon!
    const sliceRes = this.monolithSlicer.sliceObstaclesAlongBlade(
      this.world.obstacles,
      origin,
      direction,
      planeNormal,
      520,
      isOvercharge ? 96 : 80
    );

    // 2. Sever enemy projectiles crossing the cut plane!
    this.projectiles.severEnemyProjectilesAlongPlane(
      origin,
      direction,
      planeNormal,
      420,
      isOvercharge ? 68 : 54
    );

    // 3. Check if Archmage Boss is intersected by the spatial cut plane!
    let hitBoss = false;
    if (!this.boss.isDefeated()) {
      const toBoss = this.boss.pos.clone().sub(origin);
      const fwd = toBoss.dot(direction);
      const rightAxis = new THREE.Vector3().crossVectors(direction, planeNormal).normalize();
      const lat = Math.abs(toBoss.dot(rightAxis));
      const distToPlane = Math.abs(toBoss.dot(planeNormal));
      if (fwd > 0 && fwd < 440 && lat <= (isOvercharge ? 64 : 52) && distToPlane <= this.boss.radius + 8.5) {
        hitBoss = this.boss.takeDismantleHit(isOvercharge ? 215 : 180, direction);
        if (hitBoss) {
          this.dismantleVfx.spawnSeveranceFlash(this.boss.pos, rightAxis, planeNormal, 1.85);
        }
      }
    }

    // 4. Giant Spatial Slash Crescent + Triple Horizontal Shockwave Rings!
    this.dismantleVfx.spawnReleaseSlash(origin, direction, planeNormal, sliceRes.slicePoints);

    // 5. 4-Stage Dismantle Sakuga Impact Frame + Space-Warp Lens Wave + Hitstop + Audio!
    if (sliceRes.slicedCount > 0 || hitBoss) {
      this.shrineDustStacks = Math.min(5, this.shrineDustStacks + 2);
    }
    if (this.sandbox.impactFrames) {
      this.post.triggerDismantleImpact(tiltRad, 0.24);
    } else {
      this.post.addChromaPunch(1.55);
      this.post.addFlash(0.28);
    }
    this.triggerHitstop(0.115);
    this.addCameraShake(sliceRes.slicedCount > 0 || hitBoss ? 1.85 : 1.35);
    this.audio.playDismantleRelease(sliceRes.slicedCount);

    // 6. Anime Epic Moment Toast!
    if (hitBoss && sliceRes.slicedCount > 0) {
      this.pushEpicNotice(`DISMANTLE · BOSS & ${sliceRes.slicedCount} MONOLITHS!`, 'crimson', 1.9);
    } else if (sliceRes.slicedCount >= 2) {
      this.pushEpicNotice(`DISMANTLE · ${sliceRes.slicedCount} MONOLITHS SEVERED!`, 'crimson', 1.8);
    } else if (hitBoss) {
      this.pushEpicNotice('DISMANTLE · SEVERED!', 'crimson', 1.7);
    } else if (sliceRes.slicedCount === 1) {
      this.pushEpicNotice('DISMANTLE · MONOLITH SPLIT!', 'crimson', 1.65);
    } else {
      this.pushEpicNotice('DISMANTLE', 'crimson', 1.3);
    }
  }

  /**
   * Executes Hybrid Adaptive JJK CLEAVE v2 (High-Visibility Edition · Slot I Primary):
   * - Close-Mid Range (<=58m, or <=74m after Arcane Blink Ambush): TRUE CLEAVE Giant 3D Spiderweb Grid!
   *   * On Boss: 3D Dual-Layer Spiderweb Cage (20-26m) -> SNAP Malevolent 6-8 Slash Burst + Adaptive Damage!
   *   * On Rock/Slab/Floor: 24-32m High-Contrast Spiderweb Etching -> SNAP explosion shattering 26-38 big molten 3D cubes!
   * - Long Range (>58m): Giant Twin Cross-Slash X-Wave that severs enemy projectiles & spawns Mini-Spiderweb impact!
   */
  private executeCleave(payload: CleaveCastPayload): boolean {
    const { origin, direction, slashIndex, isOvercharge } = payload;
    const trueRange = isOvercharge ? 74 : 58;
    const maxRange = 280;

    // Immediate visceral Cast Slash Ring right in front of player (clear feedback in both 1st & 3rd Person!)
    const castAnchor = origin.clone().addScaledVector(direction, 2.4);
    this.cleaveVfx.spawnShockRing(castAnchor, direction, 0.8, isOvercharge ? 4.8 : 3.4, isOvercharge);

    // 1. Ray-sphere check against Archmage Boss (generous anime hit envelope)
    let bossDist = Infinity;
    let bossHitPt: THREE.Vector3 | null = null;
    if (!this.boss.isDefeated()) {
      const toBoss = this.boss.pos.clone().sub(origin);
      const proj = toBoss.dot(direction);
      const bossEnvelope = this.boss.radius + 4.2;
      if (proj > 0 && proj < maxRange) {
        const perpSq = toBoss.lengthSq() - proj * proj;
        if (perpSq <= bossEnvelope * bossEnvelope) {
          bossDist = Math.max(1.5, proj - Math.sqrt(Math.max(0, bossEnvelope * bossEnvelope - perpSq)));
          bossHitPt = origin.clone().addScaledVector(direction, bossDist);
        }
      }
      const directDist = this.player.pos.distanceTo(this.boss.pos);
      if (directDist <= trueRange * 0.65 && toBoss.normalize().dot(direction) > 0.5) {
        bossDist = Math.min(bossDist, directDist);
        bossHitPt = this.boss.pos.clone();
      }
    }

    // 2. Exact triangle-mesh raycast against ArenaWorld (monoliths, sliced Dismantle slabs, & floor!)
    const worldHit = this.world.raycast(origin, direction, maxRange);
    const worldDist = worldHit ? worldHit.distance : Infinity;

    const hitBossFirst = bossHitPt !== null && bossDist <= worldDist;
    const nearestDist = hitBossFirst ? bossDist : worldDist;

    // =========================================================================
    // MODE A: TRUE CLEAVE — MASSIVE 3D SPIDERWEB GRID (<= 58m / 74m Overcharge)
    // =========================================================================
    if (nearestDist <= trueRange) {
      this.audio.playCleaveWebEtch(isOvercharge);

      // Visual slash arc darting from player into the spiderweb anchor so the strike feels connected!
      const targetPt = hitBossFirst && bossHitPt ? bossHitPt : worldHit!.point;
      const tiltAngles = [0.62, -0.62, 0.16, -0.88];
      this.cleaveVfx.spawnRangedSlash(origin, targetPt, tiltAngles[slashIndex % tiltAngles.length], isOvercharge);

      if (hitBossFirst && bossHitPt) {
        const hitNormal = origin.clone().sub(this.boss.pos).normalize();
        const slashDir = direction.clone();
        this.cleaveVfx.spawnSpiderwebGrid({
          point: this.boss.pos.clone(),
          normal: hitNormal,
          size: isOvercharge ? 26.0 : 21.0,
          isBossWeb: true,
          overcharge: isOvercharge,
          detonateDelay: 0.22,
          duration: isOvercharge ? 0.92 : 0.8,
          trackTarget: () => (this.boss.isDefeated() ? null : this.boss.pos),
          onDetonate: () => {
            if (this.boss.isDefeated()) return;
            const res = this.boss.takeCleaveHit(30, slashDir, true, isOvercharge);
            if (res.hit) {
              this.shrineDustStacks = Math.min(5, this.shrineDustStacks + 1);
              // Full 3D Malevolent Slash Cage bursting straight through the Boss!
              this.cleaveVfx.spawnMalevolentSlashBurst(
                this.boss.pos.clone(),
                isOvercharge ? 24.0 : 19.0,
                isOvercharge,
                isOvercharge ? 8 : 6
              );
              this.cleaveVfx.spawnShockRing(
                this.boss.pos.clone(),
                hitNormal,
                3.5,
                isOvercharge ? 24.0 : 18.0,
                isOvercharge
              );
              this.projectiles.deflectEnemyProjectilesInSphere(this.boss.pos, 13.5);
              this.audio.playCleaveShatter(true, isOvercharge);
              this.addCameraShake(res.staggered ? 1.05 : isOvercharge ? 0.62 : 0.44);
              this.post.addChromaPunch(res.staggered ? 1.15 : isOvercharge ? 0.72 : 0.48);
              this.post.addFlash(isOvercharge ? 0.14 : 0.08);
              if (res.staggered) {
                this.triggerHitstop(0.06);
                this.pushEpicNotice('TRUE CLEAVE · STAGGER BREAK!', 'crimson', 1.45);
              } else if (isOvercharge) {
                this.triggerHitstop(0.028);
                if (slashIndex % 2 === 0) {
                  this.pushEpicNotice('OVERCHARGED CLEAVE · SPIDERWEB!', 'crimson', 1.15);
                }
              }
            }
          },
        });
        return true;
      }

      if (worldHit) {
        const surfPt = worldHit.point.clone();
        const surfNorm = worldHit.normal.clone().normalize();
        this.cleaveVfx.spawnSpiderwebGrid({
          point: surfPt,
          normal: surfNorm,
          size: isOvercharge ? 32.0 : 24.0,
          isBossWeb: false,
          overcharge: isOvercharge,
          detonateDelay: 0.23,
          duration: isOvercharge ? 0.96 : 0.84,
          onDetonate: () => {
            this.shrineDustStacks = Math.min(5, this.shrineDustStacks + 1);
            // SPIDERWEB SHATTER: explodes the diced lattice into 26-38 BIG molten-edged 3D rock cubes!
            this.cleaveVfx.spawnCubeShatter(surfPt, surfNorm, isOvercharge);
            this.cleaveVfx.spawnMalevolentSlashBurst(surfPt, isOvercharge ? 22.0 : 17.0, isOvercharge, 5);
            this.cleaveVfx.spawnShockRing(surfPt, surfNorm, 3.0, isOvercharge ? 25.0 : 19.0, isOvercharge);
            this.destruction.spawnCrater(surfPt, surfNorm, isOvercharge ? 6.5 : 4.8);
            this.explosions.spawn(surfPt, isOvercharge ? 7.5 : 5.4, 0.38, 'energy_clash');
            this.projectiles.deflectEnemyProjectilesInSphere(surfPt, 12.0);
            this.audio.playCleaveShatter(false, isOvercharge);
            this.addCameraShake(isOvercharge ? 0.48 : 0.34);
            this.post.addChromaPunch(isOvercharge ? 0.5 : 0.32);
          },
        });
        return true;
      }
    }

    // =========================================================================
    // MODE B: RANGED TWIN CROSS-SLASH WAVE (> 58m) — Giant X-Blade + Mini-Web Impact!
    // =========================================================================
    const endPt = hitBossFirst && bossHitPt
      ? bossHitPt
      : worldHit
        ? worldHit.point.clone()
        : origin.clone().addScaledVector(direction, 185);

    const tiltAngles = [0.6, -0.6, 0.14, -0.92, 0.92, -0.18];
    const tiltRad = tiltAngles[slashIndex % tiltAngles.length];
    this.cleaveVfx.spawnRangedSlash(origin, endPt, tiltRad, isOvercharge);
    this.audio.playCleaveRazor(isOvercharge);

    // Sever enemy projectiles along the giant X-wave's path!
    const upTmp = Math.abs(direction.y) < 0.9 ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(1, 0, 0);
    const rightTmp = new THREE.Vector3().crossVectors(direction, upTmp).normalize();
    const planeNorm = new THREE.Vector3()
      .crossVectors(rightTmp, direction)
      .normalize()
      .applyAxisAngle(direction, tiltRad);
    this.projectiles.severEnemyProjectilesAlongPlane(
      origin,
      direction,
      planeNorm,
      Math.min(maxRange, origin.distanceTo(endPt) + 8),
      isOvercharge ? 9.5 : 7.0
    );

    if (hitBossFirst && bossHitPt) {
      const hitNorm = origin.clone().sub(this.boss.pos).normalize();
      const res = this.boss.takeCleaveHit(15, direction, false, isOvercharge);
      if (res.hit) {
        this.cleaveVfx.spawnMalevolentSlashBurst(bossHitPt, isOvercharge ? 16.0 : 12.5, isOvercharge, 4);
        this.cleaveVfx.spawnSpiderwebGrid({
          point: this.boss.pos.clone(),
          normal: hitNorm,
          size: 13.0,
          isBossWeb: false,
          overcharge: isOvercharge,
          detonateDelay: 0.12,
          duration: 0.48,
          trackTarget: () => (this.boss.isDefeated() ? null : this.boss.pos),
        });
        this.addCameraShake(res.staggered ? 0.72 : 0.18);
        if (res.staggered) {
          this.pushEpicNotice('CLEAVE · BOSS STAGGERED!', 'crimson', 1.35);
        }
      }
    } else if (worldHit) {
      const surfPt = worldHit.point.clone();
      const surfNorm = worldHit.normal.clone().normalize();
      // Even at long range, hitting stone etches a mini Spiderweb & bursts 10 diced cubes!
      this.cleaveVfx.spawnSpiderwebGrid({
        point: surfPt,
        normal: surfNorm,
        size: 14.5,
        isBossWeb: false,
        overcharge: isOvercharge,
        detonateDelay: 0.14,
        duration: 0.56,
        onDetonate: () => {
          this.cleaveVfx.spawnCubeShatter(surfPt, surfNorm, isOvercharge, 10);
          this.cleaveVfx.spawnCrossSlashFlash(surfPt, 11.5, isOvercharge);
          this.destruction.spawnCrater(surfPt, surfNorm, 2.8);
        },
      });
    }

    return false;
  }

  /**
   * Executes Sukuna's 「開」 FUGA · DIVINE FLAME (Shibuya Thermobaric Arrow -> 245m Flame Pillar!):
   * - Consumes accumulated Shrine Dust Stacks (0..5 from Cleave/Dismantle) for massive inferno scaling!
   * - Arrow vaporizes all enemy projectiles along flight path & triggers Shibuya Impact Frame on impact!
   */
  private executeFuga(payload: FugaCastPayload): void {
    const dustStacks = this.shrineDustStacks;
    this.shrineDustStacks = 0;

    this.audio.playFugaRelease();
    this.addCameraShake(0.68);
    this.post.addChromaPunch(0.75);
    this.blinkFovPunch = Math.max(this.blinkFovPunch, 14);

    const target = this.projectiles.bossTarget?.();
    const guided = target && targetInSight(this.camera, target.pos, target.radius, this.world);
    const targetGetter = () => (this.projectiles.bossTarget?.() ? this.bossFlight : null);
    this.fugaVfx.launchArrow({
      origin: payload.origin,
      direction: payload.direction,
      dustStacks,
      homingTarget: guided ? targetGetter : undefined,
      returnTarget: targetGetter,
      onTickFlight: (pos, prevPos, stacks, start, stop) => {
        const segment = pos.clone().sub(prevPos);
        const length = segment.length();
        const wall = length > 1e-6 ? this.world.raycast(prevPos, segment.divideScalar(length), length + FUGA_WALL_REACH) : null;
        const targetMotion = this.boss.isDefeated() ? null : start <= 0 ? this.bossFlight : {
          ...this.bossFlight, pos: this.bossFlight.pos.clone().lerp(this.boss.pos, start),
        };
        const targetEnd = stop < 1 ? this.bossFlight.pos.clone().lerp(this.boss.pos, stop) : this.boss.pos;
        const impact = resolveFugaImpact(prevPos, pos, targetMotion, targetEnd, wall);
        this.projectiles.deflectEnemyProjectilesInSphere(impact?.point ?? pos, 13.5);
        if (!impact) return false;
        this.detonateFuga(impact.point, stacks, impact.pillarAnchor);
        return true;
      },
    });
  }

  private detonateFuga(point: THREE.Vector3, dustStacks: number, pillarAnchor: THREE.Vector3): void {
    // CANON SHIBUYA THERMOBARIC FURNACE: Pillar, fissures, crater & shockwaves ALWAYS erupt from the GROUND (y = 0)!
    const groundPoint = new THREE.Vector3(pillarAnchor.x, 0, pillarAnchor.z);

    // CANON SHRINE -> FUGA COMBO: Igniting Fuga inside an active Malevolent Shrine detonates ALL 260m Shrine Dust
    // into a catastrophic SHIBUYA THERMOBARIC APOCALYPSE (~520m+ flame pillar, +75% Boss DMG, radial monolith obliteration!)
    const shrineIgnition = this.shrineVfx.active && this.shrineVfx.isPointInside(groundPoint);
    const effectiveStacks = shrineIgnition ? Math.max(dustStacks, 12) : dustStacks;
    const blastRadius = (50 + effectiveStacks * 8.5) * (shrineIgnition ? 1.42 : 1.0);

    // 1. Colossal 315m+ (or 520m+ in Shibuya Thermobaric Apocalypse!) Flame Pillar strictly on the ground!
    this.fugaVfx.spawnThermobaricPillar({
      point: groundPoint,
      dustStacks: effectiveStacks,
      onBurnTick: (center, rad, height) => {
        if (this.boss.isDefeated()) return;
        const horizDist = Math.hypot(this.boss.pos.x - center.x, this.boss.pos.z - center.z);
        if (horizDist <= rad + this.boss.radius && this.boss.pos.y <= center.y + height) {
          this.boss.takeFugaHit(
            Math.round((28 + effectiveStacks * 5) * (shrineIgnition ? 1.55 : 1.0)),
            new THREE.Vector3(0, 1, 0),
            true
          );
        }
      },
    });

    // 2. Vaporize all enemy projectiles inside the thermobaric blast & entire 260m Shrine domain!
    this.projectiles.deflectEnemyProjectilesInSphere(groundPoint, shrineIgnition ? 260 : 110);
    if (point.y > 8) {
      this.projectiles.deflectEnemyProjectilesInSphere(point, shrineIgnition ? 200 : 90);
    }

    // 2b. SHIBUYA APOCALYPSE SHOCKWAVE: Shatter & slice surrounding monoliths around the thermobaric ignition!
    if (shrineIgnition) {
      for (let k = 0; k < 4; k++) {
        const ang = (k * Math.PI) / 4;
        const bDir = new THREE.Vector3(Math.cos(ang), 0.08, Math.sin(ang)).normalize();
        const bNorm = new THREE.Vector3(-Math.sin(ang) * 0.4, 0.88, Math.cos(ang) * 0.4).normalize();
        const origin = groundPoint.clone().addScaledVector(bDir, -110);
        origin.y = 14;
        this.monolithSlicer.sliceObstaclesAlongBlade(
          this.world.obstacles,
          origin,
          bDir,
          bNorm,
          220,
          36,
          4
        );
      }
    }

    // 3. Direct Boss Thermobaric Blast Damage & Launch (cylindrical column check so airborne Boss gets blasted too!)
    let hitBoss = false;
    if (!this.boss.isDefeated()) {
      const horizBoss = Math.hypot(this.boss.pos.x - groundPoint.x, this.boss.pos.z - groundPoint.z);
      const dist3DBoss = this.boss.pos.distanceTo(point);
      if (horizBoss <= blastRadius + this.boss.radius || dist3DBoss <= blastRadius + this.boss.radius) {
        const blastDir = this.boss.pos.clone().sub(groundPoint);
        if (blastDir.lengthSq() < 0.01) blastDir.set(0, 1, 0);
        const dmg = Math.round(215 * (1 + effectiveStacks * 0.1) * (shrineIgnition ? 1.75 : 1.0));
        hitBoss = this.boss.takeFugaHit(dmg, blastDir, false);
      }
    }

    // 4. Grounded Scorched Crater + Explosive Molten Stone Cubes + Fireball Burst (ALWAYS on the ground!)
    this.destruction.spawnCrater(groundPoint, new THREE.Vector3(0, 1, 0), 14.0 + effectiveStacks * 2.1);
    this.cleaveVfx.spawnCubeShatter(groundPoint, new THREE.Vector3(0, 1, 0), true, shrineIgnition ? 56 : 36);
    this.explosions.spawn(groundPoint, 30 + effectiveStacks * 5.2, shrineIgnition ? 2.05 : 1.45, 'classic');
    if (point.y > 10) {
      // Secondary mid-air contact burst at the exact arrow impact point while the pillar erupts up from the floor!
      this.explosions.spawn(point, 22 + effectiveStacks * 2.8, 1.25, 'classic');
    }

    // 5. Shibuya Sakuga Thermal Impact Frame + Hitstop + Monster Sub-Bass Audio!
    if (this.sandbox.impactFrames) {
      this.post.triggerFugaImpact(groundPoint, this.camera);
    } else {
      this.post.addChromaPunch(2.1);
      this.post.addFlash(0.42);
    }
    this.triggerHitstop(shrineIgnition ? 0.175 : 0.115);
    this.addCameraShake(2.6);
    this.audio.playFugaDetonate(effectiveStacks);

    if (shrineIgnition) {
      this.pushEpicNotice(
        '「竈 開 · 伏魔御廚子」 SHIBUYA THERMOBARIC APOCALYPSE!',
        'gold',
        2.8
      );
    } else if (dustStacks >= 3) {
      this.pushEpicNotice(
        hitBoss ? '「開」 FUGA · THERMOBARIC INFERNO!' : '「開」 FUGA · FURNACE IGNITED!',
        'gold',
        2.1
      );
    } else {
      this.pushEpicNotice(hitBoss ? '「開」 FUGA · DIRECT HIT!' : '「開」 FUGA · DIVINE FLAME!', 'gold', 1.85);
    }
  }

  /**
   * Executes KING OF CURSES — WORLD-CUTTING SLASH (世界を断つ斬撃 · v3):
   * - ONE ABSOLUTE BISECTION PLANE tearing across an 860m x 360m corridor!
   * - Severs EVERY monolith/colossal boulder simultaneously, erases ALL enemy projectiles in path,
   *   and inflicts devastating OP True Bypass Damage (+ Execution Bisect <= 22% HP)!
   * - Triggers Dead-Silence Pitch-Black Razor Frame -> Blood-Crimson Manga Split -> 0.90s Reality Shear
   *   + ONE Colossal Sky-Bisecting Rift (no 3 stacked lines!) + Villain Eclipse Aftermath!
   */
  private executeWorldCuttingSlash(payload: WorldCuttingSlashPayload): void {
    const { origin, direction, planeNormal, tiltRad, isOvercharge } = payload;

    // 1. INFINITE-HORIZON 3D WORLD BISECTION — sever EVERY monolith tower & boulder up to 2,600m away (up to 60 monoliths!)
    const sliceRes = this.monolithSlicer.sliceObstaclesAlongBlade(
      this.world.obstacles,
      origin,
      direction,
      planeNormal,
      2600,
      isOvercharge ? 440 : 360,
      60
    );

    // 2. Obliterate ALL enemy projectiles along the entire 2,500m severed battlefield!
    this.projectiles.severEnemyProjectilesAlongPlane(
      origin,
      direction,
      planeNormal,
      2500,
      isOvercharge ? 320 : 260
    );

    // 3. TRUE DEFENSE / INFINITY BYPASS — ABSOLUTE OP DAMAGE & EXECUTION BISECT UP TO 2,500m!
    let hitBoss = false;
    let finalBossDmg = 0;
    let executedBoss = false;
    let bossHitPos: THREE.Vector3 | null = null;
    const rightAxis = new THREE.Vector3().crossVectors(direction, planeNormal).normalize();
    if (!this.boss.isDefeated()) {
      const toBoss = this.boss.pos.clone().sub(origin);
      const fwd = toBoss.dot(direction);
      const lat = Math.abs(toBoss.dot(rightAxis));
      const distToPlane = Math.abs(toBoss.dot(planeNormal));
      if (
        fwd > 0 &&
        fwd < 2500 &&
        lat <= (isOvercharge ? 320 : 260) &&
        distToPlane <= this.boss.radius + 28.0
      ) {
        bossHitPos = this.boss.pos.clone();
        const res = this.boss.takeWorldCuttingSlashHit(520, direction, isOvercharge);
        hitBoss = res.hit;
        finalBossDmg = res.finalDamage;
        executedBoss = res.executed;
        if (hitBoss) {
          this.dismantleVfx.spawnSeveranceFlash(this.boss.pos, rightAxis, planeNormal, 3.4);
          this.cleaveVfx.spawnCubeShatter(this.boss.pos, planeNormal, true, 36);
        }
      }
    }

    // 4. ONE Colossal 420m Abyssal Crescent + ONE Monumental Horizon Rift + ONE Ground Scar!
    this.worldCuttingSlashVfx.spawnWorldCuttingSlash(
      origin,
      direction,
      planeNormal,
      sliceRes.slicePoints,
      bossHitPos
    );

    // 5. Villain Sakuga Choreography: Dead-Silence Pitch-Black Razor -> Blood-Crimson Split -> 0.90s World Shear!
    this.shrineDustStacks = Math.min(5, this.shrineDustStacks + 4);
    if (this.sandbox.impactFrames) {
      this.post.triggerWorldCuttingSlashImpact(-tiltRad, 0.34);
    } else {
      this.post.addChromaPunch(2.0);
      this.post.addFlash(0.45);
    }
    this.triggerHitstop(0.18);
    this.addCameraShake(2.6);
    this.blinkFovPunch = Math.max(this.blinkFovPunch, 24);
    this.audio.playWcsRelease(sliceRes.slicedCount + (hitBoss ? 3 : 0));

    // 6. Iconic King-of-Curses Epic Notice!
    if (executedBoss) {
      this.pushEpicNotice('「世界を断つ斬撃」 ABSOLUTE BISECTION · EXECUTED!', 'crimson', 2.8);
    } else if (hitBoss && sliceRes.slicedCount > 0) {
      this.pushEpicNotice(
        `「世界を断つ斬撃」 BOSS -${finalBossDmg} & ${sliceRes.slicedCount} MONOLITHS SEVERED!`,
        'crimson',
        2.5
      );
    } else if (hitBoss) {
      this.pushEpicNotice(
        `「世界を断つ斬撃」 INFINITY SEVERED · -${finalBossDmg}!`,
        'crimson',
        2.4
      );
    } else if (sliceRes.slicedCount >= 2) {
      this.pushEpicNotice(
        `「世界を断つ斬撃」 ${sliceRes.slicedCount} MONOLITHS BISECTED!`,
        'crimson',
        2.25
      );
    } else {
      this.pushEpicNotice('「世界を断つ斬撃」 WORLD-CUTTING SLASH!', 'crimson', 2.0);
    }
  }

  /**
   * Executes Sukuna's BLACK FLASH COUNTER (黒閃 · KOKUSEN!) triggered by Domain Amplification Perfect Parry!
   * - Obliterates all hostile Boss projectiles within 46m!
   * - Snaps a jagged 3D pitch-black & crimson Black Flash Lightning Counter-Arc directly into the Boss (<= 195m)!
   * - Triggers 4-Stage JJK Black Flash Manga Impact Frame + Hitstop + +2 Shrine Dust + 8.0s ZONE 120%!
   */
  private executeBlackFlashCounter(originPos: THREE.Vector3, absorbCount: number): void {
    const erasedCount = this.projectiles.deflectEnemyProjectilesInSphere(originPos, 46.0);
    this.shrineDustStacks = Math.min(5, this.shrineDustStacks + 2);

    let targetBossPos: THREE.Vector3 | null = null;
    let hitBoss = false;
    if (!this.boss.isDefeated()) {
      const distBoss = originPos.distanceTo(this.boss.pos);
      if (distBoss <= 195) {
        targetBossPos = this.boss.pos.clone();
        const hitDir = this.boss.pos.clone().sub(originPos);
        if (hitDir.lengthSq() < 0.01) hitDir.set(0, 0, -1);
        const dmg = 135 + Math.min(45, absorbCount * 15);
        hitBoss = this.boss.takeBlackFlashHit(dmg, hitDir);
      }
    }

    this.rctAmpVfx.spawnBlackFlash(originPos, targetBossPos);
    this.rctAmpVfx.spawnRctHealBurst(originPos, false);

    if (this.sandbox.impactFrames) {
      this.post.triggerBlackFlashImpact(targetBossPos ?? originPos, this.camera, 0.28);
    } else {
      this.post.addChromaPunch(2.0);
      this.post.addFlash(0.32);
    }
    this.triggerHitstop(0.12);
    this.addCameraShake(1.95);
    this.blinkFovPunch = Math.max(this.blinkFovPunch, 18);
    this.audio.playBlackFlash();

    if (hitBoss) {
      this.pushEpicNotice('「黒閃」 BLACK FLASH COUNTER! · ZONE 120%', 'crimson', 2.4);
    } else if (erasedCount > 0) {
      this.pushEpicNotice(`「黒閃」 BLACK FLASH! (${erasedCount} ERASED) · ZONE 120%`, 'crimson', 2.2);
    } else {
      this.pushEpicNotice('「黒閃」 BLACK FLASH! · ZONE 120%', 'crimson', 2.2);
    }
  }

  /**
   * Executes Air-Step Chain Escalation offensive slash waves:
   * - STEP II: Triple Micro-Dismantle Razor Fan (cuts Boss projectiles + slices Boss!)
   * - STEP III (SKY-BREAKER): Giant X-Cross Dismantle Wave that ACTUALLY SLICES MONOLITHS & Boss!
   */
  private executeAirStepChainSlash(
    origin: THREE.Vector3,
    aimDir: THREE.Vector3,
    planeNormal: THREE.Vector3,
    chainStage: 2 | 3
  ): void {
    const dir = aimDir.clone().normalize();
    const isMega = chainStage === 3;
    const range = isMega ? 240 : 150;

    // 1. Spawn dramatic 3D flying crimson-black razor crescents!
    this.airStepVfx.spawnFlyingRazorWave(origin, dir, isMega);
    this.audio.playCleaveRazor(isMega);

    // 2. Sever all enemy projectiles along the flying wave path!
    this.projectiles.severEnemyProjectilesAlongPlane(origin, dir, planeNormal, range, isMega ? 24 : 14);

    // 3. STEP III SKY-BREAKER: Physically SLICES monoliths straight ahead with an X-Cross Dismantle!
    let slicedCount = 0;
    if (isMega) {
      const diagNormalA = planeNormal.clone().applyAxisAngle(dir, 0.62).normalize();
      const diagNormalB = planeNormal.clone().applyAxisAngle(dir, -0.62).normalize();
      const resA = this.monolithSlicer.sliceObstaclesAlongBlade(
        this.world.obstacles,
        origin,
        dir,
        diagNormalA,
        220,
        22,
        12
      );
      const resB = this.monolithSlicer.sliceObstaclesAlongBlade(
        this.world.obstacles,
        origin,
        dir,
        diagNormalB,
        220,
        22,
        10
      );
      slicedCount = resA.slicedCount + resB.slicedCount;
      for (const pt of [...resA.slicePoints, ...resB.slicePoints].slice(0, 8)) {
        this.airStepVfx.spawnChainsawShred(pt, true);
      }
      if (slicedCount > 0) {
        this.audio.playDismantleRelease(slicedCount);
      }
    }

    // 4. Direct Boss Hit Check along the Razor Fan / Sky-Breaker X-Cross corridor!
    if (!this.boss.isDefeated()) {
      const toBoss = this.boss.pos.clone().sub(origin);
      const along = toBoss.dot(dir);
      if (along > 0 && along <= range) {
        const closest = origin.clone().addScaledVector(dir, along);
        const perpDist = closest.distanceTo(this.boss.pos);
        const hitWidth = isMega ? 22 + this.boss.radius : 14 + this.boss.radius;
        if (perpDist <= hitWidth) {
          const dmg = isMega ? 105 : 64;
          if (isMega) this.boss.breakEnkiduOnImpact(dir);
          const res = this.boss.takeCleaveHit(dmg, dir, true, true);
          if (res.hit) {
            this.shrineDustStacks = Math.min(5, this.shrineDustStacks + (isMega ? 2 : 1));
            this.airStepVfx.spawnChainsawShred(this.boss.pos.clone(), true);
            this.cleaveVfx.spawnMalevolentSlashBurst(this.boss.pos.clone(), isMega ? 26 : 18, true, isMega ? 8 : 5);
            this.audio.playChainsawShred(true);
            this.addCameraShake(isMega ? 1.45 : 0.78);
            if (isMega) {
              this.triggerHitstop(0.075);
              if (this.sandbox.impactFrames) {
                this.post.triggerDismantleImpact(0.62, 0.16);
              }
            }
          }
        }
      }
    }
  }

  /**
   * Executes UTILITY #1: MALEVOLENT SHRINE v2 (領域展開 · 伏魔御廚子 — Shibuya Colossal Open Domain!):
   * - Erupts the ~108m Procedural Sculpted Demon Monument at ground level (y = 0) behind the caster,
   *   unfolding a 260m Open-Barrier Cataclysm for 14.0s!
   * - Initial Eruption immediately bisects up to 14 monoliths in a 360° radial cataclysm, wipes all
   *   projectiles within 280m, and slams the Boss with 115 TRUE DMG + Instant Stagger Break!
   * - Grants King's Supreme Presence (+140% Mana Regen, 2.0x CD speed, +8 HP/s Heal, -35% DMG Taken, Overcharge),
   *   saturates 5/5 Dust, and primes the SHIBUYA THERMOBARIC APOCALYPSE (Shrine -> Fuga) combo!
   */
  private executeMalevolentShrine(anchorPos: THREE.Vector3, facingYaw: number): void {
    this.shrineSlowMoTimer = 0;
    this.shrineVfx.activate(anchorPos, facingYaw, 14.0);
    this.shrineBossTickTimer = 0.22;
    this.shrineMonolithTickTimer = 0.25;
    this.shrineInterceptTimer = 0.0;
    this.shrineDustStacks = 5; // Instantly saturate air with cursed dust for Shrine -> Fuga!

    // 1. ABSOLUTE INITIAL ERUPTION: Wipe ALL enemy projectiles within 280m immediately!
    this.projectiles.deflectEnemyProjectilesInSphere(this.shrineVfx.center, 280);

    // 2. INITIAL 360° RADIAL MONOLITH CATACLYSM: Immediately cleave up to 14 monoliths across the 260m domain!
    const shrineFloor = new THREE.Vector3(this.shrineVfx.center.x, 0, this.shrineVfx.center.z);
    for (let k = 0; k < 4; k++) {
      const ang = (k * Math.PI) / 4;
      const bDir = new THREE.Vector3(Math.cos(ang), 0.05, Math.sin(ang)).normalize();
      const bNorm = new THREE.Vector3(
        -Math.sin(ang) * 0.45,
        0.82,
        Math.cos(ang) * 0.45
      ).normalize();
      const origin = shrineFloor.clone().addScaledVector(bDir, -230);
      origin.y = 14 + (k % 2) * 10;
      const initSlice = this.monolithSlicer.sliceObstaclesAlongBlade(
        this.world.obstacles,
        origin,
        bDir,
        bNorm,
        460,
        46,
        4
      );
      for (const pt of initSlice.slicePoints.slice(0, 6)) {
        this.cleaveVfx.spawnCubeShatter(pt, new THREE.Vector3(0, 1, 0), true, 12);
      }
    }

    // 3. INITIAL BOSS ERUPTION SLAM: 115 TRUE DMG + Instant Stagger Break if inside 260m!
    if (!this.boss.isDefeated() && this.shrineVfx.isPointInside(this.boss.pos)) {
      const slashDir = this.boss.pos.clone().sub(this.shrineVfx.center).normalize();
      this.boss.breakEnkiduOnImpact(slashDir);
      if (this.boss.takeCleaveHit(115, slashDir, true, true).hit) {
        this.cleaveVfx.spawnMalevolentSlashBurst(this.boss.pos.clone(), 34.0, true, 12);
        this.shrineVfx.pulseSlashHeartbeat(this.boss.pos);
      }
    }

    // 4. Massive cracked ground crater & stone debris around BOTH the 108m Shrine foundation & the player!
    this.destruction.spawnCrater(shrineFloor, new THREE.Vector3(0, 1, 0), 38.0);
    this.cleaveVfx.spawnCubeShatter(shrineFloor, new THREE.Vector3(0, 1, 0), true, 42);
    const casterFloor = new THREE.Vector3(anchorPos.x, 0, anchorPos.z);
    this.destruction.spawnCrater(casterFloor, new THREE.Vector3(0, 1, 0), 16.0);
    this.cleaveVfx.spawnCubeShatter(casterFloor, new THREE.Vector3(0, 1, 0), true, 24);

    // 5. STAGE-2 SAKUGA CLIMAX: 5-Stage Manga Impact Frame (0.54s) + 0.21s Freeze Hitstop + Max Shake (3.5) + +42° FOV Snap + Secondary Aftershock!
    this.post.setShrineRitualTint(0);
    if (this.sandbox.impactFrames) {
      this.post.triggerShrineImpact(0.54);
    } else {
      this.post.triggerShrineWavePulse(1.0);
      this.post.addChromaPunch(2.6);
      this.post.addFlash(0.65);
    }
    this.triggerHitstop(0.21);
    this.addCameraShake(3.5);
    this.blinkFovPunch = Math.max(this.blinkFovPunch, 42);
    this.shrineAftershockTimer = 0.28; // Secondary double-slap shockwave right as the inner dome passes!
    this.audio.playShrineExpand();
    this.pushEpicNotice('「伏魔御廚子」 MALEVOLENT SHRINE · 260M SHIBUYA DOMAIN!', 'crimson', 2.8);
  }

  /**
   * Active Malevolent Shrine v2 simulation tick (every frame during the 14.0s Shibuya Cataclysm):
   * 1. Absolute Auto-Intercept Zone (0.07s): erases ALL enemy projectiles inside 260m radius.
   * 2. Relentless Sure-Hit Boss Blender (0.24s): 38 TRUE DMG (~158 DPS) + Domain Pressure Slow
   *    + Instant Execution Dismemberment if Boss HP <= 18% inside the Domain!
   * 3. Mass Shibuya Monolith Annihilation (0.32s): slices 2-4 real monoliths simultaneously into rubble!
   * 4. King's Supreme Presence Buff + Shibuya Blood-Eclipse Atmosphere Grading.
   */
  private stepMalevolentShrine(dt: number): void {
    const insidePlayer = this.shrineVfx.active && this.shrineVfx.isPointInside(this.player.pos);
    this.player.setInShrineDomain(insidePlayer);

    if (!this.shrineVfx.active) {
      this.post.setShrineDomainTint(0);
      return;
    }

    // Keep Shrine Dust permanently maxed at 5/5 while the Open-Barrier Domain rains slashes!
    this.shrineDustStacks = 5;

    // Secondary Stage-2 Aftershock Slap (fires right as the inner pressure dome & 12 blood pillars roar past!)
    if (this.shrineAftershockTimer > 0) {
      this.shrineAftershockTimer -= dt;
      if (this.shrineAftershockTimer <= 0) {
        this.addCameraShake(2.25);
        this.blinkFovPunch = Math.max(this.blinkFovPunch, 22);
        this.post.addChromaPunch(1.85);
        this.post.triggerShrineWavePulse(0.85);
      }
    }

    // Atmosphere Shibuya Blood-Eclipse grading smoothly ramps in & out
    const remRatio = this.shrineVfx.getRemainingRatio();
    const domainIntensity = insidePlayer ? 1.0 : 0.62;
    const fadeTail = Math.min(1, remRatio * 7.0);
    this.post.setShrineDomainTint(domainIntensity * fadeTail);

    // Domain Pressure Slow: crush Boss velocity while trapped inside the 260m hurricane of blades!
    if (!this.boss.isDefeated() && this.shrineVfx.isPointInside(this.boss.pos)) {
      this.boss.vel.multiplyScalar(Math.pow(0.42, dt));
    }

    // 1. ABSOLUTE AUTO-INTERCEPT ZONE (every 0.07s across 260m!): Zero enemy projectiles survive!
    this.shrineInterceptTimer -= dt;
    if (this.shrineInterceptTimer <= 0) {
      this.shrineInterceptTimer = 0.07;
      const erased = this.projectiles.deflectEnemyProjectilesInSphere(
        this.shrineVfx.center,
        this.shrineVfx.radius
      );
      if (erased > 0) {
        this.shrineVfx.spawnStormSlash(this.player.pos, 26, true);
      }
    }

    // 2. RELENTLESS SURE-HIT BOSS BLENDER (every 0.24s -> ~158 TRUE DPS + <=18% EXECUTION!)
    this.shrineBossTickTimer -= dt;
    if (this.shrineBossTickTimer <= 0) {
      this.shrineBossTickTimer = 0.24;
      if (!this.boss.isDefeated() && this.shrineVfx.isPointInside(this.boss.pos)) {
        const slashDir = this.boss.pos.clone().sub(this.shrineVfx.center).normalize();
        const hpRatio = this.boss.hp / Math.max(1, this.boss.maxHp);

        if (hpRatio <= 0.18) {
          // The execution is still a periodic Shrine slash, not a new heavy impact that wakes Nemure.
          if (this.boss.takeCleaveHit(this.boss.hp + 999, slashDir, true, true, 'direct').hit) {
            this.shrineVfx.pulseSlashHeartbeat(this.boss.pos);
            this.cleaveVfx.spawnMalevolentSlashBurst(this.boss.pos.clone(), 42.0, true, 14);
            this.cleaveVfx.spawnCubeShatter(this.boss.pos.clone(), new THREE.Vector3(0, 1, 0), true, 32);
            this.audio.playShrineSlashPulse(true);
            if (this.sandbox.impactFrames) {
              this.post.triggerShrineImpact(0.32);
            }
            this.triggerHitstop(0.15);
            this.addCameraShake(2.3);
            this.pushEpicNotice('「伏魔御廚子 · 完全解体」 MALEVOLENT EXECUTION!', 'crimson', 2.6);
          }
        } else {
          const res = this.boss.takeCleaveHit(38, slashDir, true, false);
          if (res.hit) {
            this.shrineVfx.pulseSlashHeartbeat(this.boss.pos);
            this.cleaveVfx.spawnMalevolentSlashBurst(this.boss.pos.clone(), 28.0, true, 9);
            this.audio.playShrineSlashPulse(true);
            this.addCameraShake(res.staggered ? 1.15 : 0.44);
            if (res.staggered) {
              this.post.addChromaPunch(1.25);
              this.post.triggerShrineWavePulse(0.62);
              this.pushEpicNotice('「伏魔御廚子」 SURE-HIT STAGGER BREAK!', 'crimson', 1.45);
            }
          }
        }
      } else {
        // Relentless ambient storm heartbeat around the Colossal Shrine even if Boss flees outside!
        this.shrineVfx.pulseSlashHeartbeat();
        this.audio.playShrineSlashPulse(false);
      }
    }

    // 3. MASS SHIBUYA MONOLITH ANNIHILATION (every 0.32s: slice 2-4 real arena monoliths into dust!)
    this.shrineMonolithTickTimer -= dt;
    if (this.shrineMonolithTickTimer <= 0) {
      this.shrineMonolithTickTimer = 0.32;
      const candidates: { pos: THREE.Vector3; score: number }[] = [];
      for (const obs of this.world.obstacles) {
        if (obs.intact === false || !obs.mesh.visible) continue;
        const dx = obs.center.x - this.shrineVfx.center.x;
        const dz = obs.center.z - this.shrineVfx.center.z;
        const dist = Math.hypot(dx, dz);
        // Keep a clean 64m clearing directly around the 108m Shrine + inner Torii gates
        if (dist < 64 || dist > this.shrineVfx.radius - 6) continue;
        candidates.push({ pos: obs.center.clone(), score: dist * (0.55 + Math.random() * 0.9) });
      }
      candidates.sort((a, b) => a.score - b.score);

      const targets = candidates.slice(0, 2);
      for (const target of targets) {
        const randYaw = Math.random() * Math.PI * 2;
        const bladeDir = new THREE.Vector3(
          Math.cos(randYaw),
          (Math.random() - 0.5) * 0.42,
          Math.sin(randYaw)
        ).normalize();
        const bladeNorm = new THREE.Vector3(
          Math.random() - 0.5,
          0.55 + Math.random() * 0.65,
          Math.random() - 0.5
        ).normalize();
        const origin = target.pos.clone().addScaledVector(bladeDir, -34);
        origin.y = Math.max(4, target.pos.y * 0.5 + 4);
        const sliceRes = this.monolithSlicer.sliceObstaclesAlongBlade(
          this.world.obstacles,
          origin,
          bladeDir,
          bladeNorm,
          78,
          24,
          3
        );
        if (sliceRes.slicedCount > 0) {
          for (const pt of sliceRes.slicePoints) {
            this.cleaveVfx.spawnCubeShatter(pt, new THREE.Vector3(0, 1, 0), true, 16);
            this.shrineVfx.spawnStormSlash(pt, 22, true);
          }
        }
      }
    }
  }

  private triggerHitstop(duration: number): void {
    this.hitstopTimer = Math.max(this.hitstopTimer, duration);
  }

  /**
   * Adds trauma-style camera shake. Small amounts accumulate so rapid gate fire
   * still reads, while large "impact" amounts live on a separate priority layer
   * that small hits can never drown out.
   */
  private addCameraShake(amount: number, priority: 'spam' | 'impact' = 'impact'): void {
    const scaled = amount * this.effectShakeScale;
    if (priority === 'spam') {
      this.cameraShake = Math.min(2.2, this.cameraShake + scaled);
      return;
    }
    this.cameraShakeImpact = Math.min(3.5, this.cameraShakeImpact + scaled);
    this.cameraShake = Math.min(3.5, Math.max(this.cameraShake, this.cameraShakeImpact));
  }

  public pushEpicNotice(text: string, tone: EpicNoticeTone = 'cyan', duration = 1.65): void {
    this.epicNoticeSeq++;
    this.epicNotice = { id: this.epicNoticeSeq, text, tone };
    this.epicNoticeTimer = duration;
  }

  /**
   * Window drags fire `resize` dozens of times. Every call reallocates the
   * drawing buffer and every post-processing render target, so coalesce the
   * burst into one rAF and ignore no-op sizes (mobile URL-bar jitter).
   */
  private handleResize = (): void => {
    if (this.resizeRaf) return;
    this.resizeRaf = requestAnimationFrame(() => {
      this.resizeRaf = 0;
      const parent = this.renderer.domElement.parentElement;
      const width = parent?.clientWidth || window.innerWidth;
      const height = parent?.clientHeight || window.innerHeight;
      if (width <= 0 || height <= 0) return;
      const dpr = this.getEffectiveDpr(this.sandbox.graphicsQuality);
      if (width === this.viewportWidth && height === this.viewportHeight && dpr === this.viewportDpr) return;
      this.viewportWidth = width;
      this.viewportHeight = height;
      this.viewportDpr = dpr;
      this.camera.aspect = width / height;
      this.camera.updateProjectionMatrix();
      this.renderer.setPixelRatio(dpr);
      this.renderer.setSize(width, height);
      this.post.resize(Math.floor(width * dpr), Math.floor(height * dpr));
    });
  };

  private hasActiveStarSpell(): boolean {
    return (['primary', 'heavy', 'signature', 'utility'] as const).some(slot => {
      const behavior = getSpellBehavior(this.grimoire.getActiveSlotSpellId(slot));
      return behavior === 'star_primary' || behavior === 'star_hasta' || behavior === 'star_hasta_atrum' ||
        behavior === 'star_flagellum' || behavior === 'star_flagellum_atrum' || behavior === 'star_conjunction';
    });
  }

  private hasAtrumStarActive(): boolean {
    if (this.getActiveDefense() === 'quintile_atrum_scutum') return true;
    return (['primary', 'heavy', 'signature', 'utility'] as const).some(slot => {
      const behavior = getSpellBehavior(this.grimoire.getActiveSlotSpellId(slot));
      return behavior === 'star_hasta_atrum' || behavior === 'star_flagellum_atrum';
    });
  }

  private starSystemsVisible(): boolean {
    const defense = this.getActiveDefense();
    return this.hasActiveStarSpell() || defense === 'quartile_scutum' || defense === 'quintile_atrum_scutum';
  }

  private hasActiveLimitlessSpell(): boolean {
    return LIMITLESS_SLOTS.some(slot => {
      const behavior = getSpellBehavior(this.grimoire.getActiveSlotSpellId(slot));
      return behavior === 'limitless_blue' || behavior === 'limitless_red' || behavior === 'limitless_purple';
    });
  }

  private hasBehaviorInAnyDeck(behavior: SpellBehavior): boolean {
    return DECK_ORDER.some(deckId =>
      (['primary', 'heavy', 'signature', 'utility'] as const).some(slot =>
        hasSpellBehavior(this.grimoire.getDeck(deckId).slots[slot], behavior)));
  }

  private showBluePreview(): boolean {
    return hasSpellBehavior(this.grimoire.getActiveSlotSpellId('primary'), 'limitless_blue') &&
      !this.player.isLimitlessRedCharging() && this.hasActiveLimitlessSpell();
  }

  private speechEquipped(): boolean {
    return hasSpellBehavior(this.grimoire.getActiveSlotSpellId('signature'), 'jugon');
  }

  private canAffordSpeech(command: SpeechCommand): boolean {
    return this.sandbox.infiniteMana || this.player.mana >= SPEECH_COMMANDS[command].mana;
  }

  private speechAim(command: SpeechCommand): SpeechAim {
    const dir = this.player.getCameraForward();
    const eye = this.player.pos.clone().add(new THREE.Vector3(0, .68, 0));
    // Don't start on the far side of cover if casting point-blank into a wall.
    const muzzle = this.world.raycast(eye, dir, 2.9);
    const origin = eye.addScaledVector(dir, muzzle ? Math.max(0, muzzle.distance - .24) : 2.9);
    if (this.sandbox.targetLock && isBossWord(command)) {
      const toBoss = this.boss.pos.clone().sub(origin);
      const length = toBoss.length();
      if (length > 1 && dir.dot(toBoss) > .955 * length) dir.copy(toBoss).divideScalar(length);
    }
    return { origin, dir };
  }

  private handleSpeechInput(): void {
    if (!this.speechEquipped() || this.boss.isDefeated() || this.player.hp <= 0 || this.player.isLaunched() || this.projectiles.isBeamClashActive()) return;
    const pressed = this.input.speechSlotsPressed();
    if (!pressed.size && !this.input.wasSalvoPressed()) return;
    const preset = this.jugonDeck.getActivePreset();
    const commands = this.jugonCastCommands ??= [];
    commands.length = 0;
    if (pressed.size) for (const slot of pressed) commands.push(preset.slots[slot]);
    else commands.push(jugonRepeat(preset));
    let lastCast: SpeechCommand | null = null;
    for (const command of commands) {
      if (!this.speech.canCast(command) || !this.canAffordSpeech(command)) continue;
      if (!this.speech.tryCast(command, this.speechAim(command))) continue;
      if (!this.sandbox.infiniteMana) this.player.mana -= SPEECH_COMMANDS[command].mana;
      lastCast = command;
      this.audio.playCursedSpeech('breath', command, 0);
    }
    if (lastCast) this.jugonDeck.rememberCast(lastCast);
  }

  private stepSpeech(dt: number): void {
    if (!this.speech.waves.length) return;
    if (!this.speechEquipped() || this.player.isLaunched() || this.player.hp <= 0 || this.projectiles.isBeamClashActive()) {
      this.speech.cancelWindups();
    }
    if (!this.speech.waves.length || this.player.hp <= 0 || this.boss.isDefeated()) return;
    const events = this.speech.stepWaves(dt, command => this.speechAim(command), {
      from: this.bossFlight.pos, to: this.boss.pos, radius: this.boss.radius, vel: this.bossFlight.vel,
    }, this.speechRay, this.world.obstacles);
    for (const { wave, released, hit, wall, breaks, freezeStarted } of events) {
      if (released) {
        this.audio.playCursedSpeech('word', wave.command, 0);
        this.addCameraShake(.82, 'impact');
        this.blinkFovPunch = Math.max(this.blinkFovPunch, 3.3 * this.effectFovScale);
      }
      if (wave.age >= 0 && (wave.command === 'die' || wave.command === 'erase')) {
        const funnelKills = this.boss.destroyOrbitingFunnelsInCone(
          wave.origin,
          wave.direction,
          wave.reach,
          CURSED_SPEECH.baseRadius,
          CURSED_SPEECH.spread,
          wave.command === 'erase',
        );
        const erasedBeams = wave.command === 'erase'
          ? this.projectiles.eraseBeamsInCone(
              wave.origin,
              wave.direction,
              wave.reach,
              CURSED_SPEECH.baseRadius,
              CURSED_SPEECH.spread,
            )
          : 0;
        if (funnelKills + erasedBeams > 0) this.speech.recordContacts(wave, funnelKills + erasedBeams);
      }
      if (freezeStarted) {
        const freezeCenter = freezeStarted.center;
        this.speechVfx.echo(freezeCenter, SPEECH_UP, 'freeze_time', CURSED_SPEECH.freezeRadius * .56, .72);
        const [pan, level] = this.speechAudibility(freezeCenter);
        this.audio.playCursedSpeech('bind', 'freeze_time', pan, level);
        this.addCameraShake(1.18 * level, 'impact');
        this.blinkFovPunch = Math.max(this.blinkFovPunch, 4.4 * level * this.effectFovScale);
      }
      if (hit) {
        const { command } = hit;
        const { direction } = wave;
        if (this.boss.trySpeechBind(command, command === 'blast_away' ? wave.origin : this.player.pos, direction)) {
          const [pan, level] = this.speechAudibility(hit.point);
          if (command === 'erase') {
            this.speechVfx.eraseImplosion(hit.point, direction, 24);
            this.audio.playCursedSpeech('bind', 'erase', pan, level);
            this.addCameraShake(1.55 * level, 'impact');
            this.blinkFovPunch = Math.max(this.blinkFovPunch, 5.2 * level * this.effectFovScale);
          } else {
            const echoDir = command === 'launch' ? SPEECH_UP : command === 'crush' ? SPEECH_DOWN : direction;
            const blast = command === 'blast_away', launch = command === 'launch', dieExec = command === 'die';
            const radius = blast || dieExec ? 26 : launch ? 17.4 : command === 'crush' ? 10 : command === 'silence' ? 6.5 : command === 'weaken' ? 7.8 : 8.4;
            const point = blast || launch || dieExec ? this.boss.pos : hit.point;
            this.speechVfx.echo(point, echoDir, command, radius, blast || launch || dieExec ? .66 : .54);
            this.audio.playCursedSpeech('bind', command, pan, level);
            const recoil = blast || dieExec ? 2.04 : launch ? 1.36 : .68;
            this.addCameraShake(recoil * level, 'impact');
            if (blast || launch || dieExec) {
              this.blinkFovPunch = Math.max(this.blinkFovPunch, (blast || dieExec ? 5.8 : 4.7) * level * this.effectFovScale);
              if (blast && this.boss.speechMotion === 'blast_away' && this.sandbox.impactFrames) {
                this.post.triggerSpeechImpact('silhouette', .175, point, this.camera, this.effectFlashScale);
              }
            }
          }
        } else this.speech.report(wave.command, 'denied');
      }
      if (wave.command === 'erase') {
        let erasedCount = 0;
        for (const { obstacle, point, normal } of breaks) {
          if (!canSpeechBreak(obstacle)) continue;
          this.monolithSlicer.eraseFromArena(obstacle, this.world.obstacles);
          this.speechVfx.eraseImplosion(point, normal, Math.min(20, 6.2 + Math.min(obstacle.size.x, obstacle.size.z) * 0.78));
          if (erasedCount++ === 0) {
            const [pan, level] = this.speechAudibility(point);
            this.audio.playCursedSpeech('erase', 'erase', pan, level);
            this.addCameraShake(1.12 * level, 'impact');
          }
        }
        if (erasedCount) this.speech.recordContacts(wave, erasedCount);
      } else {
        let broken = 0;
        for (const { obstacle, point, normal } of breaks) {
          if (!canSpeechBreak(obstacle)) continue;
          if (obstacle.breakable) {
            if (!this.world.shatterBreakable(obstacle)) continue;
            this.destruction.shatterPillar(obstacle.center, obstacle.size);
          } else {
            this.destruction.spawnEaPulverization?.(obstacle, point, wave.direction, 0xd8b48a, 0x8c7b6b);
            if (obstacle.box.min.y <= 1.5) {
              this.destruction.spawnCrater?.(
                new THREE.Vector3(obstacle.center.x, 0.2, obstacle.center.z),
                SPEECH_UP,
                Math.min(26, Math.max(9.5, Math.min(obstacle.size.x, obstacle.size.z) * 0.65)),
              );
            }
            if (this.monolithSlicer) this.monolithSlicer.pulverize(obstacle, this.world.obstacles);
            else { obstacle.intact = false; obstacle.mesh.visible = false; }
          }
          this.speechVfx.fracture(point, normal, Math.min(22, 6.6 + Math.min(obstacle.size.x, obstacle.size.z) * 0.85));
          if (broken++ === 0) {
            const [pan, level] = this.speechAudibility(point);
            this.audio.playCursedSpeech('fracture', 'break', pan, level);
            this.addCameraShake(1.48 * level, 'impact');
            this.post.addImpactDust(.25 * level * this.effectFlashScale);
          }
        }
        if (broken) this.speech.recordContacts(wave, broken);
      }
      if (wall && !breaks.some(contact => contact.obstacle === wall.obstacle)) {
        const { point, normal, distance } = wall;
        this.speechVfx.echo(point, normal, wave.command, Math.min(11.2, 2.8 + distance * .10), .38);
        const [pan, level] = this.speechAudibility(point);
        this.audio.playCursedSpeech('surface', wave.command, pan, level * .77);
      }
    }
  }

  private readonly onSpeechRedirect = (event: SpeechRedirect): void => {
    this.speechVfx.redirect(event);
    if (event.cue) {
      this.audio.playCursedSpeech('redirect', event.command, ...this.speechAudibility(event.point));
    }
  };

  private resolveSpeechSlam(word: SpeechSlam, point: THREE.Vector3, normal: THREE.Vector3, power: number): void {
    const crush = word === 'crush';
    this.speechVfx.slam(point, normal, word, power);
    const [pan, level] = this.speechAudibility(point);
    this.audio.playCursedSpeech('slam', word, pan, level * (.83 + .17 * power));
    this.addCameraShake((crush ? 2.65 + .94 * power : 1.56 + .72 * power) * level, 'impact');
    this.blinkFovPunch = Math.max(this.blinkFovPunch, (crush ? 6.8 : 4.5) * level * this.effectFovScale);
    this.post.addImpactDust((crush ? .54 : .36) * level * this.effectFlashScale);
    if (this.sandbox.impactFrames) this.post.triggerSpeechImpact(crush ? 'jugon_crush' : 'halftone',
      crush ? .245 : .135, point, this.camera, this.effectFlashScale);
  }

  private speechAudibility(point: THREE.Vector3): [number, number] {
    const offset = (this.speechOffset ?? new THREE.Vector3()).copy(point).sub(this.camera.position);
    const distance = offset.length();
    const right = this.player.getCameraRight(this.speechRight ?? new THREE.Vector3());
    return [offset.dot(right) / Math.max(distance, 1), 1 / (1 + distance * .006)];
  }

  private eaAim(phase: 'focus' | 'beam', age: number, tracking = false, allowLock = true): EaBearing {
    const forward = this.player.getCameraForward();
    const free = { direction: forward, bossLocked: false };
    if (!allowLock || this.boss.isDefeated()) return free;
    const toBoss = this.boss.pos.clone().sub(this.player.pos);
    const distance = toBoss.length();
    const cone = this.sandbox.targetLock ? EA.assistCosine : EA.lockCosine;
    if (!tracking && (distance < 6 || forward.dot(toBoss) < cone * distance)) return free;
    const right = this.player.getCameraRight();
    const aim = aimEaAt(phase, age, this.player.pos, forward, right, this.boss.pos);
    if (!tracking) {
      const { tip } = poseEa({ phase, age, direction: aim }, this.player.pos, forward, right);
      // Require a clear shot to acquire. Existing locks survive strafing or
      // momentary cover; real surfaces still clip the beam before damage.
      const reach = this.boss.pos.clone().sub(tip).dot(aim) - this.boss.radius * .6;
      if (reach > 0 && this.world.raycast(tip, aim, reach)) return free;
    }
    return { direction: aim, bossLocked: true };
  }

  private eaBarrel(direction: THREE.Vector3, age: number): EaPath {
    const pose = poseEa({ phase: 'beam', age, direction }, this.player.pos, direction, this.player.getCameraRight());
    return lockEaPath(pose.tip, direction);
  }

  private canAffordEa(): boolean { return this.sandbox.infiniteMana || this.player.mana >= EA.manaCost; }

  private cueEa(beat: EaPhase): void {
    if (beat === 'hover') this.audio.playEa('hover', .20);
    else if (beat === 'unseal' || beat === 'recall' || beat === 'charge' || beat === 'focus' || beat === 'dissolve') {
      this.audio.playEa(beat, .18);
    } else if (beat === 'forge') {
      this.audio.playEa('forge', .18);
      this.post.addFlash(.12 * this.effectFlashScale);
      this.addCameraShake(.35, 'impact');
      this.pushEpicNotice('EA · PEDANG PEMBELAH', 'gold', 1.45);
    } else if (beat === 'aim') this.audio.playEa('star', .18);
    else if (beat === 'beam') {
      this.audio.playEa('release', .11);
      this.addCameraShake(1.52, 'impact');
      this.blinkFovPunch = Math.max(this.blinkFovPunch, 6.8 * this.effectFovScale);
      this.post.addFlash(.22 * this.effectFlashScale);
      this.post.addChromaPunch(.74 * this.effectFlashScale);
      if (this.sandbox.impactFrames && this.ea.frame?.phase === 'beam') {
        this.post.strikeEaLens(this.ea.frame.volume.path.origin, this.camera, .79 * this.effectFlashScale);
      }
      this.pushEpicNotice('ENUMA ELISH · LANGIT & BUMI TERBELAH', 'crimson', 1.9);
    }
  }

  private canAffordBoogie(): boolean {
    return this.sandbox.infiniteMana || this.player.mana >= BOOGIE_WOOGIE.manaCost;
  }

  private stepBoogie(rawDt: number, simDt: number, inDuel: boolean): void {
    const equipped = hasSpellBehavior(this.grimoire.getActiveSlotSpellId('utility'), 'smart_clap');
    const deckId = this.grimoire.getActiveDeckId();
    const canAct = inDuel && equipped && this.player.hp > 0 && !this.projectiles.isBeamClashActive();
    const aimDir = this.player.getCameraForward();
    const eyePos = this.player.pos.clone().add(new THREE.Vector3(0, 1.35, 0));

    const playerCandidate: BoogieTargetCandidate = {
      id: 'player',
      kind: 'player',
      label: 'PEMAIN',
      pos: this.player.pos.clone(),
      radius: this.player.radius,
      applySwap: (newPos, oldPartnerPos, partnerKind) => {
        const lookAt =
          partnerKind === 'boss'
            ? oldPartnerPos
            : !this.boss.isDefeated()
              ? this.boss.pos
              : null;
        this.player.applyBoogieSwap(newPos, lookAt);
      },
    };

    const candidates: BoogieTargetCandidate[] = [];
    if (canAct) {
      if (!this.boss.isDefeated() && !this.boss.isEaPinned()) {
        candidates.push({
          id: 'boss',
          kind: 'boss',
          label: 'ARCHMAGE',
          pos: this.boss.pos.clone(),
          radius: this.boss.radius,
          applySwap: (newPos, oldPartnerPos) => {
            this.boss.applyBoogieSwap(newPos, oldPartnerPos);
          },
        });
      }
      candidates.push(
        ...this.boss.collectBoogieFunnels(),
        ...this.projectiles.collectBoogieProjectiles(() => this.boss.pos),
        ...this.fugaVfx.collectBoogieArrows(() => this.boss.pos),
        ...this.hexShields.collectBoogieAnchors(),
        ...this.monolithSlicer.collectBoogieChunks(),
        ...this.boogie.buildInternalCandidates(this.world.obstacles)
      );
    }

    const threatNearBefore = canAct && this.player.isThreatNearForPerfectClap();
    const trapZones: BoogieTrapZone[] = [];
    if (this.shrineVfx.active) {
      trapZones.push({
        center: this.shrineVfx.center.clone(),
        radius: this.shrineVfx.radius,
        label: 'SHRINE',
      });
    }
    if (this.speech.freezeZone) {
      trapZones.push({
        center: this.speech.freezeZone.center.clone(),
        radius: this.speech.freezeZone.radius,
        label: 'CHRONOS',
      });
    }

    const outcome = this.boogie.step({
      deckId,
      equipped,
      canAct,
      hasMana: this.canAffordBoogie(),
      pressed: equipped && this.input.wasBlinkPressed(),
      held: equipped && this.input.isBlinkHeld(),
      rawDt,
      simDt,
      cooldownRate: this.player.getSpellCooldownRate(),
      eyePos,
      aimDir,
      playerCandidate,
      candidates,
      blindspotActive: this.boss.isBoogieBlindspotActive,
      threatNear: threatNearBefore,
      bossPos: !this.boss.isDefeated() ? this.boss.pos : null,
      trapZones,
      raycast: (origin, dir, maxDist) => this.world.raycast(origin, dir, maxDist),
      onAimStart: () => this.audio.playBoogieAimHum(),
    });

    if (!outcome) return;

    if (outcome.kind === 'feint') {
      this.audio.playBoogieClap(true);
      this.boogieVfx.spawnFeintBurst(this.player.pos.clone().addScaledVector(aimDir, 1.55));
      const baited = this.boss.applyBoogieFeint(this.player.pos, outcome.mindgameBreak);
      if (baited && outcome.mindgameBreak) {
        this.addCameraShake(1.05, 'impact');
        this.post.addFlash(0.28 * this.effectFlashScale);
        this.post.addChromaPunch(0.82 * this.effectFlashScale);
        if (this.sandbox.impactFrames) {
          this.triggerImpactFrame('halftone', 0.08, this.boss.pos);
          this.triggerHitstop(0.065);
        }
        this.pushEpicNotice('不義遊戯 · 530,000 IQ MINDGAME BREAK!', 'gold', 1.85);
      } else {
        this.addCameraShake(0.24, 'impact');
        if (baited) {
          this.pushEpicNotice('不義遊戯 · FEINT CLAP! (HEX TERKECOH)', 'cyan', 1.15);
        }
      }
      return;
    }

    // Real instantaneous spatial transposition (`swap`)!
    if (!this.sandbox.infiniteMana) {
      this.player.mana = Math.max(0, this.player.mana - BOOGIE_WOOGIE.manaCost);
    }
    this.audio.playBoogieClap(false);
    this.boogieVfx.spawnSwapBurst(outcome.entityA.from, outcome.entityB.from);
    this.addCameraShake(0.62, 'impact');
    this.post.addFlash(0.16 * this.effectFlashScale);
    this.post.addChromaPunch(0.45 * this.effectFlashScale);
    this.blinkFovPunch = Math.max(this.blinkFovPunch, 4.4 * this.effectFovScale);
    if (this.sandbox.impactFrames) {
      this.triggerHitstop(BOOGIE_WOOGIE.hitstop);
    }

    const playerInvolved = outcome.entityA.kind === 'player' || outcome.entityB.kind === 'player';
    const bossInvolved = outcome.entityA.kind === 'boss' || outcome.entityB.kind === 'boss';

    let armedSelfHits = 0;
    if (bossInvolved && !this.boss.isDefeated()) {
      this.boss.adjustBoogieDisorient(outcome.disorientBonus, outcome.adaptedPenalty);
      armedSelfHits = this.projectiles.armBoogieFriendlyFire(this.boss.pos, BOOGIE_WOOGIE.friendlyFireRadius);
    }

    if (playerInvolved) {
      // Carry over any live roaring Player Arcane Beam instantaneously to the new position & aim!
      this.projectiles.relocateActivePlayerBeams(
        this.player.pos.clone().add(new THREE.Vector3(0, 1.15, 0)),
        this.player.getCameraForward()
      );
      this.updateCamera(0.016, false, true);
    }

    if (playerInvolved && threatNearBefore) {
      this.boogie.refundCharge(deckId);
      this.player.triggerPerfectClapReward(BOOGIE_WOOGIE.perfectDodgeManaBonus);
      this.pushEpicNotice('不義遊戯 · PERFECT CLAP!', 'cyan', 1.45);
    } else if (outcome.smartReason === 'finisher_delivery') {
      this.pushEpicNotice('530,000 IQ · DELIVERY CLAP!', 'gold', 1.5);
    } else if (outcome.smartReason === 'trap_zone') {
      this.pushEpicNotice('530,000 IQ · DOMAIN TRAP SWAP!', 'cyan', 1.45);
    } else if (armedSelfHits > 0) {
      this.pushEpicNotice('不義遊戯 · COUNTER SWAP!', 'cyan', 1.3);
    } else if (outcome.tacticalPair && !playerInvolved) {
      this.pushEpicNotice(`不義遊戯 · ${outcome.entityA.label} ⇄ ${outcome.entityB.label}`, 'cyan', 1.25);
    } else if (outcome.rhythmStacks >= 3) {
      this.pushEpicNotice(`不義遊戯 · POLYRHYTHM 連拍 ×${outcome.rhythmStacks}!`, 'cyan', 1.15);
    }
  }

  private stepEa(dt: number, inDuel: boolean): EaBeamFrame | null {
    const equipped = hasSpellBehavior(this.grimoire.getActiveSlotSpellId('utility'), 'ea_beam');
    const canRitual = inDuel && equipped && this.player.hp > 0 && !this.boss.isDefeated() &&
      !this.player.isLaunched() && !this.projectiles.isBeamClashActive();
    if (!canRitual) this.ea.cancelRitual();
    const previousCharge = this.ea.frame?.phase === 'charge' ? this.ea.frame.age : 0;
    const pressed = equipped && this.input.wasBlinkPressed();
    if (pressed) this.ea.steerManually();
    const beam = this.ea.step(dt, this.player.getSpellCooldownRate(), {
      aim: (phase, age, locked, allow) => {
        const active = this.ea.frame;
        if ((!inDuel || this.player.hp <= 0) && active?.phase === 'beam') return { direction: active.direction, bossLocked: false };
        return this.eaAim(phase, age, locked, allow);
      },
      barrel: (dir, age) => this.eaBarrel(dir, age), beat: b => this.cueEa(b),
      stopAtSurface: (path, reach, width) => clipEaPath(path, reach, width, this.world.obstacles),
    });
    const charge = this.ea.frame?.phase === 'charge' ? this.ea.frame.age : 0;
    if ([.72, 1.46, 2.10].some(t => previousCharge < t && charge >= t)) this.audio.playEa('spark', .27, .76);
    if (pressed && this.ea.tryBegin(canRitual, this.canAffordEa())) {
      if (!this.sandbox.infiniteMana) this.player.mana -= EA.manaCost;
      this.audio.playEa('summon', .20);
      this.pushEpicNotice('BABYLON · KUNCI PERBENDAHARAAN', 'gold', 1.15);
    }
    if (beam) this.resolveEaBeam(beam, dt, inDuel && this.player.hp > 0);
    if (this.ea.frame?.phase !== 'beam') this.boss.releaseEaPin();
    return beam;
  }

  private resolveEaBeam(beam: EaBeamFrame, dt: number, inDuel: boolean): void {
    const { volume } = beam;
    const { path } = volume;
    if (inDuel) {
      while (!this.boss.isDefeated()) {
        const pulse = eaBossPulse(beam, dt, this.bossFlight.pos, this.boss.pos, this.boss.radius);
        if (!pulse) break;
        const point = this.bossFlight.pos.clone().lerp(this.boss.pos, pulse.time);
        const push = pulse.first ? eaContactBearing(volume, pulse.time) : path.dir;
        if (!this.boss.takeEaHit(point, push, pulse.first)) continue;
        if (!pulse.first) {
          this.eaVfx.burnPulse(point, path.rotation);
          continue;
        }
        this.eaVfx.impact(point, path.rotation, 15.8);
        this.destruction.spawnDust(point, push.clone().multiplyScalar(36), 2.1, 18.2, 1.04, .81, false, 0xac2b38);
        this.audio.playEa('rubble', 0, 1.07);
        this.addCameraShake(1.27, 'impact');
        this.post.addImpactDust(.44 * this.effectFlashScale);
        this.post.addChromaPunch(.64 * this.effectFlashScale);
        if (this.sandbox.impactFrames) {
          this.post.strikeEaLens(point, this.camera, .88 * this.effectFlashScale);
          this.triggerHitstop(.049);
        }
      }
    }
    const stop = volume.front >= path.length - .018 ? path.stop : null;
    if (!stop) { beam.terminal = null; return; }
    const current = beam.terminal;
    const fresh = !current || current.stop.kind !== stop.kind ||
      (current.stop.kind === 'terrain' && stop.kind === 'terrain' && current.stop.obstacle !== stop.obstacle);
    if (fresh) beam.terminal = { stop, since: beam.age, nextPulse: beam.age };
    else current.stop = stop;
    const terminal = beam.terminal!;
    const { point, normal } = stop;
    const rim = THREE.MathUtils.clamp(eaRadius(path.length) * volume.radiusScale, 4.3, 36);
    const at = point.clone().addScaledVector(normal, .22);
    const up = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), normal);
    const distance = point.distanceTo(this.camera.position);
    const pan = at.clone().sub(this.camera.position).dot(this.player.getCameraRight()) / Math.max(distance, 1);
    const power = eaBeamPower(beam.age);
    const rock = stop.kind === 'terrain' ? stop.obstacle : null;
    if (power > .12 && beam.age >= terminal.nextPulse) {
      if (fresh || stop.kind === 'floor') {
        if (stop.kind === 'floor') {
          this.eaVfx.scorchImpact(point, path.dir, rim);
          this.destruction.spawnGroundDustRing(at, .08, rim * (fresh ? 4.36 : 1.84));
          if (fresh) this.destruction.spawnEaFloorStrike(point, path.dir, rim);
        }
        if (fresh) {
          this.eaVfx.impact(at, up, rim * 1.12);
          this.audio.playEa('rubble', pan, 1.18 / (1 + distance * .010));
          this.addCameraShake(1.40 / (1 + distance * .019), 'impact');
          this.post.addImpactDust(.39 * this.effectFlashScale / (1 + distance * .015));
          if (this.sandbox.impactFrames) this.post.strikeEaLens(at, this.camera, .76 * this.effectFlashScale / (1 + distance * .0038));
        }
      }
      const rebound = path.dir.clone().addScaledVector(normal, .68 - 1.8 * path.dir.dot(normal)).normalize().multiplyScalar(fresh ? 38 : 21);
      this.destruction.spawnDust(at, rebound, fresh ? 2.65 : 1.24, rim * (fresh ? 1.85 : 1.31), 1.19, .72, false, 0x79263d);
      terminal.nextPulse = beam.age + (fresh ? .31 : .55);
    }
    if (rock && !rock.eaBedrock && rock.intact !== false && rock.mesh.visible && power > .12) {
      // Let the leading surface flare before the monolith actually gives.
      // Until then neither the rays nor the volume reach targets behind it.
      const bore = rock.breakable || rock.isSlicedChunk ? .102 : THREE.MathUtils.clamp(.17 + rock.size.length() * .0012, .19, .40);
      if (beam.age - terminal.since >= bore) {
        this.destruction.spawnEaPulverization(rock, point, path.dir);
        this.monolithSlicer.pulverize(rock, this.world.obstacles);
        this.eaVfx.impact(at, up, rim * 1.35);
        this.audio.playEa('rubble', pan, 1.02 / (1 + distance * .006));
        this.addCameraShake(.78 / (1 + distance * .011), 'impact');
      }
    }
  }

  private updateEaAudio(): void {
    const f = this.ea.frame;
    if (f?.phase === 'beam') this.audio.setEaLoop('beam', eaBeamPower(f.age), eaRotor(f.phase, f.age).speed);
    else if (f?.phase === 'forge' || f?.phase === 'reveal') this.audio.setEaLoop('forge', f.phase === 'forge' ? .18 + .61 * eaEase(f.age, 0, .38) : .79 - .55 * eaEase(f.age, 0, EA_TIMES.reveal));
    else if (f?.phase === 'charge' || f?.phase === 'aim') {
      const speed = eaRotor(f.phase, f.age).speed;
      this.audio.setEaLoop('rotor', .24 + .76 * Math.sqrt(speed), speed);
    } else if (f?.phase === 'focus') this.audio.setEaLoop('rotor', .15 * (1 - f.age / EA_TIMES.focus), .87);
    else if (f?.phase === 'unseal' || f?.phase === 'lattice' || f?.phase === 'recall') {
      this.audio.setEaLoop('lattice', f.phase === 'unseal' ? eaEase(f.age, 0, EA_TIMES.unseal) :
        f.phase === 'recall' ? 1 - eaEase(f.age, 0, EA_TIMES.recall) : 1);
    } else this.audio.setEaLoop(null);
  }

  private syncLimitlessLens(): void {
    const anchor = this.limitless.getLensAnchor();
    if (!anchor) {
      this.post.clearGravityLens();
      return;
    }
    this.lensPoint.copy(anchor.pos).project(this.camera);
    if (this.lensPoint.z < -1 || this.lensPoint.z > 1) {
      this.post.clearGravityLens();
      return;
    }
    const cx = this.lensPoint.x * .5 + .5;
    const cy = this.lensPoint.y * .5 + .5;
    if (cx < -.2 || cx > 1.2 || cy < -.2 || cy > 1.2) {
      this.post.clearGravityLens();
      return;
    }
    this.camera.getWorldDirection(this.lensDir);
    this.lensRight.crossVectors(this.lensDir, this.camera.up).normalize();
    this.lensEdge.copy(anchor.pos).addScaledVector(this.lensRight, anchor.radius).project(this.camera);
    const radius = Math.max(.035, Math.abs(this.lensEdge.x - this.lensPoint.x) * .5);
    this.post.setGravityLens(cx, cy, radius, anchor.strength, anchor.color);
  }

  private loop = (now: number): void => {
    this.rafId = requestAnimationFrame(this.loop);

    const elapsed = Math.max(0, (now - this.lastTime) / 1000);
    const rawDt = Math.min(0.04, Math.max(0.0005, elapsed));
    // Sleep and Silence count active-duel seconds, not hitstop/slow-mo time.
    const speechDt = document.hidden ? 0 : Math.min(.25, elapsed);
    this.lastTime = now;

    // FPS counter
    this.fpsFrames++;
    this.fpsAccum += rawDt;
    if (this.fpsAccum >= 0.4) {
      this.currentFps = Math.round(this.fpsFrames / this.fpsAccum);
      this.fpsFrames = 0;
      this.fpsAccum = 0;
    }

    // Global hotkeys (R = Reset, T = Slow-Mo toggle, Tab = Target Lock-On toggle, V = 1st/3rd Person Camera)
    if (this.input.wasKeyPressed('KeyR')) {
      this.resetMatch();
    }
    if (this.input.wasKeyPressed('KeyT') && this.input.isPlayActive) {
      this.sandbox.slowMo = !this.sandbox.slowMo;
    }
    if (this.input.wasKeyPressed('Tab') && this.input.isPlayActive) {
      this.sandbox.targetLock = !this.sandbox.targetLock;
    }
    if (this.input.wasKeyPressed('KeyV') && this.input.isPlayActive) {
      this.toggleFirstPerson();
    }
    if (this.input.wasKeyPressed('KeyI') && this.input.isPlayActive) {
      this.toggleInfinityVeil();
    }
    this.infinityVeil.sync(this.player.pos);
    this.infinityVeil.update(rawDt);
    if (this.input.wasDeckSwapPressed() && this.input.isPlayActive) {
      this.swapGrimoireDeck();
    }
    if (this.input.wasJugonSwapPressed() && this.input.isPlayActive && this.matchStatus === 'playing' && this.speechEquipped()) {
      const next = this.jugonDeck.swap();
      this.audio.playGrimoireSwap(next === 'J2');
    }

    // Update post-processor timers in real time (impact frames stay snappy even during hitstop!)
    if (!this.sandbox.impactFrames) {
      this.post.clearDelugeImpact();
      this.post.clearSpeechImpact();
    }
    this.post.update(rawDt);
    this.cameraShake = Math.max(0, this.cameraShake - rawDt * 4.2);
    this.cameraShakeImpact = Math.max(0, this.cameraShakeImpact - rawDt * 4.2);
    if (this.cameraShakeImpact <= 0.005) this.cameraShakeImpact = 0;
    if (this.epicNoticeTimer > 0) {
      this.epicNoticeTimer = Math.max(0, this.epicNoticeTimer - rawDt);
      if (this.epicNoticeTimer <= 0) {
        this.epicNotice = null;
      }
    }

    // TRUE FREEZE-FRAME HIT-PAUSE ("jeda sementara di timing hit nya dan langsung melesat"!)
    // Locks simulation completely frozen (simDt = 0) while the 4-stage Impact Frame flashes,
    // then on the exact frame hitstop ends, releases queued supersonic knockback launches instantaneously!
    let simDt = rawDt;
    if (this.hitstopTimer > 0) {
      this.hitstopTimer = Math.max(0, this.hitstopTimer - rawDt);
      simDt = 0;
      if (this.hitstopTimer <= 0) {
        this.player.releaseQueuedLaunch();
        this.boss.releaseQueuedLaunch();
        simDt = rawDt;
      }
    } else if (this.shrineSlowMoTimer > 0) {
      this.shrineSlowMoTimer = Math.max(0, this.shrineSlowMoTimer - rawDt);
      simDt = rawDt * 0.32;
    } else if (this.limitlessSlowMoTimer > 0) {
      this.limitlessSlowMoTimer = Math.max(0, this.limitlessSlowMoTimer - rawDt);
      simDt = rawDt * this.limitlessSlowMoScale;
    } else if (this.perfectDodgeSlowTimer > 0) {
      this.perfectDodgeSlowTimer = Math.max(0, this.perfectDodgeSlowTimer - rawDt);
      simDt = rawDt * 0.28;
    } else if (this.player.isBlinkAiming() || this.boogie.isTacticalAiming) {
      simDt = rawDt * 0.25;
    } else if (this.player.getWcsChantStage() === 3) {
      // King of Curses Twin Meteors near-time-freeze pressure right before the world splits!
      simDt = rawDt * 0.30;
    } else if (this.player.getWcsChantStage() === 2) {
      simDt = rawDt * 0.56;
    } else if (this.sandbox.slowMo) {
      simDt = rawDt * 0.34;
    }
    this.post.setBlinkAimTint(this.player.isBlinkAiming() || this.boogie.isTacticalAiming ? 1.0 : 0.0);
    this.post.setWcsChantTint(this.player.getWcsChantProgress());
    this.blinkFovPunch = Math.max(0, this.blinkFovPunch - rawDt * 72);

    if (simDt > 0) {
      this.world.update(simDt);
    }

    // The quiet/paused path has no target movement for VFX that are still settling.
    this.bossFlight.pos.copy(this.boss.pos);
    this.bossFlight.vel.set(0, 0, 0);
    if (this.input.isPlayActive) {
      let speechTurn: SpeechTurnProbe | undefined;
      const fpVisualNow = this.sandbox.firstPerson && !this.projectiles.isBeamClashActive();
      this.player.setFirstPersonVisualMode(fpVisualNow);
      if (this.matchStatus === 'playing') {
        this.duelTime += rawDt;
        const motion = this.boss.speechMotion;
        const silenced = this.boss.speechSilenceLeft > 0;
        const weakened = this.boss.isWeakened;
        const freezeBefore = this.speech.freezeZone;
        this.hadFreezeZone = freezeBefore !== null;
        if (freezeBefore) this.prevFreezeCenter.copy(freezeBefore.center);
        this.speech.tick(simDt, speechDt, motion, this.player.getSpellCooldownRate(), silenced, weakened);
        if (!this.speechEquipped()) this.speech.cancelWindups();
        if (this.hadFreezeZone && !this.speech.freezeZone) {
          this.speechVfx.echo(this.prevFreezeCenter, SPEECH_UP, 'freeze_time', CURSED_SPEECH.freezeRadius * .42, .48);
          this.audio.playCursedSpeech('chronos_thaw', 'freeze_time', ...this.speechAudibility(this.prevFreezeCenter));
        }
        const word = this.boss.speechBinding;
        const wasLanded = word?.landed;
        const damageTicks = word?.damageTicks ?? 0;
        if (simDt <= 0) {
          this.boss.stepSpeechSilence(speechDt);
          this.boss.stepSpeechWeaken(speechDt);
          this.boss.stepSpeechBinding(0, speechDt, this.player.pos);
        }
        // The off switch still works when other inputs are paused by hitstop.
        // Switching decks is harmless; removing the spell from both isn't.
        if (this.enkidu.active && (
          (simDt <= 0 && hasSpellBehavior(this.grimoire.getActiveSlotSpellId('signature'), 'binding') && this.input.wasSalvoPressed()) ||
          !this.hasBehaviorInAnyDeck('binding')
        )) this.enkidu.deactivate();
        if (simDt > 0) {
          this.stepMalevolentShrine(simDt);
          const eaFrame = this.ea.frame;
          const autoLook = (eaFrame?.phase !== 'beam' || eaFrame.bossLocked) && !this.boogie.isTacticalAiming;
          this.player.bossAttackDamageMult = this.boss.attackDamageMultiplier;
          const preZone = this.speech.freezeZone;
          this.boss.setTimeFreezeZone(preZone);
          this.projectiles.setTimeFreezeZone(preZone);
          // Let Stop latch first and let projectile words split the actual
          // flight segment before the player can be hit by a predicted path.
          const waitForWord = this.speech.hasProjectileFront(simDt) ||
            this.speech.waves.some(w => (w.command === 'stop' || w.command === 'freeze_time') && !w.touched && w.age + simDt >= 0);
          this.stepBoogie(rawDt, simDt, true);
          this.player.update(simDt, rawDt, this.input, this.camera, this.boss.pos, !this.boss.isDefeated(), this.sandbox, autoLook, waitForWord);
          this.infinityVeil.sync(this.player.pos);
          this.bossFlight.pos.copy(this.boss.pos);
          this.boss.update(simDt, this.camera.position, this.player.pos, this.player.vel, this.sandbox, speechDt);
          this.bossFlight.vel.subVectors(this.boss.pos, this.bossFlight.pos).multiplyScalar(1 / simDt);
          this.limitless.update(simDt, this.camera, this.player.limitlessAimPoint, this.player.pos, this.showBluePreview());
          this.syncLimitlessLens();
          this.starMagic.update(
            simDt, this.camera, this.player.pos, this.player.limitlessAimPoint,
            this.player.getCameraForward(), this.starSystemsVisible(), this.hasAtrumStarActive(),
          );
          this.stepSpeech(simDt);
          const postZone = this.speech.freezeZone;
          this.boss.setTimeFreezeZone(postZone);
          this.projectiles.setTimeFreezeZone(postZone);
          this.destruction.setTimeFreezeZone(postZone);
          this.monolithSlicer.setTimeFreezeZone(postZone);
          this.player.bossAttackDamageMult = this.boss.attackDamageMultiplier;
          speechTurn = this.speech.projectileProbe(this.speechRay, this.onSpeechRedirect);
          // Resolve beam pressure every active frame; boss bolts are swept later in ProjectileSystem with the same live resolver.
          this.player.processIncomingThreats(simDt, this.sandbox, true);
          this.handleSpeechInput();
          const eaBeam = this.stepEa(simDt, true);
          // Release against the camera view currently shown on screen. The HUD
          // samples once more after the camera moves; no extra rays while idle.
          if (this.projectiles.bolts.some((bolt) => bolt.stagedReveal !== null && !bolt.royalDeluge)) {
            this.player.refreshGateTargeting(this.camera);
          }

          // Section 2.2: Mid-Air Beam Clash takes priority over auto-shield truncation when both beams collide!
          const clashHold = this.input.isFireHeld() || this.input.isBeamChargeHeld();
          const clashTap = this.input.wasClashTapPressed();
          const clashDiffMult =
            (this.sandbox.bossDifficulty === 'hyper'
              ? 1.24
              : this.sandbox.bossDifficulty === 'zen'
                ? 0.78
                : 1.0) * this.boss.clashPushMultiplier;
          const clashStep = this.projectiles.stepBeamClash(
            simDt,
            clashHold,
            clashTap,
            this.boss.phase,
            this.player.pos,
            this.boss.pos,
            clashDiffMult
          );
          if (clashStep.justStarted) {
            this.addCameraShake(1.15);
            this.post.addChromaPunch(1.1);
            this.post.addFlash(0.24);
          }
          if (clashStep.active) {
            this.cameraShake = Math.max(this.cameraShake, 0.32);
          }
          if (clashStep.outcome !== 'none' && !this.infinityVeil.active) {
            if (clashStep.outcome === 'player_win') {
              this.beamClashWins++;
              this.pushEpicNotice('CLASH VICTORY!', 'gold', 1.85);
            } else if (clashStep.outcome === 'draw') {
              this.pushEpicNotice('BEAM CLASH DRAW!', 'cyan', 1.5);
            }
            this.audio.playBeamClashFinish(clashStep.outcome === 'player_win');
            this.player.onBeamClashOutcome(clashStep.outcome, clashStep.clashPoint, this.boss.pos, this.sandbox);
            this.boss.onBeamClashOutcome(clashStep.outcome, clashStep.clashPoint, this.player.pos);
          }

          this.player.interceptIncomingBeamsImmediate(this.sandbox);
          this.projectiles.update(
            simDt,
            this.camera.position,
            this.player.pos,
            this.projectiles.bossTarget?.() ? this.bossFlight : null,
            this.blinkVfx.getActiveDecoyPosition(),
            () => {
              this.blinkVfx.shatterDecoy();
              this.audio.playDecoyShatter();
              this.pushEpicNotice('DECOY BAITED!', 'violet', 1.25);
            },
            eaBeam?.volume,
            {
              probe: speechTurn ?? NO_SPEECH_TURN,
              resolveBossContact: (bolt, end, wall) => this.player.hp > 0 && !this.boss.isDefeated()
                ? this.player.resolveBossBoltSweep(bolt, end, this.sandbox, wall) : null,
            },
          );
          // Sweep against the boss's movement this step, capped by the terrain
          // still standing. A KO during the barrage cancels an unfallen blade.
          if (!this.boss.isDefeated() && this.player.hp > 0) {
            this.player.stepRoyalDelugeFinisher(simDt, this.camera, {
              from: this.bossFlight.pos, to: this.boss.pos, radius: this.boss.radius,
            });
            this.enkidu.update(simDt, this.player.getSpellCooldownRate());
          }
        }

        if (!this.boss.isDefeated() && this.player.hp > 0) {
          let launchLanded = false;
          if (word?.landed && !wasLanded && word.command !== 'crush') {
            const floor = this.boss.pos.clone().addScaledVector(SPEECH_DOWN, this.boss.radius * .88);
            this.speechVfx.echo(floor, SPEECH_UP, word.command, 5.2, word.command === 'sleep' ? .53 : .46);
            if (word.command === 'launch') {
              this.audio.playCursedSpeech('land', word.command, ...this.speechAudibility(floor));
              launchLanded = true;
            }
          }
          if (word?.command === 'crush' && word.damageTicks > damageTicks) {
            const [pan, level] = this.speechAudibility(this.boss.pos);
            this.audio.playCursedSpeech('pulse', 'crush', pan, level);
            this.addCameraShake(.16 * level, 'impact');
          }
          if (motion && !this.boss.speechMotion && !launchLanded && motion !== 'blast_away') {
            this.speechVfx.echo(this.boss.pos, SPEECH_UP, motion, 5.4, .44);
            this.audio.playCursedSpeech('wake', motion, ...this.speechAudibility(this.boss.pos));
          }
          if (silenced && this.boss.speechSilenceLeft <= 0) {
            this.speechVfx.echo(this.boss.pos, SPEECH_UP, 'silence', 4.9, .36);
            this.audio.playCursedSpeech('wake', 'silence', ...this.speechAudibility(this.boss.pos));
          }
          if (weakened && !this.boss.isWeakened) {
            this.speechVfx.echo(this.boss.pos, SPEECH_UP, 'weaken', 4.9, .36);
            this.audio.playCursedSpeech('wake', 'weaken', ...this.speechAudibility(this.boss.pos));
          }
        }
        if (this.boss.isDefeated()) {
          this.matchStatus = 'victory';
          this.ea.cancelRitual();
          this.enkidu.deactivate();
          this.player.abortRoyalDeluge(true);
        } else if (this.player.hp <= 0) {
          this.matchStatus = 'defeat';
          this.ea.cancelRitual();
          this.enkidu.deactivate();
          this.player.abortRoyalDeluge();
          this.explosions.spawn(this.player.pos, 9.5, 1.0);
          this.audio.playExplosion(1.6);
          this.triggerImpactFrame('halftone', 0.17, this.player.pos);
        }
        if (this.matchStatus !== 'playing') {
          this.boss.clearSpeechEffects();
          this.boss.setTimeFreezeZone(null);
          this.projectiles.setTimeFreezeZone(null);
          this.destruction.setTimeFreezeZone(null);
          this.monolithSlicer.setTimeFreezeZone(null);
          this.speech.clearCast();
          this.speechVfx.reset();
          this.audio.setLimitlessBlueLoop(false, 0);
          if (this.ea.frame?.phase === 'beam') this.ea.frame.bossLocked = false;
        }
      } else if (simDt > 0) {
        // Keep VFX/projectiles settling smoothly after victory or defeat
        const eaBeam = this.stepEa(simDt, false);
        this.projectiles.update(eaBeam ? simDt : simDt * .45, this.camera.position, this.player.pos, null, undefined, undefined, eaBeam?.volume);
        this.player.settleRoyalDeluge(simDt);
        this.limitless.update(simDt, this.camera, this.player.limitlessAimPoint, this.player.pos, this.showBluePreview());
        this.syncLimitlessLens();
        this.starMagic.update(
          simDt, this.camera, this.player.pos, this.player.limitlessAimPoint,
          this.player.getCameraForward(), this.starSystemsVisible(), this.hasAtrumStarActive(),
        );
        this.audio.setLimitlessBlueLoop(false, 0);
        this.enkidu.update(simDt);
        this.boss.settleEnkiduSeal(simDt);
        this.audio.updateWind(0);
      }

      if (simDt > 0) {
        this.monolithSlicer.update(simDt);
        if (this.matchStatus === 'playing' && !this.boss.isDefeated()) {
          const guillotine = this.monolithSlicer.sweepBossGuillotineCrush(this.boss.pos, this.boss.radius);
          if (guillotine) {
            this.boss.applyBoogieGuillotine(guillotine.damage, guillotine.point);
            this.addCameraShake(1.15, 'impact');
            this.post.addFlash(0.24 * this.effectFlashScale);
            if (this.sandbox.impactFrames) {
              this.triggerHitstop(0.055);
            }
            this.pushEpicNotice('不義遊戯 · MONOLITH GUILLOTINE!', 'gold', 1.55);
          }
        }
        this.hexShields.update(simDt);
        this.explosions.update(simDt, this.camera.position);
        this.sonicBooms.update(simDt);
        this.dismantleVfx.update(simDt);
        this.cleaveVfx.update(simDt, this.camera.position);
        this.fugaVfx.update(simDt, this.matchStatus === 'playing' ? speechTurn : undefined, this.speech.freezeZone);
        if (speechTurn) this.speech.finishProjectileStep();
        this.worldCuttingSlashVfx.update(simDt);
        this.blinkVfx.update(rawDt, this.camera.position);
        this.rctAmpVfx.update(rawDt);
        this.airStepVfx.update(rawDt);
        this.shrineVfx.update(simDt, this.player.pos, () => {
          this.audio.playShrineCollapse();
          this.addCameraShake(0.65);
        });
      }

      this.enkiduVfx.update(simDt, this.enkidu.frame, this.effectFlashScale);
      this.updateCamera(rawDt, true);
      const eaFrame = this.ea.frame;
      const speechLens = this.speechVfx.update(simDt, this.speech.waves, {
        binding: this.boss.speechBinding,
        motion: this.boss.speechMotion,
        silenceLeft: this.boss.speechSilenceLeft,
        weakenLeft: this.boss.speechWeakenLeft,
        freezeZone: this.speech.freezeZone,
        pos: this.boss.pos,
        vel: this.boss.vel,
      }, this.camera.position, this.projectiles, this.effectFlashScale, fpVisualNow);
      this.post.setSpeechLens(speechLens, this.camera);
      const eaGrade = eaShot(eaFrame).grade;
      const casterForward = this.player.getCameraForward();
      this.post.setEaGrade(eaGrade);
      this.world.setEaSky(eaGrade * .91, eaFrame && 'direction' in eaFrame ? eaFrame.direction : casterForward, rawDt);
      if (eaFrame) this.player.hideEaFocusSigil();
      this.eaVfx.update(simDt, eaFrame, this.camera, this.player.pos, casterForward, this.player.getCameraRight(),
        eaFrame?.phase === 'aim' ? this.eaAim('focus', 0).direction : null, fpVisualNow, this.effectFlashScale, this.renderer.domElement.height);
      this.boogieVfx.update(
        rawDt,
        this.camera.position,
        this.boogie.pebbles,
        this.boogie.imbuedList,
        this.boogie.previewState,
        this.boogie.intentState
      );
      this.updateEaAudio();
      this.destruction.update(simDt, this.camera.position);
    } else {
      this.speechVfx.hide();
      this.post.setSpeechLens(null, this.camera);
      this.eaVfx.hide();
      this.audio.setEaLoop(null);
      this.post.setEaGrade(0, true);
      this.world.setEaSky(0, null, 0);
      this.eaCameraPitch = 0;
      // Live scenic preview when paused / on title screen (always show player monolith in 3rd-person showcase)
      this.player.setFirstPersonVisualMode(false);
      this.demoOrbitTime += rawDt;
      this.boss.syncIdleVisuals(rawDt, this.player.pos);
      this.monolithSlicer.update(rawDt);
      this.hexShields.update(rawDt);
      this.explosions.update(rawDt, this.camera.position);
      this.sonicBooms.update(rawDt);
      this.dismantleVfx.update(rawDt);
      this.cleaveVfx.update(rawDt, this.camera.position);
      this.fugaVfx.update(rawDt);
      this.worldCuttingSlashVfx.update(rawDt);
      this.blinkVfx.update(rawDt, this.camera.position);
      this.rctAmpVfx.update(rawDt);
      this.airStepVfx.update(rawDt);
      this.shrineVfx.update(rawDt * 0.35, this.player.pos);
      this.audio.updateWind(0);

      // Gentle wide camera framing matching reference videos (player lower-third, Boss sigil high in sky)
      const angle = Math.sin(this.demoOrbitTime * 0.25) * 0.24;
      const dist = this.camera.aspect < 1 ? 24 : 21;
      this.camera.position.set(
        this.player.pos.x + Math.sin(angle) * dist,
        this.player.pos.y + 6.8 + Math.sin(this.demoOrbitTime * 0.5) * 0.6,
        this.player.pos.z + Math.cos(angle) * dist
      );
      this.camera.lookAt(0, 17, -28);
      this.destruction.update(rawDt, this.camera.position);
      this.post.setSpeedLines(0);
    }

    if (this.input.isPlayActive) this.player.refreshGateTargeting(this.camera);
    this.player.updateGateReadability(this.camera);
    this.post.render(this.scene, this.camera);
    // A frozen impact frame must not eat a cast: the tap edge is consumed by
    // the first frame that actually advances the simulation again.
    if (simDt > 0) this.input.endFrame();
    else this.input.holdCombatInputs();

    // The pause menu covers the HUD; skip its per-frame graph until play resumes.
    if (!this.input.isPlayActive) return;

    // Emit HUD state
    const enkiduEquipped = hasSpellBehavior(this.grimoire.getActiveSlotSpellId('signature'), 'binding');
    const jugonPreset = this.jugonDeck.getActivePreset();
    const repeatWord = jugonRepeat(jugonPreset);
    const aegisStatus = this.hexShields.getResonanceStatus('player');
    this.onHudUpdate?.({
      playerHp: this.player.hp,
      playerMaxHp: this.player.maxHp,
      playerMana: this.player.mana,
      playerMaxMana: this.player.maxMana,
      dashCooldownRatio: this.player.getDashCooldownRatio(),
      salvoCooldownRatio: enkiduEquipped ? this.enkidu.cooldownRatio : this.player.getSalvoCooldownRatio(),
      salvoActive: enkiduEquipped ? this.enkidu.active : this.player.isSalvoActive(),
      enkiduStatus: enkiduEquipped ? this.enkidu.status : null,
      enkiduHint: this.enkidu.hint,
      ea: this.ea.status(this.canAffordEa()),
      jugonPreset,
      speech: this.speech.status(repeatWord, this.canAffordSpeech(repeatWord), this.boss.speechMotion,
        this.player.pos.distanceTo(this.boss.pos), this.boss.speechBinding?.timeLeft ?? 0,
        this.boss.speechSilenceLeft, this.boss.speechWeakenLeft),
      wcsChantStage: this.player.getWcsChantStage(),
      blinkCooldownRatio: this.player.getBlinkCooldownRatio(),
      blinkCharges: this.player.getBlinkCharges(),
      blinkMaxCharges: this.player.getBlinkMaxCharges(),
      boogie: this.boogie.status(this.grimoire.getActiveDeckId(), this.boss.isBoogieBlindspotActive),
      rctCooldownRatio: this.player.getRctCooldownRatio(),
      domainAmpActive: this.player.isDomainAmpActive(),
      domainAmpAbsorbs: this.player.getDomainAmpAbsorbs(),
      zoneTimer: this.player.getZoneTimer(),
      zoneMaxDuration: this.player.getZoneMaxDuration(),
      airStepCharges: this.player.getAirStepCharges(),
      airStepMaxCharges: this.player.getAirStepMaxCharges(),
      airStepCooldownRatio: this.player.getAirStepCooldownRatio(),
      chainsawActive: this.player.isChainsawActive(),
      shrineActiveTimer: this.shrineVfx.getRemainingSeconds(),
      shrineMaxDuration: 14.0,
      shrineCooldownRatio: this.player.getShrineCooldownRatio(),
      inShrineDomain: this.shrineVfx.active && this.shrineVfx.isPointInside(this.player.pos),
      isFlying: this.player.isFlying(),
      isSliding: this.player.isSliding(),
      beamChargeRatio: this.player.getHeavyChargeRatio(),
      royalDeluge: this.player.getRoyalDelugeStatus(),
      gateReadyRatio: this.player.getGateReadyRatio(),
      gateAimMode: this.player.getGateAimMode(),
      playerLaunched: this.player.isLaunched(),
      nearWallForKick: this.player.nearWallForKick,
      perfectDodgeTimer: this.player.perfectDodgeTimer,
      beamClashActive: this.projectiles.isBeamClashActive(),
      beamClashProgress: this.projectiles.getBeamClashProgress(),
      autoDeflectCount: this.player.autoDeflectCount,
      aegisResonance: aegisStatus.progress,
      aegisOvercharged: aegisStatus.overcharged,
      perfectDodgeCount: this.player.perfectDodgeCount,
      wallKickCount: this.player.wallKickCount,
      beamClashWins: this.beamClashWins,
      duelTime: this.duelTime,
      bossDifficulty: this.sandbox.bossDifficulty,
      speed: Math.round(this.player.vel.length()),
      bossHp: this.boss.hp,
      bossMaxHp: this.boss.maxHp,
      bossPhase: this.boss.phase,
      bossStateLabel: this.boss.stateLabel,
      bossTelegraphWarning: this.boss.isTelegraphingBigAttack,
      matchStatus: this.matchStatus,
      fps: this.currentFps,
      locked: this.input.isPlayActive,
      targetLock: this.sandbox.targetLock,
      firstPerson: this.sandbox.firstPerson,
      ragdollCamera: this.sandbox.ragdollCamera,
      slowMo: this.sandbox.slowMo,
      autoDefense: this.sandbox.autoDefense,
      activeDefense: this.getActiveDefense(),
      infinityActive: this.infinityVeil.active,
      epicNotice: this.epicNotice,
      grimoire: this.grimoire.buildActiveHudSnapshot(),
      limitless: this.limitless.getHud(this.hasActiveLimitlessSpell()),
      starMagic: this.starMagic.getHud(this.starSystemsVisible()),
    });
  };

  private updateCamera(dt: number, applyShake: boolean, snap = false): void {
    const forward = this.player.getCameraForward(this.camForward ?? new THREE.Vector3());
    const right = this.player.getCameraRight(this.camRight ?? new THREE.Vector3());
    const speed = this.player.vel.length();
    const launched = this.player.isLaunched();
    const clashActive = this.projectiles.isBeamClashActive();
    const isPortrait = this.camera.aspect < 0.95;
    const isFirstPerson = this.sandbox.firstPerson && !clashActive;
    const eaStage = eaShot(!clashActive && !launched && this.input.isPlayActive ? this.ea.frame : null);
    const eaFraming = (1 - .81 * eaEase(Math.abs(this.player.pitch), .41, 1.35)) * (1 - .47 * eaEase(speed, 29, 94));
    const pitchTarget = eaStage.pitch * eaFraming;
    this.eaCameraPitch = snap ? pitchTarget : THREE.MathUtils.lerp(this.eaCameraPitch, pitchTarget, 1 - Math.exp(-12 * dt));
    const time = this.lastTime * .001;
    const rumble = (axis: number): number => this.ea.frame && !launched && !clashActive
      ? .34 * Math.sin(time * (26 + axis * 4.7) + axis * 1.62) + .14 * Math.sin(time * (47 + axis * 3.1) - axis)
      : Math.random() - .5;

    // Wide cinematic anime FOV + dynamic speed/launch stretch (respects user Base FOV slider in both POVs!)
    const userFov = this.sandbox.baseFov;
    const baseFov = isFirstPerson
      ? Math.min(112, userFov + (isPortrait ? 12 : 8))
      : Math.min(108, userFov + (isPortrait ? 4 : 0));
    const launchFovKick = launched
      ? (this.player.launchHeavy ? 14 : 8) * Math.max(0, 1 - this.player.launchElapsed * 0.9)
      : 0;
    const clashFovKick = clashActive ? 6 : 0;
    const speedFovGain = isFirstPerson
      ? THREE.MathUtils.clamp((speed - 22) * 0.26, 0, 22)
      : THREE.MathUtils.clamp((speed - 28) * 0.3, 0, 18);
    const fugaZoomPull = -this.player.getFugaDrawProgress() * 8.5;
    const wcsZoomPull = -this.player.getWcsChantProgress() * 11.5;
    const shrineZoomPull = -this.player.getShrineRitualProgress() * 17.5;
    const targetFov = baseFov + speedFovGain + launchFovKick + clashFovKick + this.blinkFovPunch + fugaZoomPull + wcsZoomPull + shrineZoomPull + eaStage.fov * eaFraming;
    const nextFov = THREE.MathUtils.lerp(this.currentFov, targetFov, 1 - Math.exp(-12.0 * dt));
    if (Math.abs(nextFov - this.currentFov) > 0.01) {
      this.currentFov = nextFov;
      this.camera.fov = this.currentFov;
      this.camera.updateProjectionMatrix();
    }

    const speedLineAmt = clashActive
      ? 0.62
      : THREE.MathUtils.clamp((speed - (isFirstPerson ? 32 : 36)) / 48, 0, 1);
    this.post.setSpeedLines(speedLineAmt);

    // ==================== DEDICATED FIRST-PERSON CAMERA PIPELINE ====================
    if (isFirstPerson) {
      this.fpBobTime += dt;
      const useRagdoll = this.sandbox.ragdollCamera && this.player.ragdollBlend > 0.005;
      const ragBlend = useRagdoll ? this.player.ragdollBlend : 0;
      const hoverWeight = THREE.MathUtils.clamp(1 - speed / 42, 0, 1) * (1 - ragBlend);
      const bobY = Math.sin(this.fpBobTime * 2.6) * 0.055 * hoverWeight;
      const bobX = Math.cos(this.fpBobTime * 1.3) * 0.03 * hoverWeight;

      // Drop eye slightly toward body center during full ragdoll tumble, plus crisp run head-bob / slide dip / landing thud!
      const fpGroundOffset = this.player.getFirstPersonCameraOffsetY() * (1 - ragBlend);
      const eyeHeight = THREE.MathUtils.lerp(0.85, 0.28, ragBlend) + fpGroundOffset;
      const eyePos = this.fpEyePos.copy(this.player.pos);
      eyePos.y += eyeHeight + bobY;
      eyePos.addScaledVector(right, bobX);

      // Aerodynamic banking roll while strafing (+ gentle dutch-tilt ONLY when Ragdoll Camera is OFF)
      const localRightVel = this.player.vel.dot(right);
      let targetRoll = THREE.MathUtils.clamp(-localRightVel * 0.0021, -0.105, 0.105);
      if (launched && !this.sandbox.ragdollCamera) {
        const launchFade = Math.max(0, 1 - this.player.launchElapsed * 0.65);
        const dirSign = localRightVel >= 0 ? 1 : -1;
        targetRoll = dirSign * (this.player.launchHeavy ? 0.28 : 0.18) * launchFade;
      }
      this.fpCurrentRoll = snap
        ? targetRoll
        : THREE.MathUtils.lerp(this.fpCurrentRoll, targetRoll, 1 - Math.exp(-10.5 * dt));

      // Keep 3rd-person cache aligned so toggling back to 3RD feels instant & smooth
      this.currentCamPos.copy(eyePos);
      this.currentLookTarget.copy(eyePos).addScaledVector(forward, 58);

      const finalPos = this.fpFinalPos.copy(eyePos);
      let shakeYaw = 0;
      let shakePitch = 0;
      let shakeRoll = 0;
      if (applyShake && this.cameraShake > 0.005) {
        const s = this.cameraShake * this.cameraShake;
        finalPos.x += rumble(1) * s * 0.24;
        finalPos.y += rumble(2) * s * 0.24;
        finalPos.z += rumble(5) * s * 0.24;
        shakeYaw = rumble(0) * s * 0.022;
        shakePitch = rumble(3) * s * 0.022;
        shakeRoll = rumble(4) * s * 0.036;
      }

      const pitchKick = this.player.getFirstPersonPitchKick();
      this.camera.position.copy(finalPos);
      this.fpEulerTmp.set(
        THREE.MathUtils.clamp(this.player.pitch + pitchKick + shakePitch + this.eaCameraPitch, -1.42, 1.42),
        this.player.yaw + shakeYaw,
        this.fpCurrentRoll + shakeRoll,
        'YXZ'
      );
      this.fpBaseQuat.setFromEuler(this.fpEulerTmp);

      if (useRagdoll) {
        // Realistic full-3D quaternion tumbling camera when launched & slamming walls/ground,
        // slerping seamlessly back upright on Dash Ukemi / Wall-Kick recovery!
        this.fpEulerTmp.set(shakePitch * 1.4, shakeYaw * 1.4, shakeRoll * 1.6, 'YXZ');
        this.fpShakeQuat.setFromEuler(this.fpEulerTmp);
        this.fpRagdollQuat.copy(this.player.ragdollQuat).multiply(this.fpShakeQuat);
        this.camera.quaternion.copy(this.fpBaseQuat).slerp(this.fpRagdollQuat, ragBlend);
      } else {
        this.camera.quaternion.copy(this.fpBaseQuat);
      }
      return;
    }

    // ==================== THIRD-PERSON & CINEMATIC BEAM CLASH CAMERA ====================
    this.fpCurrentRoll = 0;
    this.eaShoulderTimer -= dt;
    if (!this.ea.frame) {
      this.eaShoulder = this.eaShoulderTarget = 1;
      this.eaShoulderTimer = 0;
    }

    // Wide third-person anime framing + CINEMATIC LAGGED LAUNCH CAMERA + HEROIC BEAM CLASH SIDE-ANGLE!
    const baseDist = isPortrait ? 25.0 : 21.5;
    const speedPull = THREE.MathUtils.clamp((speed - 42) * 0.14, 0, 11.5);
    const launchProgress = launched ? THREE.MathUtils.clamp(this.player.launchElapsed / 0.72, 0, 1) : 1;
    const launchPull = launched ? (this.player.launchHeavy ? 36.0 : 22.0) * (1 - launchProgress * 0.25) : 0;
    const targetDist = baseDist + speedPull + launchPull;
    this.currentCamDist = snap
      ? targetDist
      : THREE.MathUtils.lerp(this.currentCamDist, targetDist, 1 - Math.exp(-(launched ? 4.2 : 5.4) * dt));

    const pivotHeight = launched ? 4.8 + (1 - launchProgress) * 4.2 : 4.4;
    const pivot = this.camPivot.copy(this.player.pos);
    pivot.y += pivotHeight;
    pivot.addScaledVector(right, 0.35);
    const backDir = this.camBackDir.copy(forward).negate();

    let desiredCamPos: THREE.Vector3;
    let desiredLook: THREE.Vector3;

    if (clashActive) {
      // Heroic anime side-angle framing BOTH combatants & the roaring yellow-violet Beam Clash sphere!
      const axis = this.boss.pos.clone().sub(this.player.pos);
      const axisDist = Math.max(12, axis.length());
      axis.divideScalar(axisDist);
      const side = new THREE.Vector3().crossVectors(axis, new THREE.Vector3(0, 1, 0));
      if (side.lengthSq() < 0.01) side.set(1, 0, 0);
      side.normalize();
      const midPoint = this.projectiles.clashPoint.clone();
      const camAnchor = this.player.pos.clone().lerp(midPoint, 0.36);
      const sidePull = THREE.MathUtils.clamp(axisDist * 0.36, 18, 34);
      const backPull = isPortrait ? 20 : 16;
      desiredCamPos = camAnchor
        .clone()
        .addScaledVector(side, sidePull)
        .addScaledVector(axis, -backPull)
        .add(new THREE.Vector3(0, 6.5, 0));
      if (desiredCamPos.y < 3.5) desiredCamPos.y = 3.5;
      desiredLook = midPoint.clone();
    } else {
      desiredCamPos = pivot.clone().addScaledVector(backDir, this.currentCamDist);
      if (desiredCamPos.y < 2.6) desiredCamPos.y = 2.6;

      // During knockback launch: keep eyes locked squarely on the rocketing player so you watch yourself streak across the arena!
      desiredLook = launched
        ? this.player.pos.clone().add(new THREE.Vector3(0, 1.4, 0)).lerp(pivot.clone().addScaledVector(forward, 32), launchProgress * 0.22)
        : pivot.clone().addScaledVector(forward, 58);
      if (eaStage.weight > .001) {
        const heading = this.eaHeading.copy(forward).setY(0).normalize();
        const weight = eaStage.weight * eaFraming;
        const eye = this.eaEye.copy(this.player.pos).addScaledVector(heading, -eaStage.back * (isPortrait ? 1.13 : 1));
        eye.y = Math.max(1.1, eye.y + eaStage.eye);
        const look = this.eaLook.copy(this.player.pos).addScaledVector(right, .72).addScaledVector(forward, eaStage.ahead);
        look.y += eaStage.look;
        const stage = this.ea.frame;
        const lit = stage?.phase === 'beam' ? stage : null;
        const side = eaStage.side * (isPortrait ? .72 : 1);
        if (lit && lit.volume.path.stop && lit.volume.front > .01) {
          const range = lit.volume.front;
          const lead = this.eaLead.copy(lit.volume.path.origin).lerp(lit.volume.path.stop.point, .56);
          const follow = .52 * eaEase(lit.age, .12, .58) * eaEase(forward.dot(lit.direction), .84, .98)
            * eaEase(range, .01, 4) * (1 - eaEase(range, 108, 190));
          look.lerp(lead, follow);
        } else if (lit) {
          // On a high-angle shot, keep the crown in the lower third instead
          // of pitching up to follow an endpoint that does not exist.
          const up = eaEase(lit.direction.y, .21, .65);
          const follow = .62 * up * eaEase(lit.age, .24, 1.08) * eaEase(forward.dot(lit.direction), .84, .98);
          if (follow > .001) look.lerp(this.eaAimPoint.copy(lit.volume.path.origin).addScaledVector(lit.direction, 22.5), follow);
        }
        const vault = stage?.phase === 'unseal' || stage?.phase === 'lattice' || stage?.phase === 'recall';
        if ((vault || lit) && side > 5.5 && this.eaShoulderTimer <= 0) {
          const patternCenter = lit ? null : this.eaVfx.patternPoint(0, 0);
          const relic = lit ? lit.volume.path.origin : patternCenter ??
            this.eaRelicProbe.copy(this.player.pos).addScaledVector(heading, 4.8).addScaledVector(right, .9);
          if (!lit && !patternCenter) relic.y += 3.2;
          // A clear ray to the key alone can still put a nearby rock across
          // half the architecture. Prefer a shoulder that sees the wide bays.
          const pins = vault ? [-1, 1].flatMap(sign =>
            [EA_PATTERN.base.height * .62, EA_PATTERN.height * .52, EA_PATTERN.height * .84].map(h =>
              this.eaVfx.patternPoint(sign * eaPatternHalfSpan(h) * .79, h))) : [];
          const cost = (sign: number): number => {
            const desired = this.eaDesired.copy(eye).addScaledVector(right, sign * side);
            const probe = this.eaProbe.copy(desired);
            constrainCameraBoom(this.world, pivot, this.player.pos, probe);
            const occlusion = (target: THREE.Vector3): number => {
              const dir = this.eaOcclusionDir.copy(target).sub(probe);
              const dist = dir.length();
              if (dist <= .5) return 0;
              const hit = this.world.raycast(probe, dir.divideScalar(dist), dist - .28);
              return hit ? .19 + .81 * (1 - hit.distance / dist) : 0;
            };
            const vaultLoss = pins.reduce((n, point) => n + (point ? occlusion(point) : 0), 0);
            return desired.distanceTo(probe) / Math.max(12, side) + 1.45 * occlusion(relic) + occlusion(look) + .61 * vaultLoss
              + (sign === this.eaShoulderTarget ? 0 : .22);
          };
          const choices = vault ? [-1, 0, 1] : [-1, 1];
          let bestSign = choices[0];
          let bestCost = Infinity;
          for (const sign of choices) {
            const nextCost = cost(sign);
            if (nextCost < bestCost) {
              bestCost = nextCost;
              bestSign = sign;
            }
          }
          this.eaShoulderTarget = bestSign;
          this.eaShoulderTimer = .20;
        }
        this.eaShoulder = THREE.MathUtils.lerp(this.eaShoulder, this.eaShoulderTarget, 1 - Math.exp(-5.4 * dt));
        eye.addScaledVector(right, this.eaShoulder * side);
        desiredCamPos.lerp(eye, weight);
        desiredLook.lerp(look, weight);
      }
    }

    if (snap) {
      this.currentCamPos.copy(desiredCamPos);
      this.currentLookTarget.copy(desiredLook);
    } else {
      // Dramatic cinematic blast-zone camera hang during first ~0.65s of heavy launch, then smooth catch-up glide!
      let followRate = clashActive ? 7.5 : 18.0;
      if (launched) {
        const minLag = this.player.launchHeavy ? 1.55 : 2.6;
        followRate = THREE.MathUtils.lerp(minLag, 6.8, launchProgress * launchProgress);
      }
      const lookRate = clashActive ? 14.0 : launched ? 18.0 : 22.0;
      this.currentCamPos.lerp(desiredCamPos, 1 - Math.exp(-followRate * dt));
      this.currentLookTarget.lerp(desiredLook, 1 - Math.exp(-lookRate * dt));
    }

    // Resolve the actual smoothed eye, not just its destination: during a
    // launch the interpolated camera can otherwise pass through a monolith.
    if (!clashActive) constrainCameraBoom(this.world, pivot, this.player.pos, this.currentCamPos);
    const finalPos = this.camFinalPos.copy(this.currentCamPos);
    if (applyShake && this.cameraShake > 0.005) {
      const s = this.cameraShake * this.cameraShake * 0.48;
      finalPos.x += rumble(1) * s;
      finalPos.y += rumble(2) * s;
      finalPos.z += rumble(3) * s;
      if (!clashActive) constrainCameraBoom(this.world, pivot, this.player.pos, finalPos);
    }

    this.camera.position.copy(finalPos);
    this.camera.lookAt(this.currentLookTarget);
  }

  public dispose(): void {
    cancelAnimationFrame(this.rafId);
    if (this.resizeRaf) {
      cancelAnimationFrame(this.resizeRaf);
      this.resizeRaf = 0;
    }
    window.removeEventListener('resize', this.handleResize);
    this.input.dispose();
    this.enkidu.reset();
    this.enkiduVfx.dispose();
    this.boss.clearSpeechEffects();
    this.speechVfx.dispose();
    this.eaVfx.dispose();
    this.limitlessVfx.dispose();
    this.audio.setEaLoop(null);
    this.player.disposeGateOfBabylon();
    this.infinityVeil.dispose();
    this.defenseListeners?.clear();
    this.projectiles.disposeRoyalEffects();
    this.projectiles.disposeBossShaderClocks();
    this.boss.disposeDelugeReaction();
    this.post.dispose();
    this.renderer.dispose();
  }
}
