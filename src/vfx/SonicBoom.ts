import * as THREE from 'three';

interface BoomRing {
  mesh: THREE.Mesh;
  material: THREE.ShaderMaterial;
  age: number;
  maxAge: number;
  maxScale: number;
}

interface ClashBurst {
  mesh: THREE.Mesh;
  material: THREE.ShaderMaterial;
  age: number;
  maxAge: number;
  maxScale: number;
}

interface WindStreak {
  active: boolean;
  pos: THREE.Vector3;
  vel: THREE.Vector3;
  length: number;
  age: number;
  maxAge: number;
}

const RING_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

/**
 * Iconic pure-white stylized anime air-break shockwave disc that shatters into jagged radial wind-shards!
 * Exact match to reference.mp4 f74->f76 AND f125->f128->f130!
 */
const SONIC_RING_FRAG = /* glsl */ `
  uniform float uProgress;
  uniform float uSeed;
  varying vec2 vUv;

  float hash11(float p) {
    p = fract(p * 0.1031);
    p *= p + 33.33;
    p *= p + p;
    return fract(p);
  }

  float noise1D(float x) {
    float i = floor(x);
    float f = fract(x);
    float u = f * f * (3.0 - 2.0 * f);
    return mix(hash11(i), hash11(i + 1.0), u);
  }

  void main() {
    vec2 p = vUv * 2.0 - 1.0;
    float r = length(p);
    if (r > 1.0) discard;

    float ang = atan(p.y, p.x);
    float swirl = ang + r * 2.1 - uProgress * 2.2 + uSeed;
    float w1 = noise1D(swirl * 4.2 + uSeed * 4.0);
    float w2 = noise1D(swirl * 10.5 - uSeed * 7.0);
    float cloudWobble = (w1 * 0.65 + w2 * 0.35);

    // Stage 1 (f74, f125): Bold bright pure-white shock disc with subtle radial wind-rays
    // Stage 2 (f76, f128-f130): Hollows out and tears into jagged radial anime wind-slashes!
    float innerEdge = mix(0.04, 0.78, pow(uProgress, 0.85)) + (cloudWobble - 0.5) * 0.24;
    float outerEdge = mix(0.90, 0.99, uProgress) - (1.0 - cloudWobble) * 0.12;
    float ringMask = smoothstep(innerEdge, innerEdge + 0.04, r) * (1.0 - smoothstep(outerEdge - 0.035, outerEdge, r));

    // Radial jagged anime wind-shard cutouts (reference.mp4 f125 -> f128 -> f130!)
    float sector = (ang + 3.14159265) / 6.2831853 * 12.0;
    float idx = floor(sector);
    float localA = abs(fract(sector) - 0.5) * 2.0;
    float rnd = hash11(idx + uSeed * 17.3);
    float shardWidth = mix(0.92, 0.22 + rnd * 0.26, smoothstep(0.18, 0.88, uProgress));
    float shardMask = 1.0 - smoothstep(shardWidth * 0.65, shardWidth, localA);

    float cutoutNoise = sin(ang * 5.0 + r * 6.0 + uSeed) * cos(ang * 3.0 - r * 4.5 + uSeed * 2.0);
    float cutout = smoothstep(0.22 + uProgress * 0.30, 0.48 + uProgress * 0.30, cutoutNoise);
    float finalMask = ringMask * mix(1.0, shardMask, smoothstep(0.22, 0.75, uProgress)) * (1.0 - cutout * 0.72 * smoothstep(0.12, 0.6, uProgress));

    vec3 col = mix(vec3(0.86, 0.92, 0.99), vec3(1.24, 1.26, 1.28), smoothstep(innerEdge, max(innerEdge + 0.05, outerEdge), r));
    float alpha = finalMask * (1.0 - smoothstep(0.62, 1.0, uProgress));
    if (alpha < 0.02) discard;

    gl_FragColor = vec4(col, alpha);
  }
`;

/**
 * Iconic pure-white jagged painterly anime impact starburst splash (reference.mp4 @ 4.62s f128!)
 */
