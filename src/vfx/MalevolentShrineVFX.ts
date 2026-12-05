import * as THREE from 'three';

/**
 * 「領域展開 · 伏魔御廚子」 MALEVOLENT SHRINE v2 — SHIBUYA COLOSSAL OVERHAUL
 * ============================================================================
 * Hand-crafted Procedural 3D Sculpted Architecture (~108m Tall Demon Monument!)
 * + 260m Open-Barrier Ground Seal + Sky Blood-Eclipse Vortex Dome + Cataclysmic 260-Slash Storm!
 *
 * Architectural Components (zero primitive slop — curved Irimoya roofs, sculpted anatomy, procedural textures):
 *  A. Massive Bone & Obsidian Altar Foundation + 420 Instanced Sculpted Human Skulls (layered skull mountain)
 *     + Swirling Liquid Blood Moat + 24 Curved Giant Ribcage Spikes cradling the temple
 *  B. 4-Faced Demon Maw Chamber: Thick jagged jaws, 96 double-row curved demon fangs, pulsing dark-crimson
 *     Cursed Core (MAW_CORE_FRAG), 4 glowing demon eyes above the maws, & 4 hanging cursed Shimenawa ropes
 *  C. Double-Tier Curved Japanese Irimoya Pagoda Roofs with upturned dragon-eaves, procedural Kawara roof-tile
 *     canvas texture + charred blood-lacquer wood grain, 8 ornate swaying blood lanterns + warm PointLights
 *  D. Dual Horned Bull/Ox-Skull Gable Crests with sweeping 40m-span 3D Demon Horns & Obsidian Finial Spire
 *  E. 8 Blood-Lacquered Japanese Torii Gates forming an inner & outer cursed processional ring
 *  F. 4 Towering Crimson-Black Cursed Energy Pillars + Rotating Shibuya Blood-Eclipse Sky Vortex Dome
 *  G. 260m Grounded Open-Barrier Seal Shader (SHRINE_FLOOR_FRAG) + 260-Blade Cataclysmic 3D Slash Storm
 *     (white-black Cleave razors, giant crimson-black X-crosses, & sweeping ground shred ribbons)
 *     + 380 Rising Ash/Dust/Blood Mist Particles + Expanding Heartbeat Shockwave Rings!
 */

const SHRINE_FLOOR_VERT = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vWorldPos;
  void main() {
    vUv = uv;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const SHRINE_FLOOR_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uOpacity;
  uniform float uPulse;
  uniform float uExpand;
  varying vec2 vUv;
  varying vec3 vWorldPos;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }
  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  void main() {
    vec2 p = vUv * 2.0 - 1.0;
    float r = length(p);
    if (r > 1.0) discard;

    float expandEdge = max(0.001, uExpand);
    float rn = r / expandEdge;
    if (rn > 1.0) discard;

    float ang = atan(p.y, p.x);

    // 1. Rippling Deep-Crimson Blood Lake directly around the Colossal Skull Mountain
    float nPool = noise(p * 11.0 + vec2(uTime * 0.45, -uTime * 0.35));
    float ripple = sin(r * 48.0 - uTime * 5.2 + nPool * 4.0) * 0.5 + 0.5;
    float bloodPool = 1.0 - smoothstep(0.11, 0.28 + nPool * 0.05, rn);
    float poolSheen = bloodPool * smoothstep(0.45, 0.92, ripple) * 0.65;

    // 2. Triple Open-Barrier Perimeter Seal Rings (260m outer border + mid cursed rings)
    float outerBand = smoothstep(0.91, 0.985, rn) * (1.0 - smoothstep(0.985, 1.0, rn));
    float outerRazor = 1.0 - smoothstep(0.002, 0.011, abs(rn - 0.982));
    float midRing1 = (1.0 - smoothstep(0.002, 0.009, abs(rn - 0.64))) * (0.55 + 0.45 * sin(ang * 24.0 + uTime * 2.6));
    float midRing2 = (1.0 - smoothstep(0.002, 0.008, abs(rn - 0.34))) * (0.6 + 0.4 * cos(ang * 16.0 - uTime * 3.2));

    // 3. Expanding Heartbeat Shockwave Ring pulsing outward from the Shrine Maw
    float waveR = fract(uTime * 0.85);
    float shockRing = (1.0 - smoothstep(0.005, 0.038, abs(rn - waveR))) * (1.0 - waveR) * 0.85;

    // 4. Radial Shattered-Earth Fissures & 16-Pointed Cursed Compass Spokes
    float spoke16 = abs(sin(ang * 8.0 + nPool * 0.22));
    float cracks = (1.0 - smoothstep(0.012, 0.048, spoke16))
      * smoothstep(0.08, 0.24, rn)
      * (1.0 - smoothstep(0.48, 0.96, rn));

    // 5. Relentless Shibuya Ground Slash-Grid Lattice (flickering micro-Cleave cuts across the whole 260m floor!)
    vec2 gridUv = p * 22.0;
    vec2 cellId = floor(gridUv);
    vec2 cellF = fract(gridUv) - 0.5;
    float rnd = hash(cellId + floor(uTime * 11.0));
    float rndAngle = hash(cellId * 1.7) * 3.14159;
    float cs = cos(rndAngle);
    float sn = sin(rndAngle);
    vec2 rCell = vec2(cellF.x * cs - cellF.y * sn, cellF.x * sn + cellF.y * cs);
    float slashCut = (1.0 - smoothstep(0.01, 0.042, abs(rCell.y)))
      * step(0.72, rnd)
      * smoothstep(0.10, 0.26, rn)
      * (1.0 - smoothstep(0.90, 0.995, rn));

    // 6. Dark Scorched Ground Veil inside the Open-Barrier Domain (Shibuya Dust Bowl!)
    float dustVeil = (1.0 - smoothstep(0.20, 0.98, rn)) * (0.28 + 0.16 * nPool);

    vec3 deepAbyss = vec3(0.04, 0.004, 0.01);
    vec3 bloodRed = vec3(0.76, 0.03, 0.09);
    vec3 brightCrimson = vec3(1.0, 0.16, 0.24);
    vec3 razorWhite = vec3(1.0, 0.94, 0.96);

    vec3 col = deepAbyss;
    col = mix(col, bloodRed, clamp(bloodPool * 0.95 + cracks * 0.72 + midRing1 * 0.65 + midRing2 * 0.75, 0.0, 1.0));
    col += brightCrimson * (poolSheen + outerBand * 1.55 + shockRing * 1.15 + uPulse * 0.36);
    col = mix(col, razorWhite, clamp(outerRazor * 0.95 + slashCut * 0.92 + shockRing * 0.35, 0.0, 1.0));

    float alpha = dustVeil
      + bloodPool * 0.86
      + outerBand * 0.95
      + outerRazor * 0.98
      + midRing1 * 0.55
      + midRing2 * 0.62
      + cracks * 0.58
      + shockRing * 0.75
      + slashCut * 0.92;
    alpha = clamp(alpha, 0.0, 0.96) * uOpacity;

    gl_FragColor = vec4(col, alpha);
  }
`;

const MAW_CORE_VERT = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vViewDir;
  varying vec3 vLocalPos;
  void main() {
    vLocalPos = position;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vNormal = normalize(mat3(modelMatrix) * normal);
    vViewDir = normalize(cameraPosition - wp.xyz);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const MAW_CORE_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uPulse;
  uniform float uOpacity;
  varying vec3 vNormal;
  varying vec3 vViewDir;
  varying vec3 vLocalPos;

  void main() {
    float ndv = abs(dot(normalize(vNormal), normalize(vViewDir)));
    float rim = pow(1.0 - ndv, 1.75);
    float swirl = sin(vLocalPos.y * 0.55 - uTime * 6.5 + atan(vLocalPos.z, vLocalPos.x) * 4.0) * 0.5 + 0.5;
    float vein = sin(vLocalPos.x * 0.9 + uTime * 5.2) * cos(vLocalPos.z * 0.9 - uTime * 4.6) * 0.5 + 0.5;
    vec3 abyss = vec3(0.03, 0.002, 0.006);
    vec3 crimson = vec3(1.0, 0.09, 0.17);
    vec3 hotCore = vec3(1.0, 0.72, 0.56);
    float energy = clamp(rim * 1.3 + smoothstep(0.52, 0.92, vein) * 0.55 + swirl * 0.35 + uPulse * 0.55, 0.0, 1.0);
    vec3 col = mix(abyss, crimson, energy);
    col = mix(col, hotCore, smoothstep(0.76, 1.0, energy));
    gl_FragColor = vec4(col * (1.25 + uPulse * 0.85), 0.96 * uOpacity);
  }
`;

const SKY_VORTEX_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const SKY_VORTEX_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uOpacity;
  uniform float uPulse;
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }
  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  void main() {
    vec2 p = vUv * 2.0 - 1.0;
    float r = length(p);
    if (r > 1.0) discard;
    float ang = atan(p.y, p.x);

    // Swirling apocalyptic Shibuya Blood-Eclipse cloud eye directly over the Shrine
    float spiral = ang * 4.0 + r * 9.0 - uTime * 1.85;
    float n1 = noise(vec2(cos(spiral) * 3.0 + uTime * 0.3, sin(spiral) * 3.0 - uTime * 0.2));
    float n2 = noise(p * 7.5 + vec2(uTime * 0.4, -uTime * 0.35));
    float clouds = smoothstep(0.22, 0.82, n1 * 0.6 + n2 * 0.4);

    float eyeHole = smoothstep(0.05, 0.24, r);
    float outerFade = 1.0 - smoothstep(0.55, 0.98, r);
    float ringGlow = (1.0 - smoothstep(0.02, 0.14, abs(r - 0.22))) * (0.75 + 0.25 * sin(ang * 8.0 + uTime * 4.0));

    vec3 darkStorm = vec3(0.05, 0.006, 0.015);
    vec3 bloodCloud = vec3(0.72, 0.03, 0.10);
    vec3 hotRed = vec3(1.0, 0.22, 0.26);

    vec3 col = mix(darkStorm, bloodCloud, clouds * 0.85);
    col += hotRed * (ringGlow * (0.9 + uPulse * 0.7) + smoothstep(0.68, 0.95, n2) * 0.35);

    float alpha = (clouds * 0.72 * eyeHole + ringGlow * 0.75) * outerFade * uOpacity;
    gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.88));
  }
