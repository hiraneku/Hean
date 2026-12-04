import * as THREE from 'three';

interface FugaArrow {
  group: THREE.Group;
  pos: THREE.Vector3;
  vel: THREE.Vector3;
  age: number;
  maxAge: number;
  dustStacks: number;
  sheathMat: THREE.ShaderMaterial;
  cones: THREE.Mesh[];
  emberTimer: number;
  homingTarget?: () => THREE.Vector3 | null;
  onTickFlight: (pos: THREE.Vector3, prevPos: THREE.Vector3, dustStacks: number) => boolean;
}

interface FugaPillar {
  group: THREE.Group;
  origin: THREE.Vector3;
  coreMat: THREE.ShaderMaterial;
  outerMat: THREE.ShaderMaterial;
  domeMat: THREE.ShaderMaterial;
  scorchMat: THREE.ShaderMaterial;
  rings: Array<{
    mesh: THREE.Mesh;
    mat: THREE.MeshBasicMaterial;
    delay: number;
    maxScale: number;
    duration: number;
  }>;
  helixGroup: THREE.Group;
  pointLight: THREE.PointLight;
  age: number;
  duration: number;
  radius: number;
  height: number;
  dustStacks: number;
  burnTimer: number;
  onBurnTick?: (center: THREE.Vector3, radius: number, height: number) => void;
}

interface EmberParticle {
  mesh: THREE.Mesh;
  vel: THREE.Vector3;
  angVel: THREE.Vector3;
  age: number;
  life: number;
  baseScale: THREE.Vector3;
  swirlCenter: THREE.Vector3;
  swirlStrength: number;
  active: boolean;
}

const FIRE_VERT = /* glsl */ `
varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vViewDir;
void main() {
  vUv = uv;
  vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
  vNormal = normalize(normalMatrix * normal);
  vViewDir = normalize(-mvPos.xyz);
  gl_Position = projectionMatrix * mvPos;
}
`;

// High-Craft Shibuya Thermobaric Flame Pillar Procedural GLSL Shader
// ALL smoothstep(edge0, edge1, x) strictly satisfy edge0 < edge1!
const PILLAR_FRAG = /* glsl */ `
uniform float uTime;
uniform float uProgress;
uniform float uLayer; // 0.0 = blinding white-gold core, 1.0 = roaring orange-crimson mantle
varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vViewDir;

float hash21(vec2 p) {
  p = fract(p * vec2(127.1, 311.7));
  p += dot(p, p + 34.5);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
    mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p = p * 2.04 + vec2(1.7, -3.1);
    a *= 0.5;
  }
  return v;
}

void main() {
  // Pillar rises rapidly upward during first 16% of lifetime
  float riseFront = clamp(uProgress / 0.16, 0.0, 1.0);
  float topMask = 1.0 - smoothstep(riseFront - 0.12, riseFront + 0.03, vUv.y);
  if (topMask <= 0.005) discard;

  // Seamless-feeling vertical scrolling roaring furnace flames
  vec2 flowUv = vec2(vUv.x * 7.0 + sin(vUv.y * 5.0 - uTime * 4.5) * 0.35, vUv.y * 4.2 - uTime * 3.8);
  float n1 = fbm(flowUv);
  float n2 = fbm(flowUv * 1.9 + vec2(uTime * 1.6, -uTime * 5.2));
  float flames = n1 * 0.62 + n2 * 0.38;

  // Fresnel rim brightening for rich anime silhouette
  float ndotv = abs(dot(normalize(vNormal), normalize(vViewDir)));
  float edgeFade = smoothstep(0.05, 0.42, ndotv);

  // Taper intensity gracefully near extreme top & fade smoothly at end of lifetime
  float topSoft = 1.0 - smoothstep(0.76, 1.0, vUv.y);
  float baseHot = 1.0 - smoothstep(0.0, 0.28, vUv.y);
  float lifeFade = 1.0 - smoothstep(0.56, 1.0, uProgress);

  // Erode flames into licking tongues as pillar dissipates
  float erodeThresh = smoothstep(0.45, 0.96, uProgress) * 0.72;
  float fireMask = smoothstep(erodeThresh, erodeThresh + 0.28, flames + baseHot * 0.35);

  float alpha = fireMask * edgeFade * topMask * (0.35 + topSoft * 0.65) * lifeFade;
  if (alpha <= 0.01) discard;

  // JJK Shibuya Furnace Palette: Blinding White -> Golden Yellow -> Intense Solar Orange -> Deep Crimson!
  vec3 deepRed = vec3(0.88, 0.08, 0.04);
  vec3 furnaceOrange = vec3(1.0, 0.42, 0.06);
  vec3 divineGold = vec3(1.0, 0.84, 0.34);
  vec3 blindingWhite = vec3(1.0, 0.98, 0.92);

  float heat = clamp(flames * 0.85 + baseHot * 0.4 + (1.0 - uLayer) * 0.45, 0.0, 1.0);
  vec3 col = mix(deepRed, furnaceOrange, smoothstep(0.12, 0.42, heat));
  col = mix(col, divineGold, smoothstep(0.38, 0.72, heat));
  col = mix(col, blindingWhite, smoothstep(0.68, 0.95, heat));

  float brightness = mix(1.9, 1.35, uLayer) * (1.0 + (1.0 - smoothstep(0.0, 0.25, uProgress)) * 0.65);
  gl_FragColor = vec4(col * brightness, clamp(alpha * mix(0.98, 0.82, uLayer), 0.0, 1.0));
}
`;

