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

// Crisp, neat hexagonal honeycomb plate shader (matches reference2.mp4 @ 5.43s-8.58s!)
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
    vec2 p = (vUv - 0.5) * 4.5;
    vec4 hc = hexCoords(p);
    vec2 gv = hc.xy;
    vec2 id = hc.zw;

    // Compact organic cluster of ~9-14 crisp hexagons (strictly bounded inside quad so zero clipping)
    float cellDist = length(id);
    float rnd = hash21(id + uSeed * 19.37);
    float clusterLimit = 1.28 + rnd * 0.58;
    if (cellDist > clusterLimit) discard;

    float spawnT = smoothstep(0.0, 0.05, uAge - cellDist * 0.014);
    float fadeT = 1.0 - smoothstep(uMaxAge - 0.28, uMaxAge, uAge + rnd * 0.16);
    float cellAlive = spawnT * fadeT;

    if (uShatter > 0.01) {
      float breakMask = step(rnd, uShatter * 1.15);
      cellAlive *= (1.0 - breakMask * smoothstep(0.12, 0.65, uShatter));
    }
    if (cellAlive < 0.02) discard;

    float d = hexDist(gv);
    float outerCut = smoothstep(0.46, 0.42, d);
    float border = smoothstep(0.28, 0.40, d) * outerCut;
    float innerFill = smoothstep(0.41, 0.14, d) * 0.22;

    float rippleR = uRippleAge * 8.5;
    float ripple = exp(-abs(length(p) - rippleR) * 5.0) * exp(-uRippleAge * 5.5);
    float hitFlash = exp(-uRippleAge * 16.0);

    vec3 edgeCol = mix(uColor, vec3(0.95, 0.99, 1.0), 0.58);
    vec3 col = uColor * innerFill + edgeCol * (border * 1.32);
    col += vec3(0.95, 0.99, 1.0) * (ripple * 0.9 + hitFlash * 0.9) * outerCut;

    if (uShatter > 0.01) {
      col = mix(col, vec3(1.0, 0.92, 0.86), uShatter * 0.55);
    }

    float alpha = clamp((border * 0.94 + innerFill + ripple * 0.4 + hitFlash * 0.35) * cellAlive * outerCut, 0.0, 0.95);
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

    const sparkGeo = new THREE.OctahedronGeometry(0.16, 0);
    const sparkMat = new THREE.MeshBasicMaterial({
      color: 0xd0f9ff,
      transparent: true,
      opacity: 0.92,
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

  private isPositionClearOfAll(candidate: THREE.Vector3, minDistSq: number): boolean {
    for (let i = 0; i < this.barriers.length; i++) {
      if (this.barriers[i].pos.distanceToSquared(candidate) < minDistSq) {
        return false;
      }
    }
    return true;
  }

  /**
   * STRICT ZERO-OVERLAP Hex Shield Placement on a Spherical Dome around `anchorCenter`.
   * Checks distance against EVERY active barrier! If the direct hit point is near an active panel,
   * searches clean non-overlapping slots around the curved dome; if all nearby slots are occupied,
   * pulses the nearest existing panel cleanly instead of EVER stacking panels on top of each other!
   */
  public spawnCluster(
    position: THREE.Vector3,
    normal: THREE.Vector3,
    opts?: {
      anchorCenter?: THREE.Vector3;
      shellRadius?: number;
      scale?: number;
      duration?: number;
      color?: number;
      shatter?: boolean;
      sparkCount?: number;
      minSpacing?: number;
    }
  ): THREE.Vector3 {
    const scale = opts?.scale ?? 3.5;
    const duration = opts?.duration ?? 0.9;
    const shatter = opts?.shatter ?? false;
    // Strict minimum center-to-center distance strictly greater than visual cluster width (~3.5m -> minSpacing 4.6m!)
    const minSpacing = opts?.minSpacing ?? Math.max(4.6, scale * 1.32);
    const minSpacingSq = minSpacing * minSpacing;
    const n = normal.clone().normalize();

    let chosenPos: THREE.Vector3 | null = null;
    let chosenNormal = n.clone();

    if (shatter || this.isPositionClearOfAll(position, minSpacingSq)) {
      chosenPos = position.clone();
    } else {
      // Build orthonormal tangent basis on the shield dome around `normal`
      const upRef = Math.abs(n.y) < 0.9 ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(1, 0, 0);
      const tangent = new THREE.Vector3().crossVectors(upRef, n).normalize();
      const bitangent = new THREE.Vector3().crossVectors(n, tangent).normalize();

      const anchor = opts?.anchorCenter;
      const shellR = opts?.shellRadius ?? (anchor ? position.distanceTo(anchor) : 8.0);

      // Search 2 clean concentric rings of well-spaced dome slots (random starting angle for natural variety)
      const baseAngle = Math.random() * Math.PI * 2;
      const ringRadii = [minSpacing * 1.04, minSpacing * 1.92];

      searchLoop: for (const ringR of ringRadii) {
        for (let k = 0; k < 10; k++) {
          const ang = baseAngle + (k / 10) * Math.PI * 2;
          const cand = position
            .clone()
            .addScaledVector(tangent, Math.cos(ang) * ringR)
            .addScaledVector(bitangent, Math.sin(ang) * ringR);

          // Re-project cleanly onto the spherical dome shell around the defender!
          if (anchor) {
            const dir = cand.sub(anchor).normalize();
            // Keep panels comfortably above ground level
            if (anchor.y + dir.y * shellR < 1.8) continue;
            cand.copy(anchor).addScaledVector(dir, shellR);
            chosenNormal.copy(dir);
          }

          if (this.isPositionClearOfAll(cand, minSpacingSq)) {
            chosenPos = cand;
            break searchLoop;
          }
        }
      }
    }

    // If all surrounding slots on the dome are already occupied, pulse the closest existing panel cleanly (ZERO stacking!)
    if (!chosenPos) {
      let nearest: HexBarrierInstance | null = null;
      let bestDistSq = Infinity;
      for (const b of this.barriers) {
        const dSq = b.pos.distanceToSquared(position);
        if (dSq < bestDistSq) {
          bestDistSq = dSq;
          nearest = b;
        }
      }
      if (nearest) {
        nearest.rippleAge = 0;
        nearest.age = Math.min(nearest.age, nearest.maxAge * 0.3);
        this.emitSparks(nearest.pos, nearest.normal, opts?.sparkCount ?? 7, false);
        return nearest.pos.clone();
      }
      chosenPos = position.clone();
    }

    // Cap total concurrent panels to keep the sky clean and legible (reference2.mp4 has ~8-14 active panels)
    if (this.barriers.length >= 16) {
      const oldest = this.barriers.shift()!;
      this.scene.remove(oldest.mesh);
      oldest.material.dispose();
    }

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
        uShatter: { value: shatter ? 0.14 : 0 },
        uColor: { value: new THREE.Color(opts?.color ?? 0x74e4ff) },
      },
      vertexShader: HEX_VERTEX,
      fragmentShader: HEX_FRAGMENT,
    });

    const mesh = new THREE.Mesh(this.sharedGeo, mat);
    mesh.position.copy(chosenPos);
    mesh.lookAt(chosenPos.clone().add(chosenNormal));
    mesh.rotateZ(Math.floor(Math.random() * 6) * (Math.PI / 3));
    mesh.scale.setScalar(scale * 0.7);
    mesh.renderOrder = 9;
    this.scene.add(mesh);

    this.barriers.push({
      mesh,
      material: mat,
      pos: chosenPos.clone(),
      normal: chosenNormal.clone(),
      age: 0,
      maxAge: duration,
      rippleAge: 0,
      shattering: shatter,
      targetScale: scale,
    });

    this.emitSparks(chosenPos, chosenNormal, opts?.sparkCount ?? (shatter ? 18 : 8), shatter);
    return chosenPos;
  }

  private emitSparks(pos: THREE.Vector3, normal: THREE.Vector3, count: number, shatter: boolean): void {
    const n = normal.clone().normalize();
    for (let i = 0; i < count; i++) {
      const randDir = new THREE.Vector3(
        Math.random() - 0.5,
        Math.random() - 0.5,
        Math.random() - 0.5
      ).normalize();
      randDir.addScaledVector(n, -randDir.dot(n) * 0.55).normalize();
      const vel = randDir.multiplyScalar(11 + Math.random() * 18).addScaledVector(n, 3 + Math.random() * 8);
      this.spawnSpark(pos, vel, shatter ? 1.4 : 0.9, 0.22 + Math.random() * 0.22);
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

      const pop = Math.min(1, b.age / 0.05);
      const scale = THREE.MathUtils.lerp(b.targetScale * 0.68, b.targetScale, pop);
      b.mesh.scale.setScalar(scale);
      b.material.uniforms.uAge.value = b.age;
      b.material.uniforms.uRippleAge.value = b.rippleAge;
      if (b.shattering) {
        b.material.uniforms.uShatter.value = Math.min(1, b.age / (b.maxAge * 0.7));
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