const CLASH_BURST_FRAG = /* glsl */ `
  uniform float uProgress;
  uniform float uSeed;
  varying vec2 vUv;

  float hash11(float p) {
    p = fract(p * 0.1031);
    p *= p + 33.33;
    p *= p + p;
    return fract(p);
  }

  void main() {
    vec2 p = vUv * 2.0 - 1.0;
    float r = length(p);
    if (r > 1.0) discard;

    float ang = atan(p.y, p.x);
    float sector = floor((ang + 3.14159) / 6.28318 * 14.0);
    float rnd = hash11(sector + uSeed * 19.0);
    float localA = fract((ang + 3.14159) / 6.28318 * 14.0) * 2.0 - 1.0;

    // Razor-sharp irregular anime star spikes
    float spikeLen = 0.35 + rnd * 0.62;
    float widthAtR = mix(0.75, 0.04, clamp(r / spikeLen, 0.0, 1.0));
    float spike = step(abs(localA), widthAtR) * step(r, spikeLen);
    float core = 1.0 - smoothstep(0.14, 0.28, r);

    float mask = clamp(spike + core, 0.0, 1.0);
    // Hollows out rapidly from center as it snaps away
    float dissolve = smoothstep(0.0, 0.45, r - uProgress * 0.75);
    float alpha = mask * mix(1.0, dissolve, smoothstep(0.25, 0.95, uProgress)) * (1.0 - uProgress);
    if (alpha < 0.02) discard;

    gl_FragColor = vec4(vec3(1.35, 1.38, 1.45), alpha);
  }
`;

export class SonicBoomSystem {
  private scene: THREE.Scene;
  private rings: BoomRing[] = [];
  private clashBursts: ClashBurst[] = [];
  private windStreaks: WindStreak[] = [];

  private quadGeo: THREE.PlaneGeometry;
  private streakMesh: THREE.InstancedMesh;
  private readonly maxStreaks = 48;
  private dummy = new THREE.Object3D();
  private zeroMat = new THREE.Matrix4().makeScale(0, 0, 0);

