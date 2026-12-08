import * as THREE from 'three';
import { EA, eaRadius } from '../spells/EaConfig.ts';
import type { BoxObstacle } from '../types/game';

const Z = new THREE.Vector3(0, 0, 1);
const UP = new THREE.Vector3(0, 1, 0);
const EPS = 1e-7;

export type EaStop =
  | { kind: 'floor'; point: THREE.Vector3; normal: THREE.Vector3 }
  | { kind: 'terrain'; point: THREE.Vector3; normal: THREE.Vector3; obstacle: BoxObstacle };

export interface EaPath {
  origin: THREE.Vector3;
  dir: THREE.Vector3;
  rotation: THREE.Quaternion;
  length: number;
  stop: EaStop | null;
}

/** Tapered, steering 3D volume. After the leading edge arrives, all
 * occupied sections stay live until they collapse with the beam. */
export interface EaVolume {
  path: EaPath;
  previousOrigin: THREE.Vector3;
  /** Align the preceding bearing with the current frustum before sweeping. */
  turn?: THREE.Quaternion;
  front: number;
  previousFront: number;
  radiusScale: number;
  startTime: number;
  endTime: number;
}

export function lockEaPath(origin: THREE.Vector3, direction: THREE.Vector3): EaPath {
  const dir = direction.clone().normalize();
  // The mantle can run along the floor, but the shaft itself stops when it
  // strikes the ground. A horizontal shot is not cut short by its own spread.
  const floor = dir.y < -EPS ? Math.max(0, -origin.y / dir.y) : Infinity;
  return {
    origin: origin.clone(), dir, rotation: new THREE.Quaternion().setFromUnitVectors(Z, dir),
    length: floor,
    stop: Number.isFinite(floor) ? { kind: 'floor', point: origin.clone().addScaledVector(dir, floor).setY(0), normal: UP } : null,
  };
}

/** Exact distance to the frustum in (axial depth, lateral radius) space. The
 * frustum grows linearly over the step; continuous contact of a moving sphere
 * is convex in time. Use an axial/lateral broad phase before the root search. */
export function eaSphereContact(
  volume: EaVolume, from: THREE.Vector3, to: THREE.Vector3, radius: number, limitTime = 1, afterTime = 0,
): number | null {
  const { path, startTime, endTime, previousOrigin, previousFront, front, radiusScale } = volume;
  const span = endTime - startTime;
  if (span <= EPS || radiusScale <= EPS || Math.max(front, previousFront) <= EPS) return null;
  let a = Math.max(0, (afterTime - startTime) / span), b = Math.min(1, (limitTime - startTime) / span);
  if (b < a) return null;
  const offset = from.clone().lerp(to, startTime).sub(previousOrigin);
  // Interpolate the relative endpoints in the rotating beam's frame. Taking
  // both endpoints in the new bearing would miss a lateral sweep (or hit a
  // target at the new location before the beam actually turned there).
  if (volume.turn) offset.applyQuaternion(volume.turn);
  const delta = from.clone().lerp(to, endTime).sub(path.origin).sub(offset);
  const depth = offset.dot(path.dir), velocity = delta.dot(path.dir);
  const maxFront = Math.max(front, previousFront);
  if (depth + Math.min(velocity * a, velocity * b) > maxFront + radius || depth + Math.max(velocity * a, velocity * b) < -radius) return null;
  offset.addScaledVector(path.dir, -depth);
  delta.addScaledVector(path.dir, -velocity);
  const maxRadius = eaRadius(maxFront) * radiusScale + radius;
  const near = THREE.MathUtils.clamp(-offset.dot(delta) / Math.max(EPS, delta.lengthSq()), a, b);
  if (offset.clone().addScaledVector(delta, near).lengthSq() > maxRadius * maxRadius) return null;
  const r0 = EA.startRadius * radiusScale, slope = EA.spread * radiusScale;
  const { x, y, z } = offset;
  const distance = (t: number): number => {
    const d = depth + velocity * t;
    const r = Math.hypot(x + delta.x * t, y + delta.y * t, z + delta.z * t);
    const tip = THREE.MathUtils.lerp(previousFront, front, t);
    if (d >= 0 && d <= tip && r <= r0 + slope * d) return 0;
    const side = THREE.MathUtils.clamp((d + slope * (r - r0)) / (1 + slope * slope), 0, tip);
    return Math.min(Math.hypot(d, Math.max(0, r - r0)), Math.hypot(d - tip, Math.max(0, r - r0 - slope * tip)),
      Math.hypot(d - side, r - r0 - slope * side));
  };
  if (distance(a) <= radius + EPS) return startTime + a * span;
  if (b - a < EPS) return null;
  if (distance(b) > radius + EPS) {
    let lo = a, hi = b;
    for (let i = 0; i < 25; i++) {
      const u = (2 * lo + hi) / 3, v = (lo + 2 * hi) / 3;
      if (distance(u) < distance(v)) hi = v;
      else lo = u;
    }
    b = (lo + hi) * .5;
    if (distance(b) > radius + EPS) return null;
  }
  for (let i = 0; i < 18; i++) {
    const m = (a + b) * .5;
    if (distance(m) <= radius + EPS) b = m;
    else a = m;
  }
  return startTime + b * span;
}

