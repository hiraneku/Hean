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
  group: THREE.Group;
  mats: THREE.ShaderMaterial[];
  start: THREE.Vector3;
  end: THREE.Vector3;
  age: number;
  duration: number;
  spinRate: number;
  startScale: number;
  endScale: number;
}

interface ActiveSlashFlash {
  group: THREE.Group;
  mats: THREE.MeshBasicMaterial[];
  age: number;
  duration: number;
  baseScale: number;
  lookAtCam: boolean;
}

interface ActiveShockRing {
  mesh: THREE.Mesh;
  mat: THREE.MeshBasicMaterial;
  age: number;
  duration: number;
  startScale: number;
  endScale: number;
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

// High-Contrast JJK Cleave Spiderweb Shader (NormalBlending dark-crimson outline + blinding white-ruby core!)
// Guaranteed crystal-clear visibility even against bright Daylight sky & pale stone!
// ALL smoothstep(edge0, edge1, x) strictly satisfy edge0 < edge1.
const SPIDERWEB_DARK_FRAG = /* glsl */ `
uniform float uProgress;
uniform float uSeed;
uniform float uOvercharge;
varying vec2 vUv;

void main() {
  vec2 p = (vUv - 0.5) * 2.0;
  float r = length(p);
  if (r > 1.0) discard;

  float angle = atan(p.y, p.x);
  float jag = 0.86 + 0.12 * sin(angle * 7.0 + uSeed * 6.283) + 0.05 * cos(angle * 13.0 - uSeed * 9.0);
  float outerMask = 1.0 - smoothstep(jag - 0.14, jag, r);
  if (outerMask <= 0.001) discard;

  // Swift etching expansion from impact center outward (0.0 -> 0.34 of lifetime)
  float etchFront = clamp(uProgress / 0.30, 0.0, 1.0);
  float revealRadius = etchFront * 1.15;
  float revealMask = 1.0 - smoothstep(revealRadius - 0.14, revealRadius + 0.04, r);

  // Organic Sukuna spiderweb warp
  vec2 wp = p;
  wp.x += 0.055 * sin(p.y * 4.8 + uSeed * 6.0);
  wp.y += 0.055 * cos(p.x * 4.8 - uSeed * 4.7);

  // Thick dark-crimson carved shadow backing behind every lattice cut so it POPS in broad daylight!
  float rot = uSeed * 0.9 - 0.45;
  float cr = cos(rot);
  float sr = sin(rot);
  vec2 gp = mat2(cr, -sr, sr, cr) * wp * 3.0;
  vec2 gCell = abs(fract(gp - 0.5) - 0.5);
  float dGrid = min(gCell.x, gCell.y);
  float gridDark = 1.0 - smoothstep(0.03, mix(0.11, 0.14, uOvercharge), dGrid);

  float spokeAngle = abs(fract((angle / 6.2831853) * 8.0 + uSeed) - 0.5) * 2.0;
  float spokeDark = 1.0 - smoothstep(0.015, 0.072, spokeAngle * max(r, 0.08));

  float ring1 = 1.0 - smoothstep(0.02, 0.078, abs(r - (0.34 + 0.04 * sin(angle * 5.0 + uSeed * 3.0))));
  float ring2 = 1.0 - smoothstep(0.02, 0.082, abs(r - (0.68 + 0.05 * cos(angle * 6.0 - uSeed * 4.0))));

  float web = max(max(gridDark, spokeDark), max(ring1, ring2));
  float fadeOut = 1.0 - smoothstep(0.55, 1.0, uProgress);
  float alpha = web * revealMask * outerMask * fadeOut * 0.88;
  if (alpha <= 0.01) discard;

  // Deep crimson-obsidian fracture backing
  vec3 scorchCol = mix(vec3(0.12, 0.01, 0.04), vec3(0.55, 0.02, 0.14), web);
  gl_FragColor = vec4(scorchCol, alpha);
}
`;

// Blinding Additive White-Crimson-Cyan Razor Core layered right over the dark fracture!
const SPIDERWEB_GLOW_FRAG = /* glsl */ `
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

  float angle = atan(p.y, p.x);
  float jag = 0.86 + 0.12 * sin(angle * 7.0 + uSeed * 6.283) + 0.05 * cos(angle * 13.0 - uSeed * 9.0);
  float outerMask = 1.0 - smoothstep(jag - 0.14, jag, r);
  if (outerMask <= 0.001) discard;

  float etchFront = clamp(uProgress / 0.30, 0.0, 1.0);
  float revealRadius = etchFront * 1.15;
  float revealMask = 1.0 - smoothstep(revealRadius - 0.14, revealRadius + 0.04, r);

  vec2 wp = p;
  wp.x += 0.055 * sin(p.y * 4.8 + uSeed * 6.0);
  wp.y += 0.055 * cos(p.x * 4.8 - uSeed * 4.7);

  float rot = uSeed * 0.9 - 0.45;
  float cr = cos(rot);
  float sr = sin(rot);
  vec2 gp = mat2(cr, -sr, sr, cr) * wp * 3.0;
  vec2 gCell = abs(fract(gp - 0.5) - 0.5);
  float dGrid = min(gCell.x, gCell.y);
  float gridLine = 1.0 - smoothstep(0.012, mix(0.075, 0.105, uOvercharge), dGrid);

  float spokeAngle = abs(fract((angle / 6.2831853) * 8.0 + uSeed) - 0.5) * 2.0;
  float spokeLine = 1.0 - smoothstep(0.008, 0.048, spokeAngle * max(r, 0.08));

  float ring1 = 1.0 - smoothstep(0.012, 0.052, abs(r - (0.34 + 0.04 * sin(angle * 5.0 + uSeed * 3.0))));
  float ring2 = 1.0 - smoothstep(0.012, 0.056, abs(r - (0.68 + 0.05 * cos(angle * 6.0 - uSeed * 4.0))));

  float webCore = max(max(gridLine, spokeLine * 0.95), max(ring1, ring2) * 0.92);

  // Leading-edge white-hot etching spark
  float frontBand = (1.0 - smoothstep(0.0, 0.16, abs(r - revealRadius))) * (1.0 - smoothstep(0.28, 0.42, uProgress));

  // Violent SNAP Detonation flash around uProgress = 0.28..0.46!
  float snapIn = smoothstep(0.24, 0.32, uProgress);
  float snapOut = 1.0 - smoothstep(0.38, 0.62, uProgress);
  float snapPulse = snapIn * snapOut;

  float fadeOut = 1.0 - smoothstep(0.58, 1.0, uProgress);
  float cellFlash = hash21(floor(gp)) * snapPulse * outerMask * 0.55;

  float intensity = (webCore * (1.2 + snapPulse * 1.65) + frontBand * 1.4) * revealMask * outerMask * fadeOut + cellFlash;
  if (intensity <= 0.01) discard;

  vec3 crimson = vec3(1.0, 0.12, 0.32);
  vec3 cyanEdge = vec3(0.45, 0.96, 1.0);
  vec3 whiteHot = vec3(1.0, 0.97, 0.99);

  vec3 rimCol = mix(crimson, cyanEdge, uOvercharge * 0.38 + frontBand * 0.28);
  vec3 col = mix(rimCol, whiteHot, smoothstep(0.28, 0.82, webCore * 0.78 + snapPulse * 0.65 + frontBand * 0.8));

  gl_FragColor = vec4(col * (1.55 + snapPulse * 1.0), clamp(intensity, 0.0, 1.0));
}
`;

const RAZOR_VERT = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

// Giant High-Visibility Twin Crescent Slash Shader (Dark crimson rim + blinding white-ruby arc!)
const RAZOR_FRAG = /* glsl */ `
uniform float uAlpha;
uniform float uOvercharge;
varying vec2 vUv;

void main() {
  vec2 p = (vUv - 0.5) * 2.0;
  float curve = p.x - (0.54 - p.y * p.y * 0.72);
  float dist = abs(curve);
  float taper = 1.0 - smoothstep(0.55, 0.99, abs(p.y));

  float core = (1.0 - smoothstep(0.015, 0.15, dist)) * taper;
  float glow = (1.0 - smoothstep(0.05, 0.44, dist)) * taper;
  float wake = (1.0 - smoothstep(0.0, 0.85, max(0.0, -curve))) * (1.0 - smoothstep(0.0, 0.1, max(0.0, curve))) * taper * 0.58;

  float a = (core * 1.35 + glow * 0.78 + wake) * uAlpha;
  if (a <= 0.01) discard;

  vec3 darkRim = vec3(0.75, 0.04, 0.2);
  vec3 crimson = vec3(1.0, 0.16, 0.36);
  vec3 cyanTip = vec3(0.42, 0.96, 1.0);
  vec3 whiteHot = vec3(1.0, 0.98, 1.0);

  vec3 outer = mix(darkRim, mix(crimson, cyanTip, uOvercharge * 0.42), smoothstep(0.1, 0.7, glow));
  vec3 col = mix(outer, whiteHot, smoothstep(0.18, 0.82, core));
  gl_FragColor = vec4(col * 1.45, clamp(a, 0.0, 1.0));
}
`;

export class CleaveVFX {
  private scene: THREE.Scene;
  private webs: ActiveWeb[] = [];
  private razors: ActiveRazor[] = [];
  private flashes: ActiveSlashFlash[] = [];
  private shockRings: ActiveShockRing[] = [];
  private cubes: ShatterCube[] = [];
  private cubePoolIndex = 0;

