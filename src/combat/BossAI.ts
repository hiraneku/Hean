import * as THREE from 'three';
import type { SandboxConfig } from '../types/game';
import type { ArenaWorld } from '../world/ArenaWorld';
import type { DestructionSystem } from '../world/DestructionSystem';
import type { AudioSystem } from '../engine/AudioSystem';
import type { HexShieldSystem } from '../vfx/HexShieldSystem';
import type { ExplosionSystem } from '../vfx/ExplosionSystem';
import type { ProjectileSystem } from './ProjectileSystem';
import { ArcaneSigil } from '../vfx/ArcaneSigil';
import { RibbonTrail } from '../vfx/RibbonTrail';

type BossAttackMode =
  | 'idle'
  | 'barrage'
  | 'curved_homing_volley'
  | 'funnel_beam_salvo'
  | 'heavy_orb_charge'
  | 'beam_charge';

interface FunnelOrb {
  mesh: THREE.Mesh;
  sigil: ArcaneSigil;
  tether: THREE.Line;
  kind: 'blue_beam' | 'pink_orb';
  angle: number;
  orbitRadius: number;
  heightOffset: number;
  fireTimer: number;
  beamCooldown: number;
  active: boolean;
}

export interface BossCombatHooks {
  onCameraShake: (amount: number) => void;
  onImpactFrame: (style: 'halftone' | 'silhouette', duration: number, worldPos: THREE.Vector3) => void;
  onHitstop: (duration: number) => void;
  onFlash: (amount: number) => void;
}

export class BossAI {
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
  private beamAimPoint = new THREE.Vector3();
  private beamIsCyan = false;
  private hurtFlash = 0;
  private shieldCooldown = 0;
  private beamDamageTick = 0;

  // Boss Knockback / Launch ("Terhempas") State + Queued Snap-Launch after Hitstop Freeze!
  private launchTimer = 0;
  private staggerMeter = 0;
  private hasSlammedThisLaunch = false;
  private tumbleSpin = new THREE.Vector3();
  private pendingLaunchVel: THREE.Vector3 | null = null;

  // Smooth orientation helpers
  private lookMatrix = new THREE.Matrix4();
  private targetQuat = new THREE.Quaternion();
  private readonly upVec = new THREE.Vector3(0, 1, 0);

  // Visuals
  public readonly group: THREE.Group;
  private bodyMesh: THREE.Mesh;
  private bodyMat: THREE.MeshStandardMaterial;
  private mainSigil: ArcaneSigil;
  private outerSigil: ArcaneSigil;
  private trail: RibbonTrail;
  private telegraphLine: THREE.Line;
  private telegraphMat: THREE.LineBasicMaterial;
  private funnels: FunnelOrb[] = [];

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
    this.world = world;
    this.destruction = destruction;
    this.audio = audio;
    this.hexShields = hexShields;
    this.explosions = explosions;
    this.projectiles = projectiles;
    this.hooks = hooks;