/** Direction of the impulse at contact, rather than at the end of a turn. */
export function eaContactBearing(volume: EaVolume, time: number): THREE.Vector3 {
  const { path, turn, startTime, endTime } = volume;
  if (!turn) return path.dir;
  const t = THREE.MathUtils.clamp((time - startTime) / (endTime - startTime), 0, 1);
  return path.dir.clone().applyQuaternion(new THREE.Quaternion().slerp(turn, 1 - t).invert());
}

function clipPlane(poly: THREE.Vector3[], offset: number, side: 1 | -1, normal?: THREE.Vector3): THREE.Vector3[] {
  const out: THREE.Vector3[] = [];
  let a = poly[poly.length - 1];
  let da = (normal ? a.dot(normal) : a.z) + offset;
  for (const b of poly) {
    const db = (normal ? b.dot(normal) : b.z) + offset;
    if ((da * side >= 0) !== (db * side >= 0)) out.push(a.clone().lerp(b, da / (da - db)));
    if (db * side >= 0) out.push(b);
    a = b; da = db;
  }
  return out;
}

/** Map the clipped triangle to a unit disc by dividing lateral coordinates by
 * the positive, linear radius at its depth. This perspective map preserves
 * edges; testing the polygon in 2D avoids hitting empty corners of an OBB/AABB. */
function faceContact(face: THREE.Vector3[], limit: number, scale: number, normal: THREE.Vector3, plane: number): THREE.Vector3 | null {
  const poly = clipPlane(face, -limit, -1);
  if (poly.length === 0) return null;
  let positive = false, negative = false;
  let best: THREE.Vector3 | null = null, bestR = 1 + EPS;
  let a = poly[poly.length - 1];
  let ra = eaRadius(a.z) * scale;
  for (const b of poly) {
    const rb = eaRadius(b.z) * scale;
    const ax = a.x / ra, ay = a.y / ra, bx = b.x / rb, by = b.y / rb;
    const cross = ax * by - ay * bx;
    positive ||= cross > EPS;
    negative ||= cross < -EPS;
    const dx = bx - ax, dy = by - ay;
    const t = THREE.MathUtils.clamp(-(ax * dx + ay * dy) / Math.max(EPS, dx * dx + dy * dy), 0, 1);
    const r = (ax + dx * t) ** 2 + (ay + dy * t) ** 2;
    if (r <= bestR) {
      best = a.clone().lerp(b, t * ra / ((1 - t) * rb + t * ra));
      bestR = r;
    }
    a = b;
    ra = rb;
  }
  if (positive === negative) return best;
  if (Math.abs(normal.z) < EPS) return best;
  const z = plane / normal.z;
  return z >= -EPS && z <= limit + EPS ? new THREE.Vector3(0, 0, z) : best;
}

interface TerrainContact {
  obstacle: BoxObstacle;
  point: THREE.Vector3;
  normal: THREE.Vector3;
  depth: number;
}

/** A rotating/sliced block is not its AABB. Advance the cap to the first
 * actual triangle touched by the tapered front, not merely to the axis ray
 * or to the first box in iteration order. This also catches wide glances. */
