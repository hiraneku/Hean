import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { RoyalWeaponVariant } from '../spells/gateOfBabylon/GateOfBabylonConfig';
import type { DelugeBladeProfile } from '../combat/DelugeSwordFall';

export interface ForgedRelic {
  mesh: THREE.Mesh<THREE.BufferGeometry, THREE.ShaderMaterial>;
  clip: THREE.Plane;
  clipUntil: number;
  frontReach: number;
  /** Conservative profile extent to keep the full weapon inside the viewport. */
  span: number;
}

type Point = readonly [x: number, z: number];
type Alloy = readonly [color: number, polish: number];
const gold: Alloy = [0xe5a63a, 0.82];
const edge: Alloy = [0xffdf91, 1];
const brass: Alloy = [0xaa6324, 0.66];
const blade: Alloy = [0xf5b83e, 0.94];
const handle: Alloy = [0x94531b, 0.50];
const relief: Alloy = [0x694019, 0.33];
const ruby: Alloy = [0xff3556, 1.72];
const jade: Alloy = [0x38e4ca, 1.59];
const citrine: Alloy = [0xff8b2a, 1.63];

const VERTEX = /* glsl */ `
  attribute float aPolish;
  uniform vec2 uForgeSpan;
  varying float vAlong;
  varying vec3 vMetal;
  varying vec3 vNormal;
  varying vec3 vEye;
  varying float vPolish;
  #ifdef DELUGE_SWORD
    varying vec2 vEngraving;
  #endif
  #include <clipping_planes_pars_vertex>
  void main() {
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    vMetal = color;
    vNormal = normalize(normalMatrix * normal);
    vEye = -mvPosition.xyz;
    vPolish = aPolish;
    vAlong = (position.z - uForgeSpan.x) * uForgeSpan.y;
    #ifdef DELUGE_SWORD
      vEngraving = position.xz;
    #endif
    #include <clipping_planes_vertex>
    gl_Position = projectionMatrix * mvPosition;
  }
`;

