import * as THREE from 'three';

interface StormGate {
  active: boolean;
  age: number;
  life: number;
  launchDelay: number;
  fired: boolean;
  position: THREE.Vector3;
  direction: THREE.Vector3;
  orientation: THREE.Quaternion;
  scale: number;
  seed: number;
}

interface StormStreak {
  active: boolean;
  age: number;
  life: number;
  position: THREE.Vector3;
  direction: THREE.Vector3;
  orientation: THREE.Quaternion;
  scale: number;
}

const STORM_GATE_CAPACITY = 36;
const STORM_STREAK_CAPACITY = 40;
const PORTAL_NORMAL = new THREE.Vector3(0, 0, 1);
const ZERO_SCALE = new THREE.Vector3(0, 0, 0);

/**
 * Batched, non-colliding Gates and lance streaks for the Gate Storm Ultimate.
 * The ornate, colliding relics still use ProjectileSystem; this layer makes the
 * surrounding barrage feel vast without simulating dozens of extra projectiles.
 */
export class GateStormVFX {
  private readonly scene: THREE.Scene;
  private readonly gates: StormGate[] = Array.from({ length: STORM_GATE_CAPACITY }, () => ({
    active: false,
    age: 0,
    life: 1.56,
    launchDelay: 0.38,
    fired: false,
    position: new THREE.Vector3(),
    direction: new THREE.Vector3(0, 0, -1),
    orientation: new THREE.Quaternion(),
    scale: 1,
    seed: 0,
  }));
  private readonly streaks: StormStreak[] = Array.from({ length: STORM_STREAK_CAPACITY }, () => ({
    active: false,
    age: 0,
    life: 0.34,
    position: new THREE.Vector3(),
    direction: new THREE.Vector3(0, 0, -1),
    orientation: new THREE.Quaternion(),
    scale: 1,
  }));

  private readonly apertureGeometry = new THREE.CircleGeometry(0.76, 28);
  private readonly outerRingGeometry = new THREE.TorusGeometry(0.94, 0.034, 5, 28);
  private readonly innerRingGeometry = new THREE.TorusGeometry(0.66, 0.017, 4, 24);
  private readonly haloRingGeometry = new THREE.TorusGeometry(1.18, 0.012, 4, 28);
  private readonly streakGeometry = new THREE.CylinderGeometry(0.012, 0.076, 1, 5, 1, true).rotateX(Math.PI / 2);

  private readonly apertureMaterial = new THREE.MeshBasicMaterial({
    color: 0x603c0b,
    transparent: true,
    opacity: 0.2,
    depthWrite: false,
    side: THREE.DoubleSide,
    toneMapped: false,
  });
  private readonly outerRingMaterial = new THREE.MeshBasicMaterial({
    color: new THREE.Color().setRGB(2.25, 1.25, 0.28),
    transparent: true,
    opacity: 0.78,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
    toneMapped: false,
  });
  private readonly innerRingMaterial = new THREE.MeshBasicMaterial({
    color: new THREE.Color().setRGB(2.8, 2.05, 0.72),
    transparent: true,
    opacity: 0.72,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
    toneMapped: false,
  });
  private readonly haloRingMaterial = new THREE.MeshBasicMaterial({
    color: new THREE.Color().setRGB(1.65, 1.0, 0.18),
    transparent: true,
    opacity: 0.52,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
    toneMapped: false,
  });
  private readonly streakMaterial = new THREE.MeshBasicMaterial({
    color: new THREE.Color().setRGB(2.9, 2.0, 0.6),
    transparent: true,
    opacity: 0.8,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
    toneMapped: false,
  });

  private readonly apertures: THREE.InstancedMesh;
  private readonly outerRings: THREE.InstancedMesh;
  private readonly innerRings: THREE.InstancedMesh;
  private readonly haloRings: THREE.InstancedMesh;
  private readonly streakMeshes: THREE.InstancedMesh;
  private readonly transform = new THREE.Object3D();
  private readonly localRoll = new THREE.Quaternion();
  private readonly zAxis = new THREE.Vector3(0, 0, 1);
  private nextGate = 0;
  private nextStreak = 0;

