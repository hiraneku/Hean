import * as THREE from 'three';
import { ENKIDU, type EnkiduRank } from '../spells/EnkiduConfig.ts';
import type { RayHit } from '../types/game';
import type { ArenaWorld } from '../world/ArenaWorld';

export type EnkiduWorld = Pick<ArenaWorld, 'raycast' | 'checkSphereHit'>;
export interface EnkiduBody {
  pos: THREE.Vector3;
  radius: number;
  phase: EnkiduRank;
}

const UP = new THREE.Vector3(0, 1, 0);
const DOWN = new THREE.Vector3(0, -1, 0);
const SUPPORT_NORMAL_Y = .4;
const MOUTH_MARGIN = .22;
const MOUTH_GAP = .8;
const APPROACH_STEPS = 12;
const PATH_STEPS = 28;
const { clamp, lerp, smoothstep } = THREE.MathUtils;
export const ENKIDU_LANES = 6;

export interface EnkiduLane {
  mouth: THREE.Vector3;
  normal: THREE.Vector3;
  index: number;
  size: number;
  delay: number;
  sense: number;
  band: number;
  sweep: number;
  points: THREE.Vector3[];
  distances: Float32Array;
  /** Actual travel limit, which can be shorter than the full whip. */
  clearLength: number;
  length: number;
  entry: number;
  caught: boolean;
}

export interface EnkiduFormation {
  focus: THREE.Vector3;
  lanes: EnkiduLane[];
}

/** Measure normal clearance to the actual roof/floor, not the top of its bounding box. */
function supportBelow(world: EnkiduWorld, center: THREE.Vector3, reach: number): RayHit | null {
  const hit = world.raycast(center, DOWN, reach / SUPPORT_NORMAL_Y);
  return hit && hit.normal.y >= SUPPORT_NORMAL_Y && hit.distance * hit.normal.y <= reach ? hit : null;
}

function wrapUp(support: RayHit | null, radius: number): THREE.Vector3 {
  if (!support) return UP;
  // Blend as the target nears a slope so the helix does not snap on landing.
  const blend = 1 - smoothstep(support.distance * support.normal.y, radius, radius + ENKIDU.supportMargin);
  return UP.clone().lerp(support.normal, blend).normalize();
}

export function enkiduWrapUp(world: EnkiduWorld, center: THREE.Vector3, radius: number): THREE.Vector3 {
  return wrapUp(supportBelow(world, center, radius + ENKIDU.supportMargin), radius);
}

function clearSegment(world: Pick<EnkiduWorld, 'raycast'>, from: THREE.Vector3, to: THREE.Vector3, direction: THREE.Vector3): boolean {
  const distance = direction.subVectors(to, from).length();
  return distance < 1e-4 || !world.raycast(from, direction.multiplyScalar(1 / distance), distance);
}

export function hasEnkiduCrossfire(lanes: readonly EnkiduLane[], center: THREE.Vector3): boolean {
  if (lanes.length < 3) return false;
  return lanes.some((a, i) => {
    const aOut = a.mouth.clone().sub(center).setY(0).normalize();
    return lanes.slice(i + 1).some(b => aOut.dot(b.mouth.clone().sub(center).setY(0).normalize()) < -.50);
  });
}

// Upper, outer and lower mouths form a broken hexagon in the caster's view.
// The starts of the chains cross on diagonals; their wrap bands still hug
// the body. Near a surface the lower pair sits above it, not underneath it.
const SITES = [
  { side: -13.2, depth: .80, lift: 4.30, groundLift: 4.45, band: .45, sweep: 2.62, delay: 0 },
  { side: 14.3, depth: .58, lift: -3.72, groundLift: -.33, band: -.44, sweep: 2.36, delay: .018 },
  { side: 20.7, depth: -1.35, lift: .70, groundLift: 1.72, band: .22, sweep: 2.03, delay: .043 },
  { side: -20.6, depth: -1.55, lift: -.38, groundLift: 1.38, band: -.28, sweep: 2.87, delay: .062 },
  { side: 12.0, depth: -.60, lift: 3.61, groundLift: 3.82, band: -.03, sweep: 1.83, delay: .079 },
  { side: -12.4, depth: .69, lift: -3.42, groundLift: -.20, band: .04, sweep: 1.65, delay: .096 },
] as const;
// Preserve the wider spread in open space; tuck individual mouths in if blocked.
// Depth shifts are in body radii, lateral slides in world meters.
const MOUTH_OFFSETS = [
  [0, 0, 0], [-3.1, .61, 0], [5.65, -.58, .05],
  [-5.85, -.93, .18], [-4.3, -2.15, 0], [-8.8, .97, -.19], [-13, -1, .19],
] as const;
const MAX_DEPTH = 2.3;

