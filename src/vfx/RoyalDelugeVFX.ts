import * as THREE from 'three';
import type { GraphicsQuality } from '../types/game';
import {
  DELUGE_SHOTS, ROYAL_DELUGE, buildDelugeCanopy, placeDelugeSite,
} from '../spells/gateOfBabylon/RoyalDelugePlan.ts';
import type { DelugeFrame } from '../spells/gateOfBabylon/RoyalDelugePlan';
import { RoyalDelugeBurst } from './RoyalDelugeBurst.ts';

export interface DelugeAperture {
  center: THREE.Vector3;
  normal: THREE.Vector3;
  radius: number;
}

const FOIL_LAYERS = 3;

const GATE_VERTEX = /* glsl */ `
  attribute vec4 aScore;
  attribute float aSector;
  uniform float uAge;
  uniform float uRelease;
  uniform float uFall;
  varying vec2 vP;
  varying vec4 vMotion;
  varying vec3 vStyle;
  void main() {
    float crown = step(2.5, aScore.w);
    float hero = step(1.5, aScore.w);
    float clock = mix(uAge, uRelease, crown) - aScore.x;
    float fire = uRelease - aScore.y;
    float zipping = smoothstep(0.0, .08 + .042 * crown, clock);
    float hinged = smoothstep(.035, .196 + .10 * crown, clock);
    float rebound = sin(hinged * 3.14159);
    float recoil = smoothstep(0.0, .055, fire) * (1.0 - smoothstep(.063, .225, fire));
    float shut = smoothstep(.11 + hero * .07, .39 + hero * .22 + crown * .13, fire);
    float rewind = (1.0 - smoothstep(.0, 1.0, uFall));
    float shapeLife = max(rewind, shut);
    vP = position.xy;
    vMotion = vec4(clock, fire, zipping, shut);
    vStyle = vec3(aScore.zw, aSector);
    if (clock <= 0.0 || shut > .998 || uFall < .004) {
      gl_Position = vec4(2.0, 2.0, 0.0, 1.0);
      return;
    }
    // A hot slit writes the diameter, then hinges out, overshoots, and settles.
    vec2 shape = vec2(.065 + .935 * zipping + .063 * rebound, .055 + .945 * hinged - .035 * rebound);
    shape *= vec2(1.0 + .17 * recoil, 1.0 + .11 * recoil);
    shape *= vec2(1.0 - shapeLife * .38, 1.0 - shapeLife * .96);
    float tilt = (.29 + .19 * sin(aScore.z * 5.0)) * (1.0 - hinged);
    vec2 p = position.xy * shape;
    p = mat2(cos(tilt), sin(tilt), -sin(tilt), cos(tilt)) * p;
    gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(p, 0.0, 1.0);
  }
`;

