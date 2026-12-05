import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { RoyalWeaponVariant } from '../spells/gateOfBabylon/GateOfBabylonConfig';

export interface ForgedRelic {
  mesh: THREE.Mesh<THREE.BufferGeometry, THREE.ShaderMaterial>;
  clip: THREE.Plane;
  clipUntil: number;
  frontReach: number;
  rearReach: number;
}

type Point = readonly [x: number, z: number];
type Alloy = readonly [color: number, polish: number];
const gold: Alloy = [0xeeb14c, 0.83];
const edge: Alloy = [0xffe8ac, 1];
const brass: Alloy = [0xa7511f, 0.62];
const silver: Alloy = [0xbae0f0, 0.85];
const grip: Alloy = [0x28202f, 0.11];
const enamel: Alloy = [0x253147, 0.28];
const ruby: Alloy = [0xff3556, 1.72];
const jade: Alloy = [0x38e4ca, 1.59];
const citrine: Alloy = [0xff8b2a, 1.63];

const VERTEX = /* glsl */ `
  attribute float aPolish;
  varying vec3 vMetal;
  varying vec3 vNormal;
  varying vec3 vEye;
  varying float vPolish;
  #include <clipping_planes_pars_vertex>
  void main() {
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    vMetal = color;
    vNormal = normalize(normalMatrix * normal);
    vEye = -mvPosition.xyz;
    vPolish = aPolish;
    #include <clipping_planes_vertex>
    gl_Position = projectionMatrix * mvPosition;
  }
`;

// A small virtual light rig for the alloy facets. Unlike scene lights alone,
// this keeps the chased edges and colours readable even off-axis or on Lite.
const FRAGMENT = /* glsl */ `
  varying vec3 vMetal;
  varying vec3 vNormal;
  varying vec3 vEye;
  varying float vPolish;
  #include <clipping_planes_pars_fragment>
  void main() {
    #include <clipping_planes_fragment>
    vec3 n = normalize(vNormal);
    vec3 v = normalize(vEye);
    vec3 reflection = reflect(-v, n);
    float key = max(0.0, dot(n, vec3(-0.42, 0.62, 0.66)));
    float fill = max(0.0, dot(n, vec3(0.76, -0.28, 0.51)));
    float rim = pow(1.0 - clamp(dot(n, v), 0.0, 1.0), 3.5);
    float silk = clamp((reflection.y - reflection.x * 0.28 + 0.23) * 0.95, 0.0, 1.0);
    float foil = 1.0 - smoothstep(0.09, 0.26, abs(reflection.y + 0.34 * reflection.x - 0.23));
    float sparkle = pow(max(0.0, dot(reflection, vec3(-0.46, 0.49, 0.74))), 15.0);
    float polished = min(vPolish, 1.0);
    vec3 color = vMetal * (0.27 + key * 0.78 + fill * 0.24 + silk * 0.24 * polished);
    color += vec3(2.00, 1.46, 0.76) * (foil * 0.11 + sparkle * 0.63 + rim * 0.26) * polished;
    color += vMetal * max(0.0, vPolish - 1.0) * (0.66 + key * 0.58 + rim * 0.27);
    gl_FragColor = vec4(color, 1.0);
  }
`;

function path(points: readonly Point[]): THREE.Shape {
  const s = new THREE.Shape();
  s.moveTo(...points[0]);
  for (let i = 1; i < points.length; i++) s.lineTo(...points[i]);
  s.closePath();
  return s;
}

function diamond(x: number, z: number, w: number, l: number): Point[] {
  return [[x, z + l], [x + w, z], [x, z - l], [x - w, z]];
}

function mirror(points: readonly Point[]): Point[] {
  return points.map(([x, z]) => [-x, z]);
}

/** Forge each kit out of solid, bevelled components, then batch it into one draw. */
class RelicBuilder {
  private readonly pieces: THREE.BufferGeometry[] = [];