  private readonly webGeo = new THREE.PlaneGeometry(1, 1);
  private readonly razorGeo = new THREE.PlaneGeometry(12.5, 19.5);
  private readonly slashBarGeo = new THREE.PlaneGeometry(1, 0.095);
  private readonly ringGeo = new THREE.RingGeometry(0.78, 1.0, 36);
  private readonly cubeGeo = new THREE.BoxGeometry(1, 1, 1);
  private readonly cubeMat: THREE.MeshStandardMaterial;
  private readonly cubeHotMat: THREE.MeshStandardMaterial;
  private readonly cubeGlowEdgeMat: THREE.MeshStandardMaterial;

  private readonly tmpUp = new THREE.Vector3(0, 1, 0);
  private readonly tmpZ = new THREE.Vector3(0, 0, 1);
  private readonly tmpQuat = new THREE.Quaternion();

  constructor(scene: THREE.Scene, isMobile = false) {
    this.scene = scene;

    this.cubeMat = new THREE.MeshStandardMaterial({
      color: 0x2c323e,
      roughness: 0.78,
      metalness: 0.12,
    });
    this.cubeHotMat = new THREE.MeshStandardMaterial({
      color: 0x24161c,
      emissive: new THREE.Color(0xff2048),
      emissiveIntensity: 1.65,
      roughness: 0.48,
      metalness: 0.2,
    });
    this.cubeGlowEdgeMat = new THREE.MeshStandardMaterial({
      color: 0x3b251c,
      emissive: new THREE.Color(0xff6b24),
      emissiveIntensity: 1.35,
      roughness: 0.55,
      metalness: 0.15,
    });

    // Large zero-GC pool of dramatic diced 3D rock cubes for explosive Spiderweb Shatter!
    const poolSize = isMobile ? 84 : 144;
    for (let i = 0; i < poolSize; i++) {
      const mat = i % 3 === 0 ? this.cubeHotMat : i % 3 === 1 ? this.cubeGlowEdgeMat : this.cubeMat;
      const mesh = new THREE.Mesh(this.cubeGeo, mat);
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
   * Spawns a MASSIVE, high-contrast JJK TRUE CLEAVE 3D Spiderweb Cross-Grid!
   * Uses dual-layer rendering (dark crimson carved backing + blinding additive core) so it is
   * unmistakably crisp and dramatic even in bright Daylight!
   */
  public spawnSpiderwebGrid(opts: {
    point: THREE.Vector3;
    normal: THREE.Vector3;
    size: number;
    isBossWeb: boolean;
    overcharge: boolean;
    detonateDelay?: number;
    duration?: number;
    onDetonate?: () => void;
    trackTarget?: () => THREE.Vector3 | null;
  }): void {
    const group = new THREE.Group();
    const n = opts.normal.clone().normalize();
    group.position.copy(opts.point).addScaledVector(n, opts.isBossWeb ? 0.2 : 0.35);

    const mats: THREE.ShaderMaterial[] = [];
    const makeDualLayerPlane = (scale: number, rotQuat: THREE.Quaternion, seedVal: number) => {
      // Layer 1: Dark crimson carved fracture backing (NormalBlending — pops against bright sky/rock!)
      const darkMat = new THREE.ShaderMaterial({
        vertexShader: SPIDERWEB_VERT,
        fragmentShader: SPIDERWEB_DARK_FRAG,
        transparent: true,
        depthWrite: false,
        blending: THREE.NormalBlending,
        side: THREE.DoubleSide,
        uniforms: {
          uProgress: { value: 0 },
          uSeed: { value: seedVal },
          uOvercharge: { value: opts.overcharge ? 1.0 : 0.0 },
        },
      });
      const darkMesh = new THREE.Mesh(this.webGeo, darkMat);
      darkMesh.scale.setScalar(scale * 1.02);
      darkMesh.quaternion.copy(rotQuat);
      darkMesh.renderOrder = 13;
      group.add(darkMesh);
      mats.push(darkMat);

      // Layer 2: Blinding white-ruby-cyan razor glow core (AdditiveBlending)
      const glowMat = new THREE.ShaderMaterial({
        vertexShader: SPIDERWEB_VERT,
        fragmentShader: SPIDERWEB_GLOW_FRAG,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
        uniforms: {
          uProgress: { value: 0 },
          uSeed: { value: seedVal },
          uOvercharge: { value: opts.overcharge ? 1.0 : 0.0 },
        },
      });
      const glowMesh = new THREE.Mesh(this.webGeo, glowMat);
      glowMesh.scale.setScalar(scale);
      glowMesh.quaternion.copy(rotQuat);
      glowMesh.position.copy(new THREE.Vector3(0, 0, 0.06).applyQuaternion(rotQuat));
      glowMesh.renderOrder = 14;
      group.add(glowMesh);
      mats.push(glowMat);
    };

    const qSurface = new THREE.Quaternion().setFromUnitVectors(this.tmpZ, n);
    const spin = new THREE.Quaternion().setFromAxisAngle(n, Math.random() * Math.PI * 2);
    qSurface.premultiply(spin);
    makeDualLayerPlane(opts.size, qSurface, Math.random());

    // Boss True Cleave Cage: 3 intersecting full-3D Spiderweb lattices wrapping the Boss from all angles!
    if (opts.isBossWeb) {
      const qCrossA = qSurface.clone().multiply(
        new THREE.Quaternion().setFromEuler(new THREE.Euler(0.85, 0.65, 0.42))
      );
      const qCrossB = qSurface.clone().multiply(
        new THREE.Quaternion().setFromEuler(new THREE.Euler(-0.78, -0.62, 1.18))
      );
      makeDualLayerPlane(opts.size * 0.94, qCrossA, Math.random() + 0.37);
      makeDualLayerPlane(opts.size * 0.88, qCrossB, Math.random() + 0.71);
    }

    this.scene.add(group);

    const offset = new THREE.Vector3();
    if (opts.trackTarget) {
      const tgt = opts.trackTarget();
      if (tgt) offset.copy(group.position).sub(tgt);
    }

    this.webs.push({
      group,
      mats,
      age: 0,
      duration: opts.duration ?? (opts.overcharge ? 0.9 : 0.78),
      detonateAt: opts.detonateDelay ?? 0.23,
      detonated: false,
      isBossWeb: opts.isBossWeb,
      onDetonate: opts.onDetonate,
      trackTarget: opts.trackTarget,
      offsetFromTarget: offset,
    });
  }

  /**
   * Bursts 28-40 BIG molten-edged 3D diced stone cubes explosively out of a Cleave Spiderweb!
   */
  public spawnCubeShatter(
    point: THREE.Vector3,
    normal: THREE.Vector3,
    overcharge = false,
    countOverride?: number
  ): void {
    const n = normal.clone().normalize();
    const tangentA = new THREE.Vector3()
      .crossVectors(Math.abs(n.y) < 0.9 ? this.tmpUp : new THREE.Vector3(1, 0, 0), n)
      .normalize();
    const tangentB = new THREE.Vector3().crossVectors(n, tangentA).normalize();

    const count = countOverride ?? (overcharge ? 38 : 26);
    const spread = overcharge ? 18.0 : 13.5;

    for (let i = 0; i < count; i++) {
      const c = this.cubes[this.cubePoolIndex];
      this.cubePoolIndex = (this.cubePoolIndex + 1) % this.cubes.length;

      const u = (Math.random() - 0.5) * spread;
      const v = (Math.random() - 0.5) * spread;
      c.mesh.position
        .copy(point)
        .addScaledVector(tangentA, u)
        .addScaledVector(tangentB, v)
        .addScaledVector(n, 0.5 + Math.random() * 1.4);

      // Chunky, unmistakably visible diced 3D rock blocks (1.2m - 3.3m!)
      const sx = 1.15 + Math.random() * 2.1;
      const sy = 1.05 + Math.random() * 1.95;
      const sz = 1.15 + Math.random() * 2.1;
      c.baseScale.set(sx, sy, sz);
      c.mesh.scale.copy(c.baseScale);
      c.mesh.rotation.set(Math.random() * 6.28, Math.random() * 6.28, Math.random() * 6.28);
      c.mesh.visible = true;

      const outSpd = 16 + Math.random() * (overcharge ? 34 : 26);
      c.vel
        .copy(n)
        .multiplyScalar(outSpd)
        .addScaledVector(tangentA, u * 1.7 + (Math.random() - 0.5) * 14)
        .addScaledVector(tangentB, v * 1.7 + (Math.random() - 0.5) * 14);
      c.vel.y += 7 + Math.random() * 14;

      c.angVel.set(
        (Math.random() - 0.5) * 12,
        (Math.random() - 0.5) * 12,
        (Math.random() - 0.5) * 12
      );
      c.age = 0;
      c.life = 1.9 + Math.random() * 1.1;
      c.active = true;
    }
  }

  /**
   * Fires a MASSIVE Twin Cross-Slash Wave (X-Blade Crescent) visible across the entire Titanic arena!
   */
  public spawnRangedSlash(
    start: THREE.Vector3,
    end: THREE.Vector3,
    tiltRad: number,
    overcharge = false
  ): void {
    const dir = end.clone().sub(start);
    const dist = Math.max(4, dir.length());
    dir.divideScalar(dist);

    const group = new THREE.Group();
    group.position.copy(start);

    const right = new THREE.Vector3().crossVectors(dir, this.tmpUp);
    if (right.lengthSq() < 1e-4) right.set(1, 0, 0);
    right.normalize();
    const up = new THREE.Vector3().crossVectors(right, dir).normalize();
    const rotMat = new THREE.Matrix4().makeBasis(dir, up, right);
    group.quaternion.setFromRotationMatrix(rotMat);
    this.tmpQuat.setFromAxisAngle(dir, tiltRad);
    group.quaternion.premultiply(this.tmpQuat);

    const mats: THREE.ShaderMaterial[] = [];
    const addBlade = (crossRoll: number, scaleMult: number) => {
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
      const m = new THREE.Mesh(this.razorGeo, mat);
      m.rotation.x = crossRoll;
      m.scale.setScalar(scaleMult);
      m.renderOrder = 14;
      group.add(m);
      mats.push(mat);
    };

    // Twin intersecting razor crescents (gives iconic JJK cross-cut wave silhouette!)
    addBlade(0, 1.0);
    addBlade(Math.PI * 0.42, 0.78);

    const startScale = overcharge ? 0.95 : 0.72;
    const endScale = overcharge ? 1.75 : 1.38;
    group.scale.setScalar(startScale);
    this.scene.add(group);

    // Readable anime slash speed (~250 m/s) so the player vividly watches the red-white X-wave tear across the sky!
    const duration = THREE.MathUtils.clamp(dist / 250, 0.14, 0.42);
    this.razors.push({
      group,
      mats,
      start: start.clone(),
      end: end.clone(),
      age: 0,
      duration,
      spinRate: (tiltRad >= 0 ? 1 : -1) * 1.6,
      startScale,
      endScale,
    });
  }

  /**
   * Dramatic 3D Malevolent Slash Cage Burst (5-7 intersecting razor beams cutting through Boss or rock!)
   */
  public spawnMalevolentSlashBurst(
    point: THREE.Vector3,
    scale = 18.0,
    overcharge = false,
    slashCount = 6
  ): void {
    const group = new THREE.Group();
    group.position.copy(point);
    const mats: THREE.MeshBasicMaterial[] = [];

    for (let i = 0; i < slashCount; i++) {
      // Dark crimson backing streak + blinding white core streak per slash!
      const darkMat = new THREE.MeshBasicMaterial({
        color: 0x8a0826,
        transparent: true,
        opacity: 0.92,
        blending: THREE.NormalBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
      });
      const coreMat = new THREE.MeshBasicMaterial({
        color: i % 3 === 0 && overcharge ? 0x9cf8ff : i % 2 === 0 ? 0xffffff : 0xff3b68,
        transparent: true,
        opacity: 0.98,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
      });

      const sub = new THREE.Group();
      sub.position.set(
        (Math.random() - 0.5) * scale * 0.32,
        (Math.random() - 0.5) * scale * 0.32,
        (Math.random() - 0.5) * scale * 0.32
      );
      sub.rotation.set(
        (Math.random() - 0.5) * Math.PI,
        Math.random() * Math.PI * 2,
        (Math.random() - 0.5) * Math.PI
      );

      const mDark = new THREE.Mesh(this.slashBarGeo, darkMat);
      mDark.scale.set(1.06, 2.2, 1);
      mDark.renderOrder = 14;
      const mCore = new THREE.Mesh(this.slashBarGeo, coreMat);
      mCore.scale.set(1.0, 1.0, 1);
      mCore.position.z = 0.04;
      mCore.renderOrder = 15;
      sub.add(mDark, mCore);
      group.add(sub);
      mats.push(darkMat, coreMat);
    }

    group.scale.setScalar(scale * 0.4);
    this.scene.add(group);

    this.flashes.push({
      group,
      mats,
      age: 0,
      duration: 0.28,
      baseScale: scale,
      lookAtCam: false,
    });
  }

  /**
   * Crisp Cross X-Slash flash at impact point or in front of the player on cast!
   */
  public spawnCrossSlashFlash(
    point: THREE.Vector3,
    scale = 12.5,
    overcharge = false
  ): void {
    const group = new THREE.Group();
    group.position.copy(point);

    const darkMat = new THREE.MeshBasicMaterial({
      color: 0x6b041c,
      transparent: true,
      opacity: 0.9,
      blending: THREE.NormalBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const coreMat = new THREE.MeshBasicMaterial({
      color: overcharge ? 0xffeef6 : 0xff3b68,
      transparent: true,
      opacity: 0.98,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });

    const angleA = 0.65 + (Math.random() - 0.5) * 0.35;
    const angleB = -0.65 + (Math.random() - 0.5) * 0.35;
    for (const ang of [angleA, angleB]) {
      const mD = new THREE.Mesh(this.slashBarGeo, darkMat);
      mD.rotation.z = ang;
      mD.scale.set(1.08, 2.1, 1);
      mD.renderOrder = 14;
      const mC = new THREE.Mesh(this.slashBarGeo, coreMat);
      mC.rotation.z = ang;
      mC.position.z = 0.05;
      mC.renderOrder = 15;
      group.add(mD, mC);
    }

    group.scale.setScalar(scale * 0.4);
    this.scene.add(group);

    this.flashes.push({
      group,
      mats: [darkMat, coreMat],
      age: 0,
      duration: 0.24,
      baseScale: scale,
      lookAtCam: true,
    });
  }

  /**
   * Expanding Crimson-White Spatial Shockwave Ring on Cleave Cast or SNAP Detonation!
   */
  public spawnShockRing(
    point: THREE.Vector3,
    normal: THREE.Vector3,
    startScale: number,
    endScale: number,
    overcharge = false
  ): void {
    const mat = new THREE.MeshBasicMaterial({
      color: overcharge ? 0x9cf6ff : 0xff305c,
      transparent: true,
      opacity: 0.92,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(this.ringGeo, mat);
    mesh.position.copy(point).addScaledVector(normal, 0.25);
    mesh.quaternion.setFromUnitVectors(this.tmpZ, normal.clone().normalize());
    mesh.scale.setScalar(startScale);
    mesh.renderOrder = 14;
    this.scene.add(mesh);

    this.shockRings.push({
      mesh,
      mat,
      age: 0,
      duration: 0.3,
      startScale,
      endScale,
    });
  }

  public update(dt: number, cameraPos: THREE.Vector3): void {
    // 1. Update Dual-Layer Spiderweb Grids (Etch -> SNAP Detonation -> Glowing Afterburn)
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

    // 2. Update Giant Twin Cross-Slash Waves
    for (let i = this.razors.length - 1; i >= 0; i--) {
      const r = this.razors[i];
      r.age += dt;
      const t = THREE.MathUtils.clamp(r.age / r.duration, 0, 1);
      r.group.position.lerpVectors(r.start, r.end, t);
      const s = THREE.MathUtils.lerp(r.startScale, r.endScale, Math.sqrt(t));
      r.group.scale.setScalar(s);
      const alpha = t < 0.72 ? 1.0 : 1.0 - (t - 0.72) / 0.28;
      for (const m of r.mats) {
        m.uniforms.uAlpha.value = alpha;
      }
      r.group.rotateX(r.spinRate * dt);
      if (r.age >= r.duration) {
        this.scene.remove(r.group);
        for (const m of r.mats) m.dispose();
        this.razors.splice(i, 1);
      }
    }

    // 3. Update 3D Malevolent Slash Cages & Cross X-Slash Flashes
    for (let i = this.flashes.length - 1; i >= 0; i--) {
      const f = this.flashes[i];
      f.age += dt;
      const t = THREE.MathUtils.clamp(f.age / f.duration, 0, 1);
      if (f.lookAtCam) {
        f.group.lookAt(cameraPos);
      }
      const s = f.baseScale * (0.45 + 0.85 * Math.sqrt(t));
      f.group.scale.set(s, s * (1.05 - t * 0.45), s);
      const op = 1 - t;
      for (const m of f.mats) {
        m.opacity = op * 0.96;
      }
      if (f.age >= f.duration) {
        this.scene.remove(f.group);
        for (const m of f.mats) m.dispose();
        this.flashes.splice(i, 1);
      }
    }

    // 4. Update Spatial Shockwave Rings
    for (let i = this.shockRings.length - 1; i >= 0; i--) {
      const sr = this.shockRings[i];
      sr.age += dt;
      const t = THREE.MathUtils.clamp(sr.age / sr.duration, 0, 1);
      const ease = 1 - Math.pow(1 - t, 3);
      sr.mesh.scale.setScalar(THREE.MathUtils.lerp(sr.startScale, sr.endScale, ease));
      sr.mat.opacity = (1 - t) * 0.9;
      if (sr.age >= sr.duration) {
        this.scene.remove(sr.mesh);
        sr.mat.dispose();
        this.shockRings.splice(i, 1);
      }
    }

    // 5. Update Big Molten-Edged Shattered 3D Rock Cubes
    for (let i = 0; i < this.cubes.length; i++) {
      const c = this.cubes[i];
      if (!c.active) continue;
      c.age += dt;
      if (c.age >= c.life) {
        c.active = false;
        c.mesh.visible = false;
        continue;
      }

      c.vel.y -= 42 * dt;
      c.mesh.position.addScaledVector(c.vel, dt);
      c.mesh.rotation.x += c.angVel.x * dt;
      c.mesh.rotation.y += c.angVel.y * dt;
      c.mesh.rotation.z += c.angVel.z * dt;

      const minY = c.baseScale.y * 0.5;
      if (c.mesh.position.y < minY) {
        c.mesh.position.y = minY;
        c.vel.y = Math.abs(c.vel.y) * 0.36;
        c.vel.x *= 0.74;
        c.vel.z *= 0.74;
        c.angVel.multiplyScalar(0.76);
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
      this.scene.remove(r.group);
      for (const m of r.mats) m.dispose();
    }
    this.razors = [];

    for (const f of this.flashes) {
      this.scene.remove(f.group);
      for (const m of f.mats) m.dispose();
    }
    this.flashes = [];

    for (const sr of this.shockRings) {
      this.scene.remove(sr.mesh);
      sr.mat.dispose();
    }
    this.shockRings = [];

    for (const c of this.cubes) {
      c.active = false;
      c.mesh.visible = false;
    }
  }
}
