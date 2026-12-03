import * as THREE from 'three';

interface HexBarrierInstance {
  mesh: THREE.Mesh;
  material: THREE.ShaderMaterial;
  age: number;
  maxAge: number;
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

// Crisp modular glowing cyan honeycomb cluster shader (matches reference2.mp4 @ 7.52s & reference.mp4 @ 4.40s!)
const HEX_FRAGMENT = /* glsl */ `
  uniform float uAge;
  uniform float uMaxAge;
  uniform float uSeed;
  uniform float uShatter;
  uniform vec3 uColor;
  varying vec2 vUv;

  float hash21(vec2 p) {
    p = fract(p * vec2(234.34, 435.345));
    p += dot(p, p + 34.23);
    return fract(p.x * p.y);
  }

  // Returns vec4(localHexUV.xy, hexCellId.xy)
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
    vec2 p = (vUv - 0.5) * 4.4;
    vec4 hc = hexCoords(p);
    vec2 gv = hc.xy;
    vec2 id = hc.zw;

    // Organic modular cluster mask: center cells always active, outer cells selectively active
    float cellDist = length(id);
    float rnd = hash21(id + uSeed * 19.37);
    float clusterLimit = 1.45 + rnd * 0.95;
    if (cellDist > clusterLimit) discard;

    // Staggered spawn-in & shatter-out per individual hexagon cell!
    float spawnT = smoothstep(0.0, 0.08, uAge - cellDist * 0.022);
    float fadeT = 1.0 - smoothstep(uMaxAge - 0.24, uMaxAge, uAge + rnd * 0.14);
    float cellAlive = spawnT * fadeT;

    // Shatter breaks random cells outward
    if (uShatter > 0.01) {
      float breakMask = step(rnd, uShatter * 1.15);
      cellAlive *= (1.0 - breakMask * smoothstep(0.15, 0.7, uShatter));
    }
    if (cellAlive < 0.02) discard;

    float d = hexDist(gv);
    // Crisp glowing hex border + delicate inner bevel
    float outerEdge = smoothstep(0.50, 0.45, d);
    float border = smoothstep(0.32, 0.44, d) * outerEdge;
    float innerFill = smoothstep(0.46, 0.20, d) * 0.24;

    // Bright impact shockwave ripple expanding from center of cluster
    float rippleR = uAge * 7.5;
    float ripple = exp(-abs(length(p) - rippleR) * 4.2) * exp(-uAge * 4.5);
    float impactFlash = exp(-uAge * 14.0);

    vec3 baseCol = uColor;
    vec3 col = baseCol * (border * 2.0 + innerFill);
    col += vec3(0.88, 0.98, 1.0) * (border * 0.85 + ripple * 1.9 + impactFlash * 1.8);

    // Subtle shatter crimson/white stress flicker
    if (uShatter > 0.01) {
      col = mix(col, vec3(1.0, 0.95, 0.9), uShatter * 0.6);
    }

    float alpha = clamp((border * 0.96 + innerFill + ripple * 0.6 + impactFlash * 0.5) * cellAlive, 0.0, 1.0);
    gl_FragColor = vec4(col, alpha);
  }
`;

export class HexShieldSystem {
  private scene: THREE.Scene;
  private barriers: HexBarrierInstance[] = [];
  private sharedGeo: THREE.PlaneGeometry;

  private readonly maxSparks = 180;
  private sparkMesh: THREE.InstancedMesh;
  private sparks: HexSpark[] = [];
  private dummy = new THREE.Object3D();
  private zeroMat = new THREE.Matrix4().makeScale(0, 0, 0);

  constructor(scene: THREE.Scene) {
    this.scene = scene;
    this.sharedGeo = new THREE.PlaneGeometry(1, 1);

    const sparkGeo = new THREE.OctahedronGeometry(0.16, 0);
    const sparkMat = new THREE.MeshBasicMaterial({
      color: 0xb8f7ff,
      transparent: true,
      opacity: 0.95,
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
        maxAge: 0.35,
        scale: 1,
      });
      this.sparkMesh.setMatrixAt(i, this.zeroMat);
    }
  }

  /**
   * Spawns a localized modular hexagonal barrier cluster facing `normal`.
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
    }
  ): void {
    const scale = opts?.scale ?? 3.6;
    const duration = opts?.duration ?? 0.56;
    const shatter = opts?.shatter ?? false;

    // Limit concurrent barriers for steady 60 FPS even during massive barrages
    if (this.barriers.length > 36) {
      const oldest = this.barriers.shift()!;
      this.scene.remove(oldest.mesh);
      oldest.material.dispose();
    }

    const mat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uAge: { value: 0 },
        uMaxAge: { value: duration },
        uSeed: { value: Math.random() * 100 },
        uShatter: { value: shatter ? 0.1 : 0 },
        uColor: { value: new THREE.Color(opts?.color ?? 0x62dcff) },
      },
      vertexShader: HEX_VERTEX,
      fragmentShader: HEX_FRAGMENT,
    });

    const mesh = new THREE.Mesh(this.sharedGeo, mat);
    mesh.position.copy(position);
    const lookTarget = position.clone().add(normal);
    mesh.lookAt(lookTarget);
    mesh.rotateZ(Math.random() * Math.PI * 2);
    mesh.scale.setScalar(scale * 0.72);
    mesh.renderOrder = 9;
    this.scene.add(mesh);

    this.barriers.push({
      mesh,
      material: mat,
      age: 0,
      maxAge: duration,
      shattering: shatter,
      targetScale: scale,
    });

    // Spawn luminous cyan-white impact shards spraying along the barrier tangent plane
    const count = opts?.sparkCount ?? (shatter ? 16 : 9);
    const n = normal.clone().normalize();
    for (let i = 0; i < count; i++) {
      const randDir = new THREE.Vector3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).normalize();
      // Bias sparks outward along the shield face + slight reflection along normal
      const vel = randDir.multiplyScalar(10 + Math.random() * 18).addScaledVector(n, 4 + Math.random() * 10);
      this.spawnSpark(position, vel, shatter ? 1.4 : 0.9, 0.25 + Math.random() * 0.25);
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
      if (b.age >= b.maxAge) {
        this.scene.remove(b.mesh);
        b.material.dispose();
        this.barriers.splice(i, 1);
        continue;
      }

      const pop = Math.min(1, b.age / 0.055);
      const scale = THREE.MathUtils.lerp(b.targetScale * 0.65, b.targetScale, pop);
      b.mesh.scale.setScalar(scale);
      b.material.uniforms.uAge.value = b.age;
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
      this.dummy.scale.set(s.scale * t, s.scale * t * 2.2, s.scale * t);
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
