import * as THREE from 'three';
import type { ActiveGrimoireHud } from '../spells/SpellTypes';
import type { EnkiduRejection, EnkiduStatus } from '../spells/EnkiduConfig';
import type { SpeechStatus } from '../spells/CursedSpeechConfig';
import type { EaStatus } from '../spells/EaConfig';
import type { BoogieStatus } from '../spells/BoogieWoogieConfig';
import type { RoyalAimMode } from '../spells/gateOfBabylon/RoyalGuidance';
import type { JugonPreset } from '../spells/JugonDeck';
import type { LimitlessHud } from '../spells/LimitlessConfig';
import type { StarMagicHud } from '../spells/StarMagicConfig';
import type { DefenseId } from '../defense/DefenseCatalog';

export type Team = 'player' | 'boss';

export type ImpactFrameStyle = 'none' | 'halftone' | 'silhouette' | 'dismantle' | 'wcs' | 'black_flash' | 'shrine' | 'jugon_crush';

export type BossDifficulty = 'zen' | 'normal' | 'hyper';

export type ArenaTheme = 'daylight' | 'sunset' | 'eclipse';

export type GraphicsQuality = 'high' | 'balanced' | 'lite';

export interface BoxObstacle {
  box: THREE.Box3;
  center: THREE.Vector3;
  size: THREE.Vector3;
  mesh: THREE.Mesh;
  breakable?: boolean;
  intact?: boolean;
  hp?: number;
  maxHp?: number;
  // Dismantle real-mesh slicing restoration & solid OBB metadata
  originalGeo?: THREE.BufferGeometry;
  originalMat?: THREE.Material | THREE.Material[];
  originalBox?: THREE.Box3;
  originalCenter?: THREE.Vector3;
  originalSize?: THREE.Vector3;
  slicedCount?: number;
  cutGlowMat?: THREE.MeshStandardMaterial;
  cutGlowAge?: number;
  isSlicedChunk?: boolean;
  isRotated?: boolean;
  // Outer mountains are an arrest surface for Ea, not pulverizable cover.
  eaBedrock?: boolean;
}

export interface RayHit {
  point: THREE.Vector3;
  normal: THREE.Vector3;
  distance: number;
  isGround: boolean;
  obstacle?: BoxObstacle;
}

/** Skill-impact accessibility scalars (0..1.5 multipliers). */
export interface EffectIntensityConfig {
  cameraShake: number;
  screenFlash: number;
  fovPunch: number;
}

export interface SandboxConfig {
  autoDefense: boolean;
  infiniteMana: boolean;
  godMode: boolean;
  bossActive: boolean;
  bossDifficulty: BossDifficulty;
  arenaTheme: ArenaTheme;
  graphicsQuality: GraphicsQuality;
  cameraSensitivity: number; // 0.4 .. 2.2 multiplier
  baseFov: number; // 60 .. 105 deg
  impactFrames: boolean;
  slowMo: boolean;
  targetLock: boolean;
  firstPerson: boolean;
  ragdollCamera: boolean;
  showTouchControls: boolean;
  /** Accessibility: soften or amplify camera shake / flash / FOV kick. */
  effectIntensity: EffectIntensityConfig;
  /** Debug: draw the Gate of Babylon orbit ring + slot markers. */
  showGateDebug: boolean;
}

export type EpicNoticeTone = 'cyan' | 'gold' | 'crimson' | 'violet';

export interface EpicNotice {
  id: number;
  text: string;
  tone: EpicNoticeTone;
}

export interface RoyalDelugeStatus {
  active: boolean;
  cooldown: number;
  landed: boolean;
}

export interface HudState {
  playerHp: number;
  playerMaxHp: number;
  playerMana: number;
  playerMaxMana: number;
  dashCooldownRatio: number; // 0 = ready, 1 = just used
  salvoCooldownRatio: number; // 0 = ready, 1 = Signature just used
  salvoActive: boolean;
  enkiduStatus: EnkiduStatus | null;
  enkiduHint: EnkiduRejection | null;
  ea: EaStatus;
  speech: SpeechStatus;
  jugonPreset: JugonPreset;
  wcsChantStage: 0 | 1 | 2 | 3;
  blinkCooldownRatio: number; // 0 = ready, 1 = just used (Stage 10 C3 Arcane Blink)
  blinkCharges: number;
  blinkMaxCharges: number;
  boogie: BoogieStatus;
  rctCooldownRatio: number; // 0 = ready, 1 = just used (RCT · Domain Amplification)
  domainAmpActive: boolean;
  domainAmpAbsorbs: number;
  zoneTimer: number; // > 0 while Black Flash 120% ZONE STATE is active
  zoneMaxDuration: number;
  airStepCharges: number;
  airStepMaxCharges: number;
  airStepCooldownRatio: number;
  chainsawActive: boolean;
  shrineActiveTimer: number;
  shrineMaxDuration: number;
  shrineCooldownRatio: number;
  inShrineDomain: boolean;
  isFlying: boolean;
  isSliding: boolean;
  beamChargeRatio: number; // 0..1
  royalDeluge: RoyalDelugeStatus;
  gateReadyRatio: number;
  gateAimMode: RoyalAimMode;
  playerLaunched: boolean;
  nearWallForKick: boolean;
  perfectDodgeTimer: number; // > 0 while Instant Zoltraak overcharge is active
  beamClashActive: boolean;
  beamClashProgress: number; // 0 (Boss winning) .. 1 (Player winning)
  autoDeflectCount: number;
  /** 0..4 distinct threat impacts on the strongest active Passive Barrier panel. */
  aegisResonance: number;
  aegisOvercharged: boolean;
  perfectDodgeCount: number;
  wallKickCount: number;
  beamClashWins: number;
  duelTime: number;
  bossDifficulty: BossDifficulty;
  speed: number;
  bossHp: number;
  bossMaxHp: number;
  bossPhase: 1 | 2 | 3;
  bossStateLabel: string;
  bossTelegraphWarning: boolean;
  matchStatus: 'playing' | 'victory' | 'defeat';
  fps: number;
  locked: boolean;
  targetLock: boolean;
  firstPerson: boolean;
  ragdollCamera: boolean;
  slowMo: boolean;
  autoDefense: boolean;
  /** The selected player defense; exactly one system is enabled at a time. */
  activeDefense: DefenseId;
  /** Original Infinity-inspired nullification bubble; no cooldown while toggled on. */
  infinityActive: boolean;
  epicNotice: EpicNotice | null;
  grimoire: ActiveGrimoireHud;
  limitless: LimitlessHud;
  starMagic: StarMagicHud;
}
