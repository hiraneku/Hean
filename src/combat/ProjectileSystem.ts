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

    const defaultCore = heavyOrb ? 0xfffce0 : opts.team === 'player' ? 0xe8fdff : 0xfffce0;
    const defaultGlow = heavyOrb ? 0xff5a22 : opts.team === 'player' ? 0x3ec8ff : 0xff6228;

    const coreMat = new THREE.MeshBasicMaterial({
      color: opts.colorCore ?? defaultCore,
    });
    const glowMat = new THREE.MeshBasicMaterial({
      color: opts.colorGlow ?? defaultGlow,
      transparent: true,
      opacity: heavyOrb ? 0.56 : 0.78,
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
      const expScale = opts.massive ? 12.0 : 5.2;
      this.explosions.spawn(hit.point, expScale, opts.massive ? 0.96 : 0.6);
      this.destruction.spawnCrater(hit.point, hit.normal, opts.massive ? 9.5 : 4.5);
      this.audio.playExplosion(opts.massive ? 1.65 : 0.9);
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
   * 100% ABSORB / DISINTEGRATE ON HEX SHIELD HIT (ZERO BOUNCE, ZERO FIREBALL EXPLOSION!).
   * Exact match to reference2.mp4 (zoom_v2_f179/f183/f193/f232):
   * HexShieldSystem renders the crisp white-gold flash ring + dark/bright micro-specks,
   * while ProjectileSystem spawns ONLY a tiny wispy grey-black smoke puff and removes the bolt!
   */
  public absorbBoltOnShield(
    bolt: MagicBolt,
    shieldPos: THREE.Vector3,
    shieldNormal: THREE.Vector3
  ): void {
    bolt.dispersed = true;
    this.destruction.spawnDust(
      shieldPos.clone().addScaledVector(shieldNormal, 0.35),
      shieldNormal.clone().multiplyScalar(2.4),
      0.85,
      2.3,
      0.42,
      0.34,
      false,
      0x5e6068
    );
    this.removeBoltByRef(bolt);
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
        this.explosions.spawn(envHit.point, b.explosiveScale, b.heavyOrb ? 0.98 : 0.36);
        if (b.heavyOrb) {
          this.destruction.spawnCrater(envHit.point, envHit.normal, 10.2);
          this.audio.playExplosion(1.8);
          this.onBeamImpact?.(envHit.point, envHit.normal, b.explosiveScale, true);
        } else if (b.explosiveScale >= 1.8) {
          this.destruction.spawnCrater(envHit.point, envHit.normal, b.explosiveScale * 1.45);
          this.audio.playExplosion(0.5);
        } else {
          this.destruction.spawnDust(
            envHit.point.clone().addScaledVector(envHit.normal, 0.5),
            envHit.normal.clone().multiplyScalar(4.0),
            1.4,
            4.2,
            0.65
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
