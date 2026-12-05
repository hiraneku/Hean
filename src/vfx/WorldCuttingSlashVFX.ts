import * as THREE from 'three';

const STD_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

/**
 * Supersonic World-Bisecting Void Crescent Shader (v2):
 * - Pass 0 (NormalBlending): Abyssal pitch-black reality void with violent crimson/violet fracture veins
 *   and serrated ink-brush trailing edge — slashes sharply across bright Daylight skies!
 * - Pass 1 (AdditiveBlending): Blinding absolute-white razor leading edge + crackling cursed lightning!
 */
const VOID_CRESCENT_FRAG = /* glsl */ `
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
    // vUv.x = across blade width (0..1, center = 0.5), vUv.y = trailing back (0) -> leading razor tip (1)
    float xDist = abs(vUv.x - 0.5) * 2.0; // 0 at center, 1 at tips
    float archLead = 1.0 - xDist * xDist * 0.42; // Dramatic swept anime crescent arc

    float behind = archLead - vUv.y;
    if (behind < 0.0) discard;

    float turb = fbm(vec2(vUv.x * 18.0, vUv.y * 9.0 - uTime * 14.0));
    float crack = fbm(vec2(vUv.x * 48.0 + turb * 1.5, vUv.y * 22.0 - uTime * 22.0));
    float brushStreak = noise2(vec2(vUv.x * 64.0, vUv.y * 4.0 - uTime * 12.0));

    float tailLen = (0.76 * (1.0 - xDist * 0.58)) + (turb - 0.5) * 0.14 + (brushStreak - 0.5) * 0.08;
    float xFade = 1.0 - smoothstep(0.84, 1.0, xDist);
    float body = (1.0 - smoothstep(tailLen * 0.36, tailLen, behind)) * xFade;
    float razor = (1.0 - smoothstep(0.0, 0.048 + turb * 0.022, behind)) * xFade;
    float subRazor = (1.0 - smoothstep(0.02, 0.14, behind)) * xFade;
    float lifeFade = smoothstep(0.0, 0.24, uLife);

    if (uPass < 0.5) {
      float alpha = clamp(body * 0.96, 0.0, 1.0) * lifeFade;
      if (alpha < 0.02) discard;

      float vein = smoothstep(0.56, 0.82, crack) * smoothstep(0.02, 0.14, behind);
      float tailFrac = clamp(behind / max(0.08, tailLen), 0.0, 1.0);
      float outerEdge = smoothstep(0.58, 0.94, tailFrac);

      vec3 obsidian = vec3(0.015, 0.008, 0.028);
      vec3 cursedCrimson = vec3(0.98, 0.08, 0.24);
      vec3 abyssViolet = vec3(0.42, 0.06, 0.86);

      vec3 col = mix(obsidian, abyssViolet, outerEdge * 0.55);
      col = mix(col, cursedCrimson, vein * 0.92 + subRazor * 0.35);
      col = mix(col, vec3(1.0, 0.97, 0.99), razor * 0.96);
      gl_FragColor = vec4(col, alpha);
    } else {
      float lightning = smoothstep(0.64, 0.88, crack) * body;
      float energy = clamp(razor * 1.6 + subRazor * 0.65 + lightning * 0.85, 0.0, 1.9) * lifeFade;
      if (energy < 0.02) discard;

      vec3 crimsonGlow = vec3(1.0, 0.14, 0.32);
      vec3 whiteHot = vec3(1.0, 0.99, 1.0);
      vec3 col = mix(crimsonGlow, whiteHot, clamp(razor * 1.25, 0.0, 1.0));
      gl_FragColor = vec4(col * 1.75, clamp(energy, 0.0, 1.0));
    }
  }
`;

/**
 * Horizontal/Diagonal Sky-Bisecting Spatial Rift Shader (v2):
 * Lies STRICTLY ALONG the cutting plane width (+X = rightAxis) so a horizontal cut leaves a
 * dramatic HORIZONTAL pitch-black tear across the sky & arena, and a diagonal cut leaves a matching DIAGONAL tear!
 */
