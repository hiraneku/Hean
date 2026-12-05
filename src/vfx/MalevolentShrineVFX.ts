import * as THREE from 'three';

// =============================================================================
// SHADER 1: OPEN-BARRIER MALEVOLENT SHRINE GROUND SEAL (伏魔御廚子 · Radius 200m)
// Grounded obsidian-blood altar pool, radiating lava cracks, drifting cut-marks,
// and pulsing crimson Open-Barrier boundary ring at the 200m edge!
// =============================================================================
const SHRINE_FLOOR_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const SHRINE_FLOOR_FRAG = /* glsl */ `
  varying vec2 vUv;
  uniform float uTime;
  uniform float uExpand;
  uniform float uFade;

  float hash21(vec2 p) {
    p = fract(p * vec2(127.1, 311.7));
    p += dot(p, p + 34.5);
    return fract(p.x * p.y);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
      mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x),
      f.y
    );
  }

  void main() {
    vec2 p = vUv * 2.0 - 1.0;
    float r = length(p);
    float activeR = max(0.02, uExpand);
    if (r > activeR) discard;

    float rn = r / activeR;
    float ang = atan(p.y, p.x);

    // 1. Dark Blood Pool around the central Shrine altar (inner 18%)
    float nPool = noise(p * 14.0 + vec2(uTime * 0.25, -uTime * 0.2));
    float bloodPool = (1.0 - smoothstep(0.09, 0.22 + nPool * 0.05, rn));

    // 2. Pulsing Open-Barrier outer crimson boundary ring + concentric seal lines
    float outerBorder = exp(-pow((rn - 0.975) * 42.0, 2.0));
    float outerGlow = smoothstep(0.86, 0.985, rn) * (1.0 - smoothstep(0.985, 1.0, rn));
    float midSeal = exp(-pow((rn - 0.56) * 58.0, 2.0)) * (0.45 + 0.55 * sin(ang * 16.0 - uTime * 2.4));
    float innerSeal = exp(-pow((rn - 0.24) * 50.0, 2.0));

    // 3. Expanding heartbeat shockwave sweeping from Shrine center out to 200m edge!
    float wavePhase = fract(uTime * 0.42);
    float pulseWave = exp(-pow((rn - wavePhase) * 28.0, 2.0)) * (1.0 - wavePhase);

    // 4. Radiating ground slash scars & fissure spokes
    float spoke = abs(fract((ang + nPool * 0.08) * 12.0 / 3.14159) - 0.5) * 2.0;
    float cracks = (1.0 - smoothstep(0.015, 0.055, spoke)) * smoothstep(0.06, 0.22, rn) * (1.0 - smoothstep(0.45, 0.94, rn));

    // 5. Shimmering micro slash-marks crisscrossing the floor
    vec2 gUv = p * 26.0;
    float sl1 = abs(fract(gUv.x + gUv.y * 0.72 + floor(uTime * 6.0) * 0.17) - 0.5) * 2.0;
    float cell = hash21(floor(gUv * 0.35) + floor(uTime * 5.0));
    float microCut = (1.0 - smoothstep(0.012, 0.05, sl1)) * step(0.82, cell) * smoothstep(0.12, 0.35, rn) * (1.0 - smoothstep(0.88, 0.99, rn));

    vec3 darkBlood = vec3(0.08, 0.008, 0.018);
    vec3 bloodRed = vec3(0.95, 0.05, 0.14);
    vec3 brightCore = vec3(1.0, 0.56, 0.62);

    vec3 col = darkBlood;
    float glowAmt = clamp(outerBorder * 1.2 + outerGlow * 0.6 + midSeal * 0.55 + innerSeal * 0.8 + pulseWave * 0.75 + cracks * 0.65 + microCut * 0.9, 0.0, 1.0);
    col = mix(col, bloodRed, glowAmt);
    col = mix(col, brightCore, clamp(outerBorder * 0.65 + microCut * 0.75 + innerSeal * 0.4, 0.0, 1.0));

    float alpha = clamp((bloodPool * 0.78 + outerBorder * 0.92 + outerGlow * 0.42 + midSeal * 0.36 + innerSeal * 0.62 + pulseWave * 0.45 + cracks * 0.38 + microCut * 0.65) * uFade, 0.0, 0.92);
    if (alpha < 0.015) discard;
    gl_FragColor = vec4(col, alpha);
  }
`;

// =============================================================================
// SHADER 2: SHRINE INNER ABYSSAL MAW CORE (Pulsing Blood-Heart Inside the Mouths)
// =============================================================================
const MAW_CORE_VERT = /* glsl */ `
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

const MAW_CORE_FRAG = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormalW;
  varying vec3 vViewDir;
  uniform float uTime;
  uniform float uPulse;

  void main() {
    float ndv = abs(dot(normalize(vNormalW), normalize(vViewDir)));
    float rim = pow(clamp(1.0 - ndv, 0.0, 1.0), 1.6);
    float heartbeat = 0.65 + 0.35 * sin(uTime * 5.2) + uPulse * 0.65;
    float vein = 0.5 + 0.5 * sin(vUv.y * 28.0 - uTime * 4.5 + sin(vUv.x * 16.0) * 1.4);
    vec3 abyss = vec3(0.03, 0.004, 0.008);
    vec3 crimson = vec3(1.0, 0.07, 0.16) * heartbeat;
    vec3 hotCore = vec3(1.0, 0.45, 0.48) * heartbeat;
    vec3 col = mix(abyss, crimson, clamp(rim * 1.15 + smoothstep(0.55, 0.92, vein) * 0.65, 0.0, 1.0));
    col = mix(col, hotCore, clamp(pow(rim, 3.0) * 0.85, 0.0, 1.0));
    gl_FragColor = vec4(col, 0.96);
  }
`;

/**
 * Generates procedural Japanese black-crimson temple roof tile texture (kawara)
 * with subtle weathered grooves & crimson lacquer accents!
 */
function createRoofTileTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d')!;

  ctx.fillStyle = '#140b10';
  ctx.fillRect(0, 0, 256, 256);

  // Overlapping scalloped curved tiles
  const cols = 12;
  const rows = 10;
  const cw = 256 / cols;
  const rh = 256 / rows;
  for (let r = 0; r < rows; r++) {
    for (let col = 0; col < cols; col++) {
      const x = col * cw + (r % 2 === 0 ? 0 : cw * 0.5);
      const y = r * rh;
      const g = ctx.createLinearGradient(x, y, x, y + rh);
      g.addColorStop(0, '#2c131b');
      g.addColorStop(0.55, '#190b10');
      g.addColorStop(1, '#0c0508');
      ctx.fillStyle = g;
      ctx.fillRect(x - 1, y, cw + 1, rh - 1);

      // Subtle crimson lacquer highlight along bottom lip of each tile
      ctx.fillStyle = 'rgba(175, 28, 46, 0.34)';
      ctx.fillRect(x, y + rh - 2.2, cw - 1, 1.8);
      // Vertical tile rib shadow
      ctx.fillStyle = 'rgba(0, 0, 0, 0.65)';
      ctx.fillRect(x, y, 2.2, rh);
    }
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(6, 3);
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates weathered crimson-charred temple lacquer wood texture for pillars & brackets.
 */
function createCharredWoodTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#240b10';
  ctx.fillRect(0, 0, 256, 256);

  for (let i = 0; i < 140; i++) {
    const x = Math.random() * 256;
    const w = 1 + Math.random() * 3.5;
    ctx.fillStyle =
      i % 4 === 0
        ? 'rgba(165, 22, 36, 0.28)'
        : i % 2 === 0
          ? 'rgba(8, 2, 4, 0.55)'
          : 'rgba(65, 16, 24, 0.35)';
    ctx.fillRect(x, 0, w, 256);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 4);
  tex.needsUpdate = true;
  return tex;
}

/**
 * Builds a TRUE curved Japanese Irimoya / Pagoda Temple Roof geometry with:
 * - Graceful concave catenary slope from ridge down to eaves
 * - Dramatic upturned flared corners (upturned eaves iconic to Malevolent Shrine!)
 * - Clean outward normals & tiled UVs!
 */
function buildCurvedPagodaRoofGeometry(
  bottomHalfW: number,
  topHalfW: number,
  height: number,
  eaveFlareY: number,
  sagAmount: number
): THREE.BufferGeometry {
  const segsPerSide = 14;
  const ringVerts = segsPerSide * 4;
  const heightSegs = 10;

  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let iy = 0; iy <= heightSegs; iy++) {
    const v = iy / heightSegs; // 0 = bottom eaves, 1 = top ridge
    // Concave curved roof profile (catenary curve)
    const curveW = THREE.MathUtils.lerp(bottomHalfW, topHalfW, Math.pow(v, 0.72));
    const baseY = v * height - Math.sin(v * Math.PI) * sagAmount;

    for (let i = 0; i <= ringVerts; i++) {
      const idx = i % ringVerts;
      const side = Math.floor(idx / segsPerSide); // 0..3
      const localT = (idx % segsPerSide) / segsPerSide; // 0..1 along side
      const s = localT * 2.0 - 1.0; // -1..+1

      let x = 0;
      let z = 0;
      if (side === 0) {
        x = s * curveW;
        z = curveW;
      } else if (side === 1) {
        x = curveW;
        z = -s * curveW;
      } else if (side === 2) {
        x = -s * curveW;
        z = -curveW;
      } else {
        x = -curveW;
        z = s * curveW;
      }

      // Corner proximity (0 at center of each wall, 1 right at the 4 sharp corners!)
      const cornerFactor = Math.pow(Math.abs(s), 2.35);
      // Dramatic upturned corner eaves (strongest near bottom eaves v=0, tapering gently to top!)
      const eaveWeight = Math.pow(1.0 - v, 1.55);
      const flareUp = cornerFactor * eaveWeight * eaveFlareY;
      // Push corners slightly outward diagonally for majestic swooping Japanese pagoda silhouette!
      const diagPush = 1.0 + cornerFactor * eaveWeight * 0.22;

      positions.push(x * diagPush, baseY + flareUp, z * diagPush);
      uvs.push((i / segsPerSide), v);
    }
  }

  const stride = ringVerts + 1;
  for (let iy = 0; iy < heightSegs; iy++) {
    for (let i = 0; i < ringVerts; i++) {
      const a = iy * stride + i;
      const b = a + 1;
      const c = (iy + 1) * stride + i;
      const d = c + 1;
      indices.push(a, b, d);
      indices.push(a, d, c);
    }
  }

  // Cap top flat roof deck cleanly
  const topCenterIdx = positions.length / 3;
  positions.push(0, height + 0.35, 0);
  uvs.push(0.5, 1.0);
  const topRingStart = heightSegs * stride;
  for (let i = 0; i < ringVerts; i++) {
    indices.push(topRingStart + i, topRingStart + i + 1, topCenterIdx);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Builds a single organic sculpted skull geometry (cranium + narrowed jaw + carved eye hollows)
 * suitable for InstancedMesh ossuary mounds!
 */
function buildSculptedSkullGeometry(): THREE.BufferGeometry {
  const geo = new THREE.IcosahedronGeometry(0.68, 2);
  const pos = geo.attributes.position;
  const v = new THREE.Vector3();

  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    // Elongate cranium slightly & taper jaw at bottom-front (+Z, -Y)
    if (v.y < -0.15) {
      v.x *= 0.72;
      v.z = v.z * 0.85 + 0.14;
      v.y *= 1.18;
    } else {
      v.y *= 1.06;
      v.z *= 1.08;
    }
    // Carve twin eye socket depressions on front face (+Z)
    if (v.z > 0.25 && v.y > -0.18 && v.y < 0.26) {
      const eyeL = Math.hypot(v.x + 0.22, v.y - 0.04);
      const eyeR = Math.hypot(v.x - 0.22, v.y - 0.04);
      const dEye = Math.min(eyeL, eyeR);
      if (dEye < 0.2) {
        const dent = (1.0 - dEye / 0.2) * 0.22;
        v.z -= dent;
      }
    }
    // Carve nose cavity
    if (v.z > 0.35 && Math.abs(v.x) < 0.11 && v.y > -0.24 && v.y < -0.02) {
      v.z -= 0.12;
    }
    pos.setXYZ(i, v.x, v.y, v.z);
  }

  geo.computeVertexNormals();
  return geo;
}

