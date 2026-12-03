import * as THREE from 'three';

interface HexBarrierInstance {
  mesh: THREE.Mesh;
  material: THREE.ShaderMaterial;
  pos: THREE.Vector3;
  normal: THREE.Vector3;
  age: number;
  maxAge: number;
  rippleAge: number;
  shattering: boolean;
  targetScale: number;
}

interface HexSpark {
  active: boolean;
  pos: THREE.Vector3;
  vel: THREE.Vector3;
  age: number;
  maxAge: number;
  scale: number;
}

const HEX_VERTEX = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

// Crisp, distinct cyan hexagonal honeycomb plate shader (matches reference2.mp4 @ 5.43s-8.58s & reference.mp4 @ 4.40s!)
const HEX_FRAGMENT = /* glsl */ `
  uniform float uAge;
  uniform float uMaxAge;
  uniform float uRippleAge;
  uniform float uSeed;
  uniform float uShatter;
  uniform vec3 uColor;
  varying vec2 vUv;

  float hash21(vec2 p) {
    p = fract(p * vec2(234.34, 435.345));
    p += dot(p, p + 34.23);
    return fract(p.x * p.y);
  }

  vec4 hexCoords(vec2 uv) {
    vec2 r = vec2(1.0, 1.7320508);
    vec2 h = r * 0.5;
    vec2 a = mod(uv, r) - h;
    vec2 b = mod(uv - h, r) - h;
    vec2 gv = dot(a, a) < dot(b, b) ? a : b;
    vec2 id = uv - gv;
    return vec4(gv.x, gv.y, id.x, id.y);
  }

  float hexDist(vec2 p) {
    p = abs(p);
    return max(dot(p, normalize(vec2(1.0, 1.7320508))), p.x);
  }

  void main() {
    // Tight 4x4 honeycomb cluster (10-15 crisp individual hexagons per panel)
    vec2 p = (vUv - 0.5) * 4.6;
    vec4 hc = hexCoords(p);
    vec2 gv = hc.xy;
    vec2 id = hc.zw;

    // Clean hexagonal cluster footprint (matches neat small clusters in reference2.mp4)
    float cellDist = length(id);
    float rnd = hash21(id + uSeed * 19.37);
    float clusterLimit = 1.38 + rnd * 0.72;
    if (cellDist > clusterLimit) discard;

    // Crisp per-cell pop-in and staggered fade-out
    float spawnT = smoothstep(0.0, 0.055, uAge - cellDist * 0.015);
    float fadeT = 1.0 - smoothstep(uMaxAge - 0.28, uMaxAge, uAge + rnd * 0.16);
    float cellAlive = spawnT * fadeT;

    if (uShatter > 0.01) {
      float breakMask = step(rnd, uShatter * 1.15);
      cellAlive *= (1.0 - breakMask * smoothstep(0.12, 0.65, uShatter));
    }
    if (cellAlive < 0.02) discard;

    float d = hexDist(gv);
    // Crisp gap between neighboring hex tiles + sharp luminous cyan border + subtle translucent ice fill
    float outerCut = smoothstep(0.47, 0.43, d);
    float border = smoothstep(0.28, 0.41, d) * outerCut;
    float innerFill = smoothstep(0.42, 0.15, d) * 0.22;

    // Local impact flash & outward ripple ring when a projectile hits this panel
    float rippleR = uRippleAge * 8.5;
    float ripple = exp(-abs(length(p) - rippleR) * 4.8) * exp(-uRippleAge * 5.2);
    float hitFlash = exp(-uRippleAge * 16.0);

    vec3 edgeCol = mix(uColor, vec3(0.92, 0.99, 1.0), 0.55);
    vec3 col = uColor * innerFill + edgeCol * (border * 1.35);
    col += vec3(0.92, 0.99, 1.0) * (ripple * 0.95 + hitFlash * 0.95) * outerCut;

    if (uShatter > 0.01) {
      col = mix(col, vec3(1.0, 0.94, 0.88), uShatter * 0.55);
    }

    float alpha = clamp((border * 0.94 + innerFill + ripple * 0.42 + hitFlash * 0.35) * cellAlive * outerCut, 0.0, 0.96);
    gl_FragColor = vec4(col, alpha);
  }
`;

export class HexShieldSystem {
  private scene: THREE.Scene;
  private barriers: HexBarrierInstance[] = [];
  private sharedGeo: THREE.PlaneGeometry;