  private add(geometry: THREE.BufferGeometry, [color, polish]: Alloy): void {
    const nonIndexed = geometry.index ? geometry.toNonIndexed() : geometry;
    if (nonIndexed !== geometry) geometry.dispose();
    nonIndexed.deleteAttribute('uv');
    const count = nonIndexed.attributes.position.count;
    const tint = new THREE.Color(color);
    const colors = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) tint.toArray(colors, i * 3);
    nonIndexed.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    nonIndexed.setAttribute('aPolish', new THREE.BufferAttribute(new Float32Array(count).fill(polish), 1));
    this.pieces.push(nonIndexed);
  }

  public plate(shape: THREE.Shape, depth: number, bevel: number, alloy: Alloy, y = 0): void {
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth, bevelEnabled: bevel > 0, bevelSegments: 1, bevelSize: bevel, bevelThickness: bevel * 0.66,
      steps: 1, curveSegments: 8,
    });
    geo.rotateX(Math.PI / 2).translate(0, y + depth * 0.5, 0);
    this.add(geo, alloy);
  }

  public cast(points: readonly Point[], depth: number, bevel: number, alloy: Alloy): void {
    this.plate(path(points), depth, bevel, alloy);
  }

  public inlay(points: readonly Point[], face: number, alloy: Alloy): void {
    // Patterned metal is real relief, visible on both sides as a relic rolls.
    for (const y of [-face, face]) this.plate(path(points), 0.013, 0.006, alloy, y);
  }

  public rod(z: number, length: number, width: number, alloy: Alloy, taper = 1): void {
    const geo = new THREE.CylinderGeometry(width * taper, width, length, 8, 1);
    geo.rotateX(Math.PI / 2).translate(0, 0, z);
    this.add(geo, alloy);
  }

  public stone(x: number, z: number, w: number, depth: number, length: number, alloy: Alloy, y = 0): void {
    this.add(new THREE.OctahedronGeometry(1).scale(w, depth, length).translate(x, y, z), alloy);
  }

  public build(): THREE.BufferGeometry {
    const merged = mergeGeometries(this.pieces);
    for (const p of this.pieces) p.dispose();
    merged.computeBoundingBox();
    merged.computeBoundingSphere();
    return merged;
  }
}

/** A gold-edged blade with an indigo fuller, winged guard and garnet seal. */
function forgeSword(b: RelicBuilder): void {
  b.cast([[0, 2.64], [0.29, 2.16], [0.53, 1.33], [0.57, 0.58], [0.36, 0.17], [0.29, -0.09],
    [-0.29, -0.09], [-0.36, 0.17], [-0.57, 0.58], [-0.53, 1.33], [-0.29, 2.16]], 0.15, 0.06, silver);
  b.inlay([[0, 2.33], [0.31, 1.68], [0.43, 0.71], [0.24, 0.21], [0, 0.08],
    [-0.24, 0.21], [-0.43, 0.71], [-0.31, 1.68]], 0.082, gold);
  b.inlay([[0, 2.08], [0.17, 1.47], [0.23, 0.72], [0.12, 0.28], [-0.12, 0.28], [-0.23, 0.72], [-0.17, 1.47]], 0.102, enamel);
  for (const z of [0.68, 1.14, 1.57]) b.inlay(diamond(0, z, 0.065, 0.12), 0.124, edge);
  b.cast([[-0.91, 0.46], [-0.60, 0.36], [-0.28, 0.11], [0, 0.22], [0.28, 0.11], [0.60, 0.36], [0.91, 0.46],
    [0.77, -0.09], [0.41, -0.29], [0, -0.22], [-0.41, -0.29], [-0.77, -0.09]], 0.22, 0.047, gold);
  b.rod(-0.58, 0.82, 0.115, grip, 1.12);
  for (const z of [-0.29, -0.40, -0.79, -0.91]) b.rod(z, 0.062, 0.128, brass);
  b.stone(0, -1.05, 0.22, 0.17, 0.21, gold);
  b.stone(0, 0.08, 0.19, 0.21, 0.27, ruby);
}