const GATE_FRAGMENT = /* glsl */ `
  uniform float uAge;
  uniform float uFall;
  uniform float uDetail;
  uniform float uReadyAt;
  varying vec2 vP;
  varying vec4 vMotion;
  varying vec3 vStyle;

  float stroke(float x, float w, float aa) {
    return 1.0 - smoothstep(max(0.0, w - aa), w + aa, abs(x));
  }

  void main() {
    float d = length(vP);
    if (d >= 1.0) discard;
    float seed = vStyle.x;
    float rank = step(.5, vStyle.y);
    float hero = step(1.5, vStyle.y);
    float crown = step(2.5, vStyle.y);
    float spear = 1.0 - step(.5, vStyle.z);
    float high = step(1.5, vStyle.z) * (1.0 - crown);
    float t = uAge;
    float a = atan(vP.y, vP.x + .00001);
    float clock = vMotion.x;
    float fire = vMotion.y;
    float dt = max(0.0, fire);
    float grow = smoothstep(.035, .238 + .13 * crown, clock);
    float kindled = 1.0 - smoothstep(.11, .32 + .12 * crown, clock);
    float aft = step(0.0, fire) * (1.0 - smoothstep(.026, .23 + crown * .14, dt));
    float gather = smoothstep(-.17 - .19 * crown - high * .06, -.031, fire) * (1.0 - smoothstep(-.015, .06, fire));
    float fade = uFall * (1.0 - vMotion.w) * smoothstep(.0, .037, clock);
    float aa = clamp(fwidth(d) * .63, .005, .084);

    // Two crescents chase around a molten lip. Only the large gates get the
    // counter-rotating engraved band and the watery, darker pocket inside it.
    float whorl = a * 2.0 + seed - t * 3.35;
    float wave = cos(whorl) * .52 + cos(a * 5.0 - seed + t * 4.6 + d * 5.0) * .48;
    float r = d + wave * (.009 + kindled * .040 + aft * .027) * d;
    float seal = (1.0 - crown) * smoothstep(-.008, .035, t - uReadyAt - seed * .011)
      * (1.0 - smoothstep(.062, .24, t - uReadyAt - seed * .011));
    float reveal = (1.0 - smoothstep(-.15, .7, r - grow * .93));
    float bowl = 1.0 - smoothstep(.684, .716, r);
    float hollow = smoothstep(.25, .72, r);
    float flow = .5 + .5 * cos(d * 39.5 - t * 9.5 + 1.6 * sin(whorl - d * 5.2) + .7 * cos(3.0 * a + seed));
    float caustic = flow * flow * flow * bowl * mix(.6, hollow, rank) * reveal;
    float cusp = .5 + .5 * cos(whorl + .7);
    float lip = stroke(r - .711, .020 - hero * .005, aa) * (.58 + .59 * cusp);
    float outer = stroke(r - .848, .011, aa * .82) * smoothstep(-.30, .69, cos(whorl - 1.27));
    float echo = stroke(r - .778, .010, aa * .76) * (.27 + cusp * .46) * rank;
    float hot = stroke(r - .698, .012, aa * .70) * pow(cusp, 3.0);
    float firstRipple = stroke(r - (.12 + .77 * grow), .028, aa) * kindled;
    float primer = stroke(vP.y, .081 - grow * .058, aa) * (1.0 - smoothstep(.39, .999, abs(vP.x))) * kindled;
    float seedStar = stroke(vP.x, .057, aa) * (1.0 - smoothstep(.25, .97, abs(vP.y))) * kindled * (.8 + hero * .9);
    float suck = stroke(r - mix(.839, .185, gather), .025, aa) * gather;
    float blow = stroke(d - (.48 + dt * 2.18), .025 + dt * .07, aa) * aft;
    float slash = stroke(vP.y - vP.x * .33, .018 + crown * .025, aa * .65) * aft * (1.0 - smoothstep(.06, .99, d));
    float engraving = 0.0;
    if (hero > .5) {
      float div = a * (8.0 + 4.0 * crown) + seed - t * (1.56 + crown * .88);
      float etch = abs(fract(div * .159155) - .5);
      float lozenge = etch * 2.85 + abs(r - .813) * 24.0;
      float clockwork = stroke(lozenge - .78, .12, aa * 4.0) * step(lozenge, 1.2);
      float tooth = step(.63, cos(a * 39.0 + t * 2.1)) * stroke(r - .764, .012, aa * .92);
      float pins = pow(.5 + .5 * cos(div - .6), 24.0) * stroke(r - .905, .02, aa);
      engraving = grow * (clockwork * (.29 + .47 * uDetail) + tooth * .46 * uDetail + pins * (.41 + crown * .48));
    }

    float rims = (lip + outer * .62 + echo * .72) * grow + engraving;
    float bloom = (1.0 - smoothstep(.42, 1.0, d)) * (.16 + .25 * cusp) * reveal;
    float lastSeal = stroke(r - mix(.16, .84, seal), .025, aa) * seal;
    float well = bowl * reveal;
    float backdrop = 1.0 - rank;
    float core = 1.0 - smoothstep(.035, .66, d);
    float ink = well * (rank * (.49 + crown * .23) + backdrop * (.28 + .25 * fract(seed * 2.85)));
    float milk = (bloom * .31 + caustic * .39) * (1.0 - .25 * crown);
    float edgeLight = rims * (1.07 + seal * .64) + hot * grow * .97 + firstRipple * .86 + suck * .79 + lastSeal * .89;
    float ignition = primer * 1.43 + seedStar * .86 + blow * (1.48 + crown * .72) + slash * 1.22;
    float glint = pow(.5 + .5 * cos(whorl * 1.5 + seed + r * 21.0), 5.0) * stroke(r - .685, .036, aa) * grow;
    edgeLight += glint * (.46 + .22 * rank);
    float alpha = ink + rims * .58 + (bloom + caustic) * .43 + (firstRipple + suck + lastSeal) * .50
      + (primer + seedStar + blow + slash) * .61;
    vec3 amber = mix(vec3(1.7, .37, .041), vec3(1.85, .62, .085), spear * .52 + crown * .28);
    vec3 gold = mix(vec3(2.34, 1.12, .18), vec3(2.76, 2.23, 1.01), spear * .71 + crown * .83);
    vec3 lit = amber * (milk + bloom * .58 + caustic * .48) + gold * edgeLight
      + vec3(3.06, 2.42 - high * .51, 1.28 - high * .62) * (ignition + core * aft * .63);
    // Dark wine depths give the polished weapons a readable silhouette. The
    // farfield, by contrast, catches the light as a bed of small gold embers.
    vec3 interior = mix(vec3(.15, .027, .008), vec3(.045, .009, .024), crown);
    float cinder = (.28 + .72 * fract(seed * 3.79)) * (.83 + .17 * sin(t * 8.7 + seed * 19.0));
    lit += mix(interior, mix(amber, gold, cinder * .73) * (.32 + cinder * .61 * core), backdrop) * well;
    gl_FragColor = vec4(lit, min(1.0, alpha) * fade * mix(.65 + .35 * fract(seed * 4.17), 1.0, rank));
  }
`;