  constructor(scene: THREE.Scene) {
    this.scene = scene;
    this.apertures = new THREE.InstancedMesh(this.apertureGeometry, this.apertureMaterial, STORM_GATE_CAPACITY);
    this.outerRings = new THREE.InstancedMesh(this.outerRingGeometry, this.outerRingMaterial, STORM_GATE_CAPACITY);
    this.innerRings = new THREE.InstancedMesh(this.innerRingGeometry, this.innerRingMaterial, STORM_GATE_CAPACITY);
    this.haloRings = new THREE.InstancedMesh(this.haloRingGeometry, this.haloRingMaterial, STORM_GATE_CAPACITY);
    this.streakMeshes = new THREE.InstancedMesh(this.streakGeometry, this.streakMaterial, STORM_STREAK_CAPACITY);

    for (const mesh of [this.apertures, this.outerRings, this.innerRings, this.haloRings, this.streakMeshes]) {
      mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      // The instance transforms change every frame; disable stale static bounds culling.
      mesh.frustumCulled = false;
      mesh.renderOrder = 12;
    }
    this.apertures.renderOrder = 9;
    this.haloRings.renderOrder = 10;
    this.outerRings.renderOrder = 11;
    this.innerRings.renderOrder = 12;
    this.streakMeshes.renderOrder = 13;

    this.scene.add(this.apertures, this.haloRings, this.outerRings, this.innerRings, this.streakMeshes);
    this.hideAllInstances();
  }

  /** Add one lightweight Gate to the next available pooled instance. */
  public openGate(
    position: THREE.Vector3,
    direction: THREE.Vector3,
    scale: number,
    seed: number,
    options: { delay?: number; launchDelay?: number; life?: number } = {}
  ): void {
    const gate = this.gates[this.nextGate];
    this.nextGate = (this.nextGate + 1) % this.gates.length;

    gate.active = true;
    gate.age = -Math.max(0, options.delay ?? 0);
    gate.life = Math.max(0.5, options.life ?? 1.56);
    gate.launchDelay = Math.max(0, options.launchDelay ?? 0.38);
    gate.fired = false;
    gate.position.copy(position);
    gate.direction.copy(direction);
    if (gate.direction.lengthSq() < 1e-5) gate.direction.set(0, 0, -1);
    else gate.direction.normalize();
    gate.orientation.setFromUnitVectors(PORTAL_NORMAL, gate.direction);
    gate.scale = Math.max(0.1, scale);
    gate.seed = seed * 0.173;
  }

  public update(dt: number): void {
    this.updateGates(dt);
    this.updateStreaks(dt);
  }

  public reset(): void {
    this.nextGate = 0;
    this.nextStreak = 0;
    for (const gate of this.gates) {
      gate.active = false;
      gate.age = 0;
      gate.fired = false;
    }
    for (const streak of this.streaks) {
      streak.active = false;
      streak.age = 0;
    }
    this.hideAllInstances();
  }

  public dispose(): void {
    this.scene.remove(this.apertures, this.haloRings, this.outerRings, this.innerRings, this.streakMeshes);
    this.apertureGeometry.dispose();
    this.outerRingGeometry.dispose();
    this.innerRingGeometry.dispose();
    this.haloRingGeometry.dispose();
    this.streakGeometry.dispose();
    this.apertureMaterial.dispose();
    this.outerRingMaterial.dispose();
    this.innerRingMaterial.dispose();
    this.haloRingMaterial.dispose();
    this.streakMaterial.dispose();
  }

  private updateGates(dt: number): void {
    let instanceCount = 0;
    for (let i = 0; i < this.gates.length; i++) {
      const gate = this.gates[i];
      if (!gate.active) {
        this.hideGateInstance(i);
        continue;
      }

      gate.age += dt;
      if (gate.age < 0) {
        this.hideGateInstance(i);
        continue;
      }
      if (gate.age >= gate.life) {
        gate.active = false;
        this.hideGateInstance(i);
        continue;
      }

      if (!gate.fired && gate.age >= gate.launchDelay) {
        gate.fired = true;
        this.spawnStreak(gate);
      }

      const openT = THREE.MathUtils.clamp(gate.age / 0.17, 0, 1);
      const openEase = 1 - Math.pow(1 - openT, 3);
      const close = 1 - THREE.MathUtils.smoothstep(gate.age, gate.life - 0.24, gate.life);
      const pulse = 1 + Math.sin(gate.age * 19 + gate.seed) * 0.026;
      const gateScale = gate.scale * openEase * close * pulse;
      if (gateScale <= 0.001) {
        this.hideGateInstance(i);
        continue;
      }

      this.writeGateMatrix(this.apertures, i, gate, gateScale, gate.seed * 0.4);
      this.writeGateMatrix(this.haloRings, i, gate, gateScale, -gate.age * 2.1 + gate.seed);
      this.writeGateMatrix(this.outerRings, i, gate, gateScale, gate.age * 4.0 + gate.seed);
      this.writeGateMatrix(this.innerRings, i, gate, gateScale, -gate.age * 7.2 - gate.seed * 0.7);
      instanceCount = i + 1;
    }

    this.apertures.count = instanceCount;
    this.haloRings.count = instanceCount;
    this.outerRings.count = instanceCount;
    this.innerRings.count = instanceCount;
    this.apertures.instanceMatrix.needsUpdate = true;
    this.haloRings.instanceMatrix.needsUpdate = true;
    this.outerRings.instanceMatrix.needsUpdate = true;
    this.innerRings.instanceMatrix.needsUpdate = true;
  }

