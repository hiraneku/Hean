import * as THREE from 'three';
import type { GraphicsQuality } from '../types/game';
import { DELUGE_SHOTS, DELUGE_SITES } from '../spells/gateOfBabylon/RoyalDelugePlan.ts';
import { RoyalDelugeBurst } from './RoyalDelugeBurst.ts';

export interface DelugeAperture {
  center: THREE.Vector3;
  normal: THREE.Vector3;
  radius: number;
}

const GATE_VERTEX = /* glsl */ `
  attribute vec4 aScore; // open, fire, shut, seed
  attribute float aSector;
  uniform float uAge;
  varying vec2 vP;
  varying vec3 vMotion;
  varying vec2 vStyle;
  void main() {
    float clock = uAge - aScore.x;
    float fire = uAge - aScore.y;
    float crown = step(2.5, aSector);
    float shut = smoothstep(.034 + crown * .08, aScore.z - aScore.y, fire);
    vP = position.xy;
    vMotion = vec3(clock, fire, shut);
    vStyle = vec2(aScore.w, aSector);
    if (clock <= 0.0 || uAge >= aScore.z) {
      gl_Position = vec4(2.0, 2.0, 0.0, 1.0);
      return;
    }
    // A slit hinges into a circle, flashes as the weapon leaves, then folds
    // back into a line. It never expands outside its allocated lane.
    float zipping = smoothstep(0.0, .073 + .024 * crown, clock);
    float hinge = smoothstep(.024, .157 + .095 * crown, clock);
    float rebound = sin(hinge * 3.14159);
    float kick = smoothstep(0.0, .037, fire) * (1.0 - smoothstep(.045, .11 + crown * .08, fire));
    vec2 shape = vec2(.068 + .932 * zipping + .047 * rebound, .052 + .948 * hinge);
    shape *= (1.0 + kick * .084) * vec2(1.0 - shut * .32, 1.0 - shut * .96);
    float tilt = (.27 + .24 * sin(aScore.w * 5.0)) * (1.0 - hinge);
    vec2 p = mat2(cos(tilt), sin(tilt), -sin(tilt), cos(tilt)) * (position.xy * shape);
    gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(p, 0.0, 1.0);
  }
`;

const GATE_FRAGMENT = /* glsl */ `
  uniform float uAge;
  uniform float uDetail;
  varying vec2 vP;
  varying vec3 vMotion;
  varying vec2 vStyle;

  float stroke(float x, float w, float aa) {
    return 1.0 - smoothstep(max(0.0, w - aa), w + aa, abs(x));
  }

  void main() {
    float d = length(vP);
    if (d >= 1.0) discard;
    float seed = vStyle.x;
    float crown = step(2.5, vStyle.y);
    float spear = 1.0 - step(.5, vStyle.y);
    float high = step(1.5, vStyle.y) * (1.0 - crown);
    float t = uAge;
    float a = atan(vP.y, vP.x + .00001);
    float clock = vMotion.x;
    float fire = vMotion.y;
    float dt = max(0.0, fire);
    float grow = smoothstep(.019, .142 + .114 * crown, clock);
    float kindled = 1.0 - smoothstep(.055, .168 + .145 * crown, clock);
    float aft = step(0.0, fire) * (1.0 - smoothstep(.028, .176 + crown * .19, dt));
    float gather = smoothstep(-.083 - .195 * crown - high * .035, -.031, fire) * (1.0 - smoothstep(-.015, .06, fire));
    float fade = (1.0 - vMotion.z) * smoothstep(.0, .025, clock);
    float aa = clamp(fwidth(d) * .63, .005, .084);

    // A molten lip against a dark center keeps each individual mouth legible.
    float whorl = a * 2.0 + seed - t * 3.35;
    float wave = cos(whorl) * .52 + cos(a * 5.0 - seed + t * 4.6 + d * 5.0) * .48;
    float r = d + wave * (.009 + kindled * .040 + aft * .027) * d;
    float reveal = (1.0 - smoothstep(-.15, .7, r - grow * .93));
    float bowl = 1.0 - smoothstep(.684, .716, r);
    float hollow = smoothstep(.25, .72, r);
    float flow = .5 + .5 * cos(d * 39.5 - t * 9.5 + 1.6 * sin(whorl - d * 5.2) + .7 * cos(3.0 * a + seed));
    float caustic = flow * flow * flow * bowl * hollow * reveal;
    float cusp = .5 + .5 * cos(whorl + .7);
    float lip = stroke(r - .711, .022, aa) * (.58 + .59 * cusp);
    float outer = stroke(r - .848, .011, aa * .82) * smoothstep(-.30, .69, cos(whorl - 1.27));
    float echo = stroke(r - .778, .010, aa * .76) * (.27 + cusp * .46);
    float hot = stroke(r - .698, .012, aa * .70) * pow(cusp, 3.0);
    float firstRipple = stroke(r - (.12 + .77 * grow), .028, aa) * kindled;
    float primer = stroke(vP.y, .081 - grow * .058, aa) * (1.0 - smoothstep(.39, .999, abs(vP.x))) * kindled;
    float seedStar = stroke(vP.x, .057, aa) * (1.0 - smoothstep(.25, .97, abs(vP.y))) * kindled * (.83 + crown * .9);
    float suck = stroke(r - mix(.839, .185, gather), .025, aa) * gather;
    float blow = stroke(d - (.48 + dt * 2.18), .025 + dt * .07, aa) * aft;
    float slash = stroke(vP.y - vP.x * .33, .018 + crown * .025, aa * .65) * aft * (1.0 - smoothstep(.06, .99, d));
    float engraving = 0.0;
    if (uDetail > 0.0 || crown > .5) {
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
    float well = bowl * reveal;
    float core = 1.0 - smoothstep(.035, .66, d);
    float ink = well * (.57 + crown * .16);
    float milk = (bloom * .31 + caustic * .39) * (1.0 - .25 * crown);
    float edgeLight = rims * 1.21 + hot * grow * .97 + firstRipple * .86 + suck * .79;
    float ignition = primer * 1.43 + seedStar * .86 + blow * (1.48 + crown * .72) + slash * 1.22;
    float glint = pow(.5 + .5 * cos(whorl * 1.5 + seed + r * 21.0), 5.0) * stroke(r - .685, .036, aa) * grow;
    edgeLight += glint * .79;
    float alpha = ink + rims * .58 + (bloom + caustic) * .43 + (firstRipple + suck) * .50
      + (primer + seedStar + blow + slash) * .61;
    vec3 amber = mix(vec3(1.7, .37, .041), vec3(1.85, .62, .085), spear * .52 + crown * .28);
    vec3 gold = mix(vec3(2.34, 1.12, .18), vec3(2.76, 2.23, 1.01), spear * .71 + crown * .83);
    vec3 lit = amber * (milk + bloom * .58 + caustic * .48) + gold * edgeLight
      + vec3(3.06, 2.42 - high * .51, 1.28 - high * .62) * (ignition + core * aft * .63);
    lit += mix(vec3(.16, .027, .008), vec3(.045, .009, .024), crown) * well;
    gl_FragColor = vec4(lit, min(1.0, alpha) * fade);
  }
`;

