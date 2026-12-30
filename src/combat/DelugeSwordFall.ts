import * as THREE from 'three';
import { DELUGE_FINALE as SWORD } from '../spells/gateOfBabylon/RoyalDelugePlan.ts';
import type { BoxObstacle } from '../types/game';
import type { ArenaWorld } from '../world/ArenaWorld';

export type DelugeDropWorld = Pick<ArenaWorld, 'raycast' | 'maxAltitude' | 'arenaHalfSize'>;

export interface DelugeSwordSurface {
  point: THREE.Vector3;
  normal: THREE.Vector3;
  obstacle?: BoxObstacle;
}

export interface DelugeSwordFall {
  gate: THREE.Vector3;
  gateRadius: number;
  yaw: number;
  dropDistance: number;
  heading: THREE.Vector3;
  surface: DelugeSwordSurface;
}

export interface DelugeSwordImpact extends DelugeSwordSurface {
  heading: THREE.Vector3;
  airHit: boolean;
}

/** Convex metal core, in metres relative to the tip. The guard and the effects aren't hitboxes. */
export interface DelugeBladeProfile {
  outline: ReadonlyArray<readonly [width: number, rise: number]>; // counterclockwise
  halfThickness: number;
}

export interface DelugeSwordTargetMotion {
  from: THREE.Vector3;
  to: THREE.Vector3;
  radius: number;
}

const UP = new THREE.Vector3(0, 1, 0);
const DOWN = new THREE.Vector3(0, -1, 0);
const LANDING_ACCELERATION = .25;
const EXIT_SPEED = 1 + 2 * LANDING_ACCELERATION;

function plungeProgress(t: number): number {
  if (t >= 1) return 1 + EXIT_SPEED * (t - 1);
  // A deliberate, continuous draw from the mouth. Save the acceleration for
  // the end and match that exit velocity if a roof breaks under the blade.
  return t * (1 - LANDING_ACCELERATION + LANDING_ACCELERATION * t * t);
}

// Integrate the part of one disc quadrant that is inside the playable square.
function quadrantArea(r: number, xEdge: number, zEdge: number): number {
  const r2 = r * r;
  const x = Math.min(r, xEdge);
  const shoulder = Math.min(x, Math.sqrt(Math.max(0, r2 - zEdge * zEdge)));
  const arc = (v: number) => .5 * (v * Math.sqrt(Math.max(0, r2 - v * v)) + r2 * Math.asin(v / r));
  return shoulder * zEdge + arc(x) - arc(shoulder);
}

/** Size the world-space gate by the floor it actually overhangs. Keep its
 * centre above the locked tip, even at the edges where part of the disc is off-map. */
function radiusForCoverage(half: number, x: number, z: number): number {
  const area = (2 * half) ** 2 * SWORD.gateCoverage;
  let lo = Math.sqrt(area / Math.PI);
  const nearX = half - Math.abs(x), nearZ = half - Math.abs(z);
  if (lo <= Math.min(nearX, nearZ)) return lo;
  const farX = 2 * half - nearX, farZ = 2 * half - nearZ;
  let hi = Math.hypot(farX, farZ);
  for (let i = 0; i < 18; i++) {
    const r = (lo + hi) * .5;
    const overlap = quadrantArea(r, nearX, nearZ) + quadrantArea(r, farX, nearZ) +
      quadrantArea(r, nearX, farZ) + quadrantArea(r, farX, farZ);
    if (overlap < area) lo = r;
    else hi = r;
  }
  return hi;
}

export function delugeSurfaceBelow(world: DelugeDropWorld, top: THREE.Vector3): DelugeSwordSurface {
  return world.raycast(top, DOWN, top.y + 1) ?? { point: new THREE.Vector3(top.x, 0, top.z), normal: UP.clone() };
}

/** Lock a world column, not a position relative to the caster or camera.
 * Even a launch from maximum flight altitude leaves the barrage well below it. */
