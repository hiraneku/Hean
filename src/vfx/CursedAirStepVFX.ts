import * as THREE from 'three';

// =============================================================================
// SHADER 1: SONIC AIR-FOOTHOLD SKY-CRACK SHOCK DISC (空中跳躍)
// Shatters empty air like glass where Sukuna kicks off — blazing white sonic
// shockwave + obsidian shattered-sky veins + blood-crimson cursed aura!
// =============================================================================
const SHOCK_DISC_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const SHOCK_DISC_FRAG = /* glsl */ `
  varying vec2 vUv;
  uniform float uProgress;
  uniform float uTime;
  uniform float uTier;

  float hash(float n) {
    return fract(sin(n) * 43758.5453123);
  }

  void main() {
    vec2 p = vUv * 2.0 - 1.0;
    float r = length(p);
    if (r > 1.0) discard;
    float ang = atan(p.y, p.x);

    // 1. Expanding compressed-air double sonic rings
    float spoke = abs(sin(ang * (12.0 + uTier * 4.0) + uTime * 5.0));
    float jitter = (hash(floor(ang * 26.0)) - 0.5) * 0.055;
    float ringPos = mix(0.20, 0.90, 1.0 - pow(1.0 - uProgress, 2.5)) + jitter;
    float ring2Pos = mix(0.10, 0.64, 1.0 - pow(1.0 - uProgress, 2.0));

    float outerWhite = exp(-pow((r - ringPos) * 15.0, 2.0));
    float innerDark = exp(-pow((r - (ringPos - 0.075)) * 18.0, 2.0));
    float crimsonRim = exp(-pow((r - (ringPos - 0.025)) * 10.0, 2.0)) * (0.62 + 0.38 * spoke);
    float secondaryRing = exp(-pow((r - ring2Pos) * 18.0, 2.0)) * 0.85;

    // 2. Shattered-sky radial foothold crack lines (looks like empty air cracked under Sukuna's foot!)
    float crackAngle = abs(fract((ang + jitter * 1.4) * 3.5 / 3.14159) - 0.5) * 2.0;
    float skyCrack = (1.0 - smoothstep(0.015, 0.065, crackAngle)) * smoothstep(0.08, 0.24, r) * (1.0 - smoothstep(0.50, 0.92, r));
    float rayBurst = pow(spoke, 4.0) * smoothstep(0.16, 0.44, r) * (1.0 - smoothstep(0.56, 0.96, r)) * (1.0 - uProgress * 0.85);

    vec3 crimson = mix(vec3(1.0, 0.14, 0.28), vec3(1.0, 0.04, 0.14), clamp(uTier * 0.5, 0.0, 1.0));
    vec3 col = vec3(0.015, 0.004, 0.010);
    col = mix(col, crimson, clamp(crimsonRim * 1.25 + rayBurst * 0.9 + secondaryRing * 0.8, 0.0, 1.0));
    col = mix(col, vec3(1.0, 0.97, 0.98), clamp(outerWhite * 1.2 + skyCrack * 0.9 + secondaryRing * 0.55, 0.0, 1.0));
    col = mix(col, vec3(0.008, 0.002, 0.006), clamp(innerDark * 0.86, 0.0, 0.88));

    float fade = 1.0 - smoothstep(0.30, 1.0, uProgress);
    float alpha = clamp((outerWhite + innerDark * 0.85 + crimsonRim * 0.8 + secondaryRing * 0.7 + skyCrack * 0.85 + rayBurst * 0.6) * fade, 0.0, 0.98);
    if (alpha < 0.02) discard;
    gl_FragColor = vec4(col, alpha);
  }
`;

