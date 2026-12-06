import * as THREE from 'three';
import { GATE_OPEN_SECONDS } from './GateOfBabylonConfig.ts';
import type { RoyalWeaponVariant } from './GateOfBabylonConfig';

export interface DelugeSite {
  x: number;
  y: number;
  depth: number;
  radius: number;
}

// Six bowed ranks recede into the sky. These are angles at a reference lens,
// not screen positions: the high ranks and wings extend beyond the camera.
const BANDS = [
  { lanes: [.40, .86, 1.36, 1.96],                     y: -.438, bend: .133, depth: 0,    radius: .118 },
  { lanes: [.28, .61, 1.00, 1.48, 2.25],               y: -.102, bend: .070, depth: 3.6,  radius: .099 },
  { lanes: [.42, .735, 1.058, 1.373, 1.745, 2.15, 2.62],  y: .207, bend: .087, depth: 7.4, radius: .101 },
  { lanes: [.258, .545, .825, 1.131, 1.461, 1.86, 2.35],  y: .570, bend: -.06, depth: 12.6, radius: .092 },
  { lanes: [.235, .508, .78, 1.07, 1.40, 1.81],        y: .884, bend: -.115, depth: 20, radius: .079 },
  { lanes: [.23, .472, .72, .99, 1.29, 1.68],          y: 1.18, bend: -.14, depth: 28, radius: .071 },
] as const;

const PAIRED_SITES = BANDS.flatMap(({ lanes, y, bend, depth, radius }, band) =>
  lanes.flatMap((x, lane) => [-1, 1].map((side): DelugeSite => {
    const wing = x / lanes[lanes.length - 1];
    const drift = Math.sin((band + 1) * 7.3 + lane * 4.1 + side);
    return {
      x: side * x + drift * .024,
      y: y + bend * wing ** 1.45 + drift * .025,
      depth: depth + 2.7 * (1 - wing ** 2) + drift * 1.15,
      radius: radius * (1 + drift * .11),
    };
  })),
);
const SUMMIT_SLOT = PAIRED_SITES.length;
const CROWN_SLOT = SUMMIT_SLOT + 1;
export const DELUGE_SITES: readonly DelugeSite[] = [
  ...PAIRED_SITES,
  { x: 0, y: 1.431, depth: 37, radius: .073 },
  { x: 0, y: .318, depth: 3.5, radius: .163 }, // The Crown shares its mouth with an earlier blade.
];

export const DELUGE_SHOT_COUNT = DELUGE_SITES.length * 2;
const PORTAL_SWEEP = 1.248;
const FIRST_FIRE = PORTAL_SWEEP + GATE_OPEN_SECONDS;
const FIRE_INTERVAL = .056;
const LAST_FIRE = FIRST_FIRE + (DELUGE_SHOT_COUNT - 1) * FIRE_INTERVAL;

export const ROYAL_DELUGE = {
  manaCost: 40,
  cooldownSeconds: 15,
  durationSeconds: LAST_FIRE + .008,
  openingSweepSeconds: PORTAL_SWEEP,
  firstFireAt: FIRST_FIRE,
  fireInterval: FIRE_INTERVAL,
  refillSeconds: .26,
  portalTailSeconds: .32,
  closingSweepSeconds: .29,
  settleSeconds: .78,
} as const;

export const DELUGE_WAVES = [
  { name: 'Vanguard', drawIn: .116, peekHold: .050, windUp: .061, snap: .033 },
  { name: 'Sword Sweep', drawIn: .126, peekHold: .058, windUp: .066, snap: .036 },
  { name: 'High Volley', drawIn: .141, peekHold: .058, windUp: .080, snap: .042 },
  { name: 'Royal Treasure', drawIn: .222, peekHold: .114, windUp: .178, snap: .066 },
] as const;

