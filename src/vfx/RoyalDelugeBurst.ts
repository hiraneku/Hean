import * as THREE from 'three';
import type { GraphicsQuality } from '../types/game';

export type DelugeSurface = 'body' | 'stone' | 'hex';
type BurstKind = 'muzzle' | DelugeSurface;
const MODE: Record<BurstKind, number> = { muzzle: 0, body: 1, stone: 2, hex: 3 };
const LIFE = .68;

const VERTEX = /* glsl */ `
  attribute float aLayer;
  uniform float uAge;
  uniform float uMode;
  varying vec2 vP;
  varying vec2 vLayer;
  void main() {
    float layer = aLayer;
    float start = layer < .5 ? .0 : layer < 1.5 ? .047 : layer < 2.5 ? .107 : .018;
    float age = uAge - start;
    float spread = 1.0 - exp(-max(0.0, age) * (layer == 3.0 ? 3.85 : 5.8));
    vP = position.xy;
    vLayer = vec2(layer, age);
    if (age < 0.0) {
      gl_Position = vec4(2.0, 2.0, 0.0, 1.0);
      return;
    }
    if (layer < .5) {
      // Short anamorphic core. The pressure fronts and rays remain oriented
      // in world space, even if the caster has flown through the canopy.
      vec3 center = (modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
      float size = length(modelMatrix[0].xyz) * (.51 + .66 * spread);
      gl_Position = projectionMatrix * vec4(center + vec3(vP * size, 0.0), 1.0);
    } else {
      float size = (.185 + spread * (.83 + layer * .16));
      float axial = .02 + (layer - 1.0) * (.04 + spread * .23);
      vec2 p = vP * size;
      float bank = uMode == 3.0 ? .08 : layer == 3.0 ? .88 : .19;
      if (layer == 3.0) p.y *= .72;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(p.x, p.y * cos(bank), axial + p.y * sin(bank), 1.0);
    }
  }
`;

const FRAGMENT = /* glsl */ `
  uniform float uMode;
  uniform float uDetail;
  varying vec2 vP;
  varying vec2 vLayer;

  float stroke(float x, float w, float aa) {
    return 1.0 - smoothstep(max(0.0, w - aa), w + aa, abs(x));
  }

  void main() {
    vec2 p = vP;
    float r = length(p);
    if (r >= 1.0) discard;
    float layer = vLayer.x;
    float t = vLayer.y;
    float hex = step(2.5, uMode);
    float stone = step(1.5, uMode) * (1.0 - hex);
    float a = atan(p.y, p.x + .00001);
    float aa = clamp(fwidth(r) * .62, .005, .062);
    float loss = 1.0 - smoothstep(.025, .51, t);
    vec3 rays = mix(vec3(2.58, .71 - stone * .32, .10), vec3(.27, 1.78, 2.58), hex);
    vec3 white = mix(vec3(3.32, 2.51, 1.23), vec3(2.48, 2.83, 3.28), hex);
    if (layer < .5) {
      float streak = exp(-p.y * p.y * 115.0) * pow(max(0.0, 1.0 - abs(p.x)), 1.62);
      float star = pow(max(0.0, 1.0 - r * 1.42), 4.1) + .57 * exp(-abs(p.x) * 15.0 - abs(p.y) * 2.6);
      float shell = pow(max(0.0, 1.0 - r), 2.4) * (0.65 + .35 * cos(19.0 * r - t * 19.0));
      float fast = 1.0 - smoothstep(0.0, .146, t);
      float alpha = (streak * .56 + star * 1.18) * fast * fast + shell * loss * .39;
      gl_FragColor = vec4(mix(rays, white, clamp(streak + star, 0.0, 1.0)), min(alpha, .94));
      return;
    }

    float angle = a + t * (layer < 2.5 ? -1.42 : 1.15);
    float rHex = r * (.885 + .115 * cos(6.0 * angle));
    float warped = mix(r + .030 * sin(a * 3.0 - layer + t * 10.1), rHex, hex);
    float lobe = .65 + .35 * cos(a * (4.0 + layer) + layer * 2.2);
    float edge = stroke(warped - .73, .026 - layer * .003, aa);
    float corona = stroke(warped - .74, .122, aa) * .43 * lobe;
    float foil = stroke(warped - .85, .011, aa) * smoothstep(.23, .6, sin(a * 13.0 + layer));
    float rayAngle = a * (16.0 + layer * 6.0) + layer * 1.9;
    float jet = pow(.5 + .5 * cos(rayAngle), 15.0) * (.54 + .46 * cos(rayAngle * .731));
    float cut = smoothstep(.29, .47, r) * (1.0 - smoothstep(.6 + .27 * lobe, .998, r));
    float speck = pow(.5 + .5 * cos(rayAngle * 1.44 + r * 8.0), 23.0)
      * pow(.5 + .5 * cos(r * (37.0 + layer) - t * 27.0 + cos(a * 12.0) * 2.0), 6.0) * cut;
    float glaze = cut * smoothstep(.4, .97, .5 + .5 * sin(a * 18.0 - r * 15.0 + layer + t * 11.0));
    float hot = edge * (.49 + .51 * lobe) + foil * .55 + jet * cut * .75 + speck * .54 * uDetail;
    float alpha = (hot * .8 + corona * .52 + glaze * (.124 + stone * .18)) * loss * (layer == 3.0 ? .84 : 1.0);
    gl_FragColor = vec4(mix(rays, white, min(1.0, hot)), alpha);
  }
`;