// =============================================================================
// SHADER 2: DISMANTLE CHAINSAW MICRO-SLASH SHELL (解の鎖鋸)
// Hundreds of high-speed overlapping micro-Dismantle razor streaks orbiting
// tightly around the user like an invisible cursed chainsaw shroud!
// =============================================================================
const CHAINSAW_VERT = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormalW;
  varying vec3 vViewDir;

  void main() {
    vUv = uv;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vNormalW = normalize(mat3(modelMatrix) * normal);
    vViewDir = normalize(cameraPosition - wp.xyz);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const CHAINSAW_FRAG = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormalW;
  varying vec3 vViewDir;
  uniform float uTime;
  uniform float uOpacity;
  uniform float uOverdrive;

  float hash21(vec2 p) {
    p = fract(p * vec2(234.34, 435.345));
    p += dot(p, p + 34.23);
    return fract(p.x * p.y);
  }

  void main() {
    float ndv = abs(dot(normalize(vNormalW), normalize(vViewDir)));
    float fresnel = pow(clamp(1.0 - ndv, 0.0, 1.0), 1.35);

    vec2 uv1 = vec2(vUv.x * 18.0 + uTime * 13.5, vUv.y * 8.5 - uTime * 5.0);
    vec2 uv2 = vec2(vUv.x * 16.0 - uTime * 15.0, vUv.y * 9.5 + uTime * 5.8);
    float band1 = abs(fract(uv1.x + uv1.y * 0.45) - 0.5) * 2.0;
    float band2 = abs(fract(uv2.x - uv2.y * 0.52) - 0.5) * 2.0;

    float cell1 = hash21(floor(vec2(uv1.x * 0.6, uv1.y * 1.4)));
    float cell2 = hash21(floor(vec2(uv2.x * 0.6, uv2.y * 1.4)));

    float slash1 = (1.0 - smoothstep(0.025, 0.14, band1)) * step(0.28, cell1);
    float slash2 = (1.0 - smoothstep(0.025, 0.15, band2)) * step(0.32, cell2);
    float darkCut = (1.0 - smoothstep(0.012, 0.062, band1)) * step(0.50, cell1);

    float combined = clamp(slash1 + slash2, 0.0, 1.0);

    vec3 crimson = vec3(1.0, 0.10, 0.24);
    vec3 razorWhite = vec3(1.0, 0.96, 0.98);
    vec3 col = mix(crimson, razorWhite, clamp(slash2 * 0.72 + uOverdrive * 0.34, 0.0, 1.0));
    col = mix(col, vec3(0.012, 0.003, 0.008), clamp(darkCut * 0.88, 0.0, 0.88));

    float alpha = clamp((combined * (0.48 + fresnel * 0.82) + fresnel * 0.38) * uOpacity, 0.0, 0.94);
    if (alpha < 0.02) discard;
    gl_FragColor = vec4(col, alpha);
  }
`;

// =============================================================================
// SHADER 3: FLYING MICRO-DISMANTLE RAZOR CRESCENT BLADE (Step II & Step III!)
// =============================================================================
const RAZOR_CRESCENT_FRAG = /* glsl */ `
  varying vec2 vUv;
  uniform float uOpacity;
  uniform float uIsMega;

  void main() {
    // vUv.x: 0..1 across width, vUv.y: 0=trailing tail, 1=leading razor edge!
    float x = (vUv.x - 0.5) * 2.0;
    float curveY = 0.82 - x * x * 0.56;
    float distFromArc = abs(vUv.y - curveY);
    float thick = mix(0.22, 0.03, clamp(abs(x), 0.0, 1.0));

    float body = 1.0 - smoothstep(thick * 0.35, thick, distFromArc);
    float leadingWhite = (1.0 - smoothstep(0.0, thick * 0.32, abs(vUv.y - (curveY + thick * 0.14)))) * (1.0 - smoothstep(0.68, 1.0, abs(x)));
    float darkSpine = (1.0 - smoothstep(0.0, thick * 0.28, abs(vUv.y - (curveY - thick * 0.18)))) * (1.0 - smoothstep(0.62, 0.98, abs(x)));
    float tailStreak = smoothstep(0.10, curveY, vUv.y) * (1.0 - smoothstep(curveY - 0.02, curveY + 0.08, vUv.y)) * (1.0 - abs(x) * 0.85) * 0.52;

    vec3 crimson = mix(vec3(1.0, 0.14, 0.30), vec3(1.0, 0.04, 0.16), uIsMega);
    vec3 col = mix(crimson, vec3(1.0, 0.96, 0.98), clamp(leadingWhite * 1.25, 0.0, 1.0));
    col = mix(col, vec3(0.015, 0.004, 0.010), clamp(darkSpine * 0.92, 0.0, 0.92));

    float alpha = clamp((body + tailStreak) * uOpacity, 0.0, 0.98);
    if (alpha < 0.02) discard;
    gl_FragColor = vec4(col * 1.3, alpha);
  }
`;

interface ShockExplosion {
  group: THREE.Group;
  discMesh: THREE.Mesh;
  discMat: THREE.ShaderMaterial;
  coneMesh: THREE.Mesh;
  coneMat: THREE.MeshBasicMaterial;
  needleMeshes: Array<{ mesh: THREE.Mesh; mat: THREE.MeshBasicMaterial }>;
  age: number;
  maxAge: number;
  maxDiscScale: number;
}

interface BlitzAfterimage {
  group: THREE.Group;
  mats: THREE.MeshBasicMaterial[];
  age: number;
  maxAge: number;
}

interface ShredBurst {
  group: THREE.Group;
  blades: Array<{ mesh: THREE.Mesh; mat: THREE.MeshBasicMaterial; dir: THREE.Vector3; rotSpeed: number }>;
  age: number;
  maxAge: number;
}

interface FlyingRazorBlade {
  group: THREE.Group;
  mats: THREE.ShaderMaterial[];
  pos: THREE.Vector3;
  vel: THREE.Vector3;
  age: number;
  maxAge: number;
}

interface WakeStreak {
  mesh: THREE.Mesh;
  mat: THREE.MeshBasicMaterial;
  age: number;
  maxAge: number;
}

/**
 * Full 3D VFX Suite for Sukuna's Utility #2 (v2 Overhaul):
 * - 3-Stage Escalating Sonic Air-Step (空中跳躍 -> 双空踏 -> 天裂空踏 SKY-BREAKER)
 * - Continuous Sonic Wake Tunnel (4 chained rings + speed-slash ribbons visible in BOTH 1st & 3rd Person!)
 * - Visible First-Person Twin Dismantle Chainsaw Gauntlet Vortices + 3rd-Person 3-Tier Razor Cage!
 * - Flying Micro-Dismantle Fan Blades (Step II) & Giant X-Cross Dismantle Wave (Step III)!
 */
export class CursedAirStepVFX {
  private readonly scene: THREE.Scene;
  private globalTime = 0;

  // Shared geometries
  private readonly discGeo: THREE.PlaneGeometry;
  private readonly coneGeo: THREE.ConeGeometry;
  private readonly needleGeo: THREE.BoxGeometry;
  private readonly arcBladeGeo: THREE.TorusGeometry;
  private readonly ghostBodyGeo: THREE.BoxGeometry;
  private readonly shredBladeGeo: THREE.BoxGeometry;
  private readonly razorPlaneGeo: THREE.PlaneGeometry;
  private readonly wakeRibbonGeo: THREE.BoxGeometry;

  // 3rd-person Dismantle Chainsaw 3-Tier Orbital Razor Cage
  private readonly chainsawGroup = new THREE.Group();
  private readonly chainsawShell: THREE.Mesh;
  private readonly chainsawShellMat: THREE.ShaderMaterial;
  private readonly chainsawRings: Array<{
    pivot: THREE.Group;
    speedX: number;
    speedY: number;
    speedZ: number;
    mats: THREE.MeshBasicMaterial[];
  }> = [];
  private readonly chainsawLight: THREE.PointLight;

  // 1st-person Twin Dismantle Chainsaw Gauntlet Vortices (left & right lower peripheral view!)
  private readonly fpChainsawGroup = new THREE.Group();
  private readonly fpLeftPivot = new THREE.Group();
  private readonly fpRightPivot = new THREE.Group();
  private readonly fpSawMats: THREE.MeshBasicMaterial[] = [];

  private chainsawOpacity = 0;
  private chainsawShredFlash = 0;

  // Active transient effects
  private readonly shockExplosions: ShockExplosion[] = [];
  private readonly afterimages: BlitzAfterimage[] = [];
  private readonly shredBursts: ShredBurst[] = [];
  private readonly flyingRazors: FlyingRazorBlade[] = [];
  private readonly wakeStreaks: WakeStreak[] = [];

  constructor(scene: THREE.Scene) {
    this.scene = scene;

    this.discGeo = new THREE.PlaneGeometry(1, 1);
    this.coneGeo = new THREE.ConeGeometry(1.0, 3.2, 20, 1, true);
    this.coneGeo.rotateX(Math.PI * 0.5); // Tip points +Z!
    this.needleGeo = new THREE.BoxGeometry(0.13, 0.13, 1.0);
    this.arcBladeGeo = new THREE.TorusGeometry(1.0, 0.048, 4, 16, Math.PI * 0.44);
    this.ghostBodyGeo = new THREE.BoxGeometry(1.25, 2.55, 0.78);
    this.shredBladeGeo = new THREE.BoxGeometry(0.16, 0.04, 1.0);
    this.razorPlaneGeo = new THREE.PlaneGeometry(1, 1);
    this.razorPlaneGeo.rotateX(Math.PI * 0.5); // Leading edge vUv.y = 1 points +Z!
    this.wakeRibbonGeo = new THREE.BoxGeometry(0.18, 0.08, 1.0);

    // 1. Build 3rd-person Dismantle Chainsaw Micro-Slash Aura Shell
    const shellGeo = new THREE.IcosahedronGeometry(3.4, 2);
    this.chainsawShellMat = new THREE.ShaderMaterial({
      vertexShader: CHAINSAW_VERT,
      fragmentShader: CHAINSAW_FRAG,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.NormalBlending,
      fog: false,
      uniforms: {
        uTime: { value: 0 },
        uOpacity: { value: 0 },
        uOverdrive: { value: 0 },
      },
    });
    this.chainsawShell = new THREE.Mesh(shellGeo, this.chainsawShellMat);
    this.chainsawShell.renderOrder = 15;
    this.chainsawGroup.add(this.chainsawShell);

    const ringSpecs = [
      { radius: 2.9, count: 9, tiltX: 0.28, tiltZ: 0.14, sx: 2.0, sy: 21.0, sz: 2.4 },
      { radius: 3.35, count: 11, tiltX: -0.78, tiltZ: 0.45, sx: -2.8, sy: -24.0, sz: 3.6 },
      { radius: 2.55, count: 8, tiltX: 1.05, tiltZ: -0.62, sx: 3.4, sy: 27.5, sz: -3.0 },
    ];
    for (const rs of ringSpecs) {
      const pivot = new THREE.Group();
      pivot.rotation.set(rs.tiltX, 0, rs.tiltZ);
      const mats: THREE.MeshBasicMaterial[] = [];

      for (let i = 0; i < rs.count; i++) {
        const ang = (i / rs.count) * Math.PI * 2;
        const isDark = i % 3 === 0;
        const isWhite = i % 3 === 1;
        const mat = new THREE.MeshBasicMaterial({
          color: isDark ? 0x090208 : isWhite ? 0xfff4f6 : 0xff1838,
          transparent: true,
          opacity: 0,
          depthWrite: false,
          blending: isDark ? THREE.NormalBlending : THREE.AdditiveBlending,
          fog: false,
        });
        const blade = new THREE.Mesh(this.arcBladeGeo, mat);
        blade.scale.setScalar(rs.radius);
        blade.rotation.z = ang;
        blade.position.y = (Math.random() - 0.5) * 0.9;
        blade.renderOrder = isDark ? 17 : 16;
        pivot.add(blade);
        mats.push(mat);
      }

      this.chainsawGroup.add(pivot);
      this.chainsawRings.push({
        pivot,
        speedX: rs.sx,
        speedY: rs.sy,
        speedZ: rs.sz,
        mats,
      });
    }

    this.chainsawLight = new THREE.PointLight(0xff2042, 0, 24, 1.4);
    this.chainsawGroup.add(this.chainsawLight);
    this.chainsawGroup.visible = false;
    this.scene.add(this.chainsawGroup);

    // 2. Build First-Person Twin Dismantle Chainsaw Gauntlet Vortices (left & right peripheral claws!)
    const buildFpVortex = (pivot: THREE.Group, sign: number) => {
      for (let i = 0; i < 10; i++) {
        const ang = (i / 10) * Math.PI * 2;
        const isDark = i % 3 === 0;
        const isWhite = i % 3 === 1;
        const mat = new THREE.MeshBasicMaterial({
          color: isDark ? 0x090208 : isWhite ? 0xffffff : 0xff1638,
          transparent: true,
          opacity: 0,
          depthWrite: false,
          blending: isDark ? THREE.NormalBlending : THREE.AdditiveBlending,
          fog: false,
        });
        const arc = new THREE.Mesh(this.arcBladeGeo, mat);
        arc.scale.setScalar(0.56 + (i % 3) * 0.14);
        arc.rotation.set((i % 2) * 0.45, ang * sign, ang);
        arc.renderOrder = 22;
        pivot.add(arc);
        this.fpSawMats.push(mat);
      }
      this.fpChainsawGroup.add(pivot);
    };
    buildFpVortex(this.fpLeftPivot, -1);
    buildFpVortex(this.fpRightPivot, 1);
    this.fpChainsawGroup.visible = false;
    this.scene.add(this.fpChainsawGroup);
  }

  /**
   * Updates both the 3rd-person 3-tier orbital saw cage AND the unmistakable 1st-person
   * Twin Dismantle Chainsaw Gauntlet Vortices framing the left & right edges of the screen!
   */
  public setChainsawState(
    active: boolean,
    anchorPos: THREE.Vector3,
    forwardDir: THREE.Vector3,
    rightDir: THREE.Vector3,
    upDir: THREE.Vector3,
    isFirstPerson: boolean,
    overdrive: boolean,
    dt: number
  ): void {
    const targetOp = active ? 1.0 : 0;
    this.chainsawOpacity = THREE.MathUtils.lerp(
      this.chainsawOpacity,
      targetOp,
      1 - Math.exp(-(active ? 24 : 12) * dt)
    );
    this.chainsawShredFlash = Math.max(0, this.chainsawShredFlash - dt * 5.0);

    if (this.chainsawOpacity <= 0.015) {
      this.chainsawGroup.visible = false;
      this.fpChainsawGroup.visible = false;
      this.chainsawLight.intensity = 0;
      return;
    }

    const spinBoost = 1.0 + (overdrive ? 0.65 : 0) + this.chainsawShredFlash * 1.25;

    // 3rd-person (or subtle outer aura in 1st-person)
    this.chainsawGroup.visible = true;
    this.chainsawGroup.position.copy(anchorPos);
    const bodyOp = isFirstPerson ? this.chainsawOpacity * 0.34 : this.chainsawOpacity * 0.95;
    this.chainsawGroup.scale.setScalar(isFirstPerson ? 1.48 : 1.05 + this.chainsawShredFlash * 0.24);
    this.chainsawShellMat.uniforms.uTime.value = this.globalTime;
    this.chainsawShellMat.uniforms.uOpacity.value = bodyOp;
    this.chainsawShellMat.uniforms.uOverdrive.value = overdrive || this.chainsawShredFlash > 0.1 ? 1.0 : 0.0;

    for (const r of this.chainsawRings) {
      r.pivot.rotation.x += r.speedX * spinBoost * dt;
      r.pivot.rotation.y += r.speedY * spinBoost * dt;
      r.pivot.rotation.z += r.speedZ * spinBoost * dt;
      for (const m of r.mats) {
        m.opacity = bodyOp * (0.85 + this.chainsawShredFlash * 0.15);
      }
    }
    this.chainsawLight.intensity = this.chainsawOpacity * (6.2 + this.chainsawShredFlash * 10.0);

    // First-person unmistakable Twin Chainsaw Gauntlet Vortices framing lower-left & lower-right screen!
    if (isFirstPerson) {
      this.fpChainsawGroup.visible = true;
      const baseOrigin = anchorPos
        .clone()
        .addScaledVector(forwardDir, 2.35)
        .addScaledVector(upDir, -0.58);
      this.fpLeftPivot.position.copy(baseOrigin).addScaledVector(rightDir, -1.48);
      this.fpRightPivot.position.copy(baseOrigin).addScaledVector(rightDir, 1.48);
      this.fpLeftPivot.rotation.z += dt * 24.0 * spinBoost;
      this.fpLeftPivot.rotation.x += dt * 11.0 * spinBoost;
      this.fpRightPivot.rotation.z -= dt * 24.0 * spinBoost;
      this.fpRightPivot.rotation.x -= dt * 11.0 * spinBoost;
      const fpSc = 1.0 + (overdrive ? 0.25 : 0) + this.chainsawShredFlash * 0.3;
      this.fpLeftPivot.scale.setScalar(fpSc);
      this.fpRightPivot.scale.setScalar(fpSc);
      for (const m of this.fpSawMats) {
        m.opacity = this.chainsawOpacity * 0.9;
      }
    } else {
      this.fpChainsawGroup.visible = false;
    }
  }

  /**
   * Spawns a dramatic Sonic Air-Foothold Sky-Crack Explosion (scales violently with Chain Tier 1 -> 2 -> 3!)
   * plus dark obsidian-crimson speed-blitz afterimages & flanking wind-slash ribbons!
   */
  public spawnAirStepBurst(
    origin: THREE.Vector3,
    launchDir: THREE.Vector3,
    playerYaw: number,
    isBossChase: boolean,
    chainStage: 1 | 2 | 3 = 1
  ): void {
    const dir = launchDir.clone().normalize();
    const tierBoost = 1.0 + (chainStage - 1) * 0.36;

    // 1. Shattered-Sky Sonic Air-Foothold Explosion
    const group = new THREE.Group();
    group.position.copy(origin);
    group.lookAt(origin.clone().add(dir));

    const discMat = new THREE.ShaderMaterial({
      vertexShader: SHOCK_DISC_VERT,
      fragmentShader: SHOCK_DISC_FRAG,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      fog: false,
      uniforms: {
        uProgress: { value: 0 },
        uTime: { value: this.globalTime },
        uTier: { value: chainStage - 1 },
      },
    });
    const discMesh = new THREE.Mesh(this.discGeo, discMat);
    discMesh.scale.setScalar(3.2 * tierBoost);
    discMesh.renderOrder = 17;
    group.add(discMesh);

    // Oversized Forward Mach Vapor Cone cutting ahead of the player (clearly visible in 1st-Person too!)
    const coneMat = new THREE.MeshBasicMaterial({
      color: chainStage === 3 ? 0xff1e3e : isBossChase ? 0xff405a : 0xfff0f2,
      transparent: true,
      opacity: 0.78,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      fog: false,
    });
    const coneMesh = new THREE.Mesh(this.coneGeo, coneMat);
    coneMesh.position.z = 4.2;
    coneMesh.scale.set(3.0 * tierBoost, 3.0 * tierBoost, 4.4 * tierBoost);
    coneMesh.renderOrder = 16;
    group.add(coneMesh);

    // 14 radial sky-shatter needles exploding outward
    const needleMeshes: ShockExplosion['needleMeshes'] = [];
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2 + Math.random() * 0.2;
      const isDark = i % 3 === 0;
      const nMat = new THREE.MeshBasicMaterial({
        color: isDark ? 0x090208 : i % 2 === 0 ? 0xffffff : 0xff1e40,
        transparent: true,
        opacity: 0.96,
        depthWrite: false,
        blending: isDark ? THREE.NormalBlending : THREE.AdditiveBlending,
        fog: false,
      });
      const nMesh = new THREE.Mesh(this.needleGeo, nMat);
      nMesh.position.set(Math.cos(a) * 2.1 * tierBoost, Math.sin(a) * 2.1 * tierBoost, 0);
      nMesh.rotation.set(Math.PI * 0.5, 0, a + Math.PI * 0.5);
      nMesh.scale.set(1.2, 1.2, (5.2 + Math.random() * 4.5) * tierBoost);
      nMesh.renderOrder = 17;
      group.add(nMesh);
      needleMeshes.push({ mesh: nMesh, mat: nMat });
    }

    this.scene.add(group);
    this.shockExplosions.push({
      group,
      discMesh,
      discMat,
      coneMesh,
      coneMat,
      needleMeshes,
      age: 0,
      maxAge: 0.48 + (chainStage - 1) * 0.08,
      maxDiscScale: (isBossChase ? 29.0 : 23.5) * tierBoost,
    });

    // 2. Five Dark-Crimson Speed-Blitz Silhouette Afterimages
    for (let g = 0; g < 5; g++) {
      const ghostGroup = new THREE.Group();
      ghostGroup.position.copy(origin).addScaledVector(dir, g * 4.2);
      ghostGroup.rotation.y = playerYaw;

      const mats: THREE.MeshBasicMaterial[] = [];
      const darkMat = new THREE.MeshBasicMaterial({
        color: 0x0a0208,
        transparent: true,
        opacity: 0.78 * (1 - g * 0.13),
        depthWrite: false,
        fog: false,
      });
      const body = new THREE.Mesh(this.ghostBodyGeo, darkMat);
      body.scale.set(1.12, 1.05, 1.38);
      body.renderOrder = 13;
      ghostGroup.add(body);
      mats.push(darkMat);

      const rimMat = new THREE.MeshBasicMaterial({
        color: chainStage === 3 ? 0xff0e30 : 0xff2c4a,
        transparent: true,
        opacity: 0.72 * (1 - g * 0.12),
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        wireframe: true,
        fog: false,
      });
      const rim = new THREE.Mesh(this.ghostBodyGeo, rimMat);
      rim.scale.set(1.3, 1.12, 1.56);
      rim.renderOrder = 14;
      ghostGroup.add(rim);
      mats.push(rimMat);

      this.scene.add(ghostGroup);
      this.afterimages.push({
        group: ghostGroup,
        mats,
        age: g * 0.02,
        maxAge: 0.42 + g * 0.03,
      });
    }

    // 3. Flanking Supersonic Razor Wake Ribbons streaking past BOTH sides of the blitz corridor!
    this.spawnSonicWakeRing(origin.clone().addScaledVector(dir, 5.0), dir, chainStage);
  }

  /**
   * Spawns a mid-flight Sonic Wake Tunnel ring & flanking speed-slash ribbons right ahead of
   * the streaking player so 1st-Person AND 3rd-Person feel like tearing through the sound barrier!
   */
  public spawnSonicWakeRing(pos: THREE.Vector3, dir: THREE.Vector3, chainStage: 1 | 2 | 3): void {
    const fwd = dir.clone().normalize();
    const upRef = Math.abs(fwd.y) < 0.9 ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(1, 0, 0);
    const right = new THREE.Vector3().crossVectors(fwd, upRef).normalize();
    const up = new THREE.Vector3().crossVectors(right, fwd).normalize();

    const group = new THREE.Group();
    group.position.copy(pos);
    group.lookAt(pos.clone().add(fwd));

    const discMat = new THREE.ShaderMaterial({
      vertexShader: SHOCK_DISC_VERT,
      fragmentShader: SHOCK_DISC_FRAG,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      fog: false,
      uniforms: {
        uProgress: { value: 0.12 },
        uTime: { value: this.globalTime },
        uTier: { value: chainStage - 1 },
      },
    });
    const discMesh = new THREE.Mesh(this.discGeo, discMat);
    discMesh.scale.setScalar(4.8);
    discMesh.renderOrder = 16;
    group.add(discMesh);

    const coneMat = new THREE.MeshBasicMaterial({
      color: 0xff2848,
      transparent: true,
      opacity: 0.32,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      fog: false,
    });
    const coneMesh = new THREE.Mesh(this.coneGeo, coneMat);
    coneMesh.scale.set(2.2, 2.2, 2.8);
    coneMesh.renderOrder = 15;
    group.add(coneMesh);

    this.scene.add(group);
    this.shockExplosions.push({
      group,
      discMesh,
      discMat,
      coneMesh,
      coneMat,
      needleMeshes: [],
      age: 0,
      maxAge: 0.34,
      maxDiscScale: 16.5 + chainStage * 4.5,
    });

    // 4 flanking crimson-black speed-slash streaks racing along the tunnel walls!
    for (let s = 0; s < 4; s++) {
      const ang = (s / 4) * Math.PI * 2 + 0.55;
      const rad = 3.2 + Math.random() * 1.6;
      const streakPos = pos
        .clone()
        .addScaledVector(right, Math.cos(ang) * rad)
        .addScaledVector(up, Math.sin(ang) * rad);
      const isDark = s % 2 === 0;
      const mat = new THREE.MeshBasicMaterial({
        color: isDark ? 0x0a0208 : chainStage === 3 ? 0xffffff : 0xff1c3e,
        transparent: true,
        opacity: 0.9,
        depthWrite: false,
        blending: isDark ? THREE.NormalBlending : THREE.AdditiveBlending,
        fog: false,
      });
      const mesh = new THREE.Mesh(this.wakeRibbonGeo, mat);
      mesh.position.copy(streakPos);
      mesh.lookAt(streakPos.clone().add(fwd));
      mesh.scale.set(1.1, 1.0, 18.0 + chainStage * 6.0);
      mesh.renderOrder = 16;
      this.scene.add(mesh);
      this.wakeStreaks.push({
        mesh,
        mat,
        age: 0,
        maxAge: 0.28,
      });
    }
  }

  /**
   * Spawns flying Micro-Dismantle Crescent Blades (Step II: 3-blade fan, Step III: Giant X-Cross Sky-Breaker Wave!)
   */
  public spawnFlyingRazorWave(
    origin: THREE.Vector3,
    direction: THREE.Vector3,
    isMegaCross: boolean
  ): void {
    const fwd = direction.clone().normalize();
    const upRef = Math.abs(fwd.y) < 0.9 ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(1, 0, 0);
    const right = new THREE.Vector3().crossVectors(fwd, upRef).normalize();

    if (isMegaCross) {
      // GIANT X-CROSS DISMANTLE WAVE (Step III Sky-Breaker!)
      const group = new THREE.Group();
      group.position.copy(origin);
      group.lookAt(origin.clone().add(fwd));
      const mats: THREE.ShaderMaterial[] = [];

      for (const roll of [0.64, -0.64]) {
        const mat = new THREE.ShaderMaterial({
          vertexShader: SHOCK_DISC_VERT,
          fragmentShader: RAZOR_CRESCENT_FRAG,
          transparent: true,
          depthWrite: false,
          side: THREE.DoubleSide,
          fog: false,
          uniforms: {
            uOpacity: { value: 0.98 },
            uIsMega: { value: 1.0 },
          },
        });
        const blade = new THREE.Mesh(this.razorPlaneGeo, mat);
        blade.scale.set(42.0, 1.0, 22.0);
        blade.rotation.z = roll;
        blade.renderOrder = 18;
        group.add(blade);
        mats.push(mat);
      }

      this.scene.add(group);
      this.flyingRazors.push({
        group,
        mats,
        pos: origin.clone(),
        vel: fwd.clone().multiplyScalar(285),
        age: 0,
        maxAge: 0.72,
      });
    } else {
      // STEP II TRIPLE MICRO-DISMANTLE RAZOR FAN (-12°, 0°, +12°)
      for (const deg of [-11, 0, 11]) {
        const rad = THREE.MathUtils.degToRad(deg);
        const dir = fwd.clone().applyAxisAngle(upRef, rad).normalize();
        const group = new THREE.Group();
        group.position.copy(origin).addScaledVector(right, deg * 0.16);
        group.lookAt(group.position.clone().add(dir));

        const mat = new THREE.ShaderMaterial({
          vertexShader: SHOCK_DISC_VERT,
          fragmentShader: RAZOR_CRESCENT_FRAG,
          transparent: true,
          depthWrite: false,
          side: THREE.DoubleSide,
          fog: false,
          uniforms: {
            uOpacity: { value: 0.96 },
            uIsMega: { value: 0.0 },
          },
        });
        const blade = new THREE.Mesh(this.razorPlaneGeo, mat);
        blade.scale.set(17.5, 1.0, 10.5);
        blade.rotation.z = deg === 0 ? 0.18 : deg > 0 ? -0.42 : 0.42;
        blade.renderOrder = 17;
        group.add(blade);

        this.scene.add(group);
        this.flyingRazors.push({
          group,
          mats: [mat],
          pos: group.position.clone(),
          vel: dir.multiplyScalar(245),
          age: 0,
          maxAge: 0.56,
        });
      }
    }
  }

  /**
   * Spawns a crisp 3D multi-slash Dismantle Chainsaw shred burst whenever a projectile, monolith, or Boss is sliced!
   */
  public spawnChainsawShred(point: THREE.Vector3, major = false): void {
    this.chainsawShredFlash = 1.0;

    const group = new THREE.Group();
    group.position.copy(point);
    const blades: ShredBurst['blades'] = [];
    const count = major ? 12 : 6;

    for (let i = 0; i < count; i++) {
      const isDark = i % 3 === 0;
      const mat = new THREE.MeshBasicMaterial({
        color: isDark ? 0x090208 : i % 2 === 0 ? 0xffffff : 0xff1638,
        transparent: true,
        opacity: 0.96,
        depthWrite: false,
        blending: isDark ? THREE.NormalBlending : THREE.AdditiveBlending,
        fog: false,
      });
      const mesh = new THREE.Mesh(this.shredBladeGeo, mat);
      const len = (major ? 18.0 : 9.5) + Math.random() * 6.0;
      mesh.scale.set(major ? 1.65 : 1.05, 1.0, len);
      mesh.rotation.set(
        (Math.random() - 0.5) * Math.PI,
        (Math.random() - 0.5) * Math.PI,
        (Math.random() - 0.5) * Math.PI
      );
      mesh.renderOrder = isDark ? 19 : 18;
      group.add(mesh);

      const dir = new THREE.Vector3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).normalize();
      blades.push({
        mesh,
        mat,
        dir: dir.multiplyScalar(major ? 20 : 11),
        rotSpeed: (Math.random() - 0.5) * 16,
      });
    }

    this.scene.add(group);
    this.shredBursts.push({
      group,
      blades,
      age: 0,
      maxAge: major ? 0.4 : 0.25,
    });
  }

  public update(dt: number): void {
    this.globalTime += dt;

    // 1. Sonic Air-Foothold & Wake Tunnel Explosions
    for (let i = this.shockExplosions.length - 1; i >= 0; i--) {
      const ex = this.shockExplosions[i];
      ex.age += dt;
      const t = ex.age / ex.maxAge;
      if (t >= 1) {
        this.scene.remove(ex.group);
        ex.discMat.dispose();
        ex.coneMat.dispose();
        for (const n of ex.needleMeshes) n.mat.dispose();
        this.shockExplosions.splice(i, 1);
        continue;
      }
      ex.discMat.uniforms.uProgress.value = t;
      ex.discMat.uniforms.uTime.value = this.globalTime;
      const discSc = THREE.MathUtils.lerp(3.2, ex.maxDiscScale, 1 - Math.pow(1 - t, 3.0));
      ex.discMesh.scale.setScalar(discSc);

      const coneSc = THREE.MathUtils.lerp(1.0, 4.4, 1 - Math.pow(1 - t, 2.2));
      ex.coneMesh.scale.set(coneSc * 1.5, coneSc * 1.5, coneSc * 2.5);
      ex.coneMesh.position.z = 3.5 + t * 14.0;
      ex.coneMat.opacity = Math.max(0, (1 - t) * (1 - t) * 0.72);

      for (const n of ex.needleMeshes) {
        n.mesh.position.multiplyScalar(1 + dt * 5.8);
        n.mat.opacity = Math.max(0, (1 - t) * 0.94);
      }
    }

    // 2. Speed-Blitz Afterimages
    for (let i = this.afterimages.length - 1; i >= 0; i--) {
      const g = this.afterimages[i];
      g.age += dt;
      const t = g.age / g.maxAge;
      if (t >= 1) {
        this.scene.remove(g.group);
        for (const m of g.mats) m.dispose();
        this.afterimages.splice(i, 1);
        continue;
      }
      g.group.scale.set(1 + t * 0.24, 1 + t * 0.14, 1 + t * 0.55);
      for (const m of g.mats) {
        m.opacity *= Math.exp(-5.4 * dt);
      }
    }

    // 3. Chainsaw Shred Slash Bursts
    for (let i = this.shredBursts.length - 1; i >= 0; i--) {
      const sb = this.shredBursts[i];
      sb.age += dt;
      const t = sb.age / sb.maxAge;
      if (t >= 1) {
        this.scene.remove(sb.group);
        for (const b of sb.blades) b.mat.dispose();
        this.shredBursts.splice(i, 1);
        continue;
      }
      const fade = Math.max(0, 1 - t);
      for (const b of sb.blades) {
        b.mesh.position.addScaledVector(b.dir, dt);
        b.mesh.rotation.z += b.rotSpeed * dt;
        b.mat.opacity = fade * 0.96;
      }
    }

    // 4. Flying Razor Fan Blades & Giant X-Cross Dismantle Waves
    for (let i = this.flyingRazors.length - 1; i >= 0; i--) {
      const r = this.flyingRazors[i];
      r.age += dt;
      const t = r.age / r.maxAge;
      if (t >= 1) {
        this.scene.remove(r.group);
        for (const m of r.mats) m.dispose();
        this.flyingRazors.splice(i, 1);
        continue;
      }
      r.pos.addScaledVector(r.vel, dt);
      r.group.position.copy(r.pos);
      const expand = 1.0 + t * 0.65;
      r.group.scale.setScalar(expand);
      const fade = Math.max(0, 1 - Math.pow(t, 1.8));
      for (const m of r.mats) {
        m.uniforms.uOpacity.value = fade * 0.98;
      }
    }

    // 5. Sonic Wake Ribbons
    for (let i = this.wakeStreaks.length - 1; i >= 0; i--) {
      const ws = this.wakeStreaks[i];
      ws.age += dt;
      const t = ws.age / ws.maxAge;
      if (t >= 1) {
        this.scene.remove(ws.mesh);
        ws.mat.dispose();
        this.wakeStreaks.splice(i, 1);
        continue;
      }
      ws.mat.opacity = Math.max(0, (1 - t) * 0.9);
    }
  }

  public reset(): void {
    this.chainsawOpacity = 0;
    this.chainsawShredFlash = 0;
    this.chainsawGroup.visible = false;
    this.fpChainsawGroup.visible = false;
    this.chainsawLight.intensity = 0;

    for (const ex of this.shockExplosions) {
      this.scene.remove(ex.group);
      ex.discMat.dispose();
      ex.coneMat.dispose();
      for (const n of ex.needleMeshes) n.mat.dispose();
    }
    this.shockExplosions.length = 0;

    for (const g of this.afterimages) {
      this.scene.remove(g.group);
      for (const m of g.mats) m.dispose();
    }
    this.afterimages.length = 0;

    for (const sb of this.shredBursts) {
      this.scene.remove(sb.group);
      for (const b of sb.blades) b.mat.dispose();
    }
    this.shredBursts.length = 0;

    for (const r of this.flyingRazors) {
      this.scene.remove(r.group);
      for (const m of r.mats) m.dispose();
    }
    this.flyingRazors.length = 0;

    for (const ws of this.wakeStreaks) {
      this.scene.remove(ws.mesh);
      ws.mat.dispose();
    }
    this.wakeStreaks.length = 0;
  }
}