// World-space strokes map the canopy's two advancing fronts, then burn away.
// They are deliberately thin, with broken subsidiary lines instead of a dome mesh.
const ARCH_VERTEX = /* glsl */ `
  attribute vec3 aArc;
  uniform float uHalfFov;
  uniform float uAspect;
  uniform float uNear;
  uniform vec2 uVault;
  varying vec2 vP;
  varying vec3 vArc;
  void main() {
    float t = uv.x;
    float side = aArc.x;
    float layer = aArc.y;
    float z = uNear + 21.0 + 30.0 * t + 16.0 * layer;
    float angle = -.21 + t * 1.76;
    float x = side * (1.02 + .105 * layer) * cos(angle);
    float y = -.041 + (.88 + .062 * layer) * sin(angle) + aArc.z * .013 + .014 * sin(t * 7.0);
    float halfH = z * uHalfFov;
    y += position.y * (.031 - layer * .004) * (0.28 + .72 * sin(t * 3.14159));
    vP = vec2(t, position.y);
    vArc = aArc;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(x * halfH * uAspect, (y * uVault.x - uVault.y) * halfH, -z, 1.0);
  }
`;

const ARCH_FRAGMENT = /* glsl */ `
  uniform float uAge;
  uniform float uRelease;
  uniform float uFall;
  varying vec2 vP;
  varying vec3 vArc;
  void main() {
    float age = uAge - .049 - step(0.0, vArc.x) * .019 - vArc.y * .078;
    float local = age - vP.x * .515 - vArc.z * .013;
    float head = smoothstep(-.016, .017, local) * (1.0 - smoothstep(.03, .14, local));
    float body = smoothstep(.002, .075, local) * (1.0 - smoothstep(.15, .32, local));
    float tick = .3 + .70 * smoothstep(.57, .9, .5 + .5 * cos(vP.x * 147.0 + vArc.z * 3.0));
    float mask = (1.0 - smoothstep(.12, 1.0, abs(vP.y))) * (head + body * tick * .44);
    float filament = 1.0 - smoothstep(.054, .22, abs(vP.y));
    float alpha = mask * (.22 + .64 * filament) * uFall * (1.0 - smoothstep(-.001, .12, uRelease));
    if (alpha < .015) discard;
    vec3 hot = mix(vec3(2.37, .55, .08), vec3(3.2, 2.61, 1.07), filament * (.55 + .45 * head));
    gl_FragColor = vec4(hot, alpha * (1.0 - .34 * vArc.y));
  }
`;

