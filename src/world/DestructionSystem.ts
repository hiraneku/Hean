import * as THREE from 'three';

interface FlyingChunk {
  active: boolean;
  pos: THREE.Vector3;
  vel: THREE.Vector3;
  rot: THREE.Euler;
  angVel: THREE.Vector3;
  scale: THREE.Vector3;
  age: number;
  maxAge: number;
}

interface DustPuff {
  active: boolean;
  pos: THREE.Vector3;
  vel: THREE.Vector3;
  scale: number;
  maxScale: number;
  age: number;
  maxAge: number;
  opacity: number;
}

interface StaticSlab {
  pos: THREE.Vector3;
  quat: THREE.Quaternion;
  scale: THREE.Vector3;
  age: number;
  maxAge: number;
}

export class DestructionSystem {
  private readonly maxStaticSlabs = 420;
  private readonly maxFlyingChunks = 240;
  private readonly maxDustPuffs = 260;

  private staticMesh: THREE.InstancedMesh;
  private flyingMesh: THREE.InstancedMesh;
  private dustMesh: THREE.InstancedMesh;

  private staticSlabs: StaticSlab[] = [];
  private flyingChunks: FlyingChunk[] = [];
  private dustPuffs: DustPuff[] = [];

  private dummy = new THREE.Object3D();
  private zeroScaleMatrix = new THREE.Matrix4().makeScale(0, 0, 0);

  constructor(scene: THREE.Scene) {
    // Dark faceted rock material (exact obsidian/charcoal chunks seen in reference.mp4 & reference2.mp4)
    const rockGeo = new THREE.BoxGeometry(1, 1, 1);
    const rockMat = new THREE.MeshStandardMaterial({
      color: 0x22252b,
      roughness: 0.92,
      metalness: 0.06,
    });

    this.staticMesh = new THREE.InstancedMesh(rockGeo, rockMat, this.maxStaticSlabs);
    this.staticMesh.castShadow = true;
    this.staticMesh.receiveShadow = true;
    this.staticMesh.frustumCulled = false;
    scene.add(this.staticMesh);

    this.flyingMesh = new THREE.InstancedMesh(rockGeo, rockMat, this.maxFlyingChunks);
    this.flyingMesh.castShadow = true;
    this.flyingMesh.receiveShadow = true;
    this.flyingMesh.frustumCulled = false;
    scene.add(this.flyingMesh);

    // Billowing warm-grey anime dust clouds
    const dustGeo = new THREE.IcosahedronGeometry(1, 1);
    const dustMat = new THREE.MeshLambertMaterial({
      color: 0xb7b3ab,
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
    });
    this.dustMesh = new THREE.InstancedMesh(dustGeo, dustMat, this.maxDustPuffs);
    this.dustMesh.frustumCulled = false;
    scene.add(this.dustMesh);

    for (let i = 0; i < this.maxFlyingChunks; i++) {
      this.flyingChunks.push({
        active: false,
        pos: new THREE.Vector3(),
        vel: new THREE.Vector3(),
        rot: new THREE.Euler(),
        angVel: new THREE.Vector3(),
        scale: new THREE.Vector3(1, 1, 1),
        age: 0,
        maxAge: 2,
      });
      this.flyingMesh.setMatrixAt(i, this.zeroScaleMatrix);
    }

    for (let i = 0; i < this.maxDustPuffs; i++) {
      this.dustPuffs.push({
        active: false,
        pos: new THREE.Vector3(),
        vel: new THREE.Vector3(),
        scale: 1,
        maxScale: 4,
        age: 0,
        maxAge: 2,
        opacity: 0.4,
      });
      this.dustMesh.setMatrixAt(i, this.zeroScaleMatrix);
    }

    for (let i = 0; i < this.maxStaticSlabs; i++) {
      this.staticMesh.setMatrixAt(i, this.zeroScaleMatrix);
    }
  }

