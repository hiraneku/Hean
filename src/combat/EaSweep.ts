import * as THREE from 'three';
import { EA, eaRadius } from '../spells/EaConfig.ts';
import type { BoxObstacle } from '../types/game';

const Z = new THREE.Vector3(0, 0, 1);
const EPS = 1e-7;

export interface EaPath {
  origin: THREE.Vector3;
  dir: THREE.Vector3;
  rotation: THREE.Quaternion;
  length: number;
  hitsFloor: boolean;
}

/** The expanding pressure face, NOT its visible turbulent wake, does the damage. */
export interface EaSweep {
  path: EaPath;
  from: number;
  to: number;
  /** How much of the sim step the front spent traveling (can end at the floor). */
  endTime: number;
}

export function lockEaPath(origin: THREE.Vector3, direction: THREE.Vector3): EaPath {
  const dir = direction.clone().normalize();
  const floor = dir.y < -EPS ? -origin.y / dir.y : Infinity;
  return {
    origin: origin.clone(), dir, rotation: new THREE.Quaternion().setFromUnitVectors(Z, dir),
    length: Math.max(0, Math.min(EA.range, floor)), hitsFloor: floor <= EA.range,
  };
}

/** First simultaneous contact of a moving target sphere and the advancing disc.
 * The axial interval is linear. Inside it the radial gap is convex: the norm
 * of the lateral offset minus the linear disc radius and sphere cross section. */
export function eaSphereContact(
  sweep: EaSweep, from: THREE.Vector3, to: THREE.Vector3, radius: number, limitTime = 1,
): number | null {
  const { path } = sweep;
  const offset = from.clone().sub(path.origin);
  const delta = to.clone().sub(from);
  const z = offset.dot(path.dir), vz = delta.dot(path.dir);
  const travel = (sweep.to - sweep.from) / Math.max(EPS, sweep.endTime);
  const h = z - sweep.from, dh = vz - travel;
  let lo = 0, hi = Math.min(sweep.endTime, limitTime);
  if (Math.abs(dh) < EPS) {
    if (Math.abs(h) > radius) return null;
  } else {
    const a = (-radius - h) / dh, b = (radius - h) / dh;
    lo = Math.max(lo, Math.min(a, b));
    hi = Math.min(hi, Math.max(a, b));
  }
  if (lo > hi) return null;

  offset.addScaledVector(path.dir, -z);
  delta.addScaledVector(path.dir, -vz);
  const px = offset.x, py = offset.y, pz = offset.z;
  const bound = eaRadius(sweep.to) + radius;
  // Fast reject for a target whose closest lateral approach cannot hit.
  const tNear = THREE.MathUtils.clamp(-offset.dot(delta) / Math.max(EPS, delta.lengthSq()), lo, hi);
  if (offset.clone().addScaledVector(delta, tNear).lengthSq() > bound * bound) return null;
  const gap = (t: number): number =>
    Math.hypot(px + delta.x * t, py + delta.y * t, pz + delta.z * t) -
    eaRadius(sweep.from + travel * t) - Math.sqrt(Math.max(0, radius * radius - (h + dh * t) ** 2));
  if (gap(lo) <= EPS) return lo;
  if (gap(hi) > EPS) {
    let a = lo, b = hi;
    for (let i = 0; i < 26; i++) {
      const u = (2 * a + b) / 3, v = (a + 2 * b) / 3;
      if (gap(u) <= gap(v)) b = v;
      else a = u;
    }
    hi = (a + b) / 2;
    if (gap(hi) > EPS) return null;
  }
  for (let i = 0; i < 19; i++) {
    const mid = (lo + hi) / 2;
    if (gap(mid) <= EPS) hi = mid;
    else lo = mid;
  }
  return hi;
}

function clipZ(poly: THREE.Vector3[], z: number, side: 1 | -1): THREE.Vector3[] {
  const out: THREE.Vector3[] = [];
  let a = poly[poly.length - 1];
  for (const b of poly) {
    const keepA = (a.z - z) * side >= 0, keepB = (b.z - z) * side >= 0;
    if (keepA !== keepB) out.push(a.clone().lerp(b, (z - a.z) / (b.z - a.z)).setZ(z));
    if (keepB) out.push(b);
    a = b;
  }
  return out;
}