export class RoyalDelugeVFX {
  private readonly circles: THREE.InstancedMesh<THREE.PlaneGeometry, THREE.ShaderMaterial>;
  private readonly muzzle: RoyalDelugeBurst;
  private readonly pose = new THREE.Object3D();
  private readonly zAxis = new THREE.Vector3(0, 0, 1);

  constructor(scene: THREE.Scene) {
    const geometry = new THREE.PlaneGeometry(2, 2);
    const scores = new Float32Array(DELUGE_SHOTS.length * 4);
    const sectors = new Float32Array(DELUGE_SHOTS.length);
    DELUGE_SHOTS.forEach((shot, i) => {
      scores.set([shot.opensAt, shot.fireAt, shot.closesAt, shot.seed], i * 4);
      sectors[i] = shot.wave;
    });
    geometry.setAttribute('aScore', new THREE.InstancedBufferAttribute(scores, 4));
    geometry.setAttribute('aSector', new THREE.InstancedBufferAttribute(sectors, 1));
    this.circles = new THREE.InstancedMesh(geometry, new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, forceSinglePass: true, side: THREE.DoubleSide,
      uniforms: { uAge: { value: 0 }, uDetail: { value: 1 } },
      vertexShader: GATE_VERTEX, fragmentShader: GATE_FRAGMENT,
    }), DELUGE_SHOTS.length);
    this.circles.name = 'royal-deluge-apertures';
    this.circles.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.circles.frustumCulled = false;
    this.circles.renderOrder = 2; // before the forged silhouettes; both depth-test against scenery
    scene.add(this.circles);
    this.muzzle = new RoyalDelugeBurst(scene, 'royal-deluge-crown-muzzle');
    this.clear();
  }

  public setQuality(quality: GraphicsQuality): void {
    this.muzzle.setQuality(quality);
    this.circles.material.uniforms.uDetail.value = quality === 'high' ? 1 : quality === 'balanced' ? .52 : 0;
  }

  /** The cast writes the slot transforms once. Multiple shots can reuse a
   * transform but their open intervals in the score never overlap. */
  public place(anchors: readonly DelugeAperture[]): void {
    DELUGE_SHOTS.forEach((shot, i) => {
      const anchor = anchors[shot.slot];
      this.pose.position.copy(anchor.center);
      this.pose.quaternion.setFromUnitVectors(this.zAxis, anchor.normal);
      this.pose.rotateZ((Math.sin(shot.seed * 3.8) * .34 + .18) * Math.sign(DELUGE_SITES[shot.slot].x));
      this.pose.scale.setScalar(anchor.radius);
      this.pose.updateMatrix();
      this.circles.setMatrixAt(i, this.pose.matrix);
    });
    this.circles.instanceMatrix.needsUpdate = true;
  }

  public igniteMuzzle(point: THREE.Vector3, direction: THREE.Vector3, radius: number): void {
    this.muzzle.ignite(point, direction, 'muzzle', radius);
  }

  public sample(dt: number, age: number): void {
    this.muzzle.update(dt);
    this.circles.material.uniforms.uAge.value = age;
    this.circles.visible = age < DELUGE_SHOTS[DELUGE_SHOTS.length - 1].closesAt;
  }

  public clear(): void {
    this.muzzle.clear();
    this.circles.visible = false;
  }

  public dispose(): void {
    this.muzzle.dispose();
    this.circles.removeFromParent();
    this.circles.dispose();
    this.circles.geometry.dispose();
    this.circles.material.dispose();
  }
}
