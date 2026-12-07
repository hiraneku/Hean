import * as THREE from 'three';
import { ENKIDU } from '../spells/EnkiduConfig.ts';
import type { EnkiduCast, EnkiduCue } from '../combat/Enkidu.ts';
import { ENKIDU_LANES, enkiduExtension, type EnkiduLane } from '../combat/EnkiduFormation.ts';
import type { GraphicsQuality } from '../types/game';

const LINK_BUDGET = ENKIDU_LANES * 68;
const SPARK_BUDGET = 54;
const FRAGMENT_BUDGET = 36;
const TIP_LENGTH = ENKIDU.tipLength;
const PITCH = 1.02;
const Z = new THREE.Vector3(0, 0, 1);
const Y = new THREE.Vector3(0, 1, 0);
const { smoothstep, clamp } = THREE.MathUtils;

const PORTAL_VERT = /* glsl */ `
  varying vec2 p;
  void main() {
    p = uv * 2.0 - 1.0;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;
const PORTAL_FRAG = /* glsl */ `
  varying vec2 p;
  uniform float uAge, uSeed, uAlpha, uIris, uClose, uKick, uWake;
  float ridge(float x, float r) { return 1.0 - smoothstep(0.0, r, abs(x)); }
  void main() {
    float r = length(p);
    if (r > 1.0) discard;
    float a = atan(p.y, p.x + .0001);
    float t = uAge;
    float water = r + .034 * sin(a * 4.0 - 11.0 * r + t * 6.8 + uSeed) * r;
    water += .011 * sin(a * 11.0 + r * 14.0 - t * 7.8);
    float angleLight = .57 + .43 * cos(a * 2.0 + t * 5.0 + uSeed);
    float rim = ridge(water - .752, .037) * (1.2 + .68 * angleLight);
    float rimHair = ridge(water - .847, .016) * .49 + ridge(water - .688, .020) * .23;
    float lens = 1.0 - smoothstep(.38, .89, r);
    float spiral = 39.0 * water + t * 10.2 + .94 * sin(a * 3.0 + t * 2.1);
    float crest = pow(.5 + .5 * sin(spiral), 10.0) * (.52 + .48 * cos(2.7 * r + a * 2.4 - t * 5.3));
    float ticks = pow(.5 + .5 * cos(a * 30.0 + uSeed), 10.0) * ridge(water - .81, .031);
    float echo = ridge(water - (.16 + .60 * uWake), .053) * sin(3.14159 * uWake);
    float inward = ridge(water - .78 * (1.0 - uClose), .083) * smoothstep(.01, .4, uClose);
    float core = exp(-17.0 * r * r);
    float seam = ridge(p.y + .08 * sin(p.x * 8.0 + uSeed), .126) * (1.0 - smoothstep(.12, .97, abs(p.x)));
    float ember = pow(.5 + .5 * cos(a * 17.0 + uSeed), 16.0) * ridge(water - .92, .04);
    vec3 warm = vec3(1.42, .49, .084);
    vec3 pale = vec3(2.8, 2.02, 1.03);
    vec3 gold = warm * (lens * .31 + ridge(r - .75, .28) * .43 + ember * .82 + ticks * .72);
    gold += pale * (rim + rimHair + lens * (crest * 1.23 + core * .43));
    gold += vec3(3.25, 2.67, 1.46) * (echo * .55 + inward * .42 + (core + seam * .61) * uKick);
    vec3 slit = pale * (seam * (1.05 + uKick) + core * .48);
    gl_FragColor = vec4(mix(slit, gold, uIris), (1.0 - smoothstep(.87, 1.0, r)) * uAlpha);
  }
`;

// A brief world-space ring, projected as a round flash around the lock (no cut-in or full-screen tint).
const PULSE_VERT = /* glsl */ `
  varying vec2 p;
  uniform float uRadius;
  void main() {
    p = uv * 2.0 - 1.0;
    vec4 v = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
    v.xy += position.xy * uRadius;
    gl_Position = projectionMatrix * v;
  }
