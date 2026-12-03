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
  color: number;
}

interface StaticSlab {
  pos: THREE.Vector3;
  quat: THREE.Quaternion;
  scale: THREE.Vector3;
  age: number;
  maxAge: number;
}

/**
 * Generates a soft layered anime smoke/dust cloud texture (matching v1_skid_particles & v2_impact_slam!).
 */
function createAnimeDustTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, size, size);

  const puffs: [number, number, number, number][] = [
    [128, 126, 94, 0.44],
    [88, 118, 68, 0.36],
    [168, 122, 70, 0.36],
    [126, 90, 62, 0.32],
    [114, 160, 66, 0.30],
    [156, 154, 58, 0.26],
    [84, 150, 52, 0.25],
    [128, 128, 52, 0.34],
  ];

  for (const [cx, cy, r, alpha] of puffs) {
    const grad = ctx.createRadialGradient(cx, cy, r * 0.1, cx, cy, r);
    grad.addColorStop(0, `rgba(255, 255, 255, ${alpha})`);
    grad.addColorStop(0.55, `rgba(232, 228, 222, ${alpha * 0.65})`);
    grad.addColorStop(1, 'rgba(205, 200, 194, 0)');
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
  private readonly maxStaticSlabs = 540;
  private readonly maxFlyingChunks = 280;
  private readonly maxDustPuffs = 260;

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
    // Irregular faceted dark-slate rocky boulders for craters & ground-skid trenches (v1_skid_particles & v2_impact_slam!)
    const boulderGeo = new THREE.DodecahedronGeometry(0.68, 0);
    const boulderMat = new THREE.MeshStandardMaterial({
      color: 0x1d2027,
      roughness: 0.92,
      metalness: 0.06,
      flatShading: true,
    });

    this.staticMesh = new THREE.InstancedMesh(boulderGeo, boulderMat, this.maxStaticSlabs);
    this.staticMesh.castShadow = true;
    this.staticMesh.receiveShadow = true;
    this.staticMesh.frustumCulled = false;
    scene.add(this.staticMesh);

    // Crisp angular flying rock chunks & tumbling sky pebbles (reference2.mp4 @ 10.90s-11.63s!)
    const chunkGeo = new THREE.DodecahedronGeometry(0.62, 0);
    this.flyingMesh = new THREE.InstancedMesh(chunkGeo, boulderMat, this.maxFlyingChunks);
    this.flyingMesh.castShadow = true;
    this.flyingMesh.receiveShadow = true;
    this.flyingMesh.frustumCulled = false;
    scene.add(this.flyingMesh);

    this.dustTex = createAnimeDustTexture();
    for (let i = 0; i < this.maxDustPuffs; i++) {
      const mat = new THREE.SpriteMaterial({
        map: this.dustTex,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        color: 0xc9c4bc,
      });
      const sp = new THREE.Sprite(mat);
      sp.visible = false;
      sp.renderOrder = 6;
      scene.add(sp);
      this.dustSprites.push(sp);

      this.dustPuffs.push({
        active: false,
        pos: new THREE.Vector3(),
        vel: new THREE.Vector3(),
        startScale: 1,
        maxScale: 4,
        rot: 0,
        rotSpeed: 0,
        age: 0,
        maxAge: 1,
        baseAlpha: 0.5,
        flatGround: false,
        color: 0xc9c4bc,
      });
    }

    for (let i = 0; i < this.maxStaticSlabs; i++) {
      this.staticMesh.setMatrixAt(i, this.zeroScaleMatrix);
    }
    this.staticMesh.instanceMatrix.needsUpdate = true;

    for (let i = 0; i < this.maxFlyingChunks; i++) {
      this.flyingChunks.push({
        active: false,
        pos: new THREE.Vector3(),
        vel: new THREE.Vector3(),
        rot: new THREE.Euler(),
        angVel: new THREE.Vector3(),
        scale: new THREE.Vector3(1, 1, 1),
        age: 0,
        maxAge: 3.0,
      });
      this.flyingMesh.setMatrixAt(i, this.zeroScaleMatrix);
    }
    this.flyingMesh.instanceMatrix.needsUpdate = true;
  }

  /**
   * Compact jagged dark boulder crater mound + warm pale billowing dust ring +
   * dark rock chips rocketing straight up into the sky (exact match to reference2.mp4 @ 10.82s-11.63s!)
   */
  public spawnCrater(point: THREE.Vector3, normal: THREE.Vector3, radius = 7.5): void {
    const n = normal.clone().normalize();
    const upRef = Math.abs(n.y) > 0.9 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0);
    const tangent = new THREE.Vector3().crossVectors(n, upRef).normalize();
    const bitangent = new THREE.Vector3().crossVectors(n, tangent).normalize();

    // 1. Tight outer mound of faceted dark boulders tilted sharply outward
    const slabCount = Math.min(28, Math.max(14, Math.floor(radius * 2.5)));
    for (let i = 0; i < slabCount; i++) {
      const angle = (i / slabCount) * Math.PI * 2 + (Math.random() - 0.5) * 0.28;
      const radialDir = tangent
        .clone()
        .multiplyScalar(Math.cos(angle))
        .addScaledVector(bitangent, Math.sin(angle));

      const dist = radius * (0.42 + Math.random() * 0.52);
      const pos = point.clone().addScaledVector(radialDir, dist).addScaledVector(n, 0.35 + Math.random() * 0.65);

      const tiltAxis = new THREE.Vector3().crossVectors(n, radialDir).normalize();
      const quat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), n);
      const tiltQ = new THREE.Quaternion().setFromAxisAngle(tiltAxis, 0.35 + Math.random() * 0.7);
      const spinQ = new THREE.Quaternion().setFromAxisAngle(n, Math.random() * Math.PI * 2);
      quat.premultiply(tiltQ).multiply(spinQ);

      const baseSize = 1.05 + Math.random() * 1.65;
      const scale = new THREE.Vector3(
        baseSize * (0.85 + Math.random() * 0.55),
        baseSize * (0.65 + Math.random() * 0.5),
        baseSize * (0.85 + Math.random() * 0.55)
      );

      this.addStaticSlab({ pos, quat, scale, age: 0, maxAge: 28 + Math.random() * 12 });
    }

    // 2. Small-to-medium dark rock chips & boulders rocketing HIGH into the sky (v2_impact_slam f296-f317!)
    const flyCount = Math.min(36, Math.max(18, Math.floor(radius * 3.4)));
    for (let i = 0; i < flyCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const isSkyChip = i < flyCount * 0.45; // Almost half shoot high nearly vertical like v2_impact_slam!
      const spread = isSkyChip ? 0.14 + Math.random() * 0.25 : 0.45 + Math.random() * 0.55;
      const launchDir = n
        .clone()
        .multiplyScalar(isSkyChip ? 1.0 : 0.6 + Math.random() * 0.45)
        .addScaledVector(tangent, Math.cos(angle) * spread)
        .addScaledVector(bitangent, Math.sin(angle) * spread)
        .normalize();

      const speed = isSkyChip ? 24 + Math.random() * 26 : 14 + Math.random() * 24;
      const s = isSkyChip ? 0.38 + Math.random() * 0.55 : 0.75 + Math.random() * 1.15;
      this.spawnFlyingChunk(
        point.clone().addScaledVector(n, 0.5 + Math.random() * 0.9),
        launchDir.multiplyScalar(speed),
        new THREE.Vector3(s * (0.8 + Math.random() * 0.45), s * (0.75 + Math.random() * 0.45), s * (0.8 + Math.random() * 0.45)),
        2.6 + Math.random() * 1.8
      );
    }

    // 3. Warm creamy-grey anime crater dust ring blooming outward from rim (v2_impact_slam f298-f315!)
    const dustCount = Math.min(24, Math.max(14, Math.floor(radius * 2.2)));
    for (let i = 0; i < dustCount; i++) {
      const a = (i / dustCount) * Math.PI * 2 + (Math.random() - 0.5) * 0.22;
      const radial = tangent.clone().multiplyScalar(Math.cos(a)).addScaledVector(bitangent, Math.sin(a));
      const p = point
        .clone()
        .addScaledVector(radial, radius * (0.3 + Math.random() * 0.4))
        .addScaledVector(n, 0.8 + Math.random() * 1.1);
      const vel = radial.multiplyScalar(7 + Math.random() * 11).addScaledVector(n, 1.8 + Math.random() * 3.8);
      this.spawnDust(
        p,
        vel,
        radius * 0.45,
        radius * (1.35 + Math.random() * 0.85),
        1.15 + Math.random() * 0.75,
        0.56,
        true,
        0xd6cfc5
      );
    }
  }

  /**
   * High-Speed Ground-Skim / Knockback Skid Trench (exact match to reference.mp4 @ 1.05s-1.91s!):
   * - Dense jagged twin ridges of dark boulders flanking the path
   * - Fast tiny black rock pebbles scattering outward
   * - Pale dusty-cream center wake + wide rolling low-hugging anime dust clouds!
   */
  public spawnSkimDebris(pos: THREE.Vector3, velocity: THREE.Vector3, intensity = 1): void {
    const horiz = new THREE.Vector3(velocity.x, 0, velocity.z);
    if (horiz.lengthSq() < 1) return;
    const dir = horiz.normalize();
    const right = new THREE.Vector3(-dir.z, 0, dir.x);
    const clampedI = THREE.MathUtils.clamp(intensity, 0.5, 2.0);

    // 1. Tight twin rocky ridges of varied dark faceted boulders flanking the skid trench
    const ridgePairs = clampedI > 1.05 ? 2 : 1;
    for (let p = 0; p < ridgePairs; p++) {
      for (const side of [-1, 1]) {
        const lateral = (1.6 + Math.random() * 1.9) * (0.75 + clampedI * 0.28);
        const backOff = -p * 1.4 - Math.random() * 1.4;
        const slabPos = new THREE.Vector3(
          pos.x + right.x * side * lateral + dir.x * backOff,
          0.35 + Math.random() * 0.45,
          pos.z + right.z * side * lateral + dir.z * backOff
        );

        const quat = new THREE.Quaternion().setFromEuler(
          new THREE.Euler(
            (Math.random() - 0.5) * 1.2,
            Math.random() * Math.PI * 2,
            side * (0.3 + Math.random() * 0.55)
          )
        );

        const baseSize = (0.7 + Math.random() * 1.15) * (0.78 + clampedI * 0.24);
        const scale = new THREE.Vector3(
          baseSize * (0.85 + Math.random() * 0.5),
          baseSize * (0.65 + Math.random() * 0.45),
          baseSize * (0.85 + Math.random() * 0.55)
        );
        this.addStaticSlab({ pos: slabPos, quat, scale, age: 0, maxAge: 18 + Math.random() * 10 });
      }
    }

    // 2. Medium boulders & crisp tiny dark pebble chips flying outward from both sides of the skid!
    const chunkCount = Math.max(4, Math.floor(4.5 * clampedI));
    for (let i = 0; i < chunkCount; i++) {
      const side = i % 2 === 0 ? 1 : -1;
      const isTinyPebble = i >= chunkCount * 0.45;
      const spawnP = new THREE.Vector3(
        pos.x + right.x * side * (1.0 + Math.random() * 1.4),
        0.4 + Math.random() * 0.6,
        pos.z + right.z * side * (1.0 + Math.random() * 1.4)
      );
      const launchVel = right
        .clone()
        .multiplyScalar(side * (9 + Math.random() * 16) * clampedI)
        .addScaledVector(dir, -(3 + Math.random() * 8))
        .add(new THREE.Vector3(0, (isTinyPebble ? 7 : 10) + Math.random() * 14 * clampedI, 0));

      const s = isTinyPebble ? 0.26 + Math.random() * 0.34 : 0.65 + Math.random() * 0.85;
      this.spawnFlyingChunk(
        spawnP,
        launchVel,
        new THREE.Vector3(s, s * (0.75 + Math.random() * 0.4), s * (0.85 + Math.random() * 0.4)),
        1.6 + Math.random() * 1.2
      );
    }

    // 3. Pale creamy-beige center wake puff + wide sweeping low-hugging anime dust clouds (v1_skid_particles f32-f46!)
    this.spawnDust(
      new THREE.Vector3(pos.x, 1.1, pos.z),
      dir.clone().multiplyScalar(-5).add(new THREE.Vector3(0, 1.4, 0)),
      2.6 * clampedI,
      6.8 * clampedI,
      0.85 + Math.random() * 0.35,
      0.58,
      true,
      0xded6ca
    );

    for (const side of [-1, 1]) {
      const dustPos = new THREE.Vector3(
        pos.x + right.x * side * (2.2 + Math.random() * 1.6),
        1.2 + Math.random() * 0.9,
        pos.z + right.z * side * (2.2 + Math.random() * 1.6)
      );
      const dustVel = right
        .clone()
        .multiplyScalar(side * (11 + Math.random() * 11) * clampedI)
        .addScaledVector(dir, -(2 + Math.random() * 6))
        .add(new THREE.Vector3(0, 1.8 + Math.random() * 2.5, 0));

      this.spawnDust(
        dustPos,
        dustVel,
        3.4 * clampedI,
        11.5 * clampedI,
        1.1 + Math.random() * 0.65,
        0.50,
        true,
        0xcbc5bc
      );
    }
  }

  public spawnDust(
    pos: THREE.Vector3,
    vel: THREE.Vector3,
    startScale: number,
    maxScale: number,
    maxAge: number,
    baseAlpha = 0.5,
    flatGround = false,
    color = 0xc9c4bc
  ): void {
    for (let i = 0; i < this.dustPuffs.length; i++) {
      const d = this.dustPuffs[i];
      if (!d.active) {
        d.active = true;
        d.pos.copy(pos);
        d.vel.copy(vel);
        d.startScale = startScale;
        d.maxScale = maxScale;
        d.rot = Math.random() * Math.PI * 2;
        d.rotSpeed = (Math.random() - 0.5) * 1.15;
        d.age = 0;
        d.maxAge = maxAge;
        d.baseAlpha = baseAlpha;
        d.flatGround = flatGround;
        d.color = color;
        return;
      }
    }
  }

  private addStaticSlab(slab: StaticSlab): void {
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
    for (let i = 0; i < this.flyingChunks.length; i++) {
      const c = this.flyingChunks[i];
      if (!c.active) {
        c.active = true;
        c.pos.copy(pos);
        c.vel.copy(vel);
        c.rot.set(Math.random() * 6, Math.random() * 6, Math.random() * 6);
        c.angVel.set((Math.random() - 0.5) * 11, (Math.random() - 0.5) * 11, (Math.random() - 0.5) * 11);
        c.scale.copy(scale);
        c.age = 0;
        c.maxAge = maxAge;
        return;
      }
    }
  }

  public update(dt: number): void {
    // 1. Static crater / trench boulders
    let staticDirty = false;
    for (let i = this.staticSlabs.length - 1; i >= 0; i--) {
      const s = this.staticSlabs[i];
      s.age += dt;
      if (s.age >= s.maxAge) {
        this.staticSlabs.splice(i, 1);
        staticDirty = true;
      }
    }

    if (staticDirty || this.staticSlabs.length > 0) {
      for (let i = 0; i < this.staticSlabs.length; i++) {
        const s = this.staticSlabs[i];
        const fadeOut = s.age > s.maxAge - 1.5 ? Math.max(0, (s.maxAge - s.age) / 1.5) : 1;
        const popIn = Math.min(1, s.age / 0.06);
        const mult = fadeOut * popIn;
        this.dummy.position.copy(s.pos);
        this.dummy.quaternion.copy(s.quat);
        this.dummy.scale.copy(s.scale).multiplyScalar(mult);
        this.dummy.updateMatrix();
        this.staticMesh.setMatrixAt(i, this.dummy.matrix);
      }
      for (let i = this.staticSlabs.length; i < this.maxStaticSlabs; i++) {
        this.staticMesh.setMatrixAt(i, this.zeroScaleMatrix);
      }
      this.staticMesh.instanceMatrix.needsUpdate = true;
    }

    // 2. Flying boulders & tumbling pebbles
    let activeFlying = 0;
    for (let i = 0; i < this.flyingChunks.length; i++) {
      const c = this.flyingChunks[i];
      if (!c.active) continue;

      c.age += dt;
      if (c.age >= c.maxAge) {
        c.active = false;
        continue;
      }

      c.vel.y -= 34 * dt;
      c.pos.addScaledVector(c.vel, dt);
      if (c.pos.y < c.scale.y * 0.45) {
        c.pos.y = c.scale.y * 0.45;
        c.vel.y = Math.abs(c.vel.y) * 0.28;
        c.vel.x *= 0.68;
        c.vel.z *= 0.68;
        c.angVel.multiplyScalar(0.68);
      }

      c.rot.x += c.angVel.x * dt;
      c.rot.y += c.angVel.y * dt;
      c.rot.z += c.angVel.z * dt;

      const fade = c.age > c.maxAge - 0.55 ? Math.max(0, (c.maxAge - c.age) / 0.55) : 1;
      this.dummy.position.copy(c.pos);
      this.dummy.rotation.copy(c.rot);
      this.dummy.scale.copy(c.scale).multiplyScalar(fade);
      this.dummy.updateMatrix();
      this.flyingMesh.setMatrixAt(activeFlying++, this.dummy.matrix);
    }
    for (let i = activeFlying; i < this.maxFlyingChunks; i++) {
      this.flyingMesh.setMatrixAt(i, this.zeroScaleMatrix);
    }
    this.flyingMesh.instanceMatrix.needsUpdate = true;

    // 3. Soft billowing anime dust & smoke sprites
    for (let i = 0; i < this.dustPuffs.length; i++) {
      const d = this.dustPuffs[i];
      const sp = this.dustSprites[i];
      if (!d.active) {
        sp.visible = false;
        continue;
      }

      d.age += dt;
      if (d.age >= d.maxAge) {
        d.active = false;
        sp.visible = false;
        continue;
      }

      d.vel.multiplyScalar(Math.exp(-2.6 * dt));
      d.pos.addScaledVector(d.vel, dt);
      if (d.flatGround && d.pos.y < 0.7) {
        d.pos.y = 0.7;
      }
      d.rot += d.rotSpeed * dt;

      const t = d.age / d.maxAge;
      const easeOut = 1 - Math.pow(1 - t, 2.5);
      const scale = THREE.MathUtils.lerp(d.startScale, d.maxScale, easeOut);
      const alpha =
        t < 0.14
          ? (t / 0.14) * d.baseAlpha
          : (1 - (t - 0.14) / 0.86) * d.baseAlpha;

      sp.visible = true;
      sp.position.copy(d.pos);
      sp.scale.set(scale * (d.flatGround ? 1.48 : 1.0), scale * (d.flatGround ? 0.76 : 1.0), 1);
      sp.material.rotation = d.rot;
      sp.material.color.setHex(d.color);
      sp.material.opacity = Math.max(0, alpha);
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