interface DomainSlashStreak {
  mesh: THREE.Mesh;
  mat: THREE.MeshBasicMaterial;
  age: number;
  maxAge: number;
  startLen: number;
  endLen: number;
}

interface ShrineMistParticle {
  mesh: THREE.Mesh;
  mat: THREE.MeshBasicMaterial;
  vel: THREE.Vector3;
  age: number;
  maxAge: number;
  startScale: number;
  endScale: number;
}

/**
 * MONUMENTAL 3D SCULPTED MALEVOLENT SHRINE (伏魔御廚子 — Open-Barrier Domain Expansion):
 * - 54m tall handcrafted procedural temple sculpted directly from canon JJK Shibuya/Shinjuku anatomy:
 *   1) Ossuary Skull Mound (150 instanced sculpted skulls) + 16 giant curved ribcage bone spikes
 *   2) Four-Faced Demon Maw Chamber with 64 curved white fangs + pulsing crimson abyssal core
 *   3) Double-Tier Curved Japanese Irimoya Pagoda Roofs with dramatic upturned eaves & ridge beams
 *   4) Sculpted Ox-Skull Crest & sweeping 18m Demon Horns atop the gable + 8 swinging blood lanterns
 *   5) 4 Blood-Lacquered Torii Gates flanking the shrine + 200m Open-Barrier Ground Seal Shader
 *   6) Non-stop 3D Sure-Hit Cleave & Dismantle slash storm across the 200m domain radius!
 */
export class MalevolentShrineVFX {
  private readonly scene: THREE.Scene;
  private globalTime = 0;

  public active = false;
  public readonly center = new THREE.Vector3();
  public readonly radius = 200.0;
  private age = 0;
  private duration = 10.0;
  private collapsing = false;
  private collapseAge = 0;
  private readonly collapseDur = 1.35;
  private slashPulse = 0;

  // Root monumental shrine group (rises cleanly from y = -54m -> 0m!)
  private readonly rootGroup = new THREE.Group();
  private readonly shrineBuilding = new THREE.Group();
  private readonly mawCoreMat: THREE.ShaderMaterial;
  private readonly floorMesh: THREE.Mesh;
  private readonly floorMat: THREE.ShaderMaterial;
  private readonly shrineLight: THREE.PointLight;
  private readonly hangingLanterns: Array<{ pivot: THREE.Group; phase: number }> = [];

  // Shared geometries for dynamic slash storm & rising cursed mist
  private readonly slashGeo: THREE.BoxGeometry;
  private readonly mistGeo: THREE.IcosahedronGeometry;
  private readonly slashStreaks: DomainSlashStreak[] = [];
  private readonly mistParticles: ShrineMistParticle[] = [];
  private stormTimer = 0;
  private mistTimer = 0;

  constructor(scene: THREE.Scene) {
    this.scene = scene;

    this.slashGeo = new THREE.BoxGeometry(0.18, 0.06, 1.0);
    this.mistGeo = new THREE.IcosahedronGeometry(1.4, 1);

    // 1. Open-Barrier 200m Ground Seal Disc (ALWAYS grounded at y = 0.08!)
    const floorGeo = new THREE.PlaneGeometry(this.radius * 2, this.radius * 2);
    this.floorMat = new THREE.ShaderMaterial({
      vertexShader: SHRINE_FLOOR_VERT,
      fragmentShader: SHRINE_FLOOR_FRAG,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      fog: false,
      uniforms: {
        uTime: { value: 0 },
        uExpand: { value: 0 },
        uFade: { value: 0 },
      },
    });
    this.floorMesh = new THREE.Mesh(floorGeo, this.floorMat);
    this.floorMesh.rotation.x = -Math.PI * 0.5;
    this.floorMesh.position.y = 0.09;
    this.floorMesh.renderOrder = 6;
    this.rootGroup.add(this.floorMesh);

    // 2. Build the Monumental 54m Sculpted Malevolent Shrine Building!
    this.mawCoreMat = new THREE.ShaderMaterial({
      vertexShader: MAW_CORE_VERT,
      fragmentShader: MAW_CORE_FRAG,
      transparent: true,
      depthWrite: true,
      side: THREE.DoubleSide,
      fog: false,
      uniforms: {
        uTime: { value: 0 },
        uPulse: { value: 0 },
      },
    });

    this.buildMonumentalShrine();

    this.shrineLight = new THREE.PointLight(0xff1832, 0, 140, 1.2);
    this.shrineLight.position.set(0, 22, 0);
    this.shrineBuilding.add(this.shrineLight);

    this.rootGroup.add(this.shrineBuilding);
    this.rootGroup.visible = false;
    this.scene.add(this.rootGroup);
  }

