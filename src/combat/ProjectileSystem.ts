import * as THREE from 'three';
import type { Team } from '../types/game';
import type { ArenaWorld } from '../world/ArenaWorld';
import type { DestructionSystem } from '../world/DestructionSystem';
import type { ExplosionSystem } from '../vfx/ExplosionSystem';
import type { AudioSystem } from '../engine/AudioSystem';
import { RibbonTrail } from '../vfx/RibbonTrail';

export interface MagicBolt {
  active: boolean;
  id: number;
  team: Team;
  pos: THREE.Vector3;
  vel: THREE.Vector3;
  speed: number;
  damage: number;
  knockbackForce: number;
  radius: number;
  age: number;
  maxAge: number;
  homingStrength: number;
  dispersed: boolean;
  piercesDefense: boolean;
  heavyOrb: boolean;
  explosiveScale: number;
  mesh: THREE.Group;
  coreMat: THREE.MeshBasicMaterial;
  glowMat: THREE.MeshBasicMaterial;
  trail: RibbonTrail | null;
}

export interface MagicBeam {
  active: boolean;
  team: Team;
  origin: THREE.Vector3;
  dir: THREE.Vector3;
  length: number;
  radius: number;
  damagePerSecond: number;
  knockbackForce: number;
  age: number;
  maxAge: number;
  massive: boolean;
  group: THREE.Group;
  coreMesh: THREE.Mesh;
  outerMesh: THREE.Mesh;
  coreMat: THREE.MeshBasicMaterial;
  outerMat: THREE.MeshBasicMaterial;
  endPoint: THREE.Vector3;
  hitGroundOrWall: boolean;
  hasTriggeredImpact: boolean;
}

export interface BoltSpawnOptions {
  team: Team;
  origin: THREE.Vector3;
  direction: THREE.Vector3;
  speed?: number;
  damage?: number;
  knockbackForce?: number;
  radius?: number;
  homingStrength?: number;
  piercesDefense?: boolean;
  heavyOrb?: boolean;
  explosiveScale?: number;
  withTrail?: boolean;
  colorCore?: number;
  colorGlow?: number;
}

export interface BeamSpawnOptions {
  team: Team;
  origin: THREE.Vector3;
  direction: THREE.Vector3;
  maxLength?: number;
  radius?: number;
  duration?: number;
  damagePerSecond?: number;
  knockbackForce?: number;
  massive?: boolean;
  colorCore?: number;
  colorOuter?: number;
}

export interface BeamHitCallback {
  onExplosion: (pos: THREE.Vector3, normal: THREE.Vector3, scale: number, massive: boolean) => void;
}

export class ProjectileSystem {
  private scene: THREE.Scene;
  private world: ArenaWorld;
  private destruction: DestructionSystem;
  private explosions: ExplosionSystem;
  private audio: AudioSystem;

  public bolts: MagicBolt[] = [];
  public beams: MagicBeam[] = [];
  private nextId = 1;

  private coreGeo: THREE.BufferGeometry;
  private glowGeo: THREE.BufferGeometry;
  private orbCoreGeo: THREE.SphereGeometry;
  private orbHaloGeo: THREE.SphereGeometry;
  private beamCylGeo: THREE.CylinderGeometry;

  private onBeamImpact?: BeamHitCallback['onExplosion'];

  constructor(
    scene: THREE.Scene,
    world: ArenaWorld,
    destruction: DestructionSystem,
    explosions: ExplosionSystem,
    audio: AudioSystem,
    onBeamImpact?: BeamHitCallback['onExplosion']
  ) {
    this.scene = scene;
    this.world = world;
    this.destruction = destruction;
    this.explosions = explosions;
    this.audio = audio;
    this.onBeamImpact = onBeamImpact;

    // Stylized fiery teardrop bolt elongated along +Z (matches reference2.mp4 @ 6.09s-7.52s)
    this.coreGeo = new THREE.SphereGeometry(0.45, 10, 8);
    this.coreGeo.scale(0.62, 0.62, 2.45);

    this.glowGeo = new THREE.SphereGeometry(0.68, 10, 8);
    this.glowGeo.scale(0.8, 0.8, 2.95);

    // Colossal glowing golden Cataclysm energy sphere (matches reference2.mp4 @ 10.01s!)
    this.orbCoreGeo = new THREE.SphereGeometry(1.0, 16, 12);
    this.orbHaloGeo = new THREE.SphereGeometry(1.32, 16, 12);

    this.beamCylGeo = new THREE.CylinderGeometry(1, 1, 1, 14, 1, true);
    this.beamCylGeo.rotateX(Math.PI / 2);
    this.beamCylGeo.translate(0, 0, 0.5);
  }

