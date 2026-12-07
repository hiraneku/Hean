import * as THREE from 'three';
import { DecalGeometry } from 'three/addons/geometries/DecalGeometry.js';
import { delugeSurfaceBelow } from '../combat/DelugeSwordFall.ts';
import type { DelugeDropWorld, DelugeSwordFall, DelugeSwordSurface } from '../combat/DelugeSwordFall';

const VERT = /* glsl */ `
  uniform vec3 uFace;
  varying vec2 vUv;
  varying float vFacing;
  void main() {
    vUv = uv;
    vFacing = dot(normal, uFace);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

// A torn blade slot with raised-looking gilt lips, not a lingering magic circle.
// The bloom cools off; the black incision and its metallic veins never fade.
const FRAG = /* glsl */ `
  uniform float uHeat;
  uniform float uGlare;
  uniform float uSeed;
  varying vec2 vUv;
  varying float vFacing;

  float hash(float x) { return fract(sin(x * 122.43 + uSeed * 13.47) * 42731.17); }
  float line(float d, float size, float aa) { return 1.0 - smoothstep(size, size + aa, abs(d)); }

  void main() {
    vec2 p = vUv * 2.0 - 1.0;
    float taper = 1.0 - smoothstep(.02, .34, abs(p.x));
    float cutY = p.y + .024 * sin(p.x * 19.0) + .009 * sin(p.x * 54.0);
    vec2 g = vec2(p.x, cutY * 3.1);
    float slit = abs(cutY) - .095 * taper;
    float slitAA = clamp(fwidth(slit), .006, .035);
    float ends = 1.0 - smoothstep(.29, .38, abs(p.x));
    float hole = (1.0 - smoothstep(-slitAA, slitAA, slit)) * ends;
    float bevel = line(slit - .023, .016, slitAA) * ends;
    float lip = line(slit + .004, .009, slitAA) * ends;
    float r = length(p);
    float a = atan(p.y, p.x + .0001);
    float scorched = (1.0 - smoothstep(.22, .57 + .06 * sin(a * 7.0) + .06 * sin(a * 4.0 + 2.1), length(g * vec2(1.0, .65))));

    float spokes = a * 1.7507 + .50;
    float id = floor(spokes);
    float seed = hash(id);
    float end = .47 + seed * .50;
    float wobble = .075 * sin(r * (17.0 + 10.0 * seed) + seed * 6.0) + .041 * sin(r * 66.0 + seed * 11.0);
    float path = (fract(spokes) - .5 + wobble) * r;
    float away = smoothstep(.085, .26, r) * (1.0 - smoothstep(end - .17, end, r));
    float aa = clamp(fwidth(path) * .70, .003, .028);
    float branch = path - (r - .32 - .19 * seed) * mix(-.58, .61, seed);
    float fork = smoothstep(.33 + .19 * seed, .42 + .19 * seed, r);
    float vein = line(path, mix(.016, .007, r), aa) * away;
    vein = max(vein, line(branch, .007, aa) * away * fork * .73);
    float fissure = line(path, .036 - r * .012, aa) * away;
    float foil = .54 + .46 * sin(p.x * 92.0 + p.y * 31.0 + seed * 9.0);
    float gold = max(vein * (.57 + .22 * foil), bevel * (.60 + .40 * foil));
    float luster = max(lip * (.58 + .42 * foil), vein * .44);

    vec3 char = mix(vec3(.068, .038, .025), vec3(.012, .006, .010), hole);
    vec3 alloy = mix(vec3(.68, .32, .076), vec3(1.34, .92, .36), luster);
    alloy += uHeat * uGlare * vec3(1.23, .69, .17) * (.52 + luster * .48);
    float trace = max(gold, luster);
    vec3 color = mix(char, alloy, trace);
    float alpha = max(max(scorched * .53, max(hole * .99, trace)), fissure * .72);
    alpha *= smoothstep(.38, .72, vFacing) * (1.0 - smoothstep(.93, 1.0, r));
    if (alpha < .01) discard;
    gl_FragColor = vec4(color, alpha);
  }
