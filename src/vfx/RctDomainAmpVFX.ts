import * as THREE from 'three';

// =============================================================================
// SHADER 1: DOMAIN AMPLIFICATION (領域展延) — Liquid Obsidian-Crimson Cursed Mantle
// Flows like dark liquid cursed energy clinging tightly around the user,
// rippling violently with crimson shock-rings whenever it nullifies an attack!
// =============================================================================
const DOMAIN_AMP_VERT = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormalW;
  varying vec3 vViewDir;
  varying vec3 vLocalPos;
  uniform float uTime;
  uniform float uPulse;

  void main() {
    vUv = uv;
    vLocalPos = position;
    // Organic liquid cursed-energy displacement ripples
    float wave1 = sin(position.y * 4.5 - uTime * 9.0 + position.x * 3.2);
    float wave2 = cos(position.z * 5.2 + uTime * 11.5 - position.y * 2.8);
    float disp = (wave1 * 0.055 + wave2 * 0.045) * (1.0 + uPulse * 1.8);
    vec3 displaced = position + normal * disp;

    vec4 worldPos = modelMatrix * vec4(displaced, 1.0);
    vNormalW = normalize(mat3(modelMatrix) * normal);
    vViewDir = normalize(cameraPosition - worldPos.xyz);
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

const DOMAIN_AMP_FRAG = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormalW;
  varying vec3 vViewDir;
  varying vec3 vLocalPos;
  uniform float uTime;
  uniform float uOpacity;
  uniform float uPulse;
  uniform float uPerfectWindow;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p *= 2.05;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    float ndv = abs(dot(normalize(vNormalW), normalize(vViewDir)));
    float fresnel = pow(clamp(1.0 - ndv, 0.0, 1.0), 1.65);

    // Swirling fluid cursed-energy tendrils flowing upward around the mantle
    vec2 flowUv = vec2(vUv.x * 5.0 + sin(vUv.y * 6.0 - uTime * 3.8) * 0.25, vUv.y * 3.8 - uTime * 2.4);
    float n1 = fbm(flowUv);
    float n2 = fbm(flowUv * 2.1 + vec2(uTime * 1.4, -uTime * 2.9));
    float swirl = n1 * 0.62 + n2 * 0.38;

    // Sharp cursed-energy veins + hexagonal barrier interference
    float vein = smoothstep(0.56, 0.80, swirl);
    float darkPocket = smoothstep(0.24, 0.54, swirl);
    float rippleRing = 0.5 + 0.5 * sin(vLocalPos.y * 10.0 - uTime * 18.0 + swirl * 6.0);
    float shockLine = smoothstep(0.76, 0.96, rippleRing) * (0.35 + uPulse * 0.95);

    // Obsidian pitch-black core with blazing blood-crimson rims & white-hot counter sheen
    vec3 abyssBlack = vec3(0.015, 0.004, 0.012);
    vec3 bloodRed = vec3(0.95, 0.06, 0.18);
    vec3 neonEdge = mix(vec3(1.0, 0.16, 0.28), vec3(1.0, 0.88, 0.92), clamp(uPulse * 0.65 + uPerfectWindow * 0.45, 0.0, 1.0));

    vec3 col = mix(abyssBlack, bloodRed, clamp(vein * 0.72 + fresnel * 0.85, 0.0, 1.0));
    col = mix(col, neonEdge, clamp(fresnel * fresnel * 0.85 + shockLine * 0.65, 0.0, 1.0));

    // Keep center semi-translucent so player vision remains crisp in both 1st & 3rd person!
    float alpha = clamp((fresnel * 0.88 + vein * 0.34 + shockLine * 0.35 + (1.0 - darkPocket) * 0.18) * uOpacity, 0.0, 0.94);
    if (alpha < 0.02) discard;
    gl_FragColor = vec4(col, alpha);
  }
`;

// =============================================================================
// SHADER 2: RCT POSITIVE ENERGY SEAL RING (反転術式 — White-Hot Crimson-Gold)
// =============================================================================
const RCT_RING_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const RCT_RING_FRAG = /* glsl */ `
  varying vec2 vUv;
  uniform float uTime;
  uniform float uProgress;

  void main() {
    vec2 p = vUv * 2.0 - 1.0;
    float r = length(p);
    if (r > 1.0) discard;
    float a = atan(p.y, p.x);

    // Double crisp expanding positive-energy rings + 8-point healing star rays
    float outerRing = exp(-pow((r - 0.82) * 14.0, 2.0));
    float innerRing = exp(-pow((r - 0.52) * 18.0, 2.0));
    float starRays = pow(max(0.0, abs(cos(a * 4.0 + uTime * 2.2))), 6.0) * smoothstep(0.12, 0.42, r) * (1.0 - smoothstep(0.55, 0.92, r));
    float crossCore = (exp(-abs(p.x) * 16.0) + exp(-abs(p.y) * 16.0)) * (1.0 - smoothstep(0.08, 0.56, r));

    float mask = clamp(outerRing + innerRing * 0.8 + starRays * 0.7 + crossCore * 0.65, 0.0, 1.0);
    float fade = (1.0 - smoothstep(0.35, 1.0, uProgress)) * smoothstep(0.0, 0.08, uProgress + 0.04);

    vec3 warmWhite = vec3(1.0, 0.96, 0.92);
    vec3 rctCrimson = vec3(1.0, 0.24, 0.36);
    vec3 col = mix(rctCrimson, warmWhite, clamp(outerRing * 0.7 + crossCore * 0.9 + innerRing * 0.5, 0.0, 1.0));
    float alpha = mask * fade;
    if (alpha < 0.02) discard;
    gl_FragColor = vec4(col * 1.45, alpha);
  }