/** An elongated barbed sun-lance with a jade core and brass feather sockets. */
function forgeSpear(b: RelicBuilder): void {
  b.rod(-0.78, 2.77, 0.075, brass, 0.88);
  b.rod(-1.31, 0.91, 0.086, grip);
  for (const z of [-2.02, -1.70, -0.89, 0.20, 0.55]) b.rod(z, 0.10, 0.119, edge, 0.76);
  b.cast([[0, 3.04], [0.24, 2.53], [0.39, 1.63], [0.28, 1.24], [0.46, 0.89], [0.19, 0.56], [0, 0.76],
    [-0.19, 0.56], [-0.46, 0.89], [-0.28, 1.24], [-0.39, 1.63], [-0.24, 2.53]], 0.12, 0.039, edge);
  b.inlay([[0, 2.69], [0.23, 1.66], [0.10, 1.11], [0.25, 0.92], [0, 0.66], [-0.25, 0.92], [-0.10, 1.11], [-0.23, 1.66]], 0.071, enamel);
  b.inlay(diamond(0, 1.75, 0.084, 0.73), 0.092, gold);
  const barb: Point[] = [[0.14, 1.36], [0.64, 1.70], [0.48, 1.00], [0.22, 0.64], [0.08, 0.56], [0.23, 0.91]];
  b.cast(barb, 0.15, 0.033, gold);
  b.cast(mirror(barb), 0.15, 0.033, gold);
  b.stone(0, 0.93, 0.18, 0.16, 0.26, jade);
  b.stone(0, -2.13, 0.10, 0.10, 0.23, gold);
}

/** A heavy crescent with a pierced cheek, a counter-hook and amber enamel. */
function forgeAxe(b: RelicBuilder): void {
  const moon = new THREE.Shape();
  moon.moveTo(0.04, 0.67);
  moon.quadraticCurveTo(0.58, 1.11, 1.58, 1.94);
  moon.bezierCurveTo(1.91, 1.33, 1.91, 0.13, 1.45, -0.46);
  moon.quadraticCurveTo(0.83, -0.12, 0.54, 0.18);
  moon.lineTo(0.09, -0.08);
  moon.closePath();
  const cut = new THREE.Path();
  cut.moveTo(1.46, 1.31);
  cut.quadraticCurveTo(0.86, 0.78, 0.60, 0.55);
  cut.quadraticCurveTo(0.96, 0.20, 1.36, 0.09);
  cut.quadraticCurveTo(1.59, 0.64, 1.46, 1.31);
  cut.closePath();
  moon.holes.push(cut);
  b.plate(moon, 0.20, 0.055, gold);
  const cuttingEdge = new THREE.Shape();
  cuttingEdge.moveTo(1.59, 1.91);
  cuttingEdge.bezierCurveTo(1.92, 1.33, 1.93, 0.15, 1.46, -0.45);
  cuttingEdge.lineTo(1.24, -0.32);
  cuttingEdge.bezierCurveTo(1.69, 0.33, 1.64, 1.31, 1.44, 1.72);
  cuttingEdge.closePath();
  for (const y of [-0.087, 0.087]) b.plate(cuttingEdge, 0.054, 0.02, edge, y);
  b.cast([[-0.05, 1.34], [-0.48, 1.43], [-0.77, 1.72], [-0.74, 0.93], [-0.45, 0.48], [-0.07, 0.59]], 0.20, 0.048, brass);
  b.rod(-0.54, 2.62, 0.12, grip, 1.30);
  b.rod(0.34, 0.35, 0.23, brass, 1.16);
  for (const z of [0.91, 0.66, -0.22, -1.52, -1.80]) b.rod(z, 0.085, 0.17, gold);
  b.stone(0.35, 0.60, 0.22, 0.22, 0.27, citrine);
  b.inlay(diamond(1.60, 0.63, 0.080, 0.28), 0.137, brass);
  b.stone(0, -1.98, 0.20, 0.18, 0.23, gold);
}

