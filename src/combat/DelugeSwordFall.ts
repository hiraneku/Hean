import * as THREE from 'three';
import { DELUGE_FINALE as SWORD } from '../spells/gateOfBabylon/RoyalDelugePlan.ts';
import type { ArenaWorld } from '../world/ArenaWorld';

type DropWorld = Pick<ArenaWorld, 'raycast' | 'maxAltitude' | 'arenaHalfSize'>;

export interface DelugeSwordSurface {
  point: THREE.Vector3;
  normal: THREE.Vector3;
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
const RELEASE_IMPULSE = 1.8;
const LANDING_ACCELERATION = .57;
const EXIT_SPEED = 1 + LANDING_ACCELERATION;

function plungeProgress(t: number): number {
  if (t >= 1) return 1 + EXIT_SPEED * (t - 1);
  const tail = 1 - t;
  // Send the tip into view early, then give the silhouette time to read before
  // the last acceleration. The path stays strictly downward, with no hold.
  return t + RELEASE_IMPULSE * t * tail * tail - LANDING_ACCELERATION * t * t * tail;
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

function surfaceBelow(world: DropWorld, top: THREE.Vector3): DelugeSwordSurface {
  return world.raycast(top, DOWN, top.y + 1) ?? { point: new THREE.Vector3(top.x, 0, top.z), normal: UP.clone() };
}

/** Lock a world column, not a position relative to the caster or camera.
 * Even a launch from maximum flight altitude leaves the barrage well below it. */
export function lockDelugeSword(
  world: DropWorld, focus: THREE.Vector3, caster: THREE.Vector3, forward: THREE.Vector3,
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
  const surface = surfaceBelow(world, gate);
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
export function refreshDelugeSurface(world: DropWorld, fall: DelugeSwordFall): DelugeSwordSurface {
  return fall.surface = surfaceBelow(world, fall.gate);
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

/** Sweep in the blade's moving frame, and never test a segment before it
 * emerges or after its first terrain contact. The Boss can cross a blade
 * between snapshots even when neither endpoint overlaps. */
export function sweptDelugeBladeHits(
  world: Pick<DropWorld, 'raycast'>, fall: DelugeSwordFall, profile: DelugeBladeProfile,
  target: DelugeSwordTargetMotion, age: number, dt: number, contactAge: number,
): boolean {
  const start = Math.max(SWORD.gateLead, age - dt);
  const end = Math.min(age, contactAge);
  if (end <= start) return false;
  const { from, to, radius } = target;
  const elapsed = age - dt;
  const first = (start - elapsed) / dt, last = (end - elapsed) / dt;
  const cos = Math.cos(fall.yaw), sin = Math.sin(fall.yaw);
  const relativeAt = (t: number, tip: number) => {
    const p = from.clone().lerp(to, t).sub(fall.gate);
    return p.set(p.x * cos - p.z * sin, p.y + fall.gate.y - tip, p.x * sin + p.z * cos);
  };
  const firstTip = delugeTipY(fall, start);
  const lastTip = end === contactAge ? fall.surface.point.y : delugeTipY(fall, end);
  const a = relativeAt(first, firstTip), b = relativeAt(last, lastTip);
  const pad = profile.halfThickness + radius;
  if (Math.max(a.y, b.y) < -radius || Math.min(a.z, b.z) > pad || Math.max(a.z, b.z) < -pad) return false;

  const point = new THREE.Vector3();
  const distance = (t: number) => bladeDistanceSq(profile, point.copy(a).lerp(b, t));
  const radiusSq = radius ** 2;
  let fraction = 0;
  if (distance(0) > radiusSq) {
    // Squared distance to a convex solid is convex along this relative line.
    // Find the minimum, then the first contact on its approach.
    let lo = 0, hi = 1;
    for (let i = 0; i < 24; i++) {
      const t = lo + (hi - lo) / 3, u = hi - (hi - lo) / 3;
      if (distance(t) <= distance(u)) hi = u;
      else lo = t;
    }
    let hit = (lo + hi) / 2;
    if (distance(hit) > radiusSq) {
      if (distance(1) > radiusSq) return false;
      hit = 1;
    }
    lo = 0;
    for (let i = 0; i < 20; i++) {
      const t = (lo + hit) / 2;
      if (distance(t) > radiusSq) lo = t;
      else hit = t;
    }
    fraction = hit;
  }
  if (end === contactAge && fraction >= 1 - 1e-6) return false;

  const center = from.clone().lerp(to, THREE.MathUtils.lerp(first, last, fraction));
  const footing = radius + .08;
  if (center.y <= footing) return false;
  const support = world.raycast(center, DOWN, footing / .36);
  if (support && support.normal.y > .36 && support.distance * support.normal.y <= footing) return false;

  // A thin cut roof can be closer than the edge of the Boss's sphere. Even
  // at a grazing contact, the metal on the other side must not strike him.
  const metal = new THREE.Vector3();
  bladeDistanceSq(profile, point.copy(a).lerp(b, fraction), metal);
  const y = THREE.MathUtils.lerp(firstTip, lastTip, fraction) + metal.y;
  if (y > fall.gate.y) return false; // the portion still inside the portal is clipped
  const direction = metal.set(fall.gate.x + metal.x * cos + metal.z * sin, y,
    fall.gate.z - metal.x * sin + metal.z * cos).sub(center);
  const reach = direction.length();
  return reach < 1e-6 || !world.raycast(center, direction.divideScalar(reach), reach);
}

/** The warning circle is the footprint of the contact AoE. Test the sphere
 * against that vertical volume, so altitude and rooftop undersides matter. */
export function isWithinDelugeImpact(point: THREE.Vector3, target: { pos: THREE.Vector3; radius: number }): boolean {
  const height = target.pos.y - point.y;
  const above = Math.max(0, -height, height - SWORD.height);
  const lateral = Math.max(0, Math.hypot(target.pos.x - point.x, target.pos.z - point.z) - SWORD.radius);
  return lateral ** 2 + above ** 2 <= target.radius ** 2;
}