`;

// =============================================================================
// SHADER 3: BLACK FLASH (黒閃) SPATIAL DISTORTION CORE SPHERE
// Pitch-black cursed void heart framed by violently flickering blood-crimson lightning!
// =============================================================================
const BLACK_FLASH_CORE_FRAG = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormalW;
  varying vec3 vViewDir;
  varying vec3 vLocalPos;
  uniform float uTime;
  uniform float uProgress;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }

  void main() {
    float ndv = abs(dot(normalize(vNormalW), normalize(vViewDir)));
    float rim = pow(clamp(1.0 - ndv, 0.0, 1.0), 1.35);

    float ang = atan(vLocalPos.z, vLocalPos.x);
    float jagged = hash(vec2(floor(ang * 14.0), floor(vLocalPos.y * 8.0 + uTime * 24.0)));
    float crackle = smoothstep(0.55, 0.94, jagged);

    // Core is absolute void black; edges erupt in searing crimson + razor white arcs!
    vec3 col = vec3(0.008, 0.002, 0.006);
    col = mix(col, vec3(1.0, 0.05, 0.16), clamp(rim * 1.35 + crackle * rim * 0.85, 0.0, 1.0));
    col = mix(col, vec3(1.0, 0.95, 0.96), clamp(pow(rim, 3.2) * (0.65 + crackle * 0.7), 0.0, 1.0));

    float fade = 1.0 - smoothstep(0.45, 1.0, uProgress);
    float alpha = clamp((0.92 * (1.0 - rim * 0.15) + rim) * fade, 0.0, 0.98);
    if (alpha < 0.02) discard;
    gl_FragColor = vec4(col, alpha);
  }
`;

interface SteamPuff {
  mesh: THREE.Mesh;
  mat: THREE.MeshBasicMaterial;
  vel: THREE.Vector3;
  age: number;
  maxAge: number;
  startScale: number;
  endScale: number;
}

interface RctSealRing {
  mesh: THREE.Mesh;
  mat: THREE.ShaderMaterial;
  age: number;
  maxAge: number;
  startScale: number;
  endScale: number;
  spinSpeed: number;
}

interface BlackFlashBurst {
  group: THREE.Group;
  coreMesh: THREE.Mesh;
  coreMat: THREE.ShaderMaterial;
  shockRings: Array<{ mesh: THREE.Mesh; mat: THREE.MeshBasicMaterial; maxScale: number; rotSpeed: number }>;
  boltMeshes: Array<{ mesh: THREE.Mesh; mat: THREE.MeshBasicMaterial; isDark: boolean }>;
  age: number;
  maxAge: number;
  targetScale: number;
}

interface ZoneSpark {
  mesh: THREE.Mesh;
  mat: THREE.MeshBasicMaterial;
  vel: THREE.Vector3;
  age: number;
  maxAge: number;
  isDark: boolean;
}

/**
 * Full 3D VFX Suite for Sukuna's Utility #3:
 * - Reverse Cursed Technique (反転術式): High-pressure white-crimson healing steam & positive seal rings
 * - Domain Amplification (領域展延): Flowing liquid obsidian-crimson aura mantle + absorb shock pulses
 * - Black Flash Counter (黒閃): Iconic JJK pitch-black & crimson spatial lightning bursts + counter lance
 * - Zone State (120%): Continuous crackling black-red sparks & cursed aura trail
 */
export class RctDomainAmpVFX {
  private readonly scene: THREE.Scene;
  private globalTime = 0;

  // Shared geometries
  private readonly steamGeo: THREE.IcosahedronGeometry;
  private readonly sealGeo: THREE.PlaneGeometry;
  private readonly ringGeo: THREE.TorusGeometry;
  private readonly sparkGeo: THREE.OctahedronGeometry;
  private readonly coreSphereGeo: THREE.IcosahedronGeometry;

  // Domain Amplification Mantle (attached cleanly to player anchor)
  private readonly mantleGroup = new THREE.Group();
  private readonly mantleShell: THREE.Mesh;
  private readonly mantleMat: THREE.ShaderMaterial;
  private readonly mantleOrbit1: THREE.Mesh;
  private readonly mantleOrbit2: THREE.Mesh;
  private readonly mantleOrbitMat1: THREE.MeshBasicMaterial;
  private readonly mantleOrbitMat2: THREE.MeshBasicMaterial;
  private readonly mantleLight: THREE.PointLight;
  private mantleOpacity = 0;
  private mantlePulse = 0;

