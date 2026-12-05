import * as THREE from 'three';

const STD_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

/**
 * WORLD-CUTTING SLASH v4 — 5-Tier Movie-Grade Dimensional Guillotine Blade Shader:
 * - Pass 0 (NormalBlending): Sumi-e pitch-black ink void crescent with sharp jagged brush streaks,
 *   glowing crimson-black reality fractures, and razor-white cutting lip — never washes out in Daylight!
 * - Pass 1 (AdditiveBlending): Blinding laser-sharp white-crimson cutting arc + Black-Flash plasma lightning!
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
      p = p * 2.25 + vec2(4.1, 2.3);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    // vUv.x = across blade width (0..1, center = 0.5), vUv.y = trailing back (0) -> leading razor tip (1)
    float xDist = abs(vUv.x - 0.5) * 2.0; // 0 at center, 1 at outer horns
    // Sweeping anime scythe crescent: sharply bowed forward at center, razor-tapered horns at sides!
    float archLead = 1.0 - pow(xDist, 1.75) * 0.44;

    float behind = archLead - vUv.y;
    if (behind < 0.0) discard;

    float turb = fbm(vec2(vUv.x * 24.0, vUv.y * 12.0 - uTime * 22.0));
    float crack = fbm(vec2(vUv.x * 64.0 + turb * 1.8, vUv.y * 28.0 - uTime * 34.0));
    // Sumi-e ink-brush longitudinal slash streaks trailing behind the blade
    float brush = noise2(vec2(vUv.x * 96.0, vUv.y * 3.2 - uTime * 18.0));
    float fineStreak = noise2(vec2(vUv.x * 160.0, vUv.y * 5.0 - uTime * 26.0));

    float tailLen = (0.86 * (1.0 - xDist * 0.52)) + (turb - 0.5) * 0.18 + (brush - 0.5) * 0.14;
    float xFade = 1.0 - smoothstep(0.84, 1.0, xDist);
    float body = (1.0 - smoothstep(tailLen * 0.28, tailLen, behind)) * xFade;
    float streakTail = smoothstep(0.42, 0.85, brush * 0.65 + fineStreak * 0.35) *
                       (1.0 - smoothstep(tailLen * 0.18, tailLen * 1.12, behind)) * xFade;

    float razor = (1.0 - smoothstep(0.0, 0.036 + turb * 0.016, behind)) * xFade;
    float hotLip = (1.0 - smoothstep(0.015, 0.11, behind)) * xFade;
    float centerStar = (1.0 - smoothstep(0.0, 0.18, xDist)) * (1.0 - smoothstep(0.0, 0.14, behind));
    float lifeFade = smoothstep(0.0, 0.20, uLife);

    if (uPass < 0.5) {
      float alpha = clamp(max(body * 0.98, streakTail * 0.85), 0.0, 1.0) * lifeFade;
      if (alpha < 0.02) discard;

      float vein = smoothstep(0.55, 0.80, crack) * smoothstep(0.015, 0.12, behind);
      float tailFrac = clamp(behind / max(0.08, tailLen), 0.0, 1.0);
      float outerSmoke = smoothstep(0.55, 0.95, tailFrac);

      vec3 pitchVoid = vec3(0.005, 0.002, 0.010);
      vec3 darkWine  = vec3(0.28, 0.008, 0.06);
      vec3 bloodCrim = vec3(1.0, 0.04, 0.16);
      vec3 iceWhite  = vec3(1.0, 0.97, 0.99);

      vec3 col = mix(pitchVoid, darkWine, outerSmoke * 0.7);
      col = mix(col, bloodCrim, vein * 0.96 + hotLip * 0.45);
      col = mix(col, iceWhite, clamp(razor * 1.05 + centerStar * 0.85, 0.0, 1.0));
      gl_FragColor = vec4(col, alpha);
    } else {
      float lightning = smoothstep(0.60, 0.84, crack) * max(body, streakTail);
      float energy = clamp(razor * 2.1 + hotLip * 0.75 + lightning * 1.1 + centerStar * 1.4, 0.0, 2.2) * lifeFade;
      if (energy < 0.02) discard;

      vec3 cursedRed = vec3(1.0, 0.06, 0.20);
      vec3 whiteHot  = vec3(1.0, 0.99, 1.0);
      vec3 col = mix(cursedRed, whiteHot, clamp(razor * 1.35 + centerStar * 0.9, 0.0, 1.0));
      gl_FragColor = vec4(col * 2.0, clamp(energy, 0.0, 1.0));
    }
  }
`;

/**
 * SINGLE COLOSSAL HORIZON SKY-BISECTING RIFT (v4 — Shattered Reality Mirror):
 * ONE monumental jagged dimensional tear spanning the far horizon strictly along the cut angle!
 * Shows deep swirling dark-crimson space inside, sharp polygonal glass fractures at the lips,
 * and blazing white-crimson severed borders!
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
    float endTaper = smoothstep(0.0, 0.10, vUv.x) * (1.0 - smoothstep(0.90, 1.0, vUv.x));
    float centerSwell = 0.38 + 0.62 * pow(1.0 - abs(vUv.x - 0.5) * 2.0, 0.6);

    // Sharp crystalline glass-tear zig-zag profile
    float jag1 = (noise2(vec2(vUv.x * 24.0, uTime * 1.1)) - 0.5) * 0.12;
    float jag2 = (noise2(vec2(vUv.x * 84.0, uTime * 6.5)) - 0.5) * 0.042;
    float bolt = fbm(vec2(vUv.x * 74.0 - uTime * 8.0, vUv.y * 18.0));
    float nebula = fbm(vec2(vUv.x * 28.0 + uTime * 1.6, vUv.y * 10.0 - uTime * 2.4));
    float stars = noise2(vec2(vUv.x * 220.0, vUv.y * 64.0));

    float openPulse = pow(clamp(uLife, 0.0, 1.0), 0.50);
    float openHalf = (0.016 + 0.34 * openPulse) * endTaper * centerSwell;
    float d = abs(vUv.y - 0.5 + (jag1 + jag2) * openHalf * 1.6);

    float voidCore  = 1.0 - smoothstep(openHalf * 0.44, openHalf * 0.72, d);
    float whiteEdge = (1.0 - smoothstep(openHalf * 0.62, openHalf * 0.90, d)) * (1.0 - voidCore * 0.92);
    float bloodRim  = (1.0 - smoothstep(openHalf * 0.76, openHalf * 1.72, d)) * (1.0 - voidCore * 0.94);
    float dreadHalo = (1.0 - smoothstep(openHalf * 1.12, openHalf * 2.80, d)) * 0.58;

    // Sharp branching glass-shatter cracks shooting off both lips of the sky rift
    float glassFacet = abs(fract(vUv.x * 38.0 + (vUv.y - 0.5) * 9.0) - 0.5);
    float glassCrack = (1.0 - smoothstep(0.02, 0.08, glassFacet)) *
                       smoothstep(0.52, 0.84, bolt) *
                       (1.0 - smoothstep(openHalf * 0.55, openHalf * 2.9, d)) *
                       smoothstep(0.15, 0.85, uLife);

    float alpha = clamp(voidCore * 0.99 + whiteEdge * 0.97 + bloodRim * 0.90 + dreadHalo + glassCrack * 0.95, 0.0, 1.0);
    alpha *= smoothstep(0.0, 0.12, uLife) * endTaper;
    if (alpha < 0.02) discard;

    // Deep pitch-black cosmic void inside with swirling blood nebula & pinpoint cold stars
    float vein = smoothstep(0.58, 0.84, nebula) * voidCore;
    float starPt = smoothstep(0.88, 0.97, stars) * voidCore;
    vec3 abyssCol = vec3(0.004, 0.002, 0.010)
      + vec3(0.72, 0.02, 0.14) * vein * 0.92
      + vec3(0.32, 0.04, 0.58) * smoothstep(0.70, 0.92, bolt) * voidCore * 0.55
      + vec3(1.0, 0.95, 0.98) * starPt * 1.1;

    vec3 crimsonAura = mix(vec3(0.48, 0.01, 0.06), vec3(1.0, 0.10, 0.22), smoothstep(0.30, 0.84, bolt));
    vec3 col = mix(vec3(0.02, 0.004, 0.014), crimsonAura, clamp(bloodRim * 1.3 + glassCrack * 0.8, 0.0, 1.0));
    col = mix(col, vec3(1.0, 0.98, 0.99), clamp(whiteEdge * 1.5 + glassCrack * 0.65, 0.0, 1.0));
    col = mix(col, abyssCol, voidCore);

    gl_FragColor = vec4(col, alpha);
  }
`;

/**
 * PERMANENT WORLD-CUTTING GROUND CHASM SHADER (v4):
 * Persists FOREVER until Arena Reset!
 * - First ~6 seconds (uHeat: 1 -> 0): blinding white-hot / molten crimson abyssal fissure!
 * - Permanently afterward (uHeat = 0): deep pitch-black obsidian tectonic canyon scar with
 *   jagged fractured edges, charred ground scorch margins, and slow-breathing dark blood embers deep inside!
 */