// Blazing Thermal Dome & Scorch Ring Shader (ALL smoothstep edge0 < edge1!)
const DOME_FRAG = /* glsl */ `
uniform float uTime;
uniform float uProgress;
varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vViewDir;

void main() {
  float ndotv = abs(dot(normalize(vNormal), normalize(vViewDir)));
  float rim = 1.0 - smoothstep(0.08, 0.72, ndotv);
  float pulse = 0.75 + 0.25 * sin(vUv.y * 18.0 - uTime * 14.0);
  float fade = 1.0 - smoothstep(0.18, 0.78, uProgress);

  float a = (rim * 0.95 + 0.32) * pulse * fade;
  if (a <= 0.01) discard;

  vec3 col = mix(vec3(1.0, 0.36, 0.06), vec3(1.0, 0.95, 0.75), smoothstep(0.25, 0.88, rim + (1.0 - uProgress) * 0.4));
  gl_FragColor = vec4(col * 1.65, clamp(a, 0.0, 0.95));
}
`;

const SCORCH_VERT = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const SCORCH_FRAG = /* glsl */ `
uniform float uTime;
uniform float uProgress;
varying vec2 vUv;

void main() {
  vec2 p = (vUv - 0.5) * 2.0;
  float r = length(p);
  if (r > 1.0) discard;

  float ang = atan(p.y, p.x);
  float jagged = 0.86 + 0.1 * sin(ang * 11.0 + uTime * 2.0) + 0.04 * cos(ang * 19.0);
  float mask = 1.0 - smoothstep(jagged - 0.22, jagged, r);
  float ring = 1.0 - smoothstep(0.04, 0.24, abs(r - 0.68));
  float fade = 1.0 - smoothstep(0.62, 1.0, uProgress);

  float heat = (1.0 - smoothstep(0.0, 0.75, r)) * (1.0 - smoothstep(0.3, 0.95, uProgress));
  vec3 charCol = vec3(0.09, 0.03, 0.02);
  vec3 lavaCol = vec3(1.0, 0.48, 0.08);
  vec3 goldCol = vec3(1.0, 0.9, 0.55);

  vec3 col = mix(charCol, lavaCol, clamp(heat * 1.15 + ring * 0.65, 0.0, 1.0));
  col = mix(col, goldCol, smoothstep(0.55, 0.95, heat));

  float alpha = mask * fade * 0.9;
  if (alpha <= 0.01) discard;
  gl_FragColor = vec4(col * (1.0 + heat * 0.7), alpha);
}
`;

const ARROW_SHEATH_FRAG = /* glsl */ `
uniform float uTime;
varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vViewDir;

void main() {
  float spiral = 0.5 + 0.5 * sin(vUv.x * 18.85 + vUv.y * 22.0 - uTime * 28.0);
  float tipHot = smoothstep(0.3, 0.96, vUv.y);
  float tailFade = smoothstep(0.0, 0.22, vUv.y);
  float ndotv = abs(dot(normalize(vNormal), normalize(vViewDir)));
  float core = smoothstep(0.15, 0.72, ndotv);

  vec3 orange = vec3(1.0, 0.35, 0.05);
  vec3 gold = vec3(1.0, 0.85, 0.35);
  vec3 whiteHot = vec3(1.0, 0.98, 0.92);
  vec3 col = mix(orange, gold, spiral * 0.65 + tipHot * 0.35);
  col = mix(col, whiteHot, smoothstep(0.45, 0.92, core * 0.65 + tipHot * 0.5));

  float alpha = tailFade * (0.48 + spiral * 0.52);
  gl_FragColor = vec4(col * 1.75, clamp(alpha, 0.0, 1.0));
}
`;

export class FugaVFX {
  private scene: THREE.Scene;

  // Reusable 3D Divine Flame Bow & Arrow Rig (Visible in BOTH 1st-Person & 3rd-Person!)
  private bowGroup: THREE.Group;
  private bowArcMesh: THREE.Mesh;
  private bowArcInnerMesh: THREE.Mesh;
  private bowStringUpper: THREE.Mesh;
  private bowStringLower: THREE.Mesh;
  private bowArrowGroup: THREE.Group;
  private bowHaloRing: THREE.Mesh;
  private bowLight: THREE.PointLight;
  private bowVortexTimer = 0;

  private arrows: FugaArrow[] = [];
  private pillars: FugaPillar[] = [];
  private embers: EmberParticle[] = [];
  private emberPoolIdx = 0;

