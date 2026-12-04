import * as THREE from 'three';

interface ActiveWeb {
  group: THREE.Group;
  mats: THREE.ShaderMaterial[];
  age: number;
  duration: number;
  detonateAt: number;
  detonated: boolean;
  isBossWeb: boolean;
  onDetonate?: () => void;
  trackTarget?: () => THREE.Vector3 | null;
  offsetFromTarget: THREE.Vector3;
}

interface ActiveRazor {
  mesh: THREE.Mesh;
  mat: THREE.ShaderMaterial;
  start: THREE.Vector3;
  end: THREE.Vector3;
  age: number;
  duration: number;
  spinRate: number;
}

interface ActiveImpactX {
  group: THREE.Group;
  mat: THREE.MeshBasicMaterial;
  age: number;
  duration: number;
  baseScale: number;
}

interface ShatterCube {
  mesh: THREE.Mesh;
  vel: THREE.Vector3;
  angVel: THREE.Vector3;
  age: number;
  life: number;
  baseScale: THREE.Vector3;
  active: boolean;
}

const SPIDERWEB_VERT = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

// Bespoke JJK Cleave Spiderweb + Cross-Grid Procedural Shader (ALL smoothstep edge0 < edge1!)
const SPIDERWEB_FRAG = /* glsl */ `
uniform float uProgress;
uniform float uSeed;
uniform float uOvercharge;
varying vec2 vUv;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

void main() {
  vec2 p = (vUv - 0.5) * 2.0;
  float r = length(p);
  if (r > 1.0) discard;

  // Radial mask so the Cleave web has an organic jagged outer silhouette (never a boxy square!)
  float angle = atan(p.y, p.x);
  float jag = 0.84 + 0.14 * sin(angle * 7.0 + uSeed * 6.283) + 0.06 * cos(angle * 13.0 - uSeed * 9.0);
  float outerMask = 1.0 - smoothstep(jag - 0.16, jag, r);
  if (outerMask <= 0.001) discard;

  // Etching expansion wave (0.0 -> 0.56 expands swiftly from contact point outward!)
  float etchFront = clamp(uProgress / 0.54, 0.0, 1.0);
  float revealRadius = etchFront * 1.12;
  float revealMask = 1.0 - smoothstep(revealRadius - 0.12, revealRadius + 0.04, r);

  // Subtle organic warp so grid lines feel like Sukuna's jagged Cleave spiderweb
  vec2 wp = p;
  wp.x += 0.045 * sin(p.y * 5.2 + uSeed * 6.0);
  wp.y += 0.045 * cos(p.x * 5.2 - uSeed * 4.7);

  // 1. Primary 4x4 Cross-Grid Lattice (tilted slightly per cast for dynamic variety)
  float rot = uSeed * 0.9 - 0.45;
  float cr = cos(rot);
  float sr = sin(rot);
  vec2 gp = mat2(cr, -sr, sr, cr) * wp * 3.1;
  vec2 gCell = abs(fract(gp - 0.5) - 0.5);
  float dGrid = min(gCell.x, gCell.y);
  float lineWidth = mix(0.055, 0.082, uOvercharge);
  float gridLine = 1.0 - smoothstep(0.008, lineWidth, dGrid);

  // 2. Diagonal Spiderweb Spokes (8 razor-thin radial sever lines from center)
  float spokeCount = 8.0;
  float spokeAngle = abs(fract((angle / 6.2831853) * spokeCount + uSeed) - 0.5) * 2.0;
  float spokeDist = spokeAngle * max(r, 0.08);
  float spokeLine = 1.0 - smoothstep(0.006, 0.036, spokeDist);

  // 3. Concentric Web Rings (2 jagged rings locking the spiderweb together)
  float ring1 = 1.0 - smoothstep(0.008, 0.042, abs(r - (0.34 + 0.04 * sin(angle * 5.0 + uSeed * 3.0))));
  float ring2 = 1.0 - smoothstep(0.008, 0.045, abs(r - (0.68 + 0.05 * cos(angle * 6.0 - uSeed * 4.0))));

  // Combine razor lines
  float webCore = max(max(gridLine, spokeLine * 0.92), max(ring1, ring2) * 0.85);

  // Leading-edge white-hot etching spark at the active cut front
  float frontBand = (1.0 - smoothstep(0.0, 0.13, abs(r - revealRadius))) * (1.0 - smoothstep(0.52, 0.64, uProgress));

  // SNAP Detonation Flash around uProgress = 0.56..0.72!
  float snapIn = smoothstep(0.48, 0.58, uProgress);
  float snapOut = 1.0 - smoothstep(0.64, 0.86, uProgress);
  float snapPulse = snapIn * snapOut;

  // Overall lifecycle fade out
  float fadeOut = 1.0 - smoothstep(0.68, 1.0, uProgress);

  float intensity = (webCore * (0.95 + snapPulse * 1.4) + frontBand * webCore * 1.6) * revealMask * outerMask * fadeOut;

  // Inner fractured shard glow flash right at SNAP detonation
  float cellFlash = hash21(floor(gp)) * snapPulse * outerMask * 0.35;
  intensity += cellFlash;

  if (intensity <= 0.01) discard;

  // Arcane Spatial-Severance Palette (White-Hot Core -> Crimson-Ruby Edge -> Subtle Cyan Overcharge Rim)
  vec3 crimson = vec3(1.0, 0.14, 0.32);
  vec3 cyanEdge = vec3(0.42, 0.95, 1.0);
  vec3 whiteHot = vec3(1.0, 0.96, 0.98);

  float hotCore = clamp(webCore * 0.72 + snapPulse * 0.7 + frontBand * 0.85, 0.0, 1.0);
  vec3 edgeCol = mix(crimson, cyanEdge, uOvercharge * 0.32 + frontBand * 0.25);
  vec3 col = mix(edgeCol, whiteHot, smoothstep(0.38, 0.92, hotCore));

  gl_FragColor = vec4(col * (1.25 + snapPulse * 0.9), clamp(intensity, 0.0, 1.0));
}
`;