  private buildMonumentalShrine(): void {
    const roofTex = createRoofTileTexture();
    const woodTex = createCharredWoodTexture();

    // Rich physically-grounded anime materials (charred lacquer, blood-dark obsidian, pale aged bone!)
    const obsidianMat = new THREE.MeshStandardMaterial({
      color: 0x160a10,
      roughness: 0.78,
      metalness: 0.18,
      emissive: 0x1e0308,
      emissiveIntensity: 0.5,
    });
    const lacquerWoodMat = new THREE.MeshStandardMaterial({
      color: 0x3b0c14,
      map: woodTex,
      roughness: 0.58,
      metalness: 0.15,
      emissive: 0x2a0309,
      emissiveIntensity: 0.55,
    });
    const crimsonAccentMat = new THREE.MeshStandardMaterial({
      color: 0x9b0d20,
      roughness: 0.44,
      metalness: 0.22,
      emissive: 0x6e0614,
      emissiveIntensity: 0.72,
    });
    const roofMat = new THREE.MeshStandardMaterial({
      color: 0x26121a,
      map: roofTex,
      roughness: 0.62,
      metalness: 0.24,
      emissive: 0x1e0308,
      emissiveIntensity: 0.45,
      side: THREE.DoubleSide,
    });
    const boneMat = new THREE.MeshStandardMaterial({
      color: 0xe6ddd0,
      roughness: 0.68,
      metalness: 0.05,
      emissive: 0x261014,
      emissiveIntensity: 0.25,
    });
    const darkBoneMat = new THREE.MeshStandardMaterial({
      color: 0xbcb0a4,
      roughness: 0.76,
      metalness: 0.06,
      emissive: 0x1a060a,
      emissiveIntensity: 0.28,
    });
    const lanternGlowMat = new THREE.MeshBasicMaterial({
      color: 0xff2842,
      fog: false,
    });

    // =========================================================================
    // PART A: OSSUARY SKULL MOUND & STEPPED STONE ALTAR (y = 0 .. 9.5m)
    // =========================================================================
    const moundBase = new THREE.Mesh(new THREE.CylinderGeometry(16.5, 22.0, 5.2, 16), obsidianMat);
    moundBase.position.y = 2.6;
    this.shrineBuilding.add(moundBase);

    const altarStep1 = new THREE.Mesh(new THREE.BoxGeometry(26, 2.6, 26), obsidianMat);
    altarStep1.position.y = 5.6;
    const altarStep2 = new THREE.Mesh(new THREE.BoxGeometry(21, 2.4, 21), lacquerWoodMat);
    altarStep2.position.y = 8.0;
    this.shrineBuilding.add(altarStep1, altarStep2);

    // Crimson altar perimeter trim glowing along the stepped platform
    const altarTrim = new THREE.Mesh(new THREE.BoxGeometry(21.6, 0.55, 21.6), crimsonAccentMat);
    altarTrim.position.y = 9.25;
    this.shrineBuilding.add(altarTrim);

    // 148 INSTANCED SCULPTED SKULLS piled organically around the base mound!
    const skullGeo = buildSculptedSkullGeometry();
    const skullCount = 148;
    const skullInst = new THREE.InstancedMesh(skullGeo, darkBoneMat, skullCount);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < skullCount; i++) {
      // Arrange in 4 organic concentric tiers hugging the obsidian mound!
      const tier = i < 56 ? 0 : i < 104 ? 1 : i < 134 ? 2 : 3;
      const tCount = tier === 0 ? 56 : tier === 1 ? 48 : tier === 2 ? 30 : 14;
      const idxInTier = tier === 0 ? i : tier === 1 ? i - 56 : tier === 2 ? i - 104 : i - 134;
      const ang = (idxInTier / tCount) * Math.PI * 2 + tier * 0.41 + (Math.sin(i * 12.7) * 0.08);
      const rad = (tier === 0 ? 18.8 : tier === 1 ? 16.0 : tier === 2 ? 13.4 : 11.2) + Math.sin(i * 7.3) * 1.1;
      const y = (tier === 0 ? 0.9 : tier === 1 ? 2.8 : tier === 2 ? 4.8 : 6.5) + Math.abs(Math.cos(i * 4.9)) * 0.65;
      dummy.position.set(Math.cos(ang) * rad, y, Math.sin(ang) * rad);
      dummy.rotation.set(
        (Math.sin(i * 3.1) - 0.15) * 0.42,
        -ang + Math.PI * 0.5 + Math.cos(i * 5.7) * 0.35,
        Math.sin(i * 9.2) * 0.25
      );
      const sc = 1.35 + (i % 5) * 0.22;
      dummy.scale.setScalar(sc);
      dummy.updateMatrix();
      skullInst.setMatrixAt(i, dummy.matrix);
    }
    skullInst.instanceMatrix.needsUpdate = true;
    this.shrineBuilding.add(skullInst);

    // 16 GIANT CURVED RIBCAGE BONE SPIKES erupting out of the skull mound!
    for (let r = 0; r < 16; r++) {
      const ang = (r / 16) * Math.PI * 2 + 0.18;
      const isMajor = r % 2 === 0;
      const radStart = isMajor ? 14.5 : 16.2;
      const ribPts = [
        new THREE.Vector3(Math.cos(ang) * radStart, 0.5, Math.sin(ang) * radStart),
        new THREE.Vector3(Math.cos(ang) * (radStart + 5.8), isMajor ? 7.5 : 5.2, Math.sin(ang) * (radStart + 5.8)),
        new THREE.Vector3(Math.cos(ang) * (radStart + 4.0), isMajor ? 14.8 : 10.6, Math.sin(ang) * (radStart + 4.0)),
        new THREE.Vector3(Math.cos(ang) * (radStart - 0.8), isMajor ? 18.2 : 13.2, Math.sin(ang) * (radStart - 0.8)),
      ];
      const ribCurve = new THREE.CatmullRomCurve3(ribPts);
      const ribGeo = new THREE.TubeGeometry(ribCurve, 12, isMajor ? 0.68 : 0.46, 6, false);
      const ribMesh = new THREE.Mesh(ribGeo, boneMat);
      this.shrineBuilding.add(ribMesh);
    }

    // =========================================================================
    // PART B: FOUR-FACED DEMON MAW SANCTUM (y = 9.5m .. 25.5m)
    // =========================================================================
    // Inner pulsing blood-abyss heart visible through all 4 open fanged mouths!
    const coreChamber = new THREE.Mesh(new THREE.CylinderGeometry(6.2, 7.6, 15.0, 14), this.mawCoreMat);
    coreChamber.position.y = 17.0;
    this.shrineBuilding.add(coreChamber);

    // 4 Monumental Corner Pillars with Japanese bracket capitals (tokyō)
    const pillarOffsets = [
      [-8.4, -8.4],
      [8.4, -8.4],
      [8.4, 8.4],
      [-8.4, 8.4],
    ];
    for (const [px, pz] of pillarOffsets) {
      const pillar = new THREE.Mesh(new THREE.CylinderGeometry(1.35, 1.65, 16.8, 10), lacquerWoodMat);
      pillar.position.set(px, 17.5, pz);
      this.shrineBuilding.add(pillar);

      // Decorative crimson bands & bracket blocks near capital
      for (const bandY of [11.2, 22.8, 24.4]) {
        const band = new THREE.Mesh(new THREE.CylinderGeometry(1.72, 1.72, 0.72, 10), crimsonAccentMat);
        band.position.set(px, bandY, pz);
        this.shrineBuilding.add(band);
      }
      const bracket = new THREE.Mesh(new THREE.BoxGeometry(4.4, 1.6, 4.4), obsidianMat);
      bracket.position.set(px, 25.1, pz);
      this.shrineBuilding.add(bracket);
    }