`;

const SHRINE_MIST_VERT = /* glsl */ `
  attribute float aPhase;
  attribute float aSize;
  uniform float uTime;
  uniform float uOpacity;
  varying float vAlpha;
  varying float vTone;
  void main() {
    float t = fract(aPhase + uTime * 0.24);
    vec3 pos = position;
    float swirl = uTime * 0.65 + aPhase * 12.56;
    float drift = 2.5 + t * 14.0;
    pos.x += cos(swirl) * drift;
    pos.z += sin(swirl) * drift;
    pos.y += t * 96.0;
    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPos;
    gl_PointSize = clamp((aSize * 460.0) / max(1.0, -mvPos.z), 2.5, 48.0);
    vAlpha = sin(t * 3.14159) * uOpacity;
    vTone = fract(aPhase * 7.31);
  }
`;

const SHRINE_MIST_FRAG = /* glsl */ `
  varying float vAlpha;
  varying float vTone;
  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = length(c);
    if (d > 0.5) discard;
    float soft = pow(1.0 - d * 2.0, 1.55);
    vec3 emberRed = vec3(1.0, 0.14, 0.22);
    vec3 ashWhite = vec3(1.0, 0.88, 0.90);
    vec3 col = mix(emberRed, ashWhite, step(0.76, vTone));
    gl_FragColor = vec4(col, soft * vAlpha * 0.72);
  }
`;

/** Procedural Japanese Kawara curved roof-tile canvas texture with dark lacquer sheen */
function createRoofTileTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#10060a';
  ctx.fillRect(0, 0, 512, 512);

  const cols = 16;
  const rows = 14;
  const cw = 512 / cols;
  const rh = 512 / rows;

  for (let r = 0; r < rows; r++) {
    for (let col = 0; col < cols; col++) {
      const x = col * cw;
      const y = r * rh;
      const grad = ctx.createLinearGradient(x, y, x + cw, y + rh);
      grad.addColorStop(0, '#2a1218');
      grad.addColorStop(0.32, '#14070b');
      grad.addColorStop(0.75, '#070204');
      grad.addColorStop(1, '#36121b');
      ctx.fillStyle = grad;
      ctx.fillRect(x + 1, y + 1, cw - 2, rh - 2);

      // Curved bottom lip highlight with subtle crimson lacquer catch
      ctx.strokeStyle = 'rgba(210, 48, 72, 0.42)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(x + cw * 0.5, y + rh - 2, cw * 0.46, Math.PI * 0.08, Math.PI * 0.92);
      ctx.stroke();

      // Subtle pale specular ridge
      ctx.strokeStyle = 'rgba(255, 225, 232, 0.14)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x + 3, y + 2);
      ctx.lineTo(x + cw - 3, y + 2);
      ctx.stroke();
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 2);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Procedural charred crimson-lacquered ancient shrine wood grain texture */
function createCharredWoodTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 512;
  const ctx = c.getContext('2d')!;
  const bg = ctx.createLinearGradient(0, 0, 256, 0);
  bg.addColorStop(0, '#1e060b');
  bg.addColorStop(0.5, '#3b0913');
  bg.addColorStop(1, '#1a0509');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 256, 512);

  for (let i = 0; i < 64; i++) {
    const x = (i / 64) * 256;
    ctx.strokeStyle = i % 3 === 0 ? 'rgba(195, 24, 52, 0.28)' : 'rgba(8, 2, 4, 0.58)';
    ctx.lineWidth = 1.5 + (i % 4);
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.bezierCurveTo(x + Math.sin(i) * 8, 170, x - Math.cos(i) * 8, 340, x, 512);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Builds an authentic curved Japanese Irimoya pagoda roof with upturned flared dragon-eaves */
function buildCurvedPagodaRoofGeometry(
  baseHalf: number,
  topHalf: number,
  height: number,
  eaveFlare: number,
  segs = 18
): THREE.BufferGeometry {
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let side = 0; side < 4; side++) {
    const baseVertex = positions.length / 3;
    const rotY = (side * Math.PI) / 2;
    const cosY = Math.cos(rotY);
    const sinY = Math.sin(rotY);

    for (let iy = 0; iy <= segs; iy++) {
      const v = iy / segs; // 0 = bottom eave, 1 = ridge top
      const concave = Math.pow(1 - v, 2.05);
      const halfSpan = topHalf + (baseHalf - topHalf) * concave;
      const yBase = v * height;

      for (let ix = 0; ix <= segs; ix++) {
        const u = ix / segs;
        const sx = (u * 2 - 1) * halfSpan;
        const cornerFactor = Math.pow(Math.abs(u * 2 - 1), 2.25);
        const flareUp = cornerFactor * eaveFlare * Math.pow(1 - v, 1.35);
        const cornerOut = 1 + cornerFactor * 0.22 * (1 - v);

        const lx = sx * cornerOut;
        const lz = halfSpan * cornerOut;
        const ly = yBase + flareUp;

        const wx = lx * cosY + lz * sinY;
        const wz = -lx * sinY + lz * cosY;

        positions.push(wx, ly, wz);
        uvs.push(u, v);
      }
    }

    const row = segs + 1;
    for (let iy = 0; iy < segs; iy++) {
      for (let ix = 0; ix < segs; ix++) {
        const a = baseVertex + iy * row + ix;
        const b = a + 1;
        const c = a + row;
        const d = c + 1;
        indices.push(a, b, d, a, d, c);
      }
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/** Builds a sculpted stylized human skull geometry (cranium + hollow eye sockets + nasal cavity + jaw) */
function buildSculptedSkullGeometry(): THREE.BufferGeometry {
  const geo = new THREE.IcosahedronGeometry(1.0, 2);
  const pos = geo.getAttribute('position');
  const v = new THREE.Vector3();

  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    // Elongate cranium slightly backward and taper lower jaw
    v.x *= v.y < -0.1 ? 0.72 : 0.88;
    v.y *= 1.12;
    v.z *= v.y > 0 ? 1.02 : 0.85;

    // Carve deep eye sockets (+Z face)
    if (v.z > 0.32 && v.y > -0.14 && v.y < 0.36) {
      const leftEye = Math.hypot(v.x + 0.32, v.y - 0.11);
      const rightEye = Math.hypot(v.x - 0.32, v.y - 0.11);
      const dEye = Math.min(leftEye, rightEye);
      if (dEye < 0.27) {
        const depth = (1 - dEye / 0.27) * 0.42;
        v.z -= depth;
      }
    }
    // Carve nasal cavity
    if (v.z > 0.42 && v.y > -0.44 && v.y < -0.05 && Math.abs(v.x) < 0.15) {
      v.z -= 0.26;
    }
    // Prominent cheekbones & brow ridge
    if (v.z > 0.4 && Math.abs(v.y - 0.30) < 0.12 && Math.abs(v.x) < 0.56) {
      v.z += 0.11;
    }
    // Jawbone jutting down
    if (v.y < -0.35 && v.z > 0.06) {
      v.y -= 0.26 * (1 - Math.abs(v.x));
      v.z += 0.14;
    }
    pos.setXYZ(i, v.x, v.y, v.z);
  }
  geo.computeVertexNormals();
  return geo;
}

interface StormSlash {
  mesh: THREE.Mesh;
  mat: THREE.MeshBasicMaterial;
  age: number;
  life: number;
  startScaleX: number;
  startScaleY: number;
  vel: THREE.Vector3;
  spinZ: number;
}

interface PulseRing {
  mesh: THREE.Mesh;
  mat: THREE.MeshBasicMaterial;
  age: number;
  life: number;
  maxScale: number;
}

interface LevitatingRock {
  mesh: THREE.Mesh;
  baseOffset: THREE.Vector3;
  baseScale: THREE.Vector3;
  rotSpeed: THREE.Vector3;
  blastVel: THREE.Vector3;
}

const ERUPTION_DOME_VERT = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vViewDir;
  varying vec3 vLocalPos;
  void main() {
    vLocalPos = position;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vNormal = normalize(mat3(modelMatrix) * normal);
    vViewDir = normalize(cameraPosition - wp.xyz);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const ERUPTION_DOME_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uOpacity;
  varying vec3 vNormal;
  varying vec3 vViewDir;
  varying vec3 vLocalPos;

  void main() {
    float ndv = abs(dot(normalize(vNormal), normalize(vViewDir)));
    float rim = pow(1.0 - ndv, 2.2);
    float ang = atan(vLocalPos.z, vLocalPos.x);
    float slashes = abs(sin(ang * 24.0 + vLocalPos.y * 14.0 - uTime * 18.0));
    float lattice = 1.0 - smoothstep(0.02, 0.14, slashes);

    vec3 darkAbyss = vec3(0.08, 0.004, 0.014);
    vec3 bloodCrimson = vec3(1.0, 0.08, 0.18);
    vec3 razorWhite = vec3(1.0, 0.94, 0.96);

    vec3 col = mix(darkAbyss, bloodCrimson, clamp(rim * 1.45 + 0.25, 0.0, 1.0));
    col = mix(col, razorWhite, clamp(lattice * 0.85 + pow(rim, 3.2) * 0.75, 0.0, 1.0));
    float alpha = clamp((rim * 0.92 + lattice * 0.55 + 0.14) * uOpacity, 0.0, 0.95);
    gl_FragColor = vec4(col, alpha);
  }
`;

export class MalevolentShrineVFX {
  private readonly scene: THREE.Scene;
  private readonly rootGroup: THREE.Group;
  private readonly shrineBuilding: THREE.Group;
  private readonly floorMesh: THREE.Mesh;
  private readonly floorMat: THREE.ShaderMaterial;
  private readonly skyVortexMesh: THREE.Mesh;
  private readonly skyVortexMat: THREE.ShaderMaterial;
  private readonly mawCoreMat: THREE.ShaderMaterial;
  private readonly mistPoints: THREE.Points;
  private readonly mistMat: THREE.ShaderMaterial;
  private readonly shrineLight: THREE.PointLight;
  private readonly rimLight: THREE.PointLight;
  private readonly pillarMeshes: THREE.Mesh[] = [];
  private readonly lanterns: THREE.Object3D[] = [];
  private readonly stormSlashes: StormSlash[] = [];
  private readonly pulseRings: PulseRing[] = [];
  private readonly slashGeo: THREE.PlaneGeometry;
  private readonly crossSlashGeo: THREE.BufferGeometry;
  private readonly ringGeo: THREE.RingGeometry;