  private readonly maxSparks = 160;
  private sparkMesh: THREE.InstancedMesh;
  private sparks: HexSpark[] = [];
  private dummy = new THREE.Object3D();
  private zeroMat = new THREE.Matrix4().makeScale(0, 0, 0);

  constructor(scene: THREE.Scene) {
    this.scene = scene;
    this.sharedGeo = new THREE.PlaneGeometry(1, 1);

    const sparkGeo = new THREE.OctahedronGeometry(0.14, 0);
    const sparkMat = new THREE.MeshBasicMaterial({
      color: 0xc8f8ff,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.sparkMesh = new THREE.InstancedMesh(sparkGeo, sparkMat, this.maxSparks);
    this.sparkMesh.frustumCulled = false;
    this.sparkMesh.renderOrder = 10;
    scene.add(this.sparkMesh);

    for (let i = 0; i < this.maxSparks; i++) {
      this.sparks.push({
        active: false,
        pos: new THREE.Vector3(),
        vel: new THREE.Vector3(),
        age: 0,
        maxAge: 0.32,
        scale: 1,
      });
      this.sparkMesh.setMatrixAt(i, this.zeroMat);
    }
  }

  /**
   * Spawns a NON-STACKING modular hexagonal barrier cluster facing `normal`.
   * If an existing panel is already very close (within `minSpacing`), re-triggers its ripple
   * or shifts cleanly sideways onto a clear spot on the shield shell so panels NEVER pile into a blob!
   */
  public spawnCluster(
    position: THREE.Vector3,
    normal: THREE.Vector3,
    opts?: {
      scale?: number;
      duration?: number;
      color?: number;
      shatter?: boolean;
      sparkCount?: number;
      minSpacing?: number;
    }
  ): THREE.Vector3 {
    const scale = opts?.scale ?? 3.4;
    const duration = opts?.duration ?? 0.82;
    const shatter = opts?.shatter ?? false;
    const minSpacing = opts?.minSpacing ?? 3.2;
    const n = normal.clone().normalize();

    // Anti-stacking check: look for any active barrier too close to `position`
    let closestExisting: HexBarrierInstance | null = null;
    let closestDist = minSpacing;
    for (const b of this.barriers) {
      if (b.shattering) continue;
      const d = b.pos.distanceTo(position);
      if (d < closestDist) {
        closestDist = d;
        closestExisting = b;
      }
    }

    // If a barrier is already right at the impact spot (< 1.8m) and not shattering,
    // reuse & pulse that exact barrier instead of stacking a duplicate on top of it!
    if (closestExisting && closestDist < 1.85 && !shatter) {
      closestExisting.rippleAge = 0;
      closestExisting.age = Math.min(closestExisting.age, closestExisting.maxAge * 0.35);
      this.emitSparks(closestExisting.pos, n, opts?.sparkCount ?? 7, false);
      return closestExisting.pos.clone();
    }

    // If nearby (1.85m..minSpacing), nudge cleanly along tangent plane so clusters sit neatly side-by-side!
    const spawnPos = position.clone();
    if (closestExisting && !shatter) {
      const away = spawnPos.clone().sub(closestExisting.pos);
      // Project away vector onto plane perpendicular to `n`
      away.addScaledVector(n, -away.dot(n));
      if (away.lengthSq() < 0.01) {
        const upRef = Math.abs(n.y) < 0.9 ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(1, 0, 0);
        away.crossVectors(upRef, n).normalize();
      } else {
        away.normalize();
      }
      spawnPos.copy(closestExisting.pos).addScaledVector(away, minSpacing * 1.05);
    }

    // Keep max active clusters crisp & uncluttered (matches ~10-16 visible clusters in reference2.mp4)
    if (this.barriers.length >= 22) {
      const oldest = this.barriers.shift()!;
      this.scene.remove(oldest.mesh);
      oldest.material.dispose();
    }

    // NormalBlending keeps hex grid lines razor-sharp & readable without blinding white additive blow-out!
    const mat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.NormalBlending,
      uniforms: {
        uAge: { value: 0 },
        uMaxAge: { value: duration },
        uRippleAge: { value: 0 },
        uSeed: { value: Math.random() * 100 },
        uShatter: { value: shatter ? 0.12 : 0 },
        uColor: { value: new THREE.Color(opts?.color ?? 0x72e2ff) },
      },
      vertexShader: HEX_VERTEX,
      fragmentShader: HEX_FRAGMENT,
    });

    const mesh = new THREE.Mesh(this.sharedGeo, mat);
    mesh.position.copy(spawnPos);
    mesh.lookAt(spawnPos.clone().add(n));
    // Snap rotation to 60-degree increments so neighboring hex grids align pleasingly!
    mesh.rotateZ(Math.floor(Math.random() * 6) * (Math.PI / 3));
    mesh.scale.setScalar(scale * 0.72);
    mesh.renderOrder = 9;
    this.scene.add(mesh);

    this.barriers.push({
      mesh,
      material: mat,
      pos: spawnPos.clone(),
      normal: n,
      age: 0,
      maxAge: duration,
      rippleAge: 0,
      shattering: shatter,
      targetScale: scale,
    });

    this.emitSparks(spawnPos, n, opts?.sparkCount ?? (shatter ? 16 : 8), shatter);
    return spawnPos;
  }