  // Dynamic pools
  private readonly steamPuffs: SteamPuff[] = [];
  private readonly sealRings: RctSealRing[] = [];
  private readonly blackFlashes: BlackFlashBurst[] = [];
  private readonly zoneSparks: ZoneSpark[] = [];
  private zoneSparkCooldown = 0;
  private rctHotSteamCooldown = 0;

  constructor(scene: THREE.Scene) {
    this.scene = scene;

    this.steamGeo = new THREE.IcosahedronGeometry(0.65, 1);
    this.sealGeo = new THREE.PlaneGeometry(1, 1);
    this.ringGeo = new THREE.TorusGeometry(1, 0.055, 8, 44);
    this.sparkGeo = new THREE.OctahedronGeometry(0.24, 0);
    this.coreSphereGeo = new THREE.IcosahedronGeometry(1.0, 2);

    // Build Domain Amplification Flowing Liquid Mantle
    const mantleGeo = new THREE.IcosahedronGeometry(2.65, 3);
    this.mantleMat = new THREE.ShaderMaterial({
      vertexShader: DOMAIN_AMP_VERT,
      fragmentShader: DOMAIN_AMP_FRAG,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.NormalBlending,
      fog: false,
      uniforms: {
        uTime: { value: 0 },
        uOpacity: { value: 0 },
        uPulse: { value: 0 },
        uPerfectWindow: { value: 0 },
      },
    });
    this.mantleShell = new THREE.Mesh(mantleGeo, this.mantleMat);
    this.mantleShell.renderOrder = 14;
    this.mantleGroup.add(this.mantleShell);

    // Twin swirling obsidian-crimson cursed ribbons orbiting the Domain Amplification cloak
    const makeOrbitTube = (radius: number, tilt: number, col: number, additive: boolean) => {
      const pts: THREE.Vector3[] = [];
      for (let i = 0; i <= 24; i++) {
        const t = (i / 24) * Math.PI * 2;
        pts.push(
          new THREE.Vector3(
            Math.cos(t) * radius,
            Math.sin(t * 2.0) * 0.72 + Math.sin(t) * tilt,
            Math.sin(t) * radius
          )
        );
      }
      const curve = new THREE.CatmullRomCurve3(pts, true);
      const geo = new THREE.TubeGeometry(curve, 36, 0.11, 5, true);
      const mat = new THREE.MeshBasicMaterial({
        color: col,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
        fog: false,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.renderOrder = 15;
      return { mesh, mat };
    };

    const o1 = makeOrbitTube(2.92, 0.85, 0xff1638, true);
    const o2 = makeOrbitTube(2.45, -0.95, 0x090208, false);
    this.mantleOrbit1 = o1.mesh;
    this.mantleOrbitMat1 = o1.mat;
    this.mantleOrbit2 = o2.mesh;
    this.mantleOrbitMat2 = o2.mat;
    this.mantleGroup.add(this.mantleOrbit1, this.mantleOrbit2);

    this.mantleLight = new THREE.PointLight(0xff1e3c, 0, 22, 1.5);
    this.mantleGroup.add(this.mantleLight);
    this.mantleGroup.visible = false;
    this.scene.add(this.mantleGroup);
  }

  /**
   * Updates the Domain Amplification fluid mantle around the player every frame.
   */
  public setDomainAmplification(
    active: boolean,
    anchorPos: THREE.Vector3,
    isFirstPerson: boolean,
    inPerfectWindow: boolean,
    dt: number
  ): void {
    const targetOp = active ? (isFirstPerson ? 0.42 : 0.88) : 0;
    this.mantleOpacity = THREE.MathUtils.lerp(
      this.mantleOpacity,
      targetOp,
      1 - Math.exp(-(active ? 18 : 11) * dt)
    );
    this.mantlePulse = Math.max(0, this.mantlePulse - dt * 3.4);

    if (this.mantleOpacity <= 0.015) {
      this.mantleGroup.visible = false;
      this.mantleLight.intensity = 0;
      return;
    }

    this.mantleGroup.visible = true;
    this.mantleGroup.position.copy(anchorPos);
    const scaleBoost = isFirstPerson ? 1.24 : 1.0 + this.mantlePulse * 0.24;
    this.mantleGroup.scale.setScalar(scaleBoost);

    this.mantleMat.uniforms.uTime.value = this.globalTime;
    this.mantleMat.uniforms.uOpacity.value = this.mantleOpacity;
    this.mantleMat.uniforms.uPulse.value = this.mantlePulse;
    this.mantleMat.uniforms.uPerfectWindow.value = inPerfectWindow ? 1.0 : 0.0;

    this.mantleOrbit1.rotation.y += dt * (4.8 + this.mantlePulse * 6.0);
    this.mantleOrbit1.rotation.z += dt * 1.9;
    this.mantleOrbit2.rotation.y -= dt * (5.6 + this.mantlePulse * 6.0);
    this.mantleOrbit2.rotation.x += dt * 2.3;

    this.mantleOrbitMat1.opacity = this.mantleOpacity * (inPerfectWindow ? 0.95 : 0.72);
    this.mantleOrbitMat2.opacity = this.mantleOpacity * 0.85;
    this.mantleLight.intensity = this.mantleOpacity * (5.5 + this.mantlePulse * 9.0);
  }

  /**
   * Triggers a crisp obsidian-crimson absorb ripple when Domain Amplification neutralizes a projectile or beam!
   */
  public triggerDomainAmpAbsorb(impactPos: THREE.Vector3, playerPos: THREE.Vector3): void {
    this.mantlePulse = 1.0;

    // Expanding nullification ring right at the absorb contact point
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xff2244,
      transparent: true,
      opacity: 0.92,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      fog: false,
    });
    const ring = new THREE.Mesh(this.ringGeo, ringMat);
    ring.position.copy(impactPos);
    const outDir = impactPos.clone().sub(playerPos);
    if (outDir.lengthSq() > 0.001) {
      ring.lookAt(impactPos.clone().add(outDir));
    }
    ring.renderOrder = 16;
    this.scene.add(ring);

    // Recycle via blackFlashes lightweight shock ring holder or steam sparks
    const startScale = 0.7;
    const endScale = 5.4;
    const group = new THREE.Group();
    group.position.copy(impactPos);
    const coreMat = new THREE.ShaderMaterial({
      vertexShader: DOMAIN_AMP_VERT,
      fragmentShader: BLACK_FLASH_CORE_FRAG,
      transparent: true,
      depthWrite: false,
      fog: false,
      uniforms: {
        uTime: { value: this.globalTime },
        uProgress: { value: 0.4 },
      },
    });
    const coreMesh = new THREE.Mesh(this.coreSphereGeo, coreMat);
    coreMesh.scale.setScalar(0.65);
    group.add(coreMesh);
    // Attach ring into group in local space
    this.scene.remove(ring);
    ring.position.set(0, 0, 0);
    ring.scale.setScalar(startScale);
    group.add(ring);
    this.scene.add(group);

    this.blackFlashes.push({
      group,
      coreMesh,
      coreMat,
      shockRings: [{ mesh: ring, mat: ringMat, maxScale: endScale, rotSpeed: 6.5 }],
      boltMeshes: [],
      age: 0,
      maxAge: 0.28,
      targetScale: 1.5,
    });

    // Dark-red cursed ink droplets dispersing off the mantle
    this.spawnZoneSparks(impactPos, 8, 16);
  }

