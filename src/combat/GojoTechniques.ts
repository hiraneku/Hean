import * as THREE from 'three';
import type { AudioSystem } from '../engine/AudioSystem';
import type { ArenaWorld } from '../world/ArenaWorld';
import type { DestructionSystem } from '../world/DestructionSystem';
import type { BossAI } from './BossAI';
import type { BoltSweepContact, MagicBolt, ProjectileSystem } from './ProjectileSystem';
import { RibbonTrail } from '../vfx/RibbonTrail.ts';
import {
  GOJO_BLUE,
  GOJO_PURPLE,
  GOJO_RED,
  purpleImpactScarKind,
  redShotStats,
  sweptSphereContactFraction,
} from '../spells/GojoTechniquesConfig.ts';

interface BlueField {
  group: THREE.Group;
  core: THREE.Mesh<THREE.SphereGeometry, THREE.MeshBasicMaterial>;
  aura: THREE.Mesh<THREE.SphereGeometry, THREE.MeshBasicMaterial>;
  innerRing: THREE.Mesh<THREE.TorusGeometry, THREE.MeshBasicMaterial>;
  outerRing: THREE.Mesh<THREE.TorusGeometry, THREE.MeshBasicMaterial>;
  rays: THREE.LineSegments<THREE.BufferGeometry, THREE.LineBasicMaterial>;
  materials: Array<{ material: THREE.Material; opacity: number }>;
  trail: RibbonTrail;
  center: THREE.Vector3;
  previousCenter: THREE.Vector3;
  target: THREE.Vector3;
  aimOrigin: THREE.Vector3;
  aimDirection: THREE.Vector3;
  aimPoint: THREE.Vector3;
  phase: 'travel' | 'field';
  age: number;
  fieldAge: number;
  sweepAge: number;
  fadeRemaining: number;
  debrisTimer: number;
  pulseTimer: number;
  visualTime: number;
  sweepActive: boolean;
}

interface ScarEffect {
  group: THREE.Group;
  materials: Array<{ material: THREE.MeshBasicMaterial; opacity: number }>;
  age: number;
  lifetime: number;
  crescent: boolean;
}

export class GojoTechniques {
  private readonly scene: THREE.Scene;
  private readonly world: ArenaWorld;
  private readonly destruction: DestructionSystem;
  private readonly projectiles: ProjectileSystem;
  private readonly audio: AudioSystem;
  private readonly canFuse: () => boolean;
  private readonly onFusion: (point: THREE.Vector3, direction: THREE.Vector3) => boolean;

  private readonly sphereGeo = new THREE.SphereGeometry(1, 22, 16);
  private readonly torusGeo = new THREE.TorusGeometry(1, 0.045, 7, 44);
  private readonly scarRingGeo = new THREE.RingGeometry(0.89, 1, 72);
  private readonly scarDiskGeo = new THREE.CircleGeometry(1, 72);
  private readonly scarCrescentGeo = this.createCrescentGeometry();
  private readonly scarArcGeo = new THREE.RingGeometry(0.84, 1, 72, 1, 0.26, Math.PI * 1.55);
  private readonly sharedGeometries = new Set<THREE.BufferGeometry>([
    this.sphereGeo,
    this.torusGeo,
    this.scarRingGeo,
    this.scarDiskGeo,
    this.scarCrescentGeo,
    this.scarArcGeo,
  ]);

  private blue: BlueField | null = null;
  private redChargeGroup = new THREE.Group();
  private redChargeCore: THREE.Mesh<THREE.SphereGeometry, THREE.MeshBasicMaterial>;
  private redChargeAura: THREE.Mesh<THREE.SphereGeometry, THREE.MeshBasicMaterial>;
  private redChargeRing: THREE.Mesh<THREE.TorusGeometry, THREE.MeshBasicMaterial>;
  private redChargeRing2: THREE.Mesh<THREE.TorusGeometry, THREE.MeshBasicMaterial>;
  private redChargeMaterials: Array<{ material: THREE.Material; opacity: number }> = [];
  private redCharge = 0;
  private redChargeTime = 0;
  private readonly scars: ScarEffect[] = [];

