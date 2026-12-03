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
  radius: number;
  age: number;
  maxAge: number;
  homingStrength: number;
  deflected: boolean;
  reflected: boolean;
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
  radius?: number;
  homingStrength?: number;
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

  // Shared teardrop geometries (fiery anime teardrop projectile like reference2.mp4 @ 7.52s)
  private coreGeo: THREE.BufferGeometry;
  private glowGeo: THREE.BufferGeometry;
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

    // Stylized teardrop geometry elongated along +Z
    this.coreGeo = new THREE.SphereGeometry(0.45, 10, 8);
    this.coreGeo.scale(0.65, 0.65, 2.35);

    this.glowGeo = new THREE.SphereGeometry(0.68, 10, 8);
    this.glowGeo.scale(0.82, 0.82, 2.85);

    // Beam cylinder aligned along +Z from 0 to 1
    this.beamCylGeo = new THREE.CylinderGeometry(1, 1, 1, 14, 1, true);
    this.beamCylGeo.rotateX(Math.PI / 2);
    this.beamCylGeo.translate(0, 0, 0.5);
  }

  public spawnBolt(opts: BoltSpawnOptions): MagicBolt {
    const dir = opts.direction.clone().normalize();
    const speed = opts.speed ?? 92;
    const radius = opts.radius ?? 0.65;

    const defaultCore = opts.team === 'player' ? 0xe8fdff : 0xfff7c2;
    const defaultGlow = opts.team === 'player' ? 0x3ec8ff : 0xff5a20;

    const coreMat = new THREE.MeshBasicMaterial({
      color: opts.colorCore ?? defaultCore,
    });
    const glowMat = new THREE.MeshBasicMaterial({
      color: opts.colorGlow ?? defaultGlow,
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const group = new THREE.Group();
    const core = new THREE.Mesh(this.coreGeo, coreMat);
    const glow = new THREE.Mesh(this.glowGeo, glowMat);
    group.add(core);
    group.add(glow);
    group.position.copy(opts.origin);
    group.scale.setScalar(radius / 0.65);
    group.lookAt(opts.origin.clone().add(dir));
    this.scene.add(group);

    let trail: RibbonTrail | null = null;
    if (opts.withTrail) {
      trail = new RibbonTrail(this.scene, {
        maxPoints: 18,
        width: radius * 0.42,
        maxAge: 0.24,
        color: opts.colorGlow ?? defaultGlow,
        minSpacing: 0.6,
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
      damage: opts.damage ?? 8,
      radius,
      age: 0,
      maxAge: 4.0,
      homingStrength: opts.homingStrength ?? 0,
      deflected: false,
      reflected: false,
      explosiveScale: opts.explosiveScale ?? 1.55,
      mesh: group,
      coreMat,
      glowMat,
      trail,
    };

    // Cap max concurrent bolts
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

    // Immediate environmental explosion & crater where beam strikes terrain/monolith
    if (hit) {
      const expScale = opts.massive ? 8.8 : 4.2;
      this.explosions.spawn(hit.point, expScale, opts.massive ? 0.92 : 0.6);
      this.destruction.spawnCrater(hit.point, hit.normal, opts.massive ? 6.8 : 3.2);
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
   * Physically deflects a bolt off a Hex Shield (glancing ricochet OR aimed reflection!).
   */
  public deflectBolt(
    bolt: MagicBolt,
    shieldNormal: THREE.Vector3,
    reflectTargetPos?: THREE.Vector3
  ): void {
    bolt.deflected = true;
    bolt.age = Math.min(bolt.age, 1.2);
    bolt.homingStrength = 0;

    if (reflectTargetPos) {
      // Overguard Perfect Reflect: fire straight back at Boss with amplified cyan-gold energy!
      bolt.reflected = true;
      bolt.team = 'player';
      bolt.speed = Math.max(bolt.speed * 1.45, 130);
      bolt.damage *= 2.2;
      bolt.explosiveScale = 2.6;
      const toBoss = reflectTargetPos.clone().sub(bolt.pos).normalize();
      bolt.vel.copy(toBoss).multiplyScalar(bolt.speed);
      bolt.coreMat.color.setHex(0xffffff);
      bolt.glowMat.color.setHex(0x47ecff);
    } else {
      // Auto-Defense Dispersion Deflect (exact stickman diagram from reference2.mp4!)
      const incoming = bolt.vel.clone().normalize();
      const refl = incoming.reflect(shieldNormal.clone().normalize());
      // Add crisp dramatic outward scatter angle (30-55 degrees off incoming axis)
      const jitter = new THREE.Vector3(
        (Math.random() - 0.5) * 1.15,
        (Math.random() - 0.5) * 1.05,
        (Math.random() - 0.5) * 1.15
      );
      refl.add(jitter).normalize();
      bolt.vel.copy(refl).multiplyScalar(bolt.speed * 0.96);
      bolt.maxAge = Math.min(bolt.maxAge, bolt.age + 1.1);
    }
    bolt.mesh.lookAt(bolt.pos.clone().add(bolt.vel));
  }

  public update(
    dt: number,
    cameraPos: THREE.Vector3,
    playerPos: THREE.Vector3,
    bossPos: THREE.Vector3
  ): void {
    // 1. Update Bolts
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

      // Gentle curving homing behavior (matches curving arcs in reference.mp4 @ 2.81s!)
      if (b.homingStrength > 0 && !b.deflected) {
        const target = b.team === 'boss' ? playerPos : bossPos;
        const desired = target.clone().sub(b.pos).normalize();
        const curDir = b.vel.clone().normalize();
        curDir.lerp(desired, Math.min(1, b.homingStrength * dt)).normalize();
        b.vel.copy(curDir).multiplyScalar(b.speed);
      }

      const stepDist = b.vel.length() * dt;
      const moveDir = b.vel.clone().normalize();

      // Raycast step against arena floor & monoliths
      const envHit = this.world.raycast(b.pos, moveDir, stepDist + b.radius * 0.6);
      if (envHit) {
        this.explosions.spawn(envHit.point, b.explosiveScale, 0.36);
        if (b.explosiveScale >= 1.8) {
          this.destruction.spawnCrater(envHit.point, envHit.normal, b.explosiveScale * 0.9);
          this.audio.playExplosion(0.42);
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
      b.mesh.lookAt(b.pos.clone().add(b.vel));

      if (b.trail) {
        b.trail.addPoint(b.pos);
        b.trail.update(dt, cameraPos);
      }
    }

    // 2. Update Beams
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