`;

export interface DelugePierceScar {
  readonly mesh: THREE.Mesh<THREE.BufferGeometry, THREE.ShaderMaterial>;
  readonly gate: THREE.Vector3;
  readonly yaw: number;
  surface: DelugeSwordSurface;
  supportGeometry: THREE.BufferGeometry | undefined;
  age: number;
}

/** Scars outlive the casting rig. Project to real stone triangles so a mark
 * near an edge never hangs in the air or bleeds onto the underside of a slab. */
export class DelugePierceScars {
  private readonly scene: THREE.Scene;
  private readonly world: DelugeDropWorld;
  private readonly floor: THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial>;
  private readonly marks: DelugePierceScar[] = [];
  private readonly glare = { value: 1 };

  constructor(scene: THREE.Scene, world: DelugeDropWorld) {
    this.scene = scene;
    this.world = world;
    const span = world.arenaHalfSize * 2;
    // Projection source only; the real arena floor remains in the scene.
    this.floor = new THREE.Mesh(new THREE.PlaneGeometry(span, span), new THREE.MeshBasicMaterial());
    this.floor.rotation.x = -Math.PI / 2;
    this.floor.updateMatrixWorld();
  }

  public add(fall: DelugeSwordFall): DelugePierceScar {
    const { gate, yaw, surface } = fall;
    const material = new THREE.ShaderMaterial({
      vertexShader: VERT, fragmentShader: FRAG,
      transparent: true, depthWrite: false,
      polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3,
      uniforms: {
        uFace: { value: new THREE.Vector3() }, uHeat: { value: 1 }, uGlare: this.glare,
        uSeed: { value: gate.x * .053 + gate.z * .093 + this.marks.length * 1.37 },
      },
    });
    const scar: DelugePierceScar = {
      mesh: new THREE.Mesh(new THREE.BufferGeometry(), material), gate: gate.clone(), yaw,
      surface: surface.obstacle && !this.isStanding(surface) ? delugeSurfaceBelow(this.world, gate) : surface,
      supportGeometry: undefined, age: 0,
    };
    scar.mesh.name = 'royal-deluge-pierce-scar';
    scar.mesh.renderOrder = 3;
    this.project(scar);
    this.marks.push(scar);
    return scar;
  }

  public update(dt: number): void {
    for (const scar of this.marks) {
      const support = scar.surface.obstacle;
      if (support && (!this.isStanding(scar.surface) || scar.supportGeometry !== support.mesh.geometry)) {
        // A later cut or collapse transfers the mark to the surviving surface
        // of the same column. This is purely a decal; there is no second hit.
        scar.surface = delugeSurfaceBelow(this.world, scar.gate);
        this.project(scar);
      }
      scar.age = Math.min(5, scar.age + dt);
      scar.mesh.material.uniforms.uHeat.value = 1 - THREE.MathUtils.smoothstep(scar.age, .22, 4.7);
    }
  }

  private isStanding(surface: DelugeSwordSurface): boolean {
    return surface.obstacle?.intact !== false && surface.obstacle?.mesh.visible !== false;
  }

  private project(scar: DelugePierceScar): void {
    const { point, normal, obstacle } = scar.surface;
    const roof = obstacle?.mesh;
    const source = roof ?? this.floor;
    scar.supportGeometry = roof?.geometry;
    source.updateWorldMatrix(true, false);
    const width = new THREE.Vector3(Math.cos(scar.yaw), 0, -Math.sin(scar.yaw)).projectOnPlane(normal).normalize();
    if (width.lengthSq() < 1e-6) width.set(-Math.sin(scar.yaw), 0, -Math.cos(scar.yaw)).projectOnPlane(normal).normalize();
    const across = new THREE.Vector3().crossVectors(normal, width);
    const rotation = new THREE.Euler().setFromRotationMatrix(new THREE.Matrix4().makeBasis(width, across, normal));
    const geometry = new DecalGeometry(source, point, rotation, new THREE.Vector3(64, 56, .84));
    const face: THREE.Vector3 = scar.mesh.material.uniforms.uFace.value;
    face.copy(normal);
    if (roof) {
      const inverse = new THREE.Matrix4().copy(roof.matrixWorld).invert();
      geometry.applyMatrix4(inverse);
      face.applyNormalMatrix(new THREE.Matrix3().getNormalMatrix(inverse));
    }
    scar.mesh.geometry.dispose();
    scar.mesh.geometry = geometry;
    (roof ?? this.scene).add(scar.mesh);
  }

  public setFlashScale(scale: number): void { this.glare.value = scale; }

  public reset(): void {
    for (const { mesh } of this.marks) {
      mesh.removeFromParent();
      mesh.geometry.dispose();
      mesh.material.dispose();
    }
    this.marks.length = 0;
  }

  public dispose(): void {
    this.reset();
    this.floor.geometry.dispose();
    this.floor.material.dispose();
  }
}
