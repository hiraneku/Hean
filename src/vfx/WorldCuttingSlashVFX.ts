import * as THREE from 'three';

const VOID_SHEET_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

/**
 * Dual-purpose World-Bisecting Void Slash Shader:
 * - Pass 0 (uPass == 0): High-contrast NormalBlending Abyssal Black Void Tear with jagged crimson-violet reality cracks
 *   so it slices cleanly across bright Daylight skies & white clouds!
 * - Pass 1 (uPass == 1): AdditiveBlending Absolute Razor-White Cutting Edge + Twin Meteor plasma sparks!
 */
const VOID_SHEET_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uLife;
  uniform float uPass;
  varying vec2 vUv;

  float hash12(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }

  float noise2(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash12(i);
    float b = hash12(i + vec2(1.0, 0.0));
    float c = hash12(i + vec2(0.0, 1.0));
    float d = hash12(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise2(p);
      p = p * 2.15 + vec2(3.7, 1.9);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    // vUv.x = across blade width (0..1, center = 0.5), vUv.y = trailing back (0) to leading razor edge (1)
    float xDist = abs(vUv.x - 0.5) * 2.0; // 0 at center, 1 at wings
    float archLead = 1.0 - xDist * xDist * 0.36; // Sleek sweeping crescent edge

    // Distance behind the curved leading edge (0 at tip, positive going backward)
    float behindEdge = archLead - vUv.y;
    if (behindEdge < 0.0) discard;

    float turb = fbm(vec2(vUv.x * 16.0, vUv.y * 8.0 - uTime * 11.0));
    float crack = fbm(vec2(vUv.x * 42.0 + turb * 1.4, vUv.y * 18.0 - uTime * 18.0));
    float jagEdge = (turb - 0.5) * 0.095;
    float tailLimit = 0.72 * (1.0 - xDist * 0.52) + jagEdge;

    float bodyMask = (1.0 - smoothstep(tailLimit * 0.42, tailLimit, behindEdge)) *
                     (1.0 - smoothstep(0.84, 1.0, xDist));
    float razorEdge = (1.0 - smoothstep(0.0, 0.055 + turb * 0.025, behindEdge)) *
                      (1.0 - smoothstep(0.86, 1.0, xDist));
    float fade = smoothstep(0.0, 0.25, uLife);

    if (uPass < 0.5) {
      // DARK OBSIDIAN REALITY VOID (NormalBlending — punches through Daylight!)
      float voidAlpha = clamp(bodyMask * 0.94, 0.0, 1.0) * fade;
      if (voidAlpha < 0.02) discard;

      // Cracked crimson/violet reality fractures running through pitch-black void
      float vein = smoothstep(0.58, 0.84, crack) * smoothstep(0.03, 0.16, behindEdge);
      float outerRim = smoothstep(0.55, 0.92, behindEdge / max(0.08, tailLimit));
      vec3 obsidian = vec3(0.02, 0.015, 0.035);
      vec3 cursedRed = vec3(0.95, 0.10, 0.22);
      vec3 voidViolet = vec3(0.45, 0.08, 0.82);

      vec3 col = mix(obsidian, voidViolet, outerRim * 0.55);
      col = mix(col, cursedRed, vein * 0.85);
      col = mix(col, vec3(1.0, 0.96, 0.98), razorEdge * 0.92);
      gl_FragColor = vec4(col, voidAlpha);
    } else {
      // ADDITIVE RAZOR WHITE-CRIMSON ENERGY EDGE + SPATIAL LIGHTNING
      float sparkBand = smoothstep(0.66, 0.90, crack) * bodyMask;
      float energy = clamp(razorEdge * 1.45 + sparkBand * 0.75, 0.0, 1.8) * fade;
      if (energy < 0.02) discard;

      vec3 coreWhite = vec3(1.0, 0.98, 1.0);
      vec3 slashCrim = vec3(1.0, 0.18, 0.34);
      vec3 col = mix(slashCrim, coreWhite, clamp(razorEdge * 1.15, 0.0, 1.0));
      gl_FragColor = vec4(col * 1.65, clamp(energy, 0.0, 1.0));
    }
  }
`;

/**
 * Lingering Spatial Rift Seam — a pitch-black tear suspended in mid-air where space itself was cut,
 * bordered by razor white-crimson reality stitch light that slowly closes over 3.4 seconds!
 */
const RIFT_SEAM_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uLife; // 1 -> 0
  varying vec2 vUv;

  float hash12(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }

  float noise2(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash12(i);
    float b = hash12(i + vec2(1.0, 0.0));
    float c = hash12(i + vec2(0.0, 1.0));
    float d = hash12(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  void main() {
    // vUv.x = length along cut (0..1), vUv.y = thickness across seam (0..1, center = 0.5)
    float endTaper = smoothstep(0.0, 0.08, vUv.x) * (1.0 - smoothstep(0.92, 1.0, vUv.x));
    float jag = (noise2(vec2(vUv.x * 54.0, uTime * 5.0)) - 0.5) * 0.16;
    float crackle = noise2(vec2(vUv.x * 95.0 - uTime * 9.0, vUv.y * 14.0));

    float halfOpen = (0.04 + 0.36 * pow(uLife, 0.65)) * endTaper;
    float d = abs(vUv.y - 0.5 + jag * halfOpen * 0.85);

    float voidCore = 1.0 - smoothstep(halfOpen * 0.42, halfOpen * 0.72, d);
    float rimEdge = (1.0 - smoothstep(halfOpen * 0.62, halfOpen * 1.18, d)) * (1.0 - voidCore * 0.88);
    float outerAura = 1.0 - smoothstep(halfOpen * 0.9, halfOpen * 1.85, d);

    float alpha = clamp(voidCore * 0.96 + rimEdge * 0.92 + outerAura * 0.35, 0.0, 1.0) * smoothstep(0.0, 0.16, uLife) * endTaper;
    if (alpha < 0.02) discard;

    // Pitch-black void interior with shimmering cosmic micro-stars / crimson sparks
    float star = smoothstep(0.84, 0.95, crackle) * voidCore;
    vec3 voidCol = vec3(0.015, 0.01, 0.028) + vec3(0.95, 0.20, 0.38) * star * 0.9;
    vec3 rimCol = mix(vec3(0.98, 0.14, 0.28), vec3(1.0, 0.98, 1.0), smoothstep(0.35, 0.88, crackle));
    vec3 col = mix(vec3(0.36, 0.06, 0.62), rimCol, clamp(rimEdge * 1.2, 0.0, 1.0));
    col = mix(col, voidCol, voidCore);

    gl_FragColor = vec4(col, alpha);
  }
`;

/**
 * Ground Canyon Scar Shader — dark obsidian-charred trench with glowing molten crimson-white seam
 * etched straight across the arena floor!
 */
const GROUND_SCAR_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uLife;
  varying vec2 vUv;

  float hash12(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }

  float noise2(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash12(i), hash12(i + vec2(1.0, 0.0)), f.x),
      mix(hash12(i + vec2(0.0, 1.0)), hash12(i + vec2(1.0, 1.0)), f.x),
      f.y
    );
  }

  void main() {
    float endTaper = smoothstep(0.0, 0.07, vUv.x) * (1.0 - smoothstep(0.93, 1.0, vUv.x));
    float jag = (noise2(vec2(vUv.x * 46.0, 2.3)) - 0.5) * 0.14;
    float d = abs(vUv.y - 0.5 + jag);

    float trench = 1.0 - smoothstep(0.06, 0.24, d);
    float hotSeam = 1.0 - smoothstep(0.01, 0.08, d);
    float scorch = 1.0 - smoothstep(0.18, 0.48, d);
    float pulse = 0.78 + 0.22 * sin(uTime * 10.0 + vUv.x * 28.0);
    float fade = smoothstep(0.0, 0.28, uLife);

    float alpha = clamp(trench * 0.94 + scorch * 0.55, 0.0, 1.0) * endTaper * fade;
    if (alpha < 0.02) discard;

    vec3 soot = vec3(0.04, 0.03, 0.05);
    vec3 crim = vec3(1.0, 0.16, 0.22) * pulse;
    vec3 whiteHot = vec3(1.0, 0.94, 0.92);
    vec3 col = mix(soot, crim, hotSeam * smoothstep(0.15, 0.75, uLife));
    col = mix(col, whiteHot, smoothstep(0.55, 0.95, hotSeam) * smoothstep(0.45, 0.95, uLife));
    gl_FragColor = vec4(col, alpha);
  }