// A short veil of airborne gold foil; nothing here gives damage or paints
// fake hits on the aim point. Every physical wake uses the real swept path.
const FOIL_VERTEX = /* glsl */ `
  attribute vec3 aCenter;
  attribute vec3 aVelocity;
  attribute vec4 aTiming;
  attribute float aWave;
  uniform float uRelease;
  varying vec2 vP;
  varying vec2 vLook;
  void main() {
    float age = uRelease - aTiming.x;
    float life = aTiming.y;
    vP = position.xy;
    vLook = vec2(0.0, aWave);
    if (age <= 0.0 || age > life) {
      gl_Position = vec4(2.0, 2.0, 0.0, 1.0);
      return;
    }
    float past = max(0.0, age - .045 - aTiming.z * .078);
    vec3 fall = vec3(0.0, -18.0 - aWave * 12.0, 0.0);
    vec3 head = aCenter + aVelocity * age + fall * age * age;
    vec3 tail = aCenter + aVelocity * past + fall * past * past;
    vec3 a = (modelViewMatrix * vec4(head, 1.0)).xyz;
    vec3 b = (modelViewMatrix * vec4(tail, 1.0)).xyz;
    vec2 diff = a.xy - b.xy;
    vec2 side = vec2(-diff.y, diff.x) / max(.001, length(diff));
    vec3 point = mix(b, a, position.x * .5 + .5);
    point.xy += side * position.y * aTiming.w;
    vLook.x = smoothstep(0.0, .039, age) * (1.0 - smoothstep(life * .29, life, age)) * (.38 + .62 * aTiming.z);
    gl_Position = projectionMatrix * vec4(point, 1.0);
  }
`;

const FOIL_FRAGMENT = /* glsl */ `
  varying vec2 vP;
  varying vec2 vLook;
  void main() {
    float head = vP.x * .5 + .5;
    float taper = .12 + .83 * head;
    float shape = 1.0 - smoothstep(.08, taper, abs(vP.y));
    float tip = smoothstep(.02, .77, head) * (1.0 - smoothstep(.90, 1.0, head));
    float alpha = (shape * tip) * vLook.x;
    if (alpha < .013) discard;
    vec3 ember = mix(vec3(1.58, .76, .14), vec3(2.6, .62, .13), vLook.y * .5);
    gl_FragColor = vec4(mix(ember, vec3(3.16, 2.65, 1.29), head * shape), alpha * .87);
  }
`;

export class RoyalDelugeVFX {
  private readonly backdrop = buildDelugeCanopy();
  private readonly sites = [...DELUGE_SHOTS, ...this.backdrop];
  private readonly circles: THREE.InstancedMesh<THREE.PlaneGeometry, THREE.ShaderMaterial>;
  private readonly muzzle: RoyalDelugeBurst;
  private readonly arches: THREE.Mesh<THREE.InstancedBufferGeometry, THREE.ShaderMaterial>;
  private readonly foil: THREE.Mesh<THREE.InstancedBufferGeometry, THREE.ShaderMaterial>;
  private readonly centers = new Float32Array(this.backdrop.length * FOIL_LAYERS * 3);
  private readonly velocities = new Float32Array(this.centers.length);
  private readonly timings = new Float32Array(this.backdrop.length * FOIL_LAYERS * 4);
  private readonly pose = new THREE.Object3D();
  private readonly scratch = new THREE.Vector3();
  private readonly normal = new THREE.Vector3();
  private readonly zAxis = new THREE.Vector3(0, 0, 1);
  private readonly backdropOrigins = this.backdrop.map(() => new THREE.Vector3());
  private released = false;

