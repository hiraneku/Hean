import * as THREE from 'three';
import { GATE_OPEN_SECONDS } from './GateOfBabylonConfig.ts';
import type { RoyalWeaponVariant } from './GateOfBabylonConfig';

export interface DelugeSite {
  x: number;
  y: number;
  depth: number;
  radius: number;
}

// Nine bowed ranks frame the arena. These are angles at a reference lens,
// not screen positions: the high ranks and wings extend beyond the camera.
const BANDS = [
  { lanes: [.40, .86, 1.36, 1.96],                     y: -.438, bend: .133, depth: 0,    radius: .118 },
  { lanes: [.28, .61, 1.00, 1.48, 2.25],               y: -.102, bend: .070, depth: 3.6,  radius: .099 },
  { lanes: [.42, .735, 1.058, 1.373, 1.745, 2.15, 2.62],  y: .207, bend: .087, depth: 7.4, radius: .101 },
  { lanes: [.258, .545, .825, 1.131, 1.461, 1.86, 2.35],  y: .570, bend: -.06, depth: 12.6, radius: .092 },
  { lanes: [.235, .508, .78, 1.07, 1.40, 1.81],        y: .884, bend: -.115, depth: 20, radius: .079 },
  { lanes: [.23, .472, .72, .99, 1.29, 1.68],          y: 1.18, bend: -.14, depth: 28, radius: .071 },
  { lanes: [.37, .92, 1.58, 2.17],                     y: -.77, bend: .14, depth: 2.2, radius: .084 },
  { lanes: [.28, .67, 1.18, 1.77, 2.38],               y: -1.035, bend: .123, depth: 6.3, radius: .069 },
  { lanes: [.255, .515, .805, 1.105, 1.46],            y: 1.487, bend: -.084, depth: 38, radius: .068 },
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
  { x: 0, y: .318, depth: 3.5, radius: .163 }, // The Crown reuses the central blade’s mouth.
];

export const DELUGE_PASSES = 7;
export const DELUGE_SHOT_COUNT = DELUGE_SITES.length * DELUGE_PASSES;
const PORTAL_SWEEP = 1.318;
const FIRST_FIRE = PORTAL_SWEEP + GATE_OPEN_SECONDS;
const BEAT_SECONDS = .044;
const RELICS_PER_BEAT = 2;
// The last beat splits: its blade fires first, then the Crown gets its own beat.
const LAST_FIRE = FIRST_FIRE + DELUGE_SHOT_COUNT / RELICS_PER_BEAT * BEAT_SECONDS;
const FLIGHT_SECONDS = 4.6;
export const DELUGE_DISPERSE_SECONDS = .18;

export const ROYAL_DELUGE = {
  manaCost: 40,
  cooldownSeconds: 21,
  durationSeconds: LAST_FIRE + .008,
  openingSweepSeconds: PORTAL_SWEEP,
  firstFireAt: FIRST_FIRE,
  beatSeconds: BEAT_SECONDS,
  relicsPerBeat: RELICS_PER_BEAT,
  maxFlightSeconds: FLIGHT_SECONDS,
  refillSeconds: .18,
  portalTailSeconds: .42,
  closingSweepSeconds: .50,
  settleSeconds: 1.13,
} as const;

// An independent, finite bank leaves Armory and boss bolts their original room.
// Leave room for every relic in flight, including those dispersing on Hex.
export const DELUGE_BOLT_BUDGET = DELUGE_SITES.length + (Math.ceil((FLIGHT_SECONDS + DELUGE_DISPERSE_SECONDS) / BEAT_SECONDS) + 1) * RELICS_PER_BEAT;

export const DELUGE_WAVES = [
  { name: 'Vanguard', drawIn: .116, peekHold: .050, windUp: .061, snap: .033 },
  { name: 'Sword Sweep', drawIn: .126, peekHold: .058, windUp: .066, snap: .036 },
  { name: 'High Volley', drawIn: .141, peekHold: .058, windUp: .080, snap: .042 },
  { name: 'Goldfall', drawIn: .154, peekHold: .073, windUp: .094, snap: .044 },
  { name: 'Royal Treasure', drawIn: .244, peekHold: .148, windUp: .203, snap: .068 },
] as const;

export const DELUGE_PRESSURE = {
  guardCapacity: 12,
  guardBreakRecovery: 1.35,
  staggerThreshold: 46,
  staggerDecay: 17,
  staggerSeconds: .46,
  staggerRecovery: 2.4,
  staggerImpulse: 45,
  crownHitstop: .104,
  crownLaunchSeconds: 1.4,
} as const;

// Axes crack guard/stone faster; the Crown spends its power in one real hit.
export const DELUGE_RELICS = {
  spear: { damage: 1.45, knockback: 3.1, guard: 1.65, stagger: 2.2, stone: 10, speed: 289, trail: .51, width: .87 },
  sword: { damage: 1.85, knockback: 3.8, guard: 1.35, stagger: 2.45, stone: 15, speed: 242, trail: .58, width: 1.17 },
  axe: { damage: 2.8, knockback: 6.2, guard: 3.6, stagger: 5.2, stone: 28, speed: 212, trail: .66, width: 1.47 },
  royal: { damage: 160, knockback: 174, guard: DELUGE_PRESSURE.guardCapacity, stagger: 0, stone: 160, speed: 320, trail: .99, width: 3.14 },
} as const satisfies Record<RoyalWeaponVariant, {
  damage: number; knockback: number; guard: number; stagger: number; stone: number; speed: number; trail: number; width: number;
}>;