  // FIRST-SECOND RITUAL VISUALS (0.00s - 0.56s: Enmaten Singularity, Seal Rings, Vacuum Streaks, Levitating Debris!)
  private readonly ritualGroup: THREE.Group;
  private readonly ritualCoreMesh: THREE.Mesh;
  private readonly ritualOuterShell: THREE.Mesh;
  private readonly ritualRings: THREE.Mesh[] = [];
  private readonly ritualFloorRing: THREE.Mesh;
  private readonly ritualSkyBeacon: THREE.Mesh;
  private readonly ritualLight: THREE.PointLight;
  private readonly vacuumStreaks: { mesh: THREE.Mesh; dir: THREE.Vector3; phase: number; speed: number }[] = [];
  private readonly levitatingRocks: LevitatingRock[] = [];
  private rocksBlasting = false;
  private rocksBlastAge = 0;

  // ERUPTION IMPACT CATACLYSM (Tahap ke-2: Dual-Layer 285m Domes, 12 Radial Pillars, 16 Sky Lightning Bolts, & 12 Colossal Horizon Blades!)
  private readonly eruptionDome: THREE.Mesh;
  private readonly eruptionDomeMat: THREE.ShaderMaterial;
  private readonly eruptionInnerDome: THREE.Mesh;
  private readonly eruptionInnerMat: THREE.MeshBasicMaterial;
  private eruptionDomeAge = -1;
  private readonly eruptionDomeLife = 0.72;
  private readonly eruptionPillars: { mesh: THREE.Mesh; mat: THREE.MeshBasicMaterial; angle: number }[] = [];
  private readonly skyLightningBolts: { line: THREE.Line; mat: THREE.LineBasicMaterial; age: number; life: number }[] = [];
  private readonly horizonBlades: { mesh: THREE.Mesh; mat: THREE.MeshBasicMaterial; age: number; life: number; sx: number; sy: number }[] = [];

  public active = false;
  public readonly center = new THREE.Vector3();
  public readonly radius = 260.0; // Massive 260m Shibuya Open-Barrier Domain!
  private elapsed = 0;
  private duration = 14.0;
  private animTime = 0;
  private pulseGlow = 0;
  private stormSpawnAccum = 0;
  private collapseSoundFired = false;

  constructor(scene: THREE.Scene) {
    this.scene = scene;
    this.rootGroup = new THREE.Group();
    this.rootGroup.visible = false;
    this.scene.add(this.rootGroup);

    // 1. Grounded 260m Open-Barrier Domain Seal (strictly flush on ground y = 0.08!)
    this.floorMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uOpacity: { value: 0 },
        uPulse: { value: 0 },
        uExpand: { value: 0 },
      },
      vertexShader: SHRINE_FLOOR_VERT,
      fragmentShader: SHRINE_FLOOR_FRAG,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const floorGeo = new THREE.PlaneGeometry(this.radius * 2, this.radius * 2, 1, 1);
    floorGeo.rotateX(-Math.PI / 2);
    this.floorMesh = new THREE.Mesh(floorGeo, this.floorMat);
    this.floorMesh.position.y = 0.09;
    this.floorMesh.renderOrder = 2;
    this.rootGroup.add(this.floorMesh);