const RAZOR_VERT = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

// Ranged Cleave Razor Crescent Shader (curved white-crimson spatial blade!)
const RAZOR_FRAG = /* glsl */ `
uniform float uAlpha;
uniform float uOvercharge;
varying vec2 vUv;

void main() {
  vec2 p = (vUv - 0.5) * 2.0;
  // Curved crescent profile along X, sweeping arc along Y
  float curve = p.x - (0.48 - p.y * p.y * 0.65);
  float dist = abs(curve);
  float taper = 1.0 - smoothstep(0.45, 0.98, abs(p.y));

  float core = (1.0 - smoothstep(0.01, 0.11, dist)) * taper;
  float glow = (1.0 - smoothstep(0.04, 0.38, dist)) * taper;
  float trail = (1.0 - smoothstep(0.0, 0.65, max(0.0, -curve))) * (1.0 - smoothstep(0.0, 0.08, max(0.0, curve))) * taper * 0.42;

  float a = (core * 1.15 + glow * 0.65 + trail) * uAlpha;
  if (a <= 0.01) discard;

  vec3 crimson = vec3(1.0, 0.16, 0.36);
  vec3 cyanTip = vec3(0.45, 0.95, 1.0);
  vec3 whiteHot = vec3(1.0, 0.97, 0.99);

  vec3 outerCol = mix(crimson, cyanTip, uOvercharge * 0.35 + (1.0 - taper) * 0.25);
  vec3 col = mix(outerCol, whiteHot, smoothstep(0.2, 0.85, core));
  gl_FragColor = vec4(col * 1.4, clamp(a, 0.0, 1.0));
}
`;

export class CleaveVFX {
  private scene: THREE.Scene;
  private webs: ActiveWeb[] = [];
  private razors: ActiveRazor[] = [];
  private impactXs: ActiveImpactX[] = [];
  private cubes: ShatterCube[] = [];
  private cubePoolIndex = 0;

  private readonly webGeo = new THREE.PlaneGeometry(1, 1);
  private readonly razorGeo = new THREE.PlaneGeometry(5.4, 8.8);
  private readonly xSlashGeo = new THREE.PlaneGeometry(1, 0.14);
  private readonly cubeGeo = new THREE.BoxGeometry(1, 1, 1);
  private readonly cubeMat: THREE.MeshStandardMaterial;
  private readonly cubeHotMat: THREE.MeshStandardMaterial;

  private readonly tmpUp = new THREE.Vector3(0, 1, 0);
  private readonly tmpZ = new THREE.Vector3(0, 0, 1);
  private readonly tmpQuat = new THREE.Quaternion();

