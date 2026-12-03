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

type BossAttackMode = 'idle' | 'barrage' | 'homing_volley' | 'beam_charge' | 'cataclysm_charge';

interface FunnelOrb {
  mesh: THREE.Mesh;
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

  public hp = 650;
  public readonly maxHp = 650;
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
    new THREE.Vector3(0, 28, -36),
    new THREE.Vector3(-32, 26, -24),
    new THREE.Vector3(34, 34, -36),
    new THREE.Vector3(0, 38, -58),
    new THREE.Vector3(-42, 24, 6),
    new THREE.Vector3(44, 26, 8),
    new THREE.Vector3(0, 34, -12),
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

    // Hovering dark arcane boss monolith (matches the ominous floating sigil cube in reference.mp4 & reference2.mp4!)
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

    // Ornate glowing golden front sigil + outer overdrive sigil
    this.mainSigil = new ArcaneSigil('gold', 5.2);
    scene.add(this.mainSigil.mesh);

    this.outerSigil = new ArcaneSigil('crimson', 9.0);
    this.outerSigil.setOpacity(0);
    scene.add(this.outerSigil.mesh);

    this.trail = new RibbonTrail(scene, {
      maxPoints: 28,
      width: 0.55,
      maxAge: 0.55,
      color: 0xff9b3d,
      minSpacing: 0.9,
    });