  // Shared Geometries & Materials
  private readonly pillarCoreGeo = new THREE.CylinderGeometry(0.42, 0.58, 1.0, 28, 12, true);
  private readonly pillarOuterGeo = new THREE.CylinderGeometry(0.95, 1.12, 1.0, 32, 16, true);
  private readonly domeGeo = new THREE.SphereGeometry(1, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.55);
  private readonly ringGeo = new THREE.RingGeometry(0.72, 1.0, 48);
  private readonly scorchGeo = new THREE.PlaneGeometry(1, 1);
  private readonly arrowSheathGeo = new THREE.ConeGeometry(1.55, 18.0, 16, 1, true);
  private readonly arrowCoreGeo = new THREE.CylinderGeometry(0.18, 0.38, 15.5, 10);
  private readonly arrowTipGeo = new THREE.ConeGeometry(0.85, 3.8, 8);
  private readonly machConeGeo = new THREE.ConeGeometry(2.8, 3.6, 20, 1, true);
  private readonly emberGeo = new THREE.BoxGeometry(1, 1, 1);
  private readonly emberGoldMat: THREE.MeshBasicMaterial;
  private readonly emberCrimsonMat: THREE.MeshBasicMaterial;
  private readonly emberCharMat: THREE.MeshStandardMaterial;

  private readonly tmpUp = new THREE.Vector3(0, 1, 0);
  private readonly tmpZ = new THREE.Vector3(0, 0, 1);
  private readonly tmpY = new THREE.Vector3(0, 1, 0);

