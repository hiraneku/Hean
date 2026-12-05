import * as THREE from 'three';

export class RibbonTrail {
  private readonly maxPoints: number;
  private baseWidth: number;
  private points: THREE.Vector3[] = [];
  private ages: number[] = [];
  private maxAge: number;

  private geometry: THREE.BufferGeometry;
  private positions: Float32Array;
  private uvs: Float32Array;
  private material: THREE.ShaderMaterial;
  public readonly mesh: THREE.Mesh;

  private lastEmitPos = new THREE.Vector3();
  private hasEmitted = false;
  private minSpacing: number;

  constructor(
    scene: THREE.Scene,
    opts?: {
      maxPoints?: number;
      width?: number;
      maxAge?: number;
      color?: THREE.ColorRepresentation;
      minSpacing?: number;
    }
  ) {
    this.maxPoints = opts?.maxPoints ?? 56;
    this.baseWidth = opts?.width ?? 0.42;
    this.maxAge = opts?.maxAge ?? 0.58;
    this.minSpacing = opts?.minSpacing ?? 0.42;

    const vertCount = this.maxPoints * 2;
    this.positions = new Float32Array(vertCount * 3);
    this.uvs = new Float32Array(vertCount * 2);

    const indices: number[] = [];
    for (let i = 0; i < this.maxPoints - 1; i++) {
      const a = i * 2;
      const b = a + 1;
      const c = a + 2;
      const d = a + 3;
      indices.push(a, b, c, b, d, c);
    }

    this.geometry = new THREE.BufferGeometry();
    this.geometry.setAttribute('position', new THREE.BufferAttribute(this.positions, 3));
    this.geometry.setAttribute('uv', new THREE.BufferAttribute(this.uvs, 2));
    this.geometry.setIndex(indices);
    this.geometry.setDrawRange(0, 0);

    const col = new THREE.Color(opts?.color ?? 0xffffff);
    this.material = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.NormalBlending,
      uniforms: {
        uColor: { value: col },
        uIntensity: { value: 1.45 },
        uFade: { value: 1.0 },
      },
      vertexShader: /* glsl */ `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform vec3 uColor;
        uniform float uIntensity;
        uniform float uFade;
        varying vec2 vUv;
        void main() {
          float along = 1.0 - vUv.x; // 1 at head, 0 at tail
          float edge = 1.0 - abs(vUv.y * 2.0 - 1.0);
          float core = smoothstep(0.0, 0.25, edge);
          float alpha = smoothstep(0.0, 0.35, along) * core * uFade;
          if (alpha < 0.01) discard;
          gl_FragColor = vec4(uColor * uIntensity, alpha * 0.96);
        }
      `,
    });

    this.mesh = new THREE.Mesh(this.geometry, this.material);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 5;
    scene.add(this.mesh);
  }

  public addPoint(pos: THREE.Vector3): void {
    if (!this.hasEmitted) {
      this.points.unshift(pos.clone());
      this.ages.unshift(0);
      this.lastEmitPos.copy(pos);
      this.hasEmitted = true;
      return;
    }

    if (pos.distanceToSquared(this.lastEmitPos) >= this.minSpacing * this.minSpacing) {
      this.points.unshift(pos.clone());
      this.ages.unshift(0);
      this.lastEmitPos.copy(pos);

      if (this.points.length > this.maxPoints) {
        this.points.pop();
        this.ages.pop();
      }
    } else if (this.points.length > 0) {
      // Keep the very tip glued to current object position for zero visual gap
      this.points[0].copy(pos);
      this.ages[0] = 0;
    }
  }

  public update(dt: number, cameraPos: THREE.Vector3): void {
    for (let i = this.ages.length - 1; i >= 0; i--) {
      this.ages[i] += dt;
      if (this.ages[i] >= this.maxAge && i > 0) {
        this.ages.splice(i, 1);
        this.points.splice(i, 1);
      }
    }

    const count = this.points.length;
    if (count < 2) {
      this.geometry.setDrawRange(0, 0);
      return;
    }

    const tangent = new THREE.Vector3();
    const toCam = new THREE.Vector3();
    const side = new THREE.Vector3();

    for (let i = 0; i < count; i++) {
      const p = this.points[i];
      if (i === 0) {
        tangent.subVectors(this.points[0], this.points[1]);
      } else if (i === count - 1) {
        tangent.subVectors(this.points[i - 1], this.points[i]);
      } else {
        tangent.subVectors(this.points[i - 1], this.points[i + 1]);
      }
      if (tangent.lengthSq() < 1e-6) tangent.set(0, 0, 1);
      tangent.normalize();

      toCam.subVectors(cameraPos, p).normalize();
      side.crossVectors(tangent, toCam);
      if (side.lengthSq() < 1e-6) side.set(0, 1, 0);
      side.normalize();

      const t = i / (count - 1);
      const ageT = Math.min(1, this.ages[i] / this.maxAge);
      const lifeFade = Math.max(0, 1 - Math.max(t, ageT));
      const halfW = this.baseWidth * (0.12 + 0.88 * Math.pow(lifeFade, 0.72));

      const vi = i * 2;
      this.positions[vi * 3] = p.x + side.x * halfW;
      this.positions[vi * 3 + 1] = p.y + side.y * halfW;
      this.positions[vi * 3 + 2] = p.z + side.z * halfW;

      this.positions[(vi + 1) * 3] = p.x - side.x * halfW;
      this.positions[(vi + 1) * 3 + 1] = p.y - side.y * halfW;
      this.positions[(vi + 1) * 3 + 2] = p.z - side.z * halfW;

      this.uvs[vi * 2] = Math.max(t, ageT);
      this.uvs[vi * 2 + 1] = 0;
      this.uvs[(vi + 1) * 2] = Math.max(t, ageT);
      this.uvs[(vi + 1) * 2 + 1] = 1;
    }

    (this.geometry.attributes.position as THREE.BufferAttribute).needsUpdate = true;
    (this.geometry.attributes.uv as THREE.BufferAttribute).needsUpdate = true;
    this.geometry.setDrawRange(0, (count - 1) * 6);
  }

  public setFade(alpha: number): void {
    this.material.uniforms.uFade.value = THREE.MathUtils.clamp(alpha, 0, 1);
  }

  public clear(): void {
    this.points.length = 0;
    this.ages.length = 0;
    this.hasEmitted = false;
    this.geometry.setDrawRange(0, 0);
  }

  /**
   * Re-arm a pooled trail with new dimensions without rebuilding its geometry or
   * shader program. Used by the Gate of Babylon trail pool so held FIRE never
   * triggers a GC hitch on mobile.
   */
  public reset(width: number, maxAge: number): void {
    this.clear();
    this.baseWidth = width;
    this.maxAge = maxAge;
    this.material.uniforms.uFade.value = 1;
    this.mesh.visible = true;
  }

  public dispose(scene: THREE.Scene): void {
    scene.remove(this.mesh);
    this.geometry.dispose();
    this.material.dispose();
  }
}
