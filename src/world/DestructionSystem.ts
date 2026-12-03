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
  startScale: number;
  maxScale: number;
  rot: number;
  rotSpeed: number;
  age: number;
  maxAge: number;
  baseAlpha: number;
  flatGround: boolean;
}

interface StaticSlab {
  pos: THREE.Vector3;
  quat: THREE.Quaternion;
  scale: THREE.Vector3;
  age: number;
  maxAge: number;
}

/**
 * Generates a soft painterly billowing anime dust/smoke texture (zero faceted polyhedral balls!).
 */
function createAnimeDustTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, size, size);

  // Overlapping soft cloud lobes for organic anime smoke/dust silhouette
  const puffs: [number, number, number, number][] = [
    [128, 128, 92, 0.42],
    [92, 118, 66, 0.34],
    [164, 124, 68, 0.34],
    [126, 94, 62, 0.3],
    [118, 158, 64, 0.28],
    [152, 154, 56, 0.24],
    [88, 148, 52, 0.24],
  ];

  for (const [cx, cy, r, alpha] of puffs) {
    const grad = ctx.createRadialGradient(cx, cy, r * 0.12, cx, cy, r);
    grad.addColorStop(0, `rgba(176, 173, 168, ${alpha})`);
    grad.addColorStop(0.55, `rgba(148, 146, 142, ${alpha * 0.65})`);
    grad.addColorStop(1, 'rgba(130, 128, 126, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

export class DestructionSystem {
  private readonly maxStaticSlabs = 480;
  private readonly maxFlyingChunks = 240;
  private readonly maxDustPuffs = 220;

  private staticMesh: THREE.InstancedMesh;
  private flyingMesh: THREE.InstancedMesh;
  private dustSprites: THREE.Sprite[] = [];
  private dustTex: THREE.CanvasTexture;

  private staticSlabs: StaticSlab[] = [];
  private flyingChunks: FlyingChunk[] = [];
  private dustPuffs: DustPuff[] = [];

  private dummy = new THREE.Object3D();
  private zeroScaleMatrix = new THREE.Matrix4().makeScale(0, 0, 0);

  constructor(scene: THREE.Scene) {
    // BIG chunky charcoal-obsidian rock blocks (exact match to reference.mp4 @ 1.59s & reference2.mp4 @ 11.63s!)
    const rockGeo = new THREE.BoxGeometry(1, 1, 1);
    const rockMat = new THREE.MeshStandardMaterial({
      color: 0x1d2026,
      roughness: 0.9,
      metalness: 0.08,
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

    // Soft billowing anime dust cloud sprites (replaces faceted icosahedrons!)
    this.dustTex = createAnimeDustTexture();
    for (let i = 0; i < this.maxDustPuffs; i++) {
      const mat = new THREE.SpriteMaterial({
        map: this.dustTex,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        color: 0xd0cdc7,
      });
      const sprite = new THREE.Sprite(mat);
      sprite.visible = false;
      sprite.renderOrder = 4;
      scene.add(sprite);
      this.dustSprites.push(sprite);

      this.dustPuffs.push({
        active: false,
        pos: new THREE.Vector3(),
        vel: new THREE.Vector3(),
        startScale: 2,
        maxScale: 10,
        rot: 0,
        rotSpeed: 0,
        age: 0,
        maxAge: 2,
        baseAlpha: 0.55,
        flatGround: false,
      });
    }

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

    for (let i = 0; i < this.maxStaticSlabs; i++) {
      this.staticMesh.setMatrixAt(i, this.zeroScaleMatrix);
    }
  }

  /**
   * Massive 3D Rock Crater with HUGE dark cubes (1.6m-3.6m blocks!) erupting in a dramatic ring
   * + tall billowing anime dust cloud (matches reference2.mp4 @ 10.82s-11.63s!).
   */
  public spawnCrater(point: THREE.Vector3, normal: THREE.Vector3, radius = 6.5): void {
    const n = normal.clone().normalize();
    const upRef = Math.abs(n.y) < 0.9 ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(1, 0, 0);
    const tangent = new THREE.Vector3().crossVectors(upRef, n).normalize();
    const bitangent = new THREE.Vector3().crossVectors(n, tangent).normalize();

    // 1. Tight outer ring of HUGE chunky dark rock slabs tilted dramatically outward (like reference2.mp4 @ 11.63s!)
    const slabCount = Math.min(26, Math.max(12, Math.round(radius * 2.8)));
    for (let i = 0; i < slabCount; i++) {
      const ang = (i / slabCount) * Math.PI * 2 + (Math.random() - 0.5) * 0.22;
      const r = radius * (0.68 + Math.random() * 0.36);
      const radialDir = new THREE.Vector3()
        .addScaledVector(tangent, Math.cos(ang))
        .addScaledVector(bitangent, Math.sin(ang));

      // Big chunky rock blocks (1.4m - 3.6m!)
      const blockSize = (1.35 + Math.random() * 1.45) * Math.max(0.85, radius / 5.2);
      const pos = point
        .clone()
        .addScaledVector(radialDir, r)
        .addScaledVector(n, blockSize * 0.36 + Math.random() * 0.65);

      const tiltAxis = new THREE.Vector3().crossVectors(n, radialDir).normalize();
      const baseQuat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), n);
      const tiltQuat = new THREE.Quaternion().setFromAxisAngle(
        tiltAxis,
        0.38 + Math.random() * 0.56
      );
      const spinQuat = new THREE.Quaternion().setFromAxisAngle(n, Math.random() * Math.PI * 2);
      const quat = tiltQuat.multiply(baseQuat).multiply(spinQuat);

      this.pushStaticSlab({
        pos,
        quat,
        scale: new THREE.Vector3(
          blockSize * (1.05 + Math.random() * 0.4),
          blockSize * (0.85 + Math.random() * 0.45),
          blockSize * (0.95 + Math.random() * 0.35)
        ),
        age: 0,
        maxAge: 32 + Math.random() * 12,
      });
    }

    // 2. Heavy airborne tumbling dark rock cubes blasted high out of the crater (reference2.mp4 @ 11.41s-11.63s!)
    const flyCount = Math.min(24, Math.max(8, Math.round(radius * 2.5)));
    for (let i = 0; i < flyCount; i++) {
      const ang = Math.random() * Math.PI * 2;
      const radialDir = new THREE.Vector3()
        .addScaledVector(tangent, Math.cos(ang))
        .addScaledVector(bitangent, Math.sin(ang));

      const launchVel = new THREE.Vector3()
        .addScaledVector(n, 16 + Math.random() * (radius * 4.8))
        .addScaledVector(radialDir, 6 + Math.random() * (radius * 3.4));

      const s = 0.85 + Math.random() * Math.min(2.1, radius * 0.28);
      this.spawnFlyingChunk(
        point
          .clone()
          .addScaledVector(n, 1.0 + Math.random() * 1.4)
          .addScaledVector(radialDir, Math.random() * radius * 0.55),
        launchVel,
        new THREE.Vector3(s * (0.85 + Math.random() * 0.45), s * (0.8 + Math.random() * 0.4), s),
        2.6 + Math.random() * 1.8
      );
    }

    // 3. Soft billowing anime dust plume rising from crater center & spreading across ground!
    const dustCount = Math.min(18, Math.max(8, Math.round(radius * 2.2)));
    for (let i = 0; i < dustCount; i++) {
      const ang = Math.random() * Math.PI * 2;
      const radialDir = new THREE.Vector3()
        .addScaledVector(tangent, Math.cos(ang))
        .addScaledVector(bitangent, Math.sin(ang));
      const p = point
        .clone()
        .addScaledVector(radialDir, Math.random() * radius * 0.8)
        .addScaledVector(n, 1.2 + Math.random() * 1.8);
      const v = radialDir
        .multiplyScalar(4 + Math.random() * radius * 1.8)
        .addScaledVector(n, 3.5 + Math.random() * 6.5);
      this.spawnDust(
        p,
        v,
        radius * 1.15,
        radius * (2.6 + Math.random() * 1.4),
        1.6 + Math.random() * 1.2,
        0.58
      );
    }
  }

  /**
   * Dramatic Twin-Wall Gouged Rock Trench + Wide Sweeping Anime Ground Dust Plume
   * when player/boss skids along the ground (exact match to reference.mp4 @ 1.05s-1.91s!).
   */
  public spawnSkimDebris(pos: THREE.Vector3, vel: THREE.Vector3, intensity = 1.0): void {
    const right = new THREE.Vector3(-vel.z, 0, vel.x);
    if (right.lengthSq() > 0.001) right.normalize();
    else right.set(1, 0, 0);

    // Twin raised walls of BIG chunky dark rock blocks plowed up along both sides of the gouge!
    for (let side = -1; side <= 1; side += 2) {
      const spread = (1.6 + Math.random() * 1.6) * side * Math.min(1.5, intensity);
      const s = (0.95 + Math.random() * 1.15) * Math.min(1.65, intensity);
      const p = new THREE.Vector3(
        pos.x + right.x * spread,
        s * 0.36 + Math.random() * 0.35,
        pos.z + right.z * spread
      );
      const q = new THREE.Quaternion().setFromEuler(
        new THREE.Euler(
          (Math.random() - 0.5) * 1.2,
          Math.random() * Math.PI * 2,
          (Math.random() - 0.5) * 1.2
        )
      );
      this.pushStaticSlab({
        pos: p,
        quat: q,
        scale: new THREE.Vector3(s * 1.25, s * 0.9, s * 1.1),
        age: 0,
        maxAge: 24 + Math.random() * 8,
      });
    }

    // 2 chunky airborne rock cubes kicked sharply outward & upward from the skid
    for (let k = 0; k < 2; k++) {
      const side = k === 0 ? -1 : 1;
      const chunkVel = new THREE.Vector3(
        right.x * side * (8 + Math.random() * 14) - vel.x * 0.08,
        8 + Math.random() * 13 * intensity,
        right.z * side * (8 + Math.random() * 14) - vel.z * 0.08
      );
      const ps = (0.55 + Math.random() * 0.85) * Math.min(1.5, intensity);
      this.spawnFlyingChunk(
        new THREE.Vector3(pos.x + right.x * side * 1.2, 0.8, pos.z + right.z * side * 1.2),
        chunkVel,
        new THREE.Vector3(ps * 1.1, ps * 0.85, ps),
        1.4 + Math.random() * 0.9
      );
    }

    // Wide sweeping low billowing anime dust sheet billowing along the floor!
    for (let d = 0; d < 2; d++) {
      const side = d === 0 ? -1 : 1;
      this.spawnDust(
        new THREE.Vector3(
          pos.x + right.x * side * (1.2 + Math.random() * 2.2),
          1.4 + Math.random() * 1.2,
          pos.z + right.z * side * (1.2 + Math.random() * 2.2)
        ),
        new THREE.Vector3(
          right.x * side * (5 + Math.random() * 9) + vel.x * 0.08,
          1.8 + Math.random() * 3.2,
          right.z * side * (5 + Math.random() * 9) + vel.z * 0.08
        ),
        3.2 * intensity,
        11.5 * intensity,
        1.35 + Math.random() * 0.9,
        0.48
      );
    }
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
    maxAge: number,
    baseAlpha = 0.52
  ): void {
    let idx = this.dustPuffs.findIndex((d) => !d.active);
    if (idx === -1) idx = Math.floor(Math.random() * this.dustPuffs.length);
    const slot = this.dustPuffs[idx];
    slot.active = true;
    slot.pos.copy(pos);
    slot.vel.copy(vel);
    slot.startScale = startScale;
    slot.maxScale = maxScale;
    slot.rot = Math.random() * Math.PI * 2;
    slot.rotSpeed = (Math.random() - 0.5) * 1.4;
    slot.age = 0;
    slot.maxAge = maxAge;
    slot.baseAlpha = baseAlpha;
    slot.flatGround = false;
  }

  public update(dt: number): void {
    // 1. Update static crater/trench rock slabs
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
        const fade = s.age > s.maxAge - 1.8 ? Math.max(0, (s.maxAge - s.age) / 1.8) : 1;
        const pop = Math.min(1, s.age / 0.06);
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

    // 2. Update airborne physics rock cubes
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
      c.vel.y -= 38 * dt;
      c.pos.addScaledVector(c.vel, dt);
      if (c.pos.y < c.scale.y * 0.45) {
        c.pos.y = c.scale.y * 0.45;
        c.vel.y = -c.vel.y * 0.34;
        c.vel.x *= 0.72;
        c.vel.z *= 0.72;
      }
      c.rot.x += c.angVel.x * dt;
      c.rot.y += c.angVel.y * dt;
      c.rot.z += c.angVel.z * dt;

      const fade = c.age > c.maxAge - 0.5 ? Math.max(0, (c.maxAge - c.age) / 0.5) : 1;
      this.dummy.position.copy(c.pos);
      this.dummy.rotation.copy(c.rot);
      this.dummy.scale.copy(c.scale).multiplyScalar(fade);
      this.dummy.updateMatrix();
      this.flyingMesh.setMatrixAt(i, this.dummy.matrix);
    }
    this.flyingMesh.instanceMatrix.needsUpdate = true;

    // 3. Update soft billowing anime dust cloud sprites
    for (let i = 0; i < this.maxDustPuffs; i++) {
      const d = this.dustPuffs[i];
      const sprite = this.dustSprites[i];
      if (!d.active) {
        sprite.visible = false;
        continue;
      }
      d.age += dt;
      if (d.age >= d.maxAge) {
        d.active = false;
        sprite.visible = false;
        continue;
      }
      const t = d.age / d.maxAge;
      d.vel.multiplyScalar(Math.pow(0.22, dt));
      d.pos.addScaledVector(d.vel, dt);
      d.rot += d.rotSpeed * dt;

      const easeOut = 1 - Math.pow(1 - t, 3);
      const curScale = THREE.MathUtils.lerp(d.startScale, d.maxScale, easeOut);
      const fadeIn = Math.min(1, t / 0.12);
      const fadeOut = 1 - Math.pow(t, 1.65);

      sprite.visible = true;
      sprite.position.copy(d.pos);
      sprite.scale.set(curScale * 1.35, curScale * 0.92, 1);
      sprite.material.rotation = d.rot;
      sprite.material.opacity = d.baseAlpha * fadeIn * fadeOut;
    }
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
      this.dustSprites[i].visible = false;
    }
  }
}