export function lockDelugeSword(
  world: DelugeDropWorld, focus: THREE.Vector3, caster: THREE.Vector3, forward: THREE.Vector3,
  options: { eye?: THREE.Vector3; barrageTop?: number } = {},
): DelugeSwordFall {
  const edge = world.arenaHalfSize - 1;
  const sky = Math.max(
    world.maxAltitude + SWORD.flightClearance,
    (options.barrageTop ?? 0) + SWORD.barrageClearance,
  );
  const fullReveal = SWORD.swordLength + SWORD.hiltClearance;
  const gate = new THREE.Vector3(
    THREE.MathUtils.clamp(focus.x, -edge, edge),
    sky + fullReveal,
    THREE.MathUtils.clamp(focus.z, -edge, edge),
  );
  const surface = delugeSurfaceBelow(world, gate);
  // Keep the sky gate well separated from the target, even in aerial duels.
  // The roof clearance also lets the whole blade emerge before contact.
  const targetY = THREE.MathUtils.clamp(focus.y, 0, world.maxAltitude);
  gate.y = Math.max(sky, targetY + SWORD.targetClearance, surface.point.y + fullReveal);
  const heading = surface.point.clone().sub(caster).setY(0);
  if (heading.lengthSq() < 1e-6) heading.copy(forward).setY(0);
  if (heading.lengthSq() < 1e-6) heading.set(0, 0, -1);
  const eye = options.eye ?? caster;
  const x = eye.x - gate.x, z = eye.z - gate.z;
  const yaw = x * x + z * z > 1e-6 ? Math.atan2(x, z) : Math.atan2(-heading.x, -heading.z);
  return {
    gate, gateRadius: radiusForCoverage(world.arenaHalfSize, gate.x, gate.z), yaw,
    dropDistance: gate.y - surface.point.y, heading: heading.normalize(), surface,
  };
}

/** Use real triangle contacts, including sliced scenery. Never retarget X/Z. */
export function refreshDelugeSurface(world: DelugeDropWorld, fall: DelugeSwordFall): DelugeSwordSurface {
  return fall.surface = delugeSurfaceBelow(world, fall.gate);
}

/** Clock ages are measured from the appearance of the sky gate. If a roof
 * breaks, the blade continues below it at its existing speed rather than snapping. */
export function delugeTipY(fall: DelugeSwordFall, gateAge: number): number {
  const t = Math.max(0, (gateAge - SWORD.gateLead) / SWORD.descentSeconds);
  return fall.gate.y - plungeProgress(t) * fall.dropDistance;
}

export function delugeContactAge(fall: DelugeSwordFall): number {
  const distance = Math.max(0, fall.gate.y - fall.surface.point.y) / fall.dropDistance;
  let time: number;
  if (distance >= 1) {
    // In the usual case distance === 1. A collapsed roof uses the same exit speed.
    time = 1 + (distance - 1) / EXIT_SPEED;
  } else {
    let lo = 0, hi = 1;
    for (let i = 0; i < 32; i++) {
      const mid = (lo + hi) * .5;
      if (plungeProgress(mid) < distance) lo = mid;
      else hi = mid;
    }
    time = (lo + hi) * .5;
  }
  return SWORD.gateLead + SWORD.descentSeconds * time;
}

// Exact distance to the convex blade proxy: the outline in the width/rise
// plane, extruded by the thickness of the metal. This rounds the corners with
// the Boss's sphere rather than treating the blade as a wide box or cylinder.
function bladeDistanceSq(profile: DelugeBladeProfile, p: THREE.Vector3, closest?: THREE.Vector3): number {
  const { outline, halfThickness } = profile;
  const depth = THREE.MathUtils.clamp(p.z, -halfThickness, halfThickness);
  let inside = true;
  let best = Infinity, nearestX = 0, nearestY = 0;
  for (let i = 0; i < outline.length; i++) {
    const [x, y] = outline[i];
    const [nextX, nextY] = outline[(i + 1) % outline.length];
    const dx = nextX - x, dy = nextY - y;
    const rx = p.x - x, ry = p.y - y;
    if (dx * ry < dy * rx) inside = false;
    const t = THREE.MathUtils.clamp((rx * dx + ry * dy) / (dx * dx + dy * dy), 0, 1);
    const d = (rx - dx * t) ** 2 + (ry - dy * t) ** 2;
    if (d >= best) continue;
    best = d;
    nearestX = x + dx * t;
    nearestY = y + dy * t;
  }
  closest?.set(inside ? p.x : nearestX, inside ? p.y : nearestY, depth);
  return (inside ? 0 : best) + (p.z - depth) ** 2;
}

/** Reusable storage for the blade sweep. Callers must keep the vectors distinct. */
export interface DelugeSweepScratch {
  a: THREE.Vector3;
  b: THREE.Vector3;
  point: THREE.Vector3;
  center: THREE.Vector3;
  metal: THREE.Vector3;
}

function relativeDelugeBladePoint(
  out: THREE.Vector3, from: THREE.Vector3, to: THREE.Vector3, gate: THREE.Vector3,
  t: number, tip: number, cos: number, sin: number,
): THREE.Vector3 {
  out.copy(from).lerp(to, t).sub(gate);
  return out.set(out.x * cos - out.z * sin, out.y + gate.y - tip, out.x * sin + out.z * cos);
}

function delugeBladeDistance(
  profile: DelugeBladeProfile, point: THREE.Vector3, a: THREE.Vector3, b: THREE.Vector3,
  t: number, closest?: THREE.Vector3,
): number {
  return bladeDistanceSq(profile, point.copy(a).lerp(b, t), closest);
}

