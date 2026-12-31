import * as THREE from 'three';
import type { SandboxConfig } from '../types/game';
import type { ArenaWorld } from '../world/ArenaWorld';
import type { DestructionSystem } from '../world/DestructionSystem';
import type { AudioSystem } from '../engine/AudioSystem';
import type { HexShieldSystem } from '../vfx/HexShieldSystem';
import type { ExplosionSystem } from '../vfx/ExplosionSystem';
import type { BeamSpawnOptions, BoltSpawnOptions, BoltSweepContact, MagicBeam, MagicBolt, ProjectileSystem } from './ProjectileSystem';
import { GATE_OF_BABYLON, gateVariantSpec } from '../spells/gateOfBabylon/GateOfBabylonConfig';
import { DELUGE_FINALE, DELUGE_PRESSURE, DELUGE_RELICS, delugeRelicVariant } from '../spells/gateOfBabylon/RoyalDelugePlan';
import type { DelugeRelic } from '../spells/gateOfBabylon/RoyalDelugePlan';
import { isWithinDelugeImpact } from './DelugeSwordFall';
import type { DelugeSwordImpact } from './DelugeSwordFall';
import { playerBoltContactRadius, sweptContactWindow } from './FlightContact';
import { ArcaneSigil } from '../vfx/ArcaneSigil';
import { RibbonTrail } from '../vfx/RibbonTrail';
import type { FlightTarget } from './HomingFlight';
import { DelugeBossReaction } from '../vfx/DelugeBossReaction';
import type { EnkiduTarget } from './Enkidu';
import { EA } from '../spells/EaConfig';
import { BOOGIE_WOOGIE as BW, type BoogieTargetCandidate } from '../spells/BoogieWoogieConfig.ts';
import { CURSED_SPEECH as S, SPEECH_COMMANDS, type SpeechBossCommand, type SpeechMotion, type SpeechSlam } from '../spells/CursedSpeechConfig';
import { LIMITLESS } from '../spells/LimitlessConfig';
import { isInsideFreezeZone, type FreezeTimeZone } from './CursedSpeech';
import { SpeechBinding, type CrushSurfaceContact, type SpeechCollision } from './SpeechBinding';

type BossHitImpact = 'tick' | 'direct' | 'heavy';

type BossAttackMode =
  | 'idle'
  | 'barrage'
  | 'curved_homing_volley'
  | 'funnel_beam_salvo'
  | 'heavy_orb_charge'
  | 'beam_charge'
  | 'cross_laser_cage'
  | 'skyfall_meteor_rain';

interface CageLaserNode {
  sigil: ArcaneSigil;
  line: THREE.Line;
  lineMat: THREE.LineBasicMaterial;
  origin: THREE.Vector3;
  dir: THREE.Vector3;
}

interface SkyfallSlot {
  portalSigil: ArcaneSigil;
  airRing: THREE.Mesh;
  airRingMat: THREE.MeshBasicMaterial;
  groundRing: THREE.Mesh;
  groundRingMat: THREE.MeshBasicMaterial;
  beam: THREE.Line;
  beamMat: THREE.LineBasicMaterial;
  spawnPos: THREE.Vector3;
  interceptPt: THREE.Vector3;
  impactPt: THREE.Vector3;
  dir: THREE.Vector3;
  age: number;
  telegraphDur: number;
  totalDur: number;
  fired: boolean;
  isGrand: boolean;
  active: boolean;
}

interface FunnelOrb {
  mesh: THREE.Mesh;
  vel: THREE.Vector3;
  sigil: ArcaneSigil;
  tether: THREE.Line;
  kind: 'blue_beam' | 'pink_orb';
  angle: number;
  orbitRadius: number;
  heightOffset: number;
  fireTimer: number;
  beamCooldown: number;
  boogieDetachedTimer?: number;
  active: boolean;
}

export interface BossCombatHooks {
  /** Player-side 「王の財宝」 treasury economy: returns the stack snapshot after a royal hit. */
  onRoyalTreasuryHit: () => { stacks: number; max: number; burst: number | null };
  onCameraShake: (amount: number) => void;
  onImpactFrame: (style: 'halftone' | 'silhouette', duration: number, worldPos: THREE.Vector3) => void;
  onSpeechSlam?: (word: SpeechSlam, point: THREE.Vector3, normal: THREE.Vector3, power: number) => void;
  onHitstop: (duration: number) => void;
  onEnkiduImpact?: (point: THREE.Vector3, direction: THREE.Vector3) => void;
  onFlash: (amount: number) => void;
  onEpicNotice: (text: string, tone: 'cyan' | 'gold' | 'crimson' | 'violet') => void;
}

export class BossAI implements EnkiduTarget {
  public readonly pos = new THREE.Vector3(0, 34, -52);
  public readonly vel = new THREE.Vector3();
  public readonly radius = 3.2;

  public hp = 2400;
  public readonly maxHp = 2400;
  public phase: 1 | 2 | 3 = 1;
  public stateLabel = 'ARCANE SOVEREIGN';
  public isTelegraphingBigAttack = false;

  // Smooth waypoint & attack AI timers
  private targetPos = new THREE.Vector3(0, 34, -52);
  private smoothTarget = new THREE.Vector3(0, 34, -52);
  private repositionTimer = 3.2;
  private elapsedTime = 0;
  private attackMode: BossAttackMode = 'idle';
  private attackTimer = 0.85;
  private subTimer = 0;
  private shotsRemaining = 0;
  private lastAttack: BossAttackMode = 'idle';
  private queuedSignatureAttack: BossAttackMode | null = null;
  private beamAimPoint = new THREE.Vector3();
  private beamIsCyan = false;
  private hurtFlash = 0;
  private shieldCooldown = 0;
  private beamDamageTick = 0;

  // 3A: Phase 2+ Orbital Cross-Laser Cage (6 surrounding crimson sigils + telegraph lasers -> 6 simultaneous cross beams!)
  private cageNodes: CageLaserNode[] = [];
  private cagePhase: 'inactive' | 'telegraph' | 'fade' = 'inactive';
  private cageTimer = 0;
  private readonly cageTelegraphDur = 0.85;
  private readonly cageFadeDur = 0.52;
  private cageCenter = new THREE.Vector3();
  private cageBaseAngle = 0;

  // 3B: Phase 3 Skyfall Meteor Rain (3-layer dynamic overhead sky sigil + 7 telegraphed obsidian-magma meteors!)
  private skySigilMain: ArcaneSigil;
  private skySigilInner: ArcaneSigil;
  private skySigilCore: ArcaneSigil;
  private skySlots: SkyfallSlot[] = [];
  private skyPhase: 'inactive' | 'ascend' | 'rain' | 'fade' = 'inactive';
  private skyTimer = 0;
  private skyDropTimer = 0;
  private skyDropsRemaining = 0;
  private readonly skyAscendDur = 0.88;
  private readonly skyFadeDur = 0.85;
  private skySigilCenter = new THREE.Vector3();
  private skySlantDir = new THREE.Vector2(1, 0);

  // Boss Knockback / Launch ("Terhempas") State + Queued Snap-Launch after Hitstop Freeze!
  private launchTimer = 0;
  private purpleCarryTimer = 0;
  private purpleCarrySpeed = 0;
  private readonly purpleCarryDir = new THREE.Vector3();
  private staggerMeter = 0;
  private delugePressure = 0;
  private delugeFlinch = 0;
  private delugeStaggerRecovery = 0;
  private delugeSigilCut = 0;
  private hasSlammedThisLaunch = false;
  private delugeSwordDrop = false;
  private tumbleSpin = new THREE.Vector3();
  private pendingLaunchVel: THREE.Vector3 | null = null;
  private enkiduBound = false;
  private enkiduSeal = 0;
  private readonly enkiduAnchor = new THREE.Vector3();
  private eaPinned = false;
  private starPinTimer = 0;
  private readonly starPinAnchor = new THREE.Vector3();
  private eaPushLeft = 0;
  private readonly eaPushAxis = new THREE.Vector3();

  public speechBinding: SpeechBinding | null = null;
  public speechSilenceLeft = 0;
  public speechWeakenLeft = 0;
  private speechBlastLaunch = false;
  private erasedFromArena = false;
  private timeFreezeZone: FreezeTimeZone | null = null;
  private wasTimeFrozen = false;
  private readonly temporalStoredImpulse = new THREE.Vector3();
  private boogieDisorientTimer = 0;
  private boogieFeintTimer = 0;
  private boogieBlindspotReady = false;
  private boogieMindgameCritReady = false;
  private boogiePendingDisorientBonus = 0;
  private boogiePendingAdaptedPenalty = 0;
  private readonly boogieMisleadDir = new THREE.Vector3(0, 0, 1);
  private readonly speechPrevious = new THREE.Vector3();
  private readonly collideSpeech: SpeechCollision = (pos, vel, radius, normal) =>
    this.world.resolveSphereCollision(pos, vel, radius, normal);

  private get restrained(): boolean { return this.enkiduBound || this.eaPinned || this.starPinTimer > 0 || this.speechBinding !== null || this.isTimeFrozen; }
  public get speechMotion(): SpeechMotion | null {
    return this.speechBinding?.command ?? (this.speechBlastLaunch && this.launchTimer > 0 ? 'blast_away' : null);
  }

  private get isSilenced(): boolean { return this.speechSilenceLeft > 0; }
  public get isWeakened(): boolean { return this.speechWeakenLeft > 0; }
  public get isErased(): boolean { return this.erasedFromArena; }
  public get isTimeFrozen(): boolean { return !this.erasedFromArena && isInsideFreezeZone(this.timeFreezeZone, this.pos, this.radius); }
  public get attackDamageMultiplier(): number { return this.isWeakened ? S.weakenAttackMult : 1; }
  public get clashPushMultiplier(): number { return this.isWeakened ? S.weakenClashMult : 1; }
  private get isSleeping(): boolean { return this.speechBinding?.command === 'sleep'; }
  private get rejectsSpeechImpact(): boolean { return this.speechBinding?.rejectsImpact ?? false; }

  // Smooth orientation helpers
  private lookMatrix = new THREE.Matrix4();
  private targetQuat = new THREE.Quaternion();
  private readonly upVec = new THREE.Vector3(0, 1, 0);
  // Scratch for per-frame movement/attack math (zero-GC on HP).
  private readonly tmpGoal = new THREE.Vector3();
  private readonly tmpDesiredVel = new THREE.Vector3();
  private readonly tmpLookTarget = new THREE.Vector3();
  private readonly tmpToPlayer = new THREE.Vector3();
  private readonly tmpSigilDir = new THREE.Vector3();
  private readonly tmpVelBefore = new THREE.Vector3();
  private readonly tmpHitNormal = new THREE.Vector3();
  private readonly unitScale = new THREE.Vector3(1, 1, 1);

  // Visuals
  public readonly group: THREE.Group;
  private bodyMesh: THREE.Mesh;
  private bodyMat: THREE.MeshStandardMaterial;
  private readonly delugeReaction: DelugeBossReaction;
  // Stage 9 (B1): Phase II & III Monolith Visual Evolution (cracks, orbital halos, awakened energy wings)
  private phase2CrackMesh: THREE.LineSegments;
  private phase2CrackMat: THREE.LineBasicMaterial;
  private phase2Halo: THREE.Mesh;
  private phase2HaloMat: THREE.MeshBasicMaterial;
  private phase3Halo: THREE.Mesh;
  private phase3HaloMat: THREE.MeshBasicMaterial;
  private phase3Wings: THREE.Group;
  private mainSigil: ArcaneSigil;
  private outerSigil: ArcaneSigil;
  private trail: RibbonTrail;
  private telegraphLine: THREE.Line;
  private telegraphMat: THREE.LineBasicMaterial;
  private funnels: FunnelOrb[] = [];

  private scene: THREE.Scene;
  private world: ArenaWorld;
  private destruction: DestructionSystem;
  private audio: AudioSystem;
  private hexShields: HexShieldSystem;
  private explosions: ExplosionSystem;
  private projectiles: ProjectileSystem;
  private hooks: BossCombatHooks;

  private readonly vantagePoints: THREE.Vector3[] = [
    new THREE.Vector3(0, 36, -54),
    new THREE.Vector3(-54, 34, -34),
    new THREE.Vector3(56, 42, -48),
    new THREE.Vector3(0, 50, -86),
    new THREE.Vector3(-68, 32, 14),
    new THREE.Vector3(70, 36, 12),
    new THREE.Vector3(0, 40, -18),
  ];