function surfaceContacts(path: EaPath, reach: number, radiusScale: number, obstacles: readonly BoxObstacle[],
  nearestOnly: boolean): TerrainContact[] {
  const front = Math.min(reach, path.length);
  if (front < 0 || radiusScale <= EPS) return [];
  const a = path.origin, b = path.origin.clone().addScaledVector(path.dir, front);
  const r = eaRadius(front) * radiusScale;
  const extents = new THREE.Vector3(
    Math.sqrt(Math.max(0, 1 - path.dir.x ** 2)),
    Math.sqrt(Math.max(0, 1 - path.dir.y ** 2)),
    Math.sqrt(Math.max(0, 1 - path.dir.z ** 2)),
  ).multiplyScalar(r).addScalar(.002);
  const box = new THREE.Box3().setFromPoints([a, b]).expandByVector(extents);
  const toPath = new THREE.Matrix4().makeRotationFromQuaternion(path.rotation).setPosition(path.origin).invert();
  const transform = new THREE.Matrix4(), localOrigin = new THREE.Vector3(), inv = new THREE.Matrix4();
  const triangle = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()];
  const ab = new THREE.Vector3(), ac = new THREE.Vector3(), offset = new THREE.Vector3();
  const localUp = UP.clone().transformDirection(toPath);
  const hits: TerrainContact[] = [];
  let limit = front;
  for (const obstacle of obstacles) {
    if (obstacle.intact === false || !obstacle.mesh.visible || obstacle.box.max.y < 0 || !box.intersectsBox(obstacle.box)) continue;
    const bound = obstacle.size.length() * .5;
    offset.subVectors(obstacle.center, a);
    const axial = offset.dot(path.dir), far = Math.min(limit, axial + bound);
    if (far < 0 || axial - bound > limit || offset.lengthSq() - axial * axial > (eaRadius(far) * radiusScale + bound) ** 2) continue;
    const mesh = obstacle.mesh;
    mesh.updateWorldMatrix(true, false);
    transform.multiplyMatrices(toPath, mesh.matrixWorld);
    const positions = mesh.geometry.getAttribute('position'), index = mesh.geometry.getIndex();
    let closest: THREE.Vector3 | null = null;
    let normal = path.dir.clone().negate();
    // A crown protruding into a regular solid box has no free travel. Cut
    // solids still need their actual faces; their local box can be empty.
    if (obstacle.box.containsPoint(a) && !obstacle.isSlicedChunk && !(obstacle.slicedCount ?? 0)) {
      if (!mesh.geometry.boundingBox) mesh.geometry.computeBoundingBox();
      localOrigin.copy(a).applyMatrix4(inv.copy(mesh.matrixWorld).invert());
      if (mesh.geometry.boundingBox?.containsPoint(localOrigin)) closest = new THREE.Vector3();
    }
    if (!closest) for (let i = 0, count = index?.count ?? positions.count; i + 2 < count; i += 3) {
      for (let j = 0; j < 3; j++) triangle[j].fromBufferAttribute(positions, index ? index.getX(i + j) : i + j).applyMatrix4(transform);
      const faceNormal = ab.subVectors(triangle[1], triangle[0]).cross(ac.subVectors(triangle[2], triangle[0]));
      if (faceNormal.lengthSq() < EPS * EPS) continue;
      const plane = faceNormal.dot(triangle[0]);
      // Match the rendered mantle: buried geometry under the playable floor
      // cannot be the first surface the beam hits above ground.
      const exposed = obstacle.box.min.y < 0 ? clipPlane(triangle, path.origin.y, 1, localUp) : triangle;
      if (exposed.length === 0) continue;
      const face = clipPlane(exposed, EPS, 1);
      if (face.length === 0) continue;
      let lo = Infinity, max = -Infinity;
      for (const v of face) { lo = Math.min(lo, v.z); max = Math.max(max, v.z); }
      let hi = Math.min(limit, closest?.z ?? limit, max);
      if (hi + EPS < lo) continue;
      let point = faceContact(face, hi + EPS, radiusScale, faceNormal, plane);
      if (!point) continue;
      // Intersection is monotonic as the front plane advances. Flat end
      // faces need no iterations; glancing faces are resolved to ~6 mm.
      hi = Math.min(hi, Math.max(lo, point.z));
      for (let j = 0; j < 17 && hi - lo > .006; j++) {
        const mid = (lo + hi) * .5;
        const probe = faceContact(face, mid, radiusScale, faceNormal, plane);
        if (probe) { hi = mid; point = probe; }
        else lo = mid;
      }
      if (closest && Math.abs(point.z - closest.z) < .008 && point.x ** 2 + point.y ** 2 >= closest.x ** 2 + closest.y ** 2) continue;
      closest = point;
      normal = faceNormal.clone().normalize().applyQuaternion(path.rotation);
      if (normal.dot(path.dir) > 0) normal.negate();
    }
    if (closest) {
      const depth = Math.max(0, closest.z);
      const contact = { obstacle, point: closest.applyQuaternion(path.rotation).add(path.origin), normal, depth };
      if (!nearestOnly) hits.push(contact);
      else if (hits.length === 0 || depth < hits[0].depth) { hits[0] = contact; limit = depth; }
    }
  }
  return hits;
}

export function clipEaPath(path: EaPath, reach: number, radiusScale: number, obstacles: readonly BoxObstacle[]): EaPath {
  const [hit] = surfaceContacts(path, reach, radiusScale, obstacles, true);
  return hit ? { ...path, length: hit.depth, stop: { kind: 'terrain', obstacle: hit.obstacle, point: hit.point, normal: hit.normal } } : path;
}

export function eaObstacleContacts(volume: EaVolume, obstacles: readonly BoxObstacle[]): TerrainContact[] {
  return surfaceContacts(volume.path, volume.front, volume.radiusScale, obstacles, false);
}
