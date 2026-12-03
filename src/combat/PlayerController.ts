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

  // Dash & casting timers
  private dashCooldown = 0;
  private readonly dashMaxCooldown = 0.72;
  private dashBurstTimer = 0;
  private boltFireTimer = 0;

  // Charged Beam state (F / Q / Mobile BEAM)
  private isChargingBeam = false;
  public beamCharge = 0;
  private readonly beamChargeTime = 0.65;
  private beamChargeSoundPlayed = false;

  // Anime Knockback / Launch ("Terhempas") State!
  public launchTimer = 0;
  private launchElapsed = 0;
  private hasSlammedThisLaunch = false;
  private tumbleSpin = new THREE.Vector3();

  // Timers
  private skimTimer = 0;
  private beamShieldTick = 0;
  private hurtInvuln = 0;
  private manualLookCooldown = 0;

  // Visuals
  public readonly group: THREE.Group;
  private bodyMesh: THREE.Mesh;
  private bodyMat: THREE.MeshStandardMaterial;
  private ribbon: RibbonTrail;
  private castSigil: ArcaneSigil;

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

    // Iconic crimson-orange vertical mage monolith (exact reference.mp4 & reference2.mp4 silhouette)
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

    // Crisp luminous white flight ribbon trail (reference.mp4 & reference2.mp4)
    this.ribbon = new RibbonTrail(scene, {
      maxPoints: 72,
      width: 0.42,
      maxAge: 0.85,
      color: 0xffffff,
      minSpacing: 0.45,
    });

    // Floating cyan/gold arcane casting circle (seen in reference.mp4 @ 3.61s-3.97s)
    this.castSigil = new ArcaneSigil('cyan', 2.4);
    this.castSigil.setOpacity(0);
    scene.add(this.castSigil.mesh);
  }

  public reset(): void {
    this.pos.set(0, 6.5, 48);
    this.vel.set(0, 0, 0);
    this.yaw = 0;
    this.pitch = 0.12;
    this.hp = this.maxHp;
    this.mana = this.maxMana;
    this.dashCooldown = 0;
    this.dashBurstTimer = 0;
    this.boltFireTimer = 0;
    this.isChargingBeam = false;
    this.beamCharge = 0;
    this.beamChargeSoundPlayed = false;
    this.hurtInvuln = 0;
    this.launchTimer = 0;
    this.launchElapsed = 0;
    this.hasSlammedThisLaunch = false;
    this.autoDeflectCount = 0;
    this.ribbon.clear();
    this.castSigil.setOpacity(0);
    this.group.position.copy(this.pos);
    this.group.rotation.set(0, 0, 0);
  }

  public isLaunched(): boolean {
    return this.launchTimer > 0;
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
    // 1. Mouse / Touch Look + Smart Soft Target Lock-On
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
        let diffYaw = desiredYaw - this.yaw;
        while (diffYaw > Math.PI) diffYaw -= Math.PI * 2;
        while (diffYaw < -Math.PI) diffYaw += Math.PI * 2;
        const lockRate = Math.min(1, dt * 6.5);
        this.yaw += diffYaw * lockRate;
        this.pitch = THREE.MathUtils.lerp(this.pitch, desiredPitch, lockRate);
      }
    }

    this.dashCooldown = Math.max(0, this.dashCooldown - dt);
    this.dashBurstTimer = Math.max(0, this.dashBurstTimer - dt);
    this.boltFireTimer = Math.max(0, this.boltFireTimer - dt);
    this.hurtInvuln = Math.max(0, this.hurtInvuln - dt);
    this.beamShieldTick = Math.max(0, this.beamShieldTick - dt);

    const forward = this.getCameraForward();
    const right = this.getCameraRight();
    const axes = input.getMoveAxes();
    const moveInput = new THREE.Vector3();
    moveInput.addScaledVector(forward, axes.forward);
    moveInput.addScaledVector(right, axes.x);
    moveInput.y += axes.vertical;
    const inputMag = Math.min(1, moveInput.length());
    if (inputMag > 1e-4) moveInput.normalize();

    // 2. Movement Physics: KNOCKBACK / LAUNCHED ("Terhempas") vs NORMAL FREE-FLIGHT
    if (this.launchTimer > 0) {
      this.launchTimer = Math.max(0, this.launchTimer - dt);
      this.launchElapsed += dt;

      // Gravity pulls launched player downward into ground skid / crater slam
      this.vel.y -= 34 * dt;

      // Air-Dash Ukemi Recovery (after brief 0.35s impact stun, player can snap out with DASH!)
      if (this.launchElapsed > 0.35 && input.wasDashPressed() && this.dashCooldown <= 0) {
        this.launchTimer = 0;
        const recoverDir = inputMag > 0.08 ? moveInput.clone() : forward.clone();
        this.vel.copy(recoverDir).multiplyScalar(78);
        this.dashCooldown = this.dashMaxCooldown;
        this.dashBurstTimer = 0.22;
        this.sonicBooms.spawn(this.pos.clone(), recoverDir, 7.2);
        this.audio.playSonicDash();
        this.hooks.onCameraShake(0.45);
        this.hooks.onChroma(0.55);
      } else {
        // Low air drag while flying through the air; strong ground skid friction when scraping floor!
        const onFloor = this.pos.y <= this.radius + 0.8;
        const drag = onFloor ? 2.15 : 0.42;
        this.vel.multiplyScalar(Math.exp(-drag * dt));
      }
    } else {
      // Normal Agile 3D Flight + Sonic Air-Dash
      if (input.wasDashPressed() && this.dashCooldown <= 0) {
        const dashDir = inputMag > 0.08 ? moveInput.clone() : forward.clone();
        this.vel.copy(dashDir).multiplyScalar(94);
        this.dashCooldown = this.dashMaxCooldown;
        this.dashBurstTimer = 0.24;
        this.sonicBooms.spawn(this.pos.clone(), dashDir, 7.6);
        this.audio.playSonicDash();
        this.hooks.onCameraShake(0.42);
        this.hooks.onChroma(0.6);

        if (this.pos.y < 5.5) {
          this.destruction.spawnSkimDebris(this.pos, this.vel, 1.35);
        }
      }

      const cruiseSpeed = 38;
      const accel = 155;
      if (inputMag > 0.05 && this.dashBurstTimer <= 0.06) {
        this.vel.addScaledVector(moveInput, accel * inputMag * dt);
      }

      const drag = this.dashBurstTimer > 0 ? 1.4 : 4.2;
      this.vel.multiplyScalar(Math.exp(-drag * dt));

      const maxSpeed = this.dashBurstTimer > 0 ? 108 : cruiseSpeed;
      const curSpeed = this.vel.length();
      if (curSpeed > maxSpeed) {
        this.vel.multiplyScalar(THREE.MathUtils.lerp(curSpeed, maxSpeed, Math.min(1, dt * 8)) / curSpeed);
      }
    }

    // Integrate & collide against arena floor & monoliths
    const speedBeforeHit = this.vel.length();
    const velBeforeHit = this.vel.clone();
    this.pos.addScaledVector(this.vel, dt);
    const hitNormal = new THREE.Vector3();
    const hitSurface = this.world.resolveSphereCollision(this.pos, this.vel, this.radius, hitNormal);

    // High-speed SLAM CRATER & BOUNCE-SKID when knocked into floor or monolith wall (reference2.mp4 @ 10.82s-11.63s!)
    if (hitSurface && this.launchTimer > 0) {
      const impactIntoSurface = -velBeforeHit.dot(hitNormal);
      if (impactIntoSurface > 24 && !this.hasSlammedThisLaunch) {
        this.hasSlammedThisLaunch = true;
        const craterRadius = THREE.MathUtils.clamp(impactIntoSurface * 0.11, 4.2, 7.8);
        const craterPos = this.pos.clone().addScaledVector(hitNormal, -this.radius * 0.65);
        this.destruction.spawnCrater(craterPos, hitNormal, craterRadius);
        this.audio.playExplosion(1.15);
        this.hooks.onCameraShake(1.45);
        this.hooks.onChroma(0.95);
        if (impactIntoSurface > 46) {
          this.hooks.onImpactFrame('silhouette', 0.075, craterPos);
          this.hooks.onHitstop(0.05);
        }

        // Preserve strong tangential skid velocity along the surface + slight anime bounce!
        const tangentVel = velBeforeHit.clone().addScaledVector(hitNormal, impactIntoSurface);
        this.vel.copy(tangentVel.multiplyScalar(0.84)).addScaledVector(hitNormal, Math.min(18, impactIntoSurface * 0.24));
      } else if (speedBeforeHit > 20 && hitNormal.y > 0.7) {
        // Keep sliding across floor cleanly
        this.vel.y = Math.max(0, this.vel.y);
      }
    }

    // Continuous Ground-Skim / Knockback-Skid Rock Debris Trench (reference.mp4 @ 1.05s-1.73s!)
    const horizSpeed = Math.hypot(this.vel.x, this.vel.z);
    if (this.pos.y < 4.0 && ((this.launchTimer > 0 && horizSpeed > 14) || horizSpeed > 28)) {
      this.skimTimer -= dt;
      if (this.skimTimer <= 0) {
        const isKnockSkid = this.launchTimer > 0;
        const intensity = isKnockSkid
          ? THREE.MathUtils.clamp(horizSpeed / 36, 0.9, 1.85)
          : THREE.MathUtils.clamp(horizSpeed / 52, 0.7, 1.35);
        this.destruction.spawnSkimDebris(this.pos, this.vel, intensity);
        this.skimTimer = isKnockSkid ? 0.024 : this.dashBurstTimer > 0 ? 0.036 : 0.068;
      }
    }

    // 3. Barrier Mana Regeneration
    if (sandbox.infiniteMana) {
      this.mana = this.maxMana;
    } else {
      this.mana = Math.min(this.maxMana, this.mana + 18 * dt);
    }

    // 4. AUTO-DEFENSE HEX SHIELD & DAMAGE/LAUNCH PROCESSING
    this.processAutoDefenseAndDamage(dt, sandbox);

    // 5. Offensive Magic Casting (paused briefly during heavy launch stun)
    const aimPoint = this.computeAimPoint(camera, bossPos, sandbox.targetLock);
    const castOrigin = this.pos.clone().addScaledVector(right, 1.2).addScaledVector(forward, 1.6);
    const aimDir = aimPoint.clone().sub(castOrigin).normalize();

    const canCast = this.launchTimer <= 0.15;

    // Rapid Zoltraak Bolts (LMB / Mobile FIRE)
    if (canCast && input.isFireHeld() && !this.isChargingBeam && this.boltFireTimer <= 0) {
      this.projectiles.spawnBolt({
        team: 'player',
        origin: castOrigin,
        direction: aimDir,
        speed: 122,
        damage: 11,
        knockbackForce: 28,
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
      this.castSigil.setOpacity(0.84);
      this.castSigil.setCharge(0.35);
      this.castSigil.mesh.scale.setScalar(0.56);
    }

    // Charged Giant Piercing Beam (F / Q / Mobile BEAM) — sends Boss flying into monoliths!
    const wantsCharge = canCast && input.isBeamChargeHeld();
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
      this.castSigil.setPalette('cyan');
      this.castSigil.setOpacity(0.96);
      this.castSigil.setCharge(this.beamCharge);
      this.castSigil.mesh.scale.setScalar(0.65 + this.beamCharge * 1.2);

      if (this.beamCharge >= 1) {
        const beamOrigin = this.pos.clone().addScaledVector(forward, 2.8);
        const beamDir = aimPoint.clone().sub(beamOrigin).normalize();
        this.projectiles.spawnBeam({
          team: 'player',
          origin: beamOrigin,
          direction: beamDir,
          radius: 2.1,
          duration: 0.62,
          damagePerSecond: 145,
          knockbackForce: 115,
          massive: true,
          colorCore: 0xffffff,
          colorOuter: 0x35d6ff,
        });
        if (!sandbox.infiniteMana) {
          this.mana = Math.max(0, this.mana - 30);
        }
        this.vel.addScaledVector(beamDir, -22);
        this.hooks.onCameraShake(1.05);
        this.hooks.onChroma(1.0);
        this.hooks.onFlash(0.24);
        this.isChargingBeam = false;
        this.beamCharge = 0;
      }
    } else if (this.isChargingBeam) {
      this.isChargingBeam = false;
      this.beamCharge = 0;
    }

    // 6. Update Visuals (Tumble while launched vs crisp flight banking)
    this.group.position.copy(this.pos);
    if (this.launchTimer > 0) {
      this.group.rotation.x += this.tumbleSpin.x * dt;
      this.group.rotation.y += this.tumbleSpin.y * dt;
      this.group.rotation.z += this.tumbleSpin.z * dt;
    } else {
      const localVelRight = this.vel.dot(right);
      const localVelFwd = this.vel.dot(forward);
      const targetRoll = THREE.MathUtils.clamp(-localVelRight * 0.012, -0.45, 0.45);
      const targetPitch = THREE.MathUtils.clamp(-localVelFwd * 0.008, -0.35, 0.35);

      this.group.rotation.order = 'YXZ';
      this.group.rotation.y = this.yaw;
      this.group.rotation.z = THREE.MathUtils.lerp(this.group.rotation.z, targetRoll, Math.min(1, dt * 11));
      this.group.rotation.x = THREE.MathUtils.lerp(this.group.rotation.x, targetPitch, Math.min(1, dt * 11));
    }

    this.bodyMat.emissive.setHex(this.hurtInvuln > 0 ? 0xffffff : 0x3b0800);

    this.ribbon.addPoint(this.pos);
    this.ribbon.update(dt, camera.position);

    this.castSigil.update(dt);
    const sigilPos = this.pos
      .clone()
      .addScaledVector(forward, 2.5)
      .addScaledVector(right, this.isChargingBeam ? 0 : 0.9);
    this.castSigil.mesh.position.copy(sigilPos);
    this.castSigil.mesh.lookAt(aimPoint);
    if (!this.isChargingBeam && this.boltFireTimer <= 0) {
      const curOp = (this.castSigil.mesh.material as THREE.ShaderMaterial).uniforms.uOpacity.value;
      this.castSigil.setOpacity(Math.max(0, curOp - dt * 4.5));
    }

    this.audio.updateWind(this.vel.length());
  }

  private computeAimPoint(
    camera: THREE.PerspectiveCamera,
    bossPos: THREE.Vector3,
    targetLock: boolean
  ): THREE.Vector3 {
    const camDir = new THREE.Vector3(0, 0, -1).applyQuaternion(camera.quaternion).normalize();
    const toBoss = bossPos.clone().sub(camera.position);
    const bossDist = toBoss.length();
    if (bossDist > 3 && bossDist < 210) {
      const dot = camDir.dot(toBoss.clone().divideScalar(bossDist));
      const threshold = targetLock ? 0.955 : 0.99;
      if (dot > threshold) {
        return bossPos.clone();
      }
    }
    const envHit = this.world.raycast(camera.position, camDir, 220);
    if (envHit) return envHit.point;
    return camera.position.clone().addScaledVector(camDir, 150);
  }

  private processAutoDefenseAndDamage(dt: number, sandbox: SandboxConfig): void {
    // Wide spherical dome intercept radius so Hex Shields spread neatly around the sky (reference2.mp4 @ 5.43s-8.58s!)
    const interceptRadius = 8.4;

    // A) Check incoming Boss Bolts & Heavy Cataclysm Orbs
    for (let i = this.projectiles.bolts.length - 1; i >= 0; i--) {
      const b = this.projectiles.bolts[i];
      if (!b.active || b.team !== 'boss' || b.dispersed) continue;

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

      // 1. Standard Bolts -> Auto-Defense NON-STACKING Hex Shield Dispersion (NO reflect back!)
      if (!b.piercesDefense && dist <= interceptRadius && dist > this.radius + b.radius) {
        const boltDir = b.vel.clone().normalize();
        const approaching = boltDir.dot(this.pos.clone().sub(b.pos).normalize()) > 0.22;
        const canAutoDefend =
          sandbox.autoDefense && this.launchTimer <= 0 && (this.mana >= 3 || sandbox.infiniteMana);

        if (approaching && canAutoDefend) {
          // Place shield cleanly on outer dome shell (5.2..7.8m away) along bolt's actual approach vector!
          const shieldNormal = closestPt.clone().sub(this.pos).normalize();
          const shellDist = THREE.MathUtils.clamp(dist, 5.2, 7.8);
          const rawShieldPos = this.pos.clone().addScaledVector(shieldNormal, shellDist);

          const finalShieldPos = this.hexShields.spawnCluster(rawShieldPos, shieldNormal, {
            scale: 3.4,
            duration: 0.85,
            color: 0x72e2ff,
            sparkCount: 8,
            minSpacing: 3.25,
          });

          // Disperse / absorb bolt cleanly (NEVER bounces back to hit Boss!)
          b.pos.copy(finalShieldPos);
          this.projectiles.disperseBolt(b, shieldNormal);

          this.audio.playHexDeflect(false);
          this.autoDeflectCount++;
          if (!sandbox.infiniteMana) {
            this.mana = Math.max(0, this.mana - 2.4);
          }
          this.hooks.onCameraShake(0.11);
          continue;
        }
      }

      // 2. Direct Hit (Heavy Cataclysm Orb pierces defense, OR normal bolt when mana out / defense off!)
      if (dist < this.radius + b.radius + (b.heavyOrb ? 1.8 : 0.45)) {
        const hitDir = b.vel.clone().normalize();
        if (b.heavyOrb) {
          // Iconic reference2.mp4 @ 10.01s -> 11.63s sequence!
          // Shatter shields + Giant Cel-Shaded Explosion + Silhouette Impact Frame + Violent Slam Launch!
          const n = hitDir.clone().negate();
          this.hexShields.spawnCluster(this.pos.clone().addScaledVector(n, 4.2), n, {
            scale: 5.5,
            duration: 0.45,
            shatter: true,
            sparkCount: 22,
          });
          this.audio.playShieldBreak();
          this.explosions.spawn(this.pos, 11.5, 0.98);
          this.audio.playExplosion(1.85);
          this.hooks.onImpactFrame('silhouette', 0.11, this.pos);
          this.hooks.onHitstop(0.085);

          // Launch player violently downward/backward along blast vector!
          const launchVel = hitDir.clone().multiplyScalar(b.knockbackForce);
          launchVel.y = Math.min(launchVel.y, -26);
          this.launchPlayer(b.damage, launchVel, 1.35, true, sandbox);
        } else {
          // Regular bolt direct hit -> crisp knockback launch + explosion!
          this.explosions.spawn(closestPt, 3.2, 0.48);
          this.audio.playExplosion(0.75);
          const launchVel = hitDir.clone().multiplyScalar(Math.max(58, b.knockbackForce));
          launchVel.y += 8;
          this.launchPlayer(b.damage, launchVel, 0.72, false, sandbox);
        }
        this.projectiles.removeBoltAt(i);
      }
    }

    // B) Check Boss Giant Charged Beams!
    for (const bm of this.projectiles.beams) {
      if (!bm.active || bm.team !== 'boss') continue;

      const toP = this.pos.clone().sub(bm.origin);
      const proj = THREE.MathUtils.clamp(toP.dot(bm.dir), 0, bm.length);
      const closest = bm.origin.clone().addScaledVector(bm.dir, proj);
      const dist = closest.distanceTo(this.pos);
      const hitThreshold = bm.radius * 1.15 + this.radius;

      if (dist < hitThreshold) {
        // Massive Cataclysm Beams SHATTER defense after brief drain; regular beams can be resisted briefly while dashing out
        const canHoldShield =
          !bm.massive &&
          sandbox.autoDefense &&
          this.launchTimer <= 0 &&
          (this.mana > 8 || sandbox.infiniteMana);

        if (canHoldShield) {
          if (!sandbox.infiniteMana) {
            this.mana = Math.max(0, this.mana - 55 * dt);
          }
          if (this.beamShieldTick <= 0) {
            const shieldNormal = bm.dir.clone().negate();
            const shieldPos = this.pos.clone().addScaledVector(shieldNormal, 5.2);
            this.hexShields.spawnCluster(shieldPos, shieldNormal, {
              scale: 4.5,
              duration: 0.45,
              color: 0x8ef5ff,
              shatter: this.mana < 22,
              sparkCount: 14,
              minSpacing: 3.4,
            });
            this.audio.playHexDeflect(false);
            this.hooks.onCameraShake(0.38);
            this.beamShieldTick = 0.14;
          }
          this.vel.addScaledVector(bm.dir, 42 * dt);
        } else {
          // SHIELD SHATTERED / BEAM DIRECT HIT -> Violent Launch Across Arena + Rock Trench (reference.mp4 @ 0.4s-1.7s)!
          if (!bm.hasTriggeredImpact) {
            bm.hasTriggeredImpact = true;
            this.audio.playShieldBreak();
            this.hexShields.spawnCluster(
              this.pos.clone().addScaledVector(bm.dir, -4.5),
              bm.dir.clone().negate(),
              {
                scale: 5.8,
                duration: 0.48,
                shatter: true,
                sparkCount: 24,
              }
            );
            this.explosions.spawn(this.pos, bm.massive ? 10.5 : 7.0, 0.88);
            this.audio.playExplosion(1.6);
            this.hooks.onImpactFrame(bm.massive ? 'halftone' : 'silhouette', 0.11, this.pos);
            this.hooks.onHitstop(0.08);
          }
          const launchVel = bm.dir.clone().multiplyScalar(bm.knockbackForce);
          launchVel.y = Math.min(launchVel.y + 4, -8);
          this.launchPlayer(bm.damagePerSecond * 0.42, launchVel, bm.massive ? 1.35 : 0.95, true, sandbox);
        }
      }
    }
  }

  private launchPlayer(
    damage: number,
    launchVelocity: THREE.Vector3,
    stunDuration: number,
    heavy: boolean,
    sandbox: SandboxConfig
  ): void {
    if (this.hurtInvuln > 0) return;
    if (!sandbox.godMode) {
      this.hp = Math.max(0, this.hp - damage);
    }
    this.hurtInvuln = heavy ? 0.65 : 0.35;
    this.launchTimer = Math.max(this.launchTimer, stunDuration);
    this.launchElapsed = 0;
    this.hasSlammedThisLaunch = false;
    this.isChargingBeam = false;
    this.beamCharge = 0;

    // Dramatic velocity impulse so player genuinely rockets across the arena!
    this.vel.copy(launchVelocity);
    this.tumbleSpin.set(
      (Math.random() - 0.5) * 16 + 8,
      (Math.random() - 0.5) * 14,
      (Math.random() - 0.5) * 16 + 7
    );

    this.hooks.onCameraShake(heavy ? 1.65 : 0.78);
    this.hooks.onChroma(heavy ? 1.55 : 0.75);
    this.hooks.onFlash(heavy ? 0.38 : 0.16);
  }
}
