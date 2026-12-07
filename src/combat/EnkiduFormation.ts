import * as THREE from 'three';
import { ENKIDU, type EnkiduRank } from '../spells/EnkiduConfig.ts';
import type { ArenaWorld } from '../world/ArenaWorld';

export type EnkiduWorld = Pick<ArenaWorld, 'raycast' | 'checkSphereHit'>;
export interface EnkiduBody {
  pos: THREE.Vector3;
  vel: THREE.Vector3;
  radius: number;
  phase: EnkiduRank;
}

const DOWN = new THREE.Vector3(0, -1, 0);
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

/** Floors and roofs (including sliced roofs) aren't airborne targets. A wall beside the body isn't support. */
export function enkiduAirborne(world: EnkiduWorld, { pos, radius }: EnkiduBody): boolean {
  const reach = radius + ENKIDU.groundClearance;
  if (pos.y <= reach) return false;
  const below = world.raycast(pos, DOWN, reach);
  if (below && below.normal.y >= .4) return false;
  const touching = world.checkSphereHit(pos, reach);
  return !touching || touching.normal.y < .53;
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

// Opposed and vertically offset, not a flat ring facing the camera. Splitting
// the high/low pair on each side keeps an opening in the center for follow-up fire.
const SITES = [
  { yaw: -.94, reach: 15.7, y: 6.2, band: .61, sweep: 2.62, delay: 0 },
  { yaw: 1.06, reach: 14.2, y: -4.6, band: -.55, sweep: 2.36, delay: .026 },
  { yaw: 2.1, reach: 18.0, y: 5.2, band: .29, sweep: 2.03, delay: .014 },
  { yaw: -2.20, reach: 17.4, y: -6.2, band: -.31, sweep: 2.87, delay: .04 },
  { yaw: .62, reach: 11.0, y: 10.2, band: -.03, sweep: 1.83, delay: .035 },
  { yaw: -2.92, reach: 13.8, y: 9.2, band: .04, sweep: 1.65, delay: .048 },
] as const;

export function planEnkiduFormation(world: EnkiduWorld, caster: THREE.Vector3, target: EnkiduBody): EnkiduFormation | null {
  // A modest lead catches ordinary flight. The lattice is committed to this
  // place: a dash or an especially fast launch can outrun it.
  const lead = target.vel.clone().multiplyScalar(ENKIDU.windup + .04).clampLength(0, ENKIDU.maxLead);
  const dir = lead.clone().normalize();
  const distance = lead.length();
  const cover = distance > 0 ? world.raycast(target.pos, dir, distance + target.radius) : null;
  if (cover) lead.setLength(Math.max(0, cover.distance - target.radius - .6));
  const focus = target.pos.clone().add(lead);
  if (world.checkSphereHit(focus, target.radius + .2)) focus.copy(target.pos);
  const fromTarget = caster.clone().sub(focus);
  const heading = Math.atan2(fromTarget.z, fromTarget.x);
  const lanes: EnkiduLane[] = [];
  const mouth = new THREE.Vector3();
  for (const [index, site] of SITES.entries()) {
    const size = index < 4 ? 2.65 : 2.24;
    // A collapsed roof, close wall or low ceiling can force the portal to
    // another offset. Never place the visible mouth inside the obstacle.
    for (const [yaw, reach, rise] of [[0, 1, 0], [.23, .83, 2.7], [-.29, .72, 5.6], [.41, .62, 9.8]]) {
      const a = heading + site.yaw + yaw;
      mouth.copy(focus).add(new THREE.Vector3(Math.cos(a) * site.reach * reach, site.y + rise, Math.sin(a) * site.reach * reach));
      if (world.checkSphereHit(mouth, size * .9) || !clearSegment(world, mouth, focus, dir) ||
          lanes.some(lane => lane.mouth.distanceToSquared(mouth) < (lane.size + size) ** 2)) continue;
      const lane: EnkiduLane = {
        mouth: mouth.clone(), normal: focus.clone().sub(mouth).normalize(), index, size,
        delay: site.delay, sense: index % 2 === 0 ? 1 : -1, band: site.band, sweep: site.sweep,
        points: Array.from({ length: PATH_STEPS + 1 }, () => new THREE.Vector3()),
        distances: new Float32Array(PATH_STEPS + 1), length: 0, clearLength: 0, entry: 0, caught: false,
      };
      traceEnkiduLane(world, lane, focus, target.radius, target.phase, 0);
      if (!enkiduLaneCanLatch(lane, focus, target.radius)) continue;
      lanes.push(lane);
      break;
    }
  }
  return hasEnkiduCrossfire(lanes, focus) ? { focus, lanes } : null;
}

/** Both the draw and the cover checks stop at this moving tip during the lash. */
export function enkiduExtension(age: number, delay: number, length: number): number {
  const emerge = ENKIDU.tipLength * .98 * smoothstep(age - delay, ENKIDU.revealAt, ENKIDU.windup);
  const flight = clamp((age - ENKIDU.windup - delay) / (ENKIDU.contactAt - ENKIDU.windup - delay), 0, 1);
  return lerp(emerge, length, flight * (.7 + .3 * flight));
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
  rank: EnkiduRank, slack: number, age: number = ENKIDU.contactAt,
): void {
  const a = Math.atan2(lane.mouth.z - center.z, lane.mouth.x - center.x) + lane.sense * .75;
  const bandY = lane.band * radius;
  const wrapR = radius * (1.01 + .026 * lane.index) * Math.sqrt(1 - lane.band ** 2 * .59);
  const ring = lane.points[APPROACH_STEPS].copy(center).add(new THREE.Vector3(Math.cos(a) * wrapR, bandY, Math.sin(a) * wrapR));
  const along = lane.mouth.distanceTo(ring);
  const turn = new THREE.Vector3(-Math.sin(a) * lane.sense, -.12 * lane.sense, Math.cos(a) * lane.sense);
  const swing = new THREE.Vector3(-lane.normal.z, 0, lane.normal.x).normalize();
  const b = lane.mouth.clone().addScaledVector(lane.normal, along * .37).addScaledVector(swing, lane.sense * slack * 3.30);
  b.y -= .55 + slack * 4.8;
  const c = ring.clone().addScaledVector(turn, -Math.min(4.4, along * .29));
  lane.points[0].copy(lane.mouth);
  for (let i = 1; i < APPROACH_STEPS; i++) {
    const t = i / APPROACH_STEPS;
    const u = 1 - t;
    lane.points[i].copy(lane.mouth).multiplyScalar(u ** 3)
      .addScaledVector(b, 3 * u * u * t).addScaledVector(c, 3 * u * t * t).addScaledVector(ring, t ** 3);
  }
  for (let i = APPROACH_STEPS + 1; i <= PATH_STEPS; i++) {
    const t = (i - APPROACH_STEPS) / (PATH_STEPS - APPROACH_STEPS);
    const angle = a + lane.sense * (lane.sweep + (rank - 1) * (lane.index < 2 ? 1.04 : .56)) * t;
    lane.points[i].copy(center);
    lane.points[i].x += wrapR * Math.cos(angle);
    lane.points[i].y += bandY - t * (.52 + lane.index * .069) * lane.sense;
    lane.points[i].z += wrapR * Math.sin(angle);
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