export function planEnkiduFormation(
  world: EnkiduWorld, caster: THREE.Vector3, target: EnkiduBody, leadVelocity?: THREE.Vector3,
): EnkiduFormation | null {
  const { pos, radius } = target;
  const focus = pos.clone();
  const dir = new THREE.Vector3();
  const supportReach = radius + ENKIDU.supportMargin;
  const support = supportBelow(world, pos, supportReach);
  // Aim at the body by default. Only the motion that the Boss actually uses
  // for this cast can bias the formation; stored standby velocity cannot.
  if (leadVelocity && leadVelocity.lengthSq() > 0) {
    const lead = leadVelocity.clone().multiplyScalar(ENKIDU.windup + .04);
    const maxRise = radius * 1.25;
    lead.y = clamp(lead.y, -maxRise, maxRise);
    if (support) lead.addScaledVector(support.normal, -Math.min(0, lead.dot(support.normal)));
    if (Math.abs(lead.y) > maxRise) lead.multiplyScalar(maxRise / Math.abs(lead.y));
    lead.clampLength(0, ENKIDU.maxLead);
    const distance = lead.length();
    const cover = distance > 0 ? world.raycast(pos, dir.copy(lead).divideScalar(distance), distance + radius) : null;
    if (cover) lead.setLength(Math.max(0, cover.distance - radius - .6));
    focus.add(lead);
    if (lead.lengthSq() > 0) {
      const blocked = world.checkSphereHit(focus, radius + .2);
      // Allow normal contact with the floor or roof when leading along it.
      if (blocked && (blocked.normal.y < SUPPORT_NORMAL_Y || blocked.distance < radius - .28)) focus.copy(pos);
    }
  }
  // Blend the lower mouths toward the surface for low hovers as well as
  // grounded targets. The wrap still only tilts right next to the surface.
  const lowHoverReach = radius * 4.7;
  const footing = (focus.equals(pos) && support) || supportBelow(world, focus, lowHoverReach);
  const groundMix = footing ? 1 - smoothstep(footing.distance * footing.normal.y, supportReach, lowHoverReach) : 0;
  const up = wrapUp(footing, radius);
  const depthAxis = new THREE.Vector3().subVectors(caster, focus).setY(0);
  if (depthAxis.lengthSq() < 1e-6) depthAxis.set(0, 0, 1);
  else depthAxis.normalize();
  const sideAxis = new THREE.Vector3(depthAxis.z, 0, -depthAxis.x);
  const lanes: EnkiduLane[] = [];
  const mouth = new THREE.Vector3();
  const floorProbe = new THREE.Vector3();
  for (const [index, site] of SITES.entries()) {
    const size = (index < 4 ? 3.05 : 2.56) * lerp(1, .89, groundMix);
    const clearance = size + MOUTH_MARGIN; // protect the whole disc, not just its center
    const lift = lerp(site.lift, site.groundLift, groundMix);
    const maxY = focus.y + radius * Math.max(1.25, lift + .85);
    for (const [slide, depthShift, rise] of MOUTH_OFFSETS) {
      const span = Math.max(radius * 3, Math.abs(site.side) + slide);
      const depth = clamp(site.depth + depthShift, -MAX_DEPTH, MAX_DEPTH) * radius;
      mouth.copy(focus).addScaledVector(sideAxis, Math.sign(site.side) * span).addScaledVector(depthAxis, depth);
      mouth.y += (lift + rise) * radius;
      if (mouth.y < focus.y) {
        // A low gate can be nominally inside a nearby roof. Probe down from
        // above the body line so the lip seats on the actual surface.
        floorProbe.copy(mouth).setY(focus.y + radius);
        const floor = world.raycast(floorProbe, DOWN, floorProbe.y - mouth.y + clearance / SUPPORT_NORMAL_Y);
        if (floor && floor.distance > .001 && floor.normal.y >= SUPPORT_NORMAL_Y) {
          mouth.y = Math.max(mouth.y, floor.point.y + (clearance + .04) / floor.normal.y);
        }
      }
      const overlap = world.checkSphereHit(mouth, clearance);
      if (overlap) {
        if (overlap.normal.y < SUPPORT_NORMAL_Y) continue;
        // Fit the lip above the local surface, which can be a tilted rooftop.
        // Don't rescue a blocked mouth by lifting it multiple body heights.
        mouth.y += (clearance - overlap.distance + .04) / overlap.normal.y;
        if (world.checkSphereHit(mouth, clearance)) continue;
      }
      if (mouth.y > maxY || !clearSegment(world, mouth, focus, dir) ||
          lanes.some(lane => lane.mouth.distanceToSquared(mouth) < (lane.size + size + MOUTH_GAP) ** 2)) continue;
      const lane: EnkiduLane = {
        mouth: mouth.clone(), normal: focus.clone().sub(mouth).normalize(), index, size,
        delay: site.delay, sense: index % 2 === 0 ? 1 : -1, band: site.band, sweep: site.sweep,
        points: Array.from({ length: PATH_STEPS + 1 }, () => new THREE.Vector3()),
        distances: new Float32Array(PATH_STEPS + 1), length: 0, clearLength: 0, entry: 0, caught: false,
      };
      traceEnkiduLane(world, lane, focus, radius, target.phase, 0, ENKIDU.contactAt, up);
      if (!enkiduLaneCanLatch(lane, focus, radius)) continue;
      lanes.push(lane);
      break;
    }
  }
  return hasEnkiduCrossfire(lanes, focus) ? { focus, lanes } : null;
}