  /**
   * Spawns Reverse Cursed Technique (反転術式) high-pressure healing steam clouds + glowing Positive Energy Seals!
   */
  public spawnRctHealBurst(origin: THREE.Vector3, isMajorBurst = true): void {
    const puffCount = isMajorBurst ? 26 : 12;
    for (let i = 0; i < puffCount; i++) {
      const ang = (i / puffCount) * Math.PI * 2 + Math.random() * 0.45;
      const rad = 0.55 + Math.random() * (isMajorBurst ? 1.85 : 1.15);
      const isWarmCore = i % 3 === 0;
      const mat = new THREE.MeshBasicMaterial({
        color: isWarmCore ? 0xffd2d8 : 0xffffff,
        transparent: true,
        opacity: isWarmCore ? 0.68 : 0.58,
        depthWrite: false,
        blending: isWarmCore ? THREE.AdditiveBlending : THREE.NormalBlending,
        fog: false,
      });
      const mesh = new THREE.Mesh(this.steamGeo, mat);
      mesh.position.set(
        origin.x + Math.cos(ang) * rad,
        origin.y + (Math.random() - 0.35) * 1.9,
        origin.z + Math.sin(ang) * rad
      );
      mesh.rotation.set(Math.random() * 6, Math.random() * 6, Math.random() * 6);
      mesh.renderOrder = 14;
      this.scene.add(mesh);

      const outSpeed = (isMajorBurst ? 5.2 : 3.2) + Math.random() * 4.5;
      this.steamPuffs.push({
        mesh,
        mat,
        vel: new THREE.Vector3(
          Math.cos(ang) * outSpeed,
          6.5 + Math.random() * (isMajorBurst ? 10.5 : 6.0),
          Math.sin(ang) * outSpeed
        ),
        age: 0,
        maxAge: (isMajorBurst ? 0.68 : 0.45) + Math.random() * 0.34,
        startScale: 0.42 + Math.random() * 0.35,
        endScale: (isMajorBurst ? 2.85 : 1.75) + Math.random() * 0.9,
      });
    }

    // Twin expanding RCT Positive-Energy Seals (horizontal base + tilted vertical aura ring)
    const ringCount = isMajorBurst ? 2 : 1;
    for (let r = 0; r < ringCount; r++) {
      const mat = new THREE.ShaderMaterial({
        vertexShader: RCT_RING_VERT,
        fragmentShader: RCT_RING_FRAG,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
        fog: false,
        uniforms: {
          uTime: { value: this.globalTime },
          uProgress: { value: 0 },
        },
      });
      const mesh = new THREE.Mesh(this.sealGeo, mat);
      mesh.position.copy(origin);
      mesh.position.y += r === 0 ? -0.45 : 0.35;
      if (r === 0) {
        mesh.rotation.x = -Math.PI * 0.5;
      } else {
        mesh.rotation.set(Math.PI * 0.35, Math.random() * Math.PI, 0);
      }
      mesh.renderOrder = 15;
      this.scene.add(mesh);

      this.sealRings.push({
        mesh,
        mat,
        age: 0,
        maxAge: isMajorBurst ? 0.65 : 0.45,
        startScale: 2.2,
        endScale: isMajorBurst ? (r === 0 ? 15.5 : 11.0) : 8.5,
        spinSpeed: r === 0 ? 2.4 : -3.2,
      });
    }
  }