const SKY_RIFT_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uLife; // 1 -> 0
  uniform float uSeed;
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
    // vUv.x = left-to-right along the cut blade width (0..1)
    // vUv.y = perpendicular thickness across the cut normal (0..1, center = 0.5)
    float endTaper = smoothstep(0.0, 0.12, vUv.x) * (1.0 - smoothstep(0.88, 1.0, vUv.x));
    float centerBoost = 0.55 + 0.45 * (1.0 - abs(vUv.x - 0.5) * 2.0);

    // Sharp anime glass/space jagged zig-zag along the cut seam
    float jagCoarse = (noise2(vec2(vUv.x * 26.0 + uSeed, uTime * 2.2)) - 0.5) * 0.12;
    float jagFine   = (noise2(vec2(vUv.x * 92.0 - uSeed * 2.0, uTime * 8.0)) - 0.5) * 0.045;
    float crackle   = noise2(vec2(vUv.x * 110.0 - uTime * 10.0, vUv.y * 18.0 + uSeed));
    float starNoise = noise2(vec2(vUv.x * 160.0 + uSeed, vUv.y * 42.0 - uTime * 1.4));

    // Rift snaps open violently then slowly stitches shut
    float openWidth = (0.025 + 0.34 * pow(uLife, 0.58)) * endTaper * centerBoost;
    float d = abs(vUv.y - 0.5 + (jagCoarse + jagFine) * openWidth * 1.35);

    float voidCore  = 1.0 - smoothstep(openWidth * 0.40, openWidth * 0.68, d);
    float whiteEdge = (1.0 - smoothstep(openWidth * 0.58, openWidth * 0.92, d)) * (1.0 - voidCore * 0.9);
    float crimRim   = (1.0 - smoothstep(openWidth * 0.80, openWidth * 1.55, d)) * (1.0 - voidCore * 0.92);
    float darkHalo  = (1.0 - smoothstep(openWidth * 1.20, openWidth * 2.40, d)) * 0.38;

    // Fine fracture forks shooting slightly off the main horizontal tear
    float forkNoise = noise2(vec2(vUv.x * 74.0 + uSeed * 3.1, floor(vUv.y * 12.0)));
    float forkMask = smoothstep(0.83, 0.95, forkNoise) *
                     (1.0 - smoothstep(openWidth * 0.6, openWidth * 2.6, d)) *
                     smoothstep(0.25, 0.9, uLife);

    float alpha = clamp(voidCore * 0.98 + whiteEdge * 0.95 + crimRim * 0.85 + darkHalo + forkMask * 0.8, 0.0, 1.0);
    alpha *= smoothstep(0.0, 0.14, uLife) * endTaper;
    if (alpha < 0.02) discard;

    // Interior of the void tear: pitch-black abyss with crimson/violet cosmic fractures & micro-stars
    float star = smoothstep(0.86, 0.96, starNoise) * voidCore;
    float innerVein = smoothstep(0.72, 0.90, crackle) * voidCore;
    vec3 abyssCol = vec3(0.01, 0.006, 0.022)
      + vec3(0.52, 0.08, 0.92) * innerVein * 0.7
      + vec3(1.0, 0.92, 0.98) * star * 0.95;

    vec3 crimsonCol = mix(vec3(0.88, 0.06, 0.24), vec3(1.0, 0.36, 0.48), smoothstep(0.35, 0.85, crackle));
    vec3 col = mix(vec3(0.06, 0.02, 0.10), crimsonCol, clamp(crimRim * 1.25 + forkMask, 0.0, 1.0));
    col = mix(col, vec3(1.0, 0.98, 1.0), clamp(whiteEdge * 1.35, 0.0, 1.0));
    col = mix(col, abyssCol, voidCore);

    gl_FragColor = vec4(col, alpha);
  }
`;

/**
 * Wide Ground Canyon Fissure Scar (aligned with the cutting plane's horizontal projection!).
 */
const GROUND_TRENCH_FRAG = /* glsl */ `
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
    float endTaper = smoothstep(0.0, 0.10, vUv.x) * (1.0 - smoothstep(0.90, 1.0, vUv.x));
    float jag = (noise2(vec2(vUv.x * 42.0, 3.1)) - 0.5) * 0.16;
    float d = abs(vUv.y - 0.5 + jag);

    float trench  = 1.0 - smoothstep(0.05, 0.22, d);
    float hotSeam = 1.0 - smoothstep(0.01, 0.075, d);
    float scorch  = 1.0 - smoothstep(0.16, 0.48, d);
    float pulse   = 0.8 + 0.2 * sin(uTime * 12.0 + vUv.x * 32.0);
    float fade    = smoothstep(0.0, 0.26, uLife);

    float alpha = clamp(trench * 0.96 + scorch * 0.58, 0.0, 1.0) * endTaper * fade;
    if (alpha < 0.02) discard;

    vec3 soot = vec3(0.03, 0.02, 0.045);
    vec3 crim = vec3(1.0, 0.14, 0.26) * pulse;
    vec3 whiteHot = vec3(1.0, 0.95, 0.96);
    vec3 col = mix(soot, crim, hotSeam * smoothstep(0.12, 0.78, uLife));
    col = mix(col, whiteHot, smoothstep(0.52, 0.92, hotSeam) * smoothstep(0.42, 0.95, uLife));
    gl_FragColor = vec4(col, alpha);
  }