`;
const PULSE_FRAG = /* glsl */ `
  varying vec2 p;
  uniform float uAge, uAlpha, uBreak;
  float ridge(float x, float r) { return 1.0 - smoothstep(0.0, r, abs(x)); }
  void main() {
    float r = length(p);
    if (r > 1.0) discard;
    float a = atan(p.y, p.x + .0001);
    float sector = pow(.5 + .5 * cos(a * 3.0 - uAge * 1.5), 2.1);
    float warped = r + uBreak * .06 * sin(a * 11.0 + uAge * 3.4);
    float split = ridge(warped - .77, .046) * (.31 + .69 * sector) + ridge(r - .89, .018) * sector * .75;
    float flick = pow(.5 + .5 * cos(a * 13.0 + uAge), 24.0) * ridge(r - .80, .16);
    gl_FragColor = vec4(mix(vec3(2.3, 1.53, .59), vec3(3.2, 1.62, .37), uBreak), (split + flick * .56) * uAlpha);
  }
`;

// A small procedural studio reflection keeps the pale gold facets legible
// in every arena theme. Only the glancing edges bloom; the holes stay dark.
const METAL_VERT = /* glsl */ `
  varying vec3 vNormal, vView, vMetal, vTint;
  #ifdef MOUTH_CLIP
    attribute vec4 aMouth;
    varying float vFront;
  #endif
  void main() {
    vec4 posed = instanceMatrix * vec4(position, 1.0);
    vec4 view = modelViewMatrix * posed;
    vView = -view.xyz;
    vNormal = normalMatrix * mat3(instanceMatrix) * normal;
    vMetal = color;
    vTint = instanceColor;
    #ifdef MOUTH_CLIP
      vFront = dot(aMouth, modelMatrix * posed);
    #endif
    gl_Position = projectionMatrix * view;
  }
`;
const METAL_FRAG = /* glsl */ `
  varying vec3 vNormal, vView, vMetal, vTint;
  #ifdef MOUTH_CLIP
    varying float vFront;
  #endif
  void main() {
    #ifdef MOUTH_CLIP
      if (vFront < 0.0) discard;
    #endif
    vec3 n = normalize(vNormal);
    vec3 v = normalize(vView);
    vec3 r = reflect(-v, n);
    float top = smoothstep(-.72, .68, r.y);
    float key = pow(max(0.0, dot(r, normalize(vec3(-.40, .67, .62)))), 10.0);
    float strip = pow(max(0.0, 1.0 - abs(r.x + .38 * r.y - .21)), 12.0);
    float rim = pow(1.0 - max(0.0, dot(n, v)), 3.2);
    vec3 metal = vMetal * (.33 + .62 * top + 1.70 * key + .61 * strip);
    metal += vec3(.73, .54, .24) * rim * (.14 + .63 * vMetal.r);
    metal += pow(key, 1.6) * vec3(.82, .68, .43) * vMetal.r;
    gl_FragColor = vec4(metal * vTint, 1.0);
  }