  private emitSparks(pos: THREE.Vector3, normal: THREE.Vector3, count: number, shatter: boolean): void {
    const n = normal.clone().normalize();
    for (let i = 0; i < count; i++) {
      const randDir = new THREE.Vector3(
        Math.random() - 0.5,
        Math.random() - 0.5,
        Math.random() - 0.5
      ).normalize();
      // Spray sparks sideways across shield plane
      randDir.addScaledVector(n, -randDir.dot(n) * 0.55).normalize();
      const vel = randDir.multiplyScalar(10 + Math.random() * 16).addScaledVector(n, 3 + Math.random() * 7);
      this.spawnSpark(pos, vel, shatter ? 1.3 : 0.85, 0.22 + Math.random() * 0.22);
    }
  }

  private spawnSpark(pos: THREE.Vector3, vel: THREE.Vector3, scale: number, maxAge: number): void {
    let slot = this.sparks.find((s) => !s.active);
    if (!slot) slot = this.sparks[Math.floor(Math.random() * this.sparks.length)];
    slot.active = true;
    slot.pos.copy(pos);
    slot.vel.copy(vel);
    slot.age = 0;
    slot.maxAge = maxAge;
    slot.scale = scale;
  }

  public update(dt: number): void {
    for (let i = this.barriers.length - 1; i >= 0; i--) {
      const b = this.barriers[i];
      b.age += dt;
      b.rippleAge += dt;
      if (b.age >= b.maxAge) {
        this.scene.remove(b.mesh);
        b.material.dispose();
        this.barriers.splice(i, 1);
        continue;
      }

      const pop = Math.min(1, b.age / 0.055);
      const scale = THREE.MathUtils.lerp(b.targetScale * 0.68, b.targetScale, pop);
      b.mesh.scale.setScalar(scale);
      b.material.uniforms.uAge.value = b.age;
      b.material.uniforms.uRippleAge.value = b.rippleAge;
      if (b.shattering) {
        b.material.uniforms.uShatter.value = Math.min(1, b.age / (b.maxAge * 0.72));
      }
    }

    for (let i = 0; i < this.maxSparks; i++) {
      const s = this.sparks[i];
      if (!s.active) {
        this.sparkMesh.setMatrixAt(i, this.zeroMat);
        continue;
      }
      s.age += dt;
      if (s.age >= s.maxAge) {
        s.active = false;
        this.sparkMesh.setMatrixAt(i, this.zeroMat);
        continue;
      }
      s.vel.multiplyScalar(Math.pow(0.15, dt));
      s.pos.addScaledVector(s.vel, dt);
      const t = 1 - s.age / s.maxAge;
      this.dummy.position.copy(s.pos);
      this.dummy.rotation.set(s.age * 10, s.age * 8, 0);
      this.dummy.scale.set(s.scale * t, s.scale * t * 2.1, s.scale * t);
      this.dummy.updateMatrix();
      this.sparkMesh.setMatrixAt(i, this.dummy.matrix);
    }
    this.sparkMesh.instanceMatrix.needsUpdate = true;
  }

  public reset(): void {
    for (const b of this.barriers) {
      this.scene.remove(b.mesh);
      b.material.dispose();
    }
    this.barriers.length = 0;

    for (let i = 0; i < this.maxSparks; i++) {
      this.sparks[i].active = false;
      this.sparkMesh.setMatrixAt(i, this.zeroMat);
    }
    this.sparkMesh.instanceMatrix.needsUpdate = true;
  }
}