const PERSISTENT_GROUND_CHASM_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uAge;
  uniform float uSeed;
  uniform float uRevealMode; // 0 = center-outward (transverse hit), 1 = start-to-end (diagonal ray-sweep)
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
      p = p * 2.15 + vec2(3.1, 1.7);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    float fromCenterX = abs(vUv.x - 0.5) * 2.0;
    float capMask = uRevealMode < 0.5
      ? (1.0 - smoothstep(0.90, 1.0, fromCenterX))
      : (smoothstep(0.0, 0.02, vUv.x) * (1.0 - smoothstep(0.94, 1.0, vUv.x)));

    float revealCoord = uRevealMode < 0.5 ? fromCenterX : vUv.x;
    float revealFront = clamp(uAge * 2.4, 0.0, 1.08);
    float revealMask  = 1.0 - smoothstep(revealFront - 0.06, revealFront + 0.02, revealCoord);
    if (revealMask < 0.01) discard;

    // Jagged tectonic canyon wall & branching cracks along the entire scar
    float jag1   = (noise2(vec2(vUv.x * 84.0 + uSeed, 1.9)) - 0.5) * 0.13;
    float jag2   = (noise2(vec2(vUv.x * 260.0 - uSeed, 5.3)) - 0.5) * 0.045;
    float crag   = fbm(vec2(vUv.x * 140.0 + uSeed, vUv.y * 12.0));
    float sideCracks = fbm(vec2(vUv.x * 210.0 - uSeed, vUv.y * 24.0));

    float d = abs(vUv.y - 0.5 + jag1 + jag2);

    // Deep pitch-black canyon abyss core + shattered rock lip + wide charred scorch apron
    float chasmCore  = 1.0 - smoothstep(0.055, 0.145 + crag * 0.04, d);
    float innerFloor = 1.0 - smoothstep(0.012, 0.068, d);
    float rockRim    = (1.0 - smoothstep(0.12, 0.24, d)) * (1.0 - chasmCore * 0.85);
    float scorchBand = (1.0 - smoothstep(0.18, 0.48, d)) * (0.52 + 0.48 * crag);
    float branchCrack = smoothstep(0.68, 0.88, sideCracks) * (1.0 - smoothstep(0.10, 0.44, d));

    float alpha = clamp(chasmCore * 0.99 + rockRim * 0.92 + scorchBand * 0.72 + branchCrack * 0.85, 0.0, 1.0);
    alpha *= capMask * revealMask;
    if (alpha < 0.02) discard;

    // Cooling curve: fierce white-crimson molten heat at uAge=0 -> cools over 6.5s to permanent smoldering dark chasm!
    float heat = exp(-uAge * 0.34);
    float emberPulse = 0.65 + 0.35 * sin(uTime * 2.8 + vUv.x * 65.0 + uSeed);
    float permanentEmber = (0.28 + 0.72 * heat) * emberPulse;

    vec3 deepAbyss   = vec3(0.008, 0.004, 0.012);
    vec3 charredRock = vec3(0.065, 0.055, 0.072);
    vec3 rimHighlight = vec3(0.18, 0.14, 0.16);
    vec3 darkCrimson = vec3(0.75, 0.05, 0.12);
    vec3 moltenRed   = vec3(1.0, 0.18, 0.22);
    vec3 whiteHot    = vec3(1.0, 0.94, 0.95);

    vec3 col = mix(charredRock, rimHighlight, rockRim * 0.65);
    col = mix(col, deepAbyss, chasmCore);
    // Glowing fractures along the rim & side cracks while fresh, fading into dark charcoal fissures
    col = mix(col, darkCrimson, branchCrack * (0.22 + heat * 0.78));
    // Abyssal inner trench ember seam (stays subtly smoldering forever!)
    vec3 seamCol = mix(darkCrimson * 0.85, moltenRed * 1.45, heat);
    col = mix(col, seamCol, innerFloor * permanentEmber);
    col = mix(col, whiteHot, smoothstep(0.55, 0.95, innerFloor) * heat * 0.95);

    gl_FragColor = vec4(col, alpha);
  }