  constructor(scene: THREE.Scene, isMobile = false) {
    this.scene = scene;

    this.cubeMat = new THREE.MeshStandardMaterial({
      color: 0x3b4250,
      roughness: 0.78,
      metalness: 0.1,
    });
    this.cubeHotMat = new THREE.MeshStandardMaterial({
      color: 0x2c303a,
      emissive: new THREE.Color(0xff2a52),
      emissiveIntensity: 0.85,
      roughness: 0.55,
      metalness: 0.18,
    });

    // Pre-allocate rigid-body 3D shattered rock cubes for zero-stutter Spiderweb Shatter!
    const poolSize = isMobile ? 56 : 96;
    for (let i = 0; i < poolSize; i++) {
      const mesh = new THREE.Mesh(this.cubeGeo, i % 3 === 0 ? this.cubeHotMat : this.cubeMat);
      mesh.visible = false;
      mesh.castShadow = false;
      mesh.receiveShadow = true;
      scene.add(mesh);
      this.cubes.push({
        mesh,
        vel: new THREE.Vector3(),
        angVel: new THREE.Vector3(),
        age: 0,
        life: 1,
        baseScale: new THREE.Vector3(1, 1, 1),
        active: false,
      });
    }
  }

  /**
   * Spawns a JJK TRUE CLEAVE 3D Spiderweb Cross-Grid etched onto a rock surface or wrapping the Boss!
   * Runs a 2-phase animation: (1) 0.16s rapid web etching -> (2) SNAP detonation callback!
   */
  public spawnSpiderwebGrid(opts: {
    point: THREE.Vector3;
    normal: THREE.Vector3;
    size: number;
    isBossWeb: boolean;
    overcharge: boolean;
    onDetonate?: () => void;
    trackTarget?: () => THREE.Vector3 | null;
  }): void {
    const group = new THREE.Group();
    const n = opts.normal.clone().normalize();
    group.position.copy(opts.point).addScaledVector(n, opts.isBossWeb ? 0.15 : 0.18);

    const mats: THREE.ShaderMaterial[] = [];
    const makePlane = (scale: number, rotQuat: THREE.Quaternion, seedOffset: number) => {
      const mat = new THREE.ShaderMaterial({
        vertexShader: SPIDERWEB_VERT,
        fragmentShader: SPIDERWEB_FRAG,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
        uniforms: {
          uProgress: { value: 0 },
          uSeed: { value: Math.random() + seedOffset },
          uOvercharge: { value: opts.overcharge ? 1.0 : 0.0 },
        },
      });
      const m = new THREE.Mesh(this.webGeo, mat);
      m.scale.setScalar(scale);
      m.quaternion.copy(rotQuat);
      m.renderOrder = 14;
      group.add(m);
      mats.push(mat);
    };

    // Primary surface-aligned Spiderweb Lattice
    const qSurface = new THREE.Quaternion().setFromUnitVectors(this.tmpZ, n);
    const spin = new THREE.Quaternion().setFromAxisAngle(n, Math.random() * Math.PI * 2);
    qSurface.premultiply(spin);
    makePlane(opts.size, qSurface, 0.0);

    // If wrapping the Boss, add 2 intersecting angled lattices so the Cleave web encloses them in full 3D!
    if (opts.isBossWeb) {
      const qCrossA = qSurface.clone().multiply(
        new THREE.Quaternion().setFromEuler(new THREE.Euler(0.75, 0.65, 0.35))
      );
      const qCrossB = qSurface.clone().multiply(
        new THREE.Quaternion().setFromEuler(new THREE.Euler(-0.72, -0.58, 1.15))
      );
      makePlane(opts.size * 0.92, qCrossA, 0.37);
      makePlane(opts.size * 0.85, qCrossB, 0.71);
    }

    this.scene.add(group);

    let offset = new THREE.Vector3();
    if (opts.trackTarget) {
      const tgt = opts.trackTarget();
      if (tgt) offset.copy(group.position).sub(tgt);
    }

    this.webs.push({
      group,
      mats,
      age: 0,
      duration: opts.overcharge ? 0.38 : 0.34,
      detonateAt: 0.16,
      detonated: false,
      isBossWeb: opts.isBossWeb,
      onDetonate: opts.onDetonate,
      trackTarget: opts.trackTarget,
      offsetFromTarget: offset,
    });
  }