/** Both the draw and the cover checks stop at this moving tip during the lash. */
export function enkiduExtension(age: number, delay: number, length: number): number {
  const emerge = ENKIDU.tipLength * 1.08 * smoothstep(age - delay, ENKIDU.revealAt, ENKIDU.windup - .041);
  const flight = clamp((age - ENKIDU.windup - delay) / (ENKIDU.contactAt - ENKIDU.windup - delay), 0, 1);
  return lerp(emerge, length, flight ** 1.44);
}

export function enkiduLaneCanLatch(lane: EnkiduLane, center: THREE.Vector3, radius: number): boolean {
  // A target close to / behind the portal plane cannot be looped by this chain.
  const { normal, mouth } = lane;
  return lane.clearLength >= lane.entry + radius * .8 &&
    normal.x * (center.x - mouth.x) + normal.y * (center.y - mouth.y) + normal.z * (center.z - mouth.z) > radius;
}

/** Sample the same curved approach/helix for metal rendering and solid cover. */
export function traceEnkiduLane(
  world: EnkiduWorld, lane: EnkiduLane, center: THREE.Vector3, radius: number,
  rank: EnkiduRank, slack: number, age: number = ENKIDU.contactAt, up = UP,
): void {
  const a = Math.atan2(lane.mouth.z - center.z, lane.mouth.x - center.x) + lane.sense * .75;
  const radial = new THREE.Vector3(Math.cos(a), 0, Math.sin(a));
  const tangent = new THREE.Vector3(-radial.z, 0, radial.x);
  if (up !== UP) {
    const tilt = new THREE.Quaternion().setFromUnitVectors(UP, up);
    radial.applyQuaternion(tilt);
    tangent.applyQuaternion(tilt);
  }
  const bandY = lane.band * radius;
  const wrapR = radius * (1.01 + .026 * lane.index) * Math.sqrt(1 - lane.band ** 2 * .59);
  const ring = lane.points[APPROACH_STEPS].copy(center).addScaledVector(radial, wrapR).addScaledVector(up, bandY);
  const along = lane.mouth.distanceTo(ring);
  const turn = tangent.clone().addScaledVector(up, -.12).multiplyScalar(lane.sense);
  const swing = new THREE.Vector3(-lane.normal.z, 0, lane.normal.x).normalize();
  const b = lane.mouth.clone().addScaledVector(lane.normal, along * .37).addScaledVector(swing, lane.sense * slack * radius * .52);
  const c = ring.clone().addScaledVector(turn, -Math.min(radius * .94, along * .29));
  // The lash can bow sideways, but its approach never dips below (or loops
  // above) its endpoints. The tighter wrap is the only curve around the core.
  const lo = Math.min(lane.mouth.y, ring.y), hi = Math.max(lane.mouth.y, ring.y);
  b.y = clamp(b.y - radius * (.035 + slack * .16), lo, hi);
  c.y = clamp(c.y, lo, hi);
  lane.points[0].copy(lane.mouth);
  for (let i = 1; i < APPROACH_STEPS; i++) {
    const t = i / APPROACH_STEPS;
    const u = 1 - t;
    lane.points[i].copy(lane.mouth).multiplyScalar(u ** 3)
      .addScaledVector(b, 3 * u * u * t).addScaledVector(c, 3 * u * t * t).addScaledVector(ring, t ** 3);
  }
  for (let i = APPROACH_STEPS + 1; i <= PATH_STEPS; i++) {
    const t = (i - APPROACH_STEPS) / (PATH_STEPS - APPROACH_STEPS);
    const angle = lane.sense * (lane.sweep + (rank - 1) * (lane.index < 2 ? 1.04 : .56)) * t;
    lane.points[i].copy(center)
      .addScaledVector(radial, wrapR * Math.cos(angle))
      .addScaledVector(tangent, wrapR * Math.sin(angle))
      .addScaledVector(up, bandY - t * radius * (.16 + lane.index * .021) * lane.sense);
  }

  let length = 0;
  for (let i = 1; i <= PATH_STEPS; i++) {
    lane.distances[i] = length += lane.points[i].distanceTo(lane.points[i - 1]);
  }
  lane.entry = lane.distances[APPROACH_STEPS];
  lane.length = lane.clearLength = length;
  const reach = age >= ENKIDU.contactAt ? length : enkiduExtension(age, lane.delay, length);
  const dir = new THREE.Vector3();
  for (let i = 1; i <= PATH_STEPS && lane.distances[i - 1] < reach; i++) {
    const from = lane.points[i - 1];
    const segment = dir.subVectors(lane.points[i], from).length();
    if (segment < 1e-4) continue;
    const distance = Math.min(segment, reach - lane.distances[i - 1]);
    const hit = world.raycast(from, dir.multiplyScalar(1 / segment), distance);
    if (!hit) continue;
    lane.clearLength = Math.max(0, lane.distances[i - 1] + hit.distance - .24);
    break;
  }
}
