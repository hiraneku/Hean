import * as THREE from 'three';
import type { GraphicsQuality } from '../types/game';
import {
  DELUGE_SHOTS, ROYAL_DELUGE, buildDelugeCanopy, placeDelugeSite,
} from '../spells/gateOfBabylon/RoyalDelugePlan.ts';
import type { DelugeFrame } from '../spells/gateOfBabylon/RoyalDelugePlan';

export interface DelugeAperture {
  center: THREE.Vector3;
  normal: THREE.Vector3;
  radius: number;
}

const GATE_VERTEX = /* glsl */ `
  attribute vec4 aScore;
  uniform float uAge;
  uniform float uRelease;
  varying vec2 vP;
  varying vec3 vBeat;
  varying vec2 vStyle;
  void main() {
    float crown = step(1.5, aScore.w);
    float heavy = step(0.5, aScore.w);
    float opened = mix(uAge, uRelease, crown) - aScore.x;
    float grow = smoothstep(0.0, mix(.23, .31, crown), opened);
    float fired = uRelease - aScore.y;
    float draw = smoothstep(-mix(.18, .32, crown), -.02, fired) * (1.0 - smoothstep(0.0, .08, fired));
    float shutter = smoothstep(mix(.08, .18, heavy), mix(.37, .59, heavy), fired);
    float kick = smoothstep(0.0, .018, fired) * (1.0 - smoothstep(.03, .24, fired));
    vec2 shape = vec2(.20 + .8 * grow, .06 + .94 * grow);
    shape *= 1.0 + kick * (.16 + crown * .14);
    shape *= vec2(1.0 - shutter * .47, 1.0 - shutter * .86);
    vP = position.xy;
    vBeat = vec3(grow, fired, draw);
    vStyle = aScore.zw;
    gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position.xy * shape, 0.0, 1.0);
  }
`;

const GATE_FRAGMENT = /* glsl */ `
  uniform float uAge;
  uniform float uFall;
  uniform float uDetail;
  varying vec2 vP;
  varying vec3 vBeat;
  varying vec2 vStyle;

  float line(float x, float width, float aa) {
    return 1.0 - smoothstep(max(0.0, width - aa), width + aa, abs(x));
  }

  void main() {
    vec2 p = vP;
    float hero = step(.5, vStyle.y);
    float crown = step(1.5, vStyle.y);
    float t = uAge;
    float hotTime = max(0.0, vBeat.y);
    float flare = step(0.0, vBeat.y) * (1.0 - smoothstep(.017, .20 + .10 * crown, hotTime));
    float close = smoothstep(mix(.08, .20, hero), mix(.36, .58, hero), hotTime);
    float life = vBeat.x * (1.0 - close) * uFall;
    if (life < .008) discard;
    float d = length(p);
    if (d >= 1.0) discard;
    float a = atan(p.y, p.x + .00001);
    float seed = vStyle.x;
    float r = d + sin(a * 5.0 + seed - t * 3.8 + d * 9.0) * .018 * d
      + sin(a * 3.0 + seed + t * 2.5 - d * 5.0) * .017 * d;
    float aa = clamp(fwidth(d) * .53, .007, .068);
    float bowl = 1.0 - smoothstep(.63, .71, r);
    float pool = 1.0 - smoothstep(.03, .68, r);
    float lobe = .55 + .45 * cos(a * 2.0 + seed + t * 3.0);
    float crest = .5 + .5 * cos(r * 31.0 - t * 13.0 + sin(a * 3.0 + seed - r * 6.0) * 1.55);
    float ripples = crest * crest * (.32 + .68 * lobe) * bowl * smoothstep(.13, .62, r);
    float edge = line(r - .712, .030, aa) * (.72 + .36 * lobe);
    float echo = line(r - .82, .016, aa * .72) * (.24 + .59 * lobe);
    float innerEdge = line(r - .574, .014, aa * .64) * (.18 + .56 * crest);
    float halo = (1.0 - smoothstep(.56, 1.0, d)) * (.15 + .11 * lobe);
    float scald = pow(.5 + .5 * cos(a * 2.0 + seed * 2.0 + t * 3.8), 3.0);
    float brightRim = line(r - .716, .018, aa * .72) * (.54 + .76 * scald);
    float iris = line(r - mix(.07, .84, vBeat.x), .042, aa) * (1.0 - vBeat.x);
    float intake = line(r - (.83 - vBeat.z * .54), .026, aa) * vBeat.z;
    float kick = line(r - (.29 + hotTime * 3.0), .045, aa) * flare;
    float slash = line(p.y + p.x * .21, .017 + crown * .013, aa * .64)
      * (1.0 - smoothstep(.13, .98, d)) * (flare + (1.0 - vBeat.x) * .65);
    float filigree = 0.0;
    if (hero > .5) {
      float glyph = pow(.5 + .5 * sin(a * 26.0 + seed + sin(a * 5.0) * .8), 5.0);
      float dots = line(r - .767, .015, aa * .85) * glyph;
      float jewel = pow(.5 + .5 * cos(a * 4.0 - .5), 31.0);
      filigree = uDetail * (dots * .55 + line(r - .87, .03, aa) * jewel * (.23 + crown * .72));
    }
    // The far field burns as a mass of warm lights. Real mouths have a
    // transparent interior and a much hotter lip: the whole silhouette can
    // be seen through the surface from behind, without breaking depth tests.
    float rim = edge + .57 * echo + .46 * innerEdge + filigree;
    float focus = pool * (.72 + .28 * crest);
    float limelight = rim * .66 + brightRim * (.6 + .24 * crown) + iris * 1.24
      + intake * 1.35 + kick * 1.67 + slash * 1.4;
    float shimmer = .89 + .15 * sin(seed * 9.0 + t * 6.0);
    vec3 amber = vec3(1.61, .47, .075) * (bowl * .22 + ripples * .82 + halo * 2.6);
    vec3 dustGold = vec3(2.3, 1.16, .24) * (rim * .44 + focus * mix(.87, .39, hero));
    vec3 whiteGold = vec3(2.51, 1.89, .82) * (limelight + focus * mix(.67, .13, hero) + flare * pool * .90);
    float alpha = halo * (.86 - .23 * hero) + bowl * mix(.45, .22 + .14 * vBeat.z, hero)
      + ripples * (.16 + .16 * hero) + rim * .52 + iris * .49 + intake * .39 + kick * .50 + slash * .43;
    vec3 color = (amber + dustGold + whiteGold) * shimmer;
    gl_FragColor = vec4(color, min(1.0, alpha * life));
  }
`;