  /**
   * Spawns iconic JJK BLACK FLASH (黒閃) 3D spatial distortion & jagged pitch-black/crimson lightning explosion!
   * Optionally fires a direct Black Flash Counter Lightning Arc straight into the Boss!
   */
  public spawnBlackFlash(origin: THREE.Vector3, targetBossPos: THREE.Vector3 | null = null): void {
    const group = new THREE.Group();
    group.position.copy(origin);

    // 1. Pitch-Black Spatial Distortion Core Sphere with blazing crimson rim
    const coreMat = new THREE.ShaderMaterial({
      vertexShader: DOMAIN_AMP_VERT,
      fragmentShader: BLACK_FLASH_CORE_FRAG,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      fog: false,
      uniforms: {
        uTime: { value: this.globalTime },
        uProgress: { value: 0 },
      },
    });
    const coreMesh = new THREE.Mesh(this.coreSphereGeo, coreMat);
    coreMesh.scale.setScalar(1.2);
    coreMesh.renderOrder = 18;
    group.add(coreMesh);

    // 2. Triple Spatial Shockwave Rings (1 pitch-black void ring + 2 blazing crimson rings!)
    const shockRings: BlackFlashBurst['shockRings'] = [];
    const ringConfigs = [
      { col: 0x050106, additive: false, maxScale: 26.0, rx: Math.PI * 0.5, ry: 0.0, rot: 4.0 },
      { col: 0xff1030, additive: true, maxScale: 34.0, rx: Math.PI * 0.5, ry: 0.25, rot: -6.5 },
      { col: 0xff5a6e, additive: true, maxScale: 22.0, rx: 0.45, ry: 0.85, rot: 8.0 },
    ];
    for (const rc of ringConfigs) {
      const rMat = new THREE.MeshBasicMaterial({
        color: rc.col,
        transparent: true,
        opacity: 0.95,
        depthWrite: false,
        blending: rc.additive ? THREE.AdditiveBlending : THREE.NormalBlending,
        fog: false,
      });
      const rMesh = new THREE.Mesh(this.ringGeo, rMat);
      rMesh.rotation.set(rc.rx, rc.ry, 0);
      rMesh.scale.setScalar(1.1);
      rMesh.renderOrder = rc.additive ? 19 : 17;
      group.add(rMesh);
      shockRings.push({ mesh: rMesh, mat: rMat, maxScale: rc.maxScale, rotSpeed: rc.rot });
    }

    // 3. 14 Jagged 3D BLACK FLASH Lightning Bolts (Dual-Layer: Thick Crimson Aura + Pitch-Black Core!)
    const boltMeshes: BlackFlashBurst['boltMeshes'] = [];
    const buildJaggedBolt = (
      endLocal: THREE.Vector3,
      segments: number,
      jitter: number,
      coreRadius: number,
      auraRadius: number
    ) => {
      const pts: THREE.Vector3[] = [new THREE.Vector3(0, 0, 0)];
      const dir = endLocal.clone();
      const len = dir.length();
      if (len < 0.1) return;
      const axis = dir.clone().divideScalar(len);
      const upRef = Math.abs(axis.y) < 0.88 ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(1, 0, 0);
      const side1 = new THREE.Vector3().crossVectors(axis, upRef).normalize();
      const side2 = new THREE.Vector3().crossVectors(axis, side1).normalize();

      for (let s = 1; s < segments; s++) {
        const t = s / segments;
        const env = Math.sin(t * Math.PI);
        const j1 = (Math.random() - 0.5) * 2.0 * jitter * env;
        const j2 = (Math.random() - 0.5) * 2.0 * jitter * env;
        const p = axis
          .clone()
          .multiplyScalar(len * t)
          .addScaledVector(side1, j1)
          .addScaledVector(side2, j2);
        pts.push(p);
      }
      pts.push(endLocal.clone());

      const curve = new THREE.CatmullRomCurve3(pts);

      // Outer blazing crimson lightning sheath
      const auraGeo = new THREE.TubeGeometry(curve, segments * 2, auraRadius, 5, false);
      const auraMat = new THREE.MeshBasicMaterial({
        color: 0xff1636,
        transparent: true,
        opacity: 0.96,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        fog: false,
      });
      const auraMesh = new THREE.Mesh(auraGeo, auraMat);
      auraMesh.renderOrder = 18;
      group.add(auraMesh);
      boltMeshes.push({ mesh: auraMesh, mat: auraMat, isDark: false });

      // Inner razor pitch-black cursed lightning core (iconic JJK Black Flash contrast!)
      const darkGeo = new THREE.TubeGeometry(curve, segments * 2, coreRadius, 4, false);
      const darkMat = new THREE.MeshBasicMaterial({
        color: 0x050105,
        transparent: true,
        opacity: 0.98,
        depthWrite: false,
        blending: THREE.NormalBlending,
        fog: false,
      });
      const darkMesh = new THREE.Mesh(darkGeo, darkMat);
      darkMesh.renderOrder = 19;
      group.add(darkMesh);
      boltMeshes.push({ mesh: darkMesh, mat: darkMat, isDark: true });
    };

    // 14 radial 3D Black Flash lightning forks erupting in all directions!
    for (let b = 0; b < 14; b++) {
      const phi = Math.acos(1 - (2 * (b + 0.5)) / 14);
      const theta = Math.PI * (1 + Math.sqrt(5)) * b + Math.random() * 0.4;
      const dist = 14 + Math.random() * 18;
      const endLocal = new THREE.Vector3(
        Math.sin(phi) * Math.cos(theta) * dist,
        Math.cos(phi) * dist,
        Math.sin(phi) * Math.sin(theta) * dist
      );
      buildJaggedBolt(endLocal, 6, 3.4, 0.16, 0.38);
    }

    // Targeted Black Flash Counter-Lightning Arcs snapping directly into the Boss!
    if (targetBossPos) {
      const relBoss = targetBossPos.clone().sub(origin);
      const distBoss = relBoss.length();
      if (distBoss > 2 && distBoss < 220) {
        const segs = Math.min(18, Math.max(8, Math.floor(distBoss / 10)));
        buildJaggedBolt(relBoss, segs, Math.min(8.5, distBoss * 0.08), 0.34, 0.78);
        buildJaggedBolt(
          relBoss.clone().add(new THREE.Vector3((Math.random() - 0.5) * 4, (Math.random() - 0.5) * 4, (Math.random() - 0.5) * 4)),
          segs,
          Math.min(10.5, distBoss * 0.1),
          0.22,
          0.52
        );
        // Secondary mini Black Flash starburst right on the Boss impact point!
        this.spawnBossBlackFlashImpact(targetBossPos);
      }
    }

    this.scene.add(group);
    this.blackFlashes.push({
      group,
      coreMesh,
      coreMat,
      shockRings,
      boltMeshes,
      age: 0,
      maxAge: 0.72,
      targetScale: 8.5,
    });

    // Scatter 36 crisp black-red spatial sparks!
    this.spawnZoneSparks(origin, 36, 38);
  }