  constructor(scene: THREE.Scene, isMobile = false) {
    this.scene = scene;

    // Shift pillar cylinders so y = 0 sits right at the ground/impact base!
    this.pillarCoreGeo.translate(0, 0.5, 0);
    this.pillarOuterGeo.translate(0, 0.5, 0);

    // Orient arrow geometries along +Z for effortless lookAt/quaternion alignment
    this.arrowSheathGeo.rotateX(Math.PI * 0.5);
    this.arrowCoreGeo.rotateX(Math.PI * 0.5);
    this.arrowTipGeo.rotateX(Math.PI * 0.5);
    this.machConeGeo.rotateX(-Math.PI * 0.5);

    this.emberGoldMat = new THREE.MeshBasicMaterial({
      color: 0xffd268,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.emberCrimsonMat = new THREE.MeshBasicMaterial({
      color: 0xff4514,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.emberCharMat = new THREE.MeshStandardMaterial({
      color: 0x261410,
      emissive: new THREE.Color(0xff4e12),
      emissiveIntensity: 1.8,
      roughness: 0.6,
    });

    // Zero-GC pool of blazing embers & molten shards
    const poolSize = isMobile ? 72 : 128;
    for (let i = 0; i < poolSize; i++) {
      const mat = i % 3 === 0 ? this.emberGoldMat : i % 3 === 1 ? this.emberCrimsonMat : this.emberCharMat;
      const mesh = new THREE.Mesh(this.emberGeo, mat);
      mesh.visible = false;
      scene.add(mesh);
      this.embers.push({
        mesh,
        vel: new THREE.Vector3(),
        angVel: new THREE.Vector3(),
        age: 0,
        life: 1,
        baseScale: new THREE.Vector3(1, 1, 1),
        swirlCenter: new THREE.Vector3(),
        swirlStrength: 0,
        active: false,
      });
    }

    // Build 3D Divine Flame Bow Rig (Shibuya "Open / Fuga" Bow & Arrow!)
    this.bowGroup = new THREE.Group();
    this.bowGroup.visible = false;

    const bowCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 2.35, -0.55),
      new THREE.Vector3(0, 1.45, 0.65),
      new THREE.Vector3(0, 0, 1.12),
      new THREE.Vector3(0, -1.45, 0.65),
      new THREE.Vector3(0, -2.35, -0.55),
    ]);
    const bowOuterMat = new THREE.MeshBasicMaterial({
      color: 0xff5a12,
      transparent: true,
      opacity: 0.88,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const bowInnerMat = new THREE.MeshBasicMaterial({
      color: 0xfff4c2,
      transparent: true,
      opacity: 0.96,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.bowArcMesh = new THREE.Mesh(new THREE.TubeGeometry(bowCurve, 28, 0.19, 8, false), bowOuterMat);
    this.bowArcInnerMesh = new THREE.Mesh(new THREE.TubeGeometry(bowCurve, 28, 0.085, 8, false), bowInnerMat);
    this.bowArcMesh.renderOrder = 15;
    this.bowArcInnerMesh.renderOrder = 16;
    this.bowGroup.add(this.bowArcMesh, this.bowArcInnerMesh);

    // Dynamic Flame Bowstring (Upper & Lower halves bending back to the pulled arrow nock!)
    const stringGeo = new THREE.CylinderGeometry(0.045, 0.045, 1, 6);
    const stringMat = new THREE.MeshBasicMaterial({
      color: 0xffe484,
      transparent: true,
      opacity: 0.92,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.bowStringUpper = new THREE.Mesh(stringGeo, stringMat);
    this.bowStringLower = new THREE.Mesh(stringGeo, stringMat);
    this.bowStringUpper.renderOrder = 15;
    this.bowStringLower.renderOrder = 15;
    this.bowGroup.add(this.bowStringUpper, this.bowStringLower);

    // Drawn Blazing Arrow inside the bow!
    this.bowArrowGroup = new THREE.Group();
    const drawShaft = new THREE.Mesh(
      new THREE.CylinderGeometry(0.09, 0.14, 3.8, 8).rotateX(Math.PI * 0.5),
      new THREE.MeshBasicMaterial({
        color: 0xfff6d2,
        transparent: true,
        opacity: 0.98,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    const drawGlow = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24, 0.34, 4.1, 10).rotateX(Math.PI * 0.5),
      new THREE.MeshBasicMaterial({
        color: 0xff6214,
        transparent: true,
        opacity: 0.65,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    const drawTip = new THREE.Mesh(
      new THREE.ConeGeometry(0.32, 1.15, 8).rotateX(Math.PI * 0.5),
      new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.98,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    drawTip.position.z = 2.1;
    drawShaft.renderOrder = 16;
    drawGlow.renderOrder = 15;
    drawTip.renderOrder = 16;
    this.bowArrowGroup.add(drawShaft, drawGlow, drawTip);
    this.bowGroup.add(this.bowArrowGroup);

    // Furnace Seal Ring behind bow
    this.bowHaloRing = new THREE.Mesh(
      new THREE.RingGeometry(1.55, 1.82, 36),
      new THREE.MeshBasicMaterial({
        color: 0xff8a24,
        transparent: true,
        opacity: 0.72,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
      })
    );
    this.bowHaloRing.position.z = -0.3;
    this.bowHaloRing.renderOrder = 14;
    this.bowGroup.add(this.bowHaloRing);

    this.bowLight = new THREE.PointLight(0xff8424, 0, 26);
    this.bowGroup.add(this.bowLight);
    scene.add(this.bowGroup);
  }

  /**
   * Positions and animates the 3D Divine Flame Bow while drawing "Open / Fuga"!
   */
  public setBowDraw(
    visible: boolean,
    anchorPos: THREE.Vector3,
    forwardDir: THREE.Vector3,
    drawProgress: number,
    isFirstPerson: boolean,
    dt: number
  ): void {
    this.bowGroup.visible = visible;
    if (!visible) {
      this.bowLight.intensity = 0;
      return;
    }

    const fwd = forwardDir.clone().normalize();
    const right = new THREE.Vector3().crossVectors(fwd, this.tmpUp);
    if (right.lengthSq() < 1e-4) right.set(1, 0, 0);
    right.normalize();
    const up = new THREE.Vector3().crossVectors(right, fwd).normalize();

    this.bowGroup.position.copy(anchorPos);
    const basis = new THREE.Matrix4().makeBasis(right, up, fwd);
    this.bowGroup.quaternion.setFromRotationMatrix(basis);

    const baseScale = isFirstPerson ? 0.54 : 1.32;
    const grow = 0.75 + 0.32 * Math.sin(drawProgress * Math.PI * 0.5);
    this.bowGroup.scale.setScalar(baseScale * grow);

    // Pull arrow nock & bowstring smoothly backward as drawProgress goes 0 -> 1!
    const pullZ = THREE.MathUtils.lerp(-0.45, -1.75, drawProgress);
    const nockPt = new THREE.Vector3(0, 0, pullZ);
    const topTip = new THREE.Vector3(0, 2.35, -0.55);
    const botTip = new THREE.Vector3(0, -2.35, -0.55);

    const alignString = (mesh: THREE.Mesh, a: THREE.Vector3, b: THREE.Vector3) => {
      const mid = a.clone().add(b).multiplyScalar(0.5);
      const seg = b.clone().sub(a);
      const len = Math.max(0.05, seg.length());
      mesh.position.copy(mid);
      mesh.scale.set(1, len, 1);
      mesh.quaternion.setFromUnitVectors(this.tmpY, seg.divideScalar(len));
    };
    alignString(this.bowStringUpper, topTip, nockPt);
    alignString(this.bowStringLower, botTip, nockPt);

    // Arrow vibrates subtly at peak thermal tension!
    const vib = drawProgress > 0.72 ? (Math.random() - 0.5) * 0.05 : 0;
    this.bowArrowGroup.position.set(vib, vib, pullZ + 1.65);
    const arrowHeatScale = 0.85 + drawProgress * 0.42;
    this.bowArrowGroup.scale.set(arrowHeatScale, arrowHeatScale, 1 + drawProgress * 0.18);

    this.bowHaloRing.rotation.z += dt * 4.8;
    this.bowHaloRing.scale.setScalar(0.6 + drawProgress * 0.75);
    this.bowLight.intensity = 2.5 + drawProgress * 5.5;

    // Suction Thermal Vortex Embers spiraling inward into the arrow tip!
    this.bowVortexTimer -= dt;
    if (this.bowVortexTimer <= 0) {
      this.bowVortexTimer = 0.022;
      const tipWorld = anchorPos.clone().addScaledVector(fwd, isFirstPerson ? 0.9 : 2.2);
      for (let k = 0; k < 2; k++) {
        const e = this.embers[this.emberPoolIdx];
        this.emberPoolIdx = (this.emberPoolIdx + 1) % this.embers.length;
        const rad = (isFirstPerson ? 2.6 : 5.8) + Math.random() * 3.5;
        const theta = Math.random() * Math.PI * 2;
        const phi = (Math.random() - 0.5) * 2.0;
        e.mesh.position
          .copy(tipWorld)
          .addScaledVector(right, Math.cos(theta) * rad)
          .addScaledVector(up, Math.sin(theta) * rad * 0.85)
          .addScaledVector(fwd, phi * 2.2);
        const inward = tipWorld.clone().sub(e.mesh.position).normalize();
        e.vel.copy(inward).multiplyScalar(14 + drawProgress * 16);
        e.angVel.set(8, 10, 6);
        const s = isFirstPerson ? 0.11 + Math.random() * 0.12 : 0.24 + Math.random() * 0.28;
        e.baseScale.set(s, s, s * 2.2);
        e.mesh.scale.copy(e.baseScale);
        e.mesh.visible = true;
        e.age = 0;
        e.life = 0.26 + Math.random() * 0.14;
        e.swirlCenter.copy(tipWorld);
        e.swirlStrength = 0;
        e.active = true;
      }
    }
  }

  /**
   * Launches the Supersonic Divine Flame Arrow across the arena!
   */
  public launchArrow(opts: {
    origin: THREE.Vector3;
    direction: THREE.Vector3;
    dustStacks: number;
    homingTarget?: () => THREE.Vector3 | null;
    onTickFlight: (pos: THREE.Vector3, prevPos: THREE.Vector3, dustStacks: number) => boolean;
  }): void {
    const group = new THREE.Group();
    group.position.copy(opts.origin);

    const core = new THREE.Mesh(
      this.arrowCoreGeo,
      new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.98,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    const tip = new THREE.Mesh(
      this.arrowTipGeo,
      new THREE.MeshBasicMaterial({
        color: 0xfff5c0,
        transparent: true,
        opacity: 0.98,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    tip.position.z = 8.4;

    const sheathMat = new THREE.ShaderMaterial({
      vertexShader: FIRE_VERT,
      fragmentShader: ARROW_SHEATH_FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      uniforms: {
        uTime: { value: 0 },
      },
    });
    const sheath = new THREE.Mesh(this.arrowSheathGeo, sheathMat);
    sheath.position.z = 0.8;
    core.renderOrder = 16;
    tip.renderOrder = 16;
    sheath.renderOrder = 15;
    group.add(core, tip, sheath);

    // Triple Sonic-Flame Mach Cones streaming behind the arrow!
    const cones: THREE.Mesh[] = [];
    for (let i = 0; i < 3; i++) {
      const cMat = new THREE.MeshBasicMaterial({
        color: i === 0 ? 0xffe07a : 0xff5a14,
        transparent: true,
        opacity: 0.68 - i * 0.16,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
      });
      const cone = new THREE.Mesh(this.machConeGeo, cMat);
      cone.position.z = 4.2 - i * 4.5;
      const sc = 0.72 + i * 0.42;
      cone.scale.set(sc, sc, 1.15);
      cone.renderOrder = 15;
      group.add(cone);
      cones.push(cone);
    }

    const dir = opts.direction.clone().normalize();
    group.quaternion.setFromUnitVectors(this.tmpZ, dir);
    const stackScale = 1 + opts.dustStacks * 0.08;
    group.scale.setScalar(stackScale);
    this.scene.add(group);

    this.arrows.push({
      group,
      pos: opts.origin.clone(),
      vel: dir.multiplyScalar(255),
      age: 0,
      maxAge: 2.2,
      dustStacks: opts.dustStacks,
      sheathMat,
      cones,
      emberTimer: 0,
      homingTarget: opts.homingTarget,
      onTickFlight: opts.onTickFlight,
    });
  }

  /**
   * Detonates the COLOSSAL SHIBUYA THERMOBARIC FLAME PILLAR (240m+ towering furnace column!)
   */
  public spawnThermobaricPillar(opts: {
    point: THREE.Vector3;
    dustStacks: number;
    onBurnTick?: (center: THREE.Vector3, radius: number, height: number) => void;
  }): void {
    const scaleBoost = 1 + opts.dustStacks * 0.075;
    const radius = 24 * scaleBoost;
    const height = 245 * scaleBoost;

    const group = new THREE.Group();
    const basePos = opts.point.clone();
    // Plant base cleanly onto the floor if detonated near the ground
    if (basePos.y < 14) basePos.y = 0.2;
    group.position.copy(basePos);

    // 1. Inner Blinding White-Gold Plasma Core Column
    const coreMat = new THREE.ShaderMaterial({
      vertexShader: FIRE_VERT,
      fragmentShader: PILLAR_FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      uniforms: {
        uTime: { value: 0 },
        uProgress: { value: 0 },
        uLayer: { value: 0.0 },
      },
    });
    const coreMesh = new THREE.Mesh(this.pillarCoreGeo, coreMat);
    coreMesh.scale.set(radius, height, radius);
    coreMesh.renderOrder = 16;
    group.add(coreMesh);

    // 2. Outer Roaring Orange-Crimson Furnace Mantle
    const outerMat = new THREE.ShaderMaterial({
      vertexShader: FIRE_VERT,
      fragmentShader: PILLAR_FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      uniforms: {
        uTime: { value: 0 },
        uProgress: { value: 0 },
        uLayer: { value: 1.0 },
      },
    });
    const outerMesh = new THREE.Mesh(this.pillarOuterGeo, outerMat);
    outerMesh.scale.set(radius, height * 0.94, radius);
    outerMesh.renderOrder = 15;
    group.add(outerMesh);

    // 3. Base Thermobaric Fireball Dome + High Mushroom Crown!
    const domeMat = new THREE.ShaderMaterial({
      vertexShader: FIRE_VERT,
      fragmentShader: DOME_FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      uniforms: {
        uTime: { value: 0 },
        uProgress: { value: 0 },
      },
    });
    const baseDome = new THREE.Mesh(this.domeGeo, domeMat);
    baseDome.scale.set(radius * 1.85, radius * 1.45, radius * 1.85);
    baseDome.renderOrder = 16;
    group.add(baseDome);

    const crownDome = new THREE.Mesh(this.domeGeo, domeMat);
    crownDome.position.y = height * 0.72;
    crownDome.scale.set(radius * 2.2, radius * 1.1, radius * 2.2);
    crownDome.renderOrder = 15;
    group.add(crownDome);

    // 4. Molten Ground Scorch Crater Ring
    const scorchMat = new THREE.ShaderMaterial({
      vertexShader: SCORCH_VERT,
      fragmentShader: SCORCH_FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
      side: THREE.DoubleSide,
      uniforms: {
        uTime: { value: 0 },
        uProgress: { value: 0 },
      },
    });
    const scorchMesh = new THREE.Mesh(this.scorchGeo, scorchMat);
    scorchMesh.rotation.x = -Math.PI * 0.5;
    scorchMesh.position.y = 0.25;
    scorchMesh.scale.setScalar(radius * 3.9);
    scorchMesh.renderOrder = 12;
    group.add(scorchMesh);

    // 5. Three Helical Tornado Fire Ribbons spiraling up the column!
    const helixGroup = new THREE.Group();
    for (let h = 0; h < 3; h++) {
      const pts: THREE.Vector3[] = [];
      const phase = (h * Math.PI * 2) / 3;
      for (let s = 0; s <= 18; s++) {
        const t = s / 18;
        const a = phase + t * Math.PI * 4.5;
        const rad = radius * (1.12 + 0.35 * Math.sin(t * Math.PI));
        pts.push(new THREE.Vector3(Math.cos(a) * rad, t * height * 0.88, Math.sin(a) * rad));
      }
      const curve = new THREE.CatmullRomCurve3(pts);
      const ribbonMesh = new THREE.Mesh(
        new THREE.TubeGeometry(curve, 36, 1.35 * scaleBoost, 6, false),
        new THREE.MeshBasicMaterial({
          color: h === 0 ? 0xffe478 : 0xff4c12,
          transparent: true,
          opacity: 0.72,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      );
      ribbonMesh.renderOrder = 16;
      helixGroup.add(ribbonMesh);
    }
    group.add(helixGroup);

    // 6. Three Concentric Scorching Shockwave Rings sweeping out across the arena!
    const rings: FugaPillar['rings'] = [];
    const ringSpecs = [
      { col: 0xfff5c0, delay: 0.0, maxScale: radius * 4.6, dur: 0.85, y: 1.5 },
      { col: 0xff7b1a, delay: 0.09, maxScale: radius * 5.4, dur: 1.15, y: 5.0 },
      { col: 0xff2814, delay: 0.18, maxScale: radius * 4.2, dur: 1.35, y: height * 0.36 },
    ];
    for (const spec of ringSpecs) {
      const rMat = new THREE.MeshBasicMaterial({
        color: spec.col,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
      });
      const rMesh = new THREE.Mesh(this.ringGeo, rMat);
      rMesh.rotation.x = -Math.PI * 0.5;
      rMesh.position.y = spec.y;
      rMesh.scale.setScalar(2);
      rMesh.renderOrder = 16;
      group.add(rMesh);
      rings.push({
        mesh: rMesh,
        mat: rMat,
        delay: spec.delay,
        maxScale: spec.maxScale,
        duration: spec.dur,
      });
    }

    // 7. Blazing Orange PointLight illuminating surrounding Titanic monoliths!
    const pointLight = new THREE.PointLight(0xff7418, 12 * scaleBoost, radius * 8.5, 1.4);
    pointLight.position.y = 26;
    group.add(pointLight);

    this.scene.add(group);

    // 8. Spawn 48 swirling molten embers & flaming stone chunks surging upward!
    const emberCount = 48;
    for (let i = 0; i < emberCount; i++) {
      const e = this.embers[this.emberPoolIdx];
      this.emberPoolIdx = (this.emberPoolIdx + 1) % this.embers.length;
      const ang = Math.random() * Math.PI * 2;
      const rDist = Math.random() * radius * 1.45;
      e.mesh.position.set(
        basePos.x + Math.cos(ang) * rDist,
        basePos.y + 1.5 + Math.random() * 14,
        basePos.z + Math.sin(ang) * rDist
      );
      const outSpd = 12 + Math.random() * 34;
      e.vel.set(
        Math.cos(ang) * outSpd,
        36 + Math.random() * 78,
        Math.sin(ang) * outSpd
      );
      e.angVel.set((Math.random() - 0.5) * 10, (Math.random() - 0.5) * 10, (Math.random() - 0.5) * 10);
      const s = 0.75 + Math.random() * 2.1;
      e.baseScale.set(s, s * (0.8 + Math.random() * 0.8), s);
      e.mesh.scale.copy(e.baseScale);
      e.mesh.visible = true;
      e.age = 0;
      e.life = 1.6 + Math.random() * 1.4;
      e.swirlCenter.copy(basePos);
      e.swirlStrength = 24 + Math.random() * 18;
      e.active = true;
    }

    this.pillars.push({
      group,
      origin: basePos,
      coreMat,
      outerMat,
      domeMat,
      scorchMat,
      rings,
      helixGroup,
      pointLight,
      age: 0,
      duration: 2.95,
      radius,
      height,
      dustStacks: opts.dustStacks,
      burnTimer: 0.35,
      onBurnTick: opts.onBurnTick,
    });
  }

  public update(dt: number): void {
    // 1. Update Flying Divine Flame Arrows
    for (let i = this.arrows.length - 1; i >= 0; i--) {
      const a = this.arrows[i];
      a.age += dt;
      a.sheathMat.uniforms.uTime.value += dt;

      // Gentle lock-on homing curve toward Boss so aerial shots feel crisp & heroic!
      if (a.homingTarget) {
        const tgt = a.homingTarget();
        if (tgt) {
          const toTgt = tgt.clone().sub(a.pos);
          if (toTgt.lengthSq() > 4) {
            const spd = a.vel.length();
            const curDir = a.vel.clone().divideScalar(spd);
            const desiredDir = toTgt.normalize();
            if (curDir.dot(desiredDir) > 0.35) {
              curDir.lerp(desiredDir, 1 - Math.exp(-3.4 * dt)).normalize();
              a.vel.copy(curDir).multiplyScalar(spd);
            }
          }
        }
      }

      const prevPos = a.pos.clone();
      a.pos.addScaledVector(a.vel, dt);
      a.group.position.copy(a.pos);
      const dir = a.vel.clone().normalize();
      a.group.quaternion.setFromUnitVectors(this.tmpZ, dir);
      a.group.rotateZ(a.age * 16);

      // Trail fiery embers behind the supersonic arrow!
      a.emberTimer -= dt;
      if (a.emberTimer <= 0) {
        a.emberTimer = 0.015;
        const e = this.embers[this.emberPoolIdx];
        this.emberPoolIdx = (this.emberPoolIdx + 1) % this.embers.length;
        e.mesh.position
          .copy(a.pos)
          .add(new THREE.Vector3((Math.random() - 0.5) * 2.5, (Math.random() - 0.5) * 2.5, (Math.random() - 0.5) * 2.5));
        e.vel.copy(dir).multiplyScalar(-18).add(new THREE.Vector3((Math.random() - 0.5) * 14, Math.random() * 8, (Math.random() - 0.5) * 14));
        e.angVel.set(8, 8, 8);
        const s = 0.45 + Math.random() * 0.65;
        e.baseScale.set(s, s, s);
        e.mesh.scale.copy(e.baseScale);
        e.mesh.visible = true;
        e.age = 0;
        e.life = 0.4 + Math.random() * 0.25;
        e.swirlStrength = 0;
        e.active = true;
      }

      const hit = a.onTickFlight(a.pos, prevPos, a.dustStacks);
      if (hit || a.age >= a.maxAge) {
        this.scene.remove(a.group);
        a.sheathMat.dispose();
        for (const c of a.cones) (c.material as THREE.Material).dispose();
        this.arrows.splice(i, 1);
      }
    }

    // 2. Update Colossal Shibuya Thermobaric Flame Pillars
    for (let i = this.pillars.length - 1; i >= 0; i--) {
      const p = this.pillars[i];
      p.age += dt;
      const prog = THREE.MathUtils.clamp(p.age / p.duration, 0, 1);

      p.coreMat.uniforms.uTime.value += dt;
      p.coreMat.uniforms.uProgress.value = prog;
      p.outerMat.uniforms.uTime.value += dt;
      p.outerMat.uniforms.uProgress.value = prog;
      p.domeMat.uniforms.uTime.value += dt;
      p.domeMat.uniforms.uProgress.value = prog;
      p.scorchMat.uniforms.uTime.value += dt;
      p.scorchMat.uniforms.uProgress.value = prog;

      // Spin helical fire tornado ribbons rapidly upward!
      p.helixGroup.rotation.y += dt * 4.2;
      const helixFade = 1 - THREE.MathUtils.smoothstep(prog, 0.45, 0.95);
      p.helixGroup.scale.set(1 + prog * 0.28, Math.min(1, prog / 0.16), 1 + prog * 0.28);
      for (const child of p.helixGroup.children) {
        const m = (child as THREE.Mesh).material as THREE.MeshBasicMaterial;
        m.opacity = 0.72 * helixFade;
      }

      // Animate 3 scorching shockwave rings
      for (const r of p.rings) {
        const localAge = p.age - r.delay;
        if (localAge <= 0) {
          r.mat.opacity = 0;
          continue;
        }
        const rt = THREE.MathUtils.clamp(localAge / r.duration, 0, 1);
        const ease = 1 - Math.pow(1 - rt, 3);
        r.mesh.scale.setScalar(THREE.MathUtils.lerp(4, r.maxScale, ease));
        r.mat.opacity = (1 - rt) * 0.92;
      }

      p.pointLight.intensity = 12 * (1 + p.dustStacks * 0.12) * Math.max(0, 1 - prog * 1.15);

      // Periodic thermobaric burn ticks while the column rages!
      if (p.onBurnTick && prog < 0.72) {
        p.burnTimer -= dt;
        if (p.burnTimer <= 0) {
          p.burnTimer = 0.36;
          p.onBurnTick(p.origin, p.radius * 1.55, p.height);
        }
      }

      if (p.age >= p.duration) {
        this.scene.remove(p.group);
        p.coreMat.dispose();
        p.outerMat.dispose();
        p.domeMat.dispose();
        p.scorchMat.dispose();
        for (const r of p.rings) r.mat.dispose();
        for (const child of p.helixGroup.children) {
          const m = child as THREE.Mesh;
          m.geometry.dispose();
          (m.material as THREE.Material).dispose();
        }
        this.pillars.splice(i, 1);
      }
    }

    // 3. Update Swirling Embers & Flaming Debris
    for (let i = 0; i < this.embers.length; i++) {
      const e = this.embers[i];
      if (!e.active) continue;
      e.age += dt;
      if (e.age >= e.life) {
        e.active = false;
        e.mesh.visible = false;
        continue;
      }

      if (e.swirlStrength > 0) {
        // Thermal updraft spiral around pillar core!
        const dx = e.mesh.position.x - e.swirlCenter.x;
        const dz = e.mesh.position.z - e.swirlCenter.z;
        const dist = Math.max(2, Math.hypot(dx, dz));
        const tx = -dz / dist;
        const tz = dx / dist;
        e.vel.x += tx * e.swirlStrength * dt;
        e.vel.z += tz * e.swirlStrength * dt;
        e.vel.y -= 18 * dt;
      }

      e.mesh.position.addScaledVector(e.vel, dt);
      e.mesh.rotation.x += e.angVel.x * dt;
      e.mesh.rotation.y += e.angVel.y * dt;
      e.mesh.rotation.z += e.angVel.z * dt;

      const rem = 1 - e.age / e.life;
      if (rem < 0.35) {
        e.mesh.scale.copy(e.baseScale).multiplyScalar(Math.max(0.01, rem / 0.35));
      }
    }
  }

  public reset(): void {
    this.bowGroup.visible = false;
    this.bowLight.intensity = 0;

    for (const a of this.arrows) {
      this.scene.remove(a.group);
      a.sheathMat.dispose();
      for (const c of a.cones) (c.material as THREE.Material).dispose();
    }
    this.arrows = [];

    for (const p of this.pillars) {
      this.scene.remove(p.group);
      p.coreMat.dispose();
      p.outerMat.dispose();
      p.domeMat.dispose();
      p.scorchMat.dispose();
      for (const r of p.rings) r.mat.dispose();
      for (const child of p.helixGroup.children) {
        const m = child as THREE.Mesh;
        m.geometry.dispose();
        (m.material as THREE.Material).dispose();
      }
    }
    this.pillars = [];

    for (const e of this.embers) {
      e.active = false;
      e.mesh.visible = false;
    }
  }
}
