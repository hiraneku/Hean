import * as THREE from 'three';

const STD_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

/**
 * KING OF CURSES — Single Colossal World-Bisecting Void Crescent Shader (v3):
 * - Pass 0 (NormalBlending): Terrifying pitch-black abyssal ink blade with blood-crimson lightning veins
 *   that eclipses bright daylight with unmistakable villain presence!
 * - Pass 1 (AdditiveBlending): Blinding absolute-white razor edge + jagged cursed black-red sparks!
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
      p = p * 2.2 + vec2(4.1, 2.3);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    // vUv.x = across blade width (0..1, center = 0.5), vUv.y = trailing back (0) -> leading razor tip (1)
    float xDist = abs(vUv.x - 0.5) * 2.0;
    float archLead = 1.0 - xDist * xDist * 0.34; // Menacing ultra-wide crescent arc

    float behind = archLead - vUv.y;
    if (behind < 0.0) discard;

    float turb = fbm(vec2(vUv.x * 20.0, vUv.y * 10.0 - uTime * 16.0));
    float crack = fbm(vec2(vUv.x * 52.0 + turb * 1.6, vUv.y * 24.0 - uTime * 26.0));
    float inkTear = noise2(vec2(vUv.x * 78.0, vUv.y * 4.5 - uTime * 14.0));

    float tailLen = (0.82 * (1.0 - xDist * 0.50)) + (turb - 0.5) * 0.16 + (inkTear - 0.5) * 0.09;
    float xFade = 1.0 - smoothstep(0.86, 1.0, xDist);
    float body = (1.0 - smoothstep(tailLen * 0.34, tailLen, behind)) * xFade;
    float razor = (1.0 - smoothstep(0.0, 0.044 + turb * 0.02, behind)) * xFade;
    float bloodBand = (1.0 - smoothstep(0.02, 0.16, behind)) * xFade;
    float lifeFade = smoothstep(0.0, 0.22, uLife);

    if (uPass < 0.5) {
      float alpha = clamp(body * 0.98, 0.0, 1.0) * lifeFade;
      if (alpha < 0.02) discard;

      float vein = smoothstep(0.54, 0.80, crack) * smoothstep(0.02, 0.14, behind);
      float tailFrac = clamp(behind / max(0.08, tailLen), 0.0, 1.0);
      float outerEdge = smoothstep(0.60, 0.95, tailFrac);

      vec3 pitchVoid = vec3(0.008, 0.004, 0.014);
      vec3 bloodCrim = vec3(0.96, 0.04, 0.14);
      vec3 darkWine  = vec3(0.32, 0.01, 0.08);

      vec3 col = mix(pitchVoid, darkWine, outerEdge * 0.65);
      col = mix(col, bloodCrim, vein * 0.95 + bloodBand * 0.38);
      col = mix(col, vec3(1.0, 0.96, 0.97), razor * 0.98);
      gl_FragColor = vec4(col, alpha);
    } else {
      float lightning = smoothstep(0.62, 0.86, crack) * body;
      float energy = clamp(razor * 1.85 + bloodBand * 0.65 + lightning * 0.95, 0.0, 2.0) * lifeFade;
      if (energy < 0.02) discard;

      vec3 cursedRed = vec3(1.0, 0.08, 0.20);
      vec3 whiteHot = vec3(1.0, 0.99, 1.0);
      vec3 col = mix(cursedRed, whiteHot, clamp(razor * 1.3, 0.0, 1.0));
      gl_FragColor = vec4(col * 1.9, clamp(energy, 0.0, 1.0));
    }
  }
`;

/**
 * SINGLE COLOSSAL SKY-BISECTING ABYSSAL RIFT (v3):
 * ONE monumental jagged dimensional wound slicing across the entire horizon along the EXACT cut angle!
 * Pitch-black outer void interior + violent blood-crimson Black-Flash veins + razor-white severed rim!
 */