`;

/** Beveled oblong link. The next instance is turned 90 degrees and crosses
 * through this real opening, rather than being a drawn dash in a tube. */
export function makeEnkiduLink(fragment = false): THREE.BufferGeometry {
  const positions: number[] = [], normals: number[] = [], colors: number[] = [], indices: number[] = [];
  const sides = 6;
  const corners = 4;
  const stepCount = 5;
  const steps = corners * stepCount;
  const corner = .196;
  const tube = .128;
  const gold = new THREE.Color('#edbb55');
  for (let i = 0; i < steps; i++) {
    const quadrant = Math.floor(i / stepCount);
    const angle = (quadrant + (i % stepCount) / (stepCount - 1)) * Math.PI / 2;
    const nx = Math.cos(angle), nz = Math.sin(angle);
    const x = (quadrant === 0 || quadrant === 3 ? 1 : -1) * (.374 - corner) + nx * corner;
    const z = (quadrant < 2 ? 1 : -1) * (.650 - corner) + nz * corner;
    for (let j = 0; j < sides; j++) {
      const a = j / sides * Math.PI * 2;
      const u = nx * Math.cos(a), y = Math.sin(a), w = nz * Math.cos(a);
      positions.push(x + tube * u, tube * y, z + tube * w);
      normals.push(u, y, w);
      const bevel = .89 + .11 * (1 + Math.cos(a)) / 2;
      colors.push(gold.r * bevel, gold.g * bevel, gold.b * bevel);
      const k = i * sides + j, l = i * sides + (j + 1) % sides;
      const m = ((i + 1) % steps) * sides + j, n = ((i + 1) % steps) * sides + (j + 1) % sides;
      // Short torn pieces still have the original metal bevel, not flat sparks.
      if (!fragment || i >= 7) indices.push(k, l, m, l, n, m);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geometry.setIndex(indices);
  return geometry;
}

/** Tapered gold cheeks, black inset facets, collar and neck in one mesh. +Z leads. */
function makeLancet(): THREE.BufferGeometry {
  const positions: number[] = [], colors: number[] = [];
  const gold = new THREE.Color('#f4c65f');
  const edge = new THREE.Color('#ffe9a2');
  const amber = new THREE.Color('#ac6121');
  const inlay = new THREE.Color('#413126');
  // Long dark inlay segments are flanked by brilliant gold bevels. The last
  // collars are part of the head, not stretched out into a spear shaft.
  const profile = [
    [0, .001, .001], [-.40, .165, .10], [-1.20, .51, .21], [-1.47, .31, .161],
    [-1.62, .14, .113], [-1.73, .24, .184], [-1.86, .29, .223], [-2.01, .22, .16], [-TIP_LENGTH, .09, .082],
  ];
  const section = [[1, 0], [.48, .79], [0, 1], [-.48, .79], [-1, 0], [-.48, -.79], [0, -1], [.48, -.79]];
  const vertex = (row: number, column: number, tint: THREE.Color): void => {
    const [z, x, y] = profile[row];
    const [sx, sy] = section[column % section.length];
    positions.push(x * sx, y * sy, z);
    colors.push(tint.r, tint.g, tint.b);
  };
  for (let i = 0; i < profile.length - 1; i++) {
    for (let j = 0; j < section.length; j++) {
      const inner = j % 4 === 1 || j % 4 === 2;
      const tint = inner && i >= 1 && i <= 3 ? inlay : i >= 4 && i % 2 === 0 ? amber : inner ? gold : edge;
      vertex(i, j, tint); vertex(i + 1, j, tint); vertex(i, j + 1, tint);
      vertex(i + 1, j, tint); vertex(i + 1, j + 1, tint); vertex(i, j + 1, tint);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geometry.computeVertexNormals();
  return geometry;
}

const SPARK_VERT = /* glsl */ `
  attribute vec2 aSpark;
  varying float vHeat;
  void main() {
    vec4 v = modelViewMatrix * vec4(position, 1.0);
    vHeat = aSpark.y;
    gl_PointSize = clamp(aSpark.x * 520.0 / max(1.0, -v.z), 1.3, 14.0);
    gl_Position = projectionMatrix * v;
  }
`;
const SPARK_FRAG = /* glsl */ `
  varying float vHeat;
  void main() {
    vec2 p = abs(gl_PointCoord - .5) * 2.0;
    float diamond = 1.0 - smoothstep(.05, 1.0, p.x + p.y);
    float glint = pow(diamond, 1.7);
    glint += .22 * exp(-12.0 * min(p.x, p.y)) * (1.0 - smoothstep(.0, .84, max(p.x, p.y)));
    gl_FragColor = vec4(vec3(3.0, 2.04, .70), glint * vHeat);
  }