  constructor(scene: THREE.Scene) {
    this.scene = scene;
    this.quadGeo = new THREE.PlaneGeometry(2, 2);

    // Thin razor-sharp 3D anime wind-streak lines during supersonic flight (reference.mp4 f72-f186!)
    const streakGeo = new THREE.BoxGeometry(0.055, 0.055, 1.0);
    const streakMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.68,
      depthWrite: false,
    });
    this.streakMesh = new THREE.InstancedMesh(streakGeo, streakMat, this.maxStreaks);
    this.streakMesh.frustumCulled = false;
    scene.add(this.streakMesh);

    for (let i = 0; i < this.maxStreaks; i++) {
      this.windStreaks.push({
        active: false,
        pos: new THREE.Vector3(),
        vel: new THREE.Vector3(),
        length: 6,
        age: 0,
        maxAge: 0.25,
      });
      this.streakMesh.setMatrixAt(i, this.zeroMat);
    }
    this.streakMesh.instanceMatrix.needsUpdate = true;
  }

  /**
   * Iconic pure-white anime wind-cloud sonic shockwave ring (reference.mp4 @ 2.74s f76!)
   */
  public spawn(position: THREE.Vector3, forwardDir: THREE.Vector3, maxScale = 10.5): void {
    const dir = forwardDir.clone().normalize();
    // Spawn main bold wind-cloud ring + smaller trailing inner ripple ring
    for (let k = 0; k < 2; k++) {
      const mat = new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        uniforms: {
          uProgress: { value: 0 },
          uSeed: { value: Math.random() * 50 },
        },
        vertexShader: RING_VERT,
        fragmentShader: SONIC_RING_FRAG,
      });
      const mesh = new THREE.Mesh(this.quadGeo, mat);
      mesh.position.copy(position).addScaledVector(dir, k === 0 ? 0.4 : -2.0);
      mesh.lookAt(mesh.position.clone().add(dir));
      mesh.rotateZ(Math.random() * Math.PI * 2);
      mesh.scale.setScalar(0.8);
      mesh.renderOrder = 10;
      this.scene.add(mesh);

      this.rings.push({
        mesh,
        material: mat,
        age: 0,
        maxAge: k === 0 ? 0.32 : 0.24,
        maxScale: k === 0 ? maxScale : maxScale * 0.62,
      });
    }
  }

  /**
   * Pure-white jagged painterly anime impact clash starburst (reference.mp4 @ 4.62s f128!)
   */
  public spawnClashStarburst(position: THREE.Vector3, cameraPos: THREE.Vector3, maxScale = 7.5): void {
    const mat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      uniforms: {
        uProgress: { value: 0 },
        uSeed: { value: Math.random() * 50 },
      },
      vertexShader: RING_VERT,
      fragmentShader: CLASH_BURST_FRAG,
    });
    const mesh = new THREE.Mesh(this.quadGeo, mat);
    mesh.position.copy(position);
    mesh.lookAt(cameraPos);
    mesh.rotateZ(Math.random() * Math.PI * 2);
    mesh.scale.setScalar(maxScale * 0.45);
    mesh.renderOrder = 15;
    this.scene.add(mesh);

    this.clashBursts.push({
      mesh,
      material: mat,
      age: 0,
      maxAge: 0.16,
      maxScale,
    });
  }

  /**
   * Spawns subtle crisp 3D anime wind-streak air lines whipping past during high-speed flight!
   */
  public spawnWindStreak(centerPos: THREE.Vector3, velocity: THREE.Vector3): void {
    const speed = velocity.length();
    if (speed < 32) return;
    const dir = velocity.clone().divideScalar(speed);
    const upRef = Math.abs(dir.y) > 0.9 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0);
    const right = new THREE.Vector3().crossVectors(dir, upRef).normalize();
    const up = new THREE.Vector3().crossVectors(right, dir).normalize();

    for (let i = 0; i < this.windStreaks.length; i++) {
      const s = this.windStreaks[i];
      if (!s.active) {
        s.active = true;
        const a = Math.random() * Math.PI * 2;
        const rad = 4.5 + Math.random() * 16.0;
        s.pos
          .copy(centerPos)
          .addScaledVector(dir, 14 + Math.random() * 24)
          .addScaledVector(right, Math.cos(a) * rad)
          .addScaledVector(up, Math.sin(a) * rad * 0.7);
        s.vel.copy(dir).multiplyScalar(-speed * 0.65);
        s.length = 5.5 + Math.random() * 9.0;
        s.age = 0;
        s.maxAge = 0.18 + Math.random() * 0.14;
        return;
      }
    }
  }

  public update(dt: number): void {
    for (let i = this.rings.length - 1; i >= 0; i--) {
      const r = this.rings[i];
      r.age += dt;
      if (r.age >= r.maxAge) {
        this.scene.remove(r.mesh);
        r.material.dispose();
        this.rings.splice(i, 1);
        continue;
      }
      const t = r.age / r.maxAge;
      const ease = 1 - Math.pow(1 - t, 3);
      const s = 0.8 + ease * r.maxScale;
      r.mesh.scale.set(s, s, 1);
      r.material.uniforms.uProgress.value = t;
    }

    for (let i = this.clashBursts.length - 1; i >= 0; i--) {
      const b = this.clashBursts[i];
      b.age += dt;
      if (b.age >= b.maxAge) {
        this.scene.remove(b.mesh);
        b.material.dispose();
        this.clashBursts.splice(i, 1);
        continue;
      }
      const t = b.age / b.maxAge;
      const ease = 1 - Math.pow(1 - t, 2.5);
      b.mesh.scale.setScalar(b.maxScale * (0.4 + ease * 0.9));
      b.material.uniforms.uProgress.value = t;
    }

    let activeCount = 0;
    for (let i = 0; i < this.windStreaks.length; i++) {
      const s = this.windStreaks[i];
      if (!s.active) continue;
      s.age += dt;
      if (s.age >= s.maxAge) {
        s.active = false;
        continue;
      }
      s.pos.addScaledVector(s.vel, dt);
      const t = s.age / s.maxAge;
      const fade = Math.sin(t * Math.PI);
      this.dummy.position.copy(s.pos);
      this.dummy.lookAt(s.pos.clone().add(s.vel));
      this.dummy.scale.set(fade, fade, s.length * fade);
      this.dummy.updateMatrix();
      this.streakMesh.setMatrixAt(activeCount++, this.dummy.matrix);
    }
    for (let i = activeCount; i < this.maxStreaks; i++) {
      this.streakMesh.setMatrixAt(i, this.zeroMat);
    }
    this.streakMesh.instanceMatrix.needsUpdate = true;
  }

  public reset(): void {
    for (const r of this.rings) {
      this.scene.remove(r.mesh);
      r.material.dispose();
    }
    this.rings.length = 0;

    for (const b of this.clashBursts) {
      this.scene.remove(b.mesh);
      b.material.dispose();
    }
    this.clashBursts.length = 0;

    for (let i = 0; i < this.windStreaks.length; i++) {
      this.windStreaks[i].active = false;
      this.streakMesh.setMatrixAt(i, this.zeroMat);
    }
    this.streakMesh.instanceMatrix.needsUpdate = true;
  }
}