  constructor(
    scene: THREE.Scene,
    world: ArenaWorld,
    destruction: DestructionSystem,
    audio: AudioSystem,
    hexShields: HexShieldSystem,
    explosions: ExplosionSystem,
    projectiles: ProjectileSystem,
    hooks: BossCombatHooks
  ) {
    this.scene = scene;
    this.world = world;
    this.destruction = destruction;
    this.audio = audio;
    this.hexShields = hexShields;
    this.explosions = explosions;
    this.projectiles = projectiles;
    this.hooks = hooks;

    this.group = new THREE.Group();
    const bodySize = 4.4;
    const bodyGeo = new THREE.BoxGeometry(bodySize, bodySize, bodySize);
    this.bodyMat = new THREE.MeshStandardMaterial({
      color: 0x1e1d26,
      emissive: 0x2a1408,
      roughness: 0.42,
      metalness: 0.32,
    });
    this.bodyMesh = new THREE.Mesh(bodyGeo, this.bodyMat);
    this.bodyMesh.castShadow = true;
    this.delugeReaction = new DelugeBossReaction(this.bodyMesh, bodySize / 2);
    this.group.add(this.delugeReaction.pivot);

    // Stage 9 (B1): Phase II Glowing Fracture Seams + Orbital Halo & Phase III Awakened Wings + Outer Halo
    const crackEdges = new THREE.EdgesGeometry(new THREE.BoxGeometry(4.52, 4.52, 4.52));
    this.phase2CrackMat = new THREE.LineBasicMaterial({
      color: 0xffa032,
      transparent: true,
      opacity: 0.92,
      blending: THREE.AdditiveBlending,
    });
    this.phase2CrackMesh = new THREE.LineSegments(crackEdges, this.phase2CrackMat);
    this.phase2CrackMesh.visible = false;
    this.bodyMesh.add(this.phase2CrackMesh);

    this.phase2HaloMat = new THREE.MeshBasicMaterial({
      color: 0xffaa38,
      transparent: true,
      opacity: 0.78,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.phase2Halo = new THREE.Mesh(new THREE.TorusGeometry(4.95, 0.13, 8, 40), this.phase2HaloMat);
    this.phase2Halo.rotation.x = Math.PI * 0.38;
    this.phase2Halo.visible = false;
    this.group.add(this.phase2Halo);

    this.phase3HaloMat = new THREE.MeshBasicMaterial({
      color: 0xff2c64,
      transparent: true,
      opacity: 0.86,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.phase3Halo = new THREE.Mesh(new THREE.TorusGeometry(6.45, 0.16, 8, 48), this.phase3HaloMat);
    this.phase3Halo.rotation.x = -Math.PI * 0.28;
    this.phase3Halo.visible = false;
    this.group.add(this.phase3Halo);

    this.phase3Wings = new THREE.Group();
    const wingGeo = new THREE.OctahedronGeometry(1.0, 0);
    const wingMat = new THREE.MeshBasicMaterial({
      color: 0xff3b78,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const wingConfigs: [number, number, number, number][] = [
      [-4.6, 2.2, -1.6, 0.55],
      [4.6, 2.2, -1.6, -0.55],
      [-4.2, -2.0, -1.8, 1.05],
      [4.2, -2.0, -1.8, -1.05],
    ];
    for (const [wx, wy, wz, rz] of wingConfigs) {
      const blade = new THREE.Mesh(wingGeo, wingMat);
      blade.position.set(wx, wy, wz);
      blade.scale.set(0.55, 3.6, 0.28);
      blade.rotation.z = rz;
      this.phase3Wings.add(blade);
    }
    this.phase3Wings.visible = false;
    this.group.add(this.phase3Wings);

    this.group.position.copy(this.pos);
    scene.add(this.group);

    this.mainSigil = new ArcaneSigil('gold', 5.8);
    scene.add(this.mainSigil.mesh);

    this.outerSigil = new ArcaneSigil('crimson', 9.6);
    this.outerSigil.setOpacity(0.32);
    scene.add(this.outerSigil.mesh);

    this.trail = new RibbonTrail(scene, {
      maxPoints: 34,
      width: 0.62,
      maxAge: 0.65,
      color: 0xff9b3d,
      minSpacing: 0.85,
    });

    const lineGeo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3(0, 0, -1)]);
    this.telegraphMat = new THREE.LineBasicMaterial({
      color: 0xffaa33,
      transparent: true,
      opacity: 0.85,
    });
    this.telegraphLine = new THREE.Line(lineGeo, this.telegraphMat);
    this.telegraphLine.visible = false;
    scene.add(this.telegraphLine);

    // 6 Orbiting Blue-Beam & Pink-Plasma Magic Circle Funnels (4 active RIGHT FROM PHASE 1, 6 in Phase 2/3!)
    // Matches reference.mp4 f88, f92, f100, f108: glowing cyan magic circles + orbiting pink-violet orbs + glowing fiery tethers!
    const funnelGeo = new THREE.OctahedronGeometry(1.0, 0);
    for (let i = 0; i < 6; i++) {
      const kind: 'blue_beam' | 'pink_orb' = i % 2 === 0 ? 'blue_beam' : 'pink_orb';
      const isPink = kind === 'pink_orb';
      const fMat = new THREE.MeshStandardMaterial({
        color: isPink ? 0xff7be8 : 0x56d8ff,
        emissive: isPink ? 0xd938ff : 0x1688ff,
        emissiveIntensity: 1.85,
        roughness: 0.18,
      });
      const mesh = new THREE.Mesh(funnelGeo, fMat);
      scene.add(mesh);

      const sigil = new ArcaneSigil(isPink ? 'violet' : 'cyan', isPink ? 2.8 : 3.5);
      sigil.setOpacity(1.0);
      sigil.setCharge(0.65);
      scene.add(sigil.mesh);

      const tetherGeo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()]);
      const tetherMat = new THREE.LineBasicMaterial({
        color: isPink ? 0xff4ea8 : 0xff6b2b,
        transparent: true,
        opacity: 0.72,
      });
      const tether = new THREE.Line(tetherGeo, tetherMat);
      scene.add(tether);

      this.funnels.push({
        mesh,
        vel: new THREE.Vector3(),
        sigil,
        tether,
        kind,
        angle: (i / 6) * Math.PI * 2,
        orbitRadius: 11.0 + (i % 3) * 3.8,
        heightOffset: (i % 2 === 0 ? 1 : -1) * (3.2 + (i % 3) * 1.1),
        fireTimer: 0.9 + i * 0.42,
        beamCooldown: 2.2 + i * 0.7,
        active: i < 4, // 4 funnels IMMEDIATELY active in Phase 1!
      });
    }

    // 3A: Pre-allocate 6 Orbital Cross-Laser Cage nodes (crimson arcane circles + telegraph lines)
    for (let i = 0; i < 6; i++) {
      const sigil = new ArcaneSigil('crimson', 3.4);
      sigil.setOpacity(0);
      sigil.mesh.visible = false;
      scene.add(sigil.mesh);

      const lg = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3(0, 0, -1)]);
      const lm = new THREE.LineBasicMaterial({
        color: 0xff5a22,
        transparent: true,
        opacity: 0.9,
      });
      const line = new THREE.Line(lg, lm);
      line.visible = false;
      scene.add(line);

      this.cageNodes.push({
        sigil,
        line,
        lineMat: lm,
        origin: new THREE.Vector3(),
        dir: new THREE.Vector3(0, 0, -1),
      });
    }

    // 3B: Pre-allocate 3-Layer Colossal Overhead Skyfall Sigils (ALWAYS positioned high ABOVE player's live altitude!)
    this.skySigilMain = new ArcaneSigil('crimson', 34.0);
    this.skySigilMain.mesh.rotation.x = Math.PI / 2;
    this.skySigilMain.setOpacity(0);
    this.skySigilMain.mesh.visible = false;
    scene.add(this.skySigilMain.mesh);

    this.skySigilInner = new ArcaneSigil('violet', 22.0);
    this.skySigilInner.mesh.rotation.x = Math.PI / 2;
    this.skySigilInner.setOpacity(0);
    this.skySigilInner.mesh.visible = false;
    scene.add(this.skySigilInner.mesh);

    this.skySigilCore = new ArcaneSigil('gold', 12.5);
    this.skySigilCore.mesh.rotation.x = Math.PI / 2;
    this.skySigilCore.setOpacity(0);
    this.skySigilCore.mesh.visible = false;
    scene.add(this.skySigilCore.mesh);

    // 3B: Pre-allocate 7 Skyfall Meteor Slots (mini sky summon portal + 3D air intercept ring + ground ring + guide ray!)
    const groundRingGeo = new THREE.RingGeometry(2.8, 4.6, 30);
    groundRingGeo.rotateX(-Math.PI / 2);
    const airRingGeo = new THREE.RingGeometry(2.2, 3.2, 28);
    for (let i = 0; i < 7; i++) {
      const portalSigil = new ArcaneSigil('gold', 4.6);
      portalSigil.setOpacity(0);
      portalSigil.mesh.visible = false;
      scene.add(portalSigil.mesh);

      const airRingMat = new THREE.MeshBasicMaterial({
        color: 0xffc84a,
        transparent: true,
        opacity: 0,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const airRing = new THREE.Mesh(airRingGeo, airRingMat);
      airRing.visible = false;
      airRing.renderOrder = 9;
      scene.add(airRing);

      const groundRingMat = new THREE.MeshBasicMaterial({
        color: 0xff461a,
        transparent: true,
        opacity: 0,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const groundRing = new THREE.Mesh(groundRingGeo, groundRingMat);
      groundRing.visible = false;
      groundRing.renderOrder = 8;
      scene.add(groundRing);

      const bg = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3(0, 50, 0)]);
      const beamMat = new THREE.LineBasicMaterial({
        color: 0xffaa38,
        transparent: true,
        opacity: 0,
      });
      const beam = new THREE.Line(bg, beamMat);
      beam.visible = false;
      scene.add(beam);

      this.skySlots.push({
        portalSigil,
        airRing,
        airRingMat,
        groundRing,
        groundRingMat,
        beam,
        beamMat,
        spawnPos: new THREE.Vector3(),
        interceptPt: new THREE.Vector3(),
        impactPt: new THREE.Vector3(),
        dir: new THREE.Vector3(0, -1, 0),
        age: 0,
        telegraphDur: 0.34,
        totalDur: 1.05,
        fired: false,
        isGrand: false,
        active: false,
      });
    }
  }

  public reset(): void {
    if (this.erasedFromArena) {
      this.erasedFromArena = false;
      if (!this.group.parent) this.scene.add(this.group);
      if (!this.mainSigil.mesh.parent) this.scene.add(this.mainSigil.mesh);
      if (!this.outerSigil.mesh.parent) this.scene.add(this.outerSigil.mesh);
      if (!this.telegraphLine.parent) this.scene.add(this.telegraphLine);
      for (const f of this.funnels) {
        if (!f.mesh.parent) this.scene.add(f.mesh);
        if (!f.sigil.mesh.parent) this.scene.add(f.sigil.mesh);
        if (!f.tether.parent) this.scene.add(f.tether);
      }
    }
    this.timeFreezeZone = null;
    this.wasTimeFrozen = false;
    this.temporalStoredImpulse.set(0, 0, 0);
    this.boogieDisorientTimer = 0;
    this.boogieFeintTimer = 0;
    this.boogieBlindspotReady = false;
    this.boogieMindgameCritReady = false;
    this.boogiePendingDisorientBonus = 0;
    this.boogiePendingAdaptedPenalty = 0;
    for (const f of this.funnels) f.boogieDetachedTimer = 0;
    this.clearSpeechEffects();
    this.enkiduBound = false;
    this.enkiduSeal = 0;
    this.eaPinned = false;
    this.starPinTimer = 0;
    this.eaPushLeft = 0;
    this.pos.set(0, 36, -54);
    this.vel.set(0, 0, 0);
    this.targetPos.copy(this.pos);
    this.smoothTarget.copy(this.pos);
    this.elapsedTime = 0;
    this.hp = this.maxHp;
    this.phase = 1;
    this.stateLabel = 'ARCANE SOVEREIGN';
    this.attackMode = 'idle';
    this.lastAttack = 'idle';
    this.queuedSignatureAttack = null;
    this.attackTimer = 0.75;
    this.subTimer = 0;
    this.shotsRemaining = 0;
    this.clearSpecialVfx();
    this.repositionTimer = 3.2;
    this.isTelegraphingBigAttack = false;
    this.hurtFlash = 0;
    this.shieldCooldown = 0;
    this.launchTimer = 0;
    this.purpleCarryTimer = 0;
    this.staggerMeter = 0;
    this.delugePressure = this.delugeFlinch = this.delugeStaggerRecovery = this.delugeSigilCut = 0;
    this.delugeReaction.reset();
    this.hasSlammedThisLaunch = false;
    this.delugeSwordDrop = false;
    this.pendingLaunchVel = null;
    this.telegraphLine.visible = false;
    this.outerSigil.setOpacity(0.28);
    this.outerSigil.setCharge(0.35);
    this.mainSigil.setPalette('gold');
    this.mainSigil.setCharge(0.25);
    this.mainSigil.mesh.scale.setScalar(1);
    // Reset B1 Phase II/III evolution visuals back to clean Phase I Monolith
    this.phase2CrackMesh.visible = false;
    this.phase2CrackMat.color.setHex(0xffa032);
    this.phase2Halo.visible = false;
    this.phase2HaloMat.color.setHex(0xffaa38);
    this.phase3Halo.visible = false;
    this.phase3Wings.visible = false;
    this.trail.clear();
    this.group.visible = true;
    this.bodyMesh.rotation.set(0, 0, 0);
    this.mainSigil.setOpacity(1.0);
    this.mainSigil.mesh.visible = true;
    this.syncCombatSigilWindow();

    // 4 Orbiting Blue-Beam + Pink-Orb Magic Circle Funnels active IMMEDIATELY in Phase 1!
    for (let i = 0; i < this.funnels.length; i++) {
      const f = this.funnels[i];
      const active = i < 4;
      f.active = active;
      f.vel.set(0, 0, 0);
      f.angle = (i / 4) * Math.PI * 2;
      f.fireTimer = 0.85 + i * 0.45;
      f.beamCooldown = 1.9 + i * 0.75;
      const startPos = new THREE.Vector3(
        this.pos.x + Math.cos(f.angle) * f.orbitRadius,
        this.pos.y + f.heightOffset,
        this.pos.z + Math.sin(f.angle) * f.orbitRadius
      );
      f.mesh.position.copy(startPos);
      f.sigil.mesh.position.copy(startPos);
      f.mesh.visible = active;
      f.sigil.mesh.visible = active;
      f.tether.visible = active;
    }

    this.syncIdleVisuals(0.016, new THREE.Vector3(0, 6.5, 48));
  }

  public syncIdleVisuals(dt: number, lookAtPos: THREE.Vector3): void {
    if (this.hp <= 0 || this.restrained) return;
    this.elapsedTime += dt;
    this.group.position.copy(this.pos);
    this.group.lookAt(lookAtPos);
    this.bodyMesh.rotation.z += dt * 0.45;

    const toLook = lookAtPos.clone().sub(this.pos).normalize();
    this.mainSigil.update(dt);
    this.mainSigil.mesh.position.copy(this.pos).addScaledVector(toLook, 3.3);
    this.mainSigil.mesh.lookAt(lookAtPos);

    this.outerSigil.update(dt);
    this.outerSigil.mesh.position.copy(this.pos).addScaledVector(toLook, 2.2);
    this.outerSigil.mesh.lookAt(lookAtPos);

    // Keep orbiting funnels alive smoothly on title screen too!
    for (const f of this.funnels) {
      if (!f.active) continue;
      f.angle += dt * 0.85;
      const desired = new THREE.Vector3(
        this.pos.x + Math.cos(f.angle) * f.orbitRadius,
        this.pos.y + f.heightOffset + Math.sin(f.angle * 2) * 1.8,
        this.pos.z + Math.sin(f.angle) * f.orbitRadius
      );
      f.mesh.position.lerp(desired, 1 - Math.exp(-7 * dt));
      f.sigil.update(dt);
      f.sigil.mesh.position.copy(f.mesh.position);
      f.sigil.mesh.lookAt(lookAtPos);
      this.updateFunnelTether(f);
    }
  }

  public get isBoogieConfused(): boolean {
    return this.boogieDisorientTimer > 0 || this.boogieFeintTimer > 0;
  }

  public get isBoogieBlindspotActive(): boolean {
    return (this.boogieBlindspotReady || this.boogieMindgameCritReady) && this.boogieDisorientTimer > 0 && this.hp > 0;
  }

  public adjustBoogieDisorient(extraDisorient: number, adaptedPenalty: number): void {
    if (this.boogieDisorientTimer <= 0) return;
    const adjusted = Math.max(0.36, BW.disorientDuration + extraDisorient - adaptedPenalty);
    this.boogieDisorientTimer = adjusted;
    this.shieldCooldown = Math.max(this.shieldCooldown, adjusted);
  }

  /**
   * Instantaneous Boogie Woogie transposition of the Boss (`Fugi Yūgi`).
   * Teleports Boss to `newPos`, keeps its facing & shield orientation locked along its pre-swap bearing
   * (`boogieDisorientTimer`), and opens a +25% Blindspot Strike window!
   */
  public applyBoogieSwap(newPos: THREE.Vector3, oldPartnerPos: THREE.Vector3): void {
    if (this.hp <= 0 || this.eaPinned) return;
    if (this.enkiduBound) this.releaseEnkidu();
    // Preserve Boss's pre-swap forward direction so its back is exposed after swapping places!
    const preSwapForward = new THREE.Vector3(0, 0, 1).applyQuaternion(this.group.quaternion);
    if (preSwapForward.lengthSq() < 1e-4) {
      preSwapForward.subVectors(oldPartnerPos, this.pos);
    }
    if (preSwapForward.lengthSq() < 1e-4) preSwapForward.set(0, 0, 1);
    this.boogieMisleadDir.copy(preSwapForward.normalize());

    const safeY = Math.max(this.radius + 0.5, newPos.y);
    this.pos.set(newPos.x, safeY, newPos.z);
    this.world.resolveSphereCollision(this.pos, this.vel, this.radius, new THREE.Vector3());
    this.group.position.copy(this.pos);
    this.targetPos.copy(this.pos);
    this.smoothTarget.copy(this.pos);
    this.trail.clear();
    this.trail.addPoint(this.pos);

    if (this.attackMode === 'beam_charge') {
      this.interruptAttack(true);
    }
    const dur = Math.max(0.36, BW.disorientDuration + this.boogiePendingDisorientBonus - this.boogiePendingAdaptedPenalty);
    this.boogiePendingDisorientBonus = 0;
    this.boogiePendingAdaptedPenalty = 0;
    this.boogieDisorientTimer = dur;
    this.boogieBlindspotReady = true;
    this.shieldCooldown = Math.max(this.shieldCooldown, dur);
    if (!this.restrained && !this.isTimeFrozen) {
      this.stateLabel = '不義遊戯 · DISORIENTED!';
    }
  }

  /**
   * Todo's iconic Feint Clap (`0` Mana, `0` Charges):
   * - Standard Feint: tricks Boss into whipping 180° around and deploying its Hex Shield behind itself!
   * - `mindgameBreak` (530,000 IQ Conditioning Payoff): shatters ALL Boss Hex Shields completely,
   *   interrupts Boss's attack, inflicts heavy flinch + stagger, and arms a 1.45× Super Blindspot Crit!
   */
  public applyBoogieFeint(playerPos: THREE.Vector3, mindgameBreak = false): boolean {
    if (this.hp <= 0 || this.restrained || this.isTimeFrozen) return false;
    if (this.pos.distanceToSquared(playerPos) > 185 * 185) return false;

    const awayFromPlayer = this.pos.clone().sub(playerPos);
    awayFromPlayer.y *= 0.25;
    if (awayFromPlayer.lengthSq() < 1e-4) awayFromPlayer.set(0, 0, -1);
    awayFromPlayer.normalize();
    this.boogieMisleadDir.copy(awayFromPlayer);

    this.hexShields.quenchTeam('boss');
    this.lookMatrix.lookAt(this.pos.clone().addScaledVector(awayFromPlayer, 28), this.pos, this.upVec);
    this.group.quaternion.setFromRotationMatrix(this.lookMatrix);

    if (mindgameBreak) {
      this.interruptAttack(true);
      this.boogieDisorientTimer = BW.mindgameBreakDisorient;
      this.boogieFeintTimer = BW.mindgameBreakDisorient;
      this.boogieMindgameCritReady = true;
      this.boogieBlindspotReady = true;
      this.delugeFlinch = Math.max(this.delugeFlinch, 0.85);
      this.staggerMeter += BW.mindgameBreakStagger;
      this.shieldCooldown = Math.max(this.shieldCooldown, BW.mindgameBreakDisorient + 0.65);
      this.explosions.spawn(this.pos.clone().addScaledVector(awayFromPlayer, 2.2), 7.5, 0.75, 'energy_clash');
      this.stateLabel = '530,000 IQ · MINDGAME BREAK!';
      return true;
    }

    this.boogieFeintTimer = BW.feintBaitDuration;
    this.shieldCooldown = Math.max(this.shieldCooldown, BW.feintBaitDuration + 0.35);
    this.hexShields.spawnCluster(
      this.pos.clone().addScaledVector(awayFromPlayer, 3.8),
      awayFromPlayer,
      { team: 'boss', scale: 3.4, duration: BW.feintBaitDuration }
    );
    this.stateLabel = 'TERKECOH · FEINT CLAP!';
    return true;
  }

  /**
   * 530,000 IQ Monolith Guillotine Impact:
   * Triggered when a severed monolith slab is Boogie-swapped above the Boss and crushes down onto it!
   */
  public applyBoogieGuillotine(damage: number, hitPoint: THREE.Vector3): void {
    if (this.hp <= 0 || this.isErased) return;
    this.interruptAttack(true);
    this.vel.y = Math.min(this.vel.y, -26);
    this.staggerMeter += BW.guillotineStagger;
    this.delugeFlinch = Math.max(this.delugeFlinch, 0.55);
    this.explosions.spawn(hitPoint, 9.5, 0.9, 'energy_clash');
    this.applyDamage(damage, true);
    if (this.hp > 0 && !this.restrained) {
      this.stateLabel = '不義遊戯 · GUILLOTINE CRUSH!';
    }
  }

  /** Live targets let the Prism choose the nearest unobstructed Funnel without freezing its orbiting aim. */
  public collectAegisCounterFunnels(): FlightTarget[] {
    if (this.hp <= 0 || this.erasedFromArena) return [];
    return this.funnels
      .filter((funnel) => funnel.active)
      .map((funnel) => ({ pos: funnel.mesh.position, vel: funnel.vel, radius: 1.35 }));
  }

  /** Exposes active Phase II/III orbiting Funnels as swappable Cursed-Energy constructs. */
  public collectBoogieFunnels(): BoogieTargetCandidate[] {
    if (this.hp <= 0 || this.isErased) return [];
    const out: BoogieTargetCandidate[] = [];
    for (let i = 0; i < this.funnels.length; i++) {
      const f = this.funnels[i];
      if (!f.active) continue;
      out.push({
        id: `funnel_${i}`,
        kind: 'funnel',
        label: 'ARCANE FUNNEL',
        pos: f.mesh.position.clone(),
        radius: 1.35,
        applySwap: (newPos) => {
          f.mesh.position.copy(newPos);
          f.sigil.mesh.position.copy(newPos);
          f.boogieDetachedTimer = 1.35;
          this.updateFunnelTether(f);
        },
      });
    }
    return out;
  }

  public isDefeated(): boolean {
    return this.hp <= 0;
  }

  public trySpeechBind(command: SpeechBossCommand, source: THREE.Vector3, direction: THREE.Vector3): boolean {
    if (this.enkiduBound || this.eaPinned || this.hp <= 0 || this.speechMotion === command) return false;
    if (command === 'silence') {
      if (this.isSilenced) return false;
      this.speechSilenceLeft = S.silenceTime;
      // Disarm active cast preparations and panels, not shots that already
      // left the Boss. Do not reset its velocity, waypoints, or body order.
      this.interruptAttack(true);
      this.hexShields.quenchTeam('boss');
      if (!this.speechMotion) this.stateLabel = 'JUGON · BUNGKAM';
      this.syncCombatSigil();
      this.syncCombatSigilWindow();
      return true;
    }
    if (command === 'weaken') {
      if (this.isWeakened) return false;
      this.speechWeakenLeft = S.weakenTime;
      if (!this.speechMotion && !this.isSilenced) this.stateLabel = 'JUGON · MELEMAH';
      this.syncCombatSigil();
      this.syncCombatSigilWindow();
      return true;
    }
    if (command === 'die') {
      this.executeSpeechDie();
      return true;
    }
    if (command === 'erase') {
      this.eraseFromExistence();
      return true;
    }
    if (command === 'blast_away') {
      // A new physical order replaces Stop/Sleep before its own impact.
      this.releaseSpeech();
      this.staggerMeter = this.delugePressure = 0;
      this.applyDamage(S.blastDamage, false);
      if (this.hp <= 0) { this.hideDefeatedVisuals(); return true; }
      const shove = direction.clone().setY(0);
      if (shove.lengthSq() < .01) shove.subVectors(this.pos, source).setY(0);
      if (shove.lengthSq() < .01) shove.set(0, 0, -1);
      this.launchTimer = 0;
      this.interruptAttack(true);
      this.launchBoss(shove.setLength(S.blastSpeed).setY(S.blastLift), S.blastTime, true);
      this.speechBlastLaunch = true;
      this.tumbleSpin.multiplyScalar(1.57);
      this.trail.clear();
      this.stateLabel = 'JUGON · TERHEMPAS';
      this.syncCombatSigil();
      this.syncCombatSigilWindow();
      this.explosions.spawn(this.pos, 17.5, .77, 'energy_clash');
      this.hooks.onHitstop(S.blastHitstop);
      return true;
    }

    // The latest physical titah controls the body; a replaced Stop thaws
    // its shots. Silence's skill lock runs independently of that control.
    this.speechBinding = new SpeechBinding(command, source, this.pos, direction);
    this.projectiles.setBossProjectilesFrozen(command === 'stop');
    this.launchTimer = this.delugeFlinch = this.staggerMeter = this.delugePressure = this.hurtFlash = 0;
    this.speechBlastLaunch = this.delugeSwordDrop = false;
    this.pendingLaunchVel = null;
    if (command === 'crush') this.vel.setY(0).clampLength(0, S.crushCarry).setY(-S.crushStartFall);
    else this.vel.set(0, command === 'launch' ? S.launchSpeed : 0, 0);
    this.interruptAttack(true);
    this.delugeReaction.reset();
    this.stateLabel = `JUGON · ${SPEECH_COMMANDS[command].state}`;
    this.trail.clear();
    this.syncCombatSigil();
    this.syncCombatSigilWindow();
    return true;
  }

  private releaseSpeech(carryMomentum = false): void {
    if (!this.speechBinding) return;
    this.speechBinding = null;
    this.projectiles.setBossProjectilesFrozen(false);
    if (carryMomentum) this.vel.y = 0; // retain the sideways hit, not Crush's artificial downforce
    else this.vel.set(0, 0, 0);
    this.targetPos.copy(this.pos);
    this.smoothTarget.copy(this.pos);
    this.repositionTimer = Math.min(this.repositionTimer, .38);
    this.shieldCooldown = Math.max(this.shieldCooldown, .18);
    this.stateLabel = this.isSilenced ? 'JUGON · BUNGKAM' : this.isWeakened ? 'JUGON · MELEMAH' : 'ARCANE SOVEREIGN';
    this.syncCombatSigil();
    this.syncCombatSigilWindow();
  }

  public clearSpeechEffects(): void {
    this.releaseSpeech();
    this.stepSpeechSilence(this.speechSilenceLeft);
    this.stepSpeechWeaken(this.speechWeakenLeft);
    if (this.speechBlastLaunch) {
      this.speechBlastLaunch = false;
      this.launchTimer = 0;
      this.pendingLaunchVel = null;
      this.vel.set(0, 0, 0);
      if (this.hp > 0) this.stateLabel = 'ARCANE SOVEREIGN';
    }
  }

  public stepSpeechSilence(realDt: number): void {
    if (!this.isSilenced) return;
    this.speechSilenceLeft = Math.max(0, this.speechSilenceLeft - realDt);
    if (this.speechSilenceLeft <= 1e-6) {
      this.speechSilenceLeft = 0;
      if (this.stateLabel === 'JUGON · BUNGKAM') {
        this.stateLabel = this.isWeakened ? 'JUGON · MELEMAH' : 'ARCANE SOVEREIGN';
      }
      this.syncCombatSigil();
      this.syncCombatSigilWindow();
    }
  }

  public stepSpeechWeaken(realDt: number): void {
    if (!this.isWeakened) return;
    this.speechWeakenLeft = Math.max(0, this.speechWeakenLeft - realDt);
    if (this.speechWeakenLeft <= 1e-6) {
      this.speechWeakenLeft = 0;
      if (this.stateLabel === 'JUGON · MELEMAH') {
        this.stateLabel = this.isSilenced ? 'JUGON · BUNGKAM' : 'ARCANE SOVEREIGN';
      }
      this.syncCombatSigil();
      this.syncCombatSigilWindow();
    }
  }

  public setTimeFreezeZone(zone: FreezeTimeZone | null): void {
    this.timeFreezeZone = zone;
    const frozenNow = this.isTimeFrozen;
    if (frozenNow && !this.wasTimeFrozen) {
      this.stateLabel = 'JUGON · WAKTU TERHENTI';
    } else if (!frozenNow && this.wasTimeFrozen && this.hp > 0 && !this.erasedFromArena) {
      if (this.temporalStoredImpulse.lengthSq() > 1) {
        const releaseVel = this.temporalStoredImpulse.clone();
        this.temporalStoredImpulse.set(0, 0, 0);
        this.explosions.spawn(this.pos, 14.5, 0.78, 'energy_clash');
        this.hooks.onImpactFrame('halftone', 0.13, this.pos);
        this.hooks.onHitstop(0.1);
        this.hooks.onCameraShake(1.35);
        this.hooks.onEpicNotice('TOKI UGOKU · IMPULS WAKTU MELEDAK', 'cyan');
        this.launchBoss(releaseVel, 1.35, false);
      } else if (this.stateLabel === 'JUGON · WAKTU TERHENTI') {
        this.stateLabel = this.isSilenced ? 'JUGON · BUNGKAM' : this.isWeakened ? 'JUGON · MELEMAH' : 'ARCANE SOVEREIGN';
      }
    }
    this.wasTimeFrozen = frozenNow;
  }

  private storeTemporalHitImpulse(impulse: THREE.Vector3): void {
    this.temporalStoredImpulse.add(impulse);
    if (this.temporalStoredImpulse.lengthSq() > 280 * 280) {
      this.temporalStoredImpulse.setLength(280);
    }
  }

  /** Instantly shatters low-cursed-energy orbiting Funnels caught in Die (`Shine`) or Erase (`Kiero`). */
  public destroyOrbitingFunnelsInCone(
    origin: THREE.Vector3,
    dir: THREE.Vector3,
    reach: number,
    baseRadius: number,
    spread: number,
    silent = false,
  ): number {
    let destroyed = 0;
    for (const f of this.funnels) {
      if (!f.active) continue;
      const rel = f.mesh.position.clone().sub(origin);
      const depth = rel.dot(dir);
      if (depth < -2.4 || depth > reach + 2.4) continue;
      const radialSq = Math.max(0, rel.lengthSq() - depth * depth);
      const coneRad = baseRadius + Math.max(0, depth) * spread + 2.4;
      if (radialSq > coneRad * coneRad) continue;
      f.active = false;
      f.mesh.visible = false;
      f.sigil.mesh.visible = false;
      f.tether.visible = false;
      if (!silent) this.explosions.spawn(f.mesh.position, 4.2, 0.42, 'energy_clash');
      destroyed++;
    }
    return destroyed;
  }

  /** Unconditional Instant Death (`Shine` / `死ね`): slays the Boss outright regardless of remaining HP or shields. */
  private executeSpeechDie(): void {
    this.hexShields.quenchTeam('boss');
    this.interruptAttack(true);
    for (const f of this.funnels) {
      f.active = false;
      f.mesh.visible = false;
      f.sigil.mesh.visible = false;
      f.tether.visible = false;
    }
    this.explosions.spawn(this.pos, 24.0, 1.3, 'energy_clash');
    this.applyDamage(Math.max(1, this.hp), true);
    if (this.hp <= 0) this.hideDefeatedVisuals();
    this.stateLabel = 'JUGON · MATI';
    this.hooks.onImpactFrame('silhouette', 0.22, this.pos);
    this.hooks.onHitstop(S.dieHitstop);
    this.hooks.onEpicNotice('JUGON · SHINE — INSTANT DEATH', 'crimson');
  }

  /**
   * Truly deletes the Boss and every trace of its existence from the arena scene graph —
   * NOT merely hiding (`visible = false`) or teleporting it away, and leaving zero defeat debris!
   */
  public eraseFromExistence(): void {
    if (this.erasedFromArena) return;
    this.erasedFromArena = true;
    this.hp = 0;
    this.vel.set(0, 0, 0);
    this.temporalStoredImpulse.set(0, 0, 0);
    this.clearSpeechEffects();
    this.releaseEaPin();
    this.releaseEnkidu();
    this.clearSpecialVfx();
    this.hexShields.quenchTeam('boss');
    this.projectiles.purgeTeam('boss');
    this.trail.clear();
    this.stateLabel = 'JUGON · TERHAPUS DARI EKSISTENSI';

    this.group.removeFromParent();
    this.mainSigil.mesh.removeFromParent();
    this.outerSigil.mesh.removeFromParent();
    this.telegraphLine.removeFromParent();
    for (const f of this.funnels) {
      f.active = false;
      f.mesh.removeFromParent();
      f.sigil.mesh.removeFromParent();
      f.tether.removeFromParent();
    }

    this.audio.playImpactFrameSnap();
    this.hooks.onImpactFrame('silhouette', 0.2, this.pos);
    this.hooks.onHitstop(S.eraseHitstop);
    this.hooks.onCameraShake(1.4);
    this.hooks.onFlash(0.55);
    this.hooks.onEpicNotice('JUGON · KIERO — EKSISTENSI DIHAPUS', 'violet');
  }

  private spawnBossBolt(opts: BoltSpawnOptions): MagicBolt {
    const rawDmg = opts.damage ?? 12;
    const mult = this.attackDamageMultiplier;
    return this.projectiles.spawnBolt({
      ...opts,
      damage: rawDmg * mult,
      rawBossDamage: rawDmg,
      weakenScaled: mult < 0.999,
    });
  }

  private spawnBossBeam(opts: BeamSpawnOptions): MagicBeam {
    const rawDps = opts.damagePerSecond ?? (opts.massive ? 56 : 34);
    const mult = this.attackDamageMultiplier;
    return this.projectiles.spawnBeam({
      ...opts,
      damagePerSecond: rawDps * mult,
      weakenScaled: mult < 0.999,
    });
  }

  public checkSpeechDistance(playerPos: THREE.Vector3): void {
    if (this.speechBinding?.outOfRange(this.pos.distanceToSquared(playerPos))) this.releaseSpeech();
  }

  public stepSpeechBinding(dt: number, realDt: number, playerPos?: THREE.Vector3): void {
    const binding = this.speechBinding;
    if (!binding) return;
    this.speechPrevious.copy(this.pos);
    const before = binding.damageTicks;
    const hitSurface = binding.crushImpact !== null;
    const finished = binding.step(dt, this.pos, this.vel, this.radius, this.collideSpeech, realDt, playerPos);
    if (!hitSurface && binding.crushImpact) this.slamCrushedBoss(binding.crushImpact);
    if (binding.damageTicks > before) {
      this.applyDamage((binding.damageTicks - before) * S.crushDamage, false, 'quiet');
      if (this.hp <= 0) { this.hideDefeatedVisuals(); return; }
    }
    if (binding.command !== 'stop' && binding.command !== 'dont_move') {
      const offset = this.speechPrevious.subVectors(this.pos, this.speechPrevious);
      for (const f of this.funnels) {
        if (!f.active) continue;
        f.mesh.position.add(offset);
        f.sigil.mesh.position.add(offset);
        this.updateFunnelTether(f);
      }
      const lean = binding.command === 'sleep' ? 1.25 : binding.command === 'launch' ? (this.vel.y > 0 ? -.77 : .24) :
        binding.command === 'crush' ? (binding.landed ? 1.34 : 1.04) : binding.command === 'come_here' ? .57 : -.59;
      const settle = binding.command === 'crush' || binding.command === 'launch' ? 16 : 11;
      this.bodyMesh.rotation.x = THREE.MathUtils.lerp(this.bodyMesh.rotation.x, lean, 1 - Math.exp(-settle * dt));
      if (binding.command === 'launch') this.bodyMesh.rotation.z += dt * (this.vel.y > 0 ? 3.0 : -.94);
    }
    if (finished) this.releaseSpeech(binding.command === 'crush');
    else this.stateLabel = `JUGON · ${SPEECH_COMMANDS[binding.command].state}`;
  }

  private slamCrushedBoss({ point, normal, speed }: CrushSurfaceContact): void {
    const power = THREE.MathUtils.smoothstep(speed, 210, S.crushFallSpeed);
    // The collider, not an altitude guess or a VFX timer, owns this first hit.
    // Leave the support intact: the pressure ticks continue on the real surface.
    this.bodyMesh.rotation.x = 1.34;
    this.destruction.spawnCrater(point, normal, 15.8 + power * 6.4);
    this.explosions.spawn(point.clone().addScaledVector(normal, 1.25), 11.5 + power * 5.6, .67, 'energy_clash');
    this.hooks.onSpeechSlam?.('crush', point, normal, power);
    this.hooks.onHitstop(S.crushSlamHitstop);
  }

  /** A hard contact wakes Sleep before applying the blow; ordinary hits
   * pass through. Stop/Run Away still allow HP loss without an impulse. */
  private suppressSpeechHit(damage: number, impact: BossHitImpact = 'direct'): boolean {
    if (this.isSleeping) {
      if (impact !== 'heavy') return true;
      this.releaseSpeech();
    }
    if (this.rejectsSpeechImpact) {
      this.applyDamage(damage, false, 'quiet');
      if (this.hp <= 0) this.hideDefeatedVisuals();
      return true;
    }
    if (impact !== 'tick' && this.speechBinding?.command === 'dont_move') this.releaseSpeech();
    return false;
  }

  public isEnkiduBound(): boolean { return this.enkiduBound; }

  public canEnkiduBind(): boolean {
    return !this.restrained && this.hp > 0 && !this.delugeSwordDrop && !this.projectiles.isBeamClashActive();
  }

  /** For a Boss eligible to bind: standby retains velocity but doesn't integrate it.
   * Launch and flinch still move the body when the sandbox AI is off. */
  public getEnkiduLeadVelocity(bossActive: boolean): THREE.Vector3 | undefined {
    return bossActive || this.launchTimer > 0 || this.delugeFlinch > 0 ? this.vel : undefined;
  }

  /** Commit at chain contact only. Fired projectiles/beams and existing hexes
   * belong to their own systems and aren't erased when the windup is cut. */
  public tryEnkiduBind(): boolean {
    if (!this.canEnkiduBind()) return false;
    this.enkiduBound = true;
    this.speechBlastLaunch = false;
    this.enkiduSeal = 1;
    this.enkiduAnchor.copy(this.pos);
    this.launchTimer = this.delugeFlinch = this.staggerMeter = 0;
    this.delugePressure = 0;
    this.pendingLaunchVel = null;
    this.vel.set(0, 0, 0);
    this.interruptAttack(true);
    this.trail.clear();
    this.stateLabel = 'ENKIDU · TERIKAT';
    this.syncCombatSigil();
    this.syncCombatSigilWindow();
    return true;
  }

  public releaseEnkidu(): void {
    if (!this.enkiduBound) return;
    this.enkiduBound = false;
    // Drop any stored impulse, and restart steering from the held position.
    this.smoothTarget.copy(this.pos);
    this.vel.set(0, 0, 0);
    this.shieldCooldown = Math.max(this.shieldCooldown, .24);
    this.stateLabel = 'ARCANE SOVEREIGN';
  }

  /** Only call on a confirmed breaking hit. Releasing first preserves its
   * normal impulse, rather than storing a launch to fire after the outro. */
  public breakEnkiduOnImpact(direction: THREE.Vector3, point: THREE.Vector3 = this.pos): void {
    if (!this.enkiduBound) return;
    this.releaseEnkidu();
    this.hooks.onEnkiduImpact?.(point, direction);
  }

  /** Restore the Boss's own sigil even if the duel has already stopped. */
  public settleEnkiduSeal(dt: number): void {
    if (this.hp <= 0 || this.enkiduBound || this.enkiduSeal <= 0) return;
    this.enkiduSeal = Math.max(0, this.enkiduSeal - dt / .46);
    this.syncCombatSigil();
    this.syncCombatSigilWindow();
  }

  public releaseQueuedLaunch(): void {
    if (this.pendingLaunchVel && !this.restrained) this.vel.copy(this.pendingLaunchVel);
    this.pendingLaunchVel = null;
  }

  /** A direct blade contact throws the Boss down without a boom, freeze,
   * or extra damage tick. The terrain landing still owns the payoff. */
  public takeDelugeSwordAirHit(point: THREE.Vector3): boolean {
    if (this.hp <= 0 || this.eaPinned || this.suppressSpeechHit(0, 'heavy')) return false;
    const down = this.upVec.clone().negate();
    this.delugePressure = 0;
    this.cutDelugeWindup(DELUGE_FINALE.airDropSeconds);
    // The finisher owns its downward drive and landing payoff.
    if (this.speechBinding?.command === 'crush') this.releaseSpeech();
    this.launchBoss(down.clone().multiplyScalar(DELUGE_FINALE.airDropSpeed), DELUGE_FINALE.airDropSeconds, false, point);
    this.delugeSwordDrop = true;
    this.hasSlammedThisLaunch = true;
    this.stateLabel = 'ROYAL DELUGE · TERHEMPAS';
    this.delugeReaction.hit('axe', point, down, 0, false);
    this.syncCombatSigilWindow();
    return true;
  }

  /** The terrain landing owns the only damaging blast, including when lethal. */
  public takeDelugeSwordHit(impact: DelugeSwordImpact): boolean {
    if (this.hp <= 0 || !isWithinDelugeImpact(impact.point, this) || this.suppressSpeechHit(DELUGE_FINALE.damage, 'heavy')) return false;
    const away = this.pos.clone().sub(impact.point).setY(0);
    if (away.lengthSq() < 1) away.copy(impact.heading);
    away.normalize();
    if (!impact.airHit) this.breakEnkiduOnImpact(away);
    this.hp = Math.max(0, this.hp - DELUGE_FINALE.damage);
    this.delugePressure = 0;
    if (this.hp <= 0) {
      this.vel.set(0, 0, 0);
      this.pendingLaunchVel = null;
      this.hideDefeatedVisuals();
      return true;
    }
    // Don't insert a phase intro or contact hold into the ground impact. In
    // particular, don't bounce a Boss who was just driven down by the blade.
    this.syncPhase(false);
    if (impact.airHit || this.eaPinned) return true;
    this.cutDelugeWindup(.39);
    this.launchBoss(away.clone().multiplyScalar(DELUGE_FINALE.knockback).setY(DELUGE_FINALE.lift), DELUGE_FINALE.launchSeconds);
    // The arena still stops the launch, but a nearby wall must not immediately
    // replace this contact's ink/boom with a second slam cut-in.
    this.hasSlammedThisLaunch = true;
    this.delugeReaction.hit('axe', this.pos.clone().addScaledVector(away, -this.radius), away, 0, true);
    this.syncCombatSigilWindow();
    return true;
  }

  /** Only the first live contact imparts a push. The restraint belongs to
   * the cast, not to its damage ticks, so sweeping off the Boss cannot free it. */
  public takeEaHit(point: THREE.Vector3, dir: THREE.Vector3, first: boolean): boolean {
    if (this.hp <= 0 || this.suppressSpeechHit(EA.damagePerPulse, first ? 'heavy' : 'tick')) return false;
    this.applyDamage(EA.damagePerPulse, first);
    if (this.hp <= 0) { this.hideDefeatedVisuals(); return true; }
    if (!first) return true;
    this.releaseSpeech();
    this.speechBlastLaunch = false;
    this.breakEnkiduOnImpact(dir, point);
    this.eaPinned = true;
    this.eaPushLeft = EA.pushTime;
    this.eaPushAxis.copy(dir).normalize();
    this.vel.copy(this.eaPushAxis).multiplyScalar(EA.pushSpeed);
    this.launchTimer = this.delugeFlinch = this.staggerMeter = this.delugePressure = 0;
    this.delugeSwordDrop = false;
    this.pendingLaunchVel = null;
    this.interruptAttack(true);
    this.trail.clear();
    this.stateLabel = 'EA · TERDORONG';
    this.syncCombatSigil();
    this.syncCombatSigilWindow();
    return true;
  }

  public isEaPinned(): boolean { return this.eaPinned; }

  public releaseEaPin(): void {
    if (!this.eaPinned) return;
    this.eaPinned = false;
    this.eaPushLeft = this.staggerMeter = 0;
    this.vel.set(0, 0, 0);
    this.targetPos.copy(this.pos);
    this.smoothTarget.copy(this.pos);
    this.repositionTimer = Math.min(this.repositionTimer, .42);
    this.stateLabel = 'ARCANE SOVEREIGN';
    this.syncCombatSigil();
    this.syncCombatSigilWindow();
  }

  /** Flagellum full-wrap pin: coils of starlight lock the boss in place. */
  public pinByStars(duration: number): void {
    if (this.hp <= 0 || duration <= 0) return;
    this.starPinAnchor.copy(this.pos);
    this.starPinTimer = Math.max(this.starPinTimer, duration);
    this.launchTimer = 0;
    this.delugeSwordDrop = false;
    this.pendingLaunchVel = null;
    this.interruptAttack(true);
  }

  public isStarPinned(): boolean { return this.starPinTimer > 0; }

  public starPinTimeLeft(): number { return this.starPinTimer; }

  private releaseStarPin(): void {
    this.starPinTimer = 0;
    this.vel.set(0, 0, 0);
    this.targetPos.copy(this.pos);
    this.smoothTarget.copy(this.pos);
    this.repositionTimer = Math.min(this.repositionTimer, .42);
    this.stateLabel = 'ARCANE SOVEREIGN';
    this.syncCombatSigil();
    this.syncCombatSigilWindow();
  }

  private stepStarPin(dt: number): void {
    this.starPinTimer = Math.max(0, this.starPinTimer - dt);
    this.pos.copy(this.starPinAnchor);
    this.vel.set(0, 0, 0);
    this.stateLabel = 'FLAGELLUM · TERKUNCI';
    this.syncCombatSigil();
    if (this.starPinTimer <= 0) this.releaseStarPin();
  }

  private stepEaPin(dt: number): void {
    if (this.eaPushLeft > 0) {
      const previous = this.pos.clone();
      // Integrate the deceleration analytically, then use body-sized substeps
      // so the push stops at a real floor, rock or arena edge, without bounce.
      const before = this.eaPushLeft;
      const after = Math.max(0, before - dt);
      const travel = EA.pushSpeed * (before * before - after * after) / (2 * EA.pushTime);
      this.eaPushLeft = after < 1e-7 ? 0 : after;
      this.vel.copy(this.eaPushAxis).multiplyScalar(EA.pushSpeed * before / EA.pushTime);
      const steps = Math.max(1, Math.ceil(travel / (this.radius * .5)));
      for (let i = 0; i < steps; i++) {
        this.pos.addScaledVector(this.eaPushAxis, travel / steps);
        if (this.world.resolveSphereCollision(this.pos, this.vel, this.radius)) {
          this.eaPushLeft = 0;
          break;
        }
      }
      const offset = previous.negate().add(this.pos);
      this.bodyMesh.rotation.z += offset.length() * .085;
      for (const f of this.funnels) {
        if (!f.active) continue;
        f.mesh.position.add(offset);
        f.sigil.mesh.position.add(offset);
        this.updateFunnelTether(f);
      }
    }
    this.vel.copy(this.eaPushAxis).multiplyScalar(EA.pushSpeed * this.eaPushLeft / EA.pushTime);
    this.stateLabel = this.eaPushLeft > 0 ? 'EA · TERDORONG' : 'EA · TERTAHAN';
    this.syncCombatSigil();
  }

  public update(
    dt: number,
    cameraPos: THREE.Vector3,
    playerPos: THREE.Vector3,
    playerVel: THREE.Vector3,
    sandbox: SandboxConfig,
    realDt = dt,
  ): void {
    if (this.hp <= 0) {
      this.hideDefeatedVisuals();
      return;
    }

    this.elapsedTime += dt;
    this.hurtFlash = Math.max(0, this.hurtFlash - dt);
    this.shieldCooldown = Math.max(0, this.shieldCooldown - dt);
    this.beamDamageTick = Math.max(0, this.beamDamageTick - dt);
    this.staggerMeter = Math.max(0, this.staggerMeter - 8 * dt);
    this.delugePressure = Math.max(0, this.delugePressure - DELUGE_PRESSURE.staggerDecay * dt);
    this.delugeStaggerRecovery = Math.max(0, this.delugeStaggerRecovery - dt);

    this.stepSpeechSilence(realDt);
    this.stepSpeechWeaken(realDt);
    this.boogieDisorientTimer = Math.max(0, this.boogieDisorientTimer - dt);
    this.boogieFeintTimer = Math.max(0, this.boogieFeintTimer - dt);
    if (this.boogieDisorientTimer <= 0) {
      this.boogieBlindspotReady = false;
      this.boogieMindgameCritReady = false;
    }
    this.checkSpeechDistance(playerPos);

    if (this.isTimeFrozen) {
      this.beamDamageTick = Math.max(0, this.beamDamageTick - dt);
      this.processIncomingBeams(playerPos);
      if (this.hp <= 0) return;
      this.stateLabel = 'JUGON · WAKTU TERHENTI';
      this.group.position.copy(this.pos);
      this.bodyMat.emissive.setHex(this.hurtFlash > 0 ? 0xffbb77 : 0x1b4b63);
      return;
    }

    // Moving bolts resolve against the actual post-steering segment later in the sim step.
    this.processIncomingBeams(playerPos);
    if (this.hp <= 0) return;

    // Keep 3A/3B ambient fade & ground telegraph rings ticking smoothly regardless of state
    if (!this.speechBinding) this.updateSpecialVfx(dt);

    // Rank changes can queue their next attack, but can't break the chains
    // or inject a full-screen phase intro into the player's follow-up salvo.
    if (!this.speechBinding) {
      this.syncPhase(!this.restrained && !this.isSilenced && !this.speechBlastLaunch);
      if (this.isSilenced) this.syncCombatSigil();
    }

    // Restraints pre-empt the AI, including funnel attacks and shield windups.
    // Otherwise a confirmed sword drop can still drive the Boss during a clash.
    if (this.speechBinding) {
      this.stepSpeechBinding(dt, realDt, playerPos);
    } else if (this.eaPinned) {
      this.stepEaPin(dt);
    } else if (this.enkiduBound) {
      this.pos.copy(this.enkiduAnchor);
      this.vel.set(0, 0, 0);
      this.stateLabel = 'ENKIDU · TERIKAT';
      this.syncCombatSigil();
    } else if (this.starPinTimer > 0) {
      this.stepStarPin(dt);
    } else if (this.projectiles.isBeamClashActive() && !this.delugeSwordDrop && !this.speechBlastLaunch) {
      this.vel.multiplyScalar(Math.exp(-8.5 * dt));
      this.telegraphLine.visible = false;
      this.isTelegraphingBigAttack = false;
      this.stateLabel = 'BEAM CLASH!';
    } else if (this.purpleCarryTimer > 0 && this.hp > 0) {
      this.purpleCarryTimer = Math.max(0, this.purpleCarryTimer - dt);
      this.stateLabel = 'HOLLOW PURPLE · TERDORONG';
      this.telegraphLine.visible = false;
      this.isTelegraphingBigAttack = false;
      const speed = this.purpleCarrySpeed * (0.72 + this.purpleCarryTimer * 0.28);
      this.vel.copy(this.purpleCarryDir).multiplyScalar(speed);
      const stepDist = speed * dt;
      const steps = Math.max(1, Math.ceil(stepDist / Math.max(.6, this.radius * .45)));
      const hitNormal = this.tmpHitNormal;
      let blocked = false;
      for (let i = 0; i < steps; i++) {
        this.pos.addScaledVector(this.purpleCarryDir, stepDist / steps);
        if (this.world.resolveSphereCollision(this.pos, this.vel, this.radius, hitNormal)
          && hitNormal.dot(this.purpleCarryDir) < -.25) {
          blocked = true;
          break;
        }
      }
      if (blocked) {
        this.purpleCarryTimer = 0;
        this.vel.set(0, 0, 0);
        this.explosions.spawn(this.pos, 16, .9, 'energy_clash');
        this.hooks.onCameraShake?.(1.4);
        this.stateLabel = 'HOLLOW PURPLE · TERBENTUR';
      } else if (this.purpleCarryTimer <= 0) {
        this.vel.set(0, 0, 0);
        this.targetPos.copy(this.pos);
        this.smoothTarget.copy(this.pos);
      }
      this.bodyMesh.rotation.x += this.purpleCarryDir.z * dt * .6;
      this.bodyMesh.rotation.z -= this.purpleCarryDir.x * dt * .6;
    } else if (this.launchTimer > 0) {
      const blast = this.speechBlastLaunch;
      const travelDt = blast ? Math.min(dt, this.launchTimer) : dt;
      this.launchTimer = Math.max(0, this.launchTimer - dt);
      this.stateLabel = blast ? 'JUGON · TERHEMPAS' : this.delugeSwordDrop ? 'ROYAL DELUGE · TERHEMPAS' : 'STAGGERED / LAUNCHED!';
      this.telegraphLine.visible = false;
      this.isTelegraphingBigAttack = false;

      this.vel.y -= 32 * travelDt;
      this.vel.multiplyScalar(Math.exp(-0.34 * travelDt));

      // The blade and supersonic voice shove use body-sized substeps so
      // thin walls and sliced roofs stay solid even at low FPS.
      if (this.delugeSwordDrop) this.vel.set(0, Math.min(0, this.vel.y), 0);
      const velBefore = this.tmpVelBefore.copy(this.vel);
      const hitNormal = this.tmpHitNormal;
      const steps = this.delugeSwordDrop ? Math.max(1, Math.ceil(-this.vel.y * dt / this.radius)) :
        blast ? Math.max(1, Math.ceil(this.vel.length() * travelDt / (this.radius * .5))) : 1;
      const slamThreshold = blast ? 53 : 18;
      let impact = 0;
      for (let i = 0; i < steps; i++) {
        if (blast) velBefore.copy(this.vel);
        this.pos.addScaledVector(this.vel, travelDt / steps);
        if (!this.world.resolveSphereCollision(this.pos, this.vel, this.radius, hitNormal)) continue;
        impact = -velBefore.dot(hitNormal);
        if (this.delugeSwordDrop) this.vel.set(0, 0, 0);
        // Only a hard first contact interrupts substepping. Shallow contact
        // can slide along the surface instead of losing an entire frame.
        if (!blast || (impact > slamThreshold && !this.hasSlammedThisLaunch)) break;
      }

      if (impact > slamThreshold && !this.hasSlammedThisLaunch) {
        this.hasSlammedThisLaunch = true;
        const craterPos = this.pos.clone().addScaledVector(hitNormal, -this.radius * (blast ? 1 : .7));
        const power = blast ? THREE.MathUtils.smoothstep(impact, 68, S.blastSpeed) : 0;
        const craterRad = blast ? 11.2 + power * 6.2 : THREE.MathUtils.clamp(impact * 0.14, 6.5, 11.5);
        const brokenPillars = this.world.damageBreakableNear(craterPos, 5.5, 130);
        for (const p of brokenPillars) {
          this.destruction.shatterPillar(p.center, p.size);
          this.explosions.spawn(p.center, 9.2, 0.8);
        }
        this.destruction.spawnCrater(craterPos, hitNormal, craterRad);
        if (blast) {
          this.explosions.spawn(craterPos, 11.2 + power * 6.1, .75);
          this.hooks.onSpeechSlam?.('blast_away', craterPos, hitNormal, power);
          this.hooks.onHitstop(S.blastSlamHitstop);
          // Bleed the shove into the obstruction instead of ricocheting
          // hundreds of metres back the way the pressure wave came.
          this.vel.multiplyScalar(.7).addScaledVector(hitNormal, Math.min(44, impact * .14));
          this.launchTimer = Math.min(this.launchTimer, .52);
        } else {
          this.explosions.spawn(craterPos, 9.5, 0.85);
          this.audio.playExplosion(1.65);
          this.hooks.onCameraShake(1.65);
          this.hooks.onImpactFrame('halftone', 0.11, craterPos);
          this.hooks.onHitstop(0.07);
          this.vel.copy(velBefore.reflect(hitNormal).multiplyScalar(0.36));
        }
      }

      if (!this.delugeSwordDrop && this.vel.length() > 16) {
        const bossSurf = this.world.sampleGroundSurfaceHeight(this.pos, 8.5);
        if (bossSurf) this.destruction.spawnSkimDebris(this.pos, this.vel, 1.75, bossSurf.y);
      }
      if (this.launchTimer <= 0) {
        this.speechBlastLaunch = this.delugeSwordDrop = false;
        // Don't carry a supersonic velocity into the ordinary hover solver,
        // which does not use the flight's body-sized collision substeps.
        if (blast) this.vel.clampLength(0, S.blastReleaseSpeed);
      }

      this.bodyMesh.rotation.x += this.tumbleSpin.x * dt;
      this.bodyMesh.rotation.y += this.tumbleSpin.y * dt;
      this.bodyMesh.rotation.z += this.tumbleSpin.z * dt;
    } else if (this.delugeFlinch > 0) {
      // A brief interrupt, not a launch/slam or a freeze on every blade.
      this.delugeFlinch = Math.max(0, this.delugeFlinch - dt);
      this.stateLabel = this.delugeFlinch > 0 ? 'ROYAL DELUGE · STAGGERED' : 'ARCANE SOVEREIGN';
      this.vel.multiplyScalar(Math.exp(-3.6 * dt));
      this.pos.addScaledVector(this.vel, dt);
      this.world.resolveSphereCollision(this.pos, this.vel, this.radius);
    } else if (sandbox.bossActive) {
      this.repositionTimer -= dt;
      if (
        this.repositionTimer <= 0 &&
        this.attackMode !== 'beam_charge' &&
        this.attackMode !== 'heavy_orb_charge' &&
        this.attackMode !== 'skyfall_meteor_rain'
      ) {
        const pick = this.vantagePoints[Math.floor(Math.random() * this.vantagePoints.length)];
        this.targetPos.copy(pick);
        if (this.phase === 3) {
          this.targetPos.y += 7;
        }
        this.repositionTimer = this.phase === 3 ? 3.5 : 4.8;
      }

      // Framerate-independent critically-damped smooth steering (zero stuttering or jerky waypoint snaps!)
      const hoverX = Math.cos(this.elapsedTime * 0.85) * 3.6;
      const hoverY = Math.sin(this.elapsedTime * 1.45) * 2.2;
      const goal = this.tmpGoal.set(
        this.targetPos.x + hoverX,
        this.targetPos.y + hoverY,
        this.targetPos.z
      );

      // Stage 10 (C2): Distinct Phase I -> II -> III Escalation Tempo Curve!
      // Phase I = readable opening duel (0.90x), Phase II = escalated storm (1.16x), Phase III = relentless finale (1.36x)
      const phaseTempo = this.phase === 1 ? 0.9 : this.phase === 2 ? 1.16 : 1.36;
      const phaseMove = this.phase === 1 ? 0.94 : this.phase === 2 ? 1.14 : 1.32;

      this.smoothTarget.lerp(goal, 1 - Math.exp(-2.8 * phaseMove * dt));
      const diffTempo =
        (sandbox.bossDifficulty === 'hyper' ? 1.42 : sandbox.bossDifficulty === 'zen' ? 0.68 : 1.0) *
        phaseTempo;
      const moveMult =
        (sandbox.bossDifficulty === 'hyper' ? 1.24 : sandbox.bossDifficulty === 'zen' ? 0.82 : 1.0) *
        phaseMove;
      const desiredVel = this.tmpDesiredVel.subVectors(this.smoothTarget, this.pos).multiplyScalar(2.35 * moveMult);
      const maxSpeed = (this.phase === 3 ? 44 : this.phase === 2 ? 38 : 32) * moveMult;
      if (desiredVel.length() > maxSpeed) desiredVel.setLength(maxSpeed);

      const velSmooth = 1 - Math.exp(-5.5 * dt);
      this.vel.lerp(desiredVel, velSmooth);
      this.pos.addScaledVector(this.vel, dt);
      this.world.resolveSphereCollision(this.pos, this.vel, this.radius);

      if (this.isSilenced) this.stateLabel = 'JUGON · BUNGKAM';
      else {
        this.updateAttacks(dt * diffTempo, playerPos, playerVel);
        if (this.isWeakened && this.attackMode === 'idle') this.stateLabel = 'JUGON · MELEMAH';
      }
      this.updateFunnels(dt * diffTempo, playerPos, playerVel);
    } else {
      this.telegraphLine.visible = false;
      this.isTelegraphingBigAttack = false;
      this.stateLabel = this.isSilenced ? 'JUGON · BUNGKAM' : 'STANDBY (SANDBOX)';
    }

    // 4. Update Visuals with silky-smooth quaternion slerp (zero rotation snap!)
    const lookTarget = this.isBoogieConfused
      ? this.tmpLookTarget.copy(this.pos).addScaledVector(this.boogieMisleadDir, 32)
      : playerPos;
    this.group.position.copy(this.pos);
    if (this.launchTimer <= 0 && !this.restrained) {
      this.lookMatrix.lookAt(lookTarget, this.pos, this.upVec);
      this.targetQuat.setFromRotationMatrix(this.lookMatrix);
      this.group.quaternion.slerp(this.targetQuat, 1 - Math.exp(-(this.isBoogieConfused ? 18 : 8.5) * dt));

      const rotDamp = 1 - Math.exp(-7.5 * dt);
      this.bodyMesh.rotation.x = THREE.MathUtils.lerp(this.bodyMesh.rotation.x, 0, rotDamp);
      this.bodyMesh.rotation.y = THREE.MathUtils.lerp(this.bodyMesh.rotation.y, 0, rotDamp);
      this.bodyMesh.rotation.z += dt * (0.45 + this.phase * 0.28);
    }
    this.delugeReaction.update(dt, this.delugePressure / DELUGE_PRESSURE.staggerThreshold);
    if (this.delugeSigilCut > 0) {
      this.delugeSigilCut = Math.max(0, this.delugeSigilCut - dt);
      this.syncCombatSigil();
    }
    this.settleEnkiduSeal(dt);
    this.syncCombatSigilWindow();
    this.bodyMat.emissive.setHex(
      this.speechBinding?.command === 'crush' ? 0x55195b : this.speechBinding?.command === 'launch' ? 0x5a3515 :
        this.speechBinding?.command === 'come_here' ? 0x163c55 : this.speechBinding ? (this.isSleeping ? 0x172344 : 0x492473) :
        this.hurtFlash > 0 ? 0xffbb77 : this.eaPinned ? 0x90152d : this.starPinTimer > 0 ? 0x2e7bff : this.enkiduBound ? 0x665025 : this.isSilenced ? 0x153d35 :
        this.isWeakened ? 0x2d4a1e : this.phase === 3 ? 0x5c1808 : this.phase === 2 ? 0x421d09 : 0x2a1408
    );

    // Stage 9 (B1): Animate Phase II & III Monolith Visual Evolution!
    if (this.phase2Halo.visible) {
      this.phase2Halo.rotation.z -= dt * (this.phase === 3 ? 2.4 : 1.35);
      this.phase2Halo.rotation.y += dt * 0.7;
      const pulse = 1 + Math.sin(this.elapsedTime * 6.5) * 0.04;
      this.phase2Halo.scale.setScalar(pulse);
    }
    if (this.phase3Halo.visible) {
      this.phase3Halo.rotation.z += dt * 2.1;
      this.phase3Halo.rotation.x = -Math.PI * 0.28 + Math.sin(this.elapsedTime * 2.4) * 0.22;
      const pulse3 = 1 + Math.sin(this.elapsedTime * 9.0) * 0.06;
      this.phase3Halo.scale.setScalar(pulse3);
    }
    if (this.phase3Wings.visible) {
      const wingBreath = 1 + Math.sin(this.elapsedTime * 7.5) * 0.09;
      this.phase3Wings.scale.set(wingBreath, 1 + Math.cos(this.elapsedTime * 5.2) * 0.06, 1);
      this.phase3Wings.rotation.z = Math.sin(this.elapsedTime * 3.1) * 0.14;
    }

    const toPlayerDir = this.tmpSigilDir.subVectors(lookTarget, this.pos).normalize();
    this.mainSigil.update(dt);
    this.mainSigil.mesh.position.copy(this.pos).addScaledVector(toPlayerDir, 3.3);
    this.mainSigil.mesh.lookAt(lookTarget);

    this.outerSigil.update(dt);
    this.outerSigil.mesh.position.copy(this.pos).addScaledVector(toPlayerDir, 2.2);
    this.outerSigil.mesh.lookAt(lookTarget);

    this.trail.addPoint(this.pos);
    this.trail.update(dt, cameraPos);
  }

  private syncPhase(showIntro = true): void {
    const hpRatio = this.hp / this.maxHp;
    if (this.phase === 1 && hpRatio <= .65) this.enterPhase(2, showIntro);
    else if (this.phase === 2 && hpRatio <= .32) this.enterPhase(3, showIntro);
  }

  private enterPhase(next: 2 | 3, showIntro: boolean): void {
    this.phase = next;
    this.attackMode = 'idle';
    this.attackTimer = 0.75;
    this.telegraphLine.visible = false;
    this.isTelegraphingBigAttack = false;

    if (showIntro) {
      this.explosions.spawn(this.pos, next === 3 ? 11.5 : 8.0, 0.9, 'energy_clash');
      this.audio.playExplosion(1.45);
      this.hooks.onImpactFrame('halftone', 0.11, this.pos);
      this.hooks.onHitstop(0.085);
      this.hooks.onCameraShake(1.45);
      this.hooks.onFlash(0.42);
    }

    if (next === 2) {
      this.stateLabel = 'SIX-CIRCLE FUNNEL STORM';
      if (showIntro) this.hooks.onEpicNotice('PHASE II · FUNNEL STORM', 'gold');
      // Stage 9 (B1): Reveal Phase II Glowing Fracture Seams & Orbital Amber Halo!
      this.phase2CrackMesh.visible = true;
      this.phase2CrackMat.color.setHex(0xffa438);
      this.phase2Halo.visible = true;
      this.phase2HaloMat.color.setHex(0xffaa38);
      // Prioritize signature Phase 2 Orbital Cross-Laser Cage right after entering Phase 2!
      this.queuedSignatureAttack = 'cross_laser_cage';
      // Unlock all 6 orbiting Blue-Beam & Pink-Orb Magic Circles in Phase 2!
      for (let i = 0; i < this.funnels.length; i++) {
        const f = this.funnels[i];
        f.active = true;
        f.angle = (i / this.funnels.length) * Math.PI * 2;
        f.mesh.visible = true;
        f.sigil.mesh.visible = true;
        f.tether.visible = true;
      }
      this.outerSigil.setOpacity(0.58);
    } else {
      this.stateLabel = 'CATACLYSM OVERDRIVE';
      if (showIntro) this.hooks.onEpicNotice('PHASE III · CATACLYSM OVERDRIVE', 'crimson');
      // Stage 9 (B1): Full Awakened Phase III Form — Crimson-Violet Fracture Core + Dual Halos + Energy Wings!
      this.phase2CrackMesh.visible = true;
      this.phase2CrackMat.color.setHex(0xff2c68);
      this.phase2Halo.visible = true;
      this.phase2HaloMat.color.setHex(0xff5238);
      this.phase3Halo.visible = true;
      this.phase3Wings.visible = true;
      // Prioritize signature Phase 3 Skyfall Meteor Rain right after entering Phase 3!
      this.queuedSignatureAttack = 'skyfall_meteor_rain';
      this.mainSigil.setPalette('crimson');
      this.outerSigil.setOpacity(0.92);
      this.outerSigil.setCharge(0.9);
    }
  }

  /**
   * FULL UN-NERFED BOSS ARSENAL RIGHT FROM PHASE 1!
   * Cycles cleanly across ALL iconic attacks from reference.mp4 & reference2.mp4:
   * - Sweeping Curved Orange Homing Arcs (v1_f19)
   * - Orbiting Blue Magic Circle Cyan-Blue Laser Beams + Pink-Violet Orbs (v1_f88-f108)
   * - Giant Cyan-White / Solar Boss Zoltraak Laser Beams (v1_f19)
   * - Rapid Flaming Teardrop Barrages (reference2.mp4)
   * - Colossal Cataclysm Blast Orbs (reference2.mp4)
   */
  private updateAttacks(dt: number, playerPos: THREE.Vector3, playerVel: THREE.Vector3): void {
    const toPlayer = this.tmpToPlayer.subVectors(playerPos, this.pos);
    const dist = Math.max(1, toPlayer.length());

    if (this.attackMode === 'idle') {
      this.isTelegraphingBigAttack = false;
      this.telegraphLine.visible = false;
      this.mainSigil.setCharge(0.25);
      const scaleSmooth = 1 - Math.exp(-7 * dt);
      this.mainSigil.mesh.scale.lerp(this.unitScale, scaleSmooth);

      this.attackTimer -= dt;
      if (this.attackTimer <= 0) {
        let pick: BossAttackMode;
        if (this.queuedSignatureAttack) {
          pick = this.queuedSignatureAttack;
          this.queuedSignatureAttack = null;
        } else {
          const choices: BossAttackMode[] = [
            'barrage',
            'curved_homing_volley',
            'funnel_beam_salvo',
            'beam_charge',
            'heavy_orb_charge',
          ];
          if (this.phase >= 2) {
            choices.push('cross_laser_cage', 'cross_laser_cage'); // Prominent signature in Phase 2/3!
          }
          if (this.phase === 3) {
            choices.push('skyfall_meteor_rain', 'skyfall_meteor_rain'); // Iconic Phase 3 Ultimate!
          }
          // Avoid repeating the same attack twice in a row for rich variety!
          const pool = choices.filter((m) => m !== this.lastAttack);
          pick = pool[Math.floor(Math.random() * pool.length)];
        }
        this.lastAttack = pick;

        if (pick === 'barrage') {
          this.startBarrage(this.phase === 1 ? 14 : this.phase === 2 ? 18 : 22);
        } else if (pick === 'curved_homing_volley') {
          this.startCurvedHomingVolley(this.phase === 1 ? 8 : this.phase === 2 ? 11 : 14);
        } else if (pick === 'funnel_beam_salvo') {
          this.startFunnelBeamSalvo(this.phase === 1 ? 4 : this.phase === 2 ? 6 : 8);
        } else if (pick === 'beam_charge') {
          this.startBeamCharge(this.phase === 3);
        } else if (pick === 'cross_laser_cage') {
          this.startCrossLaserCage(playerPos);
        } else if (pick === 'skyfall_meteor_rain') {
          this.startSkyfallMeteorRain(playerPos);
        } else {
          this.startHeavyOrbCharge();
        }
      }
      return;
    }

    // 3A: PHASE 2+ SIGNATURE — ORBITAL PILLAR CAGE / CROSS-LASER GRID!
    if (this.attackMode === 'cross_laser_cage') {
      this.isTelegraphingBigAttack = true;
      this.mainSigil.setCharge(0.88);
      this.cageTimer -= dt;
      const t = THREE.MathUtils.clamp(1 - this.cageTimer / this.cageTelegraphDur, 0, 1);

      // Gently track player only during the first 28% of telegraph so a quick Dash/Perfect Dodge cleanly escapes!
      if (t < 0.28) {
        this.cageCenter.lerp(playerPos, 1 - Math.exp(-5.0 * dt));
      }

      const blink = Math.sin(this.elapsedTime * (t > 0.68 ? 55 : 24)) > -0.35;
      for (let i = 0; i < this.cageNodes.length; i++) {
        const node = this.cageNodes[i];
        const ang = this.cageBaseAngle + (i / 6) * Math.PI * 2;
        const elev = i % 2 === 0 ? 5.6 : -3.4;
        const cageRadius = 22.5;
        node.origin.set(
          this.cageCenter.x + Math.cos(ang) * cageRadius,
          Math.max(4.5, this.cageCenter.y + elev),
          this.cageCenter.z + Math.sin(ang) * cageRadius
        );

        // Crisscrossing aim through player's space (slight alternating chord offset forms a lethal 3D cross-grid!)
        const crossAngle = ang + (i % 2 === 0 ? 0.14 : -0.14);
        const crossOffset = new THREE.Vector3(
          -Math.sin(crossAngle) * 2.2,
          i % 2 === 0 ? -0.9 : 1.1,
          Math.cos(crossAngle) * 2.2
        );
        const aimPt = this.cageCenter.clone().add(crossOffset);
        node.dir.copy(aimPt).sub(node.origin).normalize();

        node.sigil.mesh.visible = true;
        node.sigil.mesh.position.copy(node.origin);
        node.sigil.mesh.lookAt(aimPt);
        const scaleIn = 0.42 + THREE.MathUtils.clamp(t * 2.4, 0, 0.58) + t * 0.28;
        node.sigil.mesh.scale.setScalar(scaleIn);
        node.sigil.setOpacity(Math.min(1, t * 3.0) * 0.96);
        node.sigil.setCharge(0.35 + t * 0.65);
        node.sigil.update(dt);

        // Thin warning laser line across the cage!
        node.line.visible = blink;
        const farEnd = node.origin.clone().addScaledVector(node.dir, 66);
        const posAttr = node.line.geometry.attributes.position as THREE.BufferAttribute;
        posAttr.setXYZ(0, node.origin.x, node.origin.y, node.origin.z);
        posAttr.setXYZ(1, farEnd.x, farEnd.y, farEnd.z);
        posAttr.needsUpdate = true;
        node.lineMat.color.setHex(t > 0.68 ? 0xff2214 : 0xffaa33);
        node.lineMat.opacity = 0.45 + t * 0.55;
      }

      if (this.cageTimer <= 0) {
        // FIRE ALL 6 CRISSCROSSING BEAMS SIMULTANEOUSLY!
        for (const node of this.cageNodes) {
          node.line.visible = false;
          this.spawnBossBeam({
            team: 'boss',
            origin: node.origin.clone(),
            direction: node.dir.clone(),
            maxLength: 220,
            radius: 1.55,
            duration: 0.62,
            damagePerSecond: 44,
            knockbackForce: 155,
            massive: false,
            colorCore: 0xffffff,
            colorOuter: 0xff3624,
          });
        }
        this.hooks.onCameraShake(1.35);
        this.hooks.onFlash(0.24);
        this.cagePhase = 'fade';
        this.cageTimer = this.cageFadeDur;
        this.isTelegraphingBigAttack = false;
        this.attackMode = 'idle';
        this.attackTimer = this.phase === 3 ? 1.05 : 1.35;
      }
      return;
    }

    // 3B: PHASE 3 ULTIMATE — SKYFALL METEOR RAIN!
    if (this.attackMode === 'skyfall_meteor_rain') {
      this.isTelegraphingBigAttack = true;
      this.mainSigil.setCharge(0.95);

      // CRITICAL FIX: ALWAYS position the 3-layer colossal sky sigil HIGH ABOVE player's live altitude
      // (even when the player flies up to y=120..165, the circle NEVER spawns below them!)
      const desiredSkyX = THREE.MathUtils.clamp(playerPos.x, -380, 380);
      const desiredSkyZ = THREE.MathUtils.clamp(playerPos.z, -380, 380);
      const desiredSkyY = Math.max(76, playerPos.y + 46);
      const followXZ = 1 - Math.exp(-(this.skyPhase === 'ascend' ? 5.2 : 3.6) * dt);
      const followY = 1 - Math.exp(-7.5 * dt);
      this.skySigilCenter.x = THREE.MathUtils.lerp(this.skySigilCenter.x, desiredSkyX, followXZ);
      this.skySigilCenter.z = THREE.MathUtils.lerp(this.skySigilCenter.z, desiredSkyZ, followXZ);
      this.skySigilCenter.y = Math.max(
        playerPos.y + 36,
        THREE.MathUtils.lerp(this.skySigilCenter.y, desiredSkyY, followY)
      );

      // Keep Boss dramatically elevated right alongside the sky sigil across the expanded Titanic arena
      this.targetPos.set(
        THREE.MathUtils.clamp(this.skySigilCenter.x - this.skySlantDir.x * 26, -380, 380),
        Math.min(265, Math.max(66, playerPos.y + 28)),
        THREE.MathUtils.clamp(this.skySigilCenter.z - this.skySlantDir.y * 26, -380, 380)
      );

      if (this.skyPhase === 'ascend') {
        this.skyTimer -= dt;
        const t = THREE.MathUtils.clamp(1 - this.skyTimer / this.skyAscendDur, 0, 1);
        const openScale = 0.14 + Math.pow(t, 0.7) * 0.86;
        const op = Math.min(1, t * 1.9);

        this.syncSkySigilTransforms(openScale, op, 0.45 + t * 0.55, dt * 1.5);

        if (this.skyTimer <= 0) {
          this.skyPhase = 'rain';
          this.skyDropTimer = 0.04;
        }
      } else if (this.skyPhase === 'rain') {
        const pulse = 1.0 + Math.sin(this.elapsedTime * 11) * 0.03;
        this.syncSkySigilTransforms(pulse, 1.0, 1.0, dt * 2.1);

        this.skyDropTimer -= dt;
        if (this.skyDropTimer <= 0 && this.skyDropsRemaining > 0) {
          const isGrand = this.skyDropsRemaining === 1;
          const isDirectAim = isGrand || this.skyDropsRemaining === 7 || this.skyDropsRemaining === 4;
          this.scheduleSkyfallMeteor(playerPos, playerVel, isDirectAim, isGrand);

          this.skyDropsRemaining--;
          this.skyDropTimer = this.skyDropsRemaining === 1 ? 0.52 : 0.34;
        }

        if (this.skyDropsRemaining <= 0) {
          this.skyPhase = 'fade';
          this.skyTimer = this.skyFadeDur;
          this.isTelegraphingBigAttack = false;
          this.attackMode = 'idle';
          this.attackTimer = 1.35;
        }
      }
      return;
    }

    if (this.attackMode === 'barrage') {
      this.subTimer -= dt;
      this.mainSigil.setCharge(0.58);
      if (this.subTimer <= 0 && this.shotsRemaining > 0) {
        const leadTime = Math.min(0.55, dist / 100);
        const predicted = playerPos.clone().addScaledVector(playerVel, leadTime * 0.42);
        const spawnOff = new THREE.Vector3(
          (Math.random() - 0.5) * 8.5,
          (Math.random() - 0.5) * 6.5,
          (Math.random() - 0.5) * 3.0
        );
        const origin = this.pos.clone().add(spawnOff);
        const wideMiss = Math.random() < 0.25;
        const spreadXZ = wideMiss ? 24.0 : 12.0;
        const spreadY = wideMiss ? 16.0 : 8.8;
        const aimOffset = new THREE.Vector3(
          (Math.random() - 0.5) * spreadXZ,
          (Math.random() - 0.5) * spreadY,
          (Math.random() - 0.5) * 4.0
        );
        const dir = predicted.add(aimOffset).sub(origin).normalize();

        this.spawnBossBolt({
          team: 'boss',
          style: 'fireball',
          origin,
          direction: dir,
          speed: this.phase === 3 ? 132 : 114,
          damage: 9,
          knockbackForce: 118,
          radius: 0.85,
          homingStrength: 0.38,
          explosiveScale: 1.9,
          withTrail: true,
        });
        this.audio.playMagicBolt(true);
        this.shotsRemaining--;
        this.subTimer = this.phase === 3 ? 0.08 : 0.11;
      }

      if (this.shotsRemaining <= 0) {
        this.attackMode = 'idle';
        this.attackTimer = this.phase === 3 ? 0.85 : 1.15;
      }
      return;
    }

    // Sweeping Curved Bright Orange Ribbon Homing Arcs (matches reference.mp4 f19!)
    if (this.attackMode === 'curved_homing_volley') {
      this.subTimer -= dt;
      this.mainSigil.setCharge(0.75);
      if (this.subTimer <= 0 && this.shotsRemaining > 0) {
        const ang = (this.shotsRemaining / 8) * Math.PI * 2 + this.elapsedTime;
        const forward = toPlayer.clone().normalize();
        const upRef = Math.abs(forward.y) > 0.9 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0);
        const right = new THREE.Vector3().crossVectors(forward, upRef).normalize();
        const up = new THREE.Vector3().crossVectors(right, forward).normalize();

        const sideVec = right
          .clone()
          .multiplyScalar(Math.cos(ang))
          .addScaledVector(up, Math.sin(ang) * 0.85 + 0.25)
          .normalize();
        const launchDir = forward.clone().multiplyScalar(0.42).addScaledVector(sideVec, 0.9).normalize();
        const origin = this.pos.clone().addScaledVector(sideVec, 4.8);

        this.spawnBossBolt({
          team: 'boss',
          style: 'curved_arc',
          origin,
          direction: launchDir,
          speed: this.phase === 3 ? 102 : 88,
          damage: 11,
          knockbackForce: 92,
          radius: 0.88,
          homingStrength: 3.4,
          curveAxis: sideVec,
          curveStrength: 24,
          explosiveScale: 2.2,
          withTrail: true,
          colorCore: 0xfff8dc,
          colorGlow: 0xff8e24,
        });
        this.audio.playMagicBolt(true);
        this.shotsRemaining--;
        this.subTimer = this.phase === 3 ? 0.095 : 0.13;
      }
      if (this.shotsRemaining <= 0) {
        this.attackMode = 'idle';
        this.attackTimer = this.phase === 3 ? 0.9 : 1.2;
      }
      return;
    }

    // Coordinated Orbiting Blue-Beam Magic Circles + Sparkling Pink-Violet Orbs (reference.mp4 f88-f108!)
    if (this.attackMode === 'funnel_beam_salvo') {
      this.subTimer -= dt;
      this.mainSigil.setCharge(0.72);
      if (this.subTimer <= 0 && this.shotsRemaining > 0) {
        const activeFunnels = this.funnels.filter((f) => f.active);
        const f = activeFunnels[this.shotsRemaining % activeFunnels.length];
        if (f) {
          const lead = playerPos.clone().addScaledVector(playerVel, 0.24);
          const aimJitter = new THREE.Vector3(
            (Math.random() - 0.5) * 7.0,
            (Math.random() - 0.5) * 4.5,
            (Math.random() - 0.5) * 4.0
          );
          const dir = lead.add(aimJitter).sub(f.mesh.position).normalize();

          if (f.kind === 'blue_beam') {
            // Iconic Blazing White-Core Electric Cyan-Blue Beam from orbiting Blue Magic Circle!
            this.spawnBossBeam({
              team: 'boss',
              origin: f.mesh.position.clone(),
              direction: dir,
              maxLength: 320,
              radius: 1.45,
              duration: 0.44,
              damagePerSecond: 32,
              knockbackForce: 135,
              massive: false,
              colorCore: 0xffffff,
              colorOuter: 0x1ca8ff,
            });
          } else {
            // Sparkling Double-Ringed Pink-Violet Energy Orb!
            this.spawnBossBolt({
              team: 'boss',
              style: 'pink_orb',
              origin: f.mesh.position.clone(),
              direction: dir,
              speed: 96,
              damage: 10,
              knockbackForce: 85,
              radius: 0.92,
              homingStrength: 1.5,
              explosiveScale: 2.0,
              withTrail: true,
              colorCore: 0xfff0ff,
              colorGlow: 0xff46c8,
            });
            this.audio.playMagicBolt(true);
          }
        }
        this.shotsRemaining--;
        this.subTimer = this.phase === 3 ? 0.16 : 0.22;
      }
      if (this.shotsRemaining <= 0) {
        this.attackMode = 'idle';
        this.attackTimer = this.phase === 3 ? 0.9 : 1.2;
      }
      return;
    }

    if (this.attackMode === 'heavy_orb_charge' || this.attackMode === 'beam_charge') {
      const isOrb = this.attackMode === 'heavy_orb_charge';
      const massive = this.phase === 3 || isOrb;
      const totalDur = isOrb ? 1.15 : massive ? 1.25 : 0.98;
      this.attackTimer -= dt;
      const charge = THREE.MathUtils.clamp(1 - this.attackTimer / totalDur, 0, 1);

      this.isTelegraphingBigAttack = true;
      this.mainSigil.setCharge(charge);
      this.mainSigil.mesh.scale.setScalar(1.0 + charge * (isOrb ? 1.25 : 1.45));

      if (charge < 0.76) {
        this.beamAimPoint.lerp(playerPos, 1 - Math.exp(-9.0 * dt));
      }

      const sigilCenter = this.pos.clone().addScaledVector(this.beamAimPoint.clone().sub(this.pos).normalize(), 3.6);
      this.telegraphLine.visible = true;
      const posAttr = this.telegraphLine.geometry.attributes.position as THREE.BufferAttribute;
      posAttr.setXYZ(0, sigilCenter.x, sigilCenter.y, sigilCenter.z);
      const farPt = sigilCenter.clone().addScaledVector(this.beamAimPoint.clone().sub(sigilCenter).normalize(), 180);
      posAttr.setXYZ(1, farPt.x, farPt.y, farPt.z);
      posAttr.needsUpdate = true;
      this.telegraphMat.color.setHex(
        this.beamIsCyan && !isOrb
          ? charge > 0.75
            ? 0x62e8ff
            : 0x269eff
          : charge > 0.75
          ? 0xff2a14
          : 0xffbe3b
      );

      if (this.attackTimer <= 0) {
        const dir = this.beamAimPoint.clone().sub(sigilCenter).normalize();
        if (isOrb) {
          this.spawnBossBolt({
            team: 'boss',
            style: 'cataclysm_orb',
            origin: sigilCenter,
            direction: dir,
            speed: 172,
            damage: 24,
            knockbackForce: 195,
            radius: 3.4,
            heavyOrb: true,
            piercesDefense: true,
            explosiveScale: 13.0,
            withTrail: true,
          });
          this.audio.playBeamFire(true);
        } else {
          this.spawnBossBeam({
            team: 'boss',
            origin: sigilCenter,
            direction: dir,
            maxLength: 520,
            radius: massive ? 3.5 : 2.35,
            duration: massive ? 0.95 : 0.68,
            damagePerSecond: massive ? 58 : 38,
            knockbackForce: massive ? 205 : 160,
            massive,
            colorCore: 0xffffff,
            colorOuter: this.beamIsCyan ? 0x1eaaff : massive ? 0xff3b14 : 0xff7b1a,
          });
        }
        this.hooks.onCameraShake(massive ? 1.25 : 0.8);
        this.telegraphLine.visible = false;
        this.isTelegraphingBigAttack = false;
        this.attackMode = 'idle';
        this.attackTimer = this.phase === 3 ? 1.0 : 1.3;
      }
    }
  }

  private startBarrage(count: number): void {
    this.attackMode = 'barrage';
    this.shotsRemaining = count;
    this.subTimer = 0.05;
    this.stateLabel = 'ZOLTRAAK BARRAGE';
  }

  private startCurvedHomingVolley(count: number): void {
    this.attackMode = 'curved_homing_volley';
    this.shotsRemaining = count;
    this.subTimer = 0.06;
    this.stateLabel = 'CURVED SOLAR ARCS';
  }

  private startFunnelBeamSalvo(count: number): void {
    this.attackMode = 'funnel_beam_salvo';
    this.shotsRemaining = count;
    this.subTimer = 0.08;
    this.stateLabel = 'BLUE & PINK FUNNEL BARRAGE';
  }

  private startHeavyOrbCharge(): void {
    this.attackMode = 'heavy_orb_charge';
    this.attackTimer = 1.15;
    this.beamAimPoint.copy(this.pos).add(new THREE.Vector3(0, -8, 40));
    this.audio.playBeamCharge();
    this.stateLabel = 'CATACLYSM BLAST!';
  }

  private startBeamCharge(massive: boolean): void {
    this.attackMode = 'beam_charge';
    this.beamIsCyan = !massive && Math.random() < 0.65;
    this.attackTimer = massive ? 1.25 : 0.98;
    this.beamAimPoint.copy(this.pos).add(new THREE.Vector3(0, -8, 40));
    this.audio.playBeamCharge();
    this.stateLabel = massive
      ? 'CATACLYSM SOLAR BEAM!'
      : this.beamIsCyan
      ? 'AZURE ZOLTRAAK BEAM!'
      : 'SOLAR ZOLTRAAK BEAM!';
  }

  private startCrossLaserCage(playerPos: THREE.Vector3): void {
    this.attackMode = 'cross_laser_cage';
    this.cagePhase = 'telegraph';
    this.cageTimer = this.cageTelegraphDur;
    this.cageCenter.copy(playerPos);
    this.cageBaseAngle = Math.random() * Math.PI * 2;
    this.audio.playCageLock();
    this.stateLabel = 'ORBITAL CROSS-LASER CAGE!';
  }

  private startSkyfallMeteorRain(playerPos: THREE.Vector3): void {
    this.attackMode = 'skyfall_meteor_rain';
    this.skyPhase = 'ascend';
    this.skyTimer = this.skyAscendDur;
    this.skyDropsRemaining = 7; // 6 rapid magma meteors + 1 Grand Cataclysm Meteor finale!
    this.skyDropTimer = 0.08;

    // Pick one consistent cosmic shower slant direction so ALL meteors rain down in dramatic parallel arcs!
    const slantAng = Math.random() * Math.PI * 2;
    this.skySlantDir.set(Math.cos(slantAng), Math.sin(slantAng));

    // Spawn the colossal sky sigil IMMEDIATELY directly ABOVE player's current altitude across the expanded map!
    this.skySigilCenter.set(
      THREE.MathUtils.clamp(playerPos.x, -380, 380),
      Math.max(76, playerPos.y + 46),
      THREE.MathUtils.clamp(playerPos.z, -380, 380)
    );
    // Boss ascends dramatically alongside the overhead sky sigil!
    this.targetPos.set(
      THREE.MathUtils.clamp(this.skySigilCenter.x - this.skySlantDir.x * 26, -380, 380),
      Math.min(265, Math.max(66, playerPos.y + 28)),
      THREE.MathUtils.clamp(this.skySigilCenter.z - this.skySlantDir.y * 26, -380, 380)
    );
    this.audio.playSkyfallSummon();
    this.hooks.onCameraShake(0.65);
    this.stateLabel = 'SKYFALL METEOR RAIN!';
  }

  private syncSkySigilTransforms(scale: number, opacity: number, charge: number, dt: number): void {
    this.skySigilMain.mesh.visible = opacity > 0.01;
    this.skySigilMain.mesh.position.copy(this.skySigilCenter);
    this.skySigilMain.mesh.scale.setScalar(scale);
    this.skySigilMain.setOpacity(opacity * 0.94);
    this.skySigilMain.setCharge(charge);
    this.skySigilMain.update(dt);

    this.skySigilInner.mesh.visible = opacity > 0.01;
    this.skySigilInner.mesh.position.set(
      this.skySigilCenter.x,
      this.skySigilCenter.y - 3.6,
      this.skySigilCenter.z
    );
    this.skySigilInner.mesh.scale.setScalar(scale * 1.04);
    this.skySigilInner.setOpacity(opacity * 0.85);
    this.skySigilInner.setCharge(charge);
    this.skySigilInner.update(-dt * 1.25);

    this.skySigilCore.mesh.visible = opacity > 0.01;
    this.skySigilCore.mesh.position.set(
      this.skySigilCenter.x,
      this.skySigilCenter.y - 6.8,
      this.skySigilCenter.z
    );
    this.skySigilCore.mesh.scale.setScalar(scale * 0.98);
    this.skySigilCore.setOpacity(opacity * 0.92);
    this.skySigilCore.setCharge(Math.min(1, charge + 0.15));
    this.skySigilCore.update(dt * 1.8);
  }

  /**
   * 3B: Schedules a telegraphed Obsidian-Magma Meteor directly from the overhead sky sigil
   * straight through the player's actual 3D flight altitude (interceptPt) down to the ground/monolith impactPt!
   */
  private scheduleSkyfallMeteor(
    playerPos: THREE.Vector3,
    playerVel: THREE.Vector3,
    isDirectAim: boolean,
    isGrand: boolean
  ): void {
    const slot = this.skySlots.find((s) => !s.active) ?? this.skySlots[0];

    const telegraphDur = isGrand ? 0.48 : 0.34;
    const meteorSpeed = isGrand ? 136 : 154;
    const dropHeight = Math.max(36, this.skySigilCenter.y - 2.0 - playerPos.y);
    const flightTimeToPlayer = dropHeight / meteorSpeed;
    // Lead player smoothly along their true 3D flight path (capped so sudden reverses dodge cleanly!)
    const leadT = Math.min(0.45, (telegraphDur + flightTimeToPlayer) * 0.55);

    const spreadR = isGrand ? 1.5 : isDirectAim ? 3.0 : 8.5 + Math.random() * 8.5;
    const ang = Math.random() * Math.PI * 2;
    const interceptX = THREE.MathUtils.clamp(
      playerPos.x + playerVel.x * leadT + Math.cos(ang) * spreadR,
      -122,
      122
    );
    const interceptZ = THREE.MathUtils.clamp(
      playerPos.z + playerVel.z * leadT + Math.sin(ang) * spreadR,
      -122,
      122
    );
    const interceptY = Math.max(
      1.8,
      Math.min(this.skySigilCenter.y - 30, playerPos.y + playerVel.y * leadT * 0.35)
    );
    slot.interceptPt.set(interceptX, interceptY, interceptZ);

    // Spawn inside the overhead sky sigil directly ABOVE interceptPt with a cohesive anime meteor-shower slant!
    const slantDist = isGrand ? 5.5 : 9.0 + Math.random() * 4.5;
    let offX = slot.interceptPt.x + this.skySlantDir.x * slantDist - this.skySigilCenter.x;
    let offZ = slot.interceptPt.z + this.skySlantDir.y * slantDist - this.skySigilCenter.z;
    const maxSigilRad = isGrand ? 10.0 : 25.0;
    const horizLen = Math.hypot(offX, offZ);
    if (horizLen > maxSigilRad) {
      offX = (offX / horizLen) * maxSigilRad;
      offZ = (offZ / horizLen) * maxSigilRad;
    }
    slot.spawnPos.set(
      this.skySigilCenter.x + offX,
      Math.max(slot.interceptPt.y + 34, this.skySigilCenter.y - 2.2),
      this.skySigilCenter.z + offZ
    );

    // Exact 3D direction straight from overhead portal -> through player's altitude -> down to arena surface!
    slot.dir.copy(slot.interceptPt).sub(slot.spawnPos).normalize();
    const envHit = this.world.raycast(slot.spawnPos, slot.dir, 360);
    if (envHit) {
      slot.impactPt.copy(envHit.point);
    } else {
      const tGround = slot.dir.y < -0.05 ? -slot.spawnPos.y / slot.dir.y : 220;
      slot.impactPt.copy(slot.spawnPos).addScaledVector(slot.dir, Math.min(320, Math.max(40, tGround)));
      slot.impactPt.y = Math.max(0, slot.impactPt.y);
    }

    slot.active = true;
    slot.fired = false;
    slot.isGrand = isGrand;
    slot.age = 0;
    slot.telegraphDur = telegraphDur;
    slot.totalDur = telegraphDur + 0.72;

    // 1. Mini golden summon portal inside the colossal sky sigil, aimed down along meteorDir!
    slot.portalSigil.mesh.visible = true;
    slot.portalSigil.mesh.position.copy(slot.spawnPos);
    slot.portalSigil.mesh.lookAt(slot.interceptPt);
    slot.portalSigil.mesh.scale.setScalar(isGrand ? 1.55 : 0.95);
    slot.portalSigil.setOpacity(0.95);
    slot.portalSigil.setCharge(0.5);

    // 2. 3D Air Intercept Lock-On Ring right at player's flying height (so airborne players see exact path!)
    slot.airRing.visible = slot.interceptPt.y > slot.impactPt.y + 4.5;
    slot.airRing.position.copy(slot.interceptPt);
    slot.airRing.lookAt(slot.spawnPos);
    slot.airRing.scale.setScalar(isGrand ? 2.4 : 1.65);
    slot.airRingMat.color.setHex(isGrand ? 0xff4822 : 0xffcc48);
    slot.airRingMat.opacity = 0.88;

    // 3. Ground / Rooftop Impact Ring directly on the exact raycast landing point!
    slot.groundRing.visible = true;
    slot.groundRing.position.set(slot.impactPt.x, slot.impactPt.y + 0.24, slot.impactPt.z);
    slot.groundRing.scale.setScalar(isGrand ? 2.6 : 1.85);
    slot.groundRingMat.color.setHex(isGrand ? 0xff2214 : 0xff5a22);
    slot.groundRingMat.opacity = 0.94;

    // 4. Crisp trajectory guide laser straight from overhead portal -> through interceptPt -> to impactPt!
    slot.beam.visible = true;
    const posAttr = slot.beam.geometry.attributes.position as THREE.BufferAttribute;
    posAttr.setXYZ(0, slot.spawnPos.x, slot.spawnPos.y, slot.spawnPos.z);
    posAttr.setXYZ(1, slot.impactPt.x, slot.impactPt.y + 0.2, slot.impactPt.z);
    posAttr.needsUpdate = true;
    slot.beamMat.color.setHex(isGrand ? 0xff3b18 : 0xffaa38);
    slot.beamMat.opacity = 0.78;
  }

  private updateSpecialVfx(dt: number): void {
    // Fade 3A Cross-Laser Cage sigils after firing
    if (this.cagePhase === 'fade') {
      this.cageTimer -= dt;
      const alpha = THREE.MathUtils.clamp(this.cageTimer / this.cageFadeDur, 0, 1);
      for (const node of this.cageNodes) {
        node.line.visible = false;
        node.sigil.setOpacity(alpha * 0.9);
        node.sigil.mesh.scale.setScalar(1.0 + (1 - alpha) * 0.35);
        node.sigil.update(dt);
        if (alpha <= 0.01) node.sigil.mesh.visible = false;
      }
      if (this.cageTimer <= 0) {
        this.cagePhase = 'inactive';
      }
    }

    // Fade 3B Overhead Skyfall 3-Layer Sigils after meteor rain completes
    if (this.skyPhase === 'fade') {
      this.skyTimer -= dt;
      const alpha = THREE.MathUtils.clamp(this.skyTimer / this.skyFadeDur, 0, 1);
      this.syncSkySigilTransforms(1.0 + (1 - alpha) * 0.14, alpha, alpha * 0.85, dt);
      if (this.skyTimer <= 0) {
        this.skySigilMain.mesh.visible = false;
        this.skySigilInner.mesh.visible = false;
        this.skySigilCore.mesh.visible = false;
        this.skyPhase = 'inactive';
      }
    }

    // Animate 3B Telegraphed Skyfall Meteor Slots & Fire Exact-Trajectory Obsidian-Magma Meteors!
    for (const s of this.skySlots) {
      if (!s.active) continue;
      if (!s.fired && this.isSilenced) { this.hideSkyfallSlot(s); continue; }
      s.age += dt;

      if (!s.fired) {
        const preT = Math.min(1, s.age / s.telegraphDur);
        const portalScale = (s.isGrand ? 1.55 : 0.95) * (0.45 + preT * 0.72);
        s.portalSigil.mesh.scale.setScalar(portalScale);
        s.portalSigil.setCharge(0.4 + preT * 0.6);
        s.portalSigil.setOpacity(0.96);
        s.portalSigil.update(dt * 2.4);

        // Contracting glowing target rings & intensifying guide ray before release
        const ringShrink = THREE.MathUtils.lerp(s.isGrand ? 2.6 : 1.9, s.isGrand ? 1.15 : 0.85, preT);
        s.groundRing.scale.setScalar(ringShrink);
        s.groundRing.rotation.y += dt * 5.2;
        s.groundRingMat.opacity = 0.65 + preT * 0.35;

        if (s.airRing.visible) {
          s.airRing.scale.setScalar(THREE.MathUtils.lerp(s.isGrand ? 2.4 : 1.7, s.isGrand ? 1.05 : 0.75, preT));
          s.airRing.rotation.z += dt * 6.0;
          s.airRingMat.opacity = 0.55 + preT * 0.42;
        }

        const flicker = 0.55 + 0.45 * Math.sin(this.elapsedTime * 52);
        s.beamMat.opacity = (0.42 + preT * 0.56) * flicker;
        if (preT > 0.72) {
          s.beamMat.color.setHex(0xff2a14);
        }

        if (s.age >= s.telegraphDur) {
          s.fired = true;
          // Burst flare right at the overhead portal mouth + launch blazing obsidian-magma sky_meteor!
          this.explosions.spawn(s.spawnPos, s.isGrand ? 7.8 : 4.6, 0.36, 'energy_clash');
          this.spawnBossBolt({
            team: 'boss',
            style: 'sky_meteor',
            origin: s.spawnPos.clone(),
            direction: s.dir.clone(),
            speed: s.isGrand ? 136 : 154,
            damage: s.isGrand ? 26 : 18,
            knockbackForce: s.isGrand ? 210 : 172,
            radius: s.isGrand ? 3.35 : 2.25,
            heavyOrb: true,
            piercesDefense: true,
            explosiveScale: s.isGrand ? 15.0 : 10.8,
            withTrail: true,
          });
          this.audio.playBeamFire(s.isGrand);
          this.hooks.onCameraShake(s.isGrand ? 0.95 : 0.48);
          if (s.isGrand) {
            this.hooks.onFlash(0.24);
          }
        }
      } else {
        // Post-fire smooth fadeout of portal & impact rings while the meteor streaks straight along the path!
        const postT = Math.min(1, (s.age - s.telegraphDur) / Math.max(0.01, s.totalDur - s.telegraphDur));
        const fade = 1 - postT;
        s.portalSigil.setOpacity(fade * 0.9);
        s.portalSigil.mesh.scale.setScalar((s.isGrand ? 1.85 : 1.15) * (1 + postT * 0.35));
        s.portalSigil.update(dt * 1.4);

        s.groundRing.scale.setScalar((s.isGrand ? 1.15 : 0.85) * (1 - postT * 0.45));
        s.groundRing.rotation.y += dt * 7.0;
        s.groundRingMat.opacity = fade * 0.9;

        if (s.airRing.visible) {
          s.airRing.scale.setScalar((s.isGrand ? 1.05 : 0.75) * (1 + postT * 0.4));
          s.airRingMat.opacity = Math.max(0, (1 - postT * 1.8) * 0.85);
        }

        s.beamMat.opacity = Math.max(0, (1 - postT * 2.2) * 0.8);

        if (postT >= 1) this.hideSkyfallSlot(s);
      }
    }
  }

  private clearSpecialVfx(): void {
    this.cagePhase = 'inactive';
    this.cageTimer = 0;
    for (const node of this.cageNodes) {
      node.sigil.setOpacity(0);
      node.sigil.mesh.visible = false;
      node.line.visible = false;
    }

    this.skyPhase = 'inactive';
    this.skyTimer = 0;
    this.skyDropsRemaining = 0;
    this.skySigilMain.setOpacity(0);
    this.skySigilMain.mesh.visible = false;
    this.skySigilInner.setOpacity(0);
    this.skySigilInner.mesh.visible = false;
    this.skySigilCore.setOpacity(0);
    this.skySigilCore.mesh.visible = false;
    for (const s of this.skySlots) {
      s.fired = false;
      this.hideSkyfallSlot(s);
    }
  }

  private hideSkyfallSlot(s: SkyfallSlot): void {
    s.active = false;
    s.portalSigil.setOpacity(0);
    s.airRing.visible = false;
    s.groundRing.visible = false;
    s.beam.visible = false;
  }

  private updateFunnelTether(funnel: FunnelOrb): void {
    const positions = funnel.tether.geometry.attributes.position as THREE.BufferAttribute;
    const orb = funnel.mesh.position;
    positions.setXYZ(0, this.pos.x, this.pos.y, this.pos.z);
    positions.setXYZ(1, orb.x, orb.y, orb.z);
    positions.needsUpdate = true;
  }

  private updateFunnels(dt: number, playerPos: THREE.Vector3, playerVel: THREE.Vector3): void {
    const smoothPos = 1 - Math.exp(-7.5 * dt);
    for (let i = 0; i < this.funnels.length; i++) {
      const f = this.funnels[i];
      if (!f.active) continue;

      const previousPos = f.mesh.position.clone();
      f.angle += dt * (1.28 + (this.phase - 1) * 0.25);
      if ((f.boogieDetachedTimer ?? 0) > 0) {
        f.boogieDetachedTimer = Math.max(0, (f.boogieDetachedTimer ?? 0) - dt);
      } else {
        const desired = new THREE.Vector3(
          this.pos.x + Math.cos(f.angle) * f.orbitRadius,
          this.pos.y + f.heightOffset + Math.sin(f.angle * 2) * 2.1,
          this.pos.z + Math.sin(f.angle) * f.orbitRadius
        );
        f.mesh.position.lerp(desired, smoothPos);
      }
      if (dt > 1e-5) f.vel.subVectors(f.mesh.position, previousPos).divideScalar(dt);
      else f.vel.set(0, 0, 0);
      f.mesh.rotation.y += dt * 4.0;
      f.mesh.rotation.x += dt * 2.4;

      // Floating glowing magic portal circle & glowing tether back to Boss (reference.mp4 f88-f108!)
      f.sigil.update(dt);
      f.sigil.mesh.position.copy(f.mesh.position);
      f.sigil.mesh.lookAt(playerPos);

      this.updateFunnelTether(f);

      if (this.isSilenced) continue; // passive orbit only, even on Phase III
      f.fireTimer -= dt;
      f.beamCooldown -= dt;

      if (f.kind === 'blue_beam' && f.beamCooldown <= 0 && this.attackMode !== 'funnel_beam_salvo') {
        const predicted = playerPos.clone().addScaledVector(playerVel, 0.2);
        const dir = predicted.sub(f.mesh.position).normalize();
        this.spawnBossBeam({
          team: 'boss',
          origin: f.mesh.position.clone(),
          direction: dir,
          maxLength: 310,
          radius: 1.35,
          duration: 0.42,
          damagePerSecond: 30,
          knockbackForce: 130,
          massive: false,
          colorCore: 0xffffff,
          colorOuter: 0x1ea8ff,
        });
        f.beamCooldown = this.phase === 3 ? 3.2 : 4.4 + Math.random() * 1.4;
        f.fireTimer = Math.max(f.fireTimer, 1.3);
      } else if (f.fireTimer <= 0) {
        const dir = playerPos
          .clone()
          .add(new THREE.Vector3((Math.random() - 0.5) * 6, (Math.random() - 0.5) * 4, 0))
          .sub(f.mesh.position)
          .normalize();

        this.spawnBossBolt({
          team: 'boss',
          style: f.kind === 'pink_orb' ? 'pink_orb' : 'arcane_lance',
          origin: f.mesh.position.clone(),
          direction: dir,
          speed: f.kind === 'pink_orb' ? 88 : 104,
          damage: 8,
          knockbackForce: 68,
          radius: f.kind === 'pink_orb' ? 0.88 : 0.72,
          homingStrength: f.kind === 'pink_orb' ? 1.45 : 0.55,
          explosiveScale: 1.6,
          withTrail: true,
          colorCore: f.kind === 'pink_orb' ? 0xfff0ff : 0xffffff,
          colorGlow: f.kind === 'pink_orb' ? 0xff46c8 : 0x26b4ff,
        });
        f.fireTimer = this.phase === 3 ? 1.55 : 2.25 + Math.random() * 0.75;
      }
    }
  }

  /** Called from the actual flight step, after steering and world raycast. */
  public resolvePlayerBoltSweep(
    bolt: MagicBolt,
    end: THREE.Vector3,
    wallDistance: number,
    startCenter: THREE.Vector3,
    endCenter = this.pos,
  ): BoltSweepContact | null {
    if (this.hp <= 0 || wallDistance <= 0) return null;
    if (bolt.aegisCounterShot) {
      const funnelHit = this.resolveAegisFunnelSweep(bolt, end, wallDistance);
      if (funnelHit) return funnelHit;
    }
    if (this.isSleeping && !bolt.heavyOrb && !bolt.speechReturned) return null;
    const { bodyFraction, shieldDistance } = sweptContactWindow(
      bolt.pos, end, startCenter, endCenter, playerBoltContactRadius(this.radius, bolt.radius), wallDistance
    );
    if (!bolt.piercesDefense) {
      if (!this.isSilenced && !this.isBoogieConfused && !this.restrained && !Number.isFinite(wallDistance) && this.launchTimer <= 0 && this.delugeFlinch <= 0 && this.shieldCooldown <= 0 && this.attackMode === 'idle') {
        const color = bolt.style === 'royal_weapon' ? 0xffd066 : 0x76e8ff;
        this.hexShields.planDefenseForThreat(this.pos, bolt.id, bolt.pos, bolt.vel, 'boss', color);
      }
      // No panel behind a wall or the would-be body contact can consume a hit.
      const hitKind = bolt.style === 'curved_arc' ? 'heavy' : 'bolt';
      const shield = this.hexShields.interceptBolt(bolt.pos, end, bolt.radius, 'boss', hitKind, shieldDistance, `bolt:${bolt.id}`);
      if (shield) {
        const relic = bolt.royalDeluge ? DELUGE_RELICS[delugeRelicVariant(bolt.weaponVariant)] : null;
        const guardStress = this.isWeakened ? S.weakenGuardStress : 1;
        const shattered = relic
          ? this.hexShields.stressBarrierAt(shield.barrierIndex, (relic.guard / DELUGE_PRESSURE.guardCapacity) * guardStress)
          : (this.isWeakened && this.hexShields.stressBarrierAt(shield.barrierIndex, 0.36));
        // The bolt that breaks the panel still spends itself on the panel.
        this.projectiles.absorbBoltOnShield(bolt, shield.point, shield.normal, shattered);
        if (!relic) this.audio.playHexDeflect(false);
        this.shieldCooldown = Math.max(this.shieldCooldown, shattered ? DELUGE_PRESSURE.guardBreakRecovery : .72);
        if (shattered) {
          this.hooks.onCameraShake(.30);
          this.hooks.onEpicNotice('ROYAL DELUGE · HEX BREAK', 'gold');
        }
        return { kind: 'shield', point: shield.point };
      }
    }
    if (bodyFraction === null) return null;

    const hitPoint = bolt.pos.clone().lerp(end, bodyFraction);
    const hitDir = bolt.vel.clone().normalize();
    if (this.suppressSpeechHit(bolt.damage, bolt.heavyOrb || bolt.speechReturned ? 'heavy' : 'direct')) return { kind: 'body', point: hitPoint };
    if (bolt.style !== 'royal_weapon') {
      if (bolt.heavyOrb) {
        this.applyDamage(bolt.damage, true);
        this.staggerMeter = 0;
        const n = hitDir.clone().negate();
        this.hexShields.spawnCluster(this.pos.clone().addScaledVector(n, 3.6), n, {
          team: 'boss',
          scale: 4.2,
          duration: 0.45,
          shatter: true,
          sparkCount: 24,
        });
        this.audio.playShieldBreak();
        this.explosions.spawn(this.pos, Math.max(13.5, bolt.explosiveScale), 1.05);
        this.audio.playExplosion(2.0);
        this.hooks.onImpactFrame('halftone', 0.17, this.pos);
        this.hooks.onHitstop(0.145);
        this.hooks.onCameraShake(1.65);
        const launchVel = hitDir.clone().multiplyScalar(bolt.knockbackForce);
        launchVel.y = Math.min(launchVel.y, -38);
        this.launchBoss(launchVel, 1.55, true, hitPoint);
        return { kind: 'body', point: hitPoint };
      }
      if (bolt.speechReturned) {
        this.applyDamage(bolt.damage, true);
        this.explosions.spawn(hitPoint, Math.max(3.6, bolt.explosiveScale), 0.48);
        this.audio.playExplosion(0.95);
        if (this.hp > 0 && !this.eaPinned && this.launchTimer <= 0) {
          this.staggerMeter = 0;
          this.hooks.onImpactFrame('silhouette', 0.125, hitPoint);
          this.hooks.onHitstop(0.105);
          this.hooks.onCameraShake(0.65);
          const launchVel = hitDir.clone().multiplyScalar(Math.max(125, bolt.knockbackForce));
          launchVel.y += 10;
          this.launchBoss(launchVel, 0.95, true, hitPoint);
        } else if (!this.restrained) {
          (this.pendingLaunchVel ?? this.vel).addScaledVector(hitDir, bolt.knockbackForce * 0.35);
        }
        return { kind: 'body', point: hitPoint };
      }
      this.applyDamage(bolt.damage, false);
      // Taps can build the existing stagger meter, but only the final
      // threshold hit produces an impact capable of severing a chain.
      this.staggerMeter += 16;
      if (!this.restrained) this.vel.addScaledVector(hitDir, 24);
      else if (this.isTimeFrozen) this.storeTemporalHitImpulse(hitDir.clone().multiplyScalar(24));
      if (this.hp > 0 && !this.eaPinned && this.staggerMeter >= 52 && this.launchTimer <= 0) {
        this.staggerMeter = 0;
        this.hooks.onImpactFrame('silhouette', 0.145, hitPoint);
        this.hooks.onHitstop(0.125);
        this.launchBoss(hitDir.multiplyScalar(155).add(new THREE.Vector3(0, 14, 0)), 1.35, true, hitPoint);
      }
      this.explosions.spawn(hitPoint, 2.4, 0.42);
      this.audio.playExplosion(0.45);
      return { kind: 'body', point: hitPoint };
    }

    const variant = bolt.weaponVariant ?? 'sword';
    if (bolt.royalDeluge) {
      this.applyDamage(bolt.damage, false, 'deluge');
      const centerAtHit = startCenter.clone().lerp(endCenter, bodyFraction);
      this.resolveDelugeBodyHit(bolt, delugeRelicVariant(variant), hitPoint, hitDir, centerAtHit);
      return { kind: 'body', point: hitPoint };
    }
    this.applyDamage(bolt.damage, false);
    const spec = gateVariantSpec(variant);
    this.staggerMeter += spec.staggerWeight;
    if (!this.restrained || this.speechBinding?.command === 'crush') {
      this.vel.addScaledVector(hitDir, this.launchTimer > 0 ? bolt.knockbackForce * .30 : bolt.knockbackForce);
    } else if (this.isTimeFrozen) {
      this.storeTemporalHitImpulse(hitDir.clone().multiplyScalar(bolt.knockbackForce));
    }
    this.projectiles.spawnRoyalImpact(hitPoint, hitDir.clone().negate(), spec.impactScale, variant);
    this.audio.playGateOfBabylonImpact(variant);

    const { burst } = this.hooks.onRoyalTreasuryHit();
    if (burst !== null) {
      this.breakEnkiduOnImpact(hitDir, hitPoint);
      this.staggerMeter += 26;
      if (this.hp > 0) this.applyDamage(burst, false);
      this.projectiles.spawnRoyalImpact(hitPoint, hitDir.clone().negate(), GATE_OF_BABYLON.treasury.burstScale, 'royal');
      this.explosions.spawn(hitPoint, 4.3, 0.55, 'energy_clash');
      this.audio.playGateTreasuryDetonation();
      this.hooks.onEpicNotice(`TREASURY DETONATION · +${burst} DAMAGE`, 'gold');
    }
    if (this.hp > 0 && !this.eaPinned && this.staggerMeter >= 52 && this.launchTimer <= 0) {
      this.staggerMeter = 0;
      this.hooks.onImpactFrame('silhouette', 0.125, hitPoint);
      this.hooks.onHitstop(0.09);
      this.hooks.onCameraShake(0.42);
      this.launchBoss(hitDir.multiplyScalar(155).add(new THREE.Vector3(0, 14, 0)), 1.35, true, hitPoint);
      if (burst === null) this.hooks.onEpicNotice('ROYAL ARMORY · STAGGER BREAK', 'gold');
    } else if (burst !== null && this.hp > 0) {
      this.hooks.onImpactFrame('halftone', 0.11, hitPoint);
      this.hooks.onHitstop(0.055);
      this.hooks.onCameraShake(0.32);
      this.hooks.onFlash(0.08);
    }
    return { kind: 'body', point: hitPoint };
  }

  private resolveAegisFunnelSweep(bolt: MagicBolt, end: THREE.Vector3, wallDistance: number): BoltSweepContact | null {
    const step = end.clone().sub(bolt.pos);
    const stepLength = step.length();
    if (stepLength < 1e-6) return null;
    const maxDistance = Math.min(stepLength, wallDistance);
    if (maxDistance <= 0) return null;
    const maxFraction = maxDistance / stepLength;
    const fullStepTime = stepLength / Math.max(1, bolt.speed);
    let best: { funnel: FunnelOrb; fraction: number; point: THREE.Vector3 } | null = null;

    for (const funnel of this.funnels) {
      if (!funnel.active) continue;
      const startCenter = funnel.mesh.position.clone().addScaledVector(funnel.vel, -fullStepTime);
      const relativeStart = bolt.pos.clone().sub(startCenter);
      const relativeStep = step.clone().addScaledVector(funnel.vel, -fullStepTime);
      const relativeSpeedSq = relativeStep.lengthSq();
      const fraction = relativeSpeedSq > 1e-8
        ? THREE.MathUtils.clamp(-relativeStart.dot(relativeStep) / relativeSpeedSq, 0, maxFraction)
        : 0;
      const boltPoint = bolt.pos.clone().addScaledVector(step, fraction);
      const funnelPoint = startCenter.addScaledVector(funnel.vel, fullStepTime * fraction);
      if (boltPoint.distanceToSquared(funnelPoint) > (1.35 + bolt.radius + 0.25) ** 2) continue;
      if (!best || fraction < best.fraction) best = { funnel, fraction, point: boltPoint };
    }

    if (!best) return null;
    best.funnel.active = false;
    best.funnel.vel.set(0, 0, 0);
    best.funnel.mesh.visible = false;
    best.funnel.sigil.mesh.visible = false;
    best.funnel.tether.visible = false;
    this.explosions.spawn(best.point, 4.2, 0.42, 'energy_clash');
    this.audio.playHexDeflect(true);
    this.hooks.onCameraShake(0.14);
    this.hooks.onEpicNotice('AEGIS PRISM · FUNNEL DISRUPTED', 'gold');
    return { kind: 'body', point: best.point };
  }

  private resolveDelugeBodyHit(bolt: MagicBolt, variant: DelugeRelic, point: THREE.Vector3, direction: THREE.Vector3, centerAtHit: THREE.Vector3): void {
    const radial = point.clone().sub(centerAtHit);
    const normal = radial.lengthSq() > 1e-8 ? radial.clone().normalize() : direction.clone().negate();
    let staggered = false;
    if (this.hp > 0 && !this.eaPinned && this.launchTimer <= 0) {
      // Short impulses, capped along the hit direction so the rapid pairs
      // can't accelerate the Boss indefinitely or disturb an active launch.
      const push = Math.min(bolt.knockbackForce, Math.max(0, 43 - this.vel.dot(direction)));
      if (!this.restrained) this.vel.addScaledVector(direction, push);
      if (this.delugeStaggerRecovery <= 0) {
        this.delugePressure += DELUGE_RELICS[variant].stagger;
        if (this.delugePressure >= DELUGE_PRESSURE.staggerThreshold) {
          this.breakEnkiduOnImpact(direction, point);
          this.delugePressure = 0;
          this.delugeFlinch = DELUGE_PRESSURE.staggerSeconds;
          this.delugeStaggerRecovery = DELUGE_PRESSURE.staggerRecovery;
          this.vel.copy(direction).multiplyScalar(DELUGE_PRESSURE.staggerImpulse).addScaledVector(this.upVec, 6);
          this.cutDelugeWindup(this.delugeFlinch);
          this.stateLabel = 'ROYAL DELUGE · STAGGERED';
          this.hooks.onCameraShake(.43);
          this.hooks.onEpicNotice('ROYAL DELUGE · STAGGER BREAK', 'gold');
          staggered = true;
        }
      }
      // Carry the swept radial offset to the current rendered body. The
      // contact point itself stays untouched for the stopped trail and sparks.
      if (!this.enkiduBound) {
        const skinPoint = radial.add(this.pos);
        this.delugeReaction.hit(variant, skinPoint, direction, this.delugePressure / DELUGE_PRESSURE.staggerThreshold, staggered);
        this.syncCombatSigilWindow();
      }
    }
    this.projectiles.spawnDelugeContact(bolt, point, normal, 'body', staggered);
  }

  private cutDelugeWindup(time: number): void {
    this.interruptAttack(true);
    this.delugeSigilCut = Math.max(this.delugeSigilCut, time);
    this.syncCombatSigil();
  }

  private syncCombatSigilWindow(): void {
    // Keep the body and the surrounding chain links readable under the
    // additive seal; retain the perimeter runes and rank colors.
    const view = Math.max(
      this.delugeReaction.coreVisibility,
      .93 * this.enkiduSeal,
      this.eaPinned ? .96 : 0,
      this.speechBinding || this.isSilenced || this.isWeakened || this.isTimeFrozen ? .91 : 0,
    );
    this.mainSigil.setCoreWindow(5.15, view);
    this.outerSigil.setCoreWindow(5.15, view);
  }

  private syncCombatSigil(): void {
    const speechShade = this.isSleeping ? .94 : this.isSilenced ? .87 : this.speechBinding ? .74 : this.isWeakened ? .52 : 0;
    const light = 1 - Math.max(speechShade, .72 * this.enkiduSeal, this.eaPinned ? .82 : 0, THREE.MathUtils.smoothstep(this.delugeSigilCut, 0, .21));
    this.mainSigil.setOpacity(light);
    const outer = this.phase === 3 ? .92 : this.phase === 2 ? .58 : .28;
    this.outerSigil.setOpacity(outer * (.12 + .88 * light));
    if (this.attackMode === 'idle') {
      this.mainSigil.setCharge(.25 * light);
      this.mainSigil.mesh.scale.setScalar(.72 + .28 * light);
    }
  }

  private processIncomingBeams(playerPos: THREE.Vector3): void {
    // Player Giant Charged Beams -> Hit-pause freeze + Impact Frame + INSTANT VIOLENT SNAP-LAUNCH!
    for (const bm of this.projectiles.beams) {
      if (!bm.active || bm.team !== 'player' || bm.inClash || (this.isSleeping && bm.hasTriggeredImpact)) continue;
      const toB = this.pos.clone().sub(bm.origin);
      const proj = THREE.MathUtils.clamp(toB.dot(bm.dir), 0, bm.length);
      const closest = bm.origin.clone().addScaledVector(bm.dir, proj);
      if (closest.distanceTo(this.pos) < bm.radius + this.radius + 0.8) {
        if (this.beamDamageTick <= 0) {
          const damage = bm.damagePerSecond * 0.16;
          this.beamDamageTick = 0.085;
          if (this.suppressSpeechHit(damage, bm.hasTriggeredImpact ? 'tick' : 'heavy')) continue;
          this.applyDamage(damage, true);
          if (!bm.hasTriggeredImpact) {
            bm.hasTriggeredImpact = true;
            this.explosions.spawn(this.pos, 10.5, 0.92, 'energy_clash');
            this.hooks.onImpactFrame('halftone', 0.17, this.pos);
            this.hooks.onHitstop(0.145);
            this.hooks.onCameraShake(1.7);
            const away = this.pos.clone().sub(playerPos).normalize();
            this.launchBoss(away.multiplyScalar(bm.knockbackForce).add(new THREE.Vector3(0, 14, 0)), 1.55, true, closest);
          }
        }
      }
    }
  }

  private launchBoss(
    launchVelocity: THREE.Vector3,
    duration: number,
    waitForHitstop = false,
    point?: THREE.Vector3
  ): void {
    if (this.eaPinned || this.rejectsSpeechImpact) return;
    if (this.isTimeFrozen) {
      this.storeTemporalHitImpulse(launchVelocity);
      return;
    }
    if (this.speechBinding?.command === 'crush') {
      // Pressure still wins vertically. A real sideways impact can drive
      // the Boss across the anchored zone's rim, ending both force and DOT.
      this.vel.set(launchVelocity.x, this.vel.y, launchVelocity.z);
      return;
    }
    this.speechBlastLaunch = false;
    this.releaseSpeech();
    this.breakEnkiduOnImpact(launchVelocity, point);
    if (this.hp <= 0) return;
    this.launchTimer = Math.max(this.launchTimer, duration);
    this.hasSlammedThisLaunch = false;
    this.delugeSwordDrop = false;
    this.delugeFlinch = 0;
    this.interruptAttack();
    if (waitForHitstop) {
      this.vel.set(0, 0, 0);
      this.pendingLaunchVel = launchVelocity.clone();
    } else {
      this.vel.copy(launchVelocity);
      this.pendingLaunchVel = null;
    }
    this.tumbleSpin.set(
      (Math.random() - 0.5) * 10 + 5,
      (Math.random() - 0.5) * 10,
      (Math.random() - 0.5) * 10 + 5
    );
  }

  private interruptAttack(snuffWindup = false): void {
    this.attackMode = 'idle';
    this.attackTimer = 0.9;
    this.subTimer = 0;
    this.shotsRemaining = 0;
    this.telegraphLine.visible = false;
    this.isTelegraphingBigAttack = false;
    // Cancel active telegraph smoothly if Boss is interrupted mid-cast.
    if (this.cagePhase === 'telegraph') {
      this.cagePhase = snuffWindup ? 'inactive' : 'fade';
      this.cageTimer = snuffWindup ? 0 : this.cageFadeDur * 0.6;
      for (const n of this.cageNodes) {
        n.line.visible = false;
        if (snuffWindup) n.sigil.setOpacity(0);
      }
    }
    const interruptedSky = this.skyPhase === 'ascend' || this.skyPhase === 'rain';
    if (interruptedSky) {
      this.skyPhase = snuffWindup ? 'inactive' : 'fade';
      this.skyTimer = snuffWindup ? 0 : this.skyFadeDur * 0.6;
      this.skyDropsRemaining = 0;
      if (snuffWindup) {
        this.skySigilMain.setOpacity(0);
        this.skySigilInner.setOpacity(0);
        this.skySigilCore.setOpacity(0);
      }
    }
    // The last meteor can still be telegraphing after the main seal has
    // entered its fade. It's not a fired projectile until the slot releases.
    if (snuffWindup || interruptedSky) {
      for (const s of this.skySlots) {
        if (s.active && !s.fired) {
          if (snuffWindup) this.hideSkyfallSlot(s);
          else {
            s.fired = true;
            s.age = s.telegraphDur;
          }
        }
      }
    }
  }

  private applyDamage(amount: number, heavy: boolean, reaction: 'standard' | 'deluge' | 'quiet' = 'standard'): void {
    if (this.boogieMindgameCritReady && this.boogieDisorientTimer > 0 && amount > 0 && amount < this.hp) {
      amount = Math.round(amount * BW.mindgameDamageMult);
      this.staggerMeter += BW.mindgameHitStagger;
      this.boogieMindgameCritReady = false;
      this.boogieBlindspotReady = false;
      this.hooks.onEpicNotice('530,000 IQ · CRITICAL BLINDSPOT!', 'gold');
    } else if (this.boogieBlindspotReady && this.boogieDisorientTimer > 0 && amount > 0 && amount < this.hp) {
      amount = Math.round(amount * BW.blindspotDamageMult);
      this.staggerMeter += BW.blindspotBonusStagger;
      this.boogieBlindspotReady = false;
      this.hooks.onEpicNotice('不義遊戯 · BLINDSPOT STRIKE!', 'cyan');
    }
    this.hp = Math.max(0, this.hp - amount);
    if (reaction === 'standard') this.hurtFlash = 0.14;
    if (heavy) this.hooks.onCameraShake(0.55);

    if (this.hp <= 0) {
      this.clearSpeechEffects();
      this.releaseEaPin();
      this.spawnDefeatDebris();
      this.audio.playExplosion(2.0);
      this.audio.playImpactFrameSnap();
      this.hooks.onImpactFrame('halftone', 0.16, this.pos);
      this.hooks.onHitstop(0.12);
      this.hooks.onCameraShake(2.2);
      this.hooks.onFlash(0.65);
    }
  }

  private spawnDefeatDebris(): void {
    this.explosions.spawn(this.pos, 14.5, 1.35);
    this.destruction.spawnCrater(new THREE.Vector3(this.pos.x, 0, this.pos.z), this.upVec, 9.5);
  }

  private hideDefeatedVisuals(): void {
    this.clearSpeechEffects();
    this.releaseEaPin();
    this.releaseEnkidu();
    this.group.visible = false;
    this.mainSigil.setOpacity(0);
    this.outerSigil.setOpacity(0);
    this.telegraphLine.visible = false;
    this.clearSpecialVfx();
    for (const f of this.funnels) {
      f.mesh.visible = false;
      f.sigil.mesh.visible = false;
      f.tether.visible = false;
    }
  }

  public disposeDelugeReaction(): void {
    this.delugeReaction.dispose();
  }

  /**
   * Section 2.2: Handles Boss reaction when a Mid-Air Beam Clash finishes!
   */
  public onBeamClashOutcome(
    outcome: 'player_win' | 'boss_win' | 'draw',
    _clashPoint: THREE.Vector3,
    playerPos: THREE.Vector3
  ): void {
    const away = this.pos.clone().sub(playerPos);
    if (away.lengthSq() < 0.01) away.set(0, 0, -1);
    away.normalize();

    if (outcome === 'player_win') {
      if (this.suppressSpeechHit(185, 'heavy')) return;
      this.explosions.spawn(this.pos, 15.5, 1.15, 'energy_clash');
      this.hooks.onImpactFrame('halftone', 0.185, this.pos);
      this.hooks.onHitstop(0.16);
      this.hooks.onCameraShake(2.2);
      this.hooks.onFlash(0.5);
      this.applyDamage(185, true);
      this.launchBoss(away.multiplyScalar(195).add(new THREE.Vector3(0, 18, 0)), 1.7, true);
    } else if (outcome === 'draw') {
      if (!this.restrained) this.vel.copy(away).multiplyScalar(55).add(new THREE.Vector3(0, 8, 0));
      this.attackMode = 'idle';
      this.attackTimer = 0.8;
    } else {
      if (!this.restrained) this.vel.copy(away).multiplyScalar(20);
      this.attackMode = 'idle';
      this.attackTimer = 0.7;
    }
  }

  /**
   * Handles a direct World-Slicing Dismantle strike on the Archmage Boss!
   */
  public takeDismantleHit(damage: number, slashDir: THREE.Vector3): boolean {
    if (this.hp <= 0 || this.suppressSpeechHit(damage, 'heavy')) return false;
    this.applyDamage(damage, true);
    this.explosions.spawn(this.pos, 11.5, 0.92, 'energy_clash');
    this.staggerMeter = 0;
    const knockDir = slashDir.clone().normalize();
    this.launchBoss(knockDir.multiplyScalar(172).add(new THREE.Vector3(0, 16, 0)), 1.5, true);
    return true;
  }

  /**
   * Adaptive JJK CLEAVE strike:
   * - Scales cutting output automatically to Boss toughness (Phase I/II/III + remaining HP ratio!)
   * - True Cleave (<=28m Spiderweb Grid) builds high stagger and can knock the Boss back on break!
   */
  public takeCleaveHit(
    baseDamage: number,
    slashDir: THREE.Vector3,
    isTrueCleave: boolean,
    isOvercharge: boolean,
    impact: BossHitImpact = isTrueCleave && isOvercharge ? 'heavy' : 'direct',
  ): { hit: boolean; finalDamage: number; staggered: boolean } {
    if (this.hp <= 0) return { hit: false, finalDamage: 0, staggered: false };

    const phaseMult = this.phase === 3 ? 1.52 : this.phase === 2 ? 1.26 : 1.0;
    const toughnessBonus = 1.0 + (this.hp / this.maxHp) * (isTrueCleave ? 0.34 : 0.14);
    const overMult = isOvercharge ? 1.25 : 1.0;
    const finalDamage = Math.round(baseDamage * phaseMult * toughnessBonus * overMult);
    if (this.suppressSpeechHit(finalDamage, impact)) return { hit: false, finalDamage: 0, staggered: false };

    this.applyDamage(finalDamage, isTrueCleave);

    const staggerAdd = isTrueCleave ? (isOvercharge ? 28 : 20) : 7;
    this.staggerMeter += staggerAdd;
    let staggered = false;

    if (this.staggerMeter >= 100 && this.hp > 0) {
      this.staggerMeter = 0;
      staggered = true;
      const knock = slashDir.clone().normalize().multiplyScalar(isTrueCleave ? 115 : 68);
      knock.y += 14;
      this.launchBoss(knock, isTrueCleave ? 1.05 : 0.72, false);
    } else if (isTrueCleave && this.hp > 0 && !this.restrained) {
      this.vel.addScaledVector(slashDir, 10);
    }

    return { hit: true, finalDamage, staggered };
  }

  /**
   * Limitless BLUE: a continuous spatial sink. BossAI normally overwrites its
   * steering velocity every frame, so the pull is applied as a collision-safe
   * displacement after the AI step and the orbit target is nudged with it.
   * Returns the distance actually travelled this frame.
   */
  public applyLimitlessPull(
    core: THREE.Vector3,
    radius: number,
    strength: number,
    dt: number,
  ): number {
    if (this.hp <= 0 || this.erasedFromArena || this.restrained || this.eaPinned || this.isTimeFrozen) return 0;
    const toCore = core.clone().sub(this.pos);
    const dist = toCore.length();
    const body = Math.max(3.2, this.radius * 0.42);
    if (dist <= body || dist > radius) return 0;
    toCore.divideScalar(dist);

    const phaseWeight = this.phase === 3 ? 0.66 : this.phase === 2 ? 0.84 : 1;
    const launchWeight = this.launchTimer > 0 ? 0.28 : 1;
    const falloff = Math.pow(1 - dist / radius, 1.55);
    const step = Math.min(dist - body, strength * phaseWeight * launchWeight * falloff * dt);
    if (step <= 0.0001) return 0;

    this.pos.addScaledVector(toCore, step);
    this.world.resolveSphereCollision(this.pos, this.vel, this.radius);
    // Keep the AI's orbit from immediately snapping the Boss back.
    this.targetPos.addScaledVector(toCore, step * 0.38);
    this.smoothTarget.addScaledVector(toCore, step * 0.34);
    this.group.position.copy(this.pos);
    if (this.attackMode !== 'idle' && step > 0.2 && Math.random() < dt * 1.4) {
      this.stateLabel = 'TERTARIK · BLUE';
    }
    return step;
  }

  /**
   * Blue's hold field keeps a body inside its event horizon for the whole
   * lifetime of the orb. The pull is applied after the AI step so a dash,
   * teleport, or orbit correction cannot slip out between frames.
   */
  public applyLimitlessTether(core: THREE.Vector3, radius: number): void {
    if (this.hp <= 0 || this.erasedFromArena || this.restrained || this.eaPinned || this.isTimeFrozen) return;
    if (this.launchTimer > 0) return;
    const toCore = core.clone().sub(this.pos);
    const dist = toCore.length();
    if (dist <= radius || dist < .001) return;
    toCore.divideScalar(dist);
    this.pos.copy(core).addScaledVector(toCore, radius);
    this.world.resolveSphereCollision(this.pos, this.vel, this.radius);
    this.vel.multiplyScalar(.18);
    this.targetPos.copy(this.pos);
    this.smoothTarget.copy(this.pos);
    this.group.position.copy(this.pos);
    if (this.attackMode !== 'idle') this.stateLabel = 'TERIKAT · BLUE';
  }

  /** Blue's steering mode drags a body caught in its core along with it. */
  public applyLimitlessDrag(delta: THREE.Vector3): void {
    if (this.hp <= 0 || this.erasedFromArena || this.restrained || this.eaPinned || this.isTimeFrozen) return;
    const move = delta.clone();
    const max = Math.max(1.25, 7.5 * Math.min(1, delta.length()));
    if (move.length() > max) move.setLength(max);
    this.pos.add(move);
    this.world.resolveSphereCollision(this.pos, this.vel, this.radius);
    this.targetPos.add(move);
    this.smoothTarget.add(move);
    this.group.position.copy(this.pos);
    if (this.launchTimer > 0) this.launchTimer = Math.min(this.launchTimer, 0.24);
  }

  /** Red's repulsion. Tap shoves; a full charge is a deliberate, dodgeable launch. */
  public takeLimitlessRedHit(
    damage: number,
    direction: THREE.Vector3,
    charged: boolean,
    point = this.pos,
  ): boolean {
    if (this.hp <= 0 || this.erasedFromArena) return false;
    if (this.suppressSpeechHit(damage, charged ? 'heavy' : 'direct')) return false;
    this.applyDamage(damage, charged);
    this.explosions.spawn(point, charged ? 15.5 : 9.5, charged ? 1.03 : 0.82, 'energy_clash');
    this.staggerMeter = Math.min(100, this.staggerMeter + (charged ? 38 : 14));
    if (this.hp <= 0) {
      this.hideDefeatedVisuals();
      return true;
    }
    this.releaseSpeech();
    this.speechBlastLaunch = false;
    this.breakEnkiduOnImpact(direction, point);
    const knock = direction.clone().normalize().multiplyScalar(charged ? LIMITLESS.red.chargedKnockback : LIMITLESS.red.knockback);
    knock.y += charged ? 70 : 26;
    this.launchBoss(knock, charged ? LIMITLESS.red.chargedLaunchSeconds : LIMITLESS.red.launchSeconds, true, point);
    this.stateLabel = charged ? 'RED · TERPENTAL!' : 'RED · TERDORONG';
    return true;
  }

  /**
   * Hollow Purple erases the volume it crosses. The damage ratio is capped by
   * LimitlessConfig so a healthy Boss can never be deleted from one cast.
   */
  public takeHollowPurpleHit(
    damage: number,
    direction: THREE.Vector3,
    point = this.pos,
  ): { hit: boolean; finalDamage: number; lethal: boolean } {
    if (this.hp <= 0 || this.erasedFromArena) return { hit: false, finalDamage: 0, lethal: false };
    // Absolute one-shot guard: even a full-health Boss keeps a sliver.
    const guarded = this.hp > this.maxHp * 0.5 ? Math.min(damage, Math.max(1, this.hp - 1)) : damage;
    const finalDamage = Math.max(1, Math.round(guarded));
    if (this.suppressSpeechHit(finalDamage, 'heavy')) return { hit: false, finalDamage: 0, lethal: false };

    this.applyDamage(finalDamage, true);
    this.staggerMeter = 0;
    this.launchTimer = 0;
    this.pendingLaunchVel = null;
    this.releaseSpeech();
    this.breakEnkiduOnImpact(direction, point);
    this.interruptAttack(true);
    this.explosions.spawn(point, 22, 1.45, 'energy_clash');
    // The corridor carries the Boss along the beam until a solid surface
    // stops it; it does not just freeze in place after the hit.
    this.purpleCarryDir.copy(direction).normalize();
    this.purpleCarryTimer = 1.45;
    this.purpleCarrySpeed = 250;
    this.launchTimer = 0;
    this.pendingLaunchVel = null;
    this.vel.copy(this.purpleCarryDir).multiplyScalar(this.purpleCarrySpeed);
    this.targetPos.copy(this.pos);
    this.smoothTarget.copy(this.pos);
    this.stateLabel = 'HOLLOW PURPLE · TERDORONG';
    const lethal = this.hp <= 0;
    if (lethal) this.hideDefeatedVisuals();
    return { hit: true, finalDamage, lethal };
  }

  /**
   * Yuno's Star Magic strike (Flagellum whip / converged Hasta impact).
   * A clean cutting hit: damage + stagger, with a launch only on stagger break
   * so the whip reads as a slice rather than a blunt explosion.
   */
  public takeStarHit(
    damage: number,
    direction: THREE.Vector3,
    staggerAdd: number,
    point = this.pos,
    label = 'STAR MAGIC · SAYAT!',
  ): boolean {
    if (this.hp <= 0 || this.erasedFromArena) return false;
    if (this.suppressSpeechHit(damage, staggerAdd >= 40 ? 'heavy' : 'direct')) return false;
    this.applyDamage(damage, staggerAdd >= 40);
    this.explosions.spawn(point, 10.5, 0.85, 'energy_clash');
    this.staggerMeter = Math.min(100, this.staggerMeter + staggerAdd);
    if (this.hp <= 0) {
      this.hideDefeatedVisuals();
      return true;
    }
    this.releaseSpeech();
    this.speechBlastLaunch = false;
    this.breakEnkiduOnImpact(direction, point);
    const dir = direction.clone().normalize();
    if (this.staggerMeter >= 100) {
      this.staggerMeter = 0;
      const knock = dir.multiplyScalar(165);
      knock.y += 30;
      this.launchBoss(knock, 1.35, true, point);
      this.stateLabel = 'STAR MAGIC · STAGGER BREAK!';
    } else {
      if (!this.restrained) this.vel.addScaledVector(dir, 14);
      this.stateLabel = label;
    }
    return true;
  }

  /**
   * Handles Sukuna's FUGA · DIVINE FLAME direct thermobaric detonation & pillar burn ticks!
   */
  public takeFugaHit(
    damage: number,
    blastDir: THREE.Vector3,
    isBurnTick = false
  ): boolean {
    if (this.hp <= 0 || this.suppressSpeechHit(damage, isBurnTick ? 'tick' : 'heavy')) return false;
    this.applyDamage(damage, !isBurnTick);
    if (isBurnTick) {
      this.explosions.spawn(this.pos, 7.2, 0.45, 'classic');
      if (this.hp > 0 && !this.restrained) {
        this.vel.y += 14;
      }
      return true;
    }

    this.explosions.spawn(this.pos, 15.5, 1.05, 'classic');
    this.staggerMeter = 0;
    const knock = blastDir.clone().normalize().multiplyScalar(155);
    knock.y = Math.max(knock.y, 48);
    this.launchBoss(knock, 1.6, true);
    return true;
  }

  /**
   * Handles Sukuna's BLACK FLASH COUNTER (黒閃) — heavy spatial impact + guaranteed Stagger Break!
   */
  public takeBlackFlashHit(damage: number, hitDir: THREE.Vector3): boolean {
    if (this.hp <= 0 || this.suppressSpeechHit(damage, 'heavy')) return false;
    this.applyDamage(damage, true);
    this.explosions.spawn(this.pos, 15.0, 1.0, 'energy_clash');
    this.staggerMeter = 0;
    const knock = hitDir.clone().normalize().multiplyScalar(185);
    knock.y = Math.max(knock.y + 22, 26);
    this.launchBoss(knock, 1.45, true);
    return true;
  }

  /**
   * Handles Sukuna's WORLD-CUTTING SLASH (世界を断つ斬撃 — ABSOLUTE OP BISECTION):
   * - True Defense / Infinity Bypass: cuts the space the Boss occupies directly!
   * - Devastating Villain Output (520 + 18% Max HP, +25% Overcharge) + INSTANT EXECUTE if Boss <= 22% HP!
   */
  public takeWorldCuttingSlashHit(
    baseDamage: number,
    slashDir: THREE.Vector3,
    isOvercharge: boolean
  ): { hit: boolean; finalDamage: number; executed: boolean } {
    if (this.hp <= 0) return { hit: false, finalDamage: 0, executed: false };

    const maxHpBonus = Math.round(this.maxHp * 0.18);
    const overMult = isOvercharge ? 1.25 : 1.0;
    let finalDamage = Math.round((baseDamage + maxHpBonus) * overMult);
    let executed = false;

    // Villain Execution Threshold: if Boss is <= 22% HP (or slash drops below 10%), BISECT INSTANTLY!
    if (this.hp <= this.maxHp * 0.22 || this.hp - finalDamage <= this.maxHp * 0.10) {
      finalDamage = Math.max(finalDamage, this.hp);
      executed = true;
    }

    if (this.suppressSpeechHit(finalDamage, 'heavy')) return { hit: false, finalDamage: 0, executed: false };
    this.applyDamage(finalDamage, true);
    this.explosions.spawn(this.pos, 21.0, 1.35, 'energy_clash');
    this.staggerMeter = 0;
    const knock = slashDir.clone().normalize().multiplyScalar(245);
    knock.y += 38;
    this.launchBoss(knock, 2.1, true);
    return { hit: true, finalDamage, executed };
  }
}
