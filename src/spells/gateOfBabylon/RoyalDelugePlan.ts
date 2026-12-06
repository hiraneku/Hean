import * as THREE from 'three';
import type { RoyalWeaponVariant } from './GateOfBabylonConfig';

export const ROYAL_DELUGE = {
  manaCost: 40,
  cooldownSeconds: 9,
  durationSeconds: 3.3,
  firstFireAt: .284,
  fireInterval: .064,
  portalTailSeconds: .28,
  settleSeconds: .66,
} as const;

export const DELUGE_WAVES = [
  { name: 'Spear Rain', drawIn: .104, peekHold: .044, windUp: .056, snap: .033 },
  { name: 'Sword Sweep', drawIn: .122, peekHold: .053, windUp: .064, snap: .038 },
  { name: 'High Volley', drawIn: .136, peekHold: .061, windUp: .081, snap: .044 },
  { name: 'Royal Treasure', drawIn: .222, peekHold: .114, windUp: .178, snap: .066 },
] as const;

export const DELUGE_RELICS = {
  spear: { damage: 2.4, speed: 279, trail: .47, width: .75 },
  sword: { damage: 2.75, speed: 230, trail: .54, width: 1.06 },
  axe: { damage: 3.7, speed: 202, trail: .61, width: 1.36 },
  royal: { damage: 42, speed: 297, trail: .77, width: 2.46 },
} as const satisfies Record<RoyalWeaponVariant, { damage: number; speed: number; trail: number; width: number }>;

export type DelugeWave = 0 | 1 | 2 | 3;

export interface DelugeSite {
  x: number;
  y: number;
  depth: number;
  radius: number;
}

// Five bowed ranks, rising and receding from the caster's shoulders. These
// are angles at a reference lens, not NDC coordinates fitted to the viewport.
// The wings deliberately continue outside the camera at ordinary FOVs.
const BANDS = [
  { lanes: [.382, .86, 1.44],             y: -.375, bend: .12,  depth: 0,  radius: .123 },
  { lanes: [.277, .59, 1.02, 1.69],       y: -.051, bend: .08,  depth: 3,  radius: .103 },
  { lanes: [.402, .69, 1.06, 1.52, 2.04], y:  .240, bend: .115, depth: 7,  radius: .113 },
  { lanes: [.239, .55, .90, 1.27, 1.66, 2.36], y: .667, bend: -.06, depth: 12, radius: .101 },
  { lanes: [.269, .59, .95, 1.38, 1.86], y: 1.026, bend: -.12, depth: 19, radius: .089 },
] as const;

// Braided left/right releases: the inner lanes introduce each phrase; the high
// and outer mouths answer without leaving a long stretch of offscreen fire.
const PAIRS = [
  [1, 0], [0, 0], [2, 0], [1, 2], [3, 1], [2, 3],
  [0, 1], [2, 1], [3, 0], [1, 1], [3, 3], [4, 1], [1, 3], [3, 4],
  [0, 2], [2, 2], [3, 2], [4, 0], [2, 4], [4, 2], [3, 5], [4, 3], [4, 4],
] as const;

function mirroredSite(band: number, lane: number, side: number): DelugeSite {
  const { lanes, y, bend, depth, radius } = BANDS[band];
  const x = lanes[lane];
  const wing = x / lanes[lanes.length - 1];
  const drift = Math.sin((band + 1) * 7.3 + lane * 4.1 + side);
  return {
    x: side * x + drift * .026,
    y: y + bend * wing ** 1.45 + drift * .029,
    depth: depth + 2.7 * (1 - wing ** 2) + drift * 1.15,
    radius: radius * (1 + drift * .13),
  };
}

export const DELUGE_SITES: readonly DelugeSite[] = [
  ...PAIRS.flatMap(([band, lane]) => [-1, 1].map(side => mirroredSite(band, lane, side))),
  { x: 0, y: 1.19, depth: 24, radius: .095 },
  { x: 0, y: .318, depth: 3.5, radius: .163 }, // Crown, between the aim lane and the upper ranks.

];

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
  { count: 12, variants: ['spear'] },
  { count: 16, variants: ['sword'] },
  { count: 19, variants: [
    'sword', 'spear', 'sword', 'spear', 'axe', 'sword', 'axe', 'spear',
    'spear', 'sword', 'spear', 'sword', 'axe', 'sword', 'spear', 'sword', 'axe', 'spear', 'axe',
  ] },
  { count: 1, variants: ['royal'] },
] as const satisfies readonly { count: number; variants: readonly RoyalWeaponVariant[] }[];

function buildScore(): DelugeShot[] {
  const shots: DelugeShot[] = [];
  SALVOS.forEach(({ count, variants }, index) => {
    const wave = index as DelugeWave;
    const beat = DELUGE_WAVES[wave];
    const moveTime = beat.drawIn + beat.windUp + beat.snap;
    for (let lane = 0; lane < count; lane++) {
      const slot = shots.length;
      const { x, y } = DELUGE_SITES[slot];
      const fireAt = ROYAL_DELUGE.firstFireAt + slot * ROYAL_DELUGE.fireInterval;
      const latestDraw = fireAt - moveTime - beat.peekHold;
      // Arm the whole curtain just after it opens, but save the royal relic's
      // longer reveal for the finale. Waiting blades cannot hit until release.
      const drawAt = wave === 3 ? latestDraw : Math.min(latestDraw, .105 + ((slot * 7) % 11) * .014);
      shots.push({
        slot, wave, variant: variants[lane % variants.length],
        drawAt, peekHold: fireAt - drawAt - moveTime, fireAt,
        seed: (slot * 1.618 + wave * 2.31) % 9.7,
        bank: wave === 3 ? -.10 : wave === 2 ? .13 + .13 * THREE.MathUtils.clamp(y, 0, 1) : Math.sign(x) * (wave === 0 ? .13 : .21),
        spread: wave === 3 ? 0 : ((lane % 5) - 2) * .42,
        accent: lane % 4 === 0,
      });
    }
  });
  return shots;
}

export const DELUGE_SHOTS: readonly DelugeShot[] = buildScore();
export const DELUGE_DRAW_ORDER = [...DELUGE_SHOTS].sort((a, b) => a.drawAt - b.drawAt);
export const DELUGE_CROWN = DELUGE_SHOTS[DELUGE_SHOTS.length - 1];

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
    // The front rank straddles the shoulders in third person. In first person,
    // keep a few metres of air in front of the eye so the lips stay legible.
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