    // 2. Apocalyptic Shibuya Blood-Eclipse Sky Vortex Dome hovering 190m above the Shrine!
    this.skyVortexMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uOpacity: { value: 0 },
        uPulse: { value: 0 },
      },
      vertexShader: SKY_VORTEX_VERT,
      fragmentShader: SKY_VORTEX_FRAG,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const skyVortexGeo = new THREE.PlaneGeometry(this.radius * 2.55, this.radius * 2.55, 1, 1);
    skyVortexGeo.rotateX(Math.PI / 2);
    this.skyVortexMesh = new THREE.Mesh(skyVortexGeo, this.skyVortexMat);
    this.skyVortexMesh.position.y = 195;
    this.skyVortexMesh.renderOrder = 1;
    this.rootGroup.add(this.skyVortexMesh);

    // 3. Maw Pulsing Cursed Core Shader
    this.mawCoreMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uPulse: { value: 0 },
        uOpacity: { value: 1 },
      },
      vertexShader: MAW_CORE_VERT,
      fragmentShader: MAW_CORE_FRAG,
      transparent: true,
      depthWrite: true,
    });

    // 4. Dramatic Shrine Blood-Crimson Lighting (illuminates fangs, skulls, & curved pagoda eaves!)
    this.shrineLight = new THREE.PointLight(0xff1838, 0, 210, 1.35);
    this.shrineLight.position.set(0, 34, 0);
    this.rootGroup.add(this.shrineLight);

    this.rimLight = new THREE.PointLight(0xff5226, 0, 180, 1.5);
    this.rimLight.position.set(0, 86, 0);
    this.rootGroup.add(this.rimLight);

    // 5. Build the Colossal ~108m Procedural Sculpted 3D Demon Shrine!
    this.shrineBuilding = new THREE.Group();
    this.buildColossalSculptedShrine();
    // Monumental 1.85x Shibuya scale (~108m tall to horn tips!)
    this.shrineBuilding.scale.setScalar(1.85);
    this.rootGroup.add(this.shrineBuilding);

    // 6. 4 Towering Blood-Crimson Energy Pillars bracketing the Domain!
    const pillarGeo = new THREE.CylinderGeometry(1.4, 3.6, 210, 10, 1, true);
    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI) / 2 + Math.PI / 4;
      const pMat = new THREE.MeshBasicMaterial({
        color: 0xff1632,
        transparent: true,
        opacity: 0.24,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
      });
      const pillar = new THREE.Mesh(pillarGeo, pMat);
      pillar.position.set(Math.cos(ang) * 95, 105, Math.sin(ang) * 95);
      this.pillarMeshes.push(pillar);
      this.rootGroup.add(pillar);
    }

    // 7. 380 Rising Cursed Ash, Blood-Mist & Bone-Dust Particles across the 260m Domain
    const mistCount = 380;
    const mistPos = new Float32Array(mistCount * 3);
    const mistPhase = new Float32Array(mistCount);
    const mistSize = new Float32Array(mistCount);
    for (let i = 0; i < mistCount; i++) {
      const a = Math.random() * Math.PI * 2;
      const dist = 16 + Math.pow(Math.random(), 0.72) * (this.radius * 0.94);
      mistPos[i * 3] = Math.cos(a) * dist;
      mistPos[i * 3 + 1] = Math.random() * 14;
      mistPos[i * 3 + 2] = Math.sin(a) * dist;
      mistPhase[i] = Math.random();
      mistSize[i] = 1.6 + Math.random() * 3.8;
    }
    const mistGeo = new THREE.BufferGeometry();
    mistGeo.setAttribute('position', new THREE.BufferAttribute(mistPos, 3));
    mistGeo.setAttribute('aPhase', new THREE.BufferAttribute(mistPhase, 1));
    mistGeo.setAttribute('aSize', new THREE.BufferAttribute(mistSize, 1));
    this.mistMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uOpacity: { value: 0 },
      },
      vertexShader: SHRINE_MIST_VERT,
      fragmentShader: SHRINE_MIST_FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    this.mistPoints = new THREE.Points(mistGeo, this.mistMat);
    this.mistPoints.frustumCulled = false;
    this.rootGroup.add(this.mistPoints);

    // 8. Shared Geometries for the Cataclysmic 260-Slash Storm & Heartbeat Shockwave Rings
    this.slashGeo = new THREE.PlaneGeometry(1, 1);
    this.crossSlashGeo = this.buildXCrossSlashGeometry();
    this.ringGeo = new THREE.RingGeometry(0.86, 1.0, 48);
    this.ringGeo.rotateX(-Math.PI / 2);

    // 9. FIRST-SECOND RITUAL VISUAL SUITE (0.00s - 0.56s: Instant Sakuga Vacuum Implosion & Levitating Rubble!)
    this.ritualGroup = new THREE.Group();
    this.ritualGroup.visible = false;
    this.scene.add(this.ritualGroup);

    this.ritualCoreMesh = new THREE.Mesh(
      new THREE.SphereGeometry(0.55, 20, 20),
      new THREE.MeshBasicMaterial({ color: 0x050004 })
    );
    this.ritualOuterShell = new THREE.Mesh(
      new THREE.SphereGeometry(0.76, 20, 20),
      new THREE.MeshBasicMaterial({
        color: 0xff1434,
        transparent: true,
        opacity: 0.85,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        wireframe: true,
      })
    );
    this.ritualGroup.add(this.ritualCoreMesh, this.ritualOuterShell);

    const ringRadii = [1.5, 2.35, 3.4];
    for (let i = 0; i < 3; i++) {
      const rMesh = new THREE.Mesh(
        new THREE.TorusGeometry(ringRadii[i], 0.045 + i * 0.015, 8, 48),
        new THREE.MeshBasicMaterial({
          color: i === 1 ? 0xffffff : 0xff1838,
          transparent: true,
          opacity: 0.92,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      );
      this.ritualRings.push(rMesh);
      this.ritualGroup.add(rMesh);
    }

    this.ritualLight = new THREE.PointLight(0xff1434, 0, 75, 1.4);
    this.ritualGroup.add(this.ritualLight);

    // 48 High-Speed Inward Vacuum Energy Streaks rushing into the Singularity!
    const streakGeo = new THREE.BoxGeometry(0.08, 0.08, 3.8);
    for (let i = 0; i < 48; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: i % 3 === 0 ? 0xffffff : i % 3 === 1 ? 0xff1632 : 0x160208,
        transparent: true,
        opacity: 0.9,
        blending: i % 3 === 2 ? THREE.NormalBlending : THREE.AdditiveBlending,
        depthWrite: false,
      });
      const sm = new THREE.Mesh(streakGeo, mat);
      const dir = new THREE.Vector3(Math.random() - 0.5, (Math.random() - 0.5) * 0.85, Math.random() - 0.5).normalize();
      this.ritualGroup.add(sm);
      this.vacuumStreaks.push({
        mesh: sm,
        dir,
        phase: Math.random(),
        speed: 2.2 + Math.random() * 2.4,
      });
    }

    // Ground Pre-Fissure Seal + Vertical Blood-Beacon Pillar under the player during the 0.56s ritual!
    this.ritualFloorRing = new THREE.Mesh(
      new THREE.RingGeometry(0.72, 1.0, 48),
      new THREE.MeshBasicMaterial({
        color: 0xff1634,
        transparent: true,
        opacity: 0.9,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
      })
    );
    this.ritualFloorRing.rotation.x = -Math.PI / 2;
    this.ritualFloorRing.visible = false;
    this.scene.add(this.ritualFloorRing);

    this.ritualSkyBeacon = new THREE.Mesh(
      new THREE.CylinderGeometry(1.2, 6.8, 260, 14, 1, true),
      new THREE.MeshBasicMaterial({
        color: 0xff1430,
        transparent: true,
        opacity: 0.55,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
      })
    );
    this.ritualSkyBeacon.visible = false;
    this.scene.add(this.ritualSkyBeacon);

    // 28 Anti-Gravity Levitating Arena Rubble Chunks that rise during ritual & EXPLODE outward on eruption!
    const rockGeo = new THREE.DodecahedronGeometry(1.0, 0);
    const rockMat = new THREE.MeshStandardMaterial({
      color: 0x26141a,
      emissive: 0x520612,
      emissiveIntensity: 0.55,
      roughness: 0.78,
    });
    for (let i = 0; i < 28; i++) {
      const ang = (i / 28) * Math.PI * 2 + Math.random() * 0.2;
      const dist = 7 + Math.random() * 22;
      const rm = new THREE.Mesh(rockGeo, rockMat);
      const bs = new THREE.Vector3(
        0.55 + Math.random() * 1.1,
        0.45 + Math.random() * 0.9,
        0.55 + Math.random() * 1.1
      );
      rm.scale.copy(bs);
      rm.visible = false;
      this.scene.add(rm);
      this.levitatingRocks.push({
        mesh: rm,
        baseOffset: new THREE.Vector3(Math.cos(ang) * dist, 0.6 + Math.random() * 1.5, Math.sin(ang) * dist),
        baseScale: bs,
        rotSpeed: new THREE.Vector3((Math.random() - 0.5) * 6, (Math.random() - 0.5) * 6, (Math.random() - 0.5) * 6),
        blastVel: new THREE.Vector3(),
      });
    }

    // 10. STAGE-2 ERUPTION IMPACT CATACLYSM: Dual-Layer 285m Domes + 12 Towering 185m Radial Blood Pillars!
    this.eruptionDomeMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uOpacity: { value: 0 },
      },
      vertexShader: ERUPTION_DOME_VERT,
      fragmentShader: ERUPTION_DOME_FRAG,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
    });
    const domeGeo = new THREE.SphereGeometry(1.0, 32, 20, 0, Math.PI * 2, 0, Math.PI * 0.54);
    this.eruptionDome = new THREE.Mesh(domeGeo, this.eruptionDomeMat);
    this.eruptionDome.visible = false;
    this.scene.add(this.eruptionDome);

    this.eruptionInnerMat = new THREE.MeshBasicMaterial({
      color: 0xffd8de,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
      wireframe: false,
    });
    this.eruptionInnerDome = new THREE.Mesh(domeGeo, this.eruptionInnerMat);
    this.eruptionInnerDome.visible = false;
    this.scene.add(this.eruptionInnerDome);

    // 12 Towering Radial Blood-Fire Eruption Pillars (185m tall) sweeping 360° outward on Stage 2!
    const ePillarGeo = new THREE.CylinderGeometry(1.1, 4.8, 185, 8, 1, true);
    for (let i = 0; i < 12; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: i % 3 === 0 ? 0xffffff : 0xff1434,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
      });
      const pm = new THREE.Mesh(ePillarGeo, mat);
      pm.visible = false;
      this.scene.add(pm);
      this.eruptionPillars.push({ mesh: pm, mat, angle: (i / 12) * Math.PI * 2 });
    }
  }

  /** Builds a sharp tapered X-Cross 3D slash blade geometry for violent Shibuya Cleave bursts */
  private buildXCrossSlashGeometry(): THREE.BufferGeometry {
    const verts = new Float32Array([
      // Blade A (/)
      -0.55, -0.55, 0, -0.45, -0.58, 0, 0.55, 0.55, 0,
      -0.55, -0.55, 0, 0.55, 0.55, 0, 0.45, 0.58, 0,
      // Blade B (\)
      -0.55, 0.55, 0, 0.55, -0.55, 0, 0.45, -0.58, 0,
      -0.55, 0.55, 0, 0.45, -0.58, 0, -0.45, 0.58, 0,
    ]);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(verts, 3));
    return geo;
  }

  /** Constructs the monumental sculpted Malevolent Shrine architecture (base scale ~58m -> x1.85 = ~108m!) */
  private buildColossalSculptedShrine(): void {
    const roofTex = createRoofTileTexture();
    const woodTex = createCharredWoodTexture();

    const obsidianMat = new THREE.MeshStandardMaterial({
      color: 0x160a0f,
      roughness: 0.72,
      metalness: 0.34,
    });
    const darkStoneMat = new THREE.MeshStandardMaterial({
      color: 0x26141a,
      roughness: 0.86,
      metalness: 0.14,
    });
    const lacquerWoodMat = new THREE.MeshStandardMaterial({
      map: woodTex,
      color: 0x8a1426,
      roughness: 0.42,
      metalness: 0.24,
      emissive: 0x26030a,
      emissiveIntensity: 0.55,
    });
    const roofTileMat = new THREE.MeshStandardMaterial({
      map: roofTex,
      color: 0x26121a,
      roughness: 0.46,
      metalness: 0.38,
      emissive: 0x1a040a,
      emissiveIntensity: 0.35,
      side: THREE.DoubleSide,
    });
    const crimsonAccentMat = new THREE.MeshStandardMaterial({
      color: 0xd61a36,
      emissive: 0x82081b,
      emissiveIntensity: 0.95,
      roughness: 0.28,
      metalness: 0.32,
    });
    const boneMat = new THREE.MeshStandardMaterial({
      color: 0xe6dac5,
      roughness: 0.58,
      metalness: 0.08,
      emissive: 0x220c10,
      emissiveIntensity: 0.25,
    });
    const stainedBoneMat = new THREE.MeshStandardMaterial({
      color: 0xcab0a0,
      roughness: 0.66,
      metalness: 0.06,
      emissive: 0x2b080e,
      emissiveIntensity: 0.32,
    });
    const ropeMat = new THREE.MeshStandardMaterial({
      color: 0x2c0a12,
      emissive: 0x440614,
      emissiveIntensity: 0.4,
      roughness: 0.85,
    });
    const shidePaperMat = new THREE.MeshStandardMaterial({
      color: 0xfff0f2,
      emissive: 0xff2848,
      emissiveIntensity: 0.55,
      roughness: 0.4,
      side: THREE.DoubleSide,
    });
    const lanternGlowMat = new THREE.MeshBasicMaterial({
      color: 0xff3048,
    });
    const eyeGlowMat = new THREE.MeshBasicMaterial({
      color: 0xff1c36,
    });

    // =========================================================================
    // PART A: MASSIVE SKULL MOUNTAIN FOUNDATION (420 Sculpted Skulls + 24 Giant Ribs!)
    // =========================================================================
    const lowerMound = new THREE.Mesh(new THREE.CylinderGeometry(16.8, 25.0, 5.2, 16), darkStoneMat);
    lowerMound.position.y = 2.6;
    const midMound = new THREE.Mesh(new THREE.CylinderGeometry(13.2, 18.2, 5.6, 14), obsidianMat);
    midMound.position.y = 7.4;
    const upperDeck = new THREE.Mesh(new THREE.CylinderGeometry(12.4, 13.8, 2.2, 10), crimsonAccentMat);
    upperDeck.position.y = 10.6;
    this.shrineBuilding.add(lowerMound, midMound, upperDeck);

    // 420 Instanced Sculpted Human Skulls piling organically into a terrifying Shibuya skull hill!
    const skullGeo = buildSculptedSkullGeometry();
    const skullCount = 420;
    const skullInst = new THREE.InstancedMesh(skullGeo, boneMat, skullCount);
    const dummy = new THREE.Object3D();
    const tmpCol = new THREE.Color();
    for (let i = 0; i < skullCount; i++) {
      const layer = i / skullCount;
      const tierY = 0.8 + Math.pow(layer, 0.86) * 10.4;
      const radiusBand = 24.4 * (1 - layer * 0.49) + Math.sin(i * 3.7) * 1.15;
      const angle = i * 2.39996 + Math.sin(i * 0.85) * 0.16; // Golden angle distribution
      const s = 0.85 + ((i * 37) % 100) / 100 * 1.05;

      dummy.position.set(Math.cos(angle) * radiusBand, tierY, Math.sin(angle) * radiusBand);
      dummy.rotation.set(
        ((i % 7) - 3) * 0.17,
        angle + Math.PI * 0.5 + ((i % 5) - 2) * 0.24,
        ((i % 9) - 4) * 0.12
      );
      dummy.scale.setScalar(s);
      dummy.updateMatrix();
      skullInst.setMatrixAt(i, dummy.matrix);

      // Subtle bone-to-bloodstained hue variation per skull
      tmpCol.setHSL(0.06 - (i % 5) * 0.012, 0.28 + (i % 4) * 0.09, 0.66 + (i % 6) * 0.045);
      skullInst.setColorAt(i, tmpCol);
    }
    skullInst.instanceMatrix.needsUpdate = true;
    if (skullInst.instanceColor) skullInst.instanceColor.needsUpdate = true;
    this.shrineBuilding.add(skullInst);

    // 24 Monumental Curved Ribcage Bones erupting around the skull mountain to cradle the demon mouth!
    for (let i = 0; i < 24; i++) {
      const ang = (i / 24) * Math.PI * 2;
      const isMajor = i % 2 === 0;
      const ribCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(Math.cos(ang) * 14.5, 4.0, Math.sin(ang) * 14.5),
        new THREE.Vector3(Math.cos(ang) * (isMajor ? 22.8 : 19.6), isMajor ? 10.5 : 8.5, Math.sin(ang) * (isMajor ? 22.8 : 19.6)),
        new THREE.Vector3(Math.cos(ang) * (isMajor ? 20.4 : 17.5), isMajor ? 19.8 : 16.0, Math.sin(ang) * (isMajor ? 20.4 : 17.5)),
        new THREE.Vector3(Math.cos(ang) * (isMajor ? 14.8 : 13.6), isMajor ? 26.8 : 21.8, Math.sin(ang) * (isMajor ? 14.8 : 13.6)),
      ]);
      const ribGeo = new THREE.TubeGeometry(ribCurve, 14, isMajor ? 0.86 : 0.62, 7, false);
      const ribMesh = new THREE.Mesh(ribGeo, isMajor ? boneMat : stainedBoneMat);
      this.shrineBuilding.add(ribMesh);
    }

    // =========================================================================
    // PART B: 4-FACED DEMON MAW (96 Double-Row Fangs + Glowing Eyes + Shimenawa!)
    // =========================================================================
    const mawCore = new THREE.Mesh(new THREE.CylinderGeometry(8.4, 9.2, 16.0, 18), this.mawCoreMat);
    mawCore.position.y = 18.8;
    this.shrineBuilding.add(mawCore);

    // 4 Corner Blood-Lacquered Obsidian Pillars with carved capitals
    for (let c = 0; c < 4; c++) {
      const ca = (c * Math.PI) / 2 + Math.PI / 4;
      const dist = 12.6;
      const px = Math.cos(ca) * dist;
      const pz = Math.sin(ca) * dist;
      const pillar = new THREE.Mesh(new THREE.CylinderGeometry(1.45, 1.95, 17.5, 10), lacquerWoodMat);
      pillar.position.set(px, 19.2, pz);
      const bandMid = new THREE.Mesh(new THREE.TorusGeometry(1.75, 0.34, 8, 14), crimsonAccentMat);
      bandMid.rotation.x = Math.PI / 2;
      bandMid.position.set(px, 19.2, pz);
      const cap = new THREE.Mesh(new THREE.BoxGeometry(4.2, 1.8, 4.2), obsidianMat);
      cap.position.set(px, 27.6, pz);
      this.shrineBuilding.add(pillar, bandMid, cap);
    }

    // 4 Demon Maw Faces: Thick Crimson Gums, 96 Double-Row Curved Fangs, Twin Demon Eyes, & Shimenawa!
    const fangOuterGeo = new THREE.ConeGeometry(0.68, 4.2, 6);
    const fangInnerGeo = new THREE.ConeGeometry(0.42, 2.8, 5);
    for (let side = 0; side < 4; side++) {
      const faceGroup = new THREE.Group();
      faceGroup.rotation.y = (side * Math.PI) / 2;

      // Upper & lower curved jaw arches
      const upperJaw = new THREE.Mesh(new THREE.BoxGeometry(16.8, 2.4, 3.0), obsidianMat);
      upperJaw.position.set(0, 26.8, 9.8);
      const upperGum = new THREE.Mesh(new THREE.BoxGeometry(15.6, 1.1, 2.8), crimsonAccentMat);
      upperGum.position.set(0, 25.4, 10.1);
      const lowerJaw = new THREE.Mesh(new THREE.BoxGeometry(16.6, 2.1, 3.0), obsidianMat);
      lowerJaw.position.set(0, 11.4, 9.8);
      const lowerGum = new THREE.Mesh(new THREE.BoxGeometry(15.4, 1.0, 2.7), crimsonAccentMat);
      lowerGum.position.set(0, 12.6, 10.0);
      faceGroup.add(upperJaw, upperGum, lowerJaw, lowerGum);

      // Outer row: 7 upper + 7 lower giant fangs per face (56 outer fangs)
      for (let f = 0; f < 7; f++) {
        const t = (f / 6) * 2 - 1;
        const fx = t * 6.5;
        const fScale = 1.25 - Math.abs(t) * 0.25 + (f === 1 || f === 5 ? 0.35 : 0); // Extra-long canines!

        const topF = new THREE.Mesh(fangOuterGeo, boneMat);
        topF.position.set(fx, 23.6, 10.7);
        topF.rotation.x = Math.PI - 0.16;
        topF.scale.set(1.0, fScale, 1.0);

        const botF = new THREE.Mesh(fangOuterGeo, stainedBoneMat);
        botF.position.set(fx, 14.3, 10.5);
        botF.rotation.x = 0.16;
        botF.scale.set(0.95, fScale * 0.88, 0.95);
        faceGroup.add(topF, botF);
      }

      // Inner row: 5 upper + 5 lower serrated razor fangs per face (40 inner fangs -> 96 total!)
      for (let f = 0; f < 5; f++) {
        const t = (f / 4) * 2 - 1;
        const fx = t * 5.0;
        const inTop = new THREE.Mesh(fangInnerGeo, stainedBoneMat);
        inTop.position.set(fx, 24.1, 8.9);
        inTop.rotation.x = Math.PI + 0.12;
        const inBot = new THREE.Mesh(fangInnerGeo, stainedBoneMat);
        inBot.position.set(fx, 13.8, 8.8);
        inBot.rotation.x = -0.12;
        faceGroup.add(inTop, inBot);
      }

      // Twin Slanted Glowing Demon Eyes peering menacingly above each Maw!
      for (const es of [-1, 1]) {
        const eyeFrame = new THREE.Mesh(new THREE.BoxGeometry(3.4, 1.2, 0.8), obsidianMat);
        eyeFrame.position.set(es * 4.4, 28.4, 10.9);
        eyeFrame.rotation.z = -es * 0.22;
        const eyeIris = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.56, 0.92), eyeGlowMat);
        eyeIris.position.set(es * 4.4, 28.4, 11.0);
        eyeIris.rotation.z = -es * 0.22;
        faceGroup.add(eyeFrame, eyeIris);
      }

      // Cursed Shimenawa (Sacred Twisted Rope + 5 Glowing Shide Paper Talismans!) draped across each face
      const ropeCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-8.8, 27.2, 11.8),
        new THREE.Vector3(-4.2, 25.4, 12.3),
        new THREE.Vector3(0, 24.8, 12.5),
        new THREE.Vector3(4.2, 25.4, 12.3),
        new THREE.Vector3(8.8, 27.2, 11.8),
      ]);
      const ropeMesh = new THREE.Mesh(new THREE.TubeGeometry(ropeCurve, 14, 0.62, 7, false), ropeMat);
      faceGroup.add(ropeMesh);
      for (let s = -2; s <= 2; s++) {
        const pt = ropeCurve.getPoint((s + 2.5) / 5);
        const shide = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 2.8), shidePaperMat);
        shide.position.set(pt.x, pt.y - 1.65, pt.z + 0.15);
        shide.rotation.z = s * 0.08;
        faceGroup.add(shide);
      }

      this.shrineBuilding.add(faceGroup);
    }

    // =========================================================================
    // PART C: DOUBLE-TIER CURVED IRIMOYA PAGODA ROOFS + 8 SWAYING BLOOD LANTERNS
    // =========================================================================
    const lowerRoofGeo = buildCurvedPagodaRoofGeometry(23.5, 11.2, 9.6, 4.8, 18);
    const lowerRoof = new THREE.Mesh(lowerRoofGeo, roofTileMat);
    lowerRoof.position.y = 27.2;
    this.shrineBuilding.add(lowerRoof);

    // Glowing Crimson Eave Rim + Decorative Rafter Beams under Tier-1 Roof
    const lowerTrim = new THREE.Mesh(new THREE.BoxGeometry(22.4, 1.35, 22.4), crimsonAccentMat);
    lowerTrim.position.y = 27.8;
    const midWall = new THREE.Mesh(new THREE.BoxGeometry(15.6, 8.2, 15.6), lacquerWoodMat);
    midWall.position.y = 39.2;
    const midBand = new THREE.Mesh(new THREE.BoxGeometry(16.8, 1.4, 16.8), obsidianMat);
    midBand.position.y = 43.0;
    this.shrineBuilding.add(lowerTrim, midWall, midBand);

    // Tier-2 Upper Sweeping Curved Roof
    const upperRoofGeo = buildCurvedPagodaRoofGeometry(18.6, 5.2, 9.2, 4.4, 16);
    const upperRoof = new THREE.Mesh(upperRoofGeo, roofTileMat);
    upperRoof.position.y = 43.2;
    this.shrineBuilding.add(upperRoof);

    // 8 Ornate Blood Lanterns hanging from all 4 corners of both roof tiers (swaying dynamically!)
    const lanternPositions: [number, number, number][] = [
      [-23.0, 31.2, -23.0],
      [23.0, 31.2, -23.0],
      [-23.0, 31.2, 23.0],
      [23.0, 31.2, 23.0],
      [-17.8, 46.8, -17.8],
      [17.8, 46.8, -17.8],
      [-17.8, 46.8, 17.8],
      [17.8, 46.8, 17.8],
    ];
    for (const [lx, ly, lz] of lanternPositions) {
      const pivot = new THREE.Group();
      pivot.position.set(lx, ly, lz);
      const chain = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 3.0, 6), obsidianMat);
      chain.position.y = -1.5;
      const body = new THREE.Mesh(new THREE.CylinderGeometry(0.88, 0.72, 2.6, 8), lanternGlowMat);
      body.position.y = -3.8;
      const capTop = new THREE.Mesh(new THREE.ConeGeometry(1.18, 0.9, 8), obsidianMat);
      capTop.position.y = -2.25;
      const capBot = new THREE.Mesh(new THREE.CylinderGeometry(0.86, 0.4, 0.65, 8), obsidianMat);
      capBot.position.y = -5.25;
      pivot.add(chain, body, capTop, capBot);
      this.lanterns.push(pivot);
      this.shrineBuilding.add(pivot);
    }

    // =========================================================================
    // PART D: DUAL OX-SKULL CRESTS WITH 40M-SPAN SWEEPING DEMON HORNS + FINIAL SPIRE
    // =========================================================================
    const topRidge = new THREE.Mesh(new THREE.BoxGeometry(12.2, 2.2, 2.8), crimsonAccentMat);
    topRidge.position.y = 52.6;
    const crownSpire = new THREE.Mesh(new THREE.ConeGeometry(1.9, 7.6, 6), obsidianMat);
    crownSpire.position.y = 57.2;
    this.shrineBuilding.add(topRidge, crownSpire);

    for (const faceSign of [1, -1]) {
      const crest = new THREE.Group();
      crest.position.set(0, 50.8, faceSign * 6.2);
      if (faceSign < 0) crest.rotation.y = Math.PI;

      const cranium = new THREE.Mesh(new THREE.DodecahedronGeometry(2.85, 1), boneMat);
      cranium.scale.set(1.08, 1.18, 0.96);
      const snout = new THREE.Mesh(new THREE.CylinderGeometry(1.25, 2.0, 4.4, 7), boneMat);
      snout.position.set(0, -2.9, 0.9);
      snout.rotation.x = 0.25;

      const eyeGeo = new THREE.SphereGeometry(0.62, 8, 8);
      const eyeL = new THREE.Mesh(eyeGeo, eyeGlowMat);
      eyeL.position.set(-1.35, -0.4, 2.2);
      const eyeR = new THREE.Mesh(eyeGeo, eyeGlowMat);
      eyeR.position.set(1.35, -0.4, 2.2);
      crest.add(cranium, snout, eyeL, eyeR);

      // Sweeping Giant Demon Horns (at 1.85x scale = ~44m horn span!)
      for (const hSign of [-1, 1]) {
        const hornCurve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(hSign * 2.1, 1.0, 0.2),
          new THREE.Vector3(hSign * 6.6, 3.2, 0.7),
          new THREE.Vector3(hSign * 11.2, 7.4, 1.6),
          new THREE.Vector3(hSign * 12.6, 13.0, 2.6),
        ]);
        const hornMesh = new THREE.Mesh(new THREE.TubeGeometry(hornCurve, 16, 0.82, 7, false), boneMat);
        const hornTip = new THREE.Mesh(new THREE.ConeGeometry(0.82, 3.4, 7), boneMat);
        hornTip.position.set(hSign * 12.9, 14.5, 2.8);
        hornTip.rotation.z = -hSign * 0.28;
        hornTip.rotation.x = 0.22;
        crest.add(hornMesh, hornTip);
      }
      this.shrineBuilding.add(crest);
    }

    // =========================================================================
    // PART E: 8 BLOOD-LACQUERED TORII GATES (Inner Sanctum + Outer Processional Ring!)
    // =========================================================================
    const toriiConfigs = [
      { dist: 27.5, scale: 1.0, offsetAngle: 0 },
      { dist: 44.0, scale: 1.28, offsetAngle: Math.PI / 4 },
    ];
    for (const cfg of toriiConfigs) {
      for (let side = 0; side < 4; side++) {
        const torii = new THREE.Group();
        torii.rotation.y = (side * Math.PI) / 2 + cfg.offsetAngle;
        const dist = cfg.dist;
        const sc = cfg.scale;

        for (const s of [-1, 1]) {
          const col = new THREE.Mesh(new THREE.CylinderGeometry(0.72 * sc, 0.95 * sc, 16.0 * sc, 10), lacquerWoodMat);
          col.position.set(s * 5.4 * sc, 7.9 * sc, dist);
          col.rotation.z = s * 0.045;
          const base = new THREE.Mesh(new THREE.CylinderGeometry(1.22 * sc, 1.44 * sc, 2.1 * sc, 10), obsidianMat);
          base.position.set(s * 5.65 * sc, 1.05 * sc, dist);
          torii.add(col, base);
        }

        const nuki = new THREE.Mesh(new THREE.BoxGeometry(14.4 * sc, 1.0 * sc, 1.0 * sc), crimsonAccentMat);
        nuki.position.set(0, 12.6 * sc, dist);
        torii.add(nuki);

        const kasagiCurve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(-8.8 * sc, 17.0 * sc, dist),
          new THREE.Vector3(-4.4 * sc, 15.6 * sc, dist),
          new THREE.Vector3(0, 15.4 * sc, dist),
          new THREE.Vector3(4.4 * sc, 15.6 * sc, dist),
          new THREE.Vector3(8.8 * sc, 17.0 * sc, dist),
        ]);
        const kasagi = new THREE.Mesh(new THREE.TubeGeometry(kasagiCurve, 14, 0.9 * sc, 6, false), obsidianMat);
        const kasagiTrim = new THREE.Mesh(new THREE.TubeGeometry(kasagiCurve, 14, 0.6 * sc, 6, false), crimsonAccentMat);
        kasagiTrim.position.y = -0.62 * sc;
        const tablet = new THREE.Mesh(new THREE.BoxGeometry(1.85 * sc, 3.0 * sc, 0.78 * sc), obsidianMat);
        tablet.position.set(0, 14.0 * sc, dist);
        const tabletGlow = new THREE.Mesh(new THREE.BoxGeometry(1.18 * sc, 2.2 * sc, 0.88 * sc), lanternGlowMat);
        tabletGlow.position.set(0, 14.0 * sc, dist);

        torii.add(kasagi, kasagiTrim, tablet, tabletGlow);
        this.shrineBuilding.add(torii);
      }
    }
  }

  /**
   * FIRST-SECOND VISUALS (0.00s - 0.56s):
   * - Instant Enmaten Black-Crimson Singularity right in front of the player/camera!
   * - 3 Spinning Seal Rings compressing tighter + 48 Vacuum Energy Streaks sucking inward!
   * - 28 Anti-Gravity Levitating Arena Rubble chunks rising & trembling!
   * - Blood-Red Sky Pillar & Pre-Fissure Ground Seal tearing open beneath you!
   */
  public setRitualState(
    active: boolean,
    anchorPos: THREE.Vector3,
    forward: THREE.Vector3,
    progress: number,
    isFp: boolean,
    dt: number
  ): void {
    if (!active) {
      this.ritualGroup.visible = false;
      this.ritualFloorRing.visible = false;
      this.ritualSkyBeacon.visible = false;
      this.ritualLight.intensity = 0;
      if (!this.rocksBlasting) {
        for (const r of this.levitatingRocks) r.mesh.visible = false;
      }
      return;
    }

    this.rocksBlasting = false;
    this.ritualGroup.visible = true;
    this.ritualFloorRing.visible = true;
    this.ritualSkyBeacon.visible = true;

    const p = THREE.MathUtils.clamp(progress, 0, 1);
    // Position Singularity right in front of hands/camera so the FIRST FRAME is unmistakably dramatic!
    const distInFront = isFp ? 3.2 : 4.2;
    const corePos = anchorPos.clone().addScaledVector(forward, distInFront);
    corePos.y += isFp ? -0.35 : 1.1;
    this.ritualGroup.position.copy(corePos);

    // Vacuum compression: starts wide & furious, collapses into a hyper-dense white-hot point right at p -> 1.0!
    const compress = 1.0 - p * 0.62;
    const pulse = 1.0 + Math.sin(this.animTime * 42) * 0.12;
    this.ritualCoreMesh.scale.setScalar((0.55 + p * 0.75) * compress * pulse);
    this.ritualOuterShell.scale.setScalar((1.15 + p * 1.45) * compress);
    this.ritualOuterShell.rotation.y += dt * 11;
    this.ritualOuterShell.rotation.x -= dt * 8;
    this.ritualLight.intensity = 16 + p * 38;

    // 3 Spinning Seal Rings tightening rapidly around the Singularity
    for (let i = 0; i < this.ritualRings.length; i++) {
      const ring = this.ritualRings[i];
      ring.rotation.x = this.animTime * (6 + i * 3.5) + i * 1.1;
      ring.rotation.y = this.animTime * (5 + i * 2.8) * (i % 2 === 0 ? 1 : -1);
      ring.scale.setScalar((1.65 - p * 1.15) * (0.9 + i * 0.14));
    }

    // 48 Vacuum Energy Streaks shooting INWARD toward the Singularity
    for (const st of this.vacuumStreaks) {
      st.phase = (st.phase + dt * st.speed * (1.0 + p * 1.6)) % 1.0;
      const dist = (1.0 - st.phase) * (16.0 - p * 6.0);
      st.mesh.position.copy(st.dir).multiplyScalar(dist);
      st.mesh.lookAt(corePos);
      st.mesh.scale.set(1.0 + p * 0.8, 1.0 + p * 0.8, 0.7 + st.phase * 1.8);
    }

    // Pre-Fissure Ground Seal expanding under caster + Blood Sky Pillar
    this.ritualFloorRing.position.set(anchorPos.x, 0.18, anchorPos.z);
    this.ritualFloorRing.scale.setScalar(8 + p * 46);
    this.ritualFloorRing.rotation.z = this.animTime * 4.5;

    this.ritualSkyBeacon.position.set(anchorPos.x, 130, anchorPos.z);
    const beaconW = 1.6 - p * 1.05; // Tightens into a laser beam right before exploding!
    this.ritualSkyBeacon.scale.set(beaconW, 1, beaconW);

    // Anti-Gravity Levitating Arena Rubble rising & shaking violently around the player!
    for (let i = 0; i < this.levitatingRocks.length; i++) {
      const r = this.levitatingRocks[i];
      r.mesh.visible = true;
      r.mesh.scale.copy(r.baseScale);
      const lift = Math.pow(p, 1.35) * (7.5 + (i % 5) * 2.6);
      const jitter = Math.sin(this.animTime * 48 + i) * 0.28 * p;
      r.mesh.position.set(
        anchorPos.x + r.baseOffset.x * (1.0 - p * 0.14) + jitter,
        Math.max(0.5, r.baseOffset.y + lift),
        anchorPos.z + r.baseOffset.z * (1.0 - p * 0.14) - jitter
      );
      r.mesh.rotation.x += r.rotSpeed.x * dt * (1 + p * 2);
      r.mesh.rotation.y += r.rotSpeed.y * dt * (1 + p * 2);
    }
  }

  /**
   * Unfolds Malevolent Shrine at ground level (y = 0) behind the caster, facing forward!
   * Launches the 280m Eruption Dome Shell + 60-Blade Slash Tsunami sweeping straight past the camera!
   */
  public activate(anchorPos: THREE.Vector3, facingYaw: number, duration = 14.0): void {
    const fwdX = -Math.sin(facingYaw);
    const fwdZ = -Math.cos(facingYaw);
    // Grounded 58m behind caster so the towering 108m Shrine looms right behind you in epic Shibuya framing!
    this.center.set(anchorPos.x - fwdX * 58.0, 0.0, anchorPos.z - fwdZ * 58.0);
    this.rootGroup.position.copy(this.center);
    this.shrineBuilding.rotation.y = facingYaw + Math.PI;
    this.shrineBuilding.position.y = -76.0; // Erupts violently out of the shattered earth!

    // End ritual visuals & BLAST all 28 levitating rocks outward violently!
    this.ritualGroup.visible = false;
    this.ritualFloorRing.visible = false;
    this.ritualSkyBeacon.visible = false;
    this.ritualLight.intensity = 0;
    this.rocksBlasting = true;
    this.rocksBlastAge = 0;
    for (const r of this.levitatingRocks) {
      r.mesh.visible = true;
      const out = r.mesh.position.clone().sub(anchorPos);
      if (out.lengthSq() < 0.1) out.set(Math.random() - 0.5, 0.5, Math.random() - 0.5);
      out.normalize();
      r.blastVel.copy(out).multiplyScalar(75 + Math.random() * 55);
      r.blastVel.y += 18 + Math.random() * 24;
    }

    // Launch Dual-Layer 285m Eruption Domes + 12 Radial Blood-Fire Pillars centered at the player so Stage 2 VISCERALLY engulfs the camera!
    this.eruptionDomeAge = 0;
    this.eruptionDome.visible = true;
    this.eruptionDome.position.set(anchorPos.x, 0.0, anchorPos.z);
    this.eruptionDome.scale.setScalar(6.0);
    this.eruptionInnerDome.visible = true;
    this.eruptionInnerDome.position.set(anchorPos.x, 0.0, anchorPos.z);
    this.eruptionInnerDome.scale.setScalar(3.0);

    for (const ep of this.eruptionPillars) {
      ep.mesh.visible = true;
      ep.mesh.position.set(
        anchorPos.x + Math.cos(ep.angle) * 16,
        92.5,
        anchorPos.z + Math.sin(ep.angle) * 16
      );
      ep.mat.opacity = 0.92;
    }

    this.active = true;
    this.elapsed = 0;
    this.duration = duration;
    this.animTime = 0;
    this.pulseGlow = 2.4;
    this.stormSpawnAccum = 0;
    this.collapseSoundFired = false;
    this.rootGroup.visible = true;

    // 1. 4 Cataclysmic Ground Shockwave Rings (both Shrine foundation geyser & caster perimeter!)
    this.spawnHeartbeatRing(275, 0.96, 0xff1634);
    this.spawnHeartbeatRing(230, 0.72, 0xffffff);
    this.spawnHeartbeatRing(170, 0.56, 0xff3858);
    this.spawnHeartbeatRing(95, 0.42, 0xffffff);

    // 2. 16 Jagged Black-Crimson Sky Lightning Bolts hammering down from the Blood Vortex onto the arena & Shrine!
    for (let i = 0; i < 16; i++) {
      const ang = (i / 16) * Math.PI * 2 + Math.random() * 0.25;
      const dist = i < 6 ? 18 + Math.random() * 36 : 42 + Math.random() * 145;
      const basePt = i < 6 ? this.center : anchorPos;
      this.spawnSkyLightningBolt(
        new THREE.Vector3(basePt.x + Math.cos(ang) * dist, 0, basePt.z + Math.sin(ang) * dist),
        i % 3 === 0 ? 0xffffff : 0xff1634
      );
    }

    // 3. 12 Colossal Horizon-Spanning 3D Razor Blades (90-160m long!) ripping straight across the sky in front of the player!
    const fwdVec = new THREE.Vector3(fwdX, 0, fwdZ).normalize();
    const rightVec = new THREE.Vector3(-fwdZ, 0, fwdX).normalize();
    for (let i = 0; i < 12; i++) {
      const distAhead = 22 + i * 11 + Math.random() * 12;
      const sideOff = (Math.random() - 0.5) * 44;
      const height = 8 + Math.random() * 48;
      const pos = anchorPos
        .clone()
        .addScaledVector(fwdVec, distAhead)
        .addScaledVector(rightVec, sideOff);
      pos.y = height;
      this.spawnHorizonBlade(pos, facingYaw, i % 3 === 0);
    }

    // 4. 85 High-Speed Tsunami Slashes rushing RIGHT PAST the player's camera toward the Boss & 260m horizon!
    for (let i = 0; i < 85; i++) {
      const sideOff = (Math.random() - 0.5) * 82;
      const fwdOff = -18 + Math.random() * 165;
      const spawnPt = anchorPos
        .clone()
        .addScaledVector(fwdVec, fwdOff)
        .addScaledVector(rightVec, sideOff);
      this.spawnStormSlash(spawnPt, 26, i % 2 === 0, fwdVec.clone().multiplyScalar(135 + Math.random() * 105));
    }
  }

  /** Spawns a jagged branching 3D lightning bolt hammering down 195m from the Blood Sky Vortex */
  private spawnSkyLightningBolt(groundPt: THREE.Vector3, colorHex: number): void {
    const segs = 14;
    const pts: THREE.Vector3[] = [];
    for (let s = 0; s <= segs; s++) {
      const t = s / segs;
      const jitter = s === 0 || s === segs ? 0 : (1 - Math.abs(t - 0.5)) * 12.0;
      pts.push(
        new THREE.Vector3(
          groundPt.x + (Math.random() - 0.5) * jitter,
          t * 195,
          groundPt.z + (Math.random() - 0.5) * jitter
        )
      );
    }
    const geo = new THREE.BufferGeometry().setFromPoints(pts);
    const mat = new THREE.LineBasicMaterial({
      color: colorHex,
      transparent: true,
      opacity: 1.0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const line = new THREE.Line(geo, mat);
    this.scene.add(line);
    this.skyLightningBolts.push({ line, mat, age: 0, life: 0.34 + Math.random() * 0.28 });
  }

  /** Spawns a colossal 90-160m horizon-spanning razor blade tearing across the player's field of view */
  private spawnHorizonBlade(pos: THREE.Vector3, facingYaw: number, isWhiteCore: boolean): void {
    const mat = new THREE.MeshBasicMaterial({
      color: isWhiteCore ? 0xffffff : 0xff1434,
      transparent: true,
      opacity: 0.98,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(this.slashGeo, mat);
    mesh.position.copy(pos);
    mesh.rotation.set(
      (Math.random() - 0.5) * 0.45,
      facingYaw + (Math.random() - 0.5) * 0.4,
      (Math.random() - 0.5) * Math.PI * 0.88
    );
    const sx = 95 + Math.random() * 70;
    const sy = isWhiteCore ? 1.4 + Math.random() * 1.2 : 2.6 + Math.random() * 2.4;
    mesh.scale.set(sx, sy, 1);
    this.scene.add(mesh);
    this.horizonBlades.push({ mesh, mat, age: 0, life: 0.38 + Math.random() * 0.24, sx, sy });
  }

  public isPointInside(pos: THREE.Vector3): boolean {
    if (!this.active) return false;
    const dx = pos.x - this.center.x;
    const dz = pos.z - this.center.z;
    return dx * dx + dz * dz <= this.radius * this.radius;
  }

  public getRemainingRatio(): number {
    if (!this.active) return 0;
    return Math.max(0, 1 - this.elapsed / Math.max(0.1, this.duration));
  }

  public getRemainingSeconds(): number {
    if (!this.active) return 0;
    return Math.max(0, this.duration - this.elapsed);
  }

  /** Triggers an intense Domain Heartbeat pulse (expanding crimson shockwave + violent slash barrage!) */
  public pulseSlashHeartbeat(focusPos?: THREE.Vector3): void {
    if (!this.active) return;
    this.pulseGlow = 1.45;
    this.spawnHeartbeatRing(245, 0.72, 0xff1e3a);
    const target = focusPos ?? this.center;
    const count = focusPos ? 16 : 12;
    for (let i = 0; i < count; i++) {
      this.spawnStormSlash(target, focusPos ? 26 : 120, i % 2 === 0);
    }
  }

  /** Spawns an expanding ground-hugging crimson/white shockwave ring from the Shrine */
  private spawnHeartbeatRing(maxScale: number, life: number, colorHex: number): void {
    if (this.pulseRings.length > 10) return;
    const mat = new THREE.MeshBasicMaterial({
      color: colorHex,
      transparent: true,
      opacity: 0.92,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(this.ringGeo, mat);
    mesh.position.set(this.center.x, 1.2 + Math.random() * 1.4, this.center.z);
    mesh.scale.setScalar(18);
    this.scene.add(mesh);
    this.pulseRings.push({ mesh, mat, age: 0, life, maxScale });
  }

  /** Spawns a razor-sharp 3D Shibuya storm slash (white-black Cleave arc or giant crimson X-Cross!) */
  public spawnStormSlash(
    aroundPos: THREE.Vector3,
    spreadRadius = 75,
    forceCross = false,
    extraVel?: THREE.Vector3
  ): void {
    if (this.stormSlashes.length > 280) return;
    const isCross = forceCross || Math.random() < 0.36;
    const isWhiteCore = Math.random() < 0.45;

    const mat = new THREE.MeshBasicMaterial({
      color: isWhiteCore ? 0xffffff : Math.random() < 0.72 ? 0xff1632 : 0x0a0206,
      transparent: true,
      opacity: 0.98,
      blending: isWhiteCore || !isCross ? THREE.AdditiveBlending : THREE.NormalBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(isCross ? this.crossSlashGeo : this.slashGeo, mat);

    const ang = Math.random() * Math.PI * 2;
    const r = Math.pow(Math.random(), 0.7) * spreadRadius;
    const h = 1.5 + Math.random() * 56.0;
    mesh.position.set(aroundPos.x + Math.cos(ang) * r, h, aroundPos.z + Math.sin(ang) * r);
    mesh.rotation.set(
      (Math.random() - 0.5) * Math.PI * 0.85,
      Math.random() * Math.PI * 2,
      (Math.random() - 0.5) * Math.PI
    );

    const sx = isCross ? 16 + Math.random() * 28 : 20 + Math.random() * 48;
    const sy = isCross ? sx : 0.42 + Math.random() * 1.1;
    mesh.scale.set(sx, sy, 1);
    this.scene.add(mesh);

    const vel = new THREE.Vector3(
      (Math.random() - 0.5) * 44,
      (Math.random() - 0.5) * 28,
      (Math.random() - 0.5) * 44
    );
    if (extraVel) vel.add(extraVel);
    this.stormSlashes.push({
      mesh,
      mat,
      age: 0,
      life: extraVel ? 0.34 + Math.random() * 0.2 : isCross ? 0.21 + Math.random() * 0.14 : 0.13 + Math.random() * 0.12,
      startScaleX: sx,
      startScaleY: sy,
      vel,
      spinZ: (Math.random() - 0.5) * 4.2,
    });
  }

  public update(dt: number, playerPos: THREE.Vector3, onCollapseStart?: () => void): void {
    this.animTime += dt;

    // Update Dual-Layer Eruption Domes + 12 Towering Radial Blood-Fire Pillars sweeping past the camera!
    if (this.eruptionDomeAge >= 0) {
      this.eruptionDomeAge += dt;
      if (this.eruptionDomeAge >= this.eruptionDomeLife) {
        this.eruptionDomeAge = -1;
        this.eruptionDome.visible = false;
        this.eruptionInnerDome.visible = false;
        for (const ep of this.eruptionPillars) ep.mesh.visible = false;
      } else {
        const t = this.eruptionDomeAge / this.eruptionDomeLife;
        const ease = 1 - Math.pow(1 - t, 3.0);
        this.eruptionDome.scale.setScalar(6.0 + ease * 285.0);
        this.eruptionDomeMat.uniforms.uTime.value = this.animTime;
        this.eruptionDomeMat.uniforms.uOpacity.value = Math.pow(1 - t, 1.35) * 0.98;

        // Inner white-hot pressure dome trails 0.09s behind for a brutal double-slap shockwave!
        const innerT = Math.max(0, (this.eruptionDomeAge - 0.08) / (this.eruptionDomeLife - 0.08));
        const innerEase = 1 - Math.pow(1 - innerT, 2.8);
        this.eruptionInnerDome.scale.setScalar(3.0 + innerEase * 255.0);
        this.eruptionInnerMat.opacity = innerT > 0 ? Math.pow(1 - innerT, 1.8) * 0.42 : 0;

        // 12 Radial Blood-Fire Pillars roar outward 360° (16m -> 178m!)
        const pRad = 16.0 + ease * 162.0;
        const pFade = Math.pow(1 - t, 1.45);
        const cx = this.eruptionDome.position.x;
        const cz = this.eruptionDome.position.z;
        for (const ep of this.eruptionPillars) {
          ep.mesh.position.set(cx + Math.cos(ep.angle) * pRad, 92.5, cz + Math.sin(ep.angle) * pRad);
          ep.mesh.scale.set(1.0 + ease * 2.2, 1.0, 1.0 + ease * 2.2);
          ep.mat.opacity = pFade * 0.78;
        }
      }
    }

    // Update 16 Jagged Sky Lightning Bolts
    for (let i = this.skyLightningBolts.length - 1; i >= 0; i--) {
      const b = this.skyLightningBolts[i];
      b.age += dt;
      if (b.age >= b.life) {
        this.scene.remove(b.line);
        b.line.geometry.dispose();
        b.mat.dispose();
        this.skyLightningBolts.splice(i, 1);
        continue;
      }
      const flicker = Math.sin(this.animTime * 95 + i * 3.1) > -0.25 ? 1.0 : 0.25;
      b.mat.opacity = (1 - b.age / b.life) * flicker;
    }

    // Update 12 Colossal Horizon-Spanning Razor Blades
    for (let i = this.horizonBlades.length - 1; i >= 0; i--) {
      const hb = this.horizonBlades[i];
      hb.age += dt;
      if (hb.age >= hb.life) {
        this.scene.remove(hb.mesh);
        hb.mat.dispose();
        this.horizonBlades.splice(i, 1);
        continue;
      }
      const t = hb.age / hb.life;
      hb.mesh.scale.set(hb.sx * (1 + t * 0.55), Math.max(0.06, hb.sy * (1 - t * 0.88)), 1);
      hb.mat.opacity = Math.pow(1 - t, 1.4);
    }

    // Update Blasting Levitating Rubble chunks flying outward after eruption!
    if (this.rocksBlasting) {
      this.rocksBlastAge += dt;
      if (this.rocksBlastAge >= 1.15) {
        this.rocksBlasting = false;
        for (const r of this.levitatingRocks) r.mesh.visible = false;
      } else {
        const fade = Math.max(0.05, 1 - this.rocksBlastAge / 1.15);
        for (const r of this.levitatingRocks) {
          r.blastVel.y -= 42 * dt;
          r.mesh.position.addScaledVector(r.blastVel, dt);
          if (r.mesh.position.y < 0.4) {
            r.mesh.position.y = 0.4;
            r.blastVel.y *= -0.35;
          }
          r.mesh.rotation.x += r.rotSpeed.x * dt * 3;
          r.mesh.rotation.y += r.rotSpeed.y * dt * 3;
          r.mesh.scale.copy(r.baseScale).multiplyScalar(fade);
        }
      }
    }

    // Update active storm slashes (independent of active flag so trailing blades finish cleanly!)
    for (let i = this.stormSlashes.length - 1; i >= 0; i--) {
      const s = this.stormSlashes[i];
      s.age += dt;
      if (s.age >= s.life) {
        this.scene.remove(s.mesh);
        s.mat.dispose();
        this.stormSlashes.splice(i, 1);
        continue;
      }
      const t = s.age / s.life;
      s.mesh.position.addScaledVector(s.vel, dt);
      s.mesh.rotation.z += s.spinZ * dt;
      const stretch = 1 + t * 0.65;
      const thin = Math.max(0.05, 1 - t * 0.82);
      s.mesh.scale.set(s.startScaleX * stretch, s.startScaleY * thin, 1);
      s.mat.opacity = (1 - t) * (1 - t * 0.4);
    }

    // Update expanding heartbeat shockwave rings
    for (let i = this.pulseRings.length - 1; i >= 0; i--) {
      const pr = this.pulseRings[i];
      pr.age += dt;
      if (pr.age >= pr.life) {
        this.scene.remove(pr.mesh);
        pr.mat.dispose();
        this.pulseRings.splice(i, 1);
        continue;
      }
      const t = pr.age / pr.life;
      const ease = 1 - Math.pow(1 - t, 2.4);
      pr.mesh.scale.setScalar(18 + ease * pr.maxScale);
      pr.mat.opacity = (1 - t) * (1 - t) * 0.88;
    }

    if (!this.active) return;

    this.elapsed += dt;
    this.pulseGlow = Math.max(0, this.pulseGlow - dt * 2.4);

    // Explosive Monumental Rise (0..0.42s with violent overshoot ground-slam!) -> Full Reign -> Collapse (last 0.95s)
    const riseT = Math.min(1, this.elapsed / 0.42);
    const riseEase = 1 - Math.pow(1 - riseT, 3.6);
    const overshoot = riseT < 1 ? Math.sin(riseT * Math.PI) * 5.2 : 0;
    const rem = this.duration - this.elapsed;

    let collapseFade = 1.0;
    if (rem <= 0.95) {
      if (!this.collapseSoundFired) {
        this.collapseSoundFired = true;
        onCollapseStart?.();
      }
      collapseFade = Math.max(0, rem / 0.95);
    }

    if (this.elapsed >= this.duration) {
      this.active = false;
      this.rootGroup.visible = false;
      this.shrineLight.intensity = 0;
      this.rimLight.intensity = 0;
      return;
    }

    // Explosive monumental rise + overshoot slam & dramatic crumble-sink at domain end
    const baseY = (1 - riseEase) * -76.0 + overshoot - (1 - collapseFade) * 62.0;
    const rumble = riseT < 1 ? Math.sin(this.animTime * 65) * 1.15 * (1 - riseT) : 0;
    this.shrineBuilding.position.set(rumble, baseY, -rumble * 0.6);

    // Update shaders & dramatic lighting
    const expandProgress = Math.min(1, this.elapsed / 0.42);
    const vis = riseEase * collapseFade;
    this.floorMat.uniforms.uTime.value = this.animTime;
    this.floorMat.uniforms.uOpacity.value = vis;
    this.floorMat.uniforms.uPulse.value = this.pulseGlow;
    this.floorMat.uniforms.uExpand.value = expandProgress;

    this.skyVortexMat.uniforms.uTime.value = this.animTime;
    this.skyVortexMat.uniforms.uOpacity.value = vis * 0.92;
    this.skyVortexMat.uniforms.uPulse.value = this.pulseGlow;
    this.skyVortexMesh.rotation.y = this.animTime * 0.14;

    this.mawCoreMat.uniforms.uTime.value = this.animTime;
    this.mawCoreMat.uniforms.uPulse.value = this.pulseGlow;
    this.mawCoreMat.uniforms.uOpacity.value = vis;

    this.mistMat.uniforms.uTime.value = this.animTime;
    this.mistMat.uniforms.uOpacity.value = vis;

    this.shrineLight.intensity = (18 + this.pulseGlow * 26) * vis;
    this.rimLight.intensity = (12 + this.pulseGlow * 18) * vis;

    for (let i = 0; i < this.pillarMeshes.length; i++) {
      const p = this.pillarMeshes[i];
      const mat = p.material as THREE.MeshBasicMaterial;
      mat.opacity = (0.18 + 0.12 * Math.sin(this.animTime * 4.5 + i * 1.5) + this.pulseGlow * 0.14) * vis;
      const sx = 1.0 + Math.sin(this.animTime * 6 + i) * 0.14;
      p.scale.set(sx, 1, sx);
    }

    // Sway the 8 hanging blood lanterns in the roaring storm winds
    for (let i = 0; i < this.lanterns.length; i++) {
      this.lanterns[i].rotation.z = Math.sin(this.animTime * 3.4 + i * 1.1) * 0.24;
      this.lanterns[i].rotation.x = Math.cos(this.animTime * 2.8 + i * 0.9) * 0.18;
    }

    // CATACLYSMIC SHIBUYA SLASH STORM: Spawn 55+ violent 3D blades per second across the 260m domain!
    if (collapseFade > 0.2) {
      this.stormSpawnAccum += dt;
      while (this.stormSpawnAccum >= 0.018) {
        this.stormSpawnAccum -= 0.018;
        // 50% storm around player for visceral immersion, 50% swirling around the Colossal Shrine!
        if (Math.random() < 0.5) {
          this.spawnStormSlash(playerPos, 68, false);
        } else {
          this.spawnStormSlash(this.center, 185, false);
        }
      }
    }
  }

  public reset(): void {
    this.active = false;
    this.elapsed = 0;
    this.pulseGlow = 0;
    this.rootGroup.visible = false;
    this.shrineLight.intensity = 0;
    this.rimLight.intensity = 0;
    this.ritualGroup.visible = false;
    this.ritualFloorRing.visible = false;
    this.ritualSkyBeacon.visible = false;
    this.ritualLight.intensity = 0;
    this.rocksBlasting = false;
    this.eruptionDomeAge = -1;
    this.eruptionDome.visible = false;
    this.eruptionInnerDome.visible = false;
    for (const ep of this.eruptionPillars) ep.mesh.visible = false;
    for (const b of this.skyLightningBolts) {
      this.scene.remove(b.line);
      b.line.geometry.dispose();
      b.mat.dispose();
    }
    this.skyLightningBolts.length = 0;
    for (const hb of this.horizonBlades) {
      this.scene.remove(hb.mesh);
      hb.mat.dispose();
    }
    this.horizonBlades.length = 0;
    for (const r of this.levitatingRocks) r.mesh.visible = false;
    for (const s of this.stormSlashes) {
      this.scene.remove(s.mesh);
      s.mat.dispose();
    }
    this.stormSlashes.length = 0;
    for (const pr of this.pulseRings) {
      this.scene.remove(pr.mesh);
      pr.mat.dispose();
    }
    this.pulseRings.length = 0;
  }
}
