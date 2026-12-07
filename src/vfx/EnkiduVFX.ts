import * as THREE from 'three';
import { ENKIDU } from '../spells/EnkiduConfig.ts';
import type { EnkiduCast, EnkiduCue } from '../combat/Enkidu.ts';
import { ENKIDU_LANES, enkiduExtension, type EnkiduLane } from '../combat/EnkiduFormation.ts';
import type { GraphicsQuality } from '../types/game';

const LINK_BUDGET = ENKIDU_LANES * 68;
const SPARK_BUDGET = 48;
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
  uniform float uAge, uSeed, uAlpha, uTension, uKick;
  float ridge(float x, float r) { return 1.0 - smoothstep(0.0, r, abs(x)); }
  void main() {
    float r = length(p);
    if (r > 1.0) discard;
    float a = atan(p.y, p.x + .0001);
    float t = uAge;
    float water = r + .024 * sin(a * 4.0 - 9.0 * r + t * 6.4 + uSeed) * r;
    water += .009 * sin(a * 11.0 + r * 12.0 - t * 7.0);
    float edge = ridge(water - .768, .040) + .55 * ridge(water - .86, .028);
    float lens = 1.0 - smoothstep(.39, .9, r);
    float ripple = .5 + .5 * sin(33.0 * water + t * 13.5 + sin(a * 2.0 + t * 2.0));
    float crest = pow(ripple, 9.0) * (.48 + .52 * cos(2.7 * r + a * 2.4 - t * 5.3));
    float sweep = .55 + .45 * cos(a * 2.0 + t * 5.0 + uSeed);
    float core = exp(-13.0 * r * r);
    float flare = ridge(p.y + .13 * p.x, .046) * (1.0 - smoothstep(.14, .99, r));
    float cell = fract(sin(floor(a * 16.0) * 88.4 + uSeed) * 7142.1);
    float grains = ridge(r - (.81 + .17 * fract(t * .7 + cell)), .018) * pow(cell, 5.0);
    float lip = ridge(water - .78, .022) * pow(sweep, 3.0);
    float hot = edge * (.61 + .54 * sweep) + crest * lens * 1.13 + core * (.71 + uKick * .42);
    vec3 gold = vec3(1.0, .50, .088) * (lens * .43 + ridge(r - .75, .24) * .30);
    gold += vec3(2.8, 1.98, .86) * (hot + flare * uKick * .62 + grains);
    gold += vec3(1.5, 1.30, .89) * lip;
    gl_FragColor = vec4(gold, (1.0 - smoothstep(.90, 1.0, r)) * uAlpha * (.71 + uTension * .24));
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
export function makeEnkiduLink(): THREE.BufferGeometry {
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
      indices.push(k, l, m, l, n, m);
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
    [0, .001, .001], [-.40, .165, .10], [-1.20, .468, .196], [-1.47, .31, .161],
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

export class EnkiduVFX {
  private readonly group = new THREE.Group();
  private readonly portalGeo = new THREE.PlaneGeometry(2, 2);
  private readonly portals: THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial>[];
  private readonly links: THREE.InstancedMesh<THREE.BufferGeometry, THREE.ShaderMaterial>;
  private readonly heads: THREE.InstancedMesh<THREE.BufferGeometry, THREE.ShaderMaterial>;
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

  constructor(scene: THREE.Scene) {
    this.group.name = 'enkidu-chains-of-heaven';
    this.portals = Array.from({ length: ENKIDU_LANES }, (_, i) => {
      const mat = new THREE.ShaderMaterial({
        vertexShader: PORTAL_VERT, fragmentShader: PORTAL_FRAG,
        uniforms: { uAge: { value: 0 }, uSeed: { value: 2.61 * i }, uAlpha: { value: 0 }, uTension: { value: 0 }, uKick: { value: 0 } },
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
    this.sparkBudget = quality === 'high' ? SPARK_BUDGET : quality === 'balanced' ? 32 : 16;
  }

  public cue(cue: EnkiduCue, point: THREE.Vector3): void {
    if (cue !== 'lock' && cue !== 'release') return;
    for (let i = 0; i < this.sparkBudget; i++) {
      const spark = this.particles[i];
      const azimuth = i * 2.399963;
      const y = ((i * .618034) % 1) * 2 - 1;
      const xz = Math.sqrt(1 - y * y);
      spark.vel.set(Math.cos(azimuth) * xz, y * .75, Math.sin(azimuth) * xz);
      spark.pos.copy(point).addScaledVector(spark.vel, 2.7 + (i % 4) * .38);
      spark.vel.multiplyScalar((cue === 'lock' ? 12 : 6) + (i % 7) * 2.1);
      spark.age = 0;
      spark.life = .21 + (i % 11) * .026;
      spark.size = .26 + (i % 6) * .053;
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
    this.group.visible = cast !== null;
    this.links.count = this.heads.count = 0;
    for (const portal of this.portals) portal.visible = false;
    if (!cast) {
      this.sparks.visible = false;
      return;
    }

    const { stage, age, elapsed, rank, held } = cast;
    const comfort = clamp(flashScale, 0, 1.35);
    const latch = stage === 'bound' ? 1 - smoothstep(elapsed, 0, .15) : 0;
    const warning = stage === 'bound' ? smoothstep(elapsed, ENKIDU.holdSeconds[rank] - .33, ENKIDU.holdSeconds[rank]) : 0;
    for (const lane of cast.lanes) {
      const appear = smoothstep(age - lane.delay, 0, .21);
      // A blocked lane that already went dark must not reopen when the
      // successful lanes release. Use total age for its short independent fade.
      const fallAway = held && !lane.caught ? smoothstep(age - ENKIDU.contactAt, .02, .24) : 0;
      const rewind = stage === 'release' ? smoothstep(elapsed - lane.index * .024, .064, .33) : 0;
      const collapse = Math.max(fallAway, rewind);
      const extent = appear * (1 - collapse);
      if (extent < .003) continue;
      const launchAge = age - ENKIDU.windup - lane.delay;
      const takeoff = smoothstep(launchAge, -.014, .046) * Math.exp(-Math.max(0, launchAge) * 11);
      const ripple = stage === 'opening' ? .24 * smoothstep(age - lane.delay, ENKIDU.revealAt, .29) * (1 - smoothstep(launchAge, -.06, .08)) : 0;
      const flash = (.3 + comfort * .7) * (takeoff + ripple + latch * .55);
      const portal = this.portals[lane.index];
      portal.visible = true;
      portal.position.copy(lane.mouth);
      portal.quaternion.setFromUnitVectors(Z, lane.normal);
      portal.scale.setScalar(lane.size * extent);
      const u = portal.material.uniforms;
      u.uAge.value = age;
      u.uAlpha.value = extent * (1 - warning * (.23 + .16 * Math.sin(lane.index * 2.6)));
      u.uTension.value = stage === 'opening' ? .7 : .46;
      u.uKick.value = flash;

      const flight = smoothstep(launchAge, 0, ENKIDU.contactAt - ENKIDU.windup - lane.delay);
      const length = stage === 'opening'
        ? Math.min(lane.clearLength, enkiduExtension(age, lane.delay, lane.length))
        : lane.clearLength * (1 - collapse);
      if (length < .05) continue;
      const headIndex = this.heads.count++;
      this.sample(lane, length);
      this.orient(lane.index * .98 + .4 * flight, (1 + .036 * (rank - 1)) * (1 - collapse * .48));
      this.heads.setMatrixAt(headIndex, this.pose.matrix);
      this.heads.setColorAt(headIndex, this.tint.setRGB(1.08 + flash * .58, 1.02 + flash * .57, .91 + flash * .62));
      this.mouthCut.setXYZW(headIndex, lane.normal.x, lane.normal.y, lane.normal.z, -lane.normal.dot(lane.mouth));

      // Links are fed at constant pitch from the head. Releasing rewinds that
      // same route rather than dissolving a stretched beam between two points.
      const thickness = (1 + (rank - 1) * .093) * (1 - collapse * .55);
      const snap = stage === 'bound' ? .39 * Math.exp(-elapsed * 14) : 0;
      for (let along = length - TIP_LENGTH * .94, j = 0; along > .48 && this.links.count < LINK_BUDGET; along -= PITCH, j++) {
        this.sample(lane, along);
        const rattle = Math.sin(along * .65 - elapsed * 48) * snap * Math.sin(Math.PI * along / length);
        this.pos.addScaledVector(this.side, rattle);
        this.orient((j & 1) * Math.PI * .5 + lane.index * .41 + .18 * Math.sin(along * .34 - age * 4), thickness);
        const link = this.links.count++;
        this.links.setMatrixAt(link, this.pose.matrix);
        const sweep = smoothstep(Math.cos(along * .33 - age * 11 + lane.index * .79), .73, .998);
        const c = 1 + sweep * (.35 + comfort * .34) + flash * Math.exp(-along * .12);
        const fracture = 1 - warning * .46 * ((j + lane.index) % 5 === 0 ? 1 : .27);
        this.links.setColorAt(link, this.tint.setRGB(c * fracture, c * .96 * fracture, c * .90 * fracture));
      }
    }
    for (const mesh of [this.links, this.heads]) {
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
    this.group.visible = this.sparks.visible = this.links.visible = this.heads.visible = false;
    for (const portal of this.portals) portal.visible = false;
    this.links.count = this.heads.count = 0;
    for (const p of this.particles) p.life = 0;
  }

  public dispose(): void {
    this.group.removeFromParent();
    this.portalGeo.dispose();
    for (const portal of this.portals) portal.material.dispose();
    for (const mesh of [this.links, this.heads, this.sparks]) {
      mesh.geometry.dispose();
      mesh.material.dispose();
    }
    this.heads.dispose();
    this.links.dispose();
  }
}