  constructor(
    scene: THREE.Scene,
    world: ArenaWorld,
    destruction: DestructionSystem,
    projectiles: ProjectileSystem,
    audio: AudioSystem,
    canFuse: () => boolean,
    onFusion: (point: THREE.Vector3, direction: THREE.Vector3) => boolean,
  ) {
    this.scene = scene;
    this.world = world;
    this.destruction = destruction;
    this.projectiles = projectiles;
    this.audio = audio;
    this.canFuse = canFuse;
    this.onFusion = onFusion;

    const chargeCoreMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 1,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const chargeAuraMat = new THREE.MeshBasicMaterial({
      color: 0xff2346,
      transparent: true,
      opacity: 0.48,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const chargeRingMat = new THREE.MeshBasicMaterial({
      color: 0xff8296,
      transparent: true,
      opacity: 0.88,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const chargeRingMat2 = chargeRingMat.clone();
    chargeRingMat2.color.setHex(0xffffff);
    this.redChargeCore = new THREE.Mesh(this.sphereGeo, chargeCoreMat);
    this.redChargeAura = new THREE.Mesh(this.sphereGeo, chargeAuraMat);
    this.redChargeRing = new THREE.Mesh(this.torusGeo, chargeRingMat);
    this.redChargeRing2 = new THREE.Mesh(this.torusGeo, chargeRingMat2);
    this.redChargeCore.scale.setScalar(0.78);
    this.redChargeAura.scale.setScalar(1.62);
    this.redChargeRing.scale.setScalar(1.12);
    this.redChargeRing.rotation.x = Math.PI * 0.5;
    this.redChargeRing2.scale.setScalar(1.48);
    this.redChargeRing2.rotation.y = Math.PI * 0.5;
    this.redChargeGroup.add(this.redChargeAura, this.redChargeRing, this.redChargeRing2, this.redChargeCore);
    this.redChargeGroup.visible = false;
    this.redChargeGroup.renderOrder = 12;
    this.scene.add(this.redChargeGroup);
    this.redChargeMaterials = [
      { material: chargeCoreMat, opacity: 1 },
      { material: chargeAuraMat, opacity: 0.48 },
      { material: chargeRingMat, opacity: 0.88 },
      { material: chargeRingMat2, opacity: 0.88 },
    ];
  }

  public castBlue(origin: THREE.Vector3, direction: THREE.Vector3, aimPoint: THREE.Vector3): void {
    this.clearBlue();
    const forward = direction.clone().normalize();
    const target = this.resolveAimTarget(origin, forward, aimPoint, false);
    const start = origin.clone().addScaledVector(forward, 2.2);
    const materials: BlueField['materials'] = [];
    const group = new THREE.Group();
    group.renderOrder = 11;

    const makeMat = (color: number, opacity: number, additive = true): THREE.MeshBasicMaterial => {
      const material = new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity,
        blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
      });
      materials.push({ material, opacity });
      return material;
    };

    const auraMat = makeMat(0x258aff, 0.11);
    const coreMat = makeMat(0xe6fbff, 0.96);
    const innerMat = makeMat(0x63d9ff, 0.94);
    const outerMat = makeMat(0xa6e9ff, 0.74);
    const rayMat = new THREE.LineBasicMaterial({
      color: 0x8feaff,
      transparent: true,
      opacity: 0.56,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    materials.push({ material: rayMat, opacity: 0.56 });

    const aura = new THREE.Mesh(this.sphereGeo, auraMat);
    aura.scale.setScalar(5.1);
    const core = new THREE.Mesh(this.sphereGeo, coreMat);
    core.scale.setScalar(1.28);
    const innerRing = new THREE.Mesh(this.torusGeo, innerMat);
    innerRing.scale.setScalar(2.02);
    innerRing.rotation.set(0.45, 0.28, 0.12);
    const outerRing = new THREE.Mesh(this.torusGeo, outerMat);
    outerRing.scale.setScalar(3.38);
    outerRing.rotation.set(1.15, 0.05, 0.6);
    const rays = new THREE.LineSegments(this.createInwardRays(), rayMat);
    group.add(aura, outerRing, rays, innerRing, core);
    group.position.copy(start);
    this.scene.add(group);

    const trail = new RibbonTrail(this.scene, {
      maxPoints: 30,
      width: 1.2,
      maxAge: 0.42,
      color: 0x31baff,
      minSpacing: 0.34,
    });
    trail.addPoint(start);

    const field: BlueField = {
      group,
      core,
      aura,
      innerRing,
      outerRing,
      rays,
      materials,
      trail,
      center: start,
      previousCenter: start.clone(),
      target,
      aimOrigin: origin.clone(),
      aimDirection: forward,
      aimPoint: aimPoint.clone(),
      phase: 'travel',
      age: 0,
      fieldAge: 0,
      sweepAge: 0,
      fadeRemaining: 0,
      debrisTimer: 0,
      pulseTimer: 0,
      visualTime: 0,
      sweepActive: false,
    };
    this.blue = field;
    this.audio.playMagicBolt(false);
    if (start.distanceToSquared(target) < 3.2 * 3.2) this.enterBlueField(field, target);
  }

  /** Called while FIRE remains down; target direction has no yaw/pitch restriction. */
  public setBlueSweep(
    active: boolean,
    origin: THREE.Vector3,
    direction: THREE.Vector3,
    aimPoint: THREE.Vector3,
  ): void {
    const field = this.blue;
    if (!field) return;
    if (active) {
      if (!field.sweepActive) {
        field.sweepActive = true;
        field.sweepAge = 0;
        field.fadeRemaining = 0;
      }
      field.aimOrigin.copy(origin);
      field.aimDirection.copy(direction).normalize();
      field.aimPoint.copy(aimPoint);
      field.target.copy(this.resolveAimTarget(origin, direction, aimPoint, true));
      return;
    }
    if (field.sweepActive) {
      field.sweepActive = false;
      field.fadeRemaining = GOJO_BLUE.releaseFade;
    }
  }

  public cancelBlueSweep(): void {
    const field = this.blue;
    if (!field || !field.sweepActive) return;
    field.sweepActive = false;
    field.fadeRemaining = GOJO_BLUE.releaseFade;
  }

  public setRedCharge(
    visible: boolean,
    origin: THREE.Vector3,
    direction: THREE.Vector3,
    progress: number,
  ): void {
    if (!visible) {
      this.redCharge = 0;
      this.redChargeGroup.visible = false;
      return;
    }
    const forward = direction.clone().normalize();
    this.redCharge = THREE.MathUtils.clamp(progress, 0, 1);
    this.redChargeGroup.visible = true;
    this.redChargeGroup.position.copy(origin).addScaledVector(forward, 2.7);
    this.redChargeGroup.lookAt(this.redChargeGroup.position.clone().add(forward));
    const compress = 0.68 + this.redCharge * 0.88;
    this.redChargeGroup.scale.setScalar(compress);
    const pulse = 1 + Math.sin(this.redChargeTime * (13 + this.redCharge * 27)) * (0.035 + this.redCharge * 0.085);
    this.redChargeCore.scale.setScalar(0.78 + this.redCharge * 0.56 * pulse);
    this.redChargeAura.scale.setScalar((1.62 + this.redCharge * 1.18) * pulse);
    this.redChargeRing.scale.setScalar(1.12 + this.redCharge * 0.92);
    this.redChargeRing2.scale.setScalar(1.48 + this.redCharge * 1.14);
    for (const { material, opacity } of this.redChargeMaterials) {
      material.opacity = opacity * (0.64 + this.redCharge * 0.36);
    }
  }

  public fireRed(origin: THREE.Vector3, direction: THREE.Vector3, charge: number): void {
    const stats = redShotStats(charge);
    const dir = direction.clone().normalize();
    this.projectiles.spawnBolt({
      team: 'player',
      style: 'gojo_red',
      gojoTechnique: 'red',
      gojoCharge: stats.charge,
      origin,
      direction: dir,
      speed: stats.speed,
      damage: stats.damage,
      knockbackForce: stats.knockback,
      radius: 1.02 + stats.charge * 0.26,
      visualScale: stats.visualScale,
      maxAge: GOJO_RED.maxRange / Math.max(1, stats.speed),
      explosiveScale: stats.charged ? 4.4 : 2.45,
      withTrail: true,
      trailAge: stats.charged ? 0.62 : 0.48,
      trailWidth: 0.88 + stats.charge * 0.52,
    });
    this.redChargeGroup.visible = false;
    this.audio.playMagicBolt(false);
  }

  /** Resolves a real Red-vs-Blue contact up to the first terrain, shield, or Boss collision. */
  public resolveBoltContact(
    bolt: MagicBolt,
    end: THREE.Vector3,
    wallDistance: number,
    maxContactFraction = 1,
  ): BoltSweepContact | null {
    const field = this.blue;
    if (!field || bolt.gojoTechnique !== 'red' || !bolt.active || field.fadeRemaining > 0) return null;

    const relativeStart = bolt.pos.clone().sub(field.previousCenter);
    const relativeEnd = end.clone().sub(field.center);
    const blueRadius = (field.phase === 'field' ? GOJO_BLUE.fieldRadius : 2.2) + bolt.radius;
    const fraction = sweptSphereContactFraction(relativeStart, relativeEnd, new THREE.Vector3(), blueRadius);
    if (fraction === null || fraction > maxContactFraction + 1e-6) return null;
    const segmentLength = bolt.pos.distanceTo(end);
    if (segmentLength * fraction > wallDistance + 0.02) return null;

    const point = bolt.pos.clone().lerp(end, fraction);
    const direction = bolt.vel.lengthSq() > 1e-6 ? bolt.vel.clone().normalize() : new THREE.Vector3(0, 0, -1);
    if (!this.canFuse() || !this.onFusion(point.clone(), direction.clone())) return null;
    this.fuseAt(point, direction);
    return { kind: 'fusion', point };
  }

  public onPurpleTerrainImpact(
    bolt: MagicBolt,
    point: THREE.Vector3,
    normal: THREE.Vector3,
  ): void {
    const crescent = purpleImpactScarKind(bolt.vel, normal) === 'crescent';
    this.spawnScar(point, normal, bolt.vel, crescent);
    const outward = normal.clone().normalize();
    this.destruction.spawnDust(
      point.clone().addScaledVector(outward, 0.75),
      outward.multiplyScalar(16).add(new THREE.Vector3(0, 4, 0)),
      2.6,
      11.5,
      0.9,
      0.68,
      false,
      0x9b69dc,
    );
  }

  public update(dt: number, boss: BossAI, cameraPos: THREE.Vector3): void {
    if (dt <= 0) return;
    this.redChargeTime += dt;
    this.updateRedCharge(dt);
    this.updateScars(dt);
    if (!this.blue) return;

    const field = this.blue;
    field.age += dt;
    field.visualTime += dt;
    field.previousCenter.copy(field.center);

    if (field.sweepActive) {
      field.sweepAge += dt;
      field.target.copy(this.resolveAimTarget(field.aimOrigin, field.aimDirection, field.aimPoint, true));
      if (field.sweepAge >= GOJO_BLUE.sweepDuration) {
        field.sweepActive = false;
        field.fadeRemaining = GOJO_BLUE.releaseFade;
      }
    }

    if (field.phase === 'travel') {
      this.moveBlue(field, GOJO_BLUE.travelSpeed * dt);
      if (field.phase === 'travel' && field.age > 2.4) this.enterBlueField(field, field.center);
    } else {
      field.fieldAge += dt;
      if (field.sweepActive) {
        this.moveBlue(field, GOJO_BLUE.travelSpeed * 1.35 * dt);
      }
      field.pulseTimer -= dt;
      field.debrisTimer -= dt;
      if (field.pulseTimer <= 0) {
        field.pulseTimer = GOJO_BLUE.environmentPulseInterval;
        const broken = this.world.damageBreakableNear(
          field.center,
          Math.max(6.2, GOJO_BLUE.fieldRadius * 1.65),
          GOJO_BLUE.environmentPulseDamage,
        );
        for (const pillar of broken) {
          this.destruction.shatterPillar(pillar.center, pillar.size);
        }
      }
      if (field.debrisTimer <= 0) {
        field.debrisTimer = 0.105;
        this.spawnInwardDebris(field);
      }

      if (this.hasLineOfSight(field.center, boss.pos)) {
        boss.applyGojoBluePull(field.center, dt, GOJO_BLUE.pullRadius, GOJO_BLUE.pullAcceleration);
      }
      this.pullHostileProjectiles(field, dt);

      if (field.sweepActive && field.fieldAge >= GOJO_BLUE.sweepDuration) {
        field.sweepActive = false;
        field.fadeRemaining = GOJO_BLUE.releaseFade;
      }
      if (field.fadeRemaining > 0) {
        field.fadeRemaining = Math.max(0, field.fadeRemaining - dt);
        if (field.fadeRemaining <= 0) {
          this.clearBlue();
          return;
        }
      } else if (!field.sweepActive && field.fieldAge >= GOJO_BLUE.fieldDuration) {
        this.clearBlue();
        return;
      }
    }

    field.group.position.copy(field.center);
    field.trail.addPoint(field.center);
    field.trail.update(dt, cameraPos);
    this.updateBlueVisual(field, dt);
  }

  public reset(): void {
    this.clearBlue();
    this.redChargeGroup.visible = false;
    this.redCharge = 0;
    for (const scar of this.scars) this.removeScar(scar);
    this.scars.length = 0;
  }

  public dispose(): void {
    this.reset();
    this.scene.remove(this.redChargeGroup);
    for (const { material } of this.redChargeMaterials) material.dispose();
    for (const geometry of this.sharedGeometries) geometry.dispose();
  }

  private fuseAt(point: THREE.Vector3, direction: THREE.Vector3): void {
    this.clearBlue();
    const dir = direction.lengthSq() > 1e-6 ? direction.clone().normalize() : new THREE.Vector3(0, 0, -1);
    this.projectiles.spawnBolt({
      team: 'player',
      style: 'hollow_purple',
      gojoTechnique: 'purple',
      origin: point.clone(),
      direction: dir,
      speed: GOJO_PURPLE.speed,
      damage: GOJO_PURPLE.damage,
      knockbackForce: 212,
      radius: GOJO_PURPLE.radius,
      visualScale: GOJO_PURPLE.radius,
      maxAge: GOJO_PURPLE.maxAge,
      heavyOrb: true,
      piercesDefense: true,
      explosiveScale: GOJO_PURPLE.impactRadius,
      withTrail: true,
      trailAge: 0.86,
      trailWidth: 4.0,
      colorGlow: 0xb86bff,
    });
    this.audio.playBeamFire(true);
  }

  private enterBlueField(field: BlueField, point: THREE.Vector3): void {
    field.phase = 'field';
    field.center.copy(point);
    field.target.copy(point);
    field.fieldAge = 0;
    field.debrisTimer = 0.025;
    field.pulseTimer = 0;
    field.trail.setFade(0.78);
  }

  private moveBlue(field: BlueField, maxStep: number): void {
    const delta = field.target.clone().sub(field.center);
    const distance = delta.length();
    if (distance < 0.01) {
      if (field.phase === 'travel') this.enterBlueField(field, field.target);
      return;
    }
    delta.multiplyScalar(1 / distance);
    const step = Math.min(distance, Math.max(0, maxStep));
    if (step <= 0) return;

    const hit = this.world.raycast(field.center, delta, step + 0.42);
    if (hit && hit.distance <= step + 0.08) {
      const surfacePoint = hit.point.clone().addScaledVector(hit.normal, 0.55);
      if (field.phase === 'travel') this.enterBlueField(field, surfacePoint);
      else field.center.copy(surfacePoint);
      return;
    }

    field.center.addScaledVector(delta, step);
    if (field.phase === 'travel' && distance <= step + 0.02) {
      this.enterBlueField(field, field.target);
    }
  }

  private resolveAimTarget(
    origin: THREE.Vector3,
    direction: THREE.Vector3,
    aimPoint: THREE.Vector3,
    sweep: boolean,
  ): THREE.Vector3 {
    const toAim = aimPoint.clone().sub(origin);
    if (toAim.lengthSq() < 0.01) toAim.copy(direction);
    const distance = toAim.length();
    const maxRange = sweep ? GOJO_BLUE.sweepRange : GOJO_BLUE.range;
    const targetDistance = THREE.MathUtils.clamp(distance, 8, maxRange);
    const dir = toAim.normalize();
    const hit = this.world.raycast(origin, dir, targetDistance + 0.15);
    if (hit && hit.distance <= targetDistance + 0.1) {
      return hit.point.clone().addScaledVector(hit.normal, 0.55);
    }
    return origin.clone().addScaledVector(dir, targetDistance);
  }

  private hasLineOfSight(from: THREE.Vector3, to: THREE.Vector3): boolean {
    const delta = to.clone().sub(from);
    const distance = delta.length();
    if (distance < 1.5) return true;
    delta.multiplyScalar(1 / distance);
    const hit = this.world.raycast(from.clone().addScaledVector(delta, 0.3), delta, distance - 0.6);
    return hit === null || hit.distance >= distance - 0.75;
  }

  private pullHostileProjectiles(field: BlueField, dt: number): void {
    const bolts = this.projectiles.bolts;
    for (let i = bolts.length - 1; i >= 0; i--) {
      const bolt = bolts[i];
      if (
        !bolt.active ||
        bolt.team !== 'boss' ||
        bolt.dispersed ||
        bolt.stagedReveal ||
        this.projectiles.isBoltTimeFrozen(bolt)
      ) continue;

      const inward = field.center.clone().sub(bolt.pos);
      const distance = inward.length();
      if (distance >= GOJO_BLUE.pullRadius || !this.hasLineOfSight(field.center, bolt.pos)) continue;
      if (distance <= GOJO_BLUE.projectileCaptureRadius + bolt.radius * 0.3) {
        const point = bolt.pos.clone();
        this.projectiles.removeBoltAt(i);
        this.destruction.spawnDust(
          point,
          new THREE.Vector3(0, 4, 0),
          0.8,
          3.8,
          0.44,
          0.72,
          false,
          0x61cfff,
        );
        continue;
      }

      inward.multiplyScalar(1 / Math.max(0.001, distance));
      const falloff = 1 - distance / GOJO_BLUE.pullRadius;
      const speed = THREE.MathUtils.clamp(bolt.speed * (0.2 + falloff * 0.4), 22, 62);
      const desired = inward.multiplyScalar(speed);
      bolt.homingStrength = 0;
      bolt.curveStrength = 0;
      bolt.vel.lerp(desired, 1 - Math.exp(-dt * (2.2 + falloff * 3.8)));
      bolt.speed = bolt.vel.length();
      if (bolt.vel.lengthSq() > 1) bolt.mesh.lookAt(bolt.pos.clone().add(bolt.vel));
    }
  }

  private spawnInwardDebris(field: BlueField): void {
    const angle = field.visualTime * 5.3 + field.debrisTimer * 11;
    const radius = 8 + (Math.sin(field.visualTime * 7.1) * 0.5 + 0.5) * 9;
    const point = field.center.clone().add(new THREE.Vector3(
      Math.cos(angle) * radius,
      Math.sin(angle * 0.73) * radius * 0.58,
      Math.sin(angle) * radius,
    ));
    const velocity = field.center.clone().sub(point).normalize().multiplyScalar(20 + Math.sin(field.visualTime * 11) * 7);
    this.destruction.spawnDust(point, velocity, 0.42, 2.2, 0.48, 0.54, false, 0x70cfff);
    if (Math.floor(field.visualTime * 11) % 3 === 0) {
      const small = point.clone().add(new THREE.Vector3(0, 1.4, 0));
      this.destruction.spawnDust(small, velocity.clone().multiplyScalar(0.78), 0.3, 1.25, 0.38, 0.62, false, 0xc2edff);
    }
  }

  private updateBlueVisual(field: BlueField, dt: number): void {
    const pulse = 1 + Math.sin(field.visualTime * 12.5) * 0.09;
    const sweepPulse = field.sweepActive ? 1.12 : 1;
    const fade = field.fadeRemaining > 0 ? THREE.MathUtils.clamp(field.fadeRemaining / GOJO_BLUE.releaseFade, 0, 1) : 1;
    field.core.scale.setScalar(1.28 * pulse * sweepPulse);
    field.aura.scale.setScalar((5.1 + Math.sin(field.visualTime * 6.8) * 0.28) * sweepPulse);
    field.innerRing.rotation.x += dt * 1.45;
    field.innerRing.rotation.y -= dt * 0.82;
    field.outerRing.rotation.x -= dt * 0.73;
    field.outerRing.rotation.z += dt * 0.92;
    field.group.rotation.y += dt * 0.5;
    field.group.rotation.z -= dt * 0.31;
    for (const { material, opacity } of field.materials) material.opacity = opacity * fade;
    field.trail.setFade(field.phase === 'travel' ? 1 : 0.56 * fade);
  }

  private updateRedCharge(dt: number): void {
    if (!this.redChargeGroup.visible) return;
    this.redChargeRing.rotation.z += dt * (1.8 + this.redCharge * 5.5);
    this.redChargeRing2.rotation.x -= dt * (1.3 + this.redCharge * 4.5);
    const rhythm = 1 + Math.sin(this.redChargeTime * (11 + this.redCharge * 30)) * (0.045 + this.redCharge * 0.08);
    this.redChargeCore.scale.setScalar((0.78 + this.redCharge * 0.56) * rhythm);
    this.redChargeAura.scale.setScalar((1.62 + this.redCharge * 1.18) * rhythm);
  }

  private updateScars(dt: number): void {
    for (let i = this.scars.length - 1; i >= 0; i--) {
      const scar = this.scars[i];
      scar.age += dt;
      if (scar.age >= scar.lifetime) {
        this.removeScar(scar);
        this.scars.splice(i, 1);
        continue;
      }
      const fadeIn = THREE.MathUtils.smoothstep(scar.age, 0, 0.12);
      const fadeOut = 1 - THREE.MathUtils.smoothstep(scar.age, scar.lifetime * 0.66, scar.lifetime);
      const fade = fadeIn * fadeOut;
      for (const { material, opacity } of scar.materials) material.opacity = opacity * fade;
      scar.group.rotation.z += dt * (scar.crescent ? -0.018 : 0.012);
    }
  }

  private spawnScar(
    point: THREE.Vector3,
    normal: THREE.Vector3,
    direction: THREE.Vector3,
    crescent: boolean,
  ): void {
    const n = normal.clone().normalize();
    const tangent = direction.clone().addScaledVector(n, -direction.dot(n));
    if (tangent.lengthSq() < 1e-5) {
      tangent.set(1, 0, 0).addScaledVector(n, -n.x);
      if (tangent.lengthSq() < 1e-5) tangent.set(0, 1, 0).addScaledVector(n, -n.y);
    }
    tangent.normalize();
    const bitangent = new THREE.Vector3().crossVectors(n, tangent).normalize();
    const basis = new THREE.Matrix4().makeBasis(tangent, bitangent, n);
    const group = new THREE.Group();
    group.position.copy(point).addScaledVector(n, 0.14);
    group.quaternion.setFromRotationMatrix(basis);
    group.scale.setScalar(GOJO_PURPLE.scarRadius);
    group.renderOrder = 14;

    const materials: ScarEffect['materials'] = [];
    const makeMat = (color: number, opacity: number, additive: boolean): THREE.MeshBasicMaterial => {
      const material = new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity,
        blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
        polygonOffset: true,
        polygonOffsetFactor: -2,
      });
      materials.push({ material, opacity });
      return material;
    };

    const darkMat = makeMat(0x160b24, crescent ? 0.6 : 0.48, false);
    const rimMat = makeMat(0x8b4fd0, 0.82, true);
    const hotMat = makeMat(0xe7c5ff, 0.72, true);
    const fillGeometry = crescent ? this.scarCrescentGeo : this.scarDiskGeo;
    const fill = new THREE.Mesh(fillGeometry, darkMat);
    fill.position.z = -0.016;
    const rim = new THREE.Mesh(crescent ? this.scarArcGeo : this.scarRingGeo, rimMat);
    rim.position.z = 0.006;
    const inner = new THREE.Mesh(crescent ? this.scarArcGeo : this.scarRingGeo, hotMat);
    inner.scale.setScalar(crescent ? 0.72 : 0.68);
    inner.position.z = 0.018;
    group.add(fill, rim, inner);
    this.scene.add(group);
    this.scars.push({ group, materials, age: 0, lifetime: 18, crescent });

    if (this.scars.length > 8) {
      const oldest = this.scars.shift();
      if (oldest) this.removeScar(oldest);
    }
  }

  private removeScar(scar: ScarEffect): void {
    this.scene.remove(scar.group);
    for (const { material } of scar.materials) material.dispose();
  }

  private clearBlue(): void {
    if (!this.blue) return;
    this.scene.remove(this.blue.group);
    this.blue.trail.dispose(this.scene);
    this.disposeEffectGroup(this.blue.group);
    this.blue = null;
  }

  private disposeEffectGroup(group: THREE.Group): void {
    group.traverse((object) => {
      if (!(object instanceof THREE.Mesh || object instanceof THREE.LineSegments)) return;
      if (!this.sharedGeometries.has(object.geometry)) object.geometry.dispose();
      const material = object.material;
      if (Array.isArray(material)) material.forEach((item) => item.dispose());
      else material.dispose();
    });
  }

  private createInwardRays(): THREE.BufferGeometry {
    const positions: number[] = [];
    for (let i = 0; i < 30; i++) {
      const y = 1 - (i / 29) * 2;
      const radius = Math.sqrt(Math.max(0, 1 - y * y));
      const angle = i * 2.399963;
      const direction = new THREE.Vector3(Math.cos(angle) * radius, y, Math.sin(angle) * radius);
      const outer = direction.clone().multiplyScalar(4.5 + (i % 4) * 0.18);
      const inner = direction.clone().multiplyScalar(2.25 + (i % 3) * 0.12);
      positions.push(outer.x, outer.y, outer.z, inner.x, inner.y, inner.z);
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    return geometry;
  }

  private createCrescentGeometry(): THREE.BufferGeometry {
    const shape = new THREE.Shape();
    shape.absarc(0, 0, 1, 0, Math.PI * 2, false);
    const hole = new THREE.Path();
    hole.absarc(0.28, 0.08, 0.82, 0, Math.PI * 2, true);
    shape.holes.push(hole);
    return new THREE.ShapeGeometry(shape, 72);
  }
}