/** Map the clipped triangle to a unit disc by dividing lateral coordinates by
 * the positive, linear radius at its depth. This perspective map preserves
 * edges; testing the polygon in 2D avoids hitting empty corners of an OBB/AABB. */
function faceContact(triangle: THREE.Vector3[], from: number, to: number): THREE.Vector3 | null {
  const clipped = clipZ(triangle, from, 1);
  if (clipped.length === 0) return null;
  const poly = clipZ(clipped, to, -1);
  if (poly.length === 0) return null;
  let positive = false, negative = false;
  let a = poly[poly.length - 1];
  let ra = eaRadius(a.z);
  for (const b of poly) {
    const rb = eaRadius(b.z);
    const ax = a.x / ra, ay = a.y / ra, bx = b.x / rb, by = b.y / rb;
    const cross = ax * by - ay * bx;
    positive ||= cross > EPS;
    negative ||= cross < -EPS;
    const dx = bx - ax, dy = by - ay;
    const t = THREE.MathUtils.clamp(-(ax * dx + ay * dy) / Math.max(EPS, dx * dx + dy * dy), 0, 1);
    if ((ax + dx * t) ** 2 + (ay + dy * t) ** 2 <= 1 + EPS) {
      return a.clone().lerp(b, t * ra / ((1 - t) * rb + t * ra));
    }
    a = b;
    ra = rb;
  }
  if (positive === negative) return null;
  const [v0, v1, v2] = triangle;
  const n = v1.clone().sub(v0).cross(v2.clone().sub(v0));
  if (Math.abs(n.z) < EPS) return null;
  const z = n.dot(v0) / n.z;
  return z >= from - EPS && z <= to + EPS ? new THREE.Vector3(0, 0, z) : null;
}

/** The front only disintegrates meshes with real triangle contact this step.
 * Includes rotated monoliths and the convex pieces left by Dismantle. */
export function eaObstacleContacts(sweep: EaSweep, obstacles: readonly BoxObstacle[]): { obstacle: BoxObstacle; point: THREE.Vector3 }[] {
  const { path, from, to } = sweep;
  const a = path.origin.clone().addScaledVector(path.dir, from);
  const b = path.origin.clone().addScaledVector(path.dir, to);
  const r = eaRadius(to);
  const extents = new THREE.Vector3(
    Math.sqrt(Math.max(0, 1 - path.dir.x ** 2)),
    Math.sqrt(Math.max(0, 1 - path.dir.y ** 2)),
    Math.sqrt(Math.max(0, 1 - path.dir.z ** 2)),
  ).multiplyScalar(r + EPS);
  const box = new THREE.Box3().setFromPoints([a, b]).expandByVector(extents);
  const toPath = new THREE.Matrix4().makeRotationFromQuaternion(path.rotation).setPosition(path.origin).invert();
  const transform = new THREE.Matrix4();
  const hits: { obstacle: BoxObstacle; point: THREE.Vector3 }[] = [];
  for (const obstacle of obstacles) {
    if (obstacle.intact === false || !obstacle.mesh.visible || !box.intersectsBox(obstacle.box)) continue;
    const mesh = obstacle.mesh;
    mesh.updateWorldMatrix(true, false);
    transform.multiplyMatrices(toPath, mesh.matrixWorld);
    const positions = mesh.geometry.getAttribute('position'), index = mesh.geometry.getIndex();
    const triangle = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()];
    let closest: THREE.Vector3 | null = null;
    for (let i = 0, count = index?.count ?? positions.count; i + 2 < count; i += 3) {
      for (let j = 0; j < 3; j++) triangle[j].fromBufferAttribute(positions, index ? index.getX(i + j) : i + j).applyMatrix4(transform);
      const hit = faceContact(triangle, from - EPS, to + EPS);
      if (hit && (!closest || hit.z < closest.z)) closest = hit;
    }
    if (closest) hits.push({ obstacle, point: closest.applyQuaternion(path.rotation).add(path.origin) });
  }
  return hits;
}