`;

interface ActiveWorldSlash {
  group: THREE.Group;
  voidMat: THREE.ShaderMaterial;
  edgeMat: THREE.ShaderMaterial;
  shockTop: THREE.Mesh;
  shockBot: THREE.Mesh;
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

interface ShardItem {
  mesh: THREE.Mesh;
  vel: THREE.Vector3;
  rotVel: THREE.Vector3;
}

interface ActiveSpatialRift {
  group: THREE.Group;
  riftMats: THREE.ShaderMaterial[];
  groundMats: THREE.ShaderMaterial[];
  shards: ShardItem[];
  sparks: THREE.Points;
  sparkMat: THREE.PointsMaterial;
  sparkVel: Float32Array;
  age: number;
  maxAge: number;
  active: boolean;
}

/**
 * Strict right-handed basis (det = +1):
 * +X = rightAxis (LEFT-TO-RIGHT ALONG THE CUTTING BLADE!)
 * +Y = orthoNormal (PERPENDICULAR TO THE CUTTING PLANE!)
 * +Z = forwardDir (TRAVEL DIRECTION AWAY FROM PLAYER!)
 */
function buildRightHandedBasis(
  forwardDir: THREE.Vector3,
  planeNormal: THREE.Vector3,
  outMat: THREE.Matrix4,
  outQuat: THREE.Quaternion,
  outRight?: THREE.Vector3,
  outNormal?: THREE.Vector3
): void {
  const zAxis = forwardDir.clone().normalize();
  const yApprox = planeNormal.clone().normalize();
  const xAxis = new THREE.Vector3().crossVectors(yApprox, zAxis);
  if (xAxis.lengthSq() < 1e-5) {
    xAxis.set(1, 0, 0);
  } else {
    xAxis.normalize();
  }
  const orthoY = new THREE.Vector3().crossVectors(zAxis, xAxis).normalize();
  outMat.makeBasis(xAxis, orthoY, zAxis);
  outQuat.setFromRotationMatrix(outMat);
  outRight?.copy(xAxis);
  outNormal?.copy(orthoY);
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
  // Wide LEFT-TO-RIGHT (along +X = cutting blade width!) spatial lock hairline so horizontal cuts preview HORIZONTALLY!
  private cutLineDark: THREE.Mesh;
  private cutLineWhite: THREE.Mesh;
  private cutLineCrimson: THREE.Mesh;
  private cursedLightning: THREE.LineSegments;
  private lightningPosAttr: THREE.BufferAttribute;
  private chantTime = 0;

  private activeSlashes: ActiveWorldSlash[] = [];
  private activeRifts: ActiveSpatialRift[] = [];

  private readonly tmpMat = new THREE.Matrix4();
  private readonly tmpQuat = new THREE.Quaternion();
  private readonly sharedShardGeo: THREE.BufferGeometry;

  constructor(scene: THREE.Scene, isMobile = false) {
    this.scene = scene;
    this.isMobile = isMobile;

    // Sharp triangular spatial glass shard geometry shared across all rifts
    const shardVerts = new Float32Array([
      0, 1.35, 0,
      -0.65, -0.85, 0.14,
      0.72, -0.62, -0.14,
    ]);
    this.sharedShardGeo = new THREE.BufferGeometry();
    this.sharedShardGeo.setAttribute('position', new THREE.BufferAttribute(shardVerts, 3));
    this.sharedShardGeo.computeVertexNormals();

    // ------------------------------------------------------------------
    // 3-STAGE SHINJUKU CHANT RITUAL RIG (DRAGON SCALES / RECOIL / TWIN METEORS)
    // ------------------------------------------------------------------
    this.chantGroup = new THREE.Group();
    this.chantGroup.visible = false;

    this.outerSealRing = new THREE.Mesh(
      new THREE.RingGeometry(1.65, 1.95, 52),
      new THREE.MeshBasicMaterial({
        color: 0x07030b,
        transparent: true,
        opacity: 0.92,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    this.chantGroup.add(this.outerSealRing);

    this.midSealRing = new THREE.Mesh(
      new THREE.RingGeometry(1.18, 1.32, 44),
      new THREE.MeshBasicMaterial({
        color: 0xff1a3c,
        transparent: true,
        opacity: 0.94,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    this.chantGroup.add(this.midSealRing);

    this.innerRuneRing = new THREE.Mesh(
      new THREE.RingGeometry(0.72, 0.80, 36),
      new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.96,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    this.chantGroup.add(this.innerRuneRing);

    const tickVerts: number[] = [];
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      const r0 = i % 3 === 0 ? 1.08 : 1.38;
      const r1 = i % 3 === 0 ? 2.15 : 1.88;
      tickVerts.push(Math.cos(a) * r0, Math.sin(a) * r0, 0, Math.cos(a) * r1, Math.sin(a) * r1, 0);
    }
    const tickGeo = new THREE.BufferGeometry();
    tickGeo.setAttribute('position', new THREE.Float32BufferAttribute(tickVerts, 3));
    this.sealTicks = new THREE.LineSegments(
      tickGeo,
      new THREE.LineBasicMaterial({ color: 0xff2246, transparent: true, opacity: 0.9 })
    );
    this.chantGroup.add(this.sealTicks);

    // TWIN METEORS (番の流星) — Two pitch-black core stars with blazing white/crimson/violet halos
    const buildMeteor = (haloColor: number): THREE.Group => {
      const g = new THREE.Group();
      const core = new THREE.Mesh(
        new THREE.SphereGeometry(0.24, 14, 12),
        new THREE.MeshBasicMaterial({ color: 0x050208 })
      );
      const rim = new THREE.Mesh(
        new THREE.SphereGeometry(0.38, 14, 12),
        new THREE.MeshBasicMaterial({
          color: haloColor,
          transparent: true,
          opacity: 0.86,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      );
      const flare = new THREE.Mesh(
        new THREE.RingGeometry(0.34, 0.62, 20),
        new THREE.MeshBasicMaterial({
          color: 0xffffff,
          transparent: true,
          opacity: 0.92,
          side: THREE.DoubleSide,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      );
      g.add(core, rim, flare);
      return g;
    };
    this.meteorA = buildMeteor(0xff183c);
    this.meteorB = buildMeteor(0x9a52ff);
    this.chantGroup.add(this.meteorA, this.meteorB);

    // WIDE LEFT-TO-RIGHT CUTTING PLANE LOCK LINE (along +X = rightAxis, facing the viewer!)
    // So when the cut is HORIZONTAL, this preview line stretches HORIZONTALLY across the screen!
    this.cutLineDark = new THREE.Mesh(
      new THREE.PlaneGeometry(36, 0.24),
      new THREE.MeshBasicMaterial({
        color: 0x06020a,
        transparent: true,
        opacity: 0.92,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    this.cutLineCrimson = new THREE.Mesh(
      new THREE.PlaneGeometry(34, 0.14),
      new THREE.MeshBasicMaterial({
        color: 0xff183c,
        transparent: true,
        opacity: 0.9,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    this.cutLineCrimson.position.z = 0.02;
    this.cutLineWhite = new THREE.Mesh(
      new THREE.PlaneGeometry(32, 0.06),
      new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.98,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    this.cutLineWhite.position.z = 0.04;
    this.chantGroup.add(this.cutLineDark, this.cutLineCrimson, this.cutLineWhite);

    // Black-Red Cursed Lightning Arcs crackling along the cutting axis
    const arcSegs = 32;
    const arcPositions = new Float32Array(arcSegs * 2 * 3);
    const arcGeo = new THREE.BufferGeometry();
    this.lightningPosAttr = new THREE.BufferAttribute(arcPositions, 3);
    arcGeo.setAttribute('position', this.lightningPosAttr);
    this.cursedLightning = new THREE.LineSegments(
      arcGeo,
      new THREE.LineBasicMaterial({ color: 0xff1e44, transparent: true, opacity: 0.94 })
    );
    this.chantGroup.add(this.cursedLightning);

    this.scene.add(this.chantGroup);
  }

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

    buildRightHandedBasis(forwardDir, planeNormal, this.tmpMat, this.tmpQuat);
    this.chantGroup.position.copy(anchorPos);
    this.chantGroup.quaternion.copy(this.tmpQuat);

    const baseScale = isFirstPerson ? 0.58 : 1.12;
    const introPop = THREE.MathUtils.smoothstep(p, 0, 0.12);
    const snapCompress = p > 0.86 ? 1.0 - ((p - 0.86) / 0.14) * 0.25 : 1.0;
    this.chantGroup.scale.setScalar(baseScale * (0.45 + 0.55 * introPop) * snapCompress);

    const spinRate = 2.0 + p * 9.5;
    this.outerSealRing.rotation.z += dt * spinRate;
    this.midSealRing.rotation.z -= dt * spinRate * 1.5;
    this.innerRuneRing.rotation.z += dt * spinRate * 2.2;
    this.sealTicks.rotation.z = this.outerSealRing.rotation.z * 0.65;

    // Stage 2 (Recoil) & Stage 3 (Twin Meteors): WIDE HORIZONTAL/DIAGONAL CUTTING AXIS LOCKS IN!
    const lineReveal = THREE.MathUtils.smoothstep(p, 0.22, 0.58);
    this.cutLineDark.visible = lineReveal > 0.01;
    this.cutLineCrimson.visible = lineReveal > 0.01;
    this.cutLineWhite.visible = lineReveal > 0.01;
    if (lineReveal > 0.01) {
      const pulseY = 0.85 + Math.sin(this.chantTime * 48) * 0.22 + (p > 0.64 ? 0.65 : 0);
      this.cutLineDark.scale.set(lineReveal, pulseY * 1.25, 1);
      this.cutLineCrimson.scale.set(lineReveal, pulseY * 1.1, 1);
      this.cutLineWhite.scale.set(lineReveal, pulseY, 1);
    }

    // Stage 3 (Twin Meteors): Dual stars streak in from left (-X) and right (+X) along the exact cut axis!
    const meteorVis = p >= 0.42;
    this.meteorA.visible = meteorVis;
    this.meteorB.visible = meteorVis;
    if (meteorVis) {
      const mT = THREE.MathUtils.clamp((p - 0.42) / 0.58, 0, 1);
      const sepX = THREE.MathUtils.lerp(4.2, 0.14, mT * mT);
      const wobbleY = Math.sin(mT * Math.PI * 6.0) * (1.0 - mT) * 0.72;
      const zPush = THREE.MathUtils.lerp(-0.25, 0.5, mT);

      this.meteorA.position.set(-sepX, wobbleY, zPush);
      this.meteorB.position.set(sepX, -wobbleY, zPush);
      const mScale = 0.75 + mT * 0.95;
      this.meteorA.scale.setScalar(mScale);
      this.meteorB.scale.setScalar(mScale);
    }

    // Crackling Cursed Lightning arcing horizontally along the exact cutting blade axis (+X)!
    const arr = this.lightningPosAttr.array as Float32Array;
    const segs = arr.length / 6;
    const spanX = 1.6 + p * 6.8;
    for (let i = 0; i < segs; i++) {
      const x0 = (Math.random() - 0.5) * 2 * spanX;
      const x1 = x0 + (Math.random() - 0.5) * 2.4;
      const y0 = (Math.random() - 0.5) * (0.65 + (1.0 - p) * 1.4);
      const y1 = (Math.random() - 0.5) * (0.45 + (1.0 - p) * 1.1);
      const z0 = (Math.random() - 0.5) * 0.45;
      const z1 = z0 + (Math.random() - 0.5) * 0.6;
      arr[i * 6 + 0] = x0;
      arr[i * 6 + 1] = y0;
      arr[i * 6 + 2] = z0;
      arr[i * 6 + 3] = x1;
      arr[i * 6 + 4] = y1;
      arr[i * 6 + 5] = z1;
    }
    this.lightningPosAttr.needsUpdate = true;
  }

  /**
   * Unleashes World-Cutting Slash v2:
   * 1. Supersonic 260m-wide Void Crescent flying along +Z (leading razor arc forward!)
   * 2. Multi-Depth HORIZONTAL/DIAGONAL Sky-Bisecting Spatial Rifts aligned STRICTLY with +X (rightAxis)!
   *    -> Horizontal cut = HORIZONTAL pitch-black sky tear! Diagonal cut = DIAGONAL sky tear!
   * 3. 3D Shattered Spatial Void Glass Shards erupting off the cut plane in zero-G!
   * 4. Ground Canyon Scar aligned strictly parallel to the cutting plane!
   */
  public spawnWorldCuttingSlash(
    origin: THREE.Vector3,
    direction: THREE.Vector3,
    planeNormal: THREE.Vector3,
    slicePoints: THREE.Vector3[] = []
  ): void {
    const dir = direction.clone().normalize();
    const rightAxis = new THREE.Vector3();
    const orthoNorm = new THREE.Vector3();
    buildRightHandedBasis(dir, planeNormal, this.tmpMat, this.tmpQuat, rightAxis, orthoNorm);

    // ------------------------------------------------------------------
    // 1. SUPERSONIC 260m-WIDE WORLD-BISECTING VOID CRESCENT
    // ------------------------------------------------------------------
    const slashGroup = new THREE.Group();
    slashGroup.position.copy(origin).addScaledVector(dir, 8);
    slashGroup.quaternion.copy(this.tmpQuat);

    // PlaneGeometry(width along +X = 260m, depth along +Z = 115m).
    // rotateX(+PI/2) places vUv.y=1 (leading razor arc) strictly at +Z (FORWARD)!
    const sheetGeo = new THREE.PlaneGeometry(260, 115, 1, 1);
    sheetGeo.rotateX(Math.PI * 0.5);

    const voidMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uLife: { value: 1.0 },
        uPass: { value: 0.0 },
      },
      vertexShader: STD_VERT,
      fragmentShader: VOID_CRESCENT_FRAG,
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
      vertexShader: STD_VERT,
      fragmentShader: VOID_CRESCENT_FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
    });

    const voidMain = new THREE.Mesh(sheetGeo, voidMat);
    // Slight vertical-angle thickness wings so even edge-on views read as a thick, terrifying horizontal slash!
    const wingUp = new THREE.Mesh(sheetGeo, voidMat);
    wingUp.rotation.x = 0.08;
    const wingDn = new THREE.Mesh(sheetGeo, voidMat);
    wingDn.rotation.x = -0.08;

    const edgeMain = new THREE.Mesh(sheetGeo, edgeMat);
    edgeMain.position.y = 0.25;
    const edgeSub = new THREE.Mesh(sheetGeo, edgeMat);
    edgeSub.position.y = -0.25;

    // Twin tectonic air-pressure arcs parting perpendicular (+Y / -Y) away from the horizontal cut!
    const shockGeo = new THREE.PlaneGeometry(240, 12);
    const shockMatTop = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.78,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const shockMatBot = shockMatTop.clone();
    const shockTop = new THREE.Mesh(shockGeo, shockMatTop);
    shockTop.position.set(0, 4.0, 24);
    const shockBot = new THREE.Mesh(shockGeo, shockMatBot);
    shockBot.position.set(0, -4.0, 24);

    slashGroup.add(voidMain, wingUp, wingDn, edgeMain, edgeSub, shockTop, shockBot);
    this.scene.add(slashGroup);

    this.activeSlashes.push({
      group: slashGroup,
      voidMat,
      edgeMat,
      shockTop,
      shockBot,
      origin: origin.clone(),
      direction: dir,
      rightAxis: rightAxis.clone(),
      planeNormal: orthoNorm.clone(),
      speed: 1120,
      maxDist: 720,
      traveled: 0,
      age: 0,
      maxAge: 0.82,
      active: true,
    });

    // ------------------------------------------------------------------
    // 2. SKY-BISECTING HORIZONTAL/DIAGONAL SPATIAL RIFTS + GLASS SHARDS + GROUND SCARS
    // ------------------------------------------------------------------
    this.spawnSkySpatialRifts(origin, dir, rightAxis, orthoNorm, slicePoints);
  }

  private spawnSkySpatialRifts(
    origin: THREE.Vector3,
    dir: THREE.Vector3,
    rightAxis: THREE.Vector3,
    planeNormal: THREE.Vector3,
    slicePoints: THREE.Vector3[]
  ): void {
    const riftGroup = new THREE.Group();
    const riftMats: THREE.ShaderMaterial[] = [];
    const groundMats: THREE.ShaderMaterial[] = [];

    // Helper: creates a WIDE tear billboard strictly aligned along +X (rightAxis = blade width)
    // and +Y (planeNormal = opening thickness), facing back toward the viewer along -Z!
    // Result: Horizontal cut -> 100% HORIZONTAL tear across the entire sky!
    //         Diagonal cut   -> 100% DIAGONAL tear matching the blade & monolith slice!
    const addTransverseRift = (
      centerPos: THREE.Vector3,
      width: number,
      thickness: number,
      seed: number
    ) => {
      const mat = new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: 0 },
          uLife: { value: 1.0 },
          uSeed: { value: seed },
        },
        vertexShader: STD_VERT,
        fragmentShader: SKY_RIFT_FRAG,
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
      });
      riftMats.push(mat);

      const anchor = new THREE.Group();
      anchor.position.copy(centerPos);
      buildRightHandedBasis(dir, planeNormal, this.tmpMat, this.tmpQuat);
      anchor.quaternion.copy(this.tmpQuat);

      // Primary sky-facing transverse curtain (XY plane: width along +X, opening gap along +Y!)
      const planeXY = new THREE.PlaneGeometry(width, thickness);
      const mFront = new THREE.Mesh(planeXY, mat);
      // Secondary slightly pitched twin plane so even when flying high above/below, the tear has bold 3D volume!
      const mTilt = new THREE.Mesh(planeXY, mat);
      mTilt.rotation.x = Math.PI * 0.32;

      anchor.add(mFront, mTilt);
      riftGroup.add(anchor);
    };

    // Place 3 layered sky-bisecting tears along the cut corridor (foreground, midground, colossal horizon!)
    // so from 1st-person OR 3rd-person you see the ENTIRE WORLD sliced cleanly across the blade's exact angle!
    addTransverseRift(origin.clone().addScaledVector(dir, 36), 145, 11.5, 1.7);
    addTransverseRift(origin.clone().addScaledVector(dir, 118), 290, 21.0, 5.3);
    addTransverseRift(origin.clone().addScaledVector(dir, 260), 460, 34.0, 11.9);

    // Extra pinpoint tears right across sliced monoliths or Boss impact locations!
    const extraSlices = slicePoints.slice(0, this.isMobile ? 2 : 4);
    for (let i = 0; i < extraSlices.length; i++) {
      addTransverseRift(extraSlices[i], 96, 10.5, 19.4 + i * 7.1);
    }

    // ------------------------------------------------------------------
    // WIDE TRANSVERSE GROUND CANYON SCARS (aligned parallel to the cut's horizontal width!)
    // ------------------------------------------------------------------
    const horizRight = new THREE.Vector3(rightAxis.x, 0, rightAxis.z);
    const horizFwd = new THREE.Vector3(dir.x, 0, dir.z);
    if (horizRight.lengthSq() > 0.04 && horizFwd.lengthSq() > 0.04) {
      horizRight.normalize();
      horizFwd.normalize();
      const rotY = Math.atan2(-horizRight.z, horizRight.x);

      const scarDistances = [42, 125, 240];
      for (const d of scarDistances) {
        const scarLen = d * 1.45 + 90;
        const scarWidth = 9.5 + d * 0.045;
        const gMat = new THREE.ShaderMaterial({
          uniforms: {
            uTime: { value: 0 },
            uLife: { value: 1.0 },
          },
          vertexShader: STD_VERT,
          fragmentShader: GROUND_TRENCH_FRAG,
          transparent: true,
          depthWrite: false,
        });
        groundMats.push(gMat);

        const gGeo = new THREE.PlaneGeometry(scarLen, scarWidth);
        gGeo.rotateX(-Math.PI * 0.5);
        const gMesh = new THREE.Mesh(gGeo, gMat);
        gMesh.position.set(
          origin.x + horizFwd.x * d,
          0.25,
          origin.z + horizFwd.z * d
        );
        gMesh.rotation.y = rotY;
        riftGroup.add(gMesh);
      }
    }

    // ------------------------------------------------------------------
    // 3D SHATTERED SPATIAL VOID GLASS SHARDS erupting perpendicular to the cut!
    // ------------------------------------------------------------------
    const shardCount = this.isMobile ? 28 : 56;
    const shards: ShardItem[] = [];
    for (let i = 0; i < shardCount; i++) {
      const isCrimson = i % 3 === 0;
      const isWhite = i % 5 === 0;
      const mat = new THREE.MeshBasicMaterial({
        color: isWhite ? 0xffffff : isCrimson ? 0xff1a3c : 0x08040e,
        transparent: true,
        opacity: 0.94,
        side: THREE.DoubleSide,
      });
      const mesh = new THREE.Mesh(this.sharedShardGeo, mat);

      // Spawn scattered along the horizontal blade width at foreground & midground depths
      const depth = 24 + Math.random() * 145;
      const lat = (Math.random() - 0.5) * (depth * 1.6 + 38);
      const pos = origin
        .clone()
        .addScaledVector(dir, depth)
        .addScaledVector(rightAxis, lat)
        .addScaledVector(planeNormal, (Math.random() - 0.5) * 4);
      pos.y = Math.max(1.2, pos.y);
      mesh.position.copy(pos);
      mesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);
      const sc = 1.1 + Math.random() * 3.1;
      mesh.scale.set(sc, sc * (1.2 + Math.random() * 0.9), sc);

      const side = Math.random() < 0.5 ? -1 : 1;
      const vel = planeNormal
        .clone()
        .multiplyScalar(side * (12 + Math.random() * 34))
        .addScaledVector(rightAxis, (Math.random() - 0.5) * 16)
        .addScaledVector(dir, 6 + Math.random() * 18);
      const rotVel = new THREE.Vector3(
        (Math.random() - 0.5) * 9,
        (Math.random() - 0.5) * 9,
        (Math.random() - 0.5) * 9
      );

      riftGroup.add(mesh);
      shards.push({ mesh, vel, rotVel });
    }

    // ------------------------------------------------------------------
    // HIGH-CONTRAST VOID ASH & CRIMSON SPARKS along the horizontal cut line
    // ------------------------------------------------------------------
    const sparkCount = this.isMobile ? 90 : 180;
    const positions = new Float32Array(sparkCount * 3);
    const velocities = new Float32Array(sparkCount * 3);
    const colors = new Float32Array(sparkCount * 3);

    for (let i = 0; i < sparkCount; i++) {
      let basePt: THREE.Vector3;
      if (slicePoints.length > 0 && i < sparkCount * 0.28) {
        const sp = slicePoints[i % slicePoints.length];
        basePt = sp.clone().addScaledVector(rightAxis, (Math.random() - 0.5) * 44);
      } else {
        const depth = 22 + Math.random() * 220;
        const lat = (Math.random() - 0.5) * (depth * 1.55 + 48);
        basePt = origin
          .clone()
          .addScaledVector(dir, depth)
          .addScaledVector(rightAxis, lat)
          .addScaledVector(planeNormal, (Math.random() - 0.5) * 5);
      }
      positions[i * 3 + 0] = basePt.x;
      positions[i * 3 + 1] = Math.max(0.8, basePt.y);
      positions[i * 3 + 2] = basePt.z;

      const side = Math.random() < 0.5 ? -1 : 1;
      const drift = planeNormal
        .clone()
        .multiplyScalar(side * (8 + Math.random() * 28))
        .addScaledVector(rightAxis, (Math.random() - 0.5) * 18);
      drift.y += 2 + Math.random() * 10;
      velocities[i * 3 + 0] = drift.x;
      velocities[i * 3 + 1] = drift.y;
      velocities[i * 3 + 2] = drift.z;

      const r = Math.random();
      if (r < 0.34) {
        colors[i * 3 + 0] = 0.03;
        colors[i * 3 + 1] = 0.015;
        colors[i * 3 + 2] = 0.05;
      } else if (r < 0.72) {
        colors[i * 3 + 0] = 1.0;
        colors[i * 3 + 1] = 0.12;
        colors[i * 3 + 2] = 0.28;
      } else {
        colors[i * 3 + 0] = 1.0;
        colors[i * 3 + 1] = 0.97;
        colors[i * 3 + 2] = 1.0;
      }
    }

    const sparkGeo = new THREE.BufferGeometry();
    sparkGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    sparkGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const sparkMat = new THREE.PointsMaterial({
      size: this.isMobile ? 2.8 : 3.5,
      vertexColors: true,
      transparent: true,
      opacity: 0.96,
      depthWrite: false,
    });
    const sparks = new THREE.Points(sparkGeo, sparkMat);
    riftGroup.add(sparks);

    this.scene.add(riftGroup);

    this.activeRifts.push({
      group: riftGroup,
      riftMats,
      groundMats,
      shards,
      sparks,
      sparkMat,
      sparkVel: velocities,
      age: 0,
      maxAge: 3.8,
      active: true,
    });
  }

  public update(dt: number): void {
    // 1. Update supersonic World-Bisecting Void Crescents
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
      s.group.position.copy(s.origin).addScaledVector(s.direction, 8 + s.traveled);

      const widthGrow = 1.0 + t * 1.25;
      s.group.scale.set(widthGrow, 1.0, 1.0 + t * 0.55);

      const life = 1.0 - t;
      s.voidMat.uniforms.uTime.value = s.age;
      s.voidMat.uniforms.uLife.value = life;
      s.edgeMat.uniforms.uTime.value = s.age;
      s.edgeMat.uniforms.uLife.value = life;

      // Twin tectonic pressure walls split upward (+Y) and downward (-Y) away from the horizontal cut!
      const partDist = 4.0 + t * 58;
      s.shockTop.position.y = partDist;
      s.shockBot.position.y = -partDist;
      s.shockTop.scale.set(1 + t * 1.6, 1 + t * 1.8, 1);
      s.shockBot.scale.set(1 + t * 1.6, 1 + t * 1.8, 1);
      (s.shockTop.material as THREE.MeshBasicMaterial).opacity = (1.0 - t) * 0.72;
      (s.shockBot.material as THREE.MeshBasicMaterial).opacity = (1.0 - t) * 0.72;
    }

    // 2. Update Lingering Sky Spatial Rifts, 3D Glass Shards & Ground Scars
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
      for (const m of r.riftMats) {
        m.uniforms.uTime.value = r.age;
        m.uniforms.uLife.value = life;
      }
      for (const gm of r.groundMats) {
        gm.uniforms.uTime.value = r.age;
        gm.uniforms.uLife.value = life;
      }

      // Zero-G Spatial Glass Shards drift outward & tumble before dissolving!
      const shardDrag = Math.exp(-1.8 * dt);
      const shardAlpha = THREE.MathUtils.clamp(life * 1.6, 0, 1);
      for (const sh of r.shards) {
        sh.vel.multiplyScalar(shardDrag);
        sh.mesh.position.addScaledVector(sh.vel, dt);
        sh.mesh.rotation.x += sh.rotVel.x * dt;
        sh.mesh.rotation.y += sh.rotVel.y * dt;
        sh.mesh.rotation.z += sh.rotVel.z * dt;
        (sh.mesh.material as THREE.MeshBasicMaterial).opacity = shardAlpha * 0.94;
      }

      const posAttr = r.sparks.geometry.getAttribute('position') as THREE.BufferAttribute;
      const arr = posAttr.array as Float32Array;
      const vel = r.sparkVel;
      const count = arr.length / 3;
      const drag = Math.exp(-1.55 * dt);
      for (let j = 0; j < count; j++) {
        vel[j * 3 + 0] *= drag;
        vel[j * 3 + 1] = vel[j * 3 + 1] * drag + 1.8 * dt;
        vel[j * 3 + 2] *= drag;
        arr[j * 3 + 0] += vel[j * 3 + 0] * dt;
        arr[j * 3 + 1] += vel[j * 3 + 1] * dt;
        arr[j * 3 + 2] += vel[j * 3 + 2] * dt;
      }
      posAttr.needsUpdate = true;
      r.sparkMat.opacity = Math.min(1, life * 1.5);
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
      if (obj instanceof THREE.Mesh) {
        if (obj.geometry !== this.sharedShardGeo) obj.geometry.dispose();
        if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
        else obj.material.dispose();
      } else if (obj instanceof THREE.Points) {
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