const SINGLE_SKY_RIFT_FRAG = /* glsl */ `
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

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise2(p);
      p = p * 2.15 + vec2(2.7, 5.1);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    // vUv.x = left-to-right across the entire cut width (0..1)
    // vUv.y = perpendicular opening gap across cut normal (0..1, center = 0.5)
    float endTaper = smoothstep(0.0, 0.11, vUv.x) * (1.0 - smoothstep(0.89, 1.0, vUv.x));
    float centerSwell = 0.42 + 0.58 * pow(1.0 - abs(vUv.x - 0.5) * 2.0, 0.65);

    // Jagged anime reality fracture profile along the SINGLE colossal wound
    float jag1 = (noise2(vec2(vUv.x * 22.0, uTime * 1.4)) - 0.5) * 0.11;
    float jag2 = (noise2(vec2(vUv.x * 76.0, uTime * 7.5)) - 0.5) * 0.038;
    float bolt = fbm(vec2(vUv.x * 68.0 - uTime * 7.0, vUv.y * 16.0));
    float abyssSwirl = fbm(vec2(vUv.x * 34.0 + uTime * 1.8, vUv.y * 12.0 - uTime * 2.6));

    // Snaps wide open immediately, holds menacingly, then slowly stitches shut!
    float openPulse = pow(clamp(uLife, 0.0, 1.0), 0.52);
    float openHalf = (0.018 + 0.34 * openPulse) * endTaper * centerSwell;
    float d = abs(vUv.y - 0.5 + (jag1 + jag2) * openHalf * 1.55);

    float voidCore  = 1.0 - smoothstep(openHalf * 0.44, openHalf * 0.72, d);
    float whiteEdge = (1.0 - smoothstep(openHalf * 0.62, openHalf * 0.90, d)) * (1.0 - voidCore * 0.92);
    float bloodRim  = (1.0 - smoothstep(openHalf * 0.78, openHalf * 1.65, d)) * (1.0 - voidCore * 0.94);
    float dreadHalo = (1.0 - smoothstep(openHalf * 1.15, openHalf * 2.65, d)) * 0.52;

    // Jagged Black-Flash crimson cracks radiating off the main rift rim
    float crackMask = smoothstep(0.76, 0.92, bolt) *
                      (1.0 - smoothstep(openHalf * 0.55, openHalf * 2.8, d)) *
                      smoothstep(0.18, 0.85, uLife);

    float alpha = clamp(voidCore * 0.99 + whiteEdge * 0.96 + bloodRim * 0.88 + dreadHalo + crackMask * 0.9, 0.0, 1.0);
    alpha *= smoothstep(0.0, 0.14, uLife) * endTaper;
    if (alpha < 0.02) discard;

    // Interior of the abyssal wound: absolute black void with pulsing blood-red cursed energy veins & eerie white sparks
    float vein = smoothstep(0.64, 0.86, abyssSwirl) * voidCore;
    float spark = smoothstep(0.84, 0.95, bolt) * voidCore;
    vec3 abyssCol = vec3(0.006, 0.003, 0.012)
      + vec3(0.88, 0.04, 0.16) * vein * 0.85
      + vec3(1.0, 0.92, 0.94) * spark * 1.05;

    vec3 crimsonAura = mix(vec3(0.55, 0.01, 0.08), vec3(1.0, 0.12, 0.24), smoothstep(0.32, 0.85, bolt));
    vec3 col = mix(vec3(0.03, 0.006, 0.018), crimsonAura, clamp(bloodRim * 1.3 + crackMask, 0.0, 1.0));
    col = mix(col, vec3(1.0, 0.98, 0.99), clamp(whiteEdge * 1.45, 0.0, 1.0));
    col = mix(col, abyssCol, voidCore);

    gl_FragColor = vec4(col, alpha);
  }
`;

/**
 * SINGLE Deep Canyon Ground Slash Scar — ONE charred obsidian-blood fissure carved across the arena floor!
 */