  /**
   * Bursts 16-24 diced 3D rock cubes explosively out of a Cleave Spiderweb impact site!
   */
  public spawnCubeShatter(
    point: THREE.Vector3,
    normal: THREE.Vector3,
    overcharge = false
  ): void {
    const n = normal.clone().normalize();
    const tangentA = new THREE.Vector3().crossVectors(
      Math.abs(n.y) < 0.9 ? this.tmpUp : new THREE.Vector3(1, 0, 0),
      n
    ).normalize();
    const tangentB = new THREE.Vector3().crossVectors(n, tangentA).normalize();

    const count = overcharge ? 24 : 16;
    for (let i = 0; i < count; i++) {
      const c = this.cubes[this.cubePoolIndex];
      this.cubePoolIndex = (this.cubePoolIndex + 1) % this.cubes.length;

      // Distribute across the diced grid patch!
      const u = (Math.random() - 0.5) * (overcharge ? 11.5 : 8.5);
      const v = (Math.random() - 0.5) * (overcharge ? 11.5 : 8.5);
      c.mesh.position
        .copy(point)
        .addScaledVector(tangentA, u)
        .addScaledVector(tangentB, v)
        .addScaledVector(n, 0.3 + Math.random() * 0.8);

      // Sharp diced cube/slab proportions
      const sx = 0.65 + Math.random() * 1.45;
      const sy = 0.55 + Math.random() * 1.35;
      const sz = 0.65 + Math.random() * 1.45;
      c.baseScale.set(sx, sy, sz);
      c.mesh.scale.copy(c.baseScale);
      c.mesh.rotation.set(Math.random() * 6.28, Math.random() * 6.28, Math.random() * 6.28);
      c.mesh.visible = true;

      // Explosive outward scatter along surface normal + grid radial spread
      const outSpd = 12 + Math.random() * (overcharge ? 26 : 19);
      c.vel
        .copy(n)
        .multiplyScalar(outSpd)
        .addScaledVector(tangentA, u * 1.8 + (Math.random() - 0.5) * 10)
        .addScaledVector(tangentB, v * 1.8 + (Math.random() - 0.5) * 10);
      c.vel.y += 4 + Math.random() * 10;

      c.angVel.set(
        (Math.random() - 0.5) * 14,
        (Math.random() - 0.5) * 14,
        (Math.random() - 0.5) * 14
      );
      c.age = 0;
      c.life = 1.45 + Math.random() * 0.95;
      c.active = true;
    }
  }

  /**
   * Fires a blistering Ranged Cleave Razor Crescent streak from castOrigin to impactPoint!
   */
  public spawnRangedSlash(
    start: THREE.Vector3,
    end: THREE.Vector3,
    tiltRad: number,
    overcharge = false
  ): void {
    const dir = end.clone().sub(start);
    const dist = Math.max(2, dir.length());
    dir.divideScalar(dist);

    const mat = new THREE.ShaderMaterial({
      vertexShader: RAZOR_VERT,
      fragmentShader: RAZOR_FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      uniforms: {
        uAlpha: { value: 1.0 },
        uOvercharge: { value: overcharge ? 1.0 : 0.0 },
      },
    });

    const mesh = new THREE.Mesh(this.razorGeo, mat);
    mesh.position.copy(start);
    mesh.renderOrder = 13;

    // Orient crescent leading edge (+X in local plane) along flight direction, tilted dynamically!
    const right = new THREE.Vector3().crossVectors(dir, this.tmpUp);
    if (right.lengthSq() < 1e-4) right.set(1, 0, 0);
    right.normalize();
    const up = new THREE.Vector3().crossVectors(right, dir).normalize();
    const rotMat = new THREE.Matrix4().makeBasis(dir, up, right);
    mesh.quaternion.setFromRotationMatrix(rotMat);
    this.tmpQuat.setFromAxisAngle(dir, tiltRad);
    mesh.quaternion.premultiply(this.tmpQuat);

    const scale = overcharge ? 1.25 : 0.92;
    mesh.scale.set(scale, scale, scale);
    this.scene.add(mesh);

    // Ultra-fast anime slash travel (~360 m/s, clamped for crisp readability)
    const duration = THREE.MathUtils.clamp(dist / 360, 0.055, 0.24);
    this.razors.push({
      mesh,
      mat,
      start: start.clone(),
      end: end.clone(),
      age: 0,
      duration,
      spinRate: (tiltRad >= 0 ? 1 : -1) * 1.4,
    });
  }

  /**
   * Crisp glowing Cross X-Slash flash at impact point (both ranged slash hits & Boss True Cleave ticks!).
   */
  public spawnCrossSlashFlash(
    point: THREE.Vector3,
    scale = 7.5,
    overcharge = false
  ): void {
    const group = new THREE.Group();
    group.position.copy(point);
    const mat = new THREE.MeshBasicMaterial({
      color: overcharge ? 0xffe6f0 : 0xff4268,
      transparent: true,
      opacity: 0.96,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });

    const a = new THREE.Mesh(this.xSlashGeo, mat);
    const b = new THREE.Mesh(this.xSlashGeo, mat);
    a.rotation.z = 0.62 + (Math.random() - 0.5) * 0.4;
    b.rotation.z = -0.62 + (Math.random() - 0.5) * 0.4;
    a.renderOrder = 15;
    b.renderOrder = 15;
    group.add(a, b);

    // Random 3D tilt so rapid multi-hit flashes look wild & anime from every angle!
    group.rotation.set(
      (Math.random() - 0.5) * 1.2,
      Math.random() * Math.PI * 2,
      (Math.random() - 0.5) * 1.2
    );
    group.scale.setScalar(scale * 0.45);
    this.scene.add(group);

    this.impactXs.push({
      group,
      mat,
      age: 0,
      duration: 0.16,
      baseScale: scale,
    });
  }

