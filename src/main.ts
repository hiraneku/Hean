import './style.css';
import { GameEngine } from './engine/GameEngine';
import type { HudState } from './types/game';

const root = document.getElementById('game-root')!;
const menuOverlay = document.getElementById('menu-overlay')!;
const btnPlay = document.getElementById('btn-play') as HTMLButtonElement;
const btnReset = document.getElementById('btn-reset') as HTMLButtonElement;

// HUD DOM references
const bossHpFill = document.getElementById('boss-hp-fill')!;
const bossPhaseEl = document.getElementById('boss-phase')!;
const bossStateEl = document.getElementById('boss-state')!;
const beamWarningEl = document.getElementById('beam-warning')!;

const reticleEl = document.getElementById('reticle')!;
const reticleChargeEl = document.getElementById('reticle-charge')!;

const playerHpFill = document.getElementById('player-hp-fill')!;
const playerHpText = document.getElementById('player-hp-text')!;
const playerManaFill = document.getElementById('player-mana-fill')!;
const playerManaText = document.getElementById('player-mana-text')!;

const pillAutoDef = document.getElementById('pill-autodef')!;
const pillOverguard = document.getElementById('pill-overguard')!;
const pillDash = document.getElementById('pill-dash')!;

const statDeflects = document.getElementById('stat-deflects')!;
const statSpeed = document.getElementById('stat-speed')!;
const statFps = document.getElementById('stat-fps')!;

const matchBanner = document.getElementById('match-banner')!;
const bannerTitle = document.getElementById('banner-title')!;
const bannerSub = document.getElementById('banner-sub')!;

// Sandbox toggles
const optAutoDef = document.getElementById('opt-autodef') as HTMLInputElement;
const optInfMana = document.getElementById('opt-infmana') as HTMLInputElement;
const optGodMode = document.getElementById('opt-godmode') as HTMLInputElement;
const optBoss = document.getElementById('opt-boss') as HTMLInputElement;
const optImpact = document.getElementById('opt-impact') as HTMLInputElement;
const optMute = document.getElementById('opt-mute') as HTMLInputElement;

const PHASE_ROMAN = ['', 'PHASE I', 'PHASE II', 'PHASE III'];
const RETICLE_CIRCUMFERENCE = 138.2;

function updateHud(state: HudState): void {
  const bossPct = Math.max(0, Math.min(100, (state.bossHp / state.bossMaxHp) * 100));
  bossHpFill.style.width = `${bossPct.toFixed(1)}%`;
  bossPhaseEl.textContent = PHASE_ROMAN[state.bossPhase];
  bossStateEl.textContent = state.bossStateLabel;

  beamWarningEl.classList.toggle('hidden', !state.bossTelegraphWarning || state.matchStatus !== 'playing');

  const hpPct = Math.max(0, Math.min(100, (state.playerHp / state.playerMaxHp) * 100));
  playerHpFill.style.width = `${hpPct.toFixed(1)}%`;
  playerHpText.textContent = `${Math.ceil(state.playerHp)}`;

  const manaPct = Math.max(0, Math.min(100, (state.playerMana / state.playerMaxMana) * 100));
  playerManaFill.style.width = `${manaPct.toFixed(1)}%`;
  playerManaText.textContent = `${Math.round(state.playerMana)}`;

  // Reticle charge ring & Overguard glow
  reticleEl.classList.toggle('overguard', state.overguardActive);
  const dashOff = RETICLE_CIRCUMFERENCE * (1 - state.beamChargeRatio);
  reticleChargeEl.setAttribute('stroke-dashoffset', dashOff.toFixed(1));

  // Status pills
  pillAutoDef.textContent = engine.sandbox.autoDefense ? 'AUTO HEX SHIELD: ON' : 'AUTO HEX SHIELD: OFF';
  pillAutoDef.className = engine.sandbox.autoDefense ? 'pill pill-cyan' : 'pill pill-dim';

  pillOverguard.className = state.overguardActive ? 'pill pill-cyan' : 'pill pill-dim';
  pillOverguard.textContent = state.overguardActive ? 'OVERGUARD REFLECT!' : 'RMB REFLECT';

  if (state.dashCooldownRatio <= 0.01) {
    pillDash.className = 'pill pill-ready';
    pillDash.textContent = 'SHIFT DASH READY';
  } else {
    pillDash.className = 'pill pill-dim';
    pillDash.textContent = `DASH ${Math.round((1 - state.dashCooldownRatio) * 100)}%`;
  }

  statDeflects.textContent = `${state.autoDeflectCount}`;
  statSpeed.textContent = `${state.speed}`;
  statFps.textContent = `${state.fps}`;

  // Victory / Defeat banner
  if (state.matchStatus === 'playing') {
    matchBanner.classList.add('hidden');
  } else {
    matchBanner.classList.remove('hidden');
    if (state.matchStatus === 'victory') {
      bannerTitle.textContent = 'VICTORY';
      bannerTitle.className = 'banner-title';
      bannerSub.textContent = `Archmage dikalahkan · ${state.autoDeflectCount} Hex Deflects · Tekan R untuk Rematch`;
    } else {
      bannerTitle.textContent = 'SHATTERED';
      bannerTitle.className = 'banner-title defeat';
      bannerSub.textContent = 'Tekan R untuk bangkit & mengulang duel';
    }
  }
}

const engine = new GameEngine(root, updateHud, (locked) => {
  menuOverlay.classList.toggle('hidden', locked);
  btnPlay.textContent = locked ? 'LANJUTKAN DUEL' : 'LANJUTKAN / MULAI DUEL';
});

btnPlay.addEventListener('click', () => {
  engine.startPlay();
});

btnReset.addEventListener('click', () => {
  engine.resetMatch();
  engine.startPlay();
});

optAutoDef.addEventListener('change', () => {
  engine.sandbox.autoDefense = optAutoDef.checked;
});
optInfMana.addEventListener('change', () => {
  engine.sandbox.infiniteMana = optInfMana.checked;
});
optGodMode.addEventListener('change', () => {
  engine.sandbox.godMode = optGodMode.checked;
});
optBoss.addEventListener('change', () => {
  engine.sandbox.bossActive = optBoss.checked;
});
optImpact.addEventListener('change', () => {
  engine.sandbox.impactFrames = optImpact.checked;
});
optMute.addEventListener('change', () => {
  engine.audio.setMuted(optMute.checked);
});

// Expose debug handle for automated inspection & tuning
(window as unknown as { __hean?: GameEngine }).__hean = engine;