// A small virtual light rig for the alloy facets. Unlike scene lights alone,
// this keeps the chased edges and colours readable even off-axis or on Lite.
const FRAGMENT = /* glsl */ `
  uniform float uForgeSweep;
  uniform float uForgeHeat;
  varying float vAlong;
  varying vec3 vMetal;
  varying vec3 vNormal;
  varying vec3 vEye;
  varying float vPolish;
  #ifdef DELUGE_SWORD
    uniform float uForgeBurn;
    varying vec2 vEngraving;
  #endif
  #include <clipping_planes_pars_fragment>
  void main() {
    #include <clipping_planes_fragment>
    #ifdef DELUGE_SWORD
      vec2 grain = floor(vEngraving * vec2(31.0, 28.0));
      float cut = uForgeBurn - vAlong + .038 * (fract(sin(dot(grain, vec2(82.4, 27.9))) * 14813.3) - .5);
      if (cut < 0.0) discard;
    #endif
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
    float sweep = 1.0 - smoothstep(0.023, 0.137, abs(vAlong - uForgeSweep));
    vec3 goldLight = vec3(2.11, 1.24, 0.39);
    vec3 color = vMetal * (0.29 + key * 0.86 + fill * 0.31 + silk * 0.25 * polished);
    color += goldLight * (foil * 0.18 + sparkle * 0.83 + rim * 0.29) * polished;
    color += goldLight * (sweep * (0.14 + 0.26 * foil) + uForgeHeat * (0.085 + 0.25 * rim)) * polished;
    color += vMetal * max(0.0, vPolish - 1.0) * (0.65 + key * 0.59 + rim * 0.31);
    #ifdef DELUGE_SWORD
      // Read as gold against the sky before the contact light comes on.
      color += vMetal * .28 + goldLight * (rim * .25 + sweep * .15) * polished;
      color += vec3(2.12, .93, .25) * (1.0 - smoothstep(0.0, .043, cut));
    #endif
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

  public hilt(z: number, length: number, width: number): void {
    this.rod(z, length, width, handle, 1.12);
    // Raised alternating ribs are geometry so the whole grip reads in silhouette.
    for (let i = 1; i <= 6; i++) {
      this.rod(z + (i / 7 - 0.5) * length, length * 0.063, width * 1.16, i % 2 ? gold : brass, 0.87);
    }
    this.rod(z + length * 0.49, length * 0.11, width * 1.38, edge, 0.83);
    this.rod(z - length * 0.49, length * 0.10, width * 1.32, gold, 1.05);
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

/** A broad sun-gold blade with a chased fuller, winged crossguard and a ringed hilt. */
function forgeSword(b: RelicBuilder): void {
  b.cast([[0, 2.64], [0.29, 2.16], [0.53, 1.33], [0.57, 0.58], [0.36, 0.17], [0.29, -0.09],
    [-0.29, -0.09], [-0.36, 0.17], [-0.57, 0.58], [-0.53, 1.33], [-0.29, 2.16]], 0.15, 0.06, blade);
  b.inlay([[0, 2.33], [0.31, 1.68], [0.43, 0.71], [0.24, 0.21], [0, 0.08],
    [-0.24, 0.21], [-0.43, 0.71], [-0.31, 1.68]], 0.121, gold);
  b.inlay([[0, 2.08], [0.17, 1.47], [0.23, 0.72], [0.12, 0.28], [-0.12, 0.28], [-0.23, 0.72], [-0.17, 1.47]], 0.140, relief);
  for (const z of [0.68, 1.14, 1.57]) b.inlay(diamond(0, z, 0.065, 0.12), 0.156, edge);
  b.cast([[-0.91, 0.46], [-0.60, 0.36], [-0.28, 0.11], [0, 0.22], [0.28, 0.11], [0.60, 0.36], [0.91, 0.46],
    [0.77, -0.09], [0.41, -0.29], [0, -0.22], [-0.41, -0.29], [-0.77, -0.09]], 0.22, 0.047, gold);
  b.hilt(-0.87, 1.22, 0.18);
  b.stone(0, -1.66, 0.32, 0.21, 0.29, blade);
  b.stone(0, -1.66, 0.13, 0.224, 0.12, ruby);
  b.stone(0, 0.08, 0.19, 0.21, 0.27, ruby);
}

/** An elongated barbed sun-lance with a jade core and brass feather sockets. */
function forgeSpear(b: RelicBuilder): void {
  b.rod(-0.86, 3.23, 0.11, gold, 0.84);
  b.hilt(-1.91, 1.08, 0.139);
  for (const z of [-0.97, 0.20, 0.55]) b.rod(z, 0.13, 0.155, edge, 0.76);
  b.cast([[0, 3.04], [0.24, 2.53], [0.39, 1.63], [0.28, 1.24], [0.46, 0.89], [0.19, 0.56], [0, 0.76],
    [-0.19, 0.56], [-0.46, 0.89], [-0.28, 1.24], [-0.39, 1.63], [-0.24, 2.53]], 0.12, 0.039, edge);
  b.inlay([[0, 2.69], [0.23, 1.66], [0.10, 1.11], [0.25, 0.92], [0, 0.66], [-0.25, 0.92], [-0.10, 1.11], [-0.23, 1.66]], 0.095, relief);
  b.inlay(diamond(0, 1.75, 0.084, 0.73), 0.113, gold);
  const barb: Point[] = [[0.14, 1.36], [0.64, 1.70], [0.48, 1.00], [0.22, 0.64], [0.08, 0.56], [0.23, 0.91]];
  b.cast(barb, 0.15, 0.033, gold);
  b.cast(mirror(barb), 0.15, 0.033, gold);
  b.stone(0, 0.93, 0.18, 0.16, 0.26, jade);
  b.stone(0, -2.59, 0.19, 0.17, 0.25, blade);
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
  for (const y of [-0.112, 0.112]) b.plate(cuttingEdge, 0.054, 0.02, edge, y);
  b.cast([[-0.05, 1.34], [-0.48, 1.43], [-0.77, 1.72], [-0.74, 0.93], [-0.45, 0.48], [-0.07, 0.59]], 0.20, 0.048, brass);
  b.rod(-0.85, 3.27, 0.155, brass, 1.28);
  b.hilt(-1.69, 1.47, 0.186);
  b.rod(0.38, 0.47, 0.28, gold, 1.16);
  for (const z of [0.76, 0.12, -0.49]) b.rod(z, 0.12, 0.216, edge, 0.88);
  b.stone(0.35, 0.60, 0.22, 0.22, 0.27, citrine);
  b.inlay(diamond(1.60, 0.63, 0.080, 0.28), 0.159, brass);
  b.stone(0, -2.60, 0.33, 0.24, 0.32, blade);
}

/** A three-spired crown relic with apertures and a ruby heart. Not Ea. */
function forgeRegalia(b: RelicBuilder): void {
  b.cast([[0, 3.07], [0.31, 2.59], [0.48, 1.72], [0.35, 1.09], [0.59, 0.56], [0.35, 0.04],
    [0, -0.21], [-0.35, 0.04], [-0.59, 0.56], [-0.35, 1.09], [-0.48, 1.72], [-0.31, 2.59]], 0.23, 0.057, gold);
  b.inlay([[0, 2.73], [0.24, 1.78], [0.16, 1.27], [0.35, 0.65], [0, 0.27], [-0.35, 0.65], [-0.16, 1.27], [-0.24, 1.78]], 0.161, relief);
  b.inlay(diamond(0, 1.92, 0.10, 0.55), 0.181, edge);
  const wing: Point[] = [[0.16, -0.03], [0.89, 0.05], [1.25, 0.81], [1.38, 2.15], [0.96, 1.78],
    [0.69, 1.08], [0.43, 0.73], [0.82, 0.81], [0.69, 0.43], [0.32, 0.32]];
  const hole: Point[] = diamond(1.04, 1.24, 0.083, 0.28);
  for (const side of [false, true]) {
    const wingShape = path(side ? mirror(wing) : wing);
    wingShape.holes.push(path(side ? mirror(hole) : hole));
    b.plate(wingShape, 0.17, 0.039, edge);
    b.inlay(diamond(side ? -0.82 : 0.82, 0.43, 0.091, 0.155), 0.117, brass);
  }
  b.cast([[-0.75, 0.27], [-0.50, -0.29], [0, -0.46], [0.50, -0.29], [0.75, 0.27], [0, 0.12]], 0.27, 0.046, brass);
  b.hilt(-0.99, 1.19, 0.205);
  b.stone(0, -1.68, 0.36, 0.24, 0.30, blade);
  b.stone(0, -1.69, 0.14, 0.252, 0.14, ruby);
  b.stone(0, 0.67, 0.34, 0.31, 0.52, ruby);
}

/** The heavy finale has its own cast: a tapered greatblade, pierced wings,
 * sun relief, and a faceted amber heart. All ornament is actual geometry. */
export function forgeDelugeSword(length: number): ForgedRelic & { bladeProfile: DelugeBladeProfile } {
  const b = new RelicBuilder();
  const velvet: Alloy = [0x512213, .25];
  const amber: Alloy = [0xffb047, 1.58];
  const chased: Alloy = [0xc78631, .78];
  const flare = .55;
  const outline: Point[] = [[0, 4.38], [.30, 3.89], [.46, 3.35], [.52, 1.02], [.59, flare], [.49, .15],
    [.29, -.09], [-.29, -.09], [-.49, .15], [-.59, flare], [-.52, 1.02], [-.46, 3.35], [-.30, 3.89]];
  const bladeThickness = .22;
  b.cast(outline, bladeThickness, .065, edge);
  b.cast([[0, 4.22], [.25, 3.79], [.35, 3.33], [.39, 1.02], [.45, .58], [.34, .22], [0, -.03],
    [-.34, .22], [-.45, .58], [-.39, 1.02], [-.35, 3.33], [-.25, 3.79]], .315, .038, blade);
  b.inlay([[0, 4.01], [.132, 3.71], [.147, 1.17], [.274, .65], [0, .38], [-.274, .65], [-.147, 1.17], [-.132, 3.71]], .186, relief);
  b.inlay(diamond(0, 2.56, .043, 1.29), .201, edge);
  for (let i = 0; i < 6; i++) {
    const z = 1.29 + i * .382;
    b.inlay([[0, z + .112], [.106, z], [0, z - .087], [-.106, z]], .207, i % 2 ? chased : edge);
    for (const side of [-1, 1]) b.inlay(diamond(side * .242, z - .074, .021, .101), .186, chased);
  }

  const wing: Point[] = [[.19, -.20], [.46, -.29], [.96, -.14], [1.21, .125], [1.18, .45],
    [.94, .31], [.75, .19], [.83, .46], [.65, .26], [.55, .21], [.32, .24]];
  const vent: Point[] = [[.48, .043], [.65, -.065], [.876, .042], [.680, .084]];
  const feather: Point[] = [[.37, -.15], [.60, -.198], [.89, -.09], [1.10, .126], [.92, .11], [.75, -.006], [.61, -.073]];
  for (const side of [-1, 1]) {
    const orient = (poly: Point[]) => side < 0 ? mirror(poly) : poly;
    const aperture = path(orient(wing));
    aperture.holes.push(path(orient(vent)));
    b.plate(aperture, .295, .053, gold);
    b.inlay(orient(feather), .185, edge);
    b.inlay(orient([[.50, .152], [.72, .185], [.876, .326], [.67, .226]]), .18, edge);
    b.inlay(diamond(side * 1.017, .139, .071, .126), .191, brass);
    b.stone(side * 1.017, .139, .042, .204, .072, amber);
  }
  b.cast([[0, .77], [.30, .45], [.403, .098], [.265, -.35], [0, -.48], [-.265, -.35], [-.403, .098], [-.30, .45]], .43, .07, brass);
  b.cast([[0, .66], [.24, .36], [.32, .087], [.19, -.23], [0, -.35], [-.19, -.23], [-.32, .087], [-.24, .36]], .53, .044, edge);
  b.inlay(diamond(0, .145, .239, .353), .302, velvet);
  b.stone(0, .145, .169, .334, .264, amber);
  for (const y of [-.325, .325]) b.stone(0, .153, .085, .043, .138, citrine, y);
  b.hilt(-.97, 1.30, .181);
  // Dark leather panels leave the alternating gilt bands legible in profile.
  for (let i = 0; i < 5; i++) b.rod(-.55 - i * .181, .118, .186, velvet);
  b.cast([[0, -1.62], [.36, -1.78], [.28, -1.99], [0, -2.19], [-.28, -1.99], [-.36, -1.78]], .36, .068, gold);
  b.inlay(diamond(0, -1.887, .226, .199), .226, edge);
  b.stone(0, -1.894, .121, .245, .128, amber);

  const geometry = b.build();
  // The foremost vertex, including the bevel, is the collision origin.
  const tip = geometry.boundingBox!.max.z;
  geometry.translate(0, 0, -tip);
  geometry.computeBoundingBox();
  geometry.computeBoundingSphere();
  const model = forgedMesh(geometry, 'royal-deluge-sword', true);
  const scale = length / -geometry.boundingBox!.min.z;
  model.mesh.scale.setScalar(scale);
  // Use the visible blade's metal core, without the cosmetic bevel or the
  // two small concave shoulder flares. Guard and hilt don't enlarge the lane.
  const bladeProfile: DelugeBladeProfile = {
    outline: outline.filter(([, z]) => z !== flare).map(([x, z]) => [x * scale, (tip - z) * scale]),
    halfThickness: bladeThickness * scale * .5,
  };
  return { ...model, bladeProfile };
}

const FORGE = { sword: forgeSword, spear: forgeSpear, axe: forgeAxe, royal: forgeRegalia };

function forgedMesh(geometry: THREE.BufferGeometry, name: string, deluge = false): ForgedRelic {
  const clip = new THREE.Plane(new THREE.Vector3(0, 0, 1), 1e5);
  const { min, max } = geometry.boundingBox!;
  const material = new THREE.ShaderMaterial({
    vertexColors: true,
    // Armory relics draw after the translucent aperture but depth test against
    // opaque scenery. The giant blade is opaque and occludes its own corona.
    transparent: !deluge,
    blending: THREE.NoBlending,
    clipping: true,
    clippingPlanes: [clip],
    defines: deluge ? { DELUGE_SWORD: 1 } : {},
    uniforms: {
      uForgeSpan: { value: new THREE.Vector2(min.z, 1 / (max.z - min.z)) },
      uForgeSweep: { value: -1 },
      uForgeHeat: { value: 0 },
      uForgeBurn: { value: 2 },
    },
    vertexShader: VERTEX,
    fragmentShader: FRAGMENT,
  });
  const mesh = new THREE.Mesh(geometry, material);
  mesh.name = name;
  mesh.renderOrder = deluge ? 0 : 3;
  const width = Math.max(Math.abs(min.x), Math.abs(max.x));
  const thickness = Math.max(Math.abs(min.y), Math.abs(max.y));
  return {
    mesh, clip, clipUntil: 0,
    frontReach: Math.hypot(width, thickness, max.z),
    span: Math.hypot(max.x - min.x, max.z - min.z),
  };
}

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
    return forgedMesh(geometry, `armory-${variant}`);
  }
}

const clipLocalNormal = new THREE.Vector3();
const inverseOrientation = new THREE.Quaternion();

/** Support of the oriented box behind the aperture; include the guard and grip. */
export function relicExitClearance(
  bounds: THREE.Box3,
  orientation: THREE.Quaternion,
  planeNormal: THREE.Vector3,
  exitDirection: THREE.Vector3,
  scale: number
): number {
  const n = clipLocalNormal.copy(planeNormal).applyQuaternion(inverseOrientation.copy(orientation).invert());
  const nearest = n.x * (n.x >= 0 ? bounds.min.x : bounds.max.x)
    + n.y * (n.y >= 0 ? bounds.min.y : bounds.max.y)
    + n.z * (n.z >= 0 ? bounds.min.z : bounds.max.z);
  return (Math.max(0, -nearest) * scale + 0.025) / Math.max(0.35, planeNormal.dot(exitDirection));
}