    this.group = new THREE.Group();
    const bodyGeo = new THREE.BoxGeometry(4.4, 4.4, 4.4);
    this.bodyMat = new THREE.MeshStandardMaterial({
      color: 0x1e1d26,
      emissive: 0x2a1408,
      roughness: 0.42,
      metalness: 0.32,
    });
    this.bodyMesh = new THREE.Mesh(bodyGeo, this.bodyMat);
    this.bodyMesh.castShadow = true;
    this.group.add(this.bodyMesh);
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
  }

  public reset(): void {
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
    this.attackTimer = 0.75;
    this.subTimer = 0;
    this.shotsRemaining = 0;
    this.repositionTimer = 3.2;
    this.isTelegraphingBigAttack = false;
    this.hurtFlash = 0;
    this.shieldCooldown = 0;
    this.launchTimer = 0;
    this.staggerMeter = 0;
    this.hasSlammedThisLaunch = false;
    this.pendingLaunchVel = null;
    this.telegraphLine.visible = false;
    this.outerSigil.setOpacity(0.28);
    this.outerSigil.setCharge(0.35);
    this.mainSigil.setPalette('gold');
    this.mainSigil.setCharge(0.25);
    this.mainSigil.mesh.scale.setScalar(1);
    this.trail.clear();
    this.group.visible = true;
    this.mainSigil.setOpacity(1.0);
    this.mainSigil.mesh.visible = true;

    // 4 Orbiting Blue-Beam + Pink-Orb Magic Circle Funnels active IMMEDIATELY in Phase 1!
    for (let i = 0; i < this.funnels.length; i++) {
      const f = this.funnels[i];
      const active = i < 4;
      f.active = active;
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
    if (this.hp <= 0) return;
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
      const posAttr = f.tether.geometry.attributes.position as THREE.BufferAttribute;
      posAttr.setXYZ(0, this.pos.x, this.pos.y, this.pos.z);
      posAttr.setXYZ(1, f.mesh.position.x, f.mesh.position.y, f.mesh.position.z);
      posAttr.needsUpdate = true;
    }
  }

  public isDefeated(): boolean {
    return this.hp <= 0;
  }

  /**
   * Called on the exact tick hitstop freeze ends -> Boss snaps instantly into supersonic launch!
   */
  public releaseQueuedLaunch(): void {
    if (!this.pendingLaunchVel) return;
    this.vel.copy(this.pendingLaunchVel);
    this.pendingLaunchVel = null;
  }

  public update(
    dt: number,
    cameraPos: THREE.Vector3,
    playerPos: THREE.Vector3,
    playerVel: THREE.Vector3,
    sandbox: SandboxConfig
  ): void {
    if (this.hp <= 0) {
      this.group.visible = false;
      this.mainSigil.setOpacity(0);
      this.outerSigil.setOpacity(0);
      this.telegraphLine.visible = false;
      for (const f of this.funnels) {
        f.mesh.visible = false;
        f.sigil.mesh.visible = false;
        f.tether.visible = false;
      }
      return;
    }

    this.elapsedTime += dt;
    this.hurtFlash = Math.max(0, this.hurtFlash - dt);
    this.shieldCooldown = Math.max(0, this.shieldCooldown - dt);
    this.beamDamageTick = Math.max(0, this.beamDamageTick - dt);
    this.staggerMeter = Math.max(0, this.staggerMeter - 8 * dt);

    // 1. Check incoming player projectiles & beams
    this.processIncomingHits(dt, playerPos);
    if (this.hp <= 0) return;

    // 2. Phase Transitions (escalate funnel count & aggression — full arsenal already unlocked from Phase 1!)
    const hpRatio = this.hp / this.maxHp;
    if (this.phase === 1 && hpRatio <= 0.65) {
      this.enterPhase(2);
    } else if (this.phase === 2 && hpRatio <= 0.32) {
      this.enterPhase(3);
    }

    // 3. Movement: BEAM CLASH FOCUS / LAUNCHED ("Terhempas") / Silky-Smooth Exponential Hover AI
    if (this.projectiles.isBeamClashActive()) {
      this.vel.multiplyScalar(Math.exp(-8.5 * dt));
      this.telegraphLine.visible = false;
      this.isTelegraphingBigAttack = false;
      this.stateLabel = 'BEAM CLASH!';
    } else if (this.launchTimer > 0) {
      this.launchTimer = Math.max(0, this.launchTimer - dt);
      this.stateLabel = 'STAGGERED / LAUNCHED!';
      this.telegraphLine.visible = false;
      this.isTelegraphingBigAttack = false;

      this.vel.y -= 32 * dt;
      this.vel.multiplyScalar(Math.exp(-0.34 * dt));

      const velBefore = this.vel.clone();
      this.pos.addScaledVector(this.vel, dt);
      const hitNormal = new THREE.Vector3();
      const slammed = this.world.resolveSphereCollision(this.pos, this.vel, this.radius, hitNormal);

      if (slammed) {
        const impact = -velBefore.dot(hitNormal);
        if (impact > 18 && !this.hasSlammedThisLaunch) {
          this.hasSlammedThisLaunch = true;
          const craterPos = this.pos.clone().addScaledVector(hitNormal, -this.radius * 0.7);
          const craterRad = THREE.MathUtils.clamp(impact * 0.14, 6.5, 11.5);
          const brokenPillars = this.world.damageBreakableNear(craterPos, 5.5, 130);
          for (const p of brokenPillars) {
            this.destruction.shatterPillar(p.center, p.size);
            this.explosions.spawn(p.center, 9.2, 0.8);
          }
          this.destruction.spawnCrater(craterPos, hitNormal, craterRad);
          this.explosions.spawn(craterPos, 9.5, 0.85);
          this.audio.playExplosion(1.65);
          this.hooks.onCameraShake(1.65);
          this.hooks.onImpactFrame('halftone', 0.11, craterPos);
          this.hooks.onHitstop(0.07);
          this.vel.copy(velBefore.reflect(hitNormal).multiplyScalar(0.36));
        }
      }

      const bossSurf = this.world.sampleGroundSurfaceHeight(this.pos, 8.5);
      if (bossSurf !== null && this.vel.length() > 16) {
        this.destruction.spawnSkimDebris(this.pos, this.vel, 1.75, bossSurf.y);
      }

      this.bodyMesh.rotation.x += this.tumbleSpin.x * dt;
      this.bodyMesh.rotation.y += this.tumbleSpin.y * dt;
      this.bodyMesh.rotation.z += this.tumbleSpin.z * dt;
    } else if (sandbox.bossActive) {
      this.repositionTimer -= dt;
      if (
        this.repositionTimer <= 0 &&
        this.attackMode !== 'beam_charge' &&
        this.attackMode !== 'heavy_orb_charge'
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
      const goal = new THREE.Vector3(
        this.targetPos.x + hoverX,
        this.targetPos.y + hoverY,
        this.targetPos.z
      );

      this.smoothTarget.lerp(goal, 1 - Math.exp(-2.8 * dt));
      const diffTempo =
        sandbox.bossDifficulty === 'hyper' ? 1.42 : sandbox.bossDifficulty === 'zen' ? 0.68 : 1.0;
      const moveMult =
        sandbox.bossDifficulty === 'hyper' ? 1.24 : sandbox.bossDifficulty === 'zen' ? 0.82 : 1.0;
      const desiredVel = this.smoothTarget.clone().sub(this.pos).multiplyScalar(2.35 * moveMult);
      const maxSpeed = (this.phase === 3 ? 42 : 34) * moveMult;
      if (desiredVel.length() > maxSpeed) desiredVel.setLength(maxSpeed);

      const velSmooth = 1 - Math.exp(-5.5 * dt);
      this.vel.lerp(desiredVel, velSmooth);
      this.pos.addScaledVector(this.vel, dt);
      this.world.resolveSphereCollision(this.pos, this.vel, this.radius);

      this.updateAttacks(dt * diffTempo, playerPos, playerVel);
      this.updateFunnels(dt * diffTempo, playerPos, playerVel);
    } else {
      this.telegraphLine.visible = false;
      this.isTelegraphingBigAttack = false;
      this.stateLabel = 'STANDBY (SANDBOX)';
    }

    // 4. Update Visuals with silky-smooth quaternion slerp (zero rotation snap!)
    this.group.position.copy(this.pos);
    if (this.launchTimer <= 0) {
      this.lookMatrix.lookAt(playerPos, this.pos, this.upVec);
      this.targetQuat.setFromRotationMatrix(this.lookMatrix);
      this.group.quaternion.slerp(this.targetQuat, 1 - Math.exp(-8.5 * dt));

      const rotDamp = 1 - Math.exp(-7.5 * dt);
      this.bodyMesh.rotation.x = THREE.MathUtils.lerp(this.bodyMesh.rotation.x, 0, rotDamp);
      this.bodyMesh.rotation.y = THREE.MathUtils.lerp(this.bodyMesh.rotation.y, 0, rotDamp);
      this.bodyMesh.rotation.z += dt * (0.45 + this.phase * 0.28);
    }
    this.bodyMat.emissive.setHex(
      this.hurtFlash > 0 ? 0xffbb77 : this.phase === 3 ? 0x5c1808 : 0x2a1408
    );

    const toPlayerDir = playerPos.clone().sub(this.pos).normalize();
    this.mainSigil.update(dt);
    this.mainSigil.mesh.position.copy(this.pos).addScaledVector(toPlayerDir, 3.3);
    this.mainSigil.mesh.lookAt(playerPos);

    this.outerSigil.update(dt);
    this.outerSigil.mesh.position.copy(this.pos).addScaledVector(toPlayerDir, 2.2);
    this.outerSigil.mesh.lookAt(playerPos);

    this.trail.addPoint(this.pos);
    this.trail.update(dt, cameraPos);
  }

  private enterPhase(next: 2 | 3): void {
    this.phase = next;
    this.attackMode = 'idle';
    this.attackTimer = 0.75;
    this.telegraphLine.visible = false;
    this.isTelegraphingBigAttack = false;

    this.explosions.spawn(this.pos, next === 3 ? 11.5 : 8.0, 0.9, 'energy_clash');
    this.audio.playExplosion(1.45);
    this.hooks.onImpactFrame('halftone', 0.11, this.pos);
    this.hooks.onHitstop(0.085);
    this.hooks.onCameraShake(1.45);
    this.hooks.onFlash(0.42);

    if (next === 2) {
      this.stateLabel = 'SIX-CIRCLE FUNNEL STORM';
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
    const toPlayer = playerPos.clone().sub(this.pos);
    const dist = Math.max(1, toPlayer.length());

    if (this.attackMode === 'idle') {
      this.isTelegraphingBigAttack = false;
      this.telegraphLine.visible = false;
      this.mainSigil.setCharge(0.25);
      const scaleSmooth = 1 - Math.exp(-7 * dt);
      this.mainSigil.mesh.scale.lerp(new THREE.Vector3(1, 1, 1), scaleSmooth);

      this.attackTimer -= dt;
      if (this.attackTimer <= 0) {
        const choices: BossAttackMode[] = [
          'barrage',
          'curved_homing_volley',
          'funnel_beam_salvo',
          'beam_charge',
          'heavy_orb_charge',
        ];
        // Avoid repeating the same attack twice in a row for rich variety!
        const pool = choices.filter((m) => m !== this.lastAttack);
        const pick = pool[Math.floor(Math.random() * pool.length)];
        this.lastAttack = pick;

        if (pick === 'barrage') {
          this.startBarrage(this.phase === 1 ? 14 : this.phase === 2 ? 18 : 22);
        } else if (pick === 'curved_homing_volley') {
          this.startCurvedHomingVolley(this.phase === 1 ? 8 : this.phase === 2 ? 11 : 14);
        } else if (pick === 'funnel_beam_salvo') {
          this.startFunnelBeamSalvo(this.phase === 1 ? 4 : this.phase === 2 ? 6 : 8);
        } else if (pick === 'beam_charge') {
          this.startBeamCharge(this.phase === 3);
        } else {
          this.startHeavyOrbCharge();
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

        this.projectiles.spawnBolt({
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

        this.projectiles.spawnBolt({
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
            this.projectiles.spawnBeam({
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
            this.projectiles.spawnBolt({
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
          this.projectiles.spawnBolt({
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
          this.projectiles.spawnBeam({
            team: 'boss',
            origin: sigilCenter,
            direction: dir,
            maxLength: 360,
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

  private updateFunnels(dt: number, playerPos: THREE.Vector3, playerVel: THREE.Vector3): void {
    const smoothPos = 1 - Math.exp(-7.5 * dt);
    for (let i = 0; i < this.funnels.length; i++) {
      const f = this.funnels[i];
      if (!f.active) continue;

      f.angle += dt * (1.28 + (this.phase - 1) * 0.25);
      const desired = new THREE.Vector3(
        this.pos.x + Math.cos(f.angle) * f.orbitRadius,
        this.pos.y + f.heightOffset + Math.sin(f.angle * 2) * 2.1,
        this.pos.z + Math.sin(f.angle) * f.orbitRadius
      );
      f.mesh.position.lerp(desired, smoothPos);
      f.mesh.rotation.y += dt * 4.0;
      f.mesh.rotation.x += dt * 2.4;

      // Floating glowing magic portal circle & glowing tether back to Boss (reference.mp4 f88-f108!)
      f.sigil.update(dt);
      f.sigil.mesh.position.copy(f.mesh.position);
      f.sigil.mesh.lookAt(playerPos);

      const posAttr = f.tether.geometry.attributes.position as THREE.BufferAttribute;
      posAttr.setXYZ(0, this.pos.x, this.pos.y, this.pos.z);
      posAttr.setXYZ(1, f.mesh.position.x, f.mesh.position.y, f.mesh.position.z);
      posAttr.needsUpdate = true;

      f.fireTimer -= dt;
      f.beamCooldown -= dt;

      if (f.kind === 'blue_beam' && f.beamCooldown <= 0 && this.attackMode !== 'funnel_beam_salvo') {
        const predicted = playerPos.clone().addScaledVector(playerVel, 0.2);
        const dir = predicted.sub(f.mesh.position).normalize();
        this.projectiles.spawnBeam({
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

        this.projectiles.spawnBolt({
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

  private processIncomingHits(dt: number, playerPos: THREE.Vector3): void {
    const canBossDefend = this.launchTimer <= 0 && this.shieldCooldown <= 0 && this.attackMode === 'idle';

    // 1. Player Bolts
    for (let i = this.projectiles.bolts.length - 1; i >= 0; i--) {
      const b = this.projectiles.bolts[i];
      if (!b.active || b.team !== 'player' || b.dispersed) continue;

      const nextPos = b.pos.clone().addScaledVector(b.vel, dt);

      if (canBossDefend) {
        this.hexShields.planDefenseForThreat(this.pos, b.id, b.pos, b.vel, 'boss', 0xffd066);
      }

      const bossShieldHit = this.hexShields.interceptBolt(b.pos, nextPos, b.radius, 'boss');
      if (bossShieldHit) {
        this.projectiles.absorbBoltOnShield(b, bossShieldHit.point, bossShieldHit.normal);
        this.audio.playHexDeflect(false);
        this.shieldCooldown = 0.72;
        continue;
      }

      const dist = b.pos.distanceTo(this.pos);
      if (dist < this.radius + b.radius + 1.2) {
        const hitDir = b.vel.clone().normalize();
        this.applyDamage(b.damage, false);
        this.staggerMeter += 16;
        this.vel.addScaledVector(hitDir, 24);

        if (this.staggerMeter >= 52 && this.launchTimer <= 0) {
          this.staggerMeter = 0;
          this.hooks.onImpactFrame('silhouette', 0.145, this.pos);
          this.hooks.onHitstop(0.125);
          this.launchBoss(hitDir.multiplyScalar(155).add(new THREE.Vector3(0, 14, 0)), 1.35, true);
        }

        this.explosions.spawn(b.pos, 2.4, 0.42);
        this.audio.playExplosion(0.45);
        this.projectiles.removeBoltAt(i);
      }
    }

    // 2. Player Giant Charged Beams -> Hit-pause freeze + Impact Frame + INSTANT VIOLENT SNAP-LAUNCH!
    for (const bm of this.projectiles.beams) {
      if (!bm.active || bm.team !== 'player' || bm.inClash) continue;
      const toB = this.pos.clone().sub(bm.origin);
      const proj = THREE.MathUtils.clamp(toB.dot(bm.dir), 0, bm.length);
      const closest = bm.origin.clone().addScaledVector(bm.dir, proj);
      if (closest.distanceTo(this.pos) < bm.radius + this.radius + 0.8) {
        if (this.beamDamageTick <= 0) {
          this.applyDamage(bm.damagePerSecond * 0.16, true);
          this.beamDamageTick = 0.085;
          if (!bm.hasTriggeredImpact) {
            bm.hasTriggeredImpact = true;
            this.explosions.spawn(this.pos, 10.5, 0.92, 'energy_clash');
            this.hooks.onImpactFrame('halftone', 0.17, this.pos);
            this.hooks.onHitstop(0.145);
            this.hooks.onCameraShake(1.7);
            const away = this.pos.clone().sub(playerPos).normalize();
            this.launchBoss(away.multiplyScalar(bm.knockbackForce).add(new THREE.Vector3(0, 14, 0)), 1.55, true);
          }
        }
      }
    }
  }

  private launchBoss(
    launchVelocity: THREE.Vector3,
    duration: number,
    waitForHitstop = false
  ): void {
    this.launchTimer = Math.max(this.launchTimer, duration);
    this.hasSlammedThisLaunch = false;
    this.attackMode = 'idle';
    this.attackTimer = 0.9;
    this.telegraphLine.visible = false;
    this.isTelegraphingBigAttack = false;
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

  private applyDamage(amount: number, heavy: boolean): void {
    this.hp = Math.max(0, this.hp - amount);
    this.hurtFlash = 0.14;
    if (heavy) {
      this.hooks.onCameraShake(0.55);
    }

    if (this.hp <= 0) {
      this.explosions.spawn(this.pos, 14.5, 1.35);
      this.destruction.spawnCrater(
        new THREE.Vector3(this.pos.x, 0, this.pos.z),
        new THREE.Vector3(0, 1, 0),
        9.5
      );
      this.audio.playExplosion(2.0);
      this.audio.playImpactFrameSnap();
      this.hooks.onImpactFrame('halftone', 0.16, this.pos);
      this.hooks.onHitstop(0.12);
      this.hooks.onCameraShake(2.2);
      this.hooks.onFlash(0.65);
    }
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
      this.explosions.spawn(this.pos, 15.5, 1.15, 'energy_clash');
      this.hooks.onImpactFrame('halftone', 0.185, this.pos);
      this.hooks.onHitstop(0.16);
      this.hooks.onCameraShake(2.2);
      this.hooks.onFlash(0.5);
      this.applyDamage(185, true);
      if (this.hp > 0) {
        this.launchBoss(away.multiplyScalar(195).add(new THREE.Vector3(0, 18, 0)), 1.7, true);
      }
    } else if (outcome === 'draw') {
      this.vel.copy(away).multiplyScalar(55).add(new THREE.Vector3(0, 8, 0));
      this.attackMode = 'idle';
      this.attackTimer = 0.8;
    } else {
      this.vel.copy(away).multiplyScalar(20);
      this.attackMode = 'idle';
      this.attackTimer = 0.7;
    }
  }
}
