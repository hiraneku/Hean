import * as THREE from 'three';
import type { SandboxConfig } from '../types/game';
import type { InputManager } from '../engine/InputManager';
import type { ArenaWorld } from '../world/ArenaWorld';
import type { DestructionSystem } from '../world/DestructionSystem';
import type { AudioSystem } from '../engine/AudioSystem';
import type { HexShieldSystem } from '../vfx/HexShieldSystem';
import type { SonicBoomSystem } from '../vfx/SonicBoom';
import type { ExplosionSystem } from '../vfx/ExplosionSystem';
import type { ProjectileSystem } from './ProjectileSystem';
import { RibbonTrail } from '../vfx/RibbonTrail';
import { ArcaneSigil } from '../vfx/ArcaneSigil';

export interface PlayerCombatHooks {
  onCameraShake: (amount: number) => void;
  onImpactFrame: (style: 'halftone' | 'silhouette', duration: number, worldPos: THREE.Vector3) => void;
  onHitstop: (duration: number) => void;
  onChroma: (amount: number) => void;
  onFlash: (amount: number) => void;
}

export class PlayerController {
  public readonly pos = new THREE.Vector3(0, 6, 46);
  public readonly vel = new THREE.Vector3();
  public readonly radius = 1.25;

  public yaw = 0;
  public pitch = 0.08;

  public hp = 100;
  public readonly maxHp = 100;
  public mana = 100;
  public readonly maxMana = 100;

  public autoDeflectCount = 0;
  public overguardActive = false;

  // Dash & casting timers
  private dashCooldown = 0;
  private readonly dashMaxCooldown = 0.72;
  private dashBurstTimer = 0;
  private boltFireTimer = 0;

  // Charged Beam state (F key or Q key)
  private isChargingBeam = false;
  public beamCharge = 0;
  private readonly beamChargeTime = 0.68;
  private beamChargeSoundPlayed = false;

  // Ground skim trench timer
  private skimTimer = 0;
  private beamShieldTick = 0;
  private hurtInvuln = 0;
  private knockbackTimer = 0;
  private manualLookCooldown = 0;

  // Visuals
  public readonly group: THREE.Group;
  private bodyMesh: THREE.Mesh;
  private bodyMat: THREE.MeshStandardMaterial;
  private ribbon: RibbonTrail;
  private castSigil: ArcaneSigil;
  private overguardRing: ArcaneSigil;

