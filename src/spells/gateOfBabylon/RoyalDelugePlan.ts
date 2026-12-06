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
  x: number; // aim-space coordinates, not screen-space quads
  y: number;
  portraitY?: number;
  touchLane: readonly [x: number, y: number];
  depth: number;
  radius: number;
}

// An open fan, with two wings and a central throne. Every slot is a real
// launcher, fitted with clearance for the Armory lens's full launch ripple.
export const DELUGE_SITES: readonly DelugeSite[] = [
  { x: -.80, y: -.205, depth: 3, radius: .128, touchLane: [-.53, -.205] },
  { x: -.419, y: -.287, depth: 4, radius: .123, touchLane: [-.28, -.329] },
  { x:  .419, y: -.287, depth: 4, radius: .123, touchLane: [-.04, -.329] },
  { x:  .80, y: -.205, depth: 3, radius: .128, touchLane: [ .225, -.205] },
  { x: -.82, y: .180, depth: 8, radius: .121, touchLane: [-.68, .070] },
  { x: -.428, y: .160, depth: 6, radius: .122, touchLane: [-.33, .085] },
  { x:  .428, y: .160, depth: 6, radius: .122, touchLane: [ .195, .145] },
  { x:  .82, y: .180, depth: 8, radius: .121, touchLane: [ .70, .285] },
  { x: -.755, y: .580, depth: 14, radius: .116, touchLane: [-.75, .415] },
  { x: -.450, y: .718, depth: 12, radius: .117, touchLane: [-.30, .520] },
  { x:  .450, y: .718, depth: 12, radius: .117, touchLane: [ .30, .520] },
  { x:  .755, y: .580, depth: 14, radius: .116, touchLane: [ .75, .580] },
  { x: 0, y: .528, portraitY: .290, depth: 5, radius: .198, touchLane: [0, .425] },
];
const CROWN_SITE = DELUGE_SITES.length - 1;

export interface DelugeShot {
  slot: number;
  drawAt: number;
  fireAt: number;
  seed: number;
  wave: DelugeWave;
  variant: RoyalWeaponVariant;
  bank: number;
  spread: number;
  accent: boolean;
}

const RANKS = [
  // Answering flanks climb across the three registers.
  { slots: [0, 3, 1, 2, 4, 7, 5, 6, 8, 11, 9, 10], variants: ['spear'] },
  // Sweep the rows, then fire through the centre and return to the wings.
  { slots: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, CROWN_SITE, 0, 1, 2], variants: ['sword'] },
  { slots: [4, 7, 5, 6, 8, 11, 9, 10, 0, 3, 1, 2, 4, 7, 5, 6, 9, 8, 10], variants: [
    'sword', 'spear', 'sword', 'spear', 'axe', 'sword', 'axe', 'spear',
    'spear', 'sword', 'spear', 'sword', 'axe', 'sword', 'spear', 'sword', 'axe', 'spear', 'axe',
  ] },
  { slots: [CROWN_SITE], variants: ['royal'] },
] as const satisfies readonly { slots: readonly number[]; variants: readonly RoyalWeaponVariant[] }[];

function buildScore(): DelugeShot[] {
  const shots: DelugeShot[] = [];
  RANKS.forEach(({ slots, variants }, index) => {
    const wave = index as DelugeWave;
    const beat = DELUGE_WAVES[wave];
    const lead = beat.drawIn + beat.peekHold + beat.windUp + beat.snap;
    slots.forEach((slot, lane) => {
      const { x, y } = DELUGE_SITES[slot];
      const fireAt = ROYAL_DELUGE.firstFireAt + shots.length * ROYAL_DELUGE.fireInterval;
      shots.push({
        slot, wave, variant: variants[lane % variants.length],
        drawAt: fireAt - lead, fireAt,
        seed: (shots.length * 1.618 + wave * 2.31) % 9.7,
        bank: wave === 3 ? -.10 : wave === 2 ? .13 + .13 * Math.max(0, y) : Math.sign(x) * (wave === 0 ? .13 : .21),
        spread: wave === 3 ? 0 : ((lane % 5) - 2) * .42,
        accent: lane % 4 === 0,
      });
    });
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
  aspect: number;
  tanHalfFov: number;
  nearDepth: number;
  portrait: number;
  touchLandscape: boolean;
}

export function delugeFrame(camera: THREE.PerspectiveCamera, firstPerson: boolean, touchControls = false): DelugeFrame {
  const rotation = camera.quaternion.clone();
  const portrait = 1 - THREE.MathUtils.smoothstep(camera.aspect, .64, .95);
  return {
    eye: camera.position.clone(), rotation,
    right: new THREE.Vector3(1, 0, 0).applyQuaternion(rotation),
    up: new THREE.Vector3(0, 1, 0).applyQuaternion(rotation),
    forward: new THREE.Vector3(0, 0, -1).applyQuaternion(rotation),
    aspect: camera.aspect,
    tanHalfFov: Math.tan(THREE.MathUtils.degToRad(camera.getEffectiveFOV()) * .5),
    nearDepth: firstPerson ? 13 : 29,
    portrait,
    touchLandscape: touchControls && camera.aspect >= 1.25,
  };
}

export function placeDelugeSite(site: DelugeSite, frame: DelugeFrame, out: THREE.Vector3): number {
  const depth = frame.nearDepth + site.depth;
  const halfHeight = depth * frame.tanHalfFov;
  // In portrait, fit between the stacked HUD and touch controls. In landscape,
  // the bottom bank leans left to leave the right-thumb action arc clear.
  const [x, y] = frame.touchLandscape ? site.touchLane : [
    site.x * (1 - .06 * frame.portrait),
    THREE.MathUtils.lerp(site.y, site.portraitY ?? site.y * .645 - .176, frame.portrait),
  ];
  out.copy(frame.eye).addScaledVector(frame.forward, depth)
    .addScaledVector(frame.right, x * halfHeight * frame.aspect)
    .addScaledVector(frame.up, y * halfHeight);
  // Bound each disk by the shorter viewport dimension. In portrait the
  // horizontal clearance between mouths is as important as the vertical gap.
  return halfHeight * site.radius * (frame.touchLandscape ? .86 : Math.min(1, frame.aspect));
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