  /**
   * Carves a 3D ring of erupted dark rock slabs + flying chunks + billowing dust (ground OR walls!).
   */
  public spawnCrater(point: THREE.Vector3, normal: THREE.Vector3, radius = 4.5): void {
    const n = normal.clone().normalize();
    const upRef = Math.abs(n.y) < 0.9 ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(1, 0, 0);
    const tangent = new THREE.Vector3().crossVectors(upRef, n).normalize();
    const bitangent = new THREE.Vector3().crossVectors(n, tangent).normalize();

    // 1. Erupted ring of tilted rock slabs around crater rim (like reference2.mp4 @ 11.63s)
    const slabCount = Math.min(22, Math.max(9, Math.round(radius * 3.4)));
    for (let i = 0; i < slabCount; i++) {
      const ang = (i / slabCount) * Math.PI * 2 + (Math.random() - 0.5) * 0.25;
      const r = radius * (0.72 + Math.random() * 0.42);
      const radialDir = new THREE.Vector3()
        .addScaledVector(tangent, Math.cos(ang))
        .addScaledVector(bitangent, Math.sin(ang));

      const pos = point
        .clone()
        .addScaledVector(radialDir, r)
        .addScaledVector(n, radius * 0.08 + Math.random() * 0.35);

      // Tilt slabs outward away from crater center
      const tiltAxis = new THREE.Vector3().crossVectors(n, radialDir).normalize();
      const baseQuat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), n);
      const tiltQuat = new THREE.Quaternion().setFromAxisAngle(
        tiltAxis,
        0.48 + Math.random() * 0.52
      );
      const spinQuat = new THREE.Quaternion().setFromAxisAngle(n, Math.random() * Math.PI * 2);
      const quat = tiltQuat.multiply(baseQuat).multiply(spinQuat);