  private spawnBossBlackFlashImpact(bossPos: THREE.Vector3): void {
    const group = new THREE.Group();
    group.position.copy(bossPos);

    const coreMat = new THREE.ShaderMaterial({
      vertexShader: DOMAIN_AMP_VERT,
      fragmentShader: BLACK_FLASH_CORE_FRAG,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      fog: false,
      uniforms: {
        uTime: { value: this.globalTime },
        uProgress: { value: 0 },
      },
    });
    const coreMesh = new THREE.Mesh(this.coreSphereGeo, coreMat);
    coreMesh.scale.setScalar(1.6);
    coreMesh.renderOrder = 19;
    group.add(coreMesh);

    const rMat = new THREE.MeshBasicMaterial({
      color: 0xff1638,
      transparent: true,
      opacity: 0.95,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      fog: false,
    });
    const rMesh = new THREE.Mesh(this.ringGeo, rMat);
    rMesh.rotation.x = Math.PI * 0.42;
    rMesh.renderOrder = 19;
    group.add(rMesh);

    const boltMeshes: BlackFlashBurst['boltMeshes'] = [];
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + Math.random() * 0.4;
      const elev = (Math.random() - 0.5) * 1.4;
      const len = 10 + Math.random() * 10;
      const end = new THREE.Vector3(
        Math.cos(a) * Math.cos(elev) * len,
        Math.sin(elev) * len,
        Math.sin(a) * Math.cos(elev) * len
      );
      const mid = end.clone().multiplyScalar(0.5).add(
        new THREE.Vector3((Math.random() - 0.5) * 4.5, (Math.random() - 0.5) * 4.5, (Math.random() - 0.5) * 4.5)
      );
      const curve = new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0, 0), mid, end]);

      const aMat = new THREE.MeshBasicMaterial({
        color: 0xff1838,
        transparent: true,
        opacity: 0.95,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        fog: false,
      });
      const aMesh = new THREE.Mesh(new THREE.TubeGeometry(curve, 10, 0.35, 4, false), aMat);
      aMesh.renderOrder = 18;
      group.add(aMesh);
      boltMeshes.push({ mesh: aMesh, mat: aMat, isDark: false });

      const dMat = new THREE.MeshBasicMaterial({
        color: 0x050105,
        transparent: true,
        opacity: 0.98,
        depthWrite: false,
        fog: false,
      });
      const dMesh = new THREE.Mesh(new THREE.TubeGeometry(curve, 10, 0.16, 4, false), dMat);
      dMesh.renderOrder = 19;
      group.add(dMesh);
      boltMeshes.push({ mesh: dMesh, mat: dMat, isDark: true });
    }

    this.scene.add(group);
    this.blackFlashes.push({
      group,
      coreMesh,
      coreMat,
      shockRings: [{ mesh: rMesh, mat: rMat, maxScale: 24.0, rotSpeed: 7.5 }],
      boltMeshes,
      age: 0,
      maxAge: 0.62,
      targetScale: 7.0,
    });
    this.spawnZoneSparks(bossPos, 24, 30);
  }

  /**
   * Emits ambient crackling black-red sparks during ZONE STATE (120% Potential)
   * and continuous hot white steam wisps while RCT regeneration over time is active!
   */
  public emitPassiveAuras(
    playerPos: THREE.Vector3,
    zoneActive: boolean,
    rctHotActive: boolean,
    isFirstPerson: boolean,
    dt: number
  ): void {
    if (zoneActive) {
      this.zoneSparkCooldown -= dt;
      if (this.zoneSparkCooldown <= 0) {
        this.zoneSparkCooldown = isFirstPerson ? 0.085 : 0.045;
        const offset = new THREE.Vector3(
          (Math.random() - 0.5) * (isFirstPerson ? 4.2 : 2.6),
          (Math.random() - 0.3) * 2.2,
          (Math.random() - 0.5) * (isFirstPerson ? 4.2 : 2.6)
        );
        this.spawnZoneSparks(playerPos.clone().add(offset), isFirstPerson ? 2 : 3, 9.5);
      }
    }

    if (rctHotActive) {
      this.rctHotSteamCooldown -= dt;
      if (this.rctHotSteamCooldown <= 0) {
        this.rctHotSteamCooldown = 0.07;
        const mat = new THREE.MeshBasicMaterial({
          color: Math.random() < 0.35 ? 0xffd6dc : 0xffffff,
          transparent: true,
          opacity: isFirstPerson ? 0.24 : 0.44,
          depthWrite: false,
          blending: THREE.NormalBlending,
          fog: false,
        });
        const mesh = new THREE.Mesh(this.steamGeo, mat);
        const ang = Math.random() * Math.PI * 2;
        const rad = isFirstPerson ? 1.85 : 0.85;
        mesh.position.set(
          playerPos.x + Math.cos(ang) * rad,
          playerPos.y - 0.3 + Math.random() * 1.4,
          playerPos.z + Math.sin(ang) * rad
        );
        mesh.renderOrder = 14;
        this.scene.add(mesh);
        this.steamPuffs.push({
          mesh,
          mat,
          vel: new THREE.Vector3((Math.random() - 0.5) * 2.4, 5.5 + Math.random() * 4.5, (Math.random() - 0.5) * 2.4),
          age: 0,
          maxAge: 0.45 + Math.random() * 0.25,
          startScale: 0.32,
          endScale: 1.55,
        });
      }
    }
  }

  private spawnZoneSparks(origin: THREE.Vector3, count: number, speed: number): void {
    for (let i = 0; i < count; i++) {
      const isDark = i % 2 === 0;
      const mat = new THREE.MeshBasicMaterial({
        color: isDark ? 0x090109 : 0xff1c3c,
        transparent: true,
        opacity: 0.95,
        depthWrite: false,
        blending: isDark ? THREE.NormalBlending : THREE.AdditiveBlending,
        fog: false,
      });
      const mesh = new THREE.Mesh(this.sparkGeo, mat);
      mesh.position.copy(origin);
      mesh.scale.set(0.38, 1.85 + Math.random() * 1.4, 0.38);
      mesh.rotation.set(Math.random() * 6, Math.random() * 6, Math.random() * 6);
      mesh.renderOrder = isDark ? 19 : 18;
      this.scene.add(mesh);

      const dir = new THREE.Vector3(
        Math.random() - 0.5,
        Math.random() - 0.32,
        Math.random() - 0.5
      ).normalize();
      this.zoneSparks.push({
        mesh,
        mat,
        vel: dir.multiplyScalar(speed * (0.45 + Math.random() * 0.85)),
        age: 0,
        maxAge: 0.24 + Math.random() * 0.28,
        isDark,
      });
    }
  }

  public update(dt: number): void {
    this.globalTime += dt;

    // 1. RCT Steam Puffs
    for (let i = this.steamPuffs.length - 1; i >= 0; i--) {
      const p = this.steamPuffs[i];
      p.age += dt;
      const t = p.age / p.maxAge;
      if (t >= 1) {
        this.scene.remove(p.mesh);
        p.mat.dispose();
        this.steamPuffs.splice(i, 1);
        continue;
      }
      p.mesh.position.addScaledVector(p.vel, dt);
      p.vel.multiplyScalar(Math.exp(-2.8 * dt));
      p.vel.y += 4.2 * dt;
      p.mesh.rotation.x += dt * 1.4;
      p.mesh.rotation.y += dt * 1.8;
      const sc = THREE.MathUtils.lerp(p.startScale, p.endScale, 1 - Math.pow(1 - t, 2));
      p.mesh.scale.setScalar(sc);
      p.mat.opacity = (1 - t) * (1 - t) * 0.62;
    }

    // 2. RCT Positive Seal Rings
    for (let i = this.sealRings.length - 1; i >= 0; i--) {
      const r = this.sealRings[i];
      r.age += dt;
      const t = r.age / r.maxAge;
      if (t >= 1) {
        this.scene.remove(r.mesh);
        r.mat.dispose();
        this.sealRings.splice(i, 1);
        continue;
      }
      r.mat.uniforms.uTime.value = this.globalTime;
      r.mat.uniforms.uProgress.value = t;
      const sc = THREE.MathUtils.lerp(r.startScale, r.endScale, 1 - Math.pow(1 - t, 3));
      r.mesh.scale.setScalar(sc);
      r.mesh.rotation.z += r.spinSpeed * dt;
    }

    // 3. Black Flash Spatial Bursts
    for (let i = this.blackFlashes.length - 1; i >= 0; i--) {
      const bf = this.blackFlashes[i];
      bf.age += dt;
      const t = bf.age / bf.maxAge;
      if (t >= 1) {
        this.disposeBlackFlash(bf);
        this.blackFlashes.splice(i, 1);
        continue;
      }
      bf.coreMat.uniforms.uTime.value = this.globalTime;
      bf.coreMat.uniforms.uProgress.value = t;

      // Iconic Black Flash elastic snap-expand then violent collapse!
      const coreCurve = t < 0.22 ? THREE.MathUtils.lerp(0.6, bf.targetScale, t / 0.22) : THREE.MathUtils.lerp(bf.targetScale, 0.2, (t - 0.22) / 0.78);
      bf.coreMesh.scale.setScalar(Math.max(0.1, coreCurve));
      bf.coreMesh.rotation.y += dt * 7.5;
      bf.coreMesh.rotation.x += dt * 4.2;

      for (const sr of bf.shockRings) {
        const sc = THREE.MathUtils.lerp(1.0, sr.maxScale, 1 - Math.pow(1 - t, 3.2));
        sr.mesh.scale.setScalar(sc);
        sr.mesh.rotation.z += sr.rotSpeed * dt;
        sr.mat.opacity = Math.max(0, (1 - t) * (1 - t) * 0.96);
      }

      // Crackling flicker on Black Flash lightning bolts
      const flicker = Math.sin(this.globalTime * 85 + i * 3.1) > -0.35 ? 1.0 : 0.45;
      const boltFade = Math.max(0, 1 - Math.pow(t, 1.55)) * flicker;
      for (const bm of bf.boltMeshes) {
        bm.mat.opacity = boltFade * (bm.isDark ? 0.98 : 0.94);
      }
    }

    // 4. Zone & Black Flash Sparks
    for (let i = this.zoneSparks.length - 1; i >= 0; i--) {
      const sp = this.zoneSparks[i];
      sp.age += dt;
      const t = sp.age / sp.maxAge;
      if (t >= 1) {
        this.scene.remove(sp.mesh);
        sp.mat.dispose();
        this.zoneSparks.splice(i, 1);
        continue;
      }
      sp.mesh.position.addScaledVector(sp.vel, dt);
      sp.vel.multiplyScalar(Math.exp(-4.0 * dt));
      sp.vel.y += 5.0 * dt;
      sp.mesh.rotation.x += dt * 14;
      sp.mesh.rotation.z += dt * 11;
      sp.mat.opacity = (1 - t) * 0.95;
    }
  }

  private disposeBlackFlash(bf: BlackFlashBurst): void {
    this.scene.remove(bf.group);
    bf.coreMat.dispose();
    for (const sr of bf.shockRings) {
      sr.mat.dispose();
    }
    for (const bm of bf.boltMeshes) {
      bm.mesh.geometry.dispose();
      bm.mat.dispose();
    }
  }

  public reset(): void {
    this.mantleOpacity = 0;
    this.mantlePulse = 0;
    this.mantleGroup.visible = false;
    this.mantleLight.intensity = 0;

    for (const p of this.steamPuffs) {
      this.scene.remove(p.mesh);
      p.mat.dispose();
    }
    this.steamPuffs.length = 0;

    for (const r of this.sealRings) {
      this.scene.remove(r.mesh);
      r.mat.dispose();
    }
    this.sealRings.length = 0;

    for (const bf of this.blackFlashes) {
      this.disposeBlackFlash(bf);
    }
    this.blackFlashes.length = 0;

    for (const sp of this.zoneSparks) {
      this.scene.remove(sp.mesh);
      sp.mat.dispose();
    }
    this.zoneSparks.length = 0;
  }
}
