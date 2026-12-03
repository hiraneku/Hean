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

type BossAttackMode = 'idle' | 'barrage' | 'homing_volley' | 'heavy_orb_charge' | 'beam_charge';

interface FunnelOrb {
  mesh: THREE.Mesh;
  sigil: ArcaneSigil;
  tether: THREE.Line;
  angle: number;
  orbitRadius: number;
  heightOffset: number;
  fireTimer: number;
  active: boolean;
}

export interface BossCombatHooks {
  onCameraShake: (amount: number) => void;
  onImpactFrame: (style: 'halftone' | 'silhouette', duration: number, worldPos: THREE.Vector3) => void;
  onHitstop: (duration: number) => void;
  onFlash: (amount: number) => void;
}

export class BossAI {
  public readonly pos = new THREE.Vector3(0, 26, -34);
  public readonly vel = new THREE.Vector3();
  public readonly radius = 3.2;

  public hp = 2400;
  public readonly maxHp = 2400;
  public phase: 1 | 2 | 3 = 1;
  public stateLabel = 'ARCANE SKIRMISH';
  public isTelegraphingBigAttack = false;

  // Waypoint & attack AI timers
  private targetPos = new THREE.Vector3(0, 26, -34);
  private repositionTimer = 2.0;
  private attackMode: BossAttackMode = 'idle';
  private attackTimer = 1.4;
  private subTimer = 0;
  private shotsRemaining = 0;
  private beamAimPoint = new THREE.Vector3();
  private hurtFlash = 0;
  private shieldCooldown = 0;
  private beamDamageTick = 0;

  // Boss Knockback / Launch ("Terhempas") State + Queued Snap-Launch after Hitstop Freeze!
  private launchTimer = 0;
  private staggerMeter = 0;
  private hasSlammedThisLaunch = false;
  private tumbleSpin = new THREE.Vector3();
  private pendingLaunchVel: THREE.Vector3 | null = null;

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
    new THREE.Vector3(0, 38, -56),
    new THREE.Vector3(-56, 36, -34),
    new THREE.Vector3(58, 46, -52),
    new THREE.Vector3(0, 56, -98),
    new THREE.Vector3(-72, 34, 18),
    new THREE.Vector3(74, 38, 16),
    new THREE.Vector3(0, 44, -18),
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

    this.mainSigil = new ArcaneSigil('gold', 5.2);
    scene.add(this.mainSigil.mesh);

    this.outerSigil = new ArcaneSigil('crimson', 9.0);
    this.outerSigil.setOpacity(0);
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