/** A three-spired crown relic with apertures and a ruby heart. Not Ea. */
function forgeRegalia(b: RelicBuilder): void {
  b.cast([[0, 3.07], [0.31, 2.59], [0.48, 1.72], [0.35, 1.09], [0.59, 0.56], [0.35, 0.04],
    [0, -0.21], [-0.35, 0.04], [-0.59, 0.56], [-0.35, 1.09], [-0.48, 1.72], [-0.31, 2.59]], 0.23, 0.057, gold);
  b.inlay([[0, 2.73], [0.24, 1.78], [0.16, 1.27], [0.35, 0.65], [0, 0.27], [-0.35, 0.65], [-0.16, 1.27], [-0.24, 1.78]], 0.126, enamel);
  b.inlay(diamond(0, 1.92, 0.10, 0.55), 0.148, edge);
  const wing: Point[] = [[0.16, -0.03], [0.89, 0.05], [1.25, 0.81], [1.38, 2.15], [0.96, 1.78],
    [0.69, 1.08], [0.43, 0.73], [0.82, 0.81], [0.69, 0.43], [0.32, 0.32]];
  const hole: Point[] = diamond(1.04, 1.24, 0.083, 0.28);
  for (const side of [false, true]) {
    const wingShape = path(side ? mirror(wing) : wing);
    wingShape.holes.push(path(side ? mirror(hole) : hole));
    b.plate(wingShape, 0.17, 0.039, edge);
    b.inlay(diamond(side ? -0.82 : 0.82, 0.43, 0.091, 0.155), 0.096, brass);
  }
  b.cast([[-0.75, 0.27], [-0.50, -0.29], [0, -0.46], [0.50, -0.29], [0.75, 0.27], [0, 0.12]], 0.27, 0.046, brass);
  b.rod(-0.74, 0.80, 0.14, grip);
  b.rod(-0.58, 0.13, 0.20, gold, 1.16);
  b.stone(0, -1.21, 0.21, 0.17, 0.22, gold);
  b.stone(0, 0.67, 0.34, 0.31, 0.52, ruby);
}

const FORGE = { sword: forgeSword, spear: forgeSpear, axe: forgeAxe, royal: forgeRegalia };

export class RoyalRelicForge {
  private readonly geometry = new Map<RoyalWeaponVariant, THREE.BufferGeometry>();

  public create(variant: RoyalWeaponVariant): ForgedRelic {
    let geometry = this.geometry.get(variant);
    if (!geometry) {
      const builder = new RelicBuilder();
      FORGE[variant](builder);
      geometry = builder.build();
      this.geometry.set(variant, geometry);
    }
    const clip = new THREE.Plane(new THREE.Vector3(0, 0, 1), 1e5);
    const material = new THREE.ShaderMaterial({
      vertexColors: true,
      // Draw the opaque relic after the translucent aperture, but still depth
      // test against stone and other opaque geometry. The rear camera can see
      // the silhouette emerging instead of seeing it washed out by the lens.
      transparent: true,
      blending: THREE.NoBlending,
      clipping: true,
      clippingPlanes: [clip],
      vertexShader: VERTEX,
      fragmentShader: FRAGMENT,
    });
    const mesh = new THREE.Mesh(geometry, material);
    const { min, max } = geometry.boundingBox!;
    mesh.name = `armory-${variant}`;
    mesh.renderOrder = 3;
    const width = Math.max(Math.abs(min.x), Math.abs(max.x));
    const thickness = Math.max(Math.abs(min.y), Math.abs(max.y));
    return {
      mesh, clip, clipUntil: 0,
      frontReach: Math.hypot(width, thickness, max.z),
      rearReach: Math.hypot(width, thickness, min.z),
    };
  }
}