      const s = (0.45 + Math.random() * 0.55) * (radius / 3.2);
      this.pushStaticSlab({
        pos,
        quat,
        scale: new THREE.Vector3(s * 1.25, s * 0.9, s * 1.1),
        age: 0,
        maxAge: 28 + Math.random() * 10,
      });
    }

    // 2. Airborne physics debris cubes blasted outward
    const flyCount = Math.min(28, Math.max(8, Math.round(radius * 4.2)));
    for (let i = 0; i < flyCount; i++) {
      const ang = Math.random() * Math.PI * 2;
      const radialDir = new THREE.Vector3()
        .addScaledVector(tangent, Math.cos(ang))
        .addScaledVector(bitangent, Math.sin(ang));

      const launchVel = new THREE.Vector3()
        .addScaledVector(n, 9 + Math.random() * (radius * 4.4))
        .addScaledVector(radialDir, 5 + Math.random() * (radius * 3.8));

      const s = 0.28 + Math.random() * Math.min(1.15, radius * 0.22);
      this.spawnFlyingChunk(
        point.clone().addScaledVector(n, 0.5 + Math.random() * 0.9).addScaledVector(radialDir, Math.random() * radius * 0.4),
        launchVel,
        new THREE.Vector3(s * (0.8 + Math.random() * 0.5), s * (0.7 + Math.random() * 0.5), s),
        2.2 + Math.random() * 1.8
      );
    }

    // 3. Billowing anime dust clouds
    const dustCount = Math.min(20, Math.max(6, Math.round(radius * 3.0)));
    for (let i = 0; i < dustCount; i++) {
      const ang = Math.random() * Math.PI * 2;
      const radialDir = new THREE.Vector3()
        .addScaledVector(tangent, Math.cos(ang))
        .addScaledVector(bitangent, Math.sin(ang));
      const p = point
        .clone()
        .addScaledVector(radialDir, Math.random() * radius * 0.95)
        .addScaledVector(n, 0.4 + Math.random() * 0.8);
      const v = radialDir
        .multiplyScalar(3 + Math.random() * radius * 1.4)
        .addScaledVector(n, 2.2 + Math.random() * 4.5);
      this.spawnDust(p, v, radius * 0.45, radius * (1.1 + Math.random() * 0.7), 1.3 + Math.random() * 1.1);
    }
  }

  /**
   * Gouged rock trench + ground dust wake when skimming or sliding fast near ground (reference.mp4 @ 1.59s).
   */
  public spawnSkimDebris(pos: THREE.Vector3, vel: THREE.Vector3, intensity = 1.0): void {
    const right = new THREE.Vector3(-vel.z, 0, vel.x);
    if (right.lengthSq() > 0.001) right.normalize();
    else right.set(1, 0, 0);

    // 2 small dark rock chunks left along the gouge edges
    for (let side = -1; side <= 1; side += 2) {
      const offset = (0.75 + Math.random() * 0.9) * side * intensity;
      const p = new THREE.Vector3(pos.x + right.x * offset, 0.22 + Math.random() * 0.25, pos.z + right.z * offset);
      const q = new THREE.Quaternion().setFromEuler(
        new THREE.Euler(Math.random() * 2, Math.random() * 2, Math.random() * 2)
      );
      const s = (0.34 + Math.random() * 0.44) * Math.min(1.4, intensity);
      this.pushStaticSlab({
        pos: p,
        quat: q,
        scale: new THREE.Vector3(s * 1.15, s * 0.85, s),
        age: 0,
        maxAge: 18 + Math.random() * 8,
      });
    }

    // Small flying pebble
    const pebbleVel = new THREE.Vector3(
      right.x * (Math.random() - 0.5) * 14 - vel.x * 0.12,
      4.5 + Math.random() * 7.5,
      right.z * (Math.random() - 0.5) * 14 - vel.z * 0.12
    );
    const ps = 0.24 + Math.random() * 0.34;
    this.spawnFlyingChunk(
      new THREE.Vector3(pos.x, 0.4, pos.z),
      pebbleVel,
      new THREE.Vector3(ps, ps * 0.8, ps),
      1.1 + Math.random() * 0.7
    );

    // Sweeping low ground dust cloud
    this.spawnDust(
      new THREE.Vector3(pos.x + (Math.random() - 0.5) * 1.6, 0.65, pos.z + (Math.random() - 0.5) * 1.6),
      new THREE.Vector3(right.x * (Math.random() - 0.5) * 6, 1.4 + Math.random() * 2.2, right.z * (Math.random() - 0.5) * 6),
      1.1 * intensity,
      3.8 * intensity,
      1.0 + Math.random() * 0.7
    );
  }

  private pushStaticSlab(slab: StaticSlab): void {
    if (this.staticSlabs.length >= this.maxStaticSlabs) {
      this.staticSlabs.shift();
    }
    this.staticSlabs.push(slab);
  }

  private spawnFlyingChunk(
    pos: THREE.Vector3,
    vel: THREE.Vector3,
    scale: THREE.Vector3,
    maxAge: number
  ): void {
    let slot = this.flyingChunks.find((c) => !c.active);
    if (!slot) slot = this.flyingChunks[Math.floor(Math.random() * this.flyingChunks.length)];
    slot.active = true;
    slot.pos.copy(pos);
    slot.vel.copy(vel);
    slot.rot.set(Math.random() * 6, Math.random() * 6, Math.random() * 6);
    slot.angVel.set((Math.random() - 0.5) * 11, (Math.random() - 0.5) * 11, (Math.random() - 0.5) * 11);
    slot.scale.copy(scale);
    slot.age = 0;
    slot.maxAge = maxAge;
  }

  public spawnDust(
    pos: THREE.Vector3,
    vel: THREE.Vector3,
    startScale: number,
    maxScale: number,
    maxAge: number
  ): void {
    let slot = this.dustPuffs.find((d) => !d.active);
    if (!slot) slot = this.dustPuffs[Math.floor(Math.random() * this.dustPuffs.length)];
    slot.active = true;
    slot.pos.copy(pos);
    slot.vel.copy(vel);
    slot.scale = startScale;
    slot.maxScale = maxScale;
    slot.age = 0;
    slot.maxAge = maxAge;
    slot.opacity = 0.45;
  }

  public update(dt: number): void {
    // 1. Update static crater slabs (fade/sink smoothly at end of lifetime)
    for (let i = this.staticSlabs.length - 1; i >= 0; i--) {
      const s = this.staticSlabs[i];
      s.age += dt;
      if (s.age >= s.maxAge) {
        this.staticSlabs.splice(i, 1);
      }
    }
    for (let i = 0; i < this.maxStaticSlabs; i++) {
      if (i < this.staticSlabs.length) {
        const s = this.staticSlabs[i];
        const fade = s.age > s.maxAge - 1.5 ? Math.max(0, (s.maxAge - s.age) / 1.5) : 1;
        const pop = Math.min(1, s.age / 0.08);
        const k = pop * fade;
        this.dummy.position.copy(s.pos);
        this.dummy.quaternion.copy(s.quat);
        this.dummy.scale.copy(s.scale).multiplyScalar(k);
        this.dummy.updateMatrix();
        this.staticMesh.setMatrixAt(i, this.dummy.matrix);
      } else {
        this.staticMesh.setMatrixAt(i, this.zeroScaleMatrix);
      }
    }
    this.staticMesh.instanceMatrix.needsUpdate = true;

    // 2. Update airborne physics debris chunks
    for (let i = 0; i < this.maxFlyingChunks; i++) {
      const c = this.flyingChunks[i];
      if (!c.active) {
        this.flyingMesh.setMatrixAt(i, this.zeroScaleMatrix);
        continue;
      }
      c.age += dt;
      if (c.age >= c.maxAge) {
        c.active = false;
        this.flyingMesh.setMatrixAt(i, this.zeroScaleMatrix);
        continue;
      }
      c.vel.y -= 32 * dt;
      c.pos.addScaledVector(c.vel, dt);
      if (c.pos.y < c.scale.y * 0.5) {
        c.pos.y = c.scale.y * 0.5;
        c.vel.y = -c.vel.y * 0.36;
        c.vel.x *= 0.72;
        c.vel.z *= 0.72;
      }
      c.rot.x += c.angVel.x * dt;
      c.rot.y += c.angVel.y * dt;
      c.rot.z += c.angVel.z * dt;

      const fade = c.age > c.maxAge - 0.45 ? Math.max(0, (c.maxAge - c.age) / 0.45) : 1;
      this.dummy.position.copy(c.pos);
      this.dummy.rotation.copy(c.rot);
      this.dummy.scale.copy(c.scale).multiplyScalar(fade);
      this.dummy.updateMatrix();
      this.flyingMesh.setMatrixAt(i, this.dummy.matrix);
    }
    this.flyingMesh.instanceMatrix.needsUpdate = true;

    // 3. Update billowing dust clouds
    for (let i = 0; i < this.maxDustPuffs; i++) {
      const d = this.dustPuffs[i];
      if (!d.active) {
        this.dustMesh.setMatrixAt(i, this.zeroScaleMatrix);
        continue;
      }
      d.age += dt;
      if (d.age >= d.maxAge) {
        d.active = false;
        this.dustMesh.setMatrixAt(i, this.zeroScaleMatrix);
        continue;
      }
      const t = d.age / d.maxAge;
      d.vel.multiplyScalar(Math.pow(0.18, dt));
      d.pos.addScaledVector(d.vel, dt);
      const easeOut = 1 - Math.pow(1 - t, 3);
      const shrinkEnd = t > 0.7 ? 1 - (t - 0.7) / 0.3 : 1;
      const curScale = THREE.MathUtils.lerp(d.scale, d.maxScale, easeOut) * shrinkEnd;

      this.dummy.position.copy(d.pos);
      this.dummy.rotation.set(t * 1.4, t * 2.1, 0);
      this.dummy.scale.set(curScale, curScale * 0.72, curScale);
      this.dummy.updateMatrix();
      this.dustMesh.setMatrixAt(i, this.dummy.matrix);
    }
    this.dustMesh.instanceMatrix.needsUpdate = true;
  }

  public reset(): void {
    this.staticSlabs.length = 0;
    for (let i = 0; i < this.maxStaticSlabs; i++) {
      this.staticMesh.setMatrixAt(i, this.zeroScaleMatrix);
    }
    this.staticMesh.instanceMatrix.needsUpdate = true;

    for (let i = 0; i < this.maxFlyingChunks; i++) {
      this.flyingChunks[i].active = false;
      this.flyingMesh.setMatrixAt(i, this.zeroScaleMatrix);
    }
    this.flyingMesh.instanceMatrix.needsUpdate = true;

    for (let i = 0; i < this.maxDustPuffs; i++) {
      this.dustPuffs[i].active = false;
      this.dustMesh.setMatrixAt(i, this.zeroScaleMatrix);
    }
    this.dustMesh.instanceMatrix.needsUpdate = true;
  }
}
