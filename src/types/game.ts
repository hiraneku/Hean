import * as THREE from 'three';

export type Team = 'player' | 'boss';

export type ImpactFrameStyle = 'none' | 'halftone' | 'silhouette';

export interface BoxObstacle {
  box: THREE.Box3;
  center: THREE.Vector3;
  size: THREE.Vector3;
  mesh: THREE.Mesh;
}

export interface RayHit {
  point: THREE.Vector3;
  normal: THREE.Vector3;
  distance: number;
  isGround: boolean;
}

export interface SandboxConfig {
  autoDefense: boolean;
  infiniteMana: boolean;
  godMode: boolean;
  bossActive: boolean;
  impactFrames: boolean;
  slowMo: boolean;
  targetLock: boolean;
  showTouchControls: boolean;
}

export interface HudState {
  playerHp: number;
  playerMaxHp: number;
  playerMana: number;
  playerMaxMana: number;
  dashCooldownRatio: number; // 0 = ready, 1 = just used
  beamChargeRatio: number; // 0..1
  overguardActive: boolean;
  autoDeflectCount: number;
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
  slowMo: boolean;
  autoDefense: boolean;
}