`;

interface ActiveWorldSlash {
  group: THREE.Group;
  voidMat: THREE.ShaderMaterial;
  edgeMat: THREE.ShaderMaterial;
  shockLeft: THREE.Mesh;
  shockRight: THREE.Mesh;
  origin: THREE.Vector3;
  direction: THREE.Vector3;
  rightAxis: THREE.Vector3;
  planeNormal: THREE.Vector3;
  speed: number;
  maxDist: number;
  traveled: number;
  age: number;
  maxAge: number;
  active: boolean;
}

interface ActiveSpatialRift {
  group: THREE.Group;
  seamMat: THREE.ShaderMaterial;
  groundMat: THREE.ShaderMaterial | null;
  sparks: THREE.Points;
  sparkMat: THREE.PointsMaterial;
  sparkBasePos: Float32Array;
  sparkVel: Float32Array;
  age: number;
  maxAge: number;
  active: boolean;
}

/**
 * Builds a strict right-handed rotation matrix (det = +1) whose:
 * +X = rightAxis, +Y = planeNormal, +Z = forwardDir
 */
function buildRightHandedBasis(
  forwardDir: THREE.Vector3,
  planeNormal: THREE.Vector3,
  outMat: THREE.Matrix4,
  outQuat: THREE.Quaternion
): void {
  const zAxis = forwardDir.clone().normalize();
  const yAxis = planeNormal.clone().normalize();
  // Ensure orthogonality & right-handedness: X = Y x Z, then re-orthogonalize Y = Z x X
  const xAxis = new THREE.Vector3().crossVectors(yAxis, zAxis);
  if (xAxis.lengthSq() < 1e-5) {
    xAxis.set(1, 0, 0);
  } else {
    xAxis.normalize();
  }
  const orthoY = new THREE.Vector3().crossVectors(zAxis, xAxis).normalize();
  outMat.makeBasis(xAxis, orthoY, zAxis);
  outQuat.setFromRotationMatrix(outMat);
}

export class WorldCuttingSlashVFX {
  private scene: THREE.Scene;
  private isMobile: boolean;

  // 3-Stage Shinjuku Chant Ritual Rig (Dragon Scales -> Recoil -> Twin Meteors)
  private chantGroup: THREE.Group;
  private outerSealRing: THREE.Mesh;
  private midSealRing: THREE.Mesh;
  private innerRuneRing: THREE.Mesh;
  private sealTicks: THREE.LineSegments;
  private meteorA: THREE.Group;
  private meteorB: THREE.Group;
  private targetHairlineDark: THREE.Mesh;
  private targetHairlineWhite: THREE.Mesh;
  private cursedLightning: THREE.LineSegments;
  private lightningPosAttr: THREE.BufferAttribute;
  private chantTime = 0;

  // Active flying World-Cutting Slash sheets + lingering spatial dimension rifts
  private activeSlashes: ActiveWorldSlash[] = [];
  private activeRifts: ActiveSpatialRift[] = [];

  // Shared scratch vectors/matrices
  private readonly tmpMat = new THREE.Matrix4();
  private readonly tmpQuat = new THREE.Quaternion();

  constructor(scene: THREE.Scene, isMobile = false) {
    this.scene = scene;
    this.isMobile = isMobile;

    // ------------------------------------------------------------------
    // BUILD 3-STAGE CHANT RITUAL RIG (DRAGON SCALES / RECOIL / TWIN METEORS)
    // ------------------------------------------------------------------
    this.chantGroup = new THREE.Group();
    this.chantGroup.visible = false;

    // 1. Dark Obsidian Outer Cursed Seal Ring (NormalBlending — crisp in Daylight!)
    const outerGeo = new THREE.RingGeometry(1.55, 1.82, 48);
    const outerMat = new THREE.MeshBasicMaterial({
      color: 0x09050c,
      transparent: true,
      opacity: 0.9,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    this.outerSealRing = new THREE.Mesh(outerGeo, outerMat);
    this.chantGroup.add(this.outerSealRing);

    // 2. Crimson-White Mid Ring (Recoil stage)
    const midGeo = new THREE.RingGeometry(1.12, 1.26, 40);
    const midMat = new THREE.MeshBasicMaterial({
      color: 0xff1e3c,
      transparent: true,
      opacity: 0.92,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    this.midSealRing = new THREE.Mesh(midGeo, midMat);
    this.chantGroup.add(this.midSealRing);

    // 3. Pure White Inner Dimensional Lock Ring
    const innerGeo = new THREE.RingGeometry(0.68, 0.76, 36);
    const innerMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.95,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    this.innerRuneRing = new THREE.Mesh(innerGeo, innerMat);
    this.chantGroup.add(this.innerRuneRing);

    // 4. Radial Cursed Seal Ticks (24 spokes around the ring)
    const tickVerts: number[] = [];
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      const r0 = i % 3 === 0 ? 1.05 : 1.32;
      const r1 = i % 3 === 0 ? 1.98 : 1.76;
      tickVerts.push(Math.cos(a) * r0, Math.sin(a) * r0, 0, Math.cos(a) * r1, Math.sin(a) * r1, 0);
    }
    const tickGeo = new THREE.BufferGeometry();
    tickGeo.setAttribute('position', new THREE.Float32BufferAttribute(tickVerts, 3));
    const tickMat = new THREE.LineBasicMaterial({
      color: 0xff2848,
      transparent: true,
      opacity: 0.88,
    });
    this.sealTicks = new THREE.LineSegments(tickGeo, tickMat);
    this.chantGroup.add(this.sealTicks);

    // 5. TWIN METEORS (番の流星) — Two orbiting black-core / white-crimson halo stars!
    const buildMeteor = (haloColor: number): THREE.Group => {
      const g = new THREE.Group();
      const core = new THREE.Mesh(
        new THREE.SphereGeometry(0.24, 14, 12),
        new THREE.MeshBasicMaterial({ color: 0x050208 })
      );
      const rim = new THREE.Mesh(
        new THREE.SphereGeometry(0.35, 14, 12),
        new THREE.MeshBasicMaterial({
          color: haloColor,
          transparent: true,
          opacity: 0.82,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      );
      const flare = new THREE.Mesh(
        new THREE.RingGeometry(0.32, 0.56, 20),
        new THREE.MeshBasicMaterial({
          color: 0xffffff,
          transparent: true,
          opacity: 0.9,
          side: THREE.DoubleSide,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      );
      g.add(core, rim, flare);
      return g;
    };
    this.meteorA = buildMeteor(0xff1e3c);
    this.meteorB = buildMeteor(0xa45eff);
    this.chantGroup.add(this.meteorA, this.meteorB);

    // 6. Spatial Target Hairline — stretches 460m straight along +Z to preview the EXACT plane of space about to be severed!
    const hairDarkGeo = new THREE.PlaneGeometry(0.55, 460);
    hairDarkGeo.rotateX(Math.PI * 0.5);
    hairDarkGeo.translate(0, 0, 230);
    this.targetHairlineDark = new THREE.Mesh(
      hairDarkGeo,
      new THREE.MeshBasicMaterial({
        color: 0x07030a,
        transparent: true,
        opacity: 0.82,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );

    const hairWhiteGeo = new THREE.PlaneGeometry(0.18, 460);
    hairWhiteGeo.rotateX(Math.PI * 0.5);
    hairWhiteGeo.translate(0, 0, 230);
    this.targetHairlineWhite = new THREE.Mesh(
      hairWhiteGeo,
      new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.96,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    this.chantGroup.add(this.targetHairlineDark, this.targetHairlineWhite);

    // 7. Black-Red Cursed Lightning Arcs crackling around the chant halo!
    const arcSegs = 28;
    const arcPositions = new Float32Array(arcSegs * 2 * 3);
    const arcGeo = new THREE.BufferGeometry();
    this.lightningPosAttr = new THREE.BufferAttribute(arcPositions, 3);
    arcGeo.setAttribute('position', this.lightningPosAttr);
    const arcMat = new THREE.LineBasicMaterial({
      color: 0xff2244,
      transparent: true,
      opacity: 0.92,
    });
    this.cursedLightning = new THREE.LineSegments(arcGeo, arcMat);
    this.chantGroup.add(this.cursedLightning);

    this.scene.add(this.chantGroup);
  }

  /**
   * Updates the 3-Stage Shinjuku Chant Visuals:
   * - Stage 1 (0.00..0.32): Dragon Scales — Outer dark cursed seal snaps open + crackling sparks
   * - Stage 2 (0.32..0.64): Recoil — Spatial Target Hairline extends across the world, rings counter-rotate faster
   * - Stage 3 (0.64..1.00): Twin Meteors — Dual black-white stars spiral in & fuse into the cutting plane!
   */
  public setChantState(
    visible: boolean,
    anchorPos: THREE.Vector3,
    forwardDir: THREE.Vector3,
    planeNormal: THREE.Vector3,
    progress: number,
    isFirstPerson: boolean,
    dt: number
  ): void {
    this.chantGroup.visible = visible;
    if (!visible) return;

    this.chantTime += dt;
    const p = THREE.MathUtils.clamp(progress, 0, 1);

    // Strict right-handed basis: +Z = forwardDir, +Y = planeNormal, +X = cutting plane blade width!
    buildRightHandedBasis(forwardDir, planeNormal, this.tmpMat, this.tmpQuat);
    this.chantGroup.position.copy(anchorPos);
    this.chantGroup.quaternion.copy(this.tmpQuat);

    const baseScale = isFirstPerson ? 0.62 : 1.15;
    const introPop = THREE.MathUtils.smoothstep(p, 0, 0.12);
    const lockCrush = p > 0.86 ? 1.0 - ((p - 0.86) / 0.14) * 0.22 : 1.0;
    this.chantGroup.scale.setScalar(baseScale * (0.45 + 0.55 * introPop) * lockCrush);

    // Counter-rotating seals accelerate dramatically as chant completes
    const spinRate = 1.8 + p * 8.5;
    this.outerSealRing.rotation.z += dt * spinRate;
    this.midSealRing.rotation.z -= dt * spinRate * 1.45;
    this.innerRuneRing.rotation.z += dt * spinRate * 2.1;
    this.sealTicks.rotation.z = this.outerSealRing.rotation.z * 0.65;

    // Stage 2 (Recoil) & Stage 3 (Twin Meteors): Spatial Target Plane Hairline stretches outward!
    const lineReveal = THREE.MathUtils.smoothstep(p, 0.24, 0.62);
    this.targetHairlineDark.visible = lineReveal > 0.01;
    this.targetHairlineWhite.visible = lineReveal > 0.01;
    if (lineReveal > 0.01) {
      const widthScale = 1.0 + Math.sin(this.chantTime * 42) * 0.18 + (p > 0.65 ? 1.4 : 0);
      this.targetHairlineDark.scale.set(widthScale * (1.2 + p * 1.4), 1, Math.max(0.05, lineReveal));
      this.targetHairlineWhite.scale.set(widthScale * (0.9 + p * 1.1), 1, Math.max(0.05, lineReveal));
    }

    // Stage 3 (Twin Meteors): Dual stars ignite at p >= 0.45 and spiral inward to fuse at center!
    const meteorVis = p >= 0.42;
    this.meteorA.visible = meteorVis;
    this.meteorB.visible = meteorVis;
    if (meteorVis) {
      const mT = THREE.MathUtils.clamp((p - 0.42) / 0.58, 0, 1);
      const orbitR = THREE.MathUtils.lerp(2.45, 0.12, mT * mT);
      const orbitAng = mT * Math.PI * 5.2 + this.chantTime * 6.5;
      const zPush = THREE.MathUtils.lerp(-0.4, 0.65, mT);

      this.meteorA.position.set(Math.cos(orbitAng) * orbitR, Math.sin(orbitAng) * orbitR * 0.45, zPush);
      this.meteorB.position.set(-Math.cos(orbitAng) * orbitR, -Math.sin(orbitAng) * orbitR * 0.45, zPush);
      const mScale = 0.7 + mT * 0.85;
      this.meteorA.scale.setScalar(mScale);
      this.meteorB.scale.setScalar(mScale);
    }

    // Crackling Black-Red Cursed Lightning arcs around seal
    const arr = this.lightningPosAttr.array as Float32Array;
    const segs = arr.length / 6;
    const arcRadius = 1.35 + p * 0.75;
    for (let i = 0; i < segs; i++) {
      const a0 = Math.random() * Math.PI * 2;
      const a1 = a0 + (Math.random() - 0.5) * 0.75;
      const r0 = arcRadius * (0.55 + Math.random() * 0.7);
      const r1 = arcRadius * (0.85 + Math.random() * 0.85);
      const z0 = (Math.random() - 0.5) * 0.8;
      const z1 = z0 + (Math.random() - 0.5) * 1.2;
      arr[i * 6 + 0] = Math.cos(a0) * r0;
      arr[i * 6 + 1] = Math.sin(a0) * r0;
      arr[i * 6 + 2] = z0;
      arr[i * 6 + 3] = Math.cos(a1) * r1;
      arr[i * 6 + 4] = Math.sin(a1) * r1;
      arr[i * 6 + 5] = z1;
    }
    this.lightningPosAttr.needsUpdate = true;
  }

  /**
   * Fires the World-Cutting Slash:
   * - Supersonic 210m-wide Void Abyss Bisection Crescent (NormalBlending Void + Additive Razor Edge)
   * - Twin Tectonic Split Shockwave Walls parting left & right of the cut plane
   * - Persistent 520m Suspended Spatial Rift Seam in mid-air + Ground Canyon Scar!
   */
  public spawnWorldCuttingSlash(
    origin: THREE.Vector3,
    direction: THREE.Vector3,
    planeNormal: THREE.Vector3,
    slicePoints: THREE.Vector3[] = []
  ): void {
    const dir = direction.clone().normalize();
    const norm = planeNormal.clone().normalize();
    const rightAxis = new THREE.Vector3().crossVectors(norm, dir);
    if (rightAxis.lengthSq() < 1e-5) {
      rightAxis.set(1, 0, 0);
    } else {
      rightAxis.normalize();
    }
    const orthoNorm = new THREE.Vector3().crossVectors(dir, rightAxis).normalize();

    buildRightHandedBasis(dir, orthoNorm, this.tmpMat, this.tmpQuat);

    // ------------------------------------------------------------------
    // 1. SUPERSONIC WORLD-BISECTING VOID SHEET (210m wide x 96m deep!)
    // ------------------------------------------------------------------
    const slashGroup = new THREE.Group();
    slashGroup.position.copy(origin).addScaledVector(dir, 6);
    slashGroup.quaternion.copy(this.tmpQuat);

    // Plane lies in XZ plane (width along X = 210m, depth along Z = 96m, leading edge vUv.y=1 at +Z!)
    const sheetGeo = new THREE.PlaneGeometry(210, 96, 1, 1);
    sheetGeo.rotateX(Math.PI * 0.5);

    const voidMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uLife: { value: 1.0 },
        uPass: { value: 0.0 },
      },
      vertexShader: VOID_SHEET_VERT,
      fragmentShader: VOID_SHEET_FRAG,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
    });

    const edgeMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uLife: { value: 1.0 },
        uPass: { value: 1.0 },
      },
      vertexShader: VOID_SHEET_VERT,
      fragmentShader: VOID_SHEET_FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
    });

    const voidMesh = new THREE.Mesh(sheetGeo, voidMat);
    const edgeMeshA = new THREE.Mesh(sheetGeo, edgeMat);
    edgeMeshA.position.y = 0.25;
    const edgeMeshB = new THREE.Mesh(sheetGeo, edgeMat);
    edgeMeshB.position.y = -0.25;

    // Cross-thickness dark ribbon slightly angled so the slash reads vividly EVEN when viewed nearly edge-on!
    const crossSheet = new THREE.Mesh(sheetGeo, voidMat);
    crossSheet.rotation.z = 0.14;
    const crossSheet2 = new THREE.Mesh(sheetGeo, voidMat);
    crossSheet2.rotation.z = -0.14;

    // Twin parted tectonic air-pressure walls shooting outward perpendicular to the cut plane
    const shockGeo = new THREE.RingGeometry(14, 34, 40, 1, -Math.PI * 0.45, Math.PI * 0.9);
    const shockMatL = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.72,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const shockMatR = shockMatL.clone();
    const shockLeft = new THREE.Mesh(shockGeo, shockMatL);
    shockLeft.rotation.y = -Math.PI * 0.5;
    shockLeft.position.y = 4.5;
    const shockRight = new THREE.Mesh(shockGeo, shockMatR);
    shockRight.rotation.y = -Math.PI * 0.5;
    shockRight.position.y = -4.5;

    slashGroup.add(voidMesh, edgeMeshA, edgeMeshB, crossSheet, crossSheet2, shockLeft, shockRight);
    this.scene.add(slashGroup);

    this.activeSlashes.push({
      group: slashGroup,
      voidMat,
      edgeMat,
      shockLeft,
      shockRight,
      origin: origin.clone(),
      direction: dir,
      rightAxis,
      planeNormal: orthoNorm,
      speed: 1080,
      maxDist: 700,
      traveled: 0,
      age: 0,
      maxAge: 0.78,
      active: true,
    });

    // ------------------------------------------------------------------
    // 2. LINGERING 520m SPATIAL RIFT SEAM + GROUND CANYON SCAR
    // ------------------------------------------------------------------
    this.spawnSpatialRift(origin, dir, rightAxis, orthoNorm, slicePoints);
  }

  private spawnSpatialRift(
    origin: THREE.Vector3,
    dir: THREE.Vector3,
    rightAxis: THREE.Vector3,
    planeNormal: THREE.Vector3,
    slicePoints: THREE.Vector3[]
  ): void {
    const riftLen = 540;
    const riftGroup = new THREE.Group();

    const seamMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uLife: { value: 1.0 },
      },
      vertexShader: VOID_SHEET_VERT,
      fragmentShader: RIFT_SEAM_FRAG,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
    });

    // Crossed ribbon planes along the 540m trajectory so the floating spatial tear is visible from EVERY camera angle!
    const seamGeoA = new THREE.PlaneGeometry(riftLen, 16.5);
    // Align length (+X of PlaneGeometry) along +Z, thickness (+Y) along planeNormal
    seamGeoA.rotateY(-Math.PI * 0.5);
    seamGeoA.translate(0, 0, riftLen * 0.5 + 4);

    const seamGeoB = new THREE.PlaneGeometry(riftLen, 18.5);
    seamGeoB.rotateX(Math.PI * 0.5);
    seamGeoB.rotateY(-Math.PI * 0.5);
    seamGeoB.translate(0, 0, riftLen * 0.5 + 4);

    const riftAnchor = new THREE.Group();
    riftAnchor.position.copy(origin);
    buildRightHandedBasis(dir, planeNormal, this.tmpMat, this.tmpQuat);
    riftAnchor.quaternion.copy(this.tmpQuat);

    const seamMeshA = new THREE.Mesh(seamGeoA, seamMat);
    const seamMeshB = new THREE.Mesh(seamGeoB, seamMat);
    riftAnchor.add(seamMeshA, seamMeshB);
    riftGroup.add(riftAnchor);

    // Ground Canyon Scar projected straight onto the arena floor (y = 0.22)!
    let groundMat: THREE.ShaderMaterial | null = null;
    const horizDir = new THREE.Vector3(dir.x, 0, dir.z);
    if (horizDir.lengthSq() > 0.04) {
      horizDir.normalize();
      const scarLen = 520;
      const scarGeo = new THREE.PlaneGeometry(scarLen, 18);
      scarGeo.rotateX(-Math.PI * 0.5);
      groundMat = new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: 0 },
          uLife: { value: 1.0 },
        },
        vertexShader: VOID_SHEET_VERT,
        fragmentShader: GROUND_SCAR_FRAG,
        transparent: true,
        depthWrite: false,
      });
      const scarMesh = new THREE.Mesh(scarGeo, groundMat);
      const groundStart = new THREE.Vector3(origin.x, 0.24, origin.z).addScaledVector(horizDir, scarLen * 0.5 + 4);
      scarMesh.position.copy(groundStart);
      // PlaneGeometry +X aligns along horizDir when rotated by atan2(-z, x)
      scarMesh.rotation.y = Math.atan2(-horizDir.z, horizDir.x);
      riftGroup.add(scarMesh);
    }

    // Floating Void Dust & Crimson Fracture Embers erupting along the entire 540m spatial tear + monolith slice points!
    const sparkCount = this.isMobile ? 76 : 150;
    const positions = new Float32Array(sparkCount * 3);
    const velocities = new Float32Array(sparkCount * 3);
    const colors = new Float32Array(sparkCount * 3);

    for (let i = 0; i < sparkCount; i++) {
      let basePt: THREE.Vector3;
      if (slicePoints.length > 0 && i < sparkCount * 0.35) {
        const sp = slicePoints[i % slicePoints.length];
        basePt = sp.clone().addScaledVector(rightAxis, (Math.random() - 0.5) * 32);
      } else {
        const d = 10 + Math.random() * 460;
        const lat = (Math.random() - 0.5) * 42;
        basePt = origin
          .clone()
          .addScaledVector(dir, d)
          .addScaledVector(rightAxis, lat)
          .addScaledVector(planeNormal, (Math.random() - 0.5) * 6);
      }
      positions[i * 3 + 0] = basePt.x;
      positions[i * 3 + 1] = Math.max(0.8, basePt.y);
      positions[i * 3 + 2] = basePt.z;

      const side = Math.random() < 0.5 ? -1 : 1;
      const drift = planeNormal
        .clone()
        .multiplyScalar(side * (9 + Math.random() * 26))
        .addScaledVector(rightAxis, (Math.random() - 0.5) * 14);
      drift.y += 4 + Math.random() * 14;
      velocities[i * 3 + 0] = drift.x;
      velocities[i * 3 + 1] = drift.y;
      velocities[i * 3 + 2] = drift.z;

      // High-contrast trio: Pitch-black ash, vivid crimson spark, razor white glint
      const r = Math.random();
      if (r < 0.36) {
        colors[i * 3 + 0] = 0.04;
        colors[i * 3 + 1] = 0.02;
        colors[i * 3 + 2] = 0.06;
      } else if (r < 0.74) {
        colors[i * 3 + 0] = 1.0;
        colors[i * 3 + 1] = 0.14;
        colors[i * 3 + 2] = 0.28;
      } else {
        colors[i * 3 + 0] = 1.0;
        colors[i * 3 + 1] = 0.96;
        colors[i * 3 + 2] = 1.0;
      }
    }

    const sparkGeo = new THREE.BufferGeometry();
    sparkGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    sparkGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const sparkMat = new THREE.PointsMaterial({
      size: this.isMobile ? 2.6 : 3.2,
      vertexColors: true,
      transparent: true,
      opacity: 0.95,
      depthWrite: false,
    });
    const sparks = new THREE.Points(sparkGeo, sparkMat);
    riftGroup.add(sparks);

    this.scene.add(riftGroup);

    this.activeRifts.push({
      group: riftGroup,
      seamMat,
      groundMat,
      sparks,
      sparkMat,
      sparkBasePos: positions,
      sparkVel: velocities,
      age: 0,
      maxAge: 3.4,
      active: true,
    });
  }

  public update(dt: number): void {
    // 1. Update supersonic World-Bisecting Void Sheets
    for (let i = this.activeSlashes.length - 1; i >= 0; i--) {
      const s = this.activeSlashes[i];
      if (!s.active) continue;
      s.age += dt;
      const t = s.age / s.maxAge;
      if (t >= 1) {
        this.disposeSlash(s);
        this.activeSlashes.splice(i, 1);
        continue;
      }

      const step = Math.min(s.maxDist - s.traveled, s.speed * dt);
      s.traveled += step;
      s.group.position.copy(s.origin).addScaledVector(s.direction, 6 + s.traveled);

      // Crescent widens dramatically as it tears across the entire arena!
      const widthGrow = 1.0 + t * 1.15;
      s.group.scale.set(widthGrow, 1.0, 1.0 + t * 0.45);

      const life = 1.0 - t;
      s.voidMat.uniforms.uTime.value = s.age;
      s.voidMat.uniforms.uLife.value = life;
      s.edgeMat.uniforms.uTime.value = s.age;
      s.edgeMat.uniforms.uLife.value = life;

      // Twin shockwave walls part outward away from the cut plane
      const partDist = 4.5 + t * 52;
      s.shockLeft.position.y = partDist;
      s.shockRight.position.y = -partDist;
      const shockScale = 1.0 + t * 4.2;
      s.shockLeft.scale.setScalar(shockScale);
      s.shockRight.scale.setScalar(shockScale);
      (s.shockLeft.material as THREE.MeshBasicMaterial).opacity = (1.0 - t) * 0.7;
      (s.shockRight.material as THREE.MeshBasicMaterial).opacity = (1.0 - t) * 0.7;
    }

    // 2. Update Lingering Spatial Rifts & Ground Canyon Scars
    for (let i = this.activeRifts.length - 1; i >= 0; i--) {
      const r = this.activeRifts[i];
      if (!r.active) continue;
      r.age += dt;
      const t = r.age / r.maxAge;
      if (t >= 1) {
        this.disposeRift(r);
        this.activeRifts.splice(i, 1);
        continue;
      }

      const life = 1.0 - t;
      r.seamMat.uniforms.uTime.value = r.age;
      r.seamMat.uniforms.uLife.value = life;
      if (r.groundMat) {
        r.groundMat.uniforms.uTime.value = r.age;
        r.groundMat.uniforms.uLife.value = life;
      }

      const posAttr = r.sparks.geometry.getAttribute('position') as THREE.BufferAttribute;
      const arr = posAttr.array as Float32Array;
      const vel = r.sparkVel;
      const count = arr.length / 3;
      const drag = Math.exp(-1.5 * dt);
      for (let j = 0; j < count; j++) {
        vel[j * 3 + 0] *= drag;
        vel[j * 3 + 1] = vel[j * 3 + 1] * drag + 2.2 * dt;
        vel[j * 3 + 2] *= drag;
        arr[j * 3 + 0] += vel[j * 3 + 0] * dt;
        arr[j * 3 + 1] += vel[j * 3 + 1] * dt;
        arr[j * 3 + 2] += vel[j * 3 + 2] * dt;
      }
      posAttr.needsUpdate = true;
      r.sparkMat.opacity = Math.min(1, life * 1.45);
    }
  }

  private disposeSlash(s: ActiveWorldSlash): void {
    s.active = false;
    this.scene.remove(s.group);
    s.group.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        obj.geometry.dispose();
        if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
        else obj.material.dispose();
      }
    });
  }

  private disposeRift(r: ActiveSpatialRift): void {
    r.active = false;
    this.scene.remove(r.group);
    r.group.traverse((obj) => {
      if (obj instanceof THREE.Mesh || obj instanceof THREE.Points) {
        obj.geometry.dispose();
        if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
        else obj.material.dispose();
      }
    });
  }

  public reset(): void {
    this.chantGroup.visible = false;
    for (const s of this.activeSlashes) this.disposeSlash(s);
    this.activeSlashes.length = 0;
    for (const r of this.activeRifts) this.disposeRift(r);
    this.activeRifts.length = 0;
  }
}