/** Sweep in the blade's moving frame, and never test a segment before it
 * emerges or after its first terrain contact. The Boss can cross a blade
 * between snapshots even when neither endpoint overlaps. */
export function sweptDelugeBladeContact(
  world: Pick<DelugeDropWorld, 'raycast'>, fall: DelugeSwordFall, profile: DelugeBladeProfile,
  target: DelugeSwordTargetMotion, age: number, dt: number, contactAge: number,
  scratch?: DelugeSweepScratch,
): THREE.Vector3 | null {
  const start = Math.max(SWORD.gateLead, age - dt);
  const end = Math.min(age, contactAge);
  if (end <= start) return null;
  const { from, to, radius } = target;
  const elapsed = age - dt;
  const first = (start - elapsed) / dt, last = (end - elapsed) / dt;
  const cos = Math.cos(fall.yaw), sin = Math.sin(fall.yaw);
  const firstTip = delugeTipY(fall, start);
  const lastTip = end === contactAge ? fall.surface.point.y : delugeTipY(fall, end);
  const a = scratch?.a ?? new THREE.Vector3();
  const b = scratch?.b ?? new THREE.Vector3();
  relativeDelugeBladePoint(a, from, to, fall.gate, first, firstTip, cos, sin);
  relativeDelugeBladePoint(b, from, to, fall.gate, last, lastTip, cos, sin);
  const pad = profile.halfThickness + radius;
  if (Math.max(a.y, b.y) < -radius || Math.min(a.z, b.z) > pad || Math.max(a.z, b.z) < -pad) return null;

  const point = scratch?.point ?? new THREE.Vector3();
  const radiusSq = radius ** 2;
  let fraction = 0;
  if (delugeBladeDistance(profile, point, a, b, 0) > radiusSq) {
    // Squared distance to a convex solid is convex along this relative line.
    // Find the minimum, then the first contact on its approach.
    let lo = 0, hi = 1;
    for (let i = 0; i < 24; i++) {
      const t = lo + (hi - lo) / 3, u = hi - (hi - lo) / 3;
      if (delugeBladeDistance(profile, point, a, b, t) <= delugeBladeDistance(profile, point, a, b, u)) hi = u;
      else lo = t;
    }
    let hit = (lo + hi) / 2;
    if (delugeBladeDistance(profile, point, a, b, hit) > radiusSq) {
      if (delugeBladeDistance(profile, point, a, b, 1) > radiusSq) return null;
      hit = 1;
    }
    lo = 0;
    for (let i = 0; i < 20; i++) {
      const t = (lo + hit) / 2;
      if (delugeBladeDistance(profile, point, a, b, t) > radiusSq) lo = t;
      else hit = t;
    }
    fraction = hit;
  }
  if (end === contactAge && fraction >= 1 - 1e-6) return null;

  const center = scratch?.center ?? new THREE.Vector3();
  center.copy(from).lerp(to, THREE.MathUtils.lerp(first, last, fraction));
  const footing = radius + .08;
  if (center.y <= footing) return null;
  const support = world.raycast(center, DOWN, footing / .36);
  if (support && support.normal.y > .36 && support.distance * support.normal.y <= footing) return null;

  // A thin cut roof can be closer than the edge of the Boss's sphere. Even
  // at a grazing contact, the metal on the other side must not strike him.
  const metal = scratch?.metal ?? new THREE.Vector3();
  delugeBladeDistance(profile, point, a, b, fraction, metal);
  const y = THREE.MathUtils.lerp(firstTip, lastTip, fraction) + metal.y;
  if (y > fall.gate.y) return null; // the portion still inside the portal is clipped
  metal.set(fall.gate.x + metal.x * cos + metal.z * sin, y, fall.gate.z - metal.x * sin + metal.z * cos);
  const direction = point.subVectors(metal, center);
  const reach = direction.length();
  // A reusable sweep must not invalidate a point retained by an impact hook.
  return reach < 1e-6 || !world.raycast(center, direction.divideScalar(reach), reach)
    ? scratch ? metal.clone() : metal
    : null;
}

/** The warning circle is the footprint of the contact AoE. Test the sphere
 * against that vertical volume, so altitude and rooftop undersides matter. */
export function isWithinDelugeImpact(point: THREE.Vector3, target: { pos: THREE.Vector3; radius: number }): boolean {
  const height = target.pos.y - point.y;
  const above = Math.max(0, -height, height - SWORD.height);
  const lateral = Math.max(0, Math.hypot(target.pos.x - point.x, target.pos.z - point.z) - SWORD.radius);
  return lateral ** 2 + above ** 2 <= target.radius ** 2;
}
