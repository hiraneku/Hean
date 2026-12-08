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

/** Tapered, translating 3D volume. After the leading edge arrives, all
 * occupied sections stay live until they collapse with the beam. */
export interface EaVolume {
  path: EaPath;
  previousOrigin: THREE.Vector3;
  front: number;
  previousFront: number;
  radiusScale: number;
  startTime: number;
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

/** Exact distance to the frustum in (axial depth, lateral radius) space. The
 * frustum grows linearly over the step; continuous contact of a moving sphere
 * is convex in time. Use an axial/lateral broad phase before the root search. */
export function eaSphereContact(
  volume: EaVolume, from: THREE.Vector3, to: THREE.Vector3, radius: number, limitTime = 1,
): number | null {
  const { path, startTime, endTime, previousOrigin, previousFront, front, radiusScale } = volume;
  const span = endTime - startTime;
  if (span <= EPS || radiusScale <= EPS || limitTime < startTime) return null;
  let a = 0, b = Math.min(1, (limitTime - startTime) / span);
  const offset = from.clone().lerp(to, startTime).sub(previousOrigin);
  const delta = to.clone().sub(from).multiplyScalar(span).add(previousOrigin).sub(path.origin);
  const depth = offset.dot(path.dir), velocity = delta.dot(path.dir);
  const maxFront = Math.max(front, previousFront), minDepth = depth + Math.min(0, velocity * b);
  if (minDepth > maxFront + radius || depth + Math.max(0, velocity * b) < -radius) return null;
  offset.addScaledVector(path.dir, -depth);
  delta.addScaledVector(path.dir, -velocity);
  const maxRadius = eaRadius(maxFront) * radiusScale + radius;
  const near = THREE.MathUtils.clamp(-offset.dot(delta) / Math.max(EPS, delta.lengthSq()), 0, b);
  if (offset.clone().addScaledVector(delta, near).lengthSq() > maxRadius * maxRadius) return null;
  const r0 = EA.startRadius * radiusScale, slope = (EA.endRadius - EA.startRadius) / EA.range * radiusScale;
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
  if (distance(a) <= radius + EPS) return startTime;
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
function faceContact(triangle: THREE.Vector3[], from: number, to: number, scale: number): THREE.Vector3 | null {
  const clipped = clipZ(triangle, from, 1);
  if (clipped.length === 0) return null;
  const poly = clipZ(clipped, to, -1);
  if (poly.length === 0) return null;
  let positive = false, negative = false;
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

/** True triangle contact, including rotating monoliths and Dismantle slices. */
export function eaObstacleContacts(volume: EaVolume, obstacles: readonly BoxObstacle[]): { obstacle: BoxObstacle; point: THREE.Vector3 }[] {
  const { path, front, radiusScale } = volume;
  if (front <= EPS || radiusScale <= EPS) return [];
  const a = path.origin, b = path.origin.clone().addScaledVector(path.dir, front);
  const r = eaRadius(front) * radiusScale;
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
      const hit = faceContact(triangle, -EPS, front + EPS, radiusScale);
      if (hit && (!closest || hit.z < closest.z)) closest = hit;
    }
    if (closest) hits.push({ obstacle, point: closest.applyQuaternion(path.rotation).add(path.origin) });
  }
  return hits;
}