// Flecks peel away from the canopy as each sector exhales. They are short,
// tapered glints in world space, not extra relics or predicted impact markers.
const FOIL_VERTEX = /* glsl */ `
  attribute vec3 aCenter;
  attribute vec3 aVelocity;
  attribute vec4 aTiming;
  uniform float uRelease;
  varying vec2 vP;
  varying float vLight;
  void main() {
    float age = uRelease - aTiming.x;
    float life = aTiming.y;
    float t = clamp(age, 0.0, life);
    float past = max(0.0, t - .055 - aTiming.z * .065);
    vec3 fall = vec3(0.0, -22.0, 0.0);
    vec3 head = aCenter + aVelocity * t + fall * t * t;
    vec3 tail = aCenter + aVelocity * past + fall * past * past;
    vec3 a = (modelViewMatrix * vec4(head, 1.0)).xyz;
    vec3 b = (modelViewMatrix * vec4(tail, 1.0)).xyz;
    vec2 diff = a.xy - b.xy;
    vec2 side = vec2(-diff.y, diff.x) / max(.001, length(diff));
    vec3 point = mix(b, a, position.x * .5 + .5);
    point.xy += side * position.y * aTiming.w;
    vP = position.xy;
    vLight = smoothstep(0.0, .035, age) * (1.0 - smoothstep(life * .34, life, age)) * (.59 + .41 * aTiming.z);
    gl_Position = projectionMatrix * vec4(point, 1.0);
  }
`;

const FOIL_FRAGMENT = /* glsl */ `
  varying vec2 vP;
  varying float vLight;
  void main() {
    float head = vP.x * .5 + .5;
    float taper = .10 + .88 * head;
    float shape = 1.0 - smoothstep(.0, taper, abs(vP.y));
    float tip = smoothstep(.0, .85, head) * (1.0 - smoothstep(.91, 1.0, head));
    float alpha = (shape * tip) * vLight;
    if (alpha < .01) discard;
    gl_FragColor = vec4(mix(vec3(1.52, .58, .09), vec3(3.23, 2.43, 1.05), head), alpha * .88);
  }
`;

export class RoyalDelugeVFX {
  private readonly backdrop = buildDelugeCanopy();
  private readonly sites = [...DELUGE_SHOTS, ...this.backdrop];
  private readonly circles: THREE.InstancedMesh<THREE.PlaneGeometry, THREE.ShaderMaterial>;
  private readonly foil: THREE.Mesh<THREE.InstancedBufferGeometry, THREE.ShaderMaterial>;
  private readonly centers = new Float32Array(this.backdrop.length * 2 * 3);
  private readonly velocities = new Float32Array(this.centers.length);
  private readonly timings = new Float32Array(this.backdrop.length * 2 * 4);
  private readonly pose = new THREE.Object3D();
  private readonly scratch = new THREE.Vector3();
  private readonly normal = new THREE.Vector3();
  private readonly zAxis = new THREE.Vector3(0, 0, 1);
  private readonly backdropOrigins = this.backdrop.map(() => new THREE.Vector3());
  private released = false;