/** One reusable set of pressure fronts. Ignition comes from a muzzle or a
 * resolved sweep, never from the predicted destination of a projectile. */
export class RoyalDelugeBurst {
  private readonly mesh: THREE.Mesh<THREE.InstancedBufferGeometry, THREE.ShaderMaterial>;
  private readonly light = new THREE.PointLight(0xff9f4d, 0, 0, 2);
  private readonly forward = new THREE.Vector3(0, 0, 1);
  private age = LIFE;
  private lightPower = 0;

  constructor(scene: THREE.Scene, name: string) {
    const plane = new THREE.PlaneGeometry(2, 2);
    const geometry = new THREE.InstancedBufferGeometry();
    geometry.setIndex(plane.index);
    geometry.setAttribute('position', plane.getAttribute('position'));
    geometry.setAttribute('aLayer', new THREE.InstancedBufferAttribute(new Float32Array([0, 1, 3, 2]), 1));
    geometry.instanceCount = 4;
    this.mesh = new THREE.Mesh(geometry, new THREE.ShaderMaterial({
      side: THREE.DoubleSide, forceSinglePass: true, transparent: true,
      depthWrite: false, blending: THREE.AdditiveBlending,
      uniforms: { uAge: { value: LIFE }, uMode: { value: 0 }, uDetail: { value: 1 } },
      vertexShader: VERTEX, fragmentShader: FRAGMENT,
    }));
    this.mesh.name = name;
    this.mesh.renderOrder = 6;
    this.mesh.frustumCulled = false;
    this.mesh.visible = false;
    scene.add(this.mesh, this.light);
  }

  public ignite(point: THREE.Vector3, normal: THREE.Vector3, kind: BurstKind, radius: number): void {
    this.mesh.position.copy(point).addScaledVector(normal, .23);
    this.mesh.quaternion.setFromUnitVectors(this.forward, normal);
    this.mesh.scale.setScalar(radius);
    this.mesh.material.uniforms.uMode.value = MODE[kind];
    this.light.color.setHex(kind === 'hex' ? 0xb4defd : kind === 'stone' ? 0xff923f : 0xffbe65);
    this.light.position.copy(this.mesh.position).addScaledVector(normal, 2.7);
    this.light.distance = radius * 6.1;
    this.lightPower = radius * radius * (kind === 'muzzle' ? 19 : 31);
    this.age = 0;
    this.sample();
  }

  public update(dt: number): void {
    if (this.age >= LIFE) return;
    this.age += dt;
    this.sample();
  }

  private sample(): void {
    this.mesh.visible = this.age < LIFE;
    this.mesh.material.uniforms.uAge.value = this.age;
    this.light.intensity = this.lightPower * Math.pow(1 - THREE.MathUtils.smoothstep(this.age, .026, .36), 2);
  }

  public setQuality(quality: GraphicsQuality): void {
    this.mesh.geometry.instanceCount = quality === 'high' ? 4 : 3;
    this.light.visible = quality !== 'lite';
    this.mesh.material.uniforms.uDetail.value = quality === 'high' ? 1 : quality === 'balanced' ? .65 : 0;
  }

  public clear(): void {
    this.age = LIFE;
    this.sample();
  }

  public dispose(): void {
    this.mesh.removeFromParent();
    this.light.removeFromParent();
    this.mesh.geometry.dispose();
    this.mesh.material.dispose();
  }
}