    const funnelGeo = new THREE.OctahedronGeometry(0.95, 0);
    for (let i = 0; i < 4; i++) {
      const isViolet = i % 2 === 0;
      const fMat = new THREE.MeshStandardMaterial({
        color: isViolet ? 0x9b5cff : 0x3ec8ff,
        emissive: isViolet ? 0x6b28dd : 0x1d7eff,
        emissiveIntensity: 1.5,
        roughness: 0.22,
      });
      const mesh = new THREE.Mesh(funnelGeo, fMat);
      mesh.visible = false;
      scene.add(mesh);

      // Floating glowing magic portal circle on each Funnel (reference.mp4 f88-f100!)
      const sigil = new ArcaneSigil(isViolet ? 'violet' : 'cyan', 2.4);
      sigil.setOpacity(0.92);
      sigil.setCharge(0.5);
      sigil.mesh.visible = false;
      scene.add(sigil.mesh);

      // Fiery red-orange arcane tether linking Boss to each floating Funnel portal (reference.mp4 f88-f104!)
      const tetherGeo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()]);
      const tetherMat = new THREE.LineBasicMaterial({
        color: 0xff5a2a,
        transparent: true,
        opacity: 0.65,
      });
      const tether = new THREE.Line(tetherGeo, tetherMat);
      tether.visible = false;
      scene.add(tether);

      this.funnels.push({
        mesh,
        sigil,
        tether,
        angle: (i / 4) * Math.PI * 2,
        orbitRadius: 11.5 + (i % 2) * 4.5,
        heightOffset: (i % 2 === 0 ? 1 : -1) * 3.4,
        fireTimer: 1.0 + i * 0.45,
        active: false,
      });
    }
  }

  public reset(): void {
    this.pos.set(0, 38, -56);
    this.vel.set(0, 0, 0);
    this.targetPos.copy(this.pos);
    this.hp = this.maxHp;
    this.phase = 1;
    this.stateLabel = 'ARCANE SKIRMISH';
    this.attackMode = 'idle';
    this.attackTimer = 1.1;
    this.subTimer = 0;
    this.shotsRemaining = 0;
    this.repositionTimer = 2.6;
    this.isTelegraphingBigAttack = false;
    this.hurtFlash = 0;
    this.shieldCooldown = 0;
    this.launchTimer = 0;
    this.staggerMeter = 0;
    this.hasSlammedThisLaunch = false;
    this.pendingLaunchVel = null;
    this.telegraphLine.visible = false;
    this.outerSigil.setOpacity(0);
    this.mainSigil.setPalette('gold');
    this.mainSigil.setCharge(0.2);
    this.mainSigil.mesh.scale.setScalar(1);
    this.trail.clear();
    this.group.visible = true;
    this.mainSigil.setOpacity(1.0);
    this.mainSigil.mesh.visible = true;
    for (const f of this.funnels) {
      f.active = false;
      f.mesh.visible = false;
      f.sigil.mesh.visible = false;
      f.tether.visible = false;
    }
    this.syncIdleVisuals(0.016, new THREE.Vector3(0, 6.5, 48));
  }

  public syncIdleVisuals(dt: number, lookAtPos: THREE.Vector3): void {
    if (this.hp <= 0) return;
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

    this.hurtFlash = Math.max(0, this.hurtFlash - dt);
    this.shieldCooldown = Math.max(0, this.shieldCooldown - dt);
    this.beamDamageTick = Math.max(0, this.beamDamageTick - dt);
    this.staggerMeter = Math.max(0, this.staggerMeter - 8 * dt);

    // 1. Check incoming player projectiles & beams
    this.processIncomingHits(dt, playerPos);
    if (this.hp <= 0) return;

    // 2. Phase Transitions
    const hpRatio = this.hp / this.maxHp;
    if (this.phase === 1 && hpRatio <= 0.65) {
      this.enterPhase(2);
    } else if (this.phase === 2 && hpRatio <= 0.32) {
      this.enterPhase(3);
    }

    // 3. Movement: LAUNCHED ("Terhempas" flying into monoliths/ground!) vs Normal Hover AI
    if (this.launchTimer > 0) {
      this.launchTimer = Math.max(0, this.launchTimer - dt);
      this.stateLabel = 'STAGGERED / LAUNCHED!';
      this.telegraphLine.visible = false;
      this.isTelegraphingBigAttack = false;

      // Gravity + ultra-low air drag while Boss rockets violently across the big arena!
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
          this.destruction.spawnCrater(craterPos, hitNormal, craterRad);
          this.explosions.spawn(craterPos, 9.5, 0.85);
          this.audio.playExplosion(1.65);
          this.hooks.onCameraShake(1.65);
          this.hooks.onImpactFrame('halftone', 0.11, craterPos);
          this.hooks.onHitstop(0.07);
          this.vel.copy(velBefore.reflect(hitNormal).multiplyScalar(0.36));
        }
      }

      if (this.pos.y < 8.5 && this.vel.length() > 16) {
        this.destruction.spawnSkimDebris(this.pos, this.vel, 1.75);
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
          this.targetPos.y += 8;
        }
        this.repositionTimer = this.phase === 3 ? 3.2 : 4.6;
      }

      const hoverOffset = Math.sin(performance.now() * 0.0022) * 1.6;
      const desired = this.targetPos.clone();
      desired.y += hoverOffset;

      const toTarget = desired.sub(this.pos);
      this.vel.lerp(toTarget.multiplyScalar(2.4), Math.min(1, dt * 3.5));
      if (this.vel.length() > 38) this.vel.setLength(38);
      this.pos.addScaledVector(this.vel, dt);
      this.world.resolveSphereCollision(this.pos, this.vel, this.radius);

      this.updateAttacks(dt, playerPos, playerVel);
      this.updateFunnels(dt, playerPos);
    } else {
      this.telegraphLine.visible = false;
      this.isTelegraphingBigAttack = false;
      this.stateLabel = 'STANDBY (SANDBOX)';
    }

    // 4. Update Visuals
    this.group.position.copy(this.pos);
    if (this.launchTimer <= 0) {
      this.group.lookAt(playerPos);
      this.bodyMesh.rotation.x = THREE.MathUtils.lerp(this.bodyMesh.rotation.x, 0, Math.min(1, dt * 6));
      this.bodyMesh.rotation.y = THREE.MathUtils.lerp(this.bodyMesh.rotation.y, 0, Math.min(1, dt * 6));
      this.bodyMesh.rotation.z += dt * (0.45 + this.phase * 0.3);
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
    this.attackTimer = 0.85;
    this.telegraphLine.visible = false;
    this.isTelegraphingBigAttack = false;

    this.explosions.spawn(this.pos, next === 3 ? 11.0 : 7.5, 0.9);
    this.audio.playExplosion(1.4);
    this.hooks.onImpactFrame('halftone', 0.11, this.pos);
    this.hooks.onHitstop(0.085);
    this.hooks.onCameraShake(1.45);
    this.hooks.onFlash(0.42);

    if (next === 2) {
      this.stateLabel = 'FUNNEL ASSAULT';
      for (const f of this.funnels) {
        f.active = true;
        f.mesh.visible = true;
        f.sigil.mesh.visible = true;
        f.tether.visible = true;
      }
    } else {
      this.stateLabel = 'CATACLYSM OVERDRIVE';
      this.mainSigil.setPalette('crimson');
      this.outerSigil.setOpacity(0.88);
      this.outerSigil.setCharge(0.85);
    }
  }

  private updateAttacks(dt: number, playerPos: THREE.Vector3, playerVel: THREE.Vector3): void {
    const toPlayer = playerPos.clone().sub(this.pos);
    const dist = Math.max(1, toPlayer.length());

    if (this.attackMode === 'idle') {
      this.isTelegraphingBigAttack = false;
      this.telegraphLine.visible = false;
      this.mainSigil.setCharge(0.2);
      this.mainSigil.mesh.scale.lerp(new THREE.Vector3(1, 1, 1), Math.min(1, dt * 6));

      this.attackTimer -= dt;
      if (this.attackTimer <= 0) {
        const roll = Math.random();
        if (this.phase === 1) {
          if (roll < 0.58) this.startBarrage(14);
          else this.startHeavyOrbCharge();
        } else if (this.phase === 2) {
          if (roll < 0.36) this.startBarrage(18);
          else if (roll < 0.62) this.startHomingVolley(7);
          else if (roll < 0.82) this.startHeavyOrbCharge();
          else this.startBeamCharge(false);
        } else {
          if (roll < 0.30) this.startBarrage(22);
          else if (roll < 0.52) this.startHomingVolley(9);
          else if (roll < 0.78) this.startHeavyOrbCharge();
          else this.startBeamCharge(true);
        }
      }
      return;
    }

    if (this.attackMode === 'barrage') {
      this.subTimer -= dt;
      this.mainSigil.setCharge(0.55);
      if (this.subTimer <= 0 && this.shotsRemaining > 0) {
        // Fan shots cleanly across player's intercept cone -> produces non-stacking spaced Hex Shields like reference2.mp4!
        const leadTime = Math.min(0.6, dist / 95);
        const predicted = playerPos.clone().addScaledVector(playerVel, leadTime * 0.4);
        const spawnOff = new THREE.Vector3(
          (Math.random() - 0.5) * 8.0,
          (Math.random() - 0.5) * 6.5,
          (Math.random() - 0.5) * 3.0
        );
        const origin = this.pos.clone().add(spawnOff);
        // Smart volley spread: ~70% aimed cleanly into player's defense dome (spawning crisp multi-panel hex shields),
        // ~30% aimed slightly wider so stray bolts dramatically whiz past like reference2.mp4!
        const wideMiss = Math.random() < 0.28;
        const spreadXZ = wideMiss ? 26.0 : 12.5;
        const spreadY = wideMiss ? 18.0 : 9.2;
        const aimOffset = new THREE.Vector3(
          (Math.random() - 0.5) * spreadXZ,
          (Math.random() - 0.5) * spreadY,
          (Math.random() - 0.5) * 4.0
        );
        const dir = predicted.add(aimOffset).sub(origin).normalize();

        this.projectiles.spawnBolt({
          team: 'boss',
          origin,
          direction: dir,
          speed: this.phase === 3 ? 132 : 112,
          damage: 9,
          knockbackForce: 118,
          radius: 0.78,
          homingStrength: 0.35,
          explosiveScale: 1.8,
          withTrail: true,
        });
        this.audio.playMagicBolt(true);
        this.shotsRemaining--;
        this.subTimer = this.phase === 3 ? 0.085 : 0.115;
      }

      if (this.shotsRemaining <= 0) {
        this.attackMode = 'idle';
        this.attackTimer = this.phase === 3 ? 0.95 : 1.4;
      }
      return;
    }

    if (this.attackMode === 'homing_volley') {
      this.subTimer -= dt;
      this.mainSigil.setCharge(0.7);
      if (this.subTimer <= 0 && this.shotsRemaining > 0) {
        const ang = (this.shotsRemaining / 8) * Math.PI * 2;
        const sideLaunch = new THREE.Vector3(Math.cos(ang), 0.35 + Math.sin(ang) * 0.5, Math.sin(ang)).normalize();
        const origin = this.pos.clone().addScaledVector(sideLaunch, 4.5);
        this.projectiles.spawnBolt({
          team: 'boss',
          origin,
          direction: sideLaunch.lerp(toPlayer.clone().normalize(), 0.35).normalize(),
          speed: 74,
          damage: 11,
          knockbackForce: 62,
          radius: 0.85,
          homingStrength: 3.1,
          explosiveScale: 2.1,
          withTrail: true,
          colorCore: 0xfff0d4,
          colorGlow: 0xff3c7a,
        });
        this.audio.playMagicBolt(true);
        this.shotsRemaining--;
        this.subTimer = 0.15;
      }
      if (this.shotsRemaining <= 0) {
        this.attackMode = 'idle';
        this.attackTimer = 1.3;
      }
      return;
    }

    if (this.attackMode === 'heavy_orb_charge' || this.attackMode === 'beam_charge') {
      const isOrb = this.attackMode === 'heavy_orb_charge';
      const massive = this.phase === 3 || isOrb;
      const totalDur = isOrb ? 1.2 : massive ? 1.3 : 1.05;
      this.attackTimer -= dt;
      const charge = THREE.MathUtils.clamp(1 - this.attackTimer / totalDur, 0, 1);

      this.isTelegraphingBigAttack = true;
      this.mainSigil.setCharge(charge);
      this.mainSigil.mesh.scale.setScalar(1.0 + charge * (isOrb ? 1.25 : 1.4));

      if (charge < 0.75) {
        this.beamAimPoint.lerp(playerPos, Math.min(1, dt * 8.5));
      }

      const sigilCenter = this.pos.clone().addScaledVector(this.beamAimPoint.clone().sub(this.pos).normalize(), 3.6);
      this.telegraphLine.visible = true;
      const posAttr = this.telegraphLine.geometry.attributes.position as THREE.BufferAttribute;
      posAttr.setXYZ(0, sigilCenter.x, sigilCenter.y, sigilCenter.z);
      const farPt = sigilCenter.clone().addScaledVector(this.beamAimPoint.clone().sub(sigilCenter).normalize(), 180);
      posAttr.setXYZ(1, farPt.x, farPt.y, farPt.z);
      posAttr.needsUpdate = true;
      this.telegraphMat.color.setHex(charge > 0.75 ? 0xff2a14 : 0xffbe3b);

      if (this.attackTimer <= 0) {
        const dir = this.beamAimPoint.clone().sub(sigilCenter).normalize();
        if (isOrb) {
          // Blazing Colossal Glowing Golden Cataclysm Blast Orb (reference2.mp4 @ 10.01s -> 11.63s!)
          this.projectiles.spawnBolt({
            team: 'boss',
            origin: sigilCenter,
            direction: dir,
            speed: 175,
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
            radius: massive ? 3.5 : 2.1,
            duration: massive ? 0.95 : 0.62,
            damagePerSecond: massive ? 58 : 36,
            knockbackForce: massive ? 205 : 155,
            massive,
            colorCore: 0xfff8dc,
            colorOuter: massive ? 0xff3b14 : 0xff7b1a,
          });
        }
        this.hooks.onCameraShake(massive ? 1.25 : 0.75);
        this.telegraphLine.visible = false;
        this.isTelegraphingBigAttack = false;
        this.attackMode = 'idle';
        this.attackTimer = 1.5;
      }
    }
  }

  private startBarrage(count: number): void {
    this.attackMode = 'barrage';
    this.shotsRemaining = count;
    this.subTimer = 0.05;
    this.stateLabel = 'ZOLTRAAK BARRAGE';
  }

  private startHomingVolley(count: number): void {
    this.attackMode = 'homing_volley';
    this.shotsRemaining = count;
    this.subTimer = 0.08;
    this.stateLabel = 'HOMING ARCANA';
  }

  private startHeavyOrbCharge(): void {
    this.attackMode = 'heavy_orb_charge';
    this.attackTimer = 1.2;
    this.beamAimPoint.copy(this.pos).add(new THREE.Vector3(0, -10, 40));
    this.audio.playBeamCharge();
    this.stateLabel = 'CATACLYSM BLAST!';
  }

  private startBeamCharge(massive: boolean): void {
    this.attackMode = 'beam_charge';
    this.attackTimer = massive ? 1.3 : 1.05;
    this.beamAimPoint.copy(this.pos).add(new THREE.Vector3(0, -10, 40));
    this.audio.playBeamCharge();
    this.stateLabel = massive ? 'CATACLYSM BEAM!' : 'CHARGING ZOLTRAAK';
  }

  private updateFunnels(dt: number, playerPos: THREE.Vector3): void {
    for (let i = 0; i < this.funnels.length; i++) {
      const f = this.funnels[i];
      if (!f.active) continue;
      f.angle += dt * (1.25 + (this.phase === 3 ? 0.5 : 0));
      const desired = new THREE.Vector3(
        this.pos.x + Math.cos(f.angle) * f.orbitRadius,
        this.pos.y + f.heightOffset + Math.sin(f.angle * 2) * 2.0,
        this.pos.z + Math.sin(f.angle) * f.orbitRadius
      );
      f.mesh.position.lerp(desired, Math.min(1, dt * 6));
      f.mesh.rotation.y += dt * 4;
      f.mesh.rotation.x += dt * 2.5;

      // Update floating funnel portal sigil & glowing arcane tether back to Boss (reference.mp4 f88-f104!)
      f.sigil.update(dt);
      f.sigil.mesh.position.copy(f.mesh.position);
      f.sigil.mesh.lookAt(playerPos);

      const posAttr = f.tether.geometry.attributes.position as THREE.BufferAttribute;
      posAttr.setXYZ(0, this.pos.x, this.pos.y, this.pos.z);
      posAttr.setXYZ(1, f.mesh.position.x, f.mesh.position.y, f.mesh.position.z);
      posAttr.needsUpdate = true;

      f.fireTimer -= dt;
      if (f.fireTimer <= 0) {
        const dir = playerPos.clone().sub(f.mesh.position).normalize();
        this.projectiles.spawnBolt({
          team: 'boss',
          origin: f.mesh.position.clone(),
          direction: dir,
          speed: 78,
          damage: 7,
          knockbackForce: 48,
          radius: 0.56,
          homingStrength: 0.6,
          explosiveScale: 1.3,
          withTrail: true,
          colorCore: 0xf4e8ff,
          colorGlow: i % 2 === 0 ? 0x9b5cff : 0x3fa8ff,
        });
        f.fireTimer = this.phase === 3 ? 1.35 : 2.1 + Math.random() * 0.6;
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

      // Smart adaptive Boss Hex Shield (golden honeycomb panel) — only blocks shots hitting the actual panel!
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
        // Direct hit on Boss! Accumulate stagger -> Hit-pause freeze + 4-stage Impact Frame + Instant 155 m/s Snap-Launch!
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
      if (!bm.active || bm.team !== 'player') continue;
      const toB = this.pos.clone().sub(bm.origin);
      const proj = THREE.MathUtils.clamp(toB.dot(bm.dir), 0, bm.length);
      const closest = bm.origin.clone().addScaledVector(bm.dir, proj);
      if (closest.distanceTo(this.pos) < bm.radius + this.radius + 0.8) {
        if (this.beamDamageTick <= 0) {
          this.applyDamage(bm.damagePerSecond * 0.16, true);
          this.beamDamageTick = 0.085;
          if (!bm.hasTriggeredImpact) {
            bm.hasTriggeredImpact = true;
            this.explosions.spawn(this.pos, 10.5, 0.92);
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
}