const SINGLE_GROUND_SCAR_FRAG = /* glsl */ `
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
    float endTaper = smoothstep(0.0, 0.09, vUv.x) * (1.0 - smoothstep(0.91, 1.0, vUv.x));
    float jag = (noise2(vec2(vUv.x * 38.0, 4.7)) - 0.5) * 0.14;
    float d = abs(vUv.y - 0.5 + jag);

    float trench  = 1.0 - smoothstep(0.04, 0.20, d);
    float hotSeam = 1.0 - smoothstep(0.01, 0.07, d);
    float scorch  = 1.0 - smoothstep(0.16, 0.48, d);
    float pulse   = 0.8 + 0.2 * sin(uTime * 11.0 + vUv.x * 30.0);
    float fade    = smoothstep(0.0, 0.24, uLife);

    float alpha = clamp(trench * 0.97 + scorch * 0.62, 0.0, 1.0) * endTaper * fade;
    if (alpha < 0.02) discard;

    vec3 obsidian = vec3(0.02, 0.01, 0.02);
    vec3 bloodFire = vec3(1.0, 0.08, 0.18) * pulse;
    vec3 whiteCore = vec3(1.0, 0.94, 0.95);
    vec3 col = mix(obsidian, bloodFire, hotSeam * smoothstep(0.10, 0.78, uLife));
    col = mix(col, whiteCore, smoothstep(0.55, 0.94, hotSeam) * smoothstep(0.42, 0.95, uLife));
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
  riftMat: THREE.ShaderMaterial;
  groundMat: THREE.ShaderMaterial | null;
  bossCutMat: THREE.ShaderMaterial | null;
  lightning: THREE.LineSegments;
  lightningAttr: THREE.BufferAttribute;
  riftCenter: THREE.Vector3;
  rightAxis: THREE.Vector3;
  planeNormal: THREE.Vector3;
  riftSpan: number;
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

  // Villain 3-Stage Shinjuku Chant Rig (Dragon Scales -> Recoil -> Twin Meteors)
  private chantGroup: THREE.Group;
  private darkAuraDisc: THREE.Mesh;
  private outerSealRing: THREE.Mesh;
  private midSealRing: THREE.Mesh;
  private innerRuneRing: THREE.Mesh;
  private sealTicks: THREE.LineSegments;
  private meteorA: THREE.Group;
  private meteorB: THREE.Group;
  // ONE razor-thin ominous horizontal/diagonal targeting line cutting across the world!
  private cutLineDark: THREE.Mesh;
  private cutLineCrimson: THREE.Mesh;
  private cutLineWhite: THREE.Mesh;
  private cursedLightning: THREE.LineSegments;
  private lightningPosAttr: THREE.BufferAttribute;
  private blackLightning: THREE.LineSegments;
  private blackLightningPosAttr: THREE.BufferAttribute;
  private chantTime = 0;

  private activeSlashes: ActiveWorldSlash[] = [];
  private activeRifts: ActiveSpatialRift[] = [];

  private readonly tmpMat = new THREE.Matrix4();
  private readonly tmpQuat = new THREE.Quaternion();
  private readonly sharedShardGeo: THREE.BufferGeometry;

  constructor(scene: THREE.Scene, isMobile = false) {
    this.scene = scene;
    this.isMobile = isMobile;

    // Jagged razor spatial shard geometry
    const shardVerts = new Float32Array([
      0, 1.6, 0,
      -0.75, -0.95, 0.16,
      0.85, -0.68, -0.16,
    ]);
    this.sharedShardGeo = new THREE.BufferGeometry();
    this.sharedShardGeo.setAttribute('position', new THREE.BufferAttribute(shardVerts, 3));
    this.sharedShardGeo.computeVertexNormals();

    // ------------------------------------------------------------------
    // KING OF CURSES — 3-STAGE SHINJUKU CHANT RITUAL RIG
    // ------------------------------------------------------------------
    this.chantGroup = new THREE.Group();
    this.chantGroup.visible = false;

    // Pitch-black cursed aura core pulsing behind the seal
    this.darkAuraDisc = new THREE.Mesh(
      new THREE.CircleGeometry(1.45, 36),
      new THREE.MeshBasicMaterial({
        color: 0x050108,
        transparent: true,
        opacity: 0.68,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    this.darkAuraDisc.position.z = -0.08;
    this.chantGroup.add(this.darkAuraDisc);

    this.outerSealRing = new THREE.Mesh(
      new THREE.RingGeometry(1.75, 2.08, 56),
      new THREE.MeshBasicMaterial({
        color: 0x060208,
        transparent: true,
        opacity: 0.95,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    this.chantGroup.add(this.outerSealRing);

    this.midSealRing = new THREE.Mesh(
      new THREE.RingGeometry(1.22, 1.38, 48),
      new THREE.MeshBasicMaterial({
        color: 0xe60c28,
        transparent: true,
        opacity: 0.96,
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
        opacity: 0.98,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    this.chantGroup.add(this.innerRuneRing);

    const tickVerts: number[] = [];
    for (let i = 0; i < 32; i++) {
      const a = (i / 32) * Math.PI * 2;
      const r0 = i % 4 === 0 ? 0.95 : 1.42;
      const r1 = i % 4 === 0 ? 2.38 : 1.98;
      tickVerts.push(Math.cos(a) * r0, Math.sin(a) * r0, 0, Math.cos(a) * r1, Math.sin(a) * r1, 0);
    }
    const tickGeo = new THREE.BufferGeometry();
    tickGeo.setAttribute('position', new THREE.Float32BufferAttribute(tickVerts, 3));
    this.sealTicks = new THREE.LineSegments(
      tickGeo,
      new THREE.LineBasicMaterial({ color: 0xff1434, transparent: true, opacity: 0.94 })
    );
    this.chantGroup.add(this.sealTicks);

    // TWIN METEORS (番の流星) — Two abyssal black-core stars wreathed in crimson & white flames
    const buildMeteor = (haloColor: number): THREE.Group => {
      const g = new THREE.Group();
      const core = new THREE.Mesh(
        new THREE.SphereGeometry(0.28, 16, 12),
        new THREE.MeshBasicMaterial({ color: 0x040107 })
      );
      const rim = new THREE.Mesh(
        new THREE.SphereGeometry(0.44, 16, 12),
        new THREE.MeshBasicMaterial({
          color: haloColor,
          transparent: true,
          opacity: 0.88,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      );
      const flare = new THREE.Mesh(
        new THREE.RingGeometry(0.38, 0.72, 24),
        new THREE.MeshBasicMaterial({
          color: 0xffffff,
          transparent: true,
          opacity: 0.95,
          side: THREE.DoubleSide,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      );
      g.add(core, rim, flare);
      return g;
    };
    this.meteorA = buildMeteor(0xff102e);
    this.meteorB = buildMeteor(0xb81848);
    this.chantGroup.add(this.meteorA, this.meteorB);

    // ONE ominous razor-sharp horizontal/diagonal spatial targeting line (along +X = exact blade width!)
    this.cutLineDark = new THREE.Mesh(
      new THREE.PlaneGeometry(52, 0.28),
      new THREE.MeshBasicMaterial({
        color: 0x050108,
        transparent: true,
        opacity: 0.96,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    this.cutLineCrimson = new THREE.Mesh(
      new THREE.PlaneGeometry(50, 0.16),
      new THREE.MeshBasicMaterial({
        color: 0xff102e,
        transparent: true,
        opacity: 0.94,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    this.cutLineCrimson.position.z = 0.02;
    this.cutLineWhite = new THREE.Mesh(
      new THREE.PlaneGeometry(48, 0.055),
      new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.99,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    this.cutLineWhite.position.z = 0.04;
    this.chantGroup.add(this.cutLineDark, this.cutLineCrimson, this.cutLineWhite);

    // DUAL BLACK-FLASH CURSED LIGHTNING (Pitch-Black Lightning + Blood-Crimson Lightning!)
    const arcSegs = 36;
    const redPos = new Float32Array(arcSegs * 2 * 3);
    const redGeo = new THREE.BufferGeometry();
    this.lightningPosAttr = new THREE.BufferAttribute(redPos, 3);
    redGeo.setAttribute('position', this.lightningPosAttr);
    this.cursedLightning = new THREE.LineSegments(
      redGeo,
      new THREE.LineBasicMaterial({ color: 0xff1232, transparent: true, opacity: 0.96 })
    );

    const blkPos = new Float32Array(arcSegs * 2 * 3);
    const blkGeo = new THREE.BufferGeometry();
    this.blackLightningPosAttr = new THREE.BufferAttribute(blkPos, 3);
    blkGeo.setAttribute('position', this.blackLightningPosAttr);
    this.blackLightning = new THREE.LineSegments(
      blkGeo,
      new THREE.LineBasicMaterial({ color: 0x050108, transparent: true, opacity: 0.96 })
    );
    this.chantGroup.add(this.blackLightning, this.cursedLightning);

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

    const baseScale = isFirstPerson ? 0.56 : 1.15;
    const introPop = THREE.MathUtils.smoothstep(p, 0, 0.12);
    // Final dead-silence crush right before world bisection!
    const crush = p > 0.88 ? 1.0 - ((p - 0.88) / 0.12) * 0.35 : 1.0;
    this.chantGroup.scale.setScalar(baseScale * (0.42 + 0.58 * introPop) * crush);

    (this.darkAuraDisc.material as THREE.MeshBasicMaterial).opacity = 0.35 + p * 0.52;
    const spinRate = 2.2 + p * 11.0;
    this.outerSealRing.rotation.z += dt * spinRate;
    this.midSealRing.rotation.z -= dt * spinRate * 1.6;
    this.innerRuneRing.rotation.z += dt * spinRate * 2.4;
    this.sealTicks.rotation.z = this.outerSealRing.rotation.z * 0.7;

    // Stage 2 (Recoil) -> Stage 3 (Twin Meteors): Razor horizontal/diagonal target line locks tight!
    const lineReveal = THREE.MathUtils.smoothstep(p, 0.20, 0.55);
    this.cutLineDark.visible = lineReveal > 0.01;
    this.cutLineCrimson.visible = lineReveal > 0.01;
    this.cutLineWhite.visible = lineReveal > 0.01;
    if (lineReveal > 0.01) {
      // As p -> 1, the line compresses into an ultra-deadly razor hairline!
      const razorTighten = p > 0.72 ? THREE.MathUtils.lerp(1.4, 0.45, (p - 0.72) / 0.28) : 1.0 + p * 0.5;
      const tremor = 1.0 + Math.sin(this.chantTime * 56) * 0.16;
      this.cutLineDark.scale.set(lineReveal, razorTighten * tremor * 1.35, 1);
      this.cutLineCrimson.scale.set(lineReveal, razorTighten * tremor * 1.15, 1);
      this.cutLineWhite.scale.set(lineReveal, razorTighten * tremor, 1);
    }

    // Stage 3 (Twin Meteors): Dual abyssal stars converge violently along the exact cut axis!
    const meteorVis = p >= 0.44;
    this.meteorA.visible = meteorVis;
    this.meteorB.visible = meteorVis;
    if (meteorVis) {
      const mT = THREE.MathUtils.clamp((p - 0.44) / 0.56, 0, 1);
      const sepX = THREE.MathUtils.lerp(5.2, 0.08, mT * mT);
      const wobbleY = Math.sin(mT * Math.PI * 5.0) * (1.0 - mT) * 0.65;
      const zPush = THREE.MathUtils.lerp(-0.2, 0.55, mT);

      this.meteorA.position.set(-sepX, wobbleY, zPush);
      this.meteorB.position.set(sepX, -wobbleY, zPush);
      const mScale = 0.8 + mT * 1.15;
      this.meteorA.scale.setScalar(mScale);
      this.meteorB.scale.setScalar(mScale);
    }

    // Violent Black-Red Cursed Lightning crackling along the cut axis!
    const updateArcs = (attr: THREE.BufferAttribute, jitterY: number) => {
      const arr = attr.array as Float32Array;
      const segs = arr.length / 6;
      const spanX = 1.8 + p * 8.5;
      for (let i = 0; i < segs; i++) {
        const x0 = (Math.random() - 0.5) * 2 * spanX;
        const x1 = x0 + (Math.random() - 0.5) * 2.8;
        const y0 = (Math.random() - 0.5) * (jitterY + (1.0 - p) * 1.6);
        const y1 = (Math.random() - 0.5) * (jitterY * 0.8 + (1.0 - p) * 1.2);
        const z0 = (Math.random() - 0.5) * 0.5;
        const z1 = z0 + (Math.random() - 0.5) * 0.65;
        arr[i * 6 + 0] = x0;
        arr[i * 6 + 1] = y0;
        arr[i * 6 + 2] = z0;
        arr[i * 6 + 3] = x1;
        arr[i * 6 + 4] = y1;
        arr[i * 6 + 5] = z1;
      }
      attr.needsUpdate = true;
    };
    updateArcs(this.lightningPosAttr, 0.55);
    updateArcs(this.blackLightningPosAttr, 0.72);
  }

  /**
   * Unleashes KING OF CURSES — WORLD-CUTTING SLASH (v3):
   * - ONE colossal 420m Abyssal Void Crescent tearing through the entire battlefield at 1,650 m/s!
   * - ONE SINGLE monumental Sky-Bisecting Horizon Rift (NO 3 stacked lines!) strictly matching the cut angle!
   * - ONE SINGLE carved Ground Canyon Scar + live Black-Flash lightning crackling across the open sky wound!
   * - Optional pinpoint Boss Bisection Scar directly across the Boss's severed position!
   */
  public spawnWorldCuttingSlash(
    origin: THREE.Vector3,
    direction: THREE.Vector3,
    planeNormal: THREE.Vector3,
    slicePoints: THREE.Vector3[] = [],
    bossHitPos?: THREE.Vector3 | null
  ): void {
    const dir = direction.clone().normalize();
    const rightAxis = new THREE.Vector3();
    const orthoNorm = new THREE.Vector3();
    buildRightHandedBasis(dir, planeNormal, this.tmpMat, this.tmpQuat, rightAxis, orthoNorm);

    // ------------------------------------------------------------------
    // 1. ONE COLOSSAL 420m-WIDE ABYSSAL VOID CRESCENT (1,650 m/s!)
    // ------------------------------------------------------------------
    const slashGroup = new THREE.Group();
    slashGroup.position.copy(origin).addScaledVector(dir, 10);
    slashGroup.quaternion.copy(this.tmpQuat);

    // Width (+X) = 420m, Depth (+Z) = 160m; rotateX(+PI/2) aims leading razor arc strictly +Z (FORWARD)!
    const sheetGeo = new THREE.PlaneGeometry(420, 160, 1, 1);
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
    const wingUp = new THREE.Mesh(sheetGeo, voidMat);
    wingUp.rotation.x = 0.065;
    const wingDn = new THREE.Mesh(sheetGeo, voidMat);
    wingDn.rotation.x = -0.065;
    const edgeMain = new THREE.Mesh(sheetGeo, edgeMat);
    edgeMain.position.y = 0.3;
    const edgeSub = new THREE.Mesh(sheetGeo, edgeMat);
    edgeSub.position.y = -0.3;

    // Twin violent air-cleave shock walls splitting upward & downward away from the single cut!
    const shockGeo = new THREE.PlaneGeometry(380, 16);
    const shockMatTop = new THREE.MeshBasicMaterial({
      color: 0xffeef2,
      transparent: true,
      opacity: 0.82,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const shockMatBot = shockMatTop.clone();
    const shockTop = new THREE.Mesh(shockGeo, shockMatTop);
    shockTop.position.set(0, 5.0, 32);
    const shockBot = new THREE.Mesh(shockGeo, shockMatBot);
    shockBot.position.set(0, -5.0, 32);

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
      speed: 1650,
      maxDist: 860,
      traveled: 0,
      age: 0,
      maxAge: 0.72,
      active: true,
    });

    // ------------------------------------------------------------------
    // 2. ONE SINGLE COLOSSAL HORIZON SKY-BISECTING RIFT (NO 3 STACKED LINES!)
    // ------------------------------------------------------------------
    this.spawnSingleAbyssalRift(origin, dir, rightAxis, orthoNorm, slicePoints, bossHitPos ?? null);
  }

  private spawnSingleAbyssalRift(
    origin: THREE.Vector3,
    dir: THREE.Vector3,
    rightAxis: THREE.Vector3,
    planeNormal: THREE.Vector3,
    slicePoints: THREE.Vector3[],
    bossHitPos: THREE.Vector3 | null
  ): void {
    const riftGroup = new THREE.Group();

    // Place ONE monumental horizon-spanning spatial wound ahead of the player so it slices the ENTIRE sky in half!
    const riftDist = 210;
    const riftCenter = origin.clone().addScaledVector(dir, riftDist);
    const riftSpan = 640;
    const riftHeight = 46;

    const riftMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uLife: { value: 1.0 },
      },
      vertexShader: STD_VERT,
      fragmentShader: SINGLE_SKY_RIFT_FRAG,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
    });

    const riftAnchor = new THREE.Group();
    riftAnchor.position.copy(riftCenter);
    buildRightHandedBasis(dir, planeNormal, this.tmpMat, this.tmpQuat);
    riftAnchor.quaternion.copy(this.tmpQuat);

    // Strictly ONE unified tear plane aligned with +X (blade width) & +Y (opening gap)!
    const riftMesh = new THREE.Mesh(new THREE.PlaneGeometry(riftSpan, riftHeight), riftMat);
    riftAnchor.add(riftMesh);
    riftGroup.add(riftAnchor);

    // Optional pinpoint crimson-black bisection scar across the Boss's exact severed location (only if Boss hit!)
    let bossCutMat: THREE.ShaderMaterial | null = null;
    if (bossHitPos) {
      bossCutMat = riftMat.clone();
      const bossAnchor = new THREE.Group();
      bossAnchor.position.copy(bossHitPos);
      bossAnchor.quaternion.copy(this.tmpQuat);
      const bossMesh = new THREE.Mesh(new THREE.PlaneGeometry(62, 10.5), bossCutMat);
      bossAnchor.add(bossMesh);
      riftGroup.add(bossAnchor);
    }

    // ONE SINGLE colossal charred canyon trench etched across the arena floor!
    let groundMat: THREE.ShaderMaterial | null = null;
    const horizRight = new THREE.Vector3(rightAxis.x, 0, rightAxis.z);
    const horizFwd = new THREE.Vector3(dir.x, 0, dir.z);
    if (horizRight.lengthSq() > 0.04 && horizFwd.lengthSq() > 0.04) {
      horizRight.normalize();
      horizFwd.normalize();
      groundMat = new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: 0 },
          uLife: { value: 1.0 },
        },
        vertexShader: STD_VERT,
        fragmentShader: SINGLE_GROUND_SCAR_FRAG,
        transparent: true,
        depthWrite: false,
      });
      const gGeo = new THREE.PlaneGeometry(520, 18);
      gGeo.rotateX(-Math.PI * 0.5);
      const gMesh = new THREE.Mesh(gGeo, groundMat);
      gMesh.position.set(origin.x + horizFwd.x * 135, 0.26, origin.z + horizFwd.z * 135);
      gMesh.rotation.y = Math.atan2(-horizRight.z, horizRight.x);
      riftGroup.add(gMesh);
    }

    // LIVE BLACK-RED CURSED LIGHTNING crackling violently across the SINGLE open sky rift!
    const boltSegs = this.isMobile ? 28 : 54;
    const boltPositions = new Float32Array(boltSegs * 2 * 3);
    const boltGeo = new THREE.BufferGeometry();
    const lightningAttr = new THREE.BufferAttribute(boltPositions, 3);
    boltGeo.setAttribute('position', lightningAttr);
    const lightning = new THREE.LineSegments(
      boltGeo,
      new THREE.LineBasicMaterial({
        color: 0xff1434,
        transparent: true,
        opacity: 0.96,
      })
    );
    riftGroup.add(lightning);

    // 3D SHATTERED VOID GLASS SHARDS bursting violently out of the single cut plane!
    const shardCount = this.isMobile ? 34 : 68;
    const shards: ShardItem[] = [];
    for (let i = 0; i < shardCount; i++) {
      const isCrimson = i % 3 === 0;
      const isWhite = i % 6 === 0;
      const mat = new THREE.MeshBasicMaterial({
        color: isWhite ? 0xffffff : isCrimson ? 0xff102e : 0x06020a,
        transparent: true,
        opacity: 0.96,
        side: THREE.DoubleSide,
      });
      const mesh = new THREE.Mesh(this.sharedShardGeo, mat);

      const depth = 35 + Math.random() * 190;
      const lat = (Math.random() - 0.5) * (depth * 1.9 + 55);
      const pos = origin
        .clone()
        .addScaledVector(dir, depth)
        .addScaledVector(rightAxis, lat)
        .addScaledVector(planeNormal, (Math.random() - 0.5) * 5);
      pos.y = Math.max(1.4, pos.y);
      mesh.position.copy(pos);
      mesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);
      const sc = 1.4 + Math.random() * 3.8;
      mesh.scale.set(sc, sc * (1.25 + Math.random() * 0.95), sc);

      const side = Math.random() < 0.5 ? -1 : 1;
      const vel = planeNormal
        .clone()
        .multiplyScalar(side * (16 + Math.random() * 44))
        .addScaledVector(rightAxis, (Math.random() - 0.5) * 20)
        .addScaledVector(dir, 8 + Math.random() * 24);
      const rotVel = new THREE.Vector3(
        (Math.random() - 0.5) * 11,
        (Math.random() - 0.5) * 11,
        (Math.random() - 0.5) * 11
      );

      riftGroup.add(mesh);
      shards.push({ mesh, vel, rotVel });
    }

    // DREAD ASH & BLOOD-CRIMSON EMBERS erupting from the severed sky & monoliths!
    const sparkCount = this.isMobile ? 110 : 220;
    const positions = new Float32Array(sparkCount * 3);
    const velocities = new Float32Array(sparkCount * 3);
    const colors = new Float32Array(sparkCount * 3);

    for (let i = 0; i < sparkCount; i++) {
      let basePt: THREE.Vector3;
      if (slicePoints.length > 0 && i < sparkCount * 0.3) {
        const sp = slicePoints[i % slicePoints.length];
        basePt = sp.clone().addScaledVector(rightAxis, (Math.random() - 0.5) * 52);
      } else {
        const depth = 28 + Math.random() * 250;
        const lat = (Math.random() - 0.5) * (depth * 1.9 + 64);
        basePt = origin
          .clone()
          .addScaledVector(dir, depth)
          .addScaledVector(rightAxis, lat)
          .addScaledVector(planeNormal, (Math.random() - 0.5) * 6);
      }
      positions[i * 3 + 0] = basePt.x;
      positions[i * 3 + 1] = Math.max(0.8, basePt.y);
      positions[i * 3 + 2] = basePt.z;

      const side = Math.random() < 0.5 ? -1 : 1;
      const drift = planeNormal
        .clone()
        .multiplyScalar(side * (10 + Math.random() * 34))
        .addScaledVector(rightAxis, (Math.random() - 0.5) * 22);
      drift.y += 2 + Math.random() * 12;
      velocities[i * 3 + 0] = drift.x;
      velocities[i * 3 + 1] = drift.y;
      velocities[i * 3 + 2] = drift.z;

      const r = Math.random();
      if (r < 0.42) {
        // Pitch-black cursed soot
        colors[i * 3 + 0] = 0.02;
        colors[i * 3 + 1] = 0.01;
        colors[i * 3 + 2] = 0.03;
      } else if (r < 0.80) {
        // Deep blood crimson
        colors[i * 3 + 0] = 1.0;
        colors[i * 3 + 1] = 0.06;
        colors[i * 3 + 2] = 0.18;
      } else {
        // Blinding razor white
        colors[i * 3 + 0] = 1.0;
        colors[i * 3 + 1] = 0.96;
        colors[i * 3 + 2] = 0.98;
      }
    }

    const sparkGeo = new THREE.BufferGeometry();
    sparkGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    sparkGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const sparkMat = new THREE.PointsMaterial({
      size: this.isMobile ? 3.2 : 4.0,
      vertexColors: true,
      transparent: true,
      opacity: 0.98,
      depthWrite: false,
    });
    const sparks = new THREE.Points(sparkGeo, sparkMat);
    riftGroup.add(sparks);

    this.scene.add(riftGroup);

    this.activeRifts.push({
      group: riftGroup,
      riftMat,
      groundMat,
      bossCutMat,
      lightning,
      lightningAttr,
      riftCenter,
      rightAxis: rightAxis.clone(),
      planeNormal: planeNormal.clone(),
      riftSpan,
      shards,
      sparks,
      sparkMat,
      sparkVel: velocities,
      age: 0,
      maxAge: 4.4,
      active: true,
    });
  }

  public update(dt: number): void {
    // 1. Update colossal supersonic World-Bisecting Void Crescent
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
      s.group.position.copy(s.origin).addScaledVector(s.direction, 10 + s.traveled);

      const widthGrow = 1.0 + t * 1.45;
      s.group.scale.set(widthGrow, 1.0, 1.0 + t * 0.6);

      const life = 1.0 - t;
      s.voidMat.uniforms.uTime.value = s.age;
      s.voidMat.uniforms.uLife.value = life;
      s.edgeMat.uniforms.uTime.value = s.age;
      s.edgeMat.uniforms.uLife.value = life;

      const partDist = 5.0 + t * 72;
      s.shockTop.position.y = partDist;
      s.shockBot.position.y = -partDist;
      s.shockTop.scale.set(1 + t * 1.9, 1 + t * 2.1, 1);
      s.shockBot.scale.set(1 + t * 1.9, 1 + t * 2.1, 1);
      (s.shockTop.material as THREE.MeshBasicMaterial).opacity = (1.0 - t) * 0.78;
      (s.shockBot.material as THREE.MeshBasicMaterial).opacity = (1.0 - t) * 0.78;
    }

    // 2. Update SINGLE Colossal Sky Rift, Live Cursed Lightning, 3D Void Shards & Ground Scar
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
      r.riftMat.uniforms.uTime.value = r.age;
      r.riftMat.uniforms.uLife.value = life;
      if (r.bossCutMat) {
        r.bossCutMat.uniforms.uTime.value = r.age;
        r.bossCutMat.uniforms.uLife.value = life;
      }
      if (r.groundMat) {
        r.groundMat.uniforms.uTime.value = r.age;
        r.groundMat.uniforms.uLife.value = life;
      }

      // Live flickering crimson lightning arcs jumping across the open sky wound!
      const boltArr = r.lightningAttr.array as Float32Array;
      const segs = boltArr.length / 6;
      const spanHalf = r.riftSpan * 0.42;
      const gapAmp = (4 + 22 * life);
      for (let b = 0; b < segs; b++) {
        const u0 = (Math.random() - 0.5) * 2 * spanHalf;
        const u1 = u0 + (Math.random() - 0.5) * 44;
        const v0 = (Math.random() - 0.5) * gapAmp;
        const v1 = (Math.random() - 0.5) * gapAmp * 1.35;
        boltArr[b * 6 + 0] = r.riftCenter.x + r.rightAxis.x * u0 + r.planeNormal.x * v0;
        boltArr[b * 6 + 1] = r.riftCenter.y + r.rightAxis.y * u0 + r.planeNormal.y * v0;
        boltArr[b * 6 + 2] = r.riftCenter.z + r.rightAxis.z * u0 + r.planeNormal.z * v0;
        boltArr[b * 6 + 3] = r.riftCenter.x + r.rightAxis.x * u1 + r.planeNormal.x * v1;
        boltArr[b * 6 + 4] = r.riftCenter.y + r.rightAxis.y * u1 + r.planeNormal.y * v1;
        boltArr[b * 6 + 5] = r.riftCenter.z + r.rightAxis.z * u1 + r.planeNormal.z * v1;
      }
      r.lightningAttr.needsUpdate = true;
      (r.lightning.material as THREE.LineBasicMaterial).opacity = Math.min(1, life * 1.65);

      const shardDrag = Math.exp(-1.75 * dt);
      const shardAlpha = THREE.MathUtils.clamp(life * 1.55, 0, 1);
      for (const sh of r.shards) {
        sh.vel.multiplyScalar(shardDrag);
        sh.mesh.position.addScaledVector(sh.vel, dt);
        sh.mesh.rotation.x += sh.rotVel.x * dt;
        sh.mesh.rotation.y += sh.rotVel.y * dt;
        sh.mesh.rotation.z += sh.rotVel.z * dt;
        (sh.mesh.material as THREE.MeshBasicMaterial).opacity = shardAlpha * 0.96;
      }

      const posAttr = r.sparks.geometry.getAttribute('position') as THREE.BufferAttribute;
      const arr = posAttr.array as Float32Array;
      const vel = r.sparkVel;
      const count = arr.length / 3;
      const drag = Math.exp(-1.45 * dt);
      for (let j = 0; j < count; j++) {
        vel[j * 3 + 0] *= drag;
        vel[j * 3 + 1] = vel[j * 3 + 1] * drag + 2.1 * dt;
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
      if (obj instanceof THREE.Mesh || obj instanceof THREE.Points || obj instanceof THREE.LineSegments) {
        if (obj.geometry !== this.sharedShardGeo) obj.geometry.dispose();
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