  constructor(scene: THREE.Scene) {
    const geometry = new THREE.PlaneGeometry(2, 2);
    const scores = new Float32Array(this.sites.length * 4);
    this.sites.forEach((site, i) => {
      scores.set([site.opensAt, site.fireAt, site.seed, i === DELUGE_SHOTS.length - 1 ? 2 : i < DELUGE_SHOTS.length ? 1 : 0], i * 4);
    });
    geometry.setAttribute('aScore', new THREE.InstancedBufferAttribute(scores, 4));
    this.circles = new THREE.InstancedMesh(geometry, new THREE.ShaderMaterial({
      // Normal blending gives the amber surface enough density against bright sand.
      transparent: true, depthWrite: false, forceSinglePass: true, side: THREE.DoubleSide,
      uniforms: { uAge: { value: 0 }, uRelease: { value: -1 }, uFall: { value: 1 }, uDetail: { value: 1 } },
      vertexShader: GATE_VERTEX, fragmentShader: GATE_FRAGMENT,
    }), this.sites.length);
    this.circles.name = 'royal-deluge-apertures';
    this.circles.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.circles.frustumCulled = false;
    // Draw the aperture before the forged silhouette, like Armory. Both still
    // depth-test against real scenery, even when viewed from the back.
    this.circles.renderOrder = 2;
    scene.add(this.circles);

    const ribbons = new THREE.InstancedBufferGeometry();
    ribbons.setAttribute('position', geometry.getAttribute('position'));
    ribbons.setIndex(geometry.getIndex());
    ribbons.setAttribute('aCenter', new THREE.InstancedBufferAttribute(this.centers, 3).setUsage(THREE.DynamicDrawUsage));
    ribbons.setAttribute('aVelocity', new THREE.InstancedBufferAttribute(this.velocities, 3).setUsage(THREE.DynamicDrawUsage));
    ribbons.setAttribute('aTiming', new THREE.InstancedBufferAttribute(this.timings, 4).setUsage(THREE.DynamicDrawUsage));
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
    this.clear();
    this.setQuality('high');
  }

  public setQuality(quality: GraphicsQuality): void {
    this.circles.count = ROYAL_DELUGE.portalBudget[quality];
    this.circles.material.uniforms.uDetail.value = quality === 'high' ? 1 : quality === 'balanced' ? .65 : .28;
    const available = this.circles.count - DELUGE_SHOTS.length;
    this.foil.geometry.instanceCount = quality === 'high' ? available * 2 : quality === 'balanced' ? available : Math.floor(available * .66);
  }

  /** Place the volumes while charting the aim. Never call this on a committed cast. */
  public place(frame: DelugeFrame, anchors: readonly DelugeAperture[]): void {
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
    this.pose.rotateZ(this.sites[i].seed * .83);
    this.pose.scale.setScalar(radius);
    this.pose.updateMatrix();
    this.circles.setMatrixAt(i, this.pose.matrix);
  }

  public commit(frame: DelugeFrame, focus: THREE.Vector3): void {
    this.released = true;
    // The quality prefixes sample the two wings equally, using every near
    // fleck before the second, sparser layer. Never resimulate on quality change.
    for (let layer = 0; layer < 2; layer++) {
      this.backdrop.forEach((site, i) => {
        const center = this.backdropOrigins[i];
        const seed = (site.seed * .618 + layer * .252) % 1;
        const index = layer * this.backdrop.length + i;
        const speed = 68 + 67 * seed;
        const life = Math.min(.32 + seed * .20, Math.max(.08, center.distanceTo(focus) * .57 / speed));
        this.scratch.subVectors(focus, center).normalize()
          .addScaledVector(frame.right, .54 * (seed - .5) + .24 * Math.sign(site.x))
          .addScaledVector(frame.up, .28 * Math.sin(site.seed * 8 + layer)).normalize()
          .multiplyScalar(speed);
        center.toArray(this.centers, index * 3);
        this.scratch.toArray(this.velocities, index * 3);
        this.timings.set([site.fireAt - .059 + layer * .062, life, seed, .099 + seed * .181], index * 4);
      });
    }
    for (const name of ['aCenter', 'aVelocity', 'aTiming']) this.foil.geometry.getAttribute(name).needsUpdate = true;
  }

  public sample(age: number, releaseAge: number, opacity: number): void {
    this.circles.material.uniforms.uAge.value = age;
    this.circles.material.uniforms.uRelease.value = releaseAge;
    this.circles.material.uniforms.uFall.value = opacity;
    this.circles.visible = opacity > 0;
    this.foil.material.uniforms.uRelease.value = releaseAge;
    this.foil.visible = this.released && releaseAge > .095 && releaseAge < 1.94;
  }

  public clear(): void {
    this.released = false;
    this.circles.visible = false;
    this.foil.visible = false;
  }

  public dispose(): void {
    this.circles.removeFromParent();
    this.foil.removeFromParent();
    this.circles.dispose();
    this.circles.geometry.dispose();
    this.circles.material.dispose();
    this.foil.geometry.dispose();
    this.foil.material.dispose();
  }
}