  private world: ArenaWorld;
  private destruction: DestructionSystem;
  private audio: AudioSystem;
  private hexShields: HexShieldSystem;
  private sonicBooms: SonicBoomSystem;
  private explosions: ExplosionSystem;
  private projectiles: ProjectileSystem;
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
    hooks: PlayerCombatHooks
  ) {
    this.world = world;
    this.destruction = destruction;
    this.audio = audio;
    this.hexShields = hexShields;
    this.sonicBooms = sonicBooms;
    this.explosions = explosions;
    this.projectiles = projectiles;
    this.hooks = hooks;

    // Iconic crimson-orange vertical mage monolith (exact reference.mp4 & reference2.mp4 silhouette!)
    this.group = new THREE.Group();
    const bodyGeo = new THREE.BoxGeometry(1.15, 2.5, 0.95);
    this.bodyMat = new THREE.MeshStandardMaterial({
      color: 0xe23212,
      emissive: 0x3b0800,
      roughness: 0.36,
      metalness: 0.14,
    });
    this.bodyMesh = new THREE.Mesh(bodyGeo, this.bodyMat);
    this.bodyMesh.castShadow = true;
    this.bodyMesh.receiveShadow = true;
    this.group.add(this.bodyMesh);
    this.group.position.copy(this.pos);
    scene.add(this.group);

    // Crisp luminous white flight ribbon trail (the signature visual of both reference videos!)
    this.ribbon = new RibbonTrail(scene, {
      maxPoints: 64,
      width: 0.44,
      maxAge: 0.72,
      color: 0xffffff,
      minSpacing: 0.45,
    });

    // Floating cyan-gold arcane sigil used when charging/casting spells
    this.castSigil = new ArcaneSigil('cyan', 2.4);
    this.castSigil.setOpacity(0);
    scene.add(this.castSigil.mesh);

    // Subtle hex-focus ring behind player when holding RMB Overguard Reflect
    this.overguardRing = new ArcaneSigil('cyan', 1.9);
    this.overguardRing.setOpacity(0);
    scene.add(this.overguardRing.mesh);
  }

  public reset(): void {
    this.pos.set(0, 6.5, 48);
    this.vel.set(0, 0, 0);
    this.yaw = 0;
    this.pitch = 0.11;
    this.hp = this.maxHp;
    this.mana = this.maxMana;
    this.dashCooldown = 0;
    this.dashBurstTimer = 0;
    this.boltFireTimer = 0;
    this.isChargingBeam = false;
    this.beamCharge = 0;
    this.beamChargeSoundPlayed = false;
    this.hurtInvuln = 0;
    this.knockbackTimer = 0;
    this.autoDeflectCount = 0;
    this.overguardActive = false;
    this.ribbon.clear();
    this.castSigil.setOpacity(0);
    this.overguardRing.setOpacity(0);
    this.group.position.copy(this.pos);
    this.group.rotation.set(0, 0, 0);
  }

  public getCameraForward(): THREE.Vector3 {
    const dir = new THREE.Vector3(0, 0, -1);
    const euler = new THREE.Euler(this.pitch, this.yaw, 0, 'YXZ');
    dir.applyEuler(euler).normalize();
    return dir;
  }

  public getCameraRight(): THREE.Vector3 {
    return new THREE.Vector3(Math.cos(this.yaw), 0, -Math.sin(this.yaw)).normalize();
  }

  public getDashCooldownRatio(): number {
    return Math.max(0, Math.min(1, this.dashCooldown / this.dashMaxCooldown));
  }

  public update(
    dt: number,
    input: InputManager,
    camera: THREE.PerspectiveCamera,
    bossPos: THREE.Vector3,
    sandbox: SandboxConfig
  ): void {
    // 1. Mouse / Touch Look + Smart Soft Target Lock-On (huge feel upgrade for HP!)
    const mouse = input.consumeMouseDelta();
    if (Math.abs(mouse.x) > 0.0005 || Math.abs(mouse.y) > 0.0005) {
      this.yaw -= mouse.x;
      this.pitch = THREE.MathUtils.clamp(this.pitch - mouse.y, -1.25, 1.25);
      this.manualLookCooldown = 0.42;
    } else {
      this.manualLookCooldown = Math.max(0, this.manualLookCooldown - dt);
    }

    if (sandbox.targetLock && this.manualLookCooldown <= 0) {
      const toBoss = bossPos.clone().sub(this.pos);
      const horiz = Math.hypot(toBoss.x, toBoss.z);
      if (horiz > 1.5) {
        const desiredYaw = Math.atan2(-toBoss.x, -toBoss.z);
        const desiredPitch = THREE.MathUtils.clamp(Math.atan2(toBoss.y - 0.8, horiz), -1.05, 1.05);
        // Shortest angular wrap for yaw
        let diffYaw = desiredYaw - this.yaw;
        while (diffYaw > Math.PI) diffYaw -= Math.PI * 2;
        while (diffYaw < -Math.PI) diffYaw += Math.PI * 2;
        const lockRate = Math.min(1, dt * 6.8);
        this.yaw += diffYaw * lockRate;
        this.pitch = THREE.MathUtils.lerp(this.pitch, desiredPitch, lockRate);
      }
    }

    this.dashCooldown = Math.max(0, this.dashCooldown - dt);
    this.dashBurstTimer = Math.max(0, this.dashBurstTimer - dt);
    this.boltFireTimer = Math.max(0, this.boltFireTimer - dt);
    this.hurtInvuln = Math.max(0, this.hurtInvuln - dt);
    this.knockbackTimer = Math.max(0, this.knockbackTimer - dt);
    this.beamShieldTick = Math.max(0, this.beamShieldTick - dt);

    // 2. 3D Free-Flight Movement (Unified Keyboard + Mobile Analog Joystick)
    const forward = this.getCameraForward();
    const right = this.getCameraRight();
    const axes = input.getMoveAxes();
    const moveInput = new THREE.Vector3();

    moveInput.addScaledVector(forward, axes.forward);
    moveInput.addScaledVector(right, axes.x);
    moveInput.y += axes.vertical;

    const inputMag = Math.min(1, moveInput.length());
    if (inputMag > 1e-4) {
      moveInput.normalize();
    }

    // Air Dash (Shift / Mobile DASH button) — triggers Sonic Boom Ring + supersonic burst!
    if (input.wasDashPressed() && this.dashCooldown <= 0) {
      const dashDir = inputMag > 0.08 ? moveInput.clone() : forward.clone();
      this.vel.copy(dashDir).multiplyScalar(92);
      this.dashCooldown = this.dashMaxCooldown;
      this.dashBurstTimer = 0.24;
      this.sonicBooms.spawn(this.pos.clone(), dashDir, 7.2);
      this.audio.playSonicDash();
      this.hooks.onCameraShake(0.45);
      this.hooks.onChroma(0.65);

      // Extra dramatic ground wake if dashing low over ground
      if (this.pos.y < 5.5) {
        this.destruction.spawnSkimDebris(this.pos, this.vel, 1.35);
      }
    }

    // Flight acceleration & drag
    const cruiseSpeed = 38;
    const accel = this.knockbackTimer > 0 ? 55 : 155;
    if (inputMag > 0.05 && this.dashBurstTimer <= 0.06) {
      this.vel.addScaledVector(moveInput, accel * inputMag * dt);
    }

    const drag = this.dashBurstTimer > 0 ? 1.4 : 4.2;
    this.vel.multiplyScalar(Math.exp(-drag * dt));

    // Soft speed cap outside dash burst
    const maxSpeed = this.dashBurstTimer > 0 ? 105 : cruiseSpeed;
    const curSpeed = this.vel.length();
    if (curSpeed > maxSpeed && this.knockbackTimer <= 0) {
      this.vel.multiplyScalar(THREE.MathUtils.lerp(curSpeed, maxSpeed, Math.min(1, dt * 8)) / curSpeed);
    }

    // Integrate & collide against arena floor and monoliths
    this.pos.addScaledVector(this.vel, dt);
    const hitNormal = new THREE.Vector3();
    const hitWall = this.world.resolveSphereCollision(this.pos, this.vel, this.radius, hitNormal);

    // Slam crater if knocked violently into ground/wall!
    if (hitWall && this.knockbackTimer > 0 && curSpeed > 28) {
      this.destruction.spawnCrater(this.pos.clone().addScaledVector(hitNormal, -this.radius * 0.6), hitNormal, 3.8);
      this.audio.playExplosion(0.65);
      this.hooks.onCameraShake(0.95);
      this.knockbackTimer = 0;
    }

    // Ground-skim rock trench & swirling dust wake (exact match to reference.mp4 @ 1.59s!)
    const horizSpeed = Math.hypot(this.vel.x, this.vel.z);
    if (this.pos.y < 4.2 && (horizSpeed > 26 || this.knockbackTimer > 0)) {
      this.skimTimer -= dt;
      if (this.skimTimer <= 0) {
        const intensity = THREE.MathUtils.clamp(horizSpeed / 48, 0.75, 1.5);
        this.destruction.spawnSkimDebris(this.pos, this.vel, intensity);
        this.skimTimer = this.dashBurstTimer > 0 || this.knockbackTimer > 0 ? 0.032 : 0.062;
      }
    }

    // 3. Mana & Overguard Reflect Focus (RMB / Mobile REFLECT)
    this.overguardActive = input.isReflectHeld() && (this.mana > 4 || sandbox.infiniteMana);
    if (sandbox.infiniteMana) {
      this.mana = this.maxMana;
    } else if (this.overguardActive) {
      this.mana = Math.max(0, this.mana - 16 * dt);
    } else {
      this.mana = Math.min(this.maxMana, this.mana + 20 * dt);
    }

    // 4. AUTO-DEFENSE HEX SHIELD SYSTEM (activates automatically whenever an attack is about to hit player!)
    this.processAutoDefenseAndDamage(dt, bossPos, sandbox);

    // 5. Offensive Magic Casting
    const aimPoint = this.computeAimPoint(camera, bossPos, sandbox.targetLock);
    const castOrigin = this.pos.clone().addScaledVector(right, 1.15).addScaledVector(forward, 1.4);
    const aimDir = aimPoint.clone().sub(castOrigin).normalize();

    // LMB / Mobile FIRE: Rapid Zoltraak Bolts
    if (input.isFireHeld() && !this.isChargingBeam && this.boltFireTimer <= 0) {
      this.projectiles.spawnBolt({
        team: 'player',
        origin: castOrigin,
        direction: aimDir,
        speed: 118,
        damage: 11,
        radius: 0.62,
        homingStrength: sandbox.targetLock ? 3.2 : 2.2,
        explosiveScale: 1.65,
        withTrail: true,
        colorCore: 0xf4feff,
        colorGlow: 0x35d0ff,
      });
      this.audio.playMagicBolt(false);
      this.boltFireTimer = 0.135;
      this.castSigil.setPalette('cyan');
      this.castSigil.setOpacity(0.82);
      this.castSigil.setCharge(0.35);
      this.castSigil.mesh.scale.setScalar(0.55);
    }

    // F / Q / Mobile BEAM button: Charge & unleash Giant Piercing Zoltraak Beam!
    const wantsCharge = input.isBeamChargeHeld();
    if (wantsCharge && (this.mana >= 24 || sandbox.infiniteMana || this.isChargingBeam)) {
      if (!this.isChargingBeam) {
        this.isChargingBeam = true;
        this.beamCharge = 0;
        this.beamChargeSoundPlayed = false;
      }
      if (!this.beamChargeSoundPlayed) {
        this.audio.playBeamCharge();
        this.beamChargeSoundPlayed = true;
      }
      this.beamCharge = Math.min(1, this.beamCharge + dt / this.beamChargeTime);
      this.castSigil.setPalette('gold');
      this.castSigil.setOpacity(0.95);
      this.castSigil.setCharge(this.beamCharge);
      this.castSigil.mesh.scale.setScalar(0.65 + this.beamCharge * 1.15);

      if (this.beamCharge >= 1) {
        // Unleash Giant Zoltraak Beam!
        const beamOrigin = this.pos.clone().addScaledVector(forward, 2.6);
        const beamDir = aimPoint.clone().sub(beamOrigin).normalize();
        this.projectiles.spawnBeam({
          team: 'player',
          origin: beamOrigin,
          direction: beamDir,
          radius: 2.1,
          duration: 0.62,
          damagePerSecond: 145,
          massive: true,
          colorCore: 0xffffff,
          colorOuter: 0x35d6ff,
        });
        if (!sandbox.infiniteMana) {
          this.mana = Math.max(0, this.mana - 32);
        }
        // Recoil kick!
        this.vel.addScaledVector(beamDir, -24);
        this.hooks.onCameraShake(1.1);
        this.hooks.onChroma(1.1);
        this.hooks.onFlash(0.28);
        this.isChargingBeam = false;
        this.beamCharge = 0;
      }
    } else if (this.isChargingBeam) {
      // Cancelled early
      this.isChargingBeam = false;
      this.beamCharge = 0;
    }

    // 6. Update Visuals (Avatar banking, Ribbon Trail, Casting Sigils)
    this.group.position.copy(this.pos);
    const localVelRight = this.vel.dot(right);
    const localVelFwd = this.vel.dot(forward);
    const targetRoll = THREE.MathUtils.clamp(-localVelRight * 0.012, -0.45, 0.45);
    const targetPitch = THREE.MathUtils.clamp(-localVelFwd * 0.008, -0.35, 0.35);

    this.group.rotation.order = 'YXZ';
    this.group.rotation.y = this.yaw;
    this.group.rotation.z = THREE.MathUtils.lerp(this.group.rotation.z, targetRoll, Math.min(1, dt * 11));
    this.group.rotation.x = THREE.MathUtils.lerp(this.group.rotation.x, targetPitch, Math.min(1, dt * 11));

    // Damage flash tint
    if (this.hurtInvuln > 0) {
      this.bodyMat.emissive.setHex(0xffffff);
    } else if (this.overguardActive) {
      this.bodyMat.emissive.setHex(0x164a66);
    } else {
      this.bodyMat.emissive.setHex(0x3b0800);
    }

    // Emit crisp white flight ribbon from center of avatar
    this.ribbon.addPoint(this.pos);
    this.ribbon.update(dt, camera.position);

    // Position casting sigil in front of player facing aim direction
    this.castSigil.update(dt);
    const sigilPos = this.pos.clone().addScaledVector(forward, 2.5).addScaledVector(right, this.isChargingBeam ? 0 : 0.9);
    this.castSigil.mesh.position.copy(sigilPos);
    this.castSigil.mesh.lookAt(aimPoint);
    if (!this.isChargingBeam && this.boltFireTimer <= 0) {
      const curOp = (this.castSigil.mesh.material as THREE.ShaderMaterial).uniforms.uOpacity.value;
      this.castSigil.setOpacity(Math.max(0, curOp - dt * 4.5));
    }

    // Overguard focus halo
    this.overguardRing.update(dt);
    this.overguardRing.mesh.position.copy(this.pos).addScaledVector(forward, 1.8);
    this.overguardRing.mesh.lookAt(this.pos.clone().addScaledVector(forward, 12));
    this.overguardRing.setOpacity(this.overguardActive ? 0.65 : 0);
    this.overguardRing.setCharge(this.overguardActive ? 0.8 : 0);

    // Modulate wind sound with speed
    this.audio.updateWind(this.vel.length());
  }

  private computeAimPoint(
    camera: THREE.PerspectiveCamera,
    bossPos: THREE.Vector3,
    targetLock: boolean
  ): THREE.Vector3 {
    const camDir = new THREE.Vector3(0, 0, -1).applyQuaternion(camera.quaternion).normalize();
    // Soft aim-assist cone onto Boss (wider when Mobile Target Lock-On is active!)
    const toBoss = bossPos.clone().sub(camera.position);
    const bossDist = toBoss.length();
    if (bossDist > 3 && bossDist < 210) {
      const dot = camDir.dot(toBoss.clone().divideScalar(bossDist));
      const threshold = targetLock ? 0.96 : 0.991;
      if (dot > threshold) {
        return bossPos.clone();
      }
    }
    const envHit = this.world.raycast(camera.position, camDir, 220);
    if (envHit) return envHit.point;
    return camera.position.clone().addScaledVector(camDir, 150);
  }

  private processAutoDefenseAndDamage(
    dt: number,
    bossPos: THREE.Vector3,
    sandbox: SandboxConfig
  ): void {
    const interceptRadius = this.overguardActive ? 7.8 : 6.2;

    // A) Check incoming Boss Bolts (swept distance along next frame step so fast bolts never tunnel!)
    for (let i = this.projectiles.bolts.length - 1; i >= 0; i--) {
      const b = this.projectiles.bolts[i];
      if (!b.active || b.team !== 'boss' || b.deflected) continue;

      const stepVec = b.vel.clone().multiplyScalar(dt);
      const stepLenSq = stepVec.lengthSq();
      let closestPt = b.pos;
      if (stepLenSq > 1e-6) {
        const t = THREE.MathUtils.clamp(
          this.pos.clone().sub(b.pos).dot(stepVec) / stepLenSq,
          0,
          1
        );
        closestPt = b.pos.clone().addScaledVector(stepVec, t);
      }

      const toPlayer = this.pos.clone().sub(closestPt);
      const dist = toPlayer.length();

      // Auto-Defense Hex Shield Trigger: checks if bolt is approaching & about to hit!
      if (dist <= interceptRadius) {
        const boltDir = b.vel.clone().normalize();
        const approaching = boltDir.dot(this.pos.clone().sub(b.pos).normalize()) > 0.25;
        const canAutoDefend = sandbox.autoDefense && (this.mana >= 3 || sandbox.infiniteMana);

        if (approaching && canAutoDefend) {
          // Spawn localized Glowing Cyan Hexagonal Shield Cluster right in the bolt's path!
          const shieldNormal = closestPt.clone().sub(this.pos).normalize();
          const shieldPos = this.pos.clone().addScaledVector(shieldNormal, Math.min(Math.max(dist * 0.72, 2.2), 4.6));

          this.hexShields.spawnCluster(shieldPos, shieldNormal, {
            scale: this.overguardActive ? 4.4 : 3.5,
            duration: 0.52,
            color: this.overguardActive ? 0x9ef8ff : 0x5cd8ff,
            sparkCount: this.overguardActive ? 14 : 9,
          });

          // Physically deflect bolt outward (or reflect straight back at Boss during RMB Overguard!)
          b.pos.copy(shieldPos);
          this.projectiles.deflectBolt(
            b,
            shieldNormal,
            this.overguardActive ? bossPos : undefined
          );

          this.audio.playHexDeflect(this.overguardActive);
          this.autoDeflectCount++;
          if (!sandbox.infiniteMana) {
            this.mana = Math.max(0, this.mana - (this.overguardActive ? 4.5 : 3.2));
          }
          this.hooks.onCameraShake(this.overguardActive ? 0.28 : 0.14);
          if (this.overguardActive) {
            this.hooks.onChroma(0.32);
          }
          continue;
        }
      }

      // Direct hit check (only if auto-defense off or mana depleted)
      if (dist < this.radius + b.radius + 0.35) {
        this.applyDamage(b.damage, b.vel.clone().normalize().multiplyScalar(28), closestPt, false, sandbox);
        this.explosions.spawn(closestPt, 2.8, 0.45);
        this.audio.playExplosion(0.6);
        this.projectiles.removeBoltAt(i);
      }
    }

    // B) Check Boss Giant Charged Beams!
    for (const bm of this.projectiles.beams) {
      if (!bm.active || bm.team !== 'boss') continue;

      // Closest point on beam segment to player
      const toP = this.pos.clone().sub(bm.origin);
      const proj = THREE.MathUtils.clamp(toP.dot(bm.dir), 0, bm.length);
      const closest = bm.origin.clone().addScaledVector(bm.dir, proj);
      const dist = closest.distanceTo(this.pos);
      const hitThreshold = bm.radius * 1.15 + this.radius;

      if (dist < hitThreshold) {
        const canHoldShield = sandbox.autoDefense && (this.mana > 5 || sandbox.infiniteMana);
        if (canHoldShield) {
          // Dramatic anime hex-shield strain against a giant Zoltraak beam!
          const drain = (bm.massive ? 68 : 42) * dt;
          if (!sandbox.infiniteMana) {
            this.mana = Math.max(0, this.mana - drain);
          }
          if (this.beamShieldTick <= 0) {
            const shieldNormal = bm.dir.clone().negate();
            const shieldPos = this.pos.clone().addScaledVector(shieldNormal, 3.6);
            this.hexShields.spawnCluster(shieldPos, shieldNormal, {
              scale: bm.massive ? 5.6 : 4.2,
              duration: 0.36,
              color: 0x8ef5ff,
              shatter: this.mana < 18,
              sparkCount: 16,
            });
            this.audio.playHexDeflect(false);
            this.hooks.onCameraShake(0.42);
            this.beamShieldTick = 0.095;
          }
          // Push player backwards along beam slightly
          this.vel.addScaledVector(bm.dir, 45 * dt);
        } else {
          // SHIELD SHATTERED! Direct hit by Giant Beam -> Impact Frame + Massive Explosion + Knockback!
          if (!bm.hasTriggeredImpact) {
            bm.hasTriggeredImpact = true;
            this.audio.playShieldBreak();
            this.hexShields.spawnCluster(this.pos.clone().addScaledVector(bm.dir, -2.5), bm.dir.clone().negate(), {
              scale: 6.2,
              duration: 0.45,
              shatter: true,
              sparkCount: 24,
            });
            this.explosions.spawn(this.pos, 7.6, 0.85);
            this.audio.playExplosion(1.45);
            this.hooks.onImpactFrame('silhouette', 0.095, this.pos);
            this.hooks.onHitstop(0.075);
          }
          this.applyDamage(
            bm.damagePerSecond * 0.45,
            bm.dir.clone().multiplyScalar(68).add(new THREE.Vector3(0, 12, 0)),
            this.pos,
            true,
            sandbox
          );
        }
      }
    }
  }

  private applyDamage(
    amount: number,
    knockback: THREE.Vector3,
    hitPos: THREE.Vector3,
    heavy: boolean,
    sandbox: SandboxConfig
  ): void {
    if (this.hurtInvuln > 0) return;
    if (!sandbox.godMode) {
      this.hp = Math.max(0, this.hp - amount);
    }
    this.hurtInvuln = heavy ? 0.55 : 0.25;
    this.knockbackTimer = heavy ? 0.55 : 0.2;
    this.vel.add(knockback);
    this.hooks.onCameraShake(heavy ? 1.55 : 0.62);
    this.hooks.onChroma(heavy ? 1.5 : 0.7);
    this.hooks.onFlash(heavy ? 0.35 : 0.14);

    if (this.pos.y < 6) {
      this.destruction.spawnCrater(
        new THREE.Vector3(hitPos.x, 0, hitPos.z),
        new THREE.Vector3(0, 1, 0),
        heavy ? 5.2 : 2.6
      );
    }
  }
}