  private updateStreaks(dt: number): void {
    let instanceCount = 0;
    for (let i = 0; i < this.streaks.length; i++) {
      const streak = this.streaks[i];
      if (!streak.active) {
        this.hideInstance(this.streakMeshes, i);
        continue;
      }

      streak.age += dt;
      const progress = THREE.MathUtils.clamp(streak.age / streak.life, 0, 1);
      if (progress >= 1) {
        streak.active = false;
        this.hideInstance(this.streakMeshes, i);
        continue;
      }

      const fade = 1 - THREE.MathUtils.smoothstep(progress, 0.68, 1);
      const travel = progress * 64;
      this.transform.position
        .copy(streak.position)
        .addScaledVector(streak.direction, 6 + travel);
      this.transform.quaternion.copy(streak.orientation);
      this.transform.scale.set(
        streak.scale * 0.15 * fade,
        streak.scale * 0.15 * fade,
        14 * fade
      );
      this.transform.updateMatrix();
      this.streakMeshes.setMatrixAt(i, this.transform.matrix);
      instanceCount = i + 1;
    }
    this.streakMeshes.count = instanceCount;
    this.streakMeshes.instanceMatrix.needsUpdate = true;
  }

  private spawnStreak(gate: StormGate): void {
    const streak = this.streaks[this.nextStreak];
    this.nextStreak = (this.nextStreak + 1) % this.streaks.length;
    streak.active = true;
    streak.age = 0;
    streak.life = 0.34;
    streak.position.copy(gate.position);
    streak.direction.copy(gate.direction);
    streak.orientation.copy(gate.orientation);
    streak.scale = gate.scale;
  }

  private writeGateMatrix(
    mesh: THREE.InstancedMesh,
    index: number,
    gate: StormGate,
    scale: number,
    angle: number
  ): void {
    this.transform.position.copy(gate.position);
    this.localRoll.setFromAxisAngle(this.zAxis, angle);
    this.transform.quaternion.copy(gate.orientation).multiply(this.localRoll);
    this.transform.scale.setScalar(scale);
    this.transform.updateMatrix();
    mesh.setMatrixAt(index, this.transform.matrix);
  }

  private hideGateInstance(index: number): void {
    this.hideInstance(this.apertures, index);
    this.hideInstance(this.haloRings, index);
    this.hideInstance(this.outerRings, index);
    this.hideInstance(this.innerRings, index);
  }

  private hideAllInstances(): void {
    for (let i = 0; i < this.gates.length; i++) this.hideGateInstance(i);
    for (let i = 0; i < this.streaks.length; i++) this.hideInstance(this.streakMeshes, i);
    this.apertures.count = 0;
    this.haloRings.count = 0;
    this.outerRings.count = 0;
    this.innerRings.count = 0;
    this.streakMeshes.count = 0;
    this.apertures.instanceMatrix.needsUpdate = true;
    this.haloRings.instanceMatrix.needsUpdate = true;
    this.outerRings.instanceMatrix.needsUpdate = true;
    this.innerRings.instanceMatrix.needsUpdate = true;
    this.streakMeshes.instanceMatrix.needsUpdate = true;
  }

  private hideInstance(mesh: THREE.InstancedMesh, index: number): void {
    this.transform.position.set(0, 0, 0);
    this.transform.quaternion.identity();
    this.transform.scale.copy(ZERO_SCALE);
    this.transform.updateMatrix();
    mesh.setMatrixAt(index, this.transform.matrix);
  }
}