  constructor(scene: THREE.Scene) {
    const geometry = new THREE.PlaneGeometry(2, 2);
    const scores = new Float32Array(this.sites.length * 4);
    const sectors = new Float32Array(this.sites.length);
    this.sites.forEach((site, i) => {
      scores.set([site.opensAt, site.fireAt, site.seed, site.tier], i * 4);
      sectors[i] = site.wave;
    });
    geometry.setAttribute('aSector', new THREE.InstancedBufferAttribute(sectors, 1));
    geometry.setAttribute('aScore', new THREE.InstancedBufferAttribute(scores, 4));
    this.circles = new THREE.InstancedMesh(geometry, new THREE.ShaderMaterial({
      // Normal blending gives the amber surface enough density against bright sand.
      transparent: true, depthWrite: false, forceSinglePass: true, side: THREE.DoubleSide,
      uniforms: { uAge: { value: 0 }, uRelease: { value: -1 }, uFall: { value: 1 }, uDetail: { value: 1 },
        uReadyAt: { value: ROYAL_DELUGE.chargeSeconds } },
      vertexShader: GATE_VERTEX, fragmentShader: GATE_FRAGMENT,
    }), this.sites.length);
    this.circles.name = 'royal-deluge-apertures';
    this.circles.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.circles.frustumCulled = false;
    // Draw the aperture before the forged silhouette, like Armory. Both still
    // depth-test against real scenery, even when viewed from the back.
    this.circles.renderOrder = 2;
    scene.add(this.circles);

    const strip = new THREE.PlaneGeometry(2, 2, 48, 1);
    const stripGeometry = new THREE.InstancedBufferGeometry();
    stripGeometry.setAttribute('position', strip.getAttribute('position'));
    stripGeometry.setAttribute('uv', strip.getAttribute('uv'));
    stripGeometry.setIndex(strip.getIndex());
    stripGeometry.setAttribute('aArc', new THREE.InstancedBufferAttribute(new Float32Array([
      -1, 0, 0, 1, 0, 0, -1, 1, 0, 1, 1, 0, -1, .24, 1, 1, .24, 1,
    ]), 3));
    this.arches = new THREE.Mesh(stripGeometry, new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide, forceSinglePass: true,
      uniforms: { uAge: { value: 0 }, uRelease: { value: -1 }, uFall: { value: 1 },
        uHalfFov: { value: 1 }, uAspect: { value: 1 }, uNear: { value: 0 }, uVault: { value: new THREE.Vector2(1, 0) } },
      vertexShader: ARCH_VERTEX, fragmentShader: ARCH_FRAGMENT,
    }));
    this.arches.name = 'royal-deluge-opening-fronts';
    this.arches.frustumCulled = false;
    this.arches.renderOrder = 1;
    scene.add(this.arches);

    const ribbons = new THREE.InstancedBufferGeometry();
    ribbons.setAttribute('position', geometry.getAttribute('position'));
    ribbons.setIndex(geometry.getIndex());
    ribbons.setAttribute('aCenter', new THREE.InstancedBufferAttribute(this.centers, 3).setUsage(THREE.DynamicDrawUsage));
    ribbons.setAttribute('aVelocity', new THREE.InstancedBufferAttribute(this.velocities, 3).setUsage(THREE.DynamicDrawUsage));
    ribbons.setAttribute('aTiming', new THREE.InstancedBufferAttribute(this.timings, 4).setUsage(THREE.DynamicDrawUsage));
    ribbons.setAttribute('aWave', new THREE.InstancedBufferAttribute(new Float32Array(
      Array.from({ length: FOIL_LAYERS }, () => this.backdrop.map(site => site.wave)).flat(),
    ), 1));
    this.foil = new THREE.Mesh(ribbons, new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide, forceSinglePass: true,
      uniforms: { uRelease: { value: -1 } },
      vertexShader: FOIL_VERTEX, fragmentShader: FOIL_FRAGMENT,
    }));
    this.foil.name = 'royal-deluge-foil';
    this.foil.frustumCulled = false;
    this.foil.renderOrder = 5;
    scene.add(this.foil);
    this.muzzle = new RoyalDelugeBurst(scene, 'royal-deluge-crown-muzzle');
    this.clear();
    this.setQuality('high');
  }

  public setQuality(quality: GraphicsQuality): void {
    this.muzzle.setQuality(quality);
    this.circles.count = ROYAL_DELUGE.portalBudget[quality];
    this.circles.material.uniforms.uDetail.value = quality === 'high' ? 1 : quality === 'balanced' ? .65 : .28;
    const available = this.circles.count - DELUGE_SHOTS.length;
    this.arches.geometry.instanceCount = quality === 'high' ? 6 : quality === 'balanced' ? 4 : 2;
    this.foil.geometry.instanceCount = quality === 'high' ? available * FOIL_LAYERS : quality === 'balanced' ? available : Math.floor(available * .73);
  }

  /** Place the volumes while charting the aim. Never call this on a committed cast. */
  public place(frame: DelugeFrame, anchors: readonly DelugeAperture[]): void {
    this.arches.position.copy(frame.eye);
    this.arches.quaternion.copy(frame.rotation);
    const u = this.arches.material.uniforms;
    u.uHalfFov.value = frame.tanHalfFov;
    u.uAspect.value = frame.aspect;
    u.uNear.value = frame.nearDepth;
    u.uVault.value.set(frame.canopyHeight, frame.canopyDrop);
    for (let i = 0; i < this.sites.length; i++) {
      const anchor = anchors[i];
      if (anchor) {
        this.compose(i, anchor.center, anchor.normal, anchor.radius);
        continue;
      }
      const j = i - anchors.length;
      const site = this.backdrop[j];
      const world = this.backdropOrigins[j];
      const radius = placeDelugeSite(site, frame, world);
      this.normal.copy(frame.forward).addScaledVector(frame.right, -site.x * .31 + Math.sin(site.seed * 1.3) * .19)
        .addScaledVector(frame.up, -site.y * .48 + Math.cos(site.seed * 1.8) * .16).normalize();
      this.compose(i, world, this.normal, radius);
    }
    this.circles.instanceMatrix.needsUpdate = true;
  }

  private compose(i: number, center: THREE.Vector3, normal: THREE.Vector3, radius: number): void {
    this.pose.position.copy(center);
    this.pose.quaternion.setFromUnitVectors(this.zAxis, normal);
    this.pose.rotateZ((Math.sin(this.sites[i].seed * 3.8) * .39 + .21) * Math.sign(this.sites[i].x));
    this.pose.scale.setScalar(radius);
    this.pose.updateMatrix();
    this.circles.setMatrixAt(i, this.pose.matrix);
  }

  public commit(frame: DelugeFrame, focus: THREE.Vector3): void {
    this.released = true;
    // The quality prefixes sample the two wings equally, using every near
    // fleck before the sparser layers. Never resimulate on quality change.
    for (let layer = 0; layer < FOIL_LAYERS; layer++) {
      this.backdrop.forEach((site, i) => {
        const center = this.backdropOrigins[i];
        const seed = (site.seed * .618 + layer * .252) % 1;
        const index = layer * this.backdrop.length + i;
        const speed = 89 + 86 * seed + (site.wave === 0 ? 25 : 0);
        const life = Math.min(.40 + seed * .24, Math.max(.085, center.distanceTo(focus) * .69 / speed));
        this.scratch.subVectors(focus, center).normalize()
          .addScaledVector(frame.right, .52 * (seed - .5) + .28 * Math.sign(site.x))
          .addScaledVector(frame.up, .31 * Math.sin(site.seed * 8 + layer) + (site.wave === 2 ? -.14 : .07)).normalize()
          .multiplyScalar(speed);
        center.toArray(this.centers, index * 3);
        this.scratch.toArray(this.velocities, index * 3);
        this.timings.set([site.fireAt - .069 + layer * .065, life, seed, .083 + seed * .260], index * 4);
      });
    }
    for (const name of ['aCenter', 'aVelocity', 'aTiming']) this.foil.geometry.getAttribute(name).needsUpdate = true;
  }

  public igniteMuzzle(point: THREE.Vector3, direction: THREE.Vector3, radius: number): void {
    this.muzzle.ignite(point, direction, 'muzzle', radius);
  }

  public sample(dt: number, age: number, releaseAge: number, opacity: number): void {
    this.muzzle.update(dt);
    this.circles.material.uniforms.uAge.value = age;
    this.circles.material.uniforms.uRelease.value = releaseAge;
    this.circles.material.uniforms.uFall.value = opacity;
    this.circles.visible = opacity > 0;
    this.arches.visible = opacity > 0 && age < .96 && releaseAge < .12;
    const u = this.arches.material.uniforms;
    u.uAge.value = age;
    u.uRelease.value = releaseAge;
    u.uFall.value = opacity;
    this.foil.material.uniforms.uRelease.value = releaseAge;
    this.foil.visible = this.released && releaseAge > .11 && releaseAge < 2.32;
  }

  public clear(): void {
    this.released = false;
    this.muzzle.clear();
    this.circles.visible = false;
    this.arches.visible = false;
    this.foil.visible = false;
  }

  public dispose(): void {
    this.muzzle.dispose();
    this.circles.removeFromParent();
    this.foil.removeFromParent();
    this.arches.removeFromParent();
    this.arches.geometry.dispose();
    this.arches.material.dispose();
    this.circles.dispose();
    this.circles.geometry.dispose();
    this.circles.material.dispose();
    this.foil.geometry.dispose();
    this.foil.material.dispose();
  }
}