// Volume comes from sustained fire, not a proportional increase in burst
// damage. The Crown retains its full contact damage and earned hit-pause.
export const DELUGE_RELICS = {
  spear: { damage: 1.2, speed: 279, trail: .47, width: .75 },
  sword: { damage: 1.375, speed: 230, trail: .54, width: 1.06 },
  axe: { damage: 1.85, speed: 202, trail: .61, width: 1.36 },
  royal: { damage: 42, speed: 297, trail: .77, width: 2.46 },
} as const satisfies Record<RoyalWeaponVariant, { damage: number; speed: number; trail: number; width: number }>;

export type DelugeWave = 0 | 1 | 2 | 3;

export interface DelugeOpening {
  slot: number;
  at: number;
  phase: number;
}

/** Sort after moving the apertures clear of scenery, relative to the caster (not the camera). */
export function planDelugeOpenings(anchors: readonly { center: THREE.Vector3 }[], caster: THREE.Vector3): DelugeOpening[] {
  return anchors.map(({ center }, slot) => ({ slot, distance: center.distanceToSquared(caster) }))
    .sort((a, b) => a.distance - b.distance || a.slot - b.slot)
    .map(({ slot }, rank, sorted) => {
      const phase = rank / Math.max(1, sorted.length - 1);
      // Deliberate first beats, then accelerate into the far ranks; no ties.
      const at = ROYAL_DELUGE.openingSweepSeconds * (phase + .32 * phase * (1 - phase));
      return { slot, at, phase };
    });
}

export interface DelugeShot {
  slot: number;
  drawAt: number;
  peekHold: number;
  fireAt: number;
  seed: number;
  wave: DelugeWave;
  variant: RoyalWeaponVariant;
  bank: number;
  spread: number;
  accent: boolean;
}

const SALVOS = [
  { count: 18, variants: ['spear', 'spear', 'sword', 'sword', 'sword'] },
  { count: DELUGE_SITES.length - 18, variants: ['sword'] },
  { count: DELUGE_SITES.length - 1, variants: ['sword', 'sword', 'spear', 'sword', 'axe', 'sword', 'sword', 'spear', 'sword', 'axe', 'sword'] },
  { count: 1, variants: ['royal'] },
] as const satisfies readonly { count: number; variants: readonly RoyalWeaponVariant[] }[];

const SCORE = SALVOS.flatMap(({ count, variants }, wave) =>
  Array.from({ length: count }, (_, beat) => ({ wave: wave as DelugeWave, variant: variants[beat % variants.length] })),
);

export const DELUGE_RELIC_COUNTS = SCORE.reduce((counts, { variant }) => {
  counts[variant]++;
  return counts;
}, { spear: 0, sword: 0, axe: 0, royal: 0 });

const crownBeat = DELUGE_WAVES[3];
export const DELUGE_CROWN_DRAW_AT = LAST_FIRE - crownBeat.drawIn - crownBeat.peekHold - crownBeat.windUp - crownBeat.snap;

function gcd(a: number, b: number): number {
  while (b !== 0) [a, b] = [b, a % b];
  return a;
}

function passOrder(secondPass: boolean): number[] {
  const pairs = PAIRED_SITES.length / 2;
  // Braid across rows rather than emptying a whole rank offscreen. A coprime
  // stride visits each pair even if more lanes are added to the formation.
  let stride = secondPass ? 13 : 11;
  while (gcd(pairs, stride) > 1) stride--;
  const order = Array.from({ length: pairs }, (_, i) => {
    const pair = ((secondPass ? 2 : 0) + i * stride) % pairs;
    const left = pair * 2;
    return secondPass ? [left + 1, left] : [left, left + 1];
  }).flat();
  order.splice(Math.floor(order.length * .74), 0, SUMMIT_SLOT);
  if (secondPass) order.push(CROWN_SLOT);
  else order.splice(26, 0, CROWN_SLOT);
  return order;
}