    // Crisp laser sightline telegraph during Giant Beam charge
    const lineGeo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3(0, 0, -1)]);
    this.telegraphMat = new THREE.LineBasicMaterial({
      color: 0xffaa33,
      transparent: true,
      opacity: 0.85,
    });
    this.telegraphLine = new THREE.Line(lineGeo, this.telegraphMat);
    this.telegraphLine.visible = false;
    scene.add(this.telegraphLine);

    // 4 Orbiting Violet/Blue Arcane Funnel Orbs (seen flanking in reference.mp4 @ 4.40s!)
    const funnelGeo = new THREE.OctahedronGeometry(0.95, 0);
    for (let i = 0; i < 4; i++) {
      const fMat = new THREE.MeshStandardMaterial({
        color: i % 2 === 0 ? 0x8b4dff : 0x3f88ff,
        emissive: i % 2 === 0 ? 0x6224cc : 0x1b52cc,
        emissiveIntensity: 1.4,
        roughness: 0.25,
      });
      const mesh = new THREE.Mesh(funnelGeo, fMat);
      mesh.visible = false;
      scene.add(mesh);
      this.funnels.push({
        mesh,
        angle: (i / 4) * Math.PI * 2,
        orbitRadius: 9.5 + (i % 2) * 3.5,
        heightOffset: (i % 2 === 0 ? 1 : -1) * 2.8,
        fireTimer: 1.0 + i * 0.45,
        active: false,
      });
    }
  }

  public reset(): void {
    this.pos.set(0, 26, -34);
    this.vel.set(0, 0, 0);
    this.targetPos.copy(this.pos);
    this.hp = this.maxHp;
    this.phase = 1;
    this.stateLabel = 'ARCANE SKIRMISH';
    this.attackMode = 'idle';
    this.attackTimer = 1.2;
    this.subTimer = 0;
    this.shotsRemaining = 0;
    this.repositionTimer = 2.6;
    this.isTelegraphingBigAttack = false;
    this.hurtFlash = 0;
    this.shieldCooldown = 0;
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
      for (const f of this.funnels) f.mesh.visible = false;
      return;
    }

    this.hurtFlash = Math.max(0, this.hurtFlash - dt);
    this.shieldCooldown = Math.max(0, this.shieldCooldown - dt);
    this.beamDamageTick = Math.max(0, this.beamDamageTick - dt);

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

    // 3. Smooth Aerial Positioning & Hover
    if (sandbox.bossActive) {
      this.repositionTimer -= dt;
      if (this.repositionTimer <= 0 && this.attackMode !== 'beam_charge' && this.attackMode !== 'cataclysm_charge') {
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
    }

    // 4. Attack Pattern State Machine
    if (sandbox.bossActive) {
      this.updateAttacks(dt, playerPos, playerVel);
      this.updateFunnels(dt, playerPos);
    } else {
      this.telegraphLine.visible = false;
      this.isTelegraphingBigAttack = false;
      this.stateLabel = 'STANDBY (SANDBOX)';
    }

    // 5. Update Visuals
    this.group.position.copy(this.pos);
    this.group.lookAt(playerPos);
    this.bodyMesh.rotation.z += dt * (0.45 + this.phase * 0.3);
    this.bodyMat.emissive.setHex(this.hurtFlash > 0 ? 0xffaa66 : this.phase === 3 ? 0x5c1808 : 0x2a1408);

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
          if (roll < 0.68) this.startBarrage(12);
          else this.startBeamCharge(false);
        } else if (this.phase === 2) {
          if (roll < 0.42) this.startBarrage(16);
          else if (roll < 0.72) this.startHomingVolley(7);
          else this.startBeamCharge(false);
        } else {
          if (roll < 0.34) this.startBarrage(22);
          else if (roll < 0.62) this.startHomingVolley(9);
          else this.startBeamCharge(true);
        }
      }
      return;
    }

    if (this.attackMode === 'barrage') {
      this.subTimer -= dt;
      this.mainSigil.setCharge(0.55);
      if (this.subTimer <= 0 && this.shotsRemaining > 0) {
        // Lead target slightly with stylized spread -> creates iconic Hex Shield auto-deflect firework cascades!
        const leadTime = Math.min(0.65, dist / 95);
        const predicted = playerPos.clone().addScaledVector(playerVel, leadTime * 0.45);
        const spawnOff = new THREE.Vector3(
          (Math.random() - 0.5) * 6.0,
          (Math.random() - 0.5) * 4.5,
          (Math.random() - 0.5) * 3.0
        );
        const origin = this.pos.clone().add(spawnOff);
        const dir = predicted.sub(origin).normalize();
        dir.x += (Math.random() - 0.5) * 0.065;
        dir.y += (Math.random() - 0.5) * 0.055;
        dir.z += (Math.random() - 0.5) * 0.065;
        dir.normalize();

        this.projectiles.spawnBolt({
          team: 'boss',
          origin,
          direction: dir,
          speed: this.phase === 3 ? 102 : 86,
          damage: 9,
          radius: 0.72,
          homingStrength: 0.4,
          explosiveScale: 1.5,
          withTrail: true,
        });
        this.audio.playMagicBolt(true);
        this.shotsRemaining--;
        this.subTimer = this.phase === 3 ? 0.075 : 0.105;
      }

      if (this.shotsRemaining <= 0) {
        this.attackMode = 'idle';
        this.attackTimer = this.phase === 3 ? 0.95 : 1.45;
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
          radius: 0.85,
          homingStrength: 3.1,
          explosiveScale: 2.1,
          withTrail: true,
          colorCore: 0xfff0d4,
          colorGlow: 0xff3c7a,
        });
        this.audio.playMagicBolt(true);
        this.shotsRemaining--;
        this.subTimer = 0.14;
      }
      if (this.shotsRemaining <= 0) {
        this.attackMode = 'idle';
        this.attackTimer = 1.3;
      }
      return;
    }

    if (this.attackMode === 'beam_charge' || this.attackMode === 'cataclysm_charge') {
      const massive = this.attackMode === 'cataclysm_charge';
      const totalDur = massive ? 1.35 : 1.05;
      this.attackTimer -= dt;
      const charge = THREE.MathUtils.clamp(1 - this.attackTimer / totalDur, 0, 1);

      this.isTelegraphingBigAttack = true;
      this.mainSigil.setCharge(charge);
      const targetScale = massive ? 1.0 + charge * 1.45 : 1.0 + charge * 0.75;
      this.mainSigil.mesh.scale.setScalar(targetScale);

      // Track player during first 72% of charge, then lock aim so skilled players can Air-Dash dodge!
      if (charge < 0.72) {
        this.beamAimPoint.lerp(playerPos, Math.min(1, dt * 8));
      }

      // Draw crisp telegraph sightline
      const sigilCenter = this.pos.clone().addScaledVector(this.beamAimPoint.clone().sub(this.pos).normalize(), 3.6);
      this.telegraphLine.visible = true;
      const posAttr = this.telegraphLine.geometry.attributes.position as THREE.BufferAttribute;
      posAttr.setXYZ(0, sigilCenter.x, sigilCenter.y, sigilCenter.z);
      const farPt = sigilCenter.clone().addScaledVector(this.beamAimPoint.clone().sub(sigilCenter).normalize(), 180);
      posAttr.setXYZ(1, farPt.x, farPt.y, farPt.z);
      posAttr.needsUpdate = true;
      this.telegraphMat.color.setHex(charge > 0.72 ? 0xff2a14 : 0xffbe3b);

      if (this.attackTimer <= 0) {
        const dir = this.beamAimPoint.clone().sub(sigilCenter).normalize();
        this.projectiles.spawnBeam({
          team: 'boss',
          origin: sigilCenter,
          direction: dir,
          radius: massive ? 3.2 : 1.85,
          duration: massive ? 0.95 : 0.6,
          damagePerSecond: massive ? 62 : 38,
          massive,
          colorCore: 0xfff8dc,
          colorOuter: massive ? 0xff3b14 : 0xff7b1a,
        });
        this.hooks.onCameraShake(massive ? 1.35 : 0.75);
        this.telegraphLine.visible = false;
        this.isTelegraphingBigAttack = false;
        this.attackMode = 'idle';
        this.attackTimer = massive ? 1.65 : 1.35;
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

  private startBeamCharge(massive: boolean): void {
    this.attackMode = massive ? 'cataclysm_charge' : 'beam_charge';
    this.attackTimer = massive ? 1.35 : 1.05;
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

      f.fireTimer -= dt;
      if (f.fireTimer <= 0) {
        const dir = playerPos.clone().sub(f.mesh.position).normalize();
        this.projectiles.spawnBolt({
          team: 'boss',
          origin: f.mesh.position.clone(),
          direction: dir,
          speed: 78,
          damage: 7,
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
    // 1. Player bolts (and reflected boss bolts!)
    for (let i = this.projectiles.bolts.length - 1; i >= 0; i--) {
      const b = this.projectiles.bolts[i];
      if (!b.active || b.team !== 'player') continue;

      const dist = b.pos.distanceTo(this.pos);
      if (dist < this.radius + b.radius + 1.2) {
        // Boss occasionally intercepts standard non-reflected bolts with its own Hex Shield!
        const canBossBlock = !b.reflected && this.shieldCooldown <= 0 && this.attackMode === 'idle';
        if (canBossBlock) {
          const n = b.pos.clone().sub(this.pos).normalize();
          const sp = this.pos.clone().addScaledVector(n, this.radius + 1.6);
          this.hexShields.spawnCluster(sp, n, {
            scale: 4.5,
            duration: 0.48,
            color: 0xffd066,
            sparkCount: 10,
          });
          this.projectiles.deflectBolt(b, n);
          this.audio.playHexDeflect(false);
          this.shieldCooldown = 0.72;
          continue;
        }

        // Direct hit on Boss!
        this.applyDamage(b.damage, b.pos, b.reflected);
        this.explosions.spawn(b.pos, b.reflected ? 3.8 : 2.2, 0.42);
        this.audio.playExplosion(b.reflected ? 0.72 : 0.4);
        this.projectiles.removeBoltAt(i);
      }
    }

    // 2. Player Giant Charged Beams
    for (const bm of this.projectiles.beams) {
      if (!bm.active || bm.team !== 'player') continue;
      const toB = this.pos.clone().sub(bm.origin);
      const proj = THREE.MathUtils.clamp(toB.dot(bm.dir), 0, bm.length);
      const closest = bm.origin.clone().addScaledVector(bm.dir, proj);
      if (closest.distanceTo(this.pos) < bm.radius + this.radius + 0.8) {
        if (this.beamDamageTick <= 0) {
          this.applyDamage(bm.damagePerSecond * 0.16, closest, true);
          this.beamDamageTick = 0.085;
          if (!bm.hasTriggeredImpact) {
            bm.hasTriggeredImpact = true;
            this.explosions.spawn(this.pos, 7.2, 0.75);
            this.hooks.onImpactFrame('halftone', 0.095, this.pos);
            this.hooks.onHitstop(0.065);
            this.hooks.onCameraShake(1.25);
            // Knock boss back dramatically
            const away = this.pos.clone().sub(playerPos).normalize();
            this.vel.addScaledVector(away, 32);
          }
        }
      }
    }
    void dt;
  }

  private applyDamage(amount: number, hitPos: THREE.Vector3, heavy: boolean): void {
    this.hp = Math.max(0, this.hp - amount);
    this.hurtFlash = 0.14;
    if (heavy) {
      this.hooks.onCameraShake(0.55);
    }

    if (this.hp <= 0) {
      // Cinematic Finale: Giant Cel-Shaded Explosion + Halftone Impact Frame + Debris!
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
    void hitPos;
  }
}