export const DELUGE_CROWN_WAVE = 4;
export type DelugeWave = 0 | 1 | 2 | 3 | typeof DELUGE_CROWN_WAVE;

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
  pass: number;
  variant: RoyalWeaponVariant;
  bank: number;
  spread: number;
  accent: boolean;
  /** One audible transient for the pair (or for the single Crown). */
  lead: boolean;
}

const SALVOS = [
  { count: 20, variants: ['spear', 'spear', 'sword', 'sword', 'sword'] },
  { count: 2 * DELUGE_SITES.length - 20, variants: ['sword'] },
  { count: 2 * DELUGE_SITES.length, variants: ['sword', 'sword', 'spear', 'sword', 'axe', 'sword', 'sword', 'spear', 'sword', 'axe', 'sword'] },
  { count: (DELUGE_PASSES - 4) * DELUGE_SITES.length - 1, variants: ['sword', 'sword', 'sword', 'axe', 'sword', 'spear', 'sword', 'sword', 'sword', 'sword'] },
  { count: 1, variants: ['royal'] },
] as const satisfies readonly { count: number; variants: readonly RoyalWeaponVariant[] }[];

const SCORE = SALVOS.flatMap(({ count, variants }, wave) =>
  Array.from({ length: count }, (_, i) => ({ wave: wave as DelugeWave, variant: variants[i % variants.length] })),
);

export const DELUGE_RELIC_COUNTS = SCORE.reduce((counts, { variant }) => {
  counts[variant]++;
  return counts;
}, { spear: 0, sword: 0, axe: 0, royal: 0 });

const crownBeat = DELUGE_WAVES[DELUGE_CROWN_WAVE];
export const DELUGE_CROWN_DRAW_AT = LAST_FIRE - crownBeat.drawIn - crownBeat.peekHold - crownBeat.windUp - crownBeat.snap;

function gcd(a: number, b: number): number {
  while (b !== 0) [a, b] = [b, a % b];
  return a;
}

function passOrder(pass: number): number[] {
  const pairs = PAIRED_SITES.length / 2;
  // Braid opposing lips across the ranks. Each pass rotates the routes so
  // the screen has a new approach, even when the same mouths fire again.
  let stride = [11, 13, 17, 19, 23, 29, 31][pass];
  while (gcd(pairs, stride) > 1) stride--;
  const order = Array.from({ length: pairs }, (_, i) => {
    const pair = ([0, 2, 23, 32, 9, 45, 19][pass] + i * stride) % pairs;
    const left = pair * 2;
    return (pass + i) % 2 === 1 ? [left + 1, left] : [left, left + 1];
  }).flat();
  if (pass === DELUGE_PASSES - 1) order.push(SUMMIT_SLOT, CROWN_SLOT);
  else order.splice(pass === 0 ? 28 : 18, 0, CROWN_SLOT, SUMMIT_SLOT);
  return order;
}

/** Seven visits to each aperture, with at most one relic staged in any mouth. */
export function planDelugeShots(openings: readonly DelugeOpening[]): DelugeShot[] {
  const readyAt = new Array<number>(DELUGE_SITES.length);
  for (const opening of openings) readyAt[opening.slot] = opening.at + GATE_OPEN_SECONDS;
  let order: number[] = [];
  return SCORE.map(({ wave, variant }, index) => {
    const pass = Math.floor(index / DELUGE_SITES.length);
    if (index % DELUGE_SITES.length === 0) order = passOrder(pass);
    const crown = wave === DELUGE_CROWN_WAVE;
    const beatIndex = Math.floor(index / RELICS_PER_BEAT);
    const fireAt = crown ? LAST_FIRE : FIRST_FIRE + beatIndex * BEAT_SECONDS;
    const beat = DELUGE_WAVES[wave];
    const motion = beat.drawIn + beat.windUp + beat.snap;
    const latestDraw = fireAt - motion - beat.peekHold;
    // A late-opening or recently fired gate can fall back in the braid. Never
    // wait for it (or steal the Crown's final mouth) at the cost of a beat.
    const next = order.findIndex(slot => readyAt[slot] <= latestDraw &&
      (slot !== CROWN_SLOT || crown || (pass === 0 ? wave === 1 : pass < DELUGE_PASSES - 1)));
    if (next < 0) throw new Error('Royal Deluge score has no ready aperture');
    const [slot] = order.splice(next, 1);
    // The forming curtain starts full. Returns use short, rolling draw windows
    // to keep the seven passes legible and the number of live models bounded.
    const jitter = ((slot * 3 + pass) % 5) * .022;
    const window = 1.1 + pass * .028;
    const revealAt = pass === 0 ? readyAt[slot] + jitter : Math.max(readyAt[slot], fireAt - window + jitter);
    const drawAt = crown ? DELUGE_CROWN_DRAW_AT : Math.min(latestDraw, revealAt);
    readyAt[slot] = fireAt + ROYAL_DELUGE.refillSeconds;
    const { x, y } = DELUGE_SITES[slot];
    const overhead = wave === 2 || wave === 3;
    return {
      slot, pass, wave, variant, drawAt, fireAt, peekHold: fireAt - drawAt - motion,
      seed: (slot * 1.618 + index * .51) % 9.7,
      bank: crown ? -.10 : overhead ? .11 + .12 * THREE.MathUtils.clamp(y, 0, 1) : Math.sign(x) * (wave === 0 ? .13 : .19),
      spread: crown ? 0 : ((index % 5) - 2) * (wave === 3 ? .53 : .42),
      lead: index % RELICS_PER_BEAT === 0 || crown,
      accent: index % (RELICS_PER_BEAT * 5) === 0 || crown,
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
    .addScaledVector(frame.up, shot.pass > 0 && shot.variant !== 'royal' ? shot.spread * freeSpread * .61 : 0)
    .normalize();
}