/** Two full passes over the same apertures, with one relic per mouth at a time. */
export function planDelugeShots(openings: readonly DelugeOpening[]): DelugeShot[] {
  const readyAt = new Array<number>(DELUGE_SITES.length);
  for (const opening of openings) readyAt[opening.slot] = opening.at + GATE_OPEN_SECONDS;
  let order = passOrder(false);
  return SCORE.map(({ wave, variant }, index) => {
    if (index === DELUGE_SITES.length) order = passOrder(true);
    const fireAt = FIRST_FIRE + index * FIRE_INTERVAL;
    const beat = DELUGE_WAVES[wave];
    const motion = beat.drawIn + beat.windUp + beat.snap;
    const latestDraw = fireAt - motion - beat.peekHold;
    // Early beats may skip a mouth that is still forming (or recovering from
    // its first release), but the global rhythm never waits for that mouth.
    const next = order.findIndex(slot => (slot !== CROWN_SLOT || wave < 2 || wave === 3) && readyAt[slot] <= latestDraw);
    if (next < 0) throw new Error('Royal Deluge score has no ready aperture');
    const [slot] = order.splice(next, 1);
    const drawAt = wave === 3 ? DELUGE_CROWN_DRAW_AT : Math.min(latestDraw, readyAt[slot] + .028 * ((slot * 3) % 5));
    readyAt[slot] = fireAt + ROYAL_DELUGE.refillSeconds;
    const { x, y } = DELUGE_SITES[slot];
    return {
      slot, wave, variant, drawAt, fireAt, peekHold: fireAt - drawAt - motion,
      seed: (slot * 1.618 + index * .51) % 9.7,
      bank: wave === 3 ? -.10 : wave === 2 ? .12 + .11 * THREE.MathUtils.clamp(y, 0, 1) : Math.sign(x) * (wave === 0 ? .13 : .19),
      spread: wave === 3 ? 0 : ((index % 5) - 2) * .42,
      accent: index % 5 === 0 || wave === 3,
    };
  });
}

export interface DelugeFrame {
  eye: THREE.Vector3;
  right: THREE.Vector3;
  up: THREE.Vector3;
  forward: THREE.Vector3;
  rotation: THREE.Quaternion;
  nearDepth: number;
}

const FAN_HALF_HEIGHT = Math.tan(THREE.MathUtils.degToRad(74) * .5);

export function delugeFrame(camera: THREE.PerspectiveCamera, caster: THREE.Vector3): DelugeFrame {
  const eye = camera.position.clone();
  const rotation = camera.quaternion.clone();
  const forward = new THREE.Vector3(0, 0, -1).applyQuaternion(rotation);
  return {
    eye, rotation, forward,
    right: new THREE.Vector3(1, 0, 0).applyQuaternion(rotation),
    up: new THREE.Vector3(0, 1, 0).applyQuaternion(rotation),
    // Straddle the shoulders in third person; leave air in front of the eye
    // in first person so that even the closest lips stay legible.
    nearDepth: Math.max(12, caster.clone().sub(eye).dot(forward) - 3.8),
  };
}

export function placeDelugeSite(site: DelugeSite, frame: DelugeFrame, out: THREE.Vector3): number {
  const depth = frame.nearDepth + site.depth;
  const halfHeight = depth * FAN_HALF_HEIGHT;
  out.copy(frame.eye).addScaledVector(frame.forward, depth)
    .addScaledVector(frame.right, site.x * halfHeight)
    .addScaledVector(frame.up, site.y * halfHeight);
  return halfHeight * site.radius;
}

/** The lips curve in toward the lane, giving each rank a different profile. */
export function delugeSiteNormal(site: DelugeSite, frame: DelugeFrame): THREE.Vector3 {
  return frame.forward.clone()
    .addScaledVector(frame.right, -.31 * Math.tanh(site.x * .83))
    .addScaledVector(frame.up, -.17 * site.y)
    .normalize();
}

/** Converging lanes use only the committed aim frame. */
export function delugeFreeHeading(
  origin: THREE.Vector3, focus: THREE.Vector3, frame: DelugeFrame, shot: DelugeShot,
): THREE.Vector3 {
  const delta = focus.clone().sub(origin);
  const freeSpread = Math.min(8, Math.max(0, delta.dot(frame.forward)) * .031);
  return delta.addScaledVector(frame.right, shot.spread * freeSpread)
    .addScaledVector(frame.up, shot.wave === 2 ? shot.spread * freeSpread * .61 : 0)
    .normalize();
}