  public spawnBolt(opts: BoltSpawnOptions): MagicBolt {
    const dir = opts.direction.clone().normalize();
    const speed = opts.speed ?? 92;
    const radius = opts.radius ?? 0.65;
    const heavyOrb = !!opts.heavyOrb;

    const defaultCore = heavyOrb ? 0xfffad0 : opts.team === 'player' ? 0xe8fdff : 0xfff7c2;
    const defaultGlow = heavyOrb ? 0xff4fa0 : opts.team === 'player' ? 0x3ec8ff : 0xff5a20;

    const coreMat = new THREE.MeshBasicMaterial({
      color: opts.colorCore ?? defaultCore,
    });
    const glowMat = new THREE.MeshBasicMaterial({
      color: opts.colorGlow ?? defaultGlow,
      transparent: true,
      opacity: heavyOrb ? 0.52 : 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const group = new THREE.Group();
    const core = new THREE.Mesh(heavyOrb ? this.orbCoreGeo : this.coreGeo, coreMat);
    const glow = new THREE.Mesh(heavyOrb ? this.orbHaloGeo : this.glowGeo, glowMat);
    group.add(core);
    group.add(glow);
    group.position.copy(opts.origin);
    group.scale.setScalar(heavyOrb ? radius : radius / 0.65);
    group.lookAt(opts.origin.clone().add(dir));
    this.scene.add(group);

    let trail: RibbonTrail | null = null;
    if (opts.withTrail) {
      trail = new RibbonTrail(this.scene, {
        maxPoints: heavyOrb ? 26 : 16,
        width: heavyOrb ? radius * 0.65 : radius * 0.38,
        maxAge: heavyOrb ? 0.35 : 0.2,
        color: heavyOrb ? 0xffd266 : (opts.colorGlow ?? defaultGlow),
        minSpacing: heavyOrb ? 0.9 : 0.6,
      });
      trail.addPoint(opts.origin);
    }

    const bolt: MagicBolt = {
      active: true,
      id: this.nextId++,
      team: opts.team,
      pos: opts.origin.clone(),
      vel: dir.multiplyScalar(speed),
      speed,
      damage: opts.damage ?? (heavyOrb ? 26 : 8),
      knockbackForce: opts.knockbackForce ?? (heavyOrb ? 118 : 42),
      radius,
      age: 0,
      maxAge: heavyOrb ? 5.0 : 3.8,
      homingStrength: opts.homingStrength ?? 0,
      dispersed: false,
      piercesDefense: !!opts.piercesDefense || heavyOrb,
      heavyOrb,
      explosiveScale: opts.explosiveScale ?? (heavyOrb ? 10.5 : 1.55),
      mesh: group,
      coreMat,
      glowMat,
      trail,
    };

    if (this.bolts.length > 90) {
      this.removeBoltAt(0);
    }
    this.bolts.push(bolt);
    return bolt;
  }

  public spawnBeam(opts: BeamSpawnOptions): MagicBeam {
    const dir = opts.direction.clone().normalize();
    const maxLen = opts.maxLength ?? 220;
    const hit = this.world.raycast(opts.origin, dir, maxLen);
    const length = hit ? hit.distance : maxLen;
    const endPoint = opts.origin.clone().addScaledVector(dir, length);

    const radius = opts.radius ?? (opts.massive ? 2.6 : 1.15);
    const duration = opts.duration ?? (opts.massive ? 0.85 : 0.48);

    const coreColor = opts.colorCore ?? (opts.team === 'player' ? 0xffffff : 0xfff4c2);
    const outerColor = opts.colorOuter ?? (opts.team === 'player' ? 0x3ed5ff : 0xff6e1a);

    const coreMat = new THREE.MeshBasicMaterial({
      color: coreColor,
      transparent: true,
      opacity: 0.98,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const outerMat = new THREE.MeshBasicMaterial({
      color: outerColor,
      transparent: true,
      opacity: 0.68,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });

    const group = new THREE.Group();
    const coreMesh = new THREE.Mesh(this.beamCylGeo, coreMat);
    const outerMesh = new THREE.Mesh(this.beamCylGeo, outerMat);
    coreMesh.scale.set(radius * 0.55, radius * 0.55, length);
    outerMesh.scale.set(radius * 1.35, radius * 1.35, length);
    group.add(coreMesh);
    group.add(outerMesh);
    group.position.copy(opts.origin);
    group.lookAt(endPoint);
    group.renderOrder = 11;
    this.scene.add(group);

    this.audio.playBeamFire(opts.massive);

    if (hit) {
      const expScale = opts.massive ? 9.2 : 4.2;
      this.explosions.spawn(hit.point, expScale, opts.massive ? 0.92 : 0.6);
      this.destruction.spawnCrater(hit.point, hit.normal, opts.massive ? 7.2 : 3.2);
      this.audio.playExplosion(opts.massive ? 1.5 : 0.85);
      this.onBeamImpact?.(hit.point, hit.normal, expScale, !!opts.massive);
    }

    const beam: MagicBeam = {
      active: true,
      team: opts.team,
      origin: opts.origin.clone(),
      dir,
      length,
      radius,
      damagePerSecond: opts.damagePerSecond ?? (opts.massive ? 48 : 26),
      knockbackForce: opts.knockbackForce ?? (opts.massive ? 115 : 72),
      age: 0,
      maxAge: duration,
      massive: !!opts.massive,
      group,
      coreMesh,
      outerMesh,
      coreMat,
      outerMat,
      endPoint,
      hitGroundOrWall: !!hit,
      hasTriggeredImpact: false,
    };

    this.beams.push(beam);
    return beam;
  }

  /**
   * Authentic Hex Shield Dispersion (reference2.mp4 @ 5.87s-7.67s):
   * NEVER bounces the projectile back at the attacker!
   * Either dissipates it right on the hex barrier with sparks & dark smoke puff,
   * OR glances it sharply sideways/diagonally harmlessly away past the player!
   */
  public disperseBolt(bolt: MagicBolt, shieldNormal: THREE.Vector3): void {
    bolt.dispersed = true;
    bolt.homingStrength = 0;

    // 55% cleanly blocked/absorbed on shield face with small puff; 45% glancing sideways scatter
    if (Math.random() < 0.55) {
      this.destruction.spawnDust(
        bolt.pos.clone(),
        shieldNormal.clone().multiplyScalar(2.5),
        0.55,
        1.7,
        0.48
      );
      this.removeBoltByRef(bolt);
      return;
    }

    // Glancing tangential sideways scatter (never back at enemy!)
    const n = shieldNormal.clone().normalize();
    const upRef = Math.abs(n.y) < 0.9 ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(1, 0, 0);
    const tangent = new THREE.Vector3().crossVectors(upRef, n).normalize();
    const bitangent = new THREE.Vector3().crossVectors(n, tangent).normalize();
    const angle = Math.random() * Math.PI * 2;

    // Strongly sideways along the shield tangent plane + slight forward graze past the defender
    const scatterDir = new THREE.Vector3()
      .addScaledVector(tangent, Math.cos(angle))
      .addScaledVector(bitangent, Math.sin(angle))
      .addScaledVector(n, -0.25 + Math.random() * 0.45)
      .normalize();

    bolt.vel.copy(scatterDir).multiplyScalar(bolt.speed * 0.95);
    bolt.maxAge = Math.min(bolt.maxAge, bolt.age + 0.65);
    bolt.mesh.lookAt(bolt.pos.clone().add(bolt.vel));
  }

  public update(
    dt: number,
    cameraPos: THREE.Vector3,
    playerPos: THREE.Vector3,
    bossPos: THREE.Vector3
  ): void {
    for (let i = this.bolts.length - 1; i >= 0; i--) {
      const b = this.bolts[i];
      if (!b.active) {
        this.removeBoltAt(i);
        continue;
      }

      b.age += dt;
      if (b.age >= b.maxAge) {
        this.removeBoltAt(i);
        continue;
      }

      if (b.homingStrength > 0 && !b.dispersed) {
        const target = b.team === 'boss' ? playerPos : bossPos;
        const desired = target.clone().sub(b.pos).normalize();
        const curDir = b.vel.clone().normalize();
        curDir.lerp(desired, Math.min(1, b.homingStrength * dt)).normalize();
        b.vel.copy(curDir).multiplyScalar(b.speed);
      }

      const stepDist = b.vel.length() * dt;
      const moveDir = b.vel.clone().normalize();

      const envHit = this.world.raycast(b.pos, moveDir, stepDist + b.radius * 0.6);
      if (envHit) {
        this.explosions.spawn(envHit.point, b.explosiveScale, b.heavyOrb ? 0.95 : 0.36);
        if (b.heavyOrb) {
          this.destruction.spawnCrater(envHit.point, envHit.normal, 7.6);
          this.audio.playExplosion(1.65);
          this.onBeamImpact?.(envHit.point, envHit.normal, b.explosiveScale, true);
        } else if (b.explosiveScale >= 1.8) {
          this.destruction.spawnCrater(envHit.point, envHit.normal, b.explosiveScale * 0.95);
          this.audio.playExplosion(0.45);
        } else {
          this.destruction.spawnDust(
            envHit.point.clone().addScaledVector(envHit.normal, 0.4),
            envHit.normal.clone().multiplyScalar(3.5),
            0.7,
            2.1,
            0.55
          );
        }
        this.removeBoltAt(i);
        continue;
      }

      b.pos.addScaledVector(b.vel, dt);
      b.mesh.position.copy(b.pos);
      if (!b.heavyOrb) {
        b.mesh.lookAt(b.pos.clone().add(b.vel));
      } else {
        const pulse = 1 + Math.sin(b.age * 38) * 0.08;
        b.mesh.scale.setScalar(b.radius * pulse);
      }

      if (b.trail) {
        b.trail.addPoint(b.pos);
        b.trail.update(dt, cameraPos);
      }
    }

    for (let i = this.beams.length - 1; i >= 0; i--) {
      const bm = this.beams[i];
      bm.age += dt;
      if (bm.age >= bm.maxAge) {
        this.scene.remove(bm.group);
        bm.coreMat.dispose();
        bm.outerMat.dispose();
        this.beams.splice(i, 1);
        continue;
      }

      const t = bm.age / bm.maxAge;
      const punch = t < 0.12 ? 0.5 + (t / 0.12) * 0.9 : 1.4 - (t - 0.12) * 1.45;
      const pulse = 1 + Math.sin(bm.age * 75) * 0.12;
      const rScale = Math.max(0.02, punch * pulse);

      bm.coreMesh.scale.set(bm.radius * 0.58 * rScale, bm.radius * 0.58 * rScale, bm.length);
      bm.outerMesh.scale.set(bm.radius * 1.42 * rScale, bm.radius * 1.42 * rScale, bm.length);
      bm.coreMat.opacity = Math.max(0, 1 - Math.pow(t, 2.2));
      bm.outerMat.opacity = Math.max(0, (1 - t) * 0.72);
    }
  }

  public removeBoltAt(index: number): void {
    const b = this.bolts[index];
    if (!b) return;
    this.scene.remove(b.mesh);
    b.coreMat.dispose();
    b.glowMat.dispose();
    if (b.trail) {
      b.trail.dispose(this.scene);
    }
    this.bolts.splice(index, 1);
  }

  public removeBoltByRef(bolt: MagicBolt): void {
    const idx = this.bolts.indexOf(bolt);
    if (idx !== -1) this.removeBoltAt(idx);
  }

  public reset(): void {
    while (this.bolts.length > 0) {
      this.removeBoltAt(0);
    }
    for (const bm of this.beams) {
      this.scene.remove(bm.group);
      bm.coreMat.dispose();
      bm.outerMat.dispose();
    }
    this.beams.length = 0;
  }
}