    // FOUR-FACED GAPING DEMON MOUTHS (North, South, East, West) — 64 Sharp Curved Fangs!
    const fangGeo = new THREE.ConeGeometry(0.46, 3.4, 6);
    for (let side = 0; side < 4; side++) {
      const sideGroup = new THREE.Group();
      sideGroup.rotation.y = (side * Math.PI) / 2;

      // Upper sculpted curved jaw arch
      const upperJawCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-7.6, 21.8, 8.6),
        new THREE.Vector3(-4.2, 24.2, 9.6),
        new THREE.Vector3(0, 24.8, 10.2),
        new THREE.Vector3(4.2, 24.2, 9.6),
        new THREE.Vector3(7.6, 21.8, 8.6),
      ]);
      const upperJaw = new THREE.Mesh(new THREE.TubeGeometry(upperJawCurve, 14, 1.15, 7, false), obsidianMat);
      sideGroup.add(upperJaw);

      // Lower sculpted jaw ridge
      const lowerJawCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-7.4, 11.4, 8.6),
        new THREE.Vector3(-3.8, 9.8, 9.6),
        new THREE.Vector3(0, 9.5, 10.1),
        new THREE.Vector3(3.8, 9.8, 9.6),
        new THREE.Vector3(7.4, 11.4, 8.6),
      ]);
      const lowerJaw = new THREE.Mesh(new THREE.TubeGeometry(lowerJawCurve, 14, 1.05, 7, false), obsidianMat);
      sideGroup.add(lowerJaw);

      // 8 Upper Fangs pointing viciously DOWNWARD (longer canine fangs near outer edges!)
      for (let f = 0; f < 8; f++) {
        const u = (f / 7) * 2 - 1; // -1..+1
        const isCanine = f === 1 || f === 6;
        const fang = new THREE.Mesh(fangGeo, boneMat);
        const fx = u * 6.0;
        const fy = 23.6 - u * u * 1.45;
        const fz = 9.75 - u * u * 0.75;
        fang.position.set(fx, fy - (isCanine ? 1.55 : 1.05), fz);
        fang.rotation.x = Math.PI + 0.16; // Curve slightly inward into the maw
        fang.rotation.z = -u * 0.14;
        fang.scale.set(isCanine ? 1.35 : 0.92, isCanine ? 1.48 : 0.96, isCanine ? 1.35 : 0.92);
        sideGroup.add(fang);
      }

      // 8 Lower Fangs jutting viciously UPWARD!
      for (let f = 0; f < 8; f++) {
        const u = (f / 7) * 2 - 1;
        const isCanine = f === 1 || f === 6;
        const fang = new THREE.Mesh(fangGeo, boneMat);
        const fx = u * 5.7;
        const fy = 10.15 + u * u * 1.0;
        const fz = 9.65 - u * u * 0.7;
        fang.position.set(fx, fy + (isCanine ? 1.35 : 0.92), fz);
        fang.rotation.x = -0.18;
        fang.rotation.z = u * 0.12;
        fang.scale.set(isCanine ? 1.25 : 0.86, isCanine ? 1.32 : 0.88, isCanine ? 1.25 : 0.86);
        sideGroup.add(fang);
      }

      this.shrineBuilding.add(sideGroup);
    }

    // =========================================================================
    // PART C: DOUBLE-TIER CURVED JAPANESE IRIMOYA PAGODA ROOFS (y = 24.5m .. 48m)
    // =========================================================================
    // Tier 1 Main Sweeping Pagoda Roof (38m wide eaves with sharp upturned corners!)
    const roof1Geo = buildCurvedPagodaRoofGeometry(19.5, 9.2, 9.4, 4.8, 1.55);
    const roof1 = new THREE.Mesh(roof1Geo, roofMat);
    roof1.position.y = 24.6;
    this.shrineBuilding.add(roof1);

    // Tier 1 Crimson Ridge Beams sweeping to all 4 upturned corners!
    for (let c = 0; c < 4; c++) {
      const ang = (c * Math.PI) / 2 + Math.PI / 4;
      const cos = Math.cos(ang);
      const sin = Math.sin(ang);
      const ridgePts = [
        new THREE.Vector3(cos * 12.6, 34.1, sin * 12.6),
        new THREE.Vector3(cos * 21.5, 29.5, sin * 21.5),
        new THREE.Vector3(cos * 33.4, 29.8, sin * 33.4),
      ];
      const ridgeMesh = new THREE.Mesh(
        new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ridgePts), 12, 0.56, 6, false),
        crimsonAccentMat
      );
      this.shrineBuilding.add(ridgeMesh);

      // Hanging Skull-Chain & Glowing Blood Lantern under each of the 4 Tier-1 eaves!
      const lanternPivot = new THREE.Group();
      lanternPivot.position.set(cos * 29.5, 28.4, sin * 29.5);
      const chain = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 3.6, 5), obsidianMat);
      chain.position.y = -1.8;
      const lanternCapTop = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.15, 0.45, 8), obsidianMat);
      lanternCapTop.position.y = -3.7;
      const lanternBody = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 0.85, 2.3, 8), lanternGlowMat);
      lanternBody.position.y = -5.0;
      const lanternCapBot = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.45, 0.5, 8), obsidianMat);
      lanternCapBot.position.y = -6.3;
      lanternPivot.add(chain, lanternCapTop, lanternBody, lanternCapBot);
      this.shrineBuilding.add(lanternPivot);
      this.hangingLanterns.push({ pivot: lanternPivot, phase: c * 1.57 });
    }

    // Upper Sanctuary Story (between Tier 1 & Tier 2 Roofs, y = 33.5 .. 39.2m)
    const upperBox = new THREE.Mesh(new THREE.BoxGeometry(14.8, 5.8, 14.8), lacquerWoodMat);
    upperBox.position.y = 36.4;
    const upperCoreGlow = new THREE.Mesh(new THREE.BoxGeometry(15.2, 2.8, 15.2), this.mawCoreMat);
    upperCoreGlow.position.y = 36.2;
    this.shrineBuilding.add(upperBox, upperCoreGlow);

    // Vertical dark lattice bars framing the glowing upper story
    for (let s = 0; s < 4; s++) {
      const g = new THREE.Group();
      g.rotation.y = (s * Math.PI) / 2;
      for (let b = -3; b <= 3; b++) {
        const bar = new THREE.Mesh(new THREE.BoxGeometry(0.52, 5.8, 0.52), obsidianMat);
        bar.position.set(b * 2.1, 36.4, 7.65);
        g.add(bar);
      }
      this.shrineBuilding.add(g);
    }

    // Tier 2 Crown Pagoda Roof (25m wide sweeping eaves + dramatic horned ridge!)
    const roof2Geo = buildCurvedPagodaRoofGeometry(13.2, 4.6, 8.2, 4.4, 1.2);
    const roof2 = new THREE.Mesh(roof2Geo, roofMat);
    roof2.position.y = 38.6;
    this.shrineBuilding.add(roof2);

    // Tier 2 Corner Ridge Beams + 4 Upper Blood Lanterns
    for (let c = 0; c < 4; c++) {
      const ang = (c * Math.PI) / 2 + Math.PI / 4;
      const cos = Math.cos(ang);
      const sin = Math.sin(ang);
      const ridgePts = [
        new THREE.Vector3(cos * 6.2, 46.8, sin * 6.2),
        new THREE.Vector3(cos * 14.2, 42.6, sin * 14.2),
        new THREE.Vector3(cos * 22.8, 43.3, sin * 22.8),
      ];
      const ridgeMesh = new THREE.Mesh(
        new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ridgePts), 12, 0.46, 6, false),
        crimsonAccentMat
      );
      this.shrineBuilding.add(ridgeMesh);

      const lanternPivot = new THREE.Group();
      lanternPivot.position.set(cos * 19.6, 42.0, sin * 19.6);
      const chain = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 2.5, 5), obsidianMat);
      chain.position.y = -1.25;
      const body = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.6, 1.7, 8), lanternGlowMat);
      body.position.y = -3.1;
      lanternPivot.add(chain, body);
      this.shrineBuilding.add(lanternPivot);
      this.hangingLanterns.push({ pivot: lanternPivot, phase: c * 1.57 + 0.8 });
    }

    // =========================================================================
    // PART D: ICONIC BULL-SKULL CREST & SWEEPING 20m DEMON HORNS (y = 45m .. 56m)
    // =========================================================================
    // Grand Top Ridge Beam (ōmune) + Spired Finial
    const topRidge = new THREE.Mesh(new THREE.BoxGeometry(10.8, 1.8, 2.4), crimsonAccentMat);
    topRidge.position.y = 47.4;
    const crownSpire = new THREE.Mesh(new THREE.ConeGeometry(1.6, 6.2, 6), obsidianMat);
    crownSpire.position.y = 51.2;
    this.shrineBuilding.add(topRidge, crownSpire);

    // Sculpted Ox/Bull Skulls mounted on BOTH front (+Z) & back (-Z) gables with sweeping 3D Demon Horns!
    for (const faceSign of [1, -1]) {
      const crest = new THREE.Group();
      crest.position.set(0, 45.8, faceSign * 5.6);
      if (faceSign < 0) crest.rotation.y = Math.PI;

      // Elongated horned bull-skull cranium + snout
      const cranium = new THREE.Mesh(new THREE.DodecahedronGeometry(2.45, 1), boneMat);
      cranium.scale.set(1.05, 1.15, 0.95);
      const snout = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.75, 3.8, 7), boneMat);
      snout.position.set(0, -2.5, 0.8);
      snout.rotation.x = 0.25;
      // Glowing blood-crimson eye sockets on the bull skull!
      const eyeGeo = new THREE.SphereGeometry(0.52, 8, 8);
      const eyeL = new THREE.Mesh(eyeGeo, lanternGlowMat);
      eyeL.position.set(-1.15, -0.35, 1.9);
      const eyeR = new THREE.Mesh(eyeGeo, lanternGlowMat);
      eyeR.position.set(1.15, -0.35, 1.9);
      crest.add(cranium, snout, eyeL, eyeR);

      // Pair of MASSIVE Sweeping Curved Demon Horns (total span ~21m!)
      for (const hSign of [-1, 1]) {
        const hornCurve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(hSign * 1.8, 0.9, 0.2),
          new THREE.Vector3(hSign * 5.6, 2.8, 0.6),
          new THREE.Vector3(hSign * 9.4, 6.2, 1.4),
          new THREE.Vector3(hSign * 10.8, 10.6, 2.2),
        ]);
        const hornMesh = new THREE.Mesh(new THREE.TubeGeometry(hornCurve, 16, 0.68, 7, false), boneMat);
        // Taper horn tip sharply
        const hornTip = new THREE.Mesh(new THREE.ConeGeometry(0.68, 2.8, 7), boneMat);
        hornTip.position.set(hSign * 11.1, 11.8, 2.35);
        hornTip.rotation.z = -hSign * 0.28;
        hornTip.rotation.x = 0.2;
        crest.add(hornMesh, hornTip);
      }
      this.shrineBuilding.add(crest);
    }

    // =========================================================================
    // PART E: FOUR BLOOD-LACQUERED TORII GATES FLANKING THE SHRINE (25m out!)
    // =========================================================================
    for (let side = 0; side < 4; side++) {
      const torii = new THREE.Group();
      torii.rotation.y = (side * Math.PI) / 2;
      const dist = 25.5;

      // Twin Torii columns leaning subtly inward (authentic Japanese Torii proportion!)
      for (const s of [-1, 1]) {
        const col = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.88, 15.5, 10), lacquerWoodMat);
        col.position.set(s * 5.2, 7.6, dist);
        col.rotation.z = s * 0.045;
        const base = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.35, 2.0, 10), obsidianMat);
        base.position.set(s * 5.45, 1.0, dist);
        torii.add(col, base);
      }

      // Lower tie-beam (nuki)
      const nuki = new THREE.Mesh(new THREE.BoxGeometry(13.8, 0.95, 0.95), crimsonAccentMat);
      nuki.position.set(0, 12.2, dist);
      torii.add(nuki);

      // Upper sweeping curved lintel (kasagi) with upturned tips!
      const kasagiCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-8.4, 16.4, dist),
        new THREE.Vector3(-4.2, 15.2, dist),
        new THREE.Vector3(0, 15.0, dist),
        new THREE.Vector3(4.2, 15.2, dist),
        new THREE.Vector3(8.4, 16.4, dist),
      ]);
      const kasagi = new THREE.Mesh(new THREE.TubeGeometry(kasagiCurve, 14, 0.85, 6, false), obsidianMat);
      const kasagiTrim = new THREE.Mesh(new THREE.TubeGeometry(kasagiCurve, 14, 0.56, 6, false), crimsonAccentMat);
      kasagiTrim.position.y = -0.58;
      // Central seal tablet (gakuzuka)
      const tablet = new THREE.Mesh(new THREE.BoxGeometry(1.75, 2.9, 0.72), obsidianMat);
      tablet.position.set(0, 13.6, dist);
      const tabletGlow = new THREE.Mesh(new THREE.BoxGeometry(1.1, 2.1, 0.82), lanternGlowMat);
      tabletGlow.position.set(0, 13.6, dist);

      torii.add(kasagi, kasagiTrim, tablet, tabletGlow);
      this.shrineBuilding.add(torii);
    }
  }

  /**
   * Summons the Monumental Malevolent Shrine grounded firmly at y = 0 behind/beside the caster!
   */
  public activate(anchorPos: THREE.Vector3, facingYaw: number, duration = 10.0): void {
    this.active = true;
    this.collapsing = false;
    this.age = 0;
    this.collapseAge = 0;
    this.duration = duration;
    this.slashPulse = 1.0;

    // ALWAYS grounded at y = 0.0! Place shrine ~26m behind caster facing forward along caster's gaze
    // so you stand heroically in front of the Torii gate & 54m Demon Maw Temple (canon Shibuya/Shinjuku shot!)
    const fwdX = -Math.sin(facingYaw);
    const fwdZ = -Math.cos(facingYaw);
    this.center.set(anchorPos.x - fwdX * 26.0, 0.0, anchorPos.z - fwdZ * 26.0);

    this.rootGroup.position.copy(this.center);
    this.rootGroup.rotation.y = facingYaw;
    this.shrineBuilding.position.y = -54.0;
    this.shrineBuilding.scale.setScalar(1.0);
    this.rootGroup.visible = true;

    this.floorMat.uniforms.uExpand.value = 0.05;
    this.floorMat.uniforms.uFade.value = 1.0;

    // Immediate opening crimson slash storm burst!
    for (let i = 0; i < 14; i++) {
      this.spawnStormSlash(this.center, 45);
    }
  }

  public isPointInside(pos: THREE.Vector3): boolean {
    if (!this.active || this.collapsing) return false;
    const dx = pos.x - this.center.x;
    const dz = pos.z - this.center.z;
    return dx * dx + dz * dz <= this.radius * this.radius;
  }

  public getRemainingRatio(): number {
    if (!this.active || this.collapsing) return 0;
    return THREE.MathUtils.clamp(1 - this.age / Math.max(0.1, this.duration), 0, 1);
  }

  public getRemainingSeconds(): number {
    if (!this.active || this.collapsing) return 0;
    return Math.max(0, this.duration - this.age);
  }

  /**
   * Pulses the Shrine's Demon Maw core whenever a Sure-Hit Boss/Monolith slash fires!
   */
  public pulseSlashHeartbeat(focusPos?: THREE.Vector3): void {
    this.slashPulse = 1.0;
    if (focusPos) {
      for (let i = 0; i < 6; i++) {
        this.spawnStormSlash(focusPos, 18);
      }
    }
  }

  /**
   * Spawns a razor-sharp anime slash streak randomly inside the Domain (or focused around a target)!
   */
  public spawnStormSlash(aroundPos: THREE.Vector3, spreadRadius: number): void {
    const isDark = Math.random() < 0.34;
    const isWhite = !isDark && Math.random() < 0.45;
    const mat = new THREE.MeshBasicMaterial({
      color: isDark ? 0x090208 : isWhite ? 0xffffff : 0xff1634,
      transparent: true,
      opacity: 0.96,
      depthWrite: false,
      blending: isDark ? THREE.NormalBlending : THREE.AdditiveBlending,
      fog: false,
    });
    const mesh = new THREE.Mesh(this.slashGeo, mat);
    const ang = Math.random() * Math.PI * 2;
    const rad = Math.sqrt(Math.random()) * spreadRadius;
    mesh.position.set(
      aroundPos.x + Math.cos(ang) * rad,
      Math.max(1.2, aroundPos.y + (Math.random() - 0.35) * Math.min(60, spreadRadius * 0.65)),
      aroundPos.z + Math.sin(ang) * rad
    );
    mesh.rotation.set(
      (Math.random() - 0.5) * Math.PI,
      (Math.random() - 0.5) * Math.PI,
      (Math.random() - 0.5) * Math.PI
    );
    const startLen = 14 + Math.random() * 24;
    const endLen = startLen * 1.9;
    mesh.scale.set(1.25, 1.0, startLen);
    mesh.renderOrder = isDark ? 17 : 16;
    this.scene.add(mesh);

    this.slashStreaks.push({
      mesh,
      mat,
      age: 0,
      maxAge: 0.16 + Math.random() * 0.14,
      startLen,
      endLen,
    });
  }

  private spawnAltarMist(): void {
    const isEmber = Math.random() < 0.38;
    const mat = new THREE.MeshBasicMaterial({
      color: isEmber ? 0xff1c3c : 0x16040a,
      transparent: true,
      opacity: isEmber ? 0.72 : 0.48,
      depthWrite: false,
      blending: isEmber ? THREE.AdditiveBlending : THREE.NormalBlending,
      fog: false,
    });
    const mesh = new THREE.Mesh(this.mistGeo, mat);
    const ang = Math.random() * Math.PI * 2;
    const rad = 6 + Math.random() * 24;
    mesh.position.set(
      this.center.x + Math.cos(ang) * rad,
      1.5 + Math.random() * 14,
      this.center.z + Math.sin(ang) * rad
    );
    mesh.rotation.set(Math.random() * 6, Math.random() * 6, Math.random() * 6);
    mesh.renderOrder = 12;
    this.scene.add(mesh);

    this.mistParticles.push({
      mesh,
      mat,
      vel: new THREE.Vector3((Math.random() - 0.5) * 6, 8 + Math.random() * 12, (Math.random() - 0.5) * 6),
      age: 0,
      maxAge: 0.9 + Math.random() * 0.65,
      startScale: isEmber ? 0.35 : 1.4,
      endScale: isEmber ? 0.1 : 4.8,
    });
  }

  public update(dt: number, playerPos: THREE.Vector3, onCollapseStart?: () => void): void {
    this.globalTime += dt;
    this.slashPulse = Math.max(0, this.slashPulse - dt * 3.8);

    if (this.active) {
      this.floorMat.uniforms.uTime.value = this.globalTime;
      this.mawCoreMat.uniforms.uTime.value = this.globalTime;
      this.mawCoreMat.uniforms.uPulse.value = this.slashPulse;

      // Gently sway all 8 hanging blood lanterns in cursed wind!
      for (const l of this.hangingLanterns) {
        l.pivot.rotation.z = Math.sin(this.globalTime * 2.4 + l.phase) * 0.14;
        l.pivot.rotation.x = Math.cos(this.globalTime * 1.9 + l.phase) * 0.1;
      }

      if (!this.collapsing) {
        this.age += dt;
        // 0.0s .. 0.65s: Monumental eruption rising smoothly out of the earth!
        const riseT = THREE.MathUtils.clamp(this.age / 0.65, 0, 1);
        const easedRise = 1 - Math.pow(1 - riseT, 3.2);
        this.shrineBuilding.position.y = THREE.MathUtils.lerp(-54.0, 0.0, easedRise);
        // Open-Barrier Ground Seal sweeps explosively out to 200m!
        const expandT = THREE.MathUtils.clamp(this.age / 0.72, 0, 1);
        this.floorMat.uniforms.uExpand.value = 1 - Math.pow(1 - expandT, 2.8);
        this.floorMat.uniforms.uFade.value = 1.0;
        this.shrineLight.intensity = 10.0 + Math.sin(this.globalTime * 5.2) * 3.0 + this.slashPulse * 8.0;

        // Continuous Sure-Hit Cleave & Dismantle ambient slash storm across the Domain!
        this.stormTimer -= dt;
        if (this.stormTimer <= 0) {
          this.stormTimer = 0.065;
          // Mix slashes around Shrine, around Player's viewport area, and wide across the 200m arena!
          this.spawnStormSlash(this.center, 150);
          if (this.isPointInside(playerPos)) {
            this.spawnStormSlash(playerPos, 55);
          }
        }

        // Rising dark crimson mist & embers around the temple base
        this.mistTimer -= dt;
        if (this.mistTimer <= 0) {
          this.mistTimer = 0.075;
          this.spawnAltarMist();
        }

        if (this.age >= this.duration) {
          this.collapsing = true;
          this.collapseAge = 0;
          onCollapseStart?.();
        }
      } else {
        // Dramatic ash-dissolve & tectonic sink collapse over 1.35s
        this.collapseAge += dt;
        const ct = THREE.MathUtils.clamp(this.collapseAge / this.collapseDur, 0, 1);
        this.shrineBuilding.position.y = -Math.pow(ct, 2.2) * 56.0;
        this.floorMat.uniforms.uFade.value = 1 - ct;
        this.shrineLight.intensity = (1 - ct) * 10.0;
        if (Math.random() < 0.65) {
          this.spawnAltarMist();
        }
        if (ct >= 1) {
          this.active = false;
          this.collapsing = false;
          this.rootGroup.visible = false;
          this.shrineLight.intensity = 0;
        }
      }
    }

    // Update transient Domain slash streaks
    for (let i = this.slashStreaks.length - 1; i >= 0; i--) {
      const s = this.slashStreaks[i];
      s.age += dt;
      const t = s.age / s.maxAge;
      if (t >= 1) {
        this.scene.remove(s.mesh);
        s.mat.dispose();
        this.slashStreaks.splice(i, 1);
        continue;
      }
      const len = THREE.MathUtils.lerp(s.startLen, s.endLen, t);
      s.mesh.scale.set(1.25 * (1 - t * 0.55), 1.0, len);
      s.mat.opacity = (1 - t) * 0.96;
    }

    // Update rising cursed mist & blood embers
    for (let i = this.mistParticles.length - 1; i >= 0; i--) {
      const m = this.mistParticles[i];
      m.age += dt;
      const t = m.age / m.maxAge;
      if (t >= 1) {
        this.scene.remove(m.mesh);
        m.mat.dispose();
        this.mistParticles.splice(i, 1);
        continue;
      }
      m.mesh.position.addScaledVector(m.vel, dt);
      const sc = THREE.MathUtils.lerp(m.startScale, m.endScale, t);
      m.mesh.scale.setScalar(sc);
      m.mat.opacity = (1 - t) * (1 - t) * 0.6;
    }
  }

  public reset(): void {
    this.active = false;
    this.collapsing = false;
    this.age = 0;
    this.collapseAge = 0;
    this.slashPulse = 0;
    this.rootGroup.visible = false;
    this.shrineLight.intensity = 0;
    this.floorMat.uniforms.uExpand.value = 0;
    this.floorMat.uniforms.uFade.value = 0;

    for (const s of this.slashStreaks) {
      this.scene.remove(s.mesh);
      s.mat.dispose();
    }
    this.slashStreaks.length = 0;

    for (const m of this.mistParticles) {
      this.scene.remove(m.mesh);
      m.mat.dispose();
    }
    this.mistParticles.length = 0;
  }
}