`;

type Spark = { pos: THREE.Vector3; vel: THREE.Vector3; size: number; age: number; life: number };
type Fragment = { origin: THREE.Vector3; vel: THREE.Vector3; rot: THREE.Quaternion; spin: number; size: number; life: number };

export class EnkiduVFX {
  private readonly group = new THREE.Group();
  private readonly portalGeo = new THREE.PlaneGeometry(2, 2);
  private readonly portals: THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial>[];
  private readonly links: THREE.InstancedMesh<THREE.BufferGeometry, THREE.ShaderMaterial>;
  private readonly heads: THREE.InstancedMesh<THREE.BufferGeometry, THREE.ShaderMaterial>;
  private readonly fragments: THREE.InstancedMesh<THREE.BufferGeometry, THREE.ShaderMaterial>;
  private readonly pulse: THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial>;
  private readonly flying = Array.from({ length: FRAGMENT_BUDGET }, (): Fragment => ({
    origin: new THREE.Vector3(), vel: new THREE.Vector3(), rot: new THREE.Quaternion(), spin: 0, size: 0, life: 0,
  }));
  private readonly mouthCut = new THREE.InstancedBufferAttribute(new Float32Array(ENKIDU_LANES * 4), 4);
  private readonly particles = Array.from({ length: SPARK_BUDGET }, (): Spark => ({
    pos: new THREE.Vector3(), vel: new THREE.Vector3(), size: 0, age: 0, life: 0,
  }));
  private readonly sparks: THREE.Points<THREE.BufferGeometry, THREE.ShaderMaterial>;
  private readonly pos = new THREE.Vector3();
  private readonly tangent = new THREE.Vector3();
  private readonly side = new THREE.Vector3();
  private readonly up = new THREE.Vector3();
  private readonly local = new THREE.Matrix4();
  private readonly pose = new THREE.Object3D();
  private readonly tint = new THREE.Color();
  private sparkBudget = SPARK_BUDGET;
  private fragmentBudget = FRAGMENT_BUDGET;
  private fragmentCount = 0;

  constructor(scene: THREE.Scene) {
    this.group.name = 'enkidu-chains-of-heaven';
    this.portals = Array.from({ length: ENKIDU_LANES }, (_, i) => {
      const mat = new THREE.ShaderMaterial({
        vertexShader: PORTAL_VERT, fragmentShader: PORTAL_FRAG,
        uniforms: {
          uAge: { value: 0 }, uSeed: { value: 2.61 * i }, uAlpha: { value: 0 }, uIris: { value: 0 },
          uClose: { value: 0 }, uKick: { value: 0 }, uWake: { value: 0 },
        },
        transparent: true, depthWrite: false, side: THREE.DoubleSide, forceSinglePass: true, blending: THREE.AdditiveBlending,
      });
      const mesh = new THREE.Mesh(this.portalGeo, mat);
      mesh.name = `enkidu-portal-${i + 1}`;
      this.group.add(mesh);
      return mesh;
    });
    this.links = this.metal(makeEnkiduLink(), LINK_BUDGET, 'enkidu-gold-links');
    this.heads = this.metal(makeLancet(), ENKIDU_LANES, 'enkidu-lancets', true);
    this.heads.geometry.setAttribute('aMouth', this.mouthCut.setUsage(THREE.DynamicDrawUsage));
    this.fragments = this.metal(makeEnkiduLink(true), FRAGMENT_BUDGET, 'enkidu-shattered-links');
    this.pulse = new THREE.Mesh(this.portalGeo, new THREE.ShaderMaterial({
      vertexShader: PULSE_VERT, fragmentShader: PULSE_FRAG,
      uniforms: { uAge: { value: 0 }, uRadius: { value: 1 }, uAlpha: { value: 0 }, uBreak: { value: 0 } },
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    }));
    this.pulse.frustumCulled = false;
    this.pulse.name = 'enkidu-tension-ring';
    this.group.add(this.pulse);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(SPARK_BUDGET * 3), 3).setUsage(THREE.DynamicDrawUsage));
    geo.setAttribute('aSpark', new THREE.BufferAttribute(new Float32Array(SPARK_BUDGET * 2), 2).setUsage(THREE.DynamicDrawUsage));
    this.sparks = new THREE.Points(geo, new THREE.ShaderMaterial({
      vertexShader: SPARK_VERT, fragmentShader: SPARK_FRAG, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    }));
    this.sparks.frustumCulled = false;
    this.sparks.name = 'enkidu-glints';
    this.group.add(this.sparks);
    this.reset();
    scene.add(this.group);
  }

  private metal(geometry: THREE.BufferGeometry, count: number, name: string, mouthClip = false): THREE.InstancedMesh<THREE.BufferGeometry, THREE.ShaderMaterial> {
    const material = new THREE.ShaderMaterial({
      vertexShader: METAL_VERT, fragmentShader: METAL_FRAG, vertexColors: true,
      defines: mouthClip ? { MOUTH_CLIP: 1 } : {},
    });
    const mesh = new THREE.InstancedMesh(geometry, material, count);
    mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    mesh.setColorAt(0, new THREE.Color());
    mesh.instanceColor!.setUsage(THREE.DynamicDrawUsage);
    mesh.frustumCulled = false;
    mesh.name = name;
    this.group.add(mesh);
    return mesh;
  }

  public setQuality(quality: GraphicsQuality): void {
    this.sparkBudget = quality === 'high' ? SPARK_BUDGET : quality === 'balanced' ? 36 : 16;
    this.fragmentBudget = quality === 'high' ? FRAGMENT_BUDGET : quality === 'balanced' ? 24 : 12;
  }

  public cue(cue: EnkiduCue, point: THREE.Vector3, cast: Readonly<EnkiduCast>): void {
    if (cue !== 'lock' && cue !== 'shatter' && cue !== 'retract') return;
    const caught = cast.lanes.filter(lane => lane.caught);
    if (!caught.length) return; // canceled before contact: only the opened mouths close
    const broken = cue === 'shatter';
    const direction = cast.exit?.impact?.direction;
    const speed = broken ? 19 : cue === 'lock' ? 12 : 6;
    for (let i = 0; i < this.sparkBudget; i++) {
      const spark = this.particles[i];
      const lane = caught[i % caught.length];
      this.sample(lane, Math.min(lane.clearLength, lane.entry + (i % 6) * .76));
      const azimuth = i * 2.399963;
      const y = ((i * .618034) % 1) * 2 - 1;
      const xz = Math.sqrt(1 - y * y);
      spark.vel.set(Math.cos(azimuth) * xz, y * .66, Math.sin(azimuth) * xz);
      spark.pos.copy(this.pos).addScaledVector(spark.vel, .16 + (i % 4) * .18);
      spark.vel.multiplyScalar(speed + (i % 7) * 2.3);
      if (direction) spark.vel.addScaledVector(direction, 6 + (i % 4) * 2.5);
      spark.age = 0;
      spark.life = (broken ? .32 : .19) + (i % 11) * .024;
      spark.size = .26 + (i % 6) * .075;
    }
    if (!broken || !direction) return;
    this.fragmentCount = this.fragmentBudget;
    for (let i = 0; i < this.fragmentCount; i++) {
      const lane = caught[i % caught.length];
      const f = this.flying[i];
      this.sample(lane, clamp(lane.entry - .84 + Math.floor(i / caught.length) * 1.24, 0, lane.clearLength));
      this.local.makeBasis(this.side, this.up, this.tangent);
      f.rot.setFromRotationMatrix(this.local);
      f.origin.copy(this.pos);
      // Propagate out of the tension point, biased by the force that broke it.
      f.vel.copy(this.pos).sub(point).normalize().multiplyScalar(7 + (i % 5) * 2.3);
      f.vel.addScaledVector(direction, 8 + (i % 7) * 2.1).addScaledVector(this.side, (i & 1 ? -1 : 1) * 2.8);
      f.vel.y += 4 + (i % 6) * 1.3;
      f.spin = (i & 1 ? -1 : 1) * (4.8 + (i % 11) * .46);
      f.size = .62 + (i % 7) * .075;
      f.life = .39 + (i % 10) * .046;
    }
  }

  private drawFracture(cast: Readonly<EnkiduCast>): void {
    if (cast.exit?.reason !== 'shatter') return;
    const t = cast.elapsed;
    for (let i = 0; i < Math.min(this.fragmentCount, this.fragmentBudget); i++) {
      const f = this.flying[i];
      if (t >= f.life) continue;
      const fade = 1 - smoothstep(t / f.life, .25, 1);
      this.pose.position.copy(f.origin).addScaledVector(f.vel, (1 - Math.exp(-2.7 * t)) / 2.7);
      this.pose.position.y -= t * t * 16;
      this.pose.quaternion.copy(f.rot);
      this.pose.rotateY(t * f.spin);
      this.pose.rotateZ((i & 1) * Math.PI * .5 + t * f.spin * .7);
      this.pose.scale.setScalar(f.size * fade * (1 + .10 * (cast.rank - 1)));
      this.pose.updateMatrix();
      const k = this.fragments.count++;
      this.fragments.setMatrixAt(k, this.pose.matrix);
      this.fragments.setColorAt(k, this.tint.setRGB(1.05 + fade * .62, .76 + fade * .69, .41 + fade * .61));
    }
  }

  private sample(lane: EnkiduLane, along: number): void {
    const d = lane.distances;
    let i = 1;
    while (i < d.length - 1 && d[i] < along) i++;
    const a = lane.points[i - 1], b = lane.points[i];
    this.pos.copy(a).lerp(b, clamp((along - d[i - 1]) / Math.max(1e-5, d[i] - d[i - 1]), 0, 1));
    const from = lane.points[Math.max(0, i - 2)];
    const to = lane.points[Math.min(d.length - 1, i + 1)];
    this.tangent.subVectors(to, from).normalize();
    this.side.crossVectors(Math.abs(this.tangent.y) > .98 ? Z : Y, this.tangent).normalize();
    this.up.crossVectors(this.tangent, this.side);
  }

  private orient(roll: number, scale: number): void {
    this.local.makeBasis(this.side, this.up, this.tangent);
    this.pose.position.copy(this.pos);
    this.pose.quaternion.setFromRotationMatrix(this.local);
    this.pose.rotateZ(roll);
    this.pose.scale.setScalar(scale);
    this.pose.updateMatrix();
  }

  public update(dt: number, cast: Readonly<EnkiduCast> | null, flashScale: number): void {
    if (!cast) {
      if (this.group.visible) this.reset();
      return;
    }
    this.group.visible = true;
    this.links.count = this.heads.count = this.fragments.count = 0;
    for (const portal of this.portals) portal.visible = false;

    const { stage, age, elapsed, rank, held, exit } = cast;
    const comfort = clamp(flashScale, 0, 1.35);
    const motion = Math.min(1, comfort);
    const drawAge = exit?.fromAge ?? age;
    const shatter = exit?.reason === 'shatter';
    const outro = exit ? elapsed / ENKIDU.releaseSeconds[exit.reason] : 0;
    const lock = stage === 'bound' ? 1 - smoothstep(elapsed, 0, .29) : 0;
    const pulseT = shatter ? elapsed / .37 : stage === 'bound' ? elapsed / .27 : 1;
    this.pulse.visible = motion > 0 && pulseT < 1;
    if (this.pulse.visible) {
      this.pulse.position.copy(exit?.impact?.point ?? cast.aim);
      this.pulse.material.uniforms.uAge.value = pulseT;
      this.pulse.material.uniforms.uRadius.value = 3.2 + (shatter ? 13 : 8.5) * (1 - (1 - pulseT) ** 2);
      this.pulse.material.uniforms.uAlpha.value = (1 - pulseT) ** 1.9 * motion * (shatter ? .82 : .50);
      this.pulse.material.uniforms.uBreak.value = shatter ? 1 : 0;
    }

    for (const lane of cast.lanes) {
      const localAge = drawAge - lane.delay;
      const seed = smoothstep(localAge, 0, .075);
      const iris = smoothstep(localAge, .024, .221);
      // The rejected strands never reopen when the successful ones are dismissed.
      const fallAway = held && !lane.caught ? smoothstep(drawAge - ENKIDU.contactAt, .02, .23) : 0;
      const phase = Math.max(0, outro - (5 - lane.index) * .021);
      const reel = Math.max(fallAway, smoothstep(phase, shatter ? .12 : .066, shatter ? .60 : .64));
      const pinch = Math.max(fallAway, smoothstep(phase, .51, .84));
      const fade = seed * (1 - smoothstep(pinch, .46, 1));
      if (fade < .004) continue;

      const launchAge = localAge - ENKIDU.windup;
      const flight = smoothstep(launchAge, 0, ENKIDU.contactAt - ENKIDU.windup - lane.delay);
      const launchGlint = exit ? 0 : Math.exp(-Math.max(0, launchAge) * 13) * smoothstep(launchAge, -.024, .034);
      const firstLight = (1 - smoothstep(localAge, .045, .19)) * seed;
      const returnGlint = exit ? smoothstep(phase, .51, .63) * (1 - smoothstep(phase, .67, .80)) : 0;
      const flash = (.18 + .82 * motion) * (launchGlint + firstLight * .65 + lock * .36 + returnGlint * .70);
      const portal = this.portals[lane.index];
      portal.visible = true;
      portal.position.copy(lane.mouth);
      portal.quaternion.setFromUnitVectors(Z, lane.normal);
      const spread = lane.size * (.47 + .53 * seed);
      portal.scale.set(spread * (1 - .91 * pinch ** 2), spread * (.025 + .975 * iris) * (1 - .982 * pinch), 1);
      const u = portal.material.uniforms;
      u.uAge.value = age;
      u.uAlpha.value = fade;
      u.uIris.value = iris * (1 - .79 * pinch ** 2);
      u.uClose.value = pinch;
      u.uKick.value = flash;
      u.uWake.value = exit ? smoothstep(phase, .52, .83) : smoothstep(launchAge, 0, .26);

      const emerged = held ? lane.clearLength : Math.min(lane.clearLength, enkiduExtension(drawAge, lane.delay, lane.length));
      const torn = shatter && lane.caught;
      const front = torn ? Math.min(emerged, lane.entry - .47) : emerged;
      const length = front * (1 - reel);
      const headDecay = torn ? 1 - smoothstep(elapsed, .07, .41) : 1 - .54 * reel;
      const spearAge = torn ? elapsed : 0;
      const headDistance = torn ? emerged : length;
      if (headDistance > .055 && headDecay > .005) {
        const k = this.heads.count++;
        this.sample(lane, headDistance);
        if (torn && exit.impact) {
          this.pos.addScaledVector(exit.impact.direction, spearAge * (17 + lane.index * 1.2));
          this.pos.addScaledVector(this.tangent, spearAge * (10 + lane.index * .8));
          this.pos.y -= 15 * spearAge * spearAge;
        }
        this.orient(lane.index * .98 + .48 * flight + spearAge * 7.2,
          (1 + .036 * (rank - 1)) * headDecay);
        this.heads.setMatrixAt(k, this.pose.matrix);
        this.heads.setColorAt(k, this.tint.setRGB(1.16 + flash * .91, 1.06 + flash * .83, .91 + flash * .82));
        if (torn) this.mouthCut.setXYZW(k, 0, 0, 0, 1);
        else this.mouthCut.setXYZW(k, lane.normal.x, lane.normal.y, lane.normal.z, -lane.normal.dot(lane.mouth));
      }
      if (length <= .1) continue;

      const snap = stage === 'bound' ? .48 * Math.exp(-elapsed * 14) : 0;
      const loosen = exit ? Math.sin(Math.PI * clamp(reel * .85 + .114, 0, 1)) * (torn ? 1.46 : .96) : 0;
      const thickness = (1 + .101 * (rank - 1)) * (1 - reel * .43);
      const nearMouth = torn ? .38 : TIP_LENGTH * .96;
      for (let along = length - nearMouth, j = 0; along > .49 && this.links.count < LINK_BUDGET; along -= PITCH, j++) {
        this.sample(lane, along);
        const softEnds = Math.sin(Math.PI * along / length);
        const rattle = Math.sin(along * .65 - elapsed * 46) * snap * softEnds;
        this.pos.addScaledVector(this.side, rattle + loosen * softEnds * Math.sin(along * .29 - elapsed * 23));
        this.pos.y -= loosen * softEnds * .75;
        this.orient((j & 1) * Math.PI * .5 + lane.index * .41 + .13 * Math.sin(along * .33 - age * 3.7), thickness);
        const link = this.links.count++;
        this.links.setMatrixAt(link, this.pose.matrix);
        const sweep = smoothstep(Math.cos(along * .31 - age * 7.8 + lane.index * .79), .66, .998);
        // On the snap, a reflection runs from the winding point back into each mouth.
        const tensionWave = lock * Math.exp(-Math.abs(front - along - elapsed * 96) * .37);
        const cutLight = torn ? Math.exp(-elapsed * 13) * Math.exp(-(length - along) * .29) : 0;
        const c = 1 + sweep * (.27 + comfort * .29) + flash * Math.exp(-along * .14) + motion * (.98 * tensionWave + 1.1 * cutLight);
        this.links.setColorAt(link, this.tint.setRGB(c, c * .96, c * (.90 + motion * .075 * tensionWave)));
      }
    }
    this.drawFracture(cast);
    for (const mesh of [this.links, this.heads, this.fragments]) {
      mesh.visible = mesh.count > 0;
      if (mesh.visible) mesh.instanceMatrix.needsUpdate = mesh.instanceColor!.needsUpdate = true;
    }
    this.mouthCut.needsUpdate = this.heads.visible;
    this.stepSparks(dt, comfort);
  }

  private stepSparks(dt: number, comfort: number): void {
    const pos = this.sparks.geometry.getAttribute('position') as THREE.BufferAttribute;
    const heat = this.sparks.geometry.getAttribute('aSpark') as THREE.BufferAttribute;
    let n = 0;
    for (let i = 0; i < this.sparkBudget; i++) {
      const s = this.particles[i];
      if (s.age >= s.life) continue;
      s.age += dt;
      s.pos.addScaledVector(s.vel, dt);
      s.vel.multiplyScalar(Math.exp(-4.2 * dt));
      s.vel.y -= 9 * dt;
      pos.setXYZ(n, s.pos.x, s.pos.y, s.pos.z);
      heat.setXY(n++, s.size, (1 - smoothstep(s.age, 0, s.life)) * (.40 + comfort * .55));
    }
    this.sparks.visible = n > 0;
    this.sparks.geometry.setDrawRange(0, n);
    if (n > 0) pos.needsUpdate = heat.needsUpdate = true;
  }

  public reset(): void {
    this.group.visible = this.sparks.visible = this.links.visible = this.heads.visible = this.fragments.visible = this.pulse.visible = false;
    for (const portal of this.portals) portal.visible = false;
    this.links.count = this.heads.count = this.fragments.count = this.fragmentCount = 0;
    this.sparks.geometry.setDrawRange(0, 0);
    for (const p of this.particles) p.life = 0;
  }

  public dispose(): void {
    this.group.removeFromParent();
    this.portalGeo.dispose();
    for (const portal of this.portals) portal.material.dispose();
    this.pulse.material.dispose();
    for (const mesh of [this.links, this.heads, this.fragments, this.sparks]) {
      mesh.geometry.dispose();
      mesh.material.dispose();
    }
    this.heads.dispose();
    this.links.dispose();
    this.fragments.dispose();
  }
}