`;

interface SonicShockRing {
  mesh: THREE.Mesh;
  age: number;
  maxAge: number;
}

interface ActiveWorldSlash {
  group: THREE.Group;
  voidMat: THREE.ShaderMaterial;
  edgeMat: THREE.ShaderMaterial;
  shockTop: THREE.Mesh;
  shockBot: THREE.Mesh;
  bladeLightning: THREE.LineSegments;
  bladeLightningAttr: THREE.BufferAttribute;
  origin: THREE.Vector3;
  direction: THREE.Vector3;
  rightAxis: THREE.Vector3;
  planeNormal: THREE.Vector3;
  speed: number;
  maxDist: number;
  traveled: number;
  nextRingDist: number;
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
  bossCutMat: THREE.ShaderMaterial | null;
  lightningRed: THREE.LineSegments;
  lightningRedAttr: THREE.BufferAttribute;
  lightningBlack: THREE.LineSegments;
  lightningBlackAttr: THREE.BufferAttribute;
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

interface PersistentGroundScar {
  group: THREE.Group;
  chasmMat: THREE.ShaderMaterial;
  age: number;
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
  private sonicRings: SonicShockRing[] = [];
  // PERMANENT ground canyon scars — persist until Arena Reset!
  private persistentGroundScars: PersistentGroundScar[] = [];
  private readonly maxPersistentScars = 16;
  private elapsedTime = 0;

  private readonly tmpMat = new THREE.Matrix4();
  private readonly tmpQuat = new THREE.Quaternion();
  private readonly sharedShardGeo: THREE.BufferGeometry;
  private readonly sharedRidgeGeo: THREE.BufferGeometry;
  private readonly sharedShockRingGeo: THREE.BufferGeometry;

  constructor(scene: THREE.Scene, isMobile = false) {
    this.scene = scene;
    this.isMobile = isMobile;

    // Jagged razor spatial glass shard geometry
    const shardVerts = new Float32Array([
      0, 1.75, 0,
      -0.8, -1.0, 0.18,
      0.9, -0.72, -0.18,
    ]);
    this.sharedShardGeo = new THREE.BufferGeometry();
    this.sharedShardGeo.setAttribute('position', new THREE.BufferAttribute(shardVerts, 3));
    this.sharedShardGeo.computeVertexNormals();

    // Jagged upturned charred rock slab geometry flanking permanent ground chasms
    this.sharedRidgeGeo = new THREE.ConeGeometry(2.6, 4.4, 5);
    this.sharedRidgeGeo.scale(1.8, 0.65, 1.0);

    // Trailing Mach Space-Cleave ring geometry (oval stretched along +X blade width!)
    this.sharedShockRingGeo = new THREE.RingGeometry(48, 62, 48);
    this.sharedShockRingGeo.scale(2.8, 0.58, 1.0);

    // ------------------------------------------------------------------
    // KING OF CURSES — 3-STAGE SHINJUKU CHANT RITUAL RIG
    // ------------------------------------------------------------------
    this.chantGroup = new THREE.Group();
    this.chantGroup.visible = false;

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

    this.cutLineDark = new THREE.Mesh(
      new THREE.PlaneGeometry(58, 0.28),
      new THREE.MeshBasicMaterial({
        color: 0x050108,
        transparent: true,
        opacity: 0.96,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    this.cutLineCrimson = new THREE.Mesh(
      new THREE.PlaneGeometry(56, 0.16),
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
      new THREE.PlaneGeometry(54, 0.055),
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
    const crush = p > 0.88 ? 1.0 - ((p - 0.88) / 0.12) * 0.35 : 1.0;
    this.chantGroup.scale.setScalar(baseScale * (0.42 + 0.58 * introPop) * crush);

    (this.darkAuraDisc.material as THREE.MeshBasicMaterial).opacity = 0.35 + p * 0.52;
    const spinRate = 2.2 + p * 11.0;
    this.outerSealRing.rotation.z += dt * spinRate;
    this.midSealRing.rotation.z -= dt * spinRate * 1.6;
    this.innerRuneRing.rotation.z += dt * spinRate * 2.4;
    this.sealTicks.rotation.z = this.outerSealRing.rotation.z * 0.7;

    const lineReveal = THREE.MathUtils.smoothstep(p, 0.20, 0.55);
    this.cutLineDark.visible = lineReveal > 0.01;
    this.cutLineCrimson.visible = lineReveal > 0.01;
    this.cutLineWhite.visible = lineReveal > 0.01;
    if (lineReveal > 0.01) {
      const razorTighten = p > 0.72 ? THREE.MathUtils.lerp(1.4, 0.45, (p - 0.72) / 0.28) : 1.0 + p * 0.5;
      const tremor = 1.0 + Math.sin(this.chantTime * 56) * 0.16;
      this.cutLineDark.scale.set(lineReveal, razorTighten * tremor * 1.35, 1);
      this.cutLineCrimson.scale.set(lineReveal, razorTighten * tremor * 1.15, 1);
      this.cutLineWhite.scale.set(lineReveal, razorTighten * tremor, 1);
    }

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
   * Unleashes WORLD-CUTTING SLASH v4 — INFINITE HORIZON BISECTION:
   * 1. 5-Tier 460m -> 960m Abyssal Guillotine Crescent flying 2,500m to the far horizon (`fog: false`!)
   *    with live Black-Flash blade lightning & trailing Mach Space-Cleave Rings every 190m!
   * 2. ONE SINGLE Colossal Horizon Sky-Bisecting Shattered-Mirror Rift (1,050m wide, `fog: false`!)
   * 3. ONE PERMANENT 1,900m Ground Canyon Chasm carved straight across the arena floor (+ 3D charred rock rims!)
   *    that remains FOREVER until Arena Reset!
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
    // 1. 5-TIER DIMENSIONAL GUILLOTINE CRESCENT (460m -> 960m wide, 2,500m range!)
    // ------------------------------------------------------------------
    const slashGroup = new THREE.Group();
    slashGroup.position.copy(origin).addScaledVector(dir, 12);
    slashGroup.quaternion.copy(this.tmpQuat);

    // Width (+X) = 460m, Depth (+Z) = 210m; rotateX(+PI/2) points leading razor arc strictly +Z (FORWARD)!
    const sheetGeo = new THREE.PlaneGeometry(460, 210, 1, 1);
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
      fog: false,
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
      fog: false,
    });

    const voidMain = new THREE.Mesh(sheetGeo, voidMat);
    // Volumetric angled wings so the colossal blade reads thick & terrifying even when viewed edge-on!
    const wingUp = new THREE.Mesh(sheetGeo, voidMat);
    wingUp.rotation.x = 0.075;
    const wingDn = new THREE.Mesh(sheetGeo, voidMat);
    wingDn.rotation.x = -0.075;
    const edgeMain = new THREE.Mesh(sheetGeo, edgeMat);
    edgeMain.position.y = 0.35;
    const edgeSub = new THREE.Mesh(sheetGeo, edgeMat);
    edgeSub.position.y = -0.35;

    // Twin tectonic cleave shock walls splitting violently up & down off the flying blade
    const shockGeo = new THREE.PlaneGeometry(440, 22);
    const shockMatTop = new THREE.MeshBasicMaterial({
      color: 0xffeef2,
      transparent: true,
      opacity: 0.86,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      fog: false,
    });
    const shockMatBot = shockMatTop.clone();
    const shockTop = new THREE.Mesh(shockGeo, shockMatTop);
    shockTop.position.set(0, 6.0, 48);
    const shockBot = new THREE.Mesh(shockGeo, shockMatBot);
    shockBot.position.set(0, -6.0, 48);

    // Live Black-Flash lightning arcing across the leading crescent edge as it screams toward the horizon!
    const bladeBoltSegs = this.isMobile ? 22 : 42;
    const bladeBoltPos = new Float32Array(bladeBoltSegs * 2 * 3);
    const bladeBoltGeo = new THREE.BufferGeometry();
    const bladeLightningAttr = new THREE.BufferAttribute(bladeBoltPos, 3);
    bladeBoltGeo.setAttribute('position', bladeLightningAttr);
    const bladeLightning = new THREE.LineSegments(
      bladeBoltGeo,
      new THREE.LineBasicMaterial({
        color: 0xff1638,
        transparent: true,
        opacity: 0.98,
        fog: false,
      })
    );

    slashGroup.add(voidMain, wingUp, wingDn, edgeMain, edgeSub, shockTop, shockBot, bladeLightning);
    this.scene.add(slashGroup);

    this.activeSlashes.push({
      group: slashGroup,
      voidMat,
      edgeMat,
      shockTop,
      shockBot,
      bladeLightning,
      bladeLightningAttr,
      origin: origin.clone(),
      direction: dir,
      rightAxis: rightAxis.clone(),
      planeNormal: orthoNorm.clone(),
      speed: 2150,
      maxDist: 2550,
      traveled: 0,
      nextRingDist: 140,
      age: 0,
      maxAge: 1.28,
      active: true,
    });

    // ------------------------------------------------------------------
    // 2. ONE SINGLE COLOSSAL DIMENSIONAL SKY RIFT (EXACTLY on the aim ray & cut plane — ZERO vertical shift!)
    // ------------------------------------------------------------------
    const hasExactRayGroundHit = dir.y < -0.012 && origin.y > 0.2;
    const exactRayGroundT = hasExactRayGroundHit ? -origin.y / dir.y : Infinity;
    const riftDist =
      hasExactRayGroundHit && exactRayGroundT < 320
        ? Math.max(14, exactRayGroundT)
        : 260;

    this.spawnSingleAbyssalRift(
      origin,
      dir,
      rightAxis,
      orthoNorm,
      slicePoints,
      bossHitPos ?? null,
      riftDist
    );

    // ------------------------------------------------------------------
    // 3. ONE PERMANENT GROUND CHASM — EXACT 3D PLANE-GROUND INTERSECTION (y = 0)!
    // ------------------------------------------------------------------
    this.spawnPersistentGroundChasm(origin, dir, rightAxis, orthoNorm, exactRayGroundT);
  }

  private spawnSonicCleaveRing(pos: THREE.Vector3, quat: THREE.Quaternion, distScale: number): void {
    const mat = new THREE.MeshBasicMaterial({
      color: 0xff2244,
      transparent: true,
      opacity: 0.78,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      fog: false,
    });
    const mesh = new THREE.Mesh(this.sharedShockRingGeo, mat);
    mesh.position.copy(pos);
    mesh.quaternion.copy(quat);
    mesh.scale.setScalar(distScale);
    this.scene.add(mesh);
    this.sonicRings.push({ mesh, age: 0, maxAge: 0.42 });
  }

  private spawnSingleAbyssalRift(
    origin: THREE.Vector3,
    dir: THREE.Vector3,
    rightAxis: THREE.Vector3,
    planeNormal: THREE.Vector3,
    slicePoints: THREE.Vector3[],
    bossHitPos: THREE.Vector3 | null,
    riftDist: number
  ): void {
    const riftGroup = new THREE.Group();

    // Place the Dimensional Rift STRICTLY on the aim ray (origin + dir * riftDist) with ZERO upward lift!
    // When aiming downward at the ground, it meets the exact ground cut seamlessly right at the crosshair!
    const riftCenter = origin.clone().addScaledVector(dir, riftDist);
    const distScale = THREE.MathUtils.clamp(riftDist / 240, 0.35, 1.25);
    const riftSpan = 1080 * distScale;
    const riftHeight = 56 * distScale;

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
      fog: false,
    });

    const riftAnchor = new THREE.Group();
    riftAnchor.position.copy(riftCenter);
    buildRightHandedBasis(dir, planeNormal, this.tmpMat, this.tmpQuat);
    riftAnchor.quaternion.copy(this.tmpQuat);

    const riftMesh = new THREE.Mesh(new THREE.PlaneGeometry(riftSpan, riftHeight), riftMat);
    riftAnchor.add(riftMesh);
    riftGroup.add(riftAnchor);

    // Optional pinpoint bisection wound right across Boss's severed position
    let bossCutMat: THREE.ShaderMaterial | null = null;
    if (bossHitPos) {
      bossCutMat = riftMat.clone();
      const bossAnchor = new THREE.Group();
      bossAnchor.position.copy(bossHitPos);
      bossAnchor.quaternion.copy(this.tmpQuat);
      const bossMesh = new THREE.Mesh(new THREE.PlaneGeometry(78, 12.5), bossCutMat);
      bossAnchor.add(bossMesh);
      riftGroup.add(bossAnchor);
    }

    // Dual Black-Flash Cursed Lightning (Red + Pitch-Black) jumping violently across the open sky wound!
    const boltSegs = this.isMobile ? 28 : 54;
    const makeBolt = (color: number) => {
      const arr = new Float32Array(boltSegs * 2 * 3);
      const geo = new THREE.BufferGeometry();
      const attr = new THREE.BufferAttribute(arr, 3);
      geo.setAttribute('position', attr);
      const segs = new THREE.LineSegments(
        geo,
        new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.96, fog: false })
      );
      return { segs, attr };
    };
    const redBolt = makeBolt(0xff1434);
    const blkBolt = makeBolt(0x050108);
    riftGroup.add(blkBolt.segs, redBolt.segs);

    // 3D SHATTERED VOID GLASS SHARDS erupting outward along the colossal bisection!
    const shardCount = this.isMobile ? 38 : 76;
    const shards: ShardItem[] = [];
    for (let i = 0; i < shardCount; i++) {
      const isCrimson = i % 3 === 0;
      const isWhite = i % 6 === 0;
      const mat = new THREE.MeshBasicMaterial({
        color: isWhite ? 0xffffff : isCrimson ? 0xff102e : 0x050209,
        transparent: true,
        opacity: 0.96,
        side: THREE.DoubleSide,
        fog: false,
      });
      const mesh = new THREE.Mesh(this.sharedShardGeo, mat);

      const depth = 40 + Math.random() * 480;
      const lat = (Math.random() - 0.5) * (depth * 1.4 + 90);
      const pos = origin
        .clone()
        .addScaledVector(dir, depth)
        .addScaledVector(rightAxis, lat)
        .addScaledVector(planeNormal, (Math.random() - 0.5) * 6);
      pos.y = Math.max(1.5, pos.y);
      mesh.position.copy(pos);
      mesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);
      const sc = 1.6 + Math.random() * 4.6;
      mesh.scale.set(sc, sc * (1.25 + Math.random() * 0.95), sc);

      const side = Math.random() < 0.5 ? -1 : 1;
      const vel = planeNormal
        .clone()
        .multiplyScalar(side * (18 + Math.random() * 48))
        .addScaledVector(rightAxis, (Math.random() - 0.5) * 24)
        .addScaledVector(dir, 12 + Math.random() * 34);
      const rotVel = new THREE.Vector3(
        (Math.random() - 0.5) * 11,
        (Math.random() - 0.5) * 11,
        (Math.random() - 0.5) * 11
      );

      riftGroup.add(mesh);
      shards.push({ mesh, vel, rotVel });
    }

    // DREAD ASH & BLOOD EMBERS erupting along the entire 1,200m corridor & sliced far monoliths!
    const sparkCount = this.isMobile ? 120 : 240;
    const positions = new Float32Array(sparkCount * 3);
    const velocities = new Float32Array(sparkCount * 3);
    const colors = new Float32Array(sparkCount * 3);

    for (let i = 0; i < sparkCount; i++) {
      let basePt: THREE.Vector3;
      if (slicePoints.length > 0 && i < sparkCount * 0.36) {
        const sp = slicePoints[i % slicePoints.length];
        basePt = sp.clone().addScaledVector(rightAxis, (Math.random() - 0.5) * 58);
      } else {
        const depth = 30 + Math.random() * 920;
        const lat = (Math.random() - 0.5) * (depth * 0.9 + 90);
        basePt = origin
          .clone()
          .addScaledVector(dir, depth)
          .addScaledVector(rightAxis, lat)
          .addScaledVector(planeNormal, (Math.random() - 0.5) * 8);
      }
      positions[i * 3 + 0] = basePt.x;
      positions[i * 3 + 1] = Math.max(0.8, basePt.y);
      positions[i * 3 + 2] = basePt.z;

      const side = Math.random() < 0.5 ? -1 : 1;
      const drift = planeNormal
        .clone()
        .multiplyScalar(side * (12 + Math.random() * 36))
        .addScaledVector(rightAxis, (Math.random() - 0.5) * 24);
      drift.y += 2 + Math.random() * 14;
      velocities[i * 3 + 0] = drift.x;
      velocities[i * 3 + 1] = drift.y;
      velocities[i * 3 + 2] = drift.z;

      const r = Math.random();
      if (r < 0.42) {
        colors[i * 3 + 0] = 0.02;
        colors[i * 3 + 1] = 0.01;
        colors[i * 3 + 2] = 0.03;
      } else if (r < 0.80) {
        colors[i * 3 + 0] = 1.0;
        colors[i * 3 + 1] = 0.06;
        colors[i * 3 + 2] = 0.18;
      } else {
        colors[i * 3 + 0] = 1.0;
        colors[i * 3 + 1] = 0.96;
        colors[i * 3 + 2] = 0.98;
      }
    }

    const sparkGeo = new THREE.BufferGeometry();
    sparkGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    sparkGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const sparkMat = new THREE.PointsMaterial({
      size: this.isMobile ? 3.5 : 4.4,
      vertexColors: true,
      transparent: true,
      opacity: 0.98,
      depthWrite: false,
      fog: false,
    });
    const sparks = new THREE.Points(sparkGeo, sparkMat);
    riftGroup.add(sparks);

    this.scene.add(riftGroup);

    this.activeRifts.push({
      group: riftGroup,
      riftMat,
      bossCutMat,
      lightningRed: redBolt.segs,
      lightningRedAttr: redBolt.attr,
      lightningBlack: blkBolt.segs,
      lightningBlackAttr: blkBolt.attr,
      riftCenter,
      rightAxis: rightAxis.clone(),
      planeNormal: planeNormal.clone(),
      riftSpan,
      shards,
      sparks,
      sparkMat,
      sparkVel: velocities,
      age: 0,
      maxAge: 5.0,
      active: true,
    });
  }

  /**
   * Carves ONE PERMANENT World-Cutting Chasm onto the arena floor (y = 0) using
   * EXACT 3D PLANE-GROUND INTERSECTION: (X - origin) · planeNormal = 0  ∩  y = 0!
   *
   * Because every single point on this floor chasm lies mathematically INSIDE the 3D cutting plane:
   * - Downward horizontal cut  -> 100% HORIZONTAL scar right at the crosshair impact point!
   * - Downward diagonal cut    -> 100% DIAGONAL scar projecting pixel-for-pixel onto the dimensional line!
   * - Level diagonal cut       -> 100% DIAGONAL scar sweeping forward from the cut-plane floor line to the horizon!
   * - Level horizontal cut     -> Transverse scar placed cleanly in the foreground right under the blade path!
   * Stays carved in the arena FOREVER until Arena Reset!
   */
  private spawnPersistentGroundChasm(
    origin: THREE.Vector3,
    dir: THREE.Vector3,
    rightAxis: THREE.Vector3,
    planeNormal: THREE.Vector3,
    exactRayGroundT: number
  ): void {
    const horizFwd = new THREE.Vector3(dir.x, 0, dir.z);
    if (horizFwd.lengthSq() < 0.01) {
      horizFwd.set(0, 0, -1);
    } else {
      horizFwd.normalize();
    }
    const horizRight = new THREE.Vector3(rightAxis.x, 0, rightAxis.z);
    if (horizRight.lengthSq() < 0.01) {
      horizRight.set(-horizFwd.z, 0, horizFwd.x);
    } else {
      horizRight.normalize();
    }

    // Ensure normal has ny >= 0 (representing the exact same plane!)
    const n = planeNormal.clone().normalize();
    if (n.y < 0) n.negate();
    const hLen = Math.hypot(n.x, n.z);

    let centerX = 0;
    let centerZ = 0;
    let cutLineDir = new THREE.Vector3();
    let chasmSpan = 2200;
    let revealMode = 0.0; // 0 = center-outward, 1 = near-to-far sweep

    if (hLen > 0.015) {
      // EXACT mathematical line of intersection between the 3D cutting plane & floor y = 0:
      // cross(n, (0, 1, 0)) = (-n.z, 0, n.x)
      cutLineDir.set(-n.z / hLen, 0, n.x / hLen);

      if (Number.isFinite(exactRayGroundT) && exactRayGroundT > 1.0 && exactRayGroundT < 1600) {
        // Case 1: Aim ray directly intersects the ground!
        // Place chasm center EXACTLY at origin + dir * exactRayGroundT (ZERO upward offset!)
        centerX = origin.x + dir.x * exactRayGroundT;
        centerZ = origin.z + dir.z * exactRayGroundT;
        chasmSpan = 2400;
        revealMode = 0.0;
      } else {
        // Case 2: Diagonal cut aimed level or upward — cutting plane still slices the floor along a real line!
        // Closest point on the intersection line from the player's ground footprint (origin.x, 0, origin.z):
        // n.x*(x - ox) + n.z*(z - oz) = n.y * oy
        const shift = (n.y * origin.y) / (hLen * hLen);
        const footX = origin.x + n.x * shift;
        const footZ = origin.z + n.z * shift;

        // Orient cutLineDir forward along the player's viewing hemisphere so the scar extends from near player to horizon!
        if (cutLineDir.dot(horizFwd) < 0) {
          cutLineDir.negate();
        }
        chasmSpan = 2200;
        // Start slightly behind foot point so it enters cleanly from the bottom of the screen and extends 2.2km ahead!
        centerX = footX + cutLineDir.x * (chasmSpan * 0.45);
        centerZ = footZ + cutLineDir.z * (chasmSpan * 0.45);
        revealMode = 1.0;
      }
    } else {
      // Case 3: Pure flat horizontal cut parallel to the ground (tilt = 0, dir.y ≈ 0).
      // Place transverse horizontal chasm cleanly in the foreground directly below the blade (not way up at horizon!).
      const fgDist = THREE.MathUtils.clamp(origin.y * 4.2, 26, 115);
      centerX = origin.x + horizFwd.x * fgDist;
      centerZ = origin.z + horizFwd.z * fgDist;
      cutLineDir.copy(horizRight);
      chasmSpan = 2200;
      revealMode = 0.0;
    }

    const cutLinePerp = new THREE.Vector3(-cutLineDir.z, 0, cutLineDir.x).normalize();

    // Cap oldest persistent scar gracefully if player unleashes >16 world cuts without resetting
    if (this.persistentGroundScars.length >= this.maxPersistentScars) {
      const oldest = this.persistentGroundScars.shift();
      if (oldest) this.disposePersistentScar(oldest);
    }

    const scarGroup = new THREE.Group();
    const chasmWidth = 24;
    const yLift = 0.24 + (this.persistentGroundScars.length % 16) * 0.018;

    const chasmMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: this.elapsedTime },
        uAge: { value: 0 },
        uSeed: { value: Math.random() * 80 + 1 },
        uRevealMode: { value: revealMode },
      },
      vertexShader: STD_VERT,
      fragmentShader: PERSISTENT_GROUND_CHASM_FRAG,
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -2,
    });

    const chasmGeo = new THREE.PlaneGeometry(chasmSpan, chasmWidth);
    chasmGeo.rotateX(-Math.PI * 0.5);
    const chasmMesh = new THREE.Mesh(chasmGeo, chasmMat);
    chasmMesh.position.set(centerX, yLift, centerZ);
    const lineYaw = Math.atan2(-cutLineDir.z, cutLineDir.x);
    chasmMesh.rotation.y = lineYaw;
    scarGroup.add(chasmMesh);

    // 3D Upturned Charred Obsidian Rock Ridges along both lips of the carved chasm!
    const ridgeCount = this.isMobile ? 40 : 80;
    const ridgeMat = new THREE.MeshStandardMaterial({
      color: 0x17141c,
      roughness: 0.92,
      metalness: 0.08,
      emissive: 0x2a040a,
      emissiveIntensity: 0.38,
    });
    const ridges = new THREE.InstancedMesh(this.sharedRidgeGeo, ridgeMat, ridgeCount);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < ridgeCount; i++) {
      const frac = (i + 0.5) / ridgeCount - 0.5;
      const along = frac * (chasmSpan * 0.86);
      const side = i % 2 === 0 ? 1 : -1;
      const offsetPerp = side * (5.4 + Math.random() * 5.8);
      dummy.position.set(
        centerX + cutLineDir.x * along + cutLinePerp.x * offsetPerp,
        0.5 + Math.random() * 0.9,
        centerZ + cutLineDir.z * along + cutLinePerp.z * offsetPerp
      );
      dummy.rotation.set(
        (Math.random() - 0.5) * 0.55,
        lineYaw + (Math.random() - 0.5) * 0.75,
        side * (0.28 + Math.random() * 0.35)
      );
      const s = 0.78 + Math.random() * 1.48;
      dummy.scale.set(s * 1.25, s * (0.65 + Math.random() * 0.75), s);
      dummy.updateMatrix();
      ridges.setMatrixAt(i, dummy.matrix);
    }
    ridges.instanceMatrix.needsUpdate = true;
    scarGroup.add(ridges);

    this.scene.add(scarGroup);
    this.persistentGroundScars.push({
      group: scarGroup,
      chasmMat,
      age: 0,
    });
  }

  public update(dt: number): void {
    this.elapsedTime += dt;

    // 1. Update colossal 2,550m-range World-Bisecting Void Crescents + trailing Mach rings!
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
      s.group.position.copy(s.origin).addScaledVector(s.direction, 12 + s.traveled);

      // Blade widens progressively from 460m -> 960m as it cleaves all the way to the horizon!
      const widthGrow = 1.0 + t * 1.12;
      s.group.scale.set(widthGrow, 1.0, 1.0 + t * 0.65);

      // Drop trailing Space-Cleave Mach Rings every 190m along the 2,550m trajectory!
      if (s.traveled >= s.nextRingDist && s.traveled < s.maxDist - 120) {
        this.spawnSonicCleaveRing(s.group.position, s.group.quaternion, 0.85 + t * 1.65);
        s.nextRingDist += 190;
      }

      // Live Black-Flash lightning dancing across the curved leading blade arc!
      const bArr = s.bladeLightningAttr.array as Float32Array;
      const bSegs = bArr.length / 6;
      for (let b = 0; b < bSegs; b++) {
        const u = (Math.random() - 0.5) * 2.0; // -1..1
        const x0 = u * 215;
        const z0 = (1.0 - Math.pow(Math.abs(u), 1.75) * 0.44) * 102 - 20;
        const y0 = (Math.random() - 0.5) * 18;
        bArr[b * 6 + 0] = x0;
        bArr[b * 6 + 1] = y0;
        bArr[b * 6 + 2] = z0;
        bArr[b * 6 + 3] = x0 + (Math.random() - 0.5) * 42;
        bArr[b * 6 + 4] = y0 + (Math.random() - 0.5) * 26;
        bArr[b * 6 + 5] = z0 - Math.random() * 44;
      }
      s.bladeLightningAttr.needsUpdate = true;

      const life = 1.0 - t;
      s.voidMat.uniforms.uTime.value = s.age;
      s.voidMat.uniforms.uLife.value = life;
      s.edgeMat.uniforms.uTime.value = s.age;
      s.edgeMat.uniforms.uLife.value = life;
      (s.bladeLightning.material as THREE.LineBasicMaterial).opacity = Math.min(1, life * 1.5);

      const partDist = 6.0 + t * 92;
      s.shockTop.position.y = partDist;
      s.shockBot.position.y = -partDist;
      s.shockTop.scale.set(1 + t * 2.1, 1 + t * 2.4, 1);
      s.shockBot.scale.set(1 + t * 2.1, 1 + t * 2.4, 1);
      (s.shockTop.material as THREE.MeshBasicMaterial).opacity = (1.0 - t) * 0.82;
      (s.shockBot.material as THREE.MeshBasicMaterial).opacity = (1.0 - t) * 0.82;
    }

    // 2. Update trailing Mach Space-Cleave Rings
    for (let i = this.sonicRings.length - 1; i >= 0; i--) {
      const sr = this.sonicRings[i];
      sr.age += dt;
      const t = sr.age / sr.maxAge;
      if (t >= 1) {
        this.scene.remove(sr.mesh);
        (sr.mesh.material as THREE.Material).dispose();
        this.sonicRings.splice(i, 1);
        continue;
      }
      sr.mesh.scale.multiplyScalar(1 + dt * 2.6);
      (sr.mesh.material as THREE.MeshBasicMaterial).opacity = (1 - t) * 0.72;
    }

    // 3. Update SINGLE Colossal Horizon Sky Rift, Dual Black-Red Lightning & 3D Void Shards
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

      const updateSkyBolts = (attr: THREE.BufferAttribute, ampScale: number) => {
        const boltArr = attr.array as Float32Array;
        const segs = boltArr.length / 6;
        const spanHalf = r.riftSpan * 0.44;
        const gapAmp = (6 + 34 * life) * ampScale;
        for (let b = 0; b < segs; b++) {
          const u0 = (Math.random() - 0.5) * 2 * spanHalf;
          const u1 = u0 + (Math.random() - 0.5) * 62;
          const v0 = (Math.random() - 0.5) * gapAmp;
          const v1 = (Math.random() - 0.5) * gapAmp * 1.4;
          boltArr[b * 6 + 0] = r.riftCenter.x + r.rightAxis.x * u0 + r.planeNormal.x * v0;
          boltArr[b * 6 + 1] = r.riftCenter.y + r.rightAxis.y * u0 + r.planeNormal.y * v0;
          boltArr[b * 6 + 2] = r.riftCenter.z + r.rightAxis.z * u0 + r.planeNormal.z * v0;
          boltArr[b * 6 + 3] = r.riftCenter.x + r.rightAxis.x * u1 + r.planeNormal.x * v1;
          boltArr[b * 6 + 4] = r.riftCenter.y + r.rightAxis.y * u1 + r.planeNormal.y * v1;
          boltArr[b * 6 + 5] = r.riftCenter.z + r.rightAxis.z * u1 + r.planeNormal.z * v1;
        }
        attr.needsUpdate = true;
      };
      updateSkyBolts(r.lightningRedAttr, 1.0);
      updateSkyBolts(r.lightningBlackAttr, 1.25);
      (r.lightningRed.material as THREE.LineBasicMaterial).opacity = Math.min(1, life * 1.65);
      (r.lightningBlack.material as THREE.LineBasicMaterial).opacity = Math.min(1, life * 1.65);

      const shardDrag = Math.exp(-1.7 * dt);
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
      const drag = Math.exp(-1.4 * dt);
      for (let j = 0; j < count; j++) {
        vel[j * 3 + 0] *= drag;
        vel[j * 3 + 1] = vel[j * 3 + 1] * drag + 2.2 * dt;
        vel[j * 3 + 2] *= drag;
        arr[j * 3 + 0] += vel[j * 3 + 0] * dt;
        arr[j * 3 + 1] += vel[j * 3 + 1] * dt;
        arr[j * 3 + 2] += vel[j * 3 + 2] * dt;
      }
      posAttr.needsUpdate = true;
      r.sparkMat.opacity = Math.min(1, life * 1.5);
    }

    // 4. Update PERMANENT Ground Canyon Chasms (cool down gracefully, stay carved FOREVER until reset!)
    for (const ps of this.persistentGroundScars) {
      ps.age += dt;
      ps.chasmMat.uniforms.uTime.value = this.elapsedTime;
      ps.chasmMat.uniforms.uAge.value = ps.age;
    }
  }

  private disposeSlash(s: ActiveWorldSlash): void {
    s.active = false;
    this.scene.remove(s.group);
    s.group.traverse((obj) => {
      if (obj instanceof THREE.Mesh || obj instanceof THREE.LineSegments) {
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

  private disposePersistentScar(ps: PersistentGroundScar): void {
    this.scene.remove(ps.group);
    ps.group.traverse((obj) => {
      if (obj instanceof THREE.Mesh || obj instanceof THREE.InstancedMesh) {
        if (obj.geometry !== this.sharedRidgeGeo) obj.geometry.dispose();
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
    for (const sr of this.sonicRings) {
      this.scene.remove(sr.mesh);
      (sr.mesh.material as THREE.Material).dispose();
    }
    this.sonicRings.length = 0;
    for (const ps of this.persistentGroundScars) this.disposePersistentScar(ps);
    this.persistentGroundScars.length = 0;
  }
}