  public update(dt: number, cameraPos: THREE.Vector3): void {
    // 1. Update Spiderweb Grids (Etch -> SNAP Detonation -> Afterburn)
    for (let i = this.webs.length - 1; i >= 0; i--) {
      const w = this.webs[i];
      w.age += dt;
      if (w.trackTarget) {
        const tgt = w.trackTarget();
        if (tgt) w.group.position.copy(tgt).add(w.offsetFromTarget);
      }

      if (!w.detonated && w.age >= w.detonateAt) {
        w.detonated = true;
        w.onDetonate?.();
      }

      const p = THREE.MathUtils.clamp(w.age / w.duration, 0, 1);
      for (let m = 0; m < w.mats.length; m++) {
        w.mats[m].uniforms.uProgress.value = p;
      }

      if (w.age >= w.duration) {
        this.scene.remove(w.group);
        for (const m of w.mats) m.dispose();
        this.webs.splice(i, 1);
      }
    }

    // 2. Update Ranged Razor Crescents
    for (let i = this.razors.length - 1; i >= 0; i--) {
      const r = this.razors[i];
      r.age += dt;
      const t = THREE.MathUtils.clamp(r.age / r.duration, 0, 1);
      r.mesh.position.lerpVectors(r.start, r.end, t);
      r.mat.uniforms.uAlpha.value = t < 0.75 ? 1.0 : 1.0 - (t - 0.75) / 0.25;
      r.mesh.rotateX(r.spinRate * dt);
      if (r.age >= r.duration) {
        this.scene.remove(r.mesh);
        r.mat.dispose();
        this.razors.splice(i, 1);
      }
    }

    // 3. Update Cross X-Slash Flashes (billboard-assisted pop & fade!)
    for (let i = this.impactXs.length - 1; i >= 0; i--) {
      const x = this.impactXs[i];
      x.age += dt;
      const t = THREE.MathUtils.clamp(x.age / x.duration, 0, 1);
      x.group.lookAt(cameraPos);
      const s = x.baseScale * (0.45 + 0.85 * Math.sqrt(t));
      x.group.scale.set(s, s * (1.1 - t * 0.45), s);
      x.mat.opacity = (1 - t) * 0.96;
      if (x.age >= x.duration) {
        this.scene.remove(x.group);
        x.mat.dispose();
        this.impactXs.splice(i, 1);
      }
    }

    // 4. Update Shattered 3D Rock Cubes (gravity + floor bounce + clean shrink-out!)
    for (let i = 0; i < this.cubes.length; i++) {
      const c = this.cubes[i];
      if (!c.active) continue;
      c.age += dt;
      if (c.age >= c.life) {
        c.active = false;
        c.mesh.visible = false;
        continue;
      }

      c.vel.y -= 44 * dt;
      c.mesh.position.addScaledVector(c.vel, dt);
      c.mesh.rotation.x += c.angVel.x * dt;
      c.mesh.rotation.y += c.angVel.y * dt;
      c.mesh.rotation.z += c.angVel.z * dt;

      const minY = c.baseScale.y * 0.5;
      if (c.mesh.position.y < minY) {
        c.mesh.position.y = minY;
        c.vel.y = Math.abs(c.vel.y) * 0.34;
        c.vel.x *= 0.72;
        c.vel.z *= 0.72;
        c.angVel.multiplyScalar(0.74);
      }

      const rem = 1 - c.age / c.life;
      if (rem < 0.25) {
        const s = rem / 0.25;
        c.mesh.scale.copy(c.baseScale).multiplyScalar(Math.max(0.01, s));
      }
    }
  }

  public reset(): void {
    for (const w of this.webs) {
      this.scene.remove(w.group);
      for (const m of w.mats) m.dispose();
    }
    this.webs = [];

    for (const r of this.razors) {
      this.scene.remove(r.mesh);
      r.mat.dispose();
    }
    this.razors = [];

    for (const x of this.impactXs) {
      this.scene.remove(x.group);
      x.mat.dispose();
    }
    this.impactXs = [];

    for (const c of this.cubes) {
      c.active = false;
      c.mesh.visible = false;
    }
  }
}
