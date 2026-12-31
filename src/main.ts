import './style.css';
import { ENKIDU } from './spells/EnkiduConfig';
import { SPEECH_COMMANDS, speechWordActive } from './spells/CursedSpeechConfig';
import { SpeechHud } from './ui/SpeechHud';
import { setText, setClass, addClasses, removeClasses, setClassName, setChecked, setAttribute, setStyleProperty } from './ui/dom';
import { EA, EA_LABEL } from './spells/EaConfig';
import { GameEngine } from './engine/GameEngine';
import { getSpellBehavior } from './spells/SpellBehavior.ts';
import { GrimoireUI } from './ui/GrimoireUI';
import { JugonDeckUI } from './ui/JugonDeckUI';
import type { ArenaTheme, BossDifficulty, GraphicsQuality, HudState } from './types/game';

const root = document.getElementById('game-root')!;
const menuOverlay = document.getElementById('menu-overlay')!;
const menuCard = menuOverlay.querySelector('.menu-card') as HTMLElement;
const grimoireRoot = document.getElementById('grimoire-root')!;
const btnPlay = document.getElementById('btn-play') as HTMLButtonElement;
const btnReset = document.getElementById('btn-reset') as HTMLButtonElement;
const btnFullscreen = document.getElementById('btn-fullscreen') as HTMLButtonElement;
const btnRematch = document.getElementById('btn-rematch') as HTMLButtonElement;
// HUD DOM references
const bossHpFill = document.getElementById('boss-hp-fill')!;
const bossPhaseEl = document.getElementById('boss-phase')!;
const bossStateEl = document.getElementById('boss-state')!;
const bossSilenceEl = document.getElementById('boss-silence')!;
const bossSilenceTimeEl = document.getElementById('boss-silence-time')!;
const beamWarningEl = document.getElementById('beam-warning')!;
const launchWarningEl = document.getElementById('launch-warning')!;
const perfectDodgeBadgeEl = document.getElementById('perfect-dodge-badge')!;
const epicNotifyEl = document.getElementById('epic-notify')!;
const epicNotifyFullEl = document.getElementById('epic-notify-full')!;
const epicNotifyCompactEl = document.getElementById('epic-notify-compact')!;
const clashBarWrapEl = document.getElementById('clash-bar-wrap')!;
const clashFillPlayerEl = document.getElementById('clash-fill-player')!;

const reticleChargeEl = document.getElementById('reticle-charge')!;
const reticleEl = document.getElementById('reticle')!;
const reticleGateEl = document.getElementById('reticle-gate')!;
const limitlessHudEl = document.getElementById('limitless-hud')!;
const starHudEl = document.getElementById('star-hud')!;
const smStarEls = [0, 1, 2, 3, 4].map(i => document.getElementById(`sm-star-${i}`)!);
const smNodeHasta = document.getElementById('sm-node-hasta')!;
const smHastaState = document.getElementById('sm-hasta-state')!;
const smHastaFill = document.getElementById('sm-hasta-fill')!;
const smNodeFlagellum = document.getElementById('sm-node-flagellum')!;
const smFlagState = document.getElementById('sm-flag-state')!;
const smFlagFill = document.getElementById('sm-flag-fill')!;
const smNodeConjunction = document.getElementById('sm-node-conjunction')!;
const smConjState = document.getElementById('sm-conj-state')!;
const smConjFill = document.getElementById('sm-conj-fill')!;
const smNodeScutum = document.getElementById('sm-node-scutum')!;
const smScutumState = document.getElementById('sm-scutum-state')!;
const smScutumFill = document.getElementById('sm-scutum-fill')!;
const lmNodeBlue = document.getElementById('lm-node-blue')!;
const lmNodeRed = document.getElementById('lm-node-red')!;
const lmNodePurple = document.getElementById('lm-node-purple')!;
const lmBlueState = document.getElementById('lm-blue-state')!;
const lmRedState = document.getElementById('lm-red-state')!;
const lmPurpleState = document.getElementById('lm-purple-state')!;
const lmBlueFill = document.getElementById('lm-blue-fill')! as HTMLElement;
const lmRedFill = document.getElementById('lm-red-fill')! as HTMLElement;
const lmPurpleFill = document.getElementById('lm-purple-fill')! as HTMLElement;
const lmLinkA = document.getElementById('lm-link-a')!;
const lmChainStatusEl = document.getElementById('lm-chain-status')!;
const lmChainStatusText = lmChainStatusEl.querySelector('span')!;
const lmLinkB = document.getElementById('lm-link-b')!;
const sliderShake = document.getElementById('slider-shake') as HTMLInputElement;
const valShake = document.getElementById('val-shake')!;
const sliderFlash = document.getElementById('slider-flash') as HTMLInputElement;
const valFlash = document.getElementById('val-flash')!;
const sliderFovPunch = document.getElementById('slider-fovpunch') as HTMLInputElement;
const valFovPunch = document.getElementById('val-fovpunch')!;

const playerHpFill = document.getElementById('player-hp-fill')!;
const playerHpText = document.getElementById('player-hp-text')!;
const playerManaFill = document.getElementById('player-mana-fill')!;
const playerManaText = document.getElementById('player-mana-text')!;

const pillMode = document.getElementById('pill-mode')!;
const pillAutoDef = document.getElementById('pill-autodef')!;
const pillInfinity = document.getElementById('pill-infinity')!;

const btnHudInfinity = document.getElementById('btn-hud-infinity') as HTMLButtonElement;
const btnHudPov = document.getElementById('btn-hud-pov') as HTMLButtonElement;
const btnHudLock = document.getElementById('btn-hud-lock') as HTMLButtonElement;
const btnHudReset = document.getElementById('btn-hud-reset') as HTMLButtonElement;
const btnHudMenu = document.getElementById('btn-hud-menu') as HTMLButtonElement;

// Desktop Bottom-Center Unified Grimoire & Cooldown Dock
const hudDockDeckBtn = document.getElementById('hud-dock-deck-btn') as HTMLButtonElement;
const hudDockDeckLabel = document.getElementById('hud-dock-deck-label')!;
const gdockSlotPrimary = document.getElementById('gdock-slot-primary')!;
const gdockSlotHeavy = document.getElementById('gdock-slot-heavy')!;
const gdockSlotSignature = document.getElementById('gdock-slot-signature')!;
const gdockSlotUtility = document.getElementById('gdock-slot-utility')!;
const gdockLabelPrimary = document.getElementById('gdock-label-primary')!;
const gdockLabelHeavy = document.getElementById('gdock-label-heavy')!;
const gdockLabelSignature = document.getElementById('gdock-label-signature')!;
const gdockLabelUtility = document.getElementById('gdock-label-utility')!;
const gdockStatHeavy = document.getElementById('gdock-stat-heavy')!;
const gdockKeyHeavy = document.getElementById('gdock-key-heavy')!;
const gdockStatSalvo = document.getElementById('gdock-stat-salvo')!;
const gdockStatBlink = document.getElementById('gdock-stat-blink')!;
const gdockStatDash = document.getElementById('gdock-stat-dash')!;

const matchBanner = document.getElementById('match-banner')!;
const bannerRank = document.getElementById('banner-rank')!;
const bannerTitle = document.getElementById('banner-title')!;
const bannerSub = document.getElementById('banner-sub')!;
const statEndTime = document.getElementById('stat-end-time')!;
const statEndDeflects = document.getElementById('stat-end-deflects')!;
const statEndDodges = document.getElementById('stat-end-dodges')!;
const statEndWallkicks = document.getElementById('stat-end-wallkicks')!;
const statEndClashes = document.getElementById('stat-end-clashes')!;
const statEndHp = document.getElementById('stat-end-hp')!;

const diffZenBtn = document.getElementById('diff-zen') as HTMLButtonElement;
const diffNormalBtn = document.getElementById('diff-normal') as HTMLButtonElement;
const diffHyperBtn = document.getElementById('diff-hyper') as HTMLButtonElement;

const themeDaylightBtn = document.getElementById('theme-daylight') as HTMLButtonElement;
const themeSunsetBtn = document.getElementById('theme-sunset') as HTMLButtonElement;
const themeEclipseBtn = document.getElementById('theme-eclipse') as HTMLButtonElement;

const povThirdBtn = document.getElementById('pov-third') as HTMLButtonElement;
const povFirstBtn = document.getElementById('pov-first') as HTMLButtonElement;

const gfxHighBtn = document.getElementById('gfx-high') as HTMLButtonElement;
const gfxBalancedBtn = document.getElementById('gfx-balanced') as HTMLButtonElement;
const gfxLiteBtn = document.getElementById('gfx-lite') as HTMLButtonElement;

const tabBtnVisual = document.getElementById('tab-btn-visual') as HTMLButtonElement;
const tabBtnGrimoire = document.getElementById('tab-btn-grimoire') as HTMLButtonElement;
const tabBtnControls = document.getElementById('tab-btn-controls') as HTMLButtonElement;
const tabPanelVisual = document.getElementById('tab-panel-visual')!;
const tabPanelGrimoire = document.getElementById('tab-panel-grimoire')!;
const tabPanelControls = document.getElementById('tab-panel-controls')!;

const sliderSens = document.getElementById('slider-sens') as HTMLInputElement;
const valSens = document.getElementById('val-sens')!;
const sliderFov = document.getElementById('slider-fov') as HTMLInputElement;
const valFov = document.getElementById('val-fov')!;

// Mobile Touch UI DOM
const touchUi = document.getElementById('touch-ui')!;
const touchLeftZone = document.getElementById('touch-left-zone')!;
const touchLookZone = document.getElementById('touch-look-zone')!;
const joyBase = document.getElementById('joy-base')!;
const joyKnob = document.getElementById('joy-knob')!;

const tbtnFire = document.getElementById('tbtn-fire') as HTMLButtonElement;
const tbtnFireLabel = document.getElementById('tbtn-fire-label')!;
const tbtnFireHint = document.getElementById('tbtn-fire-hint')!;
const tbtnDash = document.getElementById('tbtn-dash') as HTMLButtonElement;
const tbtnDashLabel = document.getElementById('tbtn-dash-label')!;
const tbtnSalvo = document.getElementById('tbtn-salvo') as HTMLButtonElement;
const tbtnSalvoLabel = document.getElementById('tbtn-salvo-label')!;
const tbtnSalvoHint = document.getElementById('tbtn-salvo-hint')!;
const enkiduHints = { range: 'JAUH', sight: 'LIHAT', formation: 'RUANG', busy: 'SIBUK' } as const;
const enkiduActions = { opening: 'BATAL', bound: 'LEPAS', retract: 'TARIK', miss: 'LOLOS', shatter: 'PUTUS' } as const;
const tbtnBlink = document.getElementById('tbtn-blink') as HTMLButtonElement;
const tbtnBlinkLabel = document.getElementById('tbtn-blink-label')!;
const tbtnDeck = document.getElementById('tbtn-deck') as HTMLButtonElement;
const tbtnDeckSub = document.getElementById('tbtn-deck-sub')!;
const tbtnInfinity = document.getElementById('tbtn-infinity') as HTMLButtonElement;
const tbtnInfinityState = document.getElementById('tbtn-infinity-state')!;
const tbtnBeam = document.getElementById('tbtn-beam') as HTMLButtonElement;
const tbtnBeamLabel = document.getElementById('tbtn-beam-label')!;
const tbtnBeamHint = document.getElementById('tbtn-beam-hint')!;
const tbtnUp = document.getElementById('tbtn-up') as HTMLButtonElement;
const tbtnDown = document.getElementById('tbtn-down') as HTMLButtonElement;
const tbtnUpLabel = document.getElementById('tbtn-up-label')!;
const tbtnDownLabel = document.getElementById('tbtn-down-label')!;

// Sandbox toggles
const optTouch = document.getElementById('opt-touch') as HTMLInputElement;
const optFpv = document.getElementById('opt-fpv') as HTMLInputElement;
const optRagdoll = document.getElementById('opt-ragdoll') as HTMLInputElement;
const optLock = document.getElementById('opt-lock') as HTMLInputElement;
const optAutoDef = document.getElementById('opt-autodef') as HTMLInputElement;
const optInfinity = document.getElementById('opt-infinity') as HTMLInputElement;
const optScutum = document.getElementById('opt-scutum') as HTMLInputElement;
const optAtrumScutum = document.getElementById('opt-atrum-scutum') as HTMLInputElement;
const optInfMana = document.getElementById('opt-infmana') as HTMLInputElement;
const optGodMode = document.getElementById('opt-godmode') as HTMLInputElement;
const optBoss = document.getElementById('opt-boss') as HTMLInputElement;
const optGateDebug = document.getElementById('opt-gatedebug') as HTMLInputElement;
const optImpact = document.getElementById('opt-impact') as HTMLInputElement;
const optMute = document.getElementById('opt-mute') as HTMLInputElement;

const PHASE_ROMAN = ['', 'PHASE I', 'PHASE II', 'PHASE III'];
const RETICLE_CIRCUMFERENCE = 138.2;
const GATE_RING_CIRCUMFERENCE = 2 * Math.PI * 27;
reticleGateEl.setAttribute('stroke-dasharray', GATE_RING_CIRCUMFERENCE.toFixed(1));
let lastEpicNoticeId = 0;

function syncDefenseControls(activeDefense: HudState['activeDefense'], infinityActive: boolean): void {
  setChecked(optAutoDef, activeDefense === 'hex_aegis');
  setChecked(optInfinity, activeDefense === 'infinity_veil');
  setChecked(optScutum, activeDefense === 'quartile_scutum');
  setChecked(optAtrumScutum, activeDefense === 'quintile_atrum_scutum');
  setClass(btnHudInfinity, 'active', infinityActive);
  setText(btnHudInfinity, infinityActive ? '∞ ON' : '∞ OFF');
  btnHudInfinity.setAttribute('aria-pressed', String(infinityActive));
  setClassName(pillInfinity, infinityActive ? 'pill pill-infinity' : 'pill pill-dim');
  setText(pillInfinity, infinityActive ? '∞ NULLIFY' : '∞ OFF');
  setClass(tbtnInfinity, 'active', infinityActive);
  tbtnInfinity.setAttribute('aria-pressed', String(infinityActive));
  setText(tbtnInfinityState, infinityActive ? 'ON' : 'OFF');
}

// The menu is reachable from a finished duel (Esc unlocks the pointer), so
// remember the last result to restart instead of resuming a defeated run.
let lastMatchStatus: HudState['matchStatus'] = 'playing';

function syncTouchUiVisibility(playing: boolean): void {
  const show = playing && engine.sandbox.showTouchControls;
  touchUi.classList.toggle('hidden', !show);
}

function setFill(el: HTMLElement, ratio: number): void {
  const clamped = Math.max(0, Math.min(1, ratio));
  const value = `scaleX(${clamped.toFixed(3)})`;
  if (el.style.transform !== value) el.style.transform = value;
}

/** Compact Limitless readout only while Deck C's family is actually carried. */
function syncLimitlessHud(state: HudState): void {
  const lm = state.limitless;
  const show = lm.visible && state.locked && state.matchStatus === 'playing';
  setClass(limitlessHudEl, 'hidden', !show);
  if (!show) return;

  const blueCooling = lm.blue.cooldownRatio > .01;
  const redCooling = lm.red.cooldownRatio > .01;
  const purpleCooling = lm.purple.cooldownRatio > .01;
  const redCharging = lm.red.chargeRatio > .01;

  setClass(lmNodeBlue, 'active', lm.blue.active);
  setClass(lmNodeBlue, 'cooling', !lm.blue.active && blueCooling);
  setClass(lmNodeRed, 'active', redCharging);
  setClass(lmNodeRed, 'ready', lm.red.charged);
  setClass(lmNodeRed, 'cooling', !redCharging && redCooling);
  setClass(lmNodePurple, 'active', lm.purple.fused);
  setClass(lmNodePurple, 'ready', lm.purple.armed);
  setClass(lmNodePurple, 'cooling', !lm.purple.fused && purpleCooling);

  setText(
    lmBlueState,
    lm.blue.steering ? 'SWEEP 360°'
      : lm.blue.active ? 'ANCHORED'
      : lm.blue.canPlace ? 'READY'
      : `${Math.ceil(lm.blue.cooldownRatio * lm.blue.cooldown)}s COOLDOWN`,
  );
  setText(
    lmRedState,
    redCharging ? `${Math.round(lm.red.chargeRatio * 100)}% ${lm.red.charged ? 'MAX' : 'CHARGE'}`
      : redCooling ? `${Math.ceil(lm.red.cooldownRatio * lm.red.cooldown)}s`
      : 'TAP / HOLD',
  );
  setText(
    lmPurpleState,
    lm.purple.armed ? `FIRE · ${lm.purple.autoFireIn.toFixed(1)}s`
      : lm.purple.fused ? `CHARGING ${Math.round(lm.purple.chargeRatio * 100)}%`
      : purpleCooling ? `${Math.ceil(lm.purple.cooldownRatio * lm.purple.cooldown)}s`
      : 'NO FUSION',
  );
  const chainText = lm.purple.armed
    ? 'FUSION READY · PRESS E'
    : lm.purple.fused
      ? 'FUSING BLUE + RED'
      : lm.blue.active
        ? 'BLUE FIELD LIVE · FEED RED'
        : 'PLACE BLUE · FEED RED';
  if (lmChainStatusText.textContent !== chainText) setText(lmChainStatusText, chainText);
  setClass(lmChainStatusEl, 'ready', lm.purple.armed);
  setClass(lmChainStatusEl, 'fused', lm.purple.fused && !lm.purple.armed);

  setFill(lmBlueFill, lm.blue.active ? 1 : 1 - lm.blue.cooldownRatio);
  setFill(lmRedFill, redCharging ? lm.red.chargeRatio : 1 - lm.red.cooldownRatio);
  setFill(
    lmPurpleFill,
    lm.purple.armed ? 1
      : lm.purple.fused ? lm.purple.chargeRatio
      : 1 - lm.purple.cooldownRatio,
  );
  setClass(lmLinkA, 'lit', lm.chain.blue || lm.chain.red);
  setClass(lmLinkB, 'lit', lm.chain.purple);
}


/** Compact Star Magic readout (Deck D · Yuno): living stars + Hasta/Flagellum/Conjunction/Scutum. */
function syncStarHud(state: HudState): void {
  const sm = state.starMagic;
  const show = sm.visible && state.locked && state.matchStatus === 'playing';
  setClass(starHudEl, 'hidden', !show);
  if (!show) return;

  for (let i = 0; i < 4; i++) {
    const alive = i < sm.goldAlive;
    setClass(smStarEls[i], 'alive', alive);
    setClass(smStarEls[i], 'dead', !alive);
  }
  setClass(smStarEls[4], 'alive', sm.atrumAlive);
  setClass(smStarEls[4], 'dead', !sm.atrumAlive);
  setClass(smStarEls[4], 'atrum-live', sm.atrumActive && sm.atrumAlive);

  const hastaCharging = sm.hastaChargeRatio > 0.01;
  const hastaReady = sm.hastaCooldownRatio <= 0.01 && sm.goldAlive >= 4;
  setClass(smNodeHasta, 'active', hastaCharging);
  setClass(smNodeHasta, 'ready', hastaChargedReady(sm));
  setText(
    smHastaState,
    hastaCharging ? `${Math.round(sm.hastaChargeRatio * 100)}% ${sm.hastaCharged ? 'MAX' : 'CHARGE'}`
      : sm.goldAlive < 4 ? `STARS ${sm.goldAlive}/4`
        : hastaReady ? 'READY'
          : 'RECHARGING',
  );
  setFill(smHastaFill, hastaCharging ? sm.hastaChargeRatio : hastaReady ? 1 : 1 - sm.hastaCooldownRatio);

  const flagReady = sm.flagellumCooldownRatio <= 0.01;
  setClass(smNodeFlagellum, 'ready', flagReady && sm.goldAlive > 0);
  setText(
    smFlagState,
    sm.goldAlive <= 0 ? 'NO STARS'
      : flagReady ? 'READY'
        : `${Math.ceil(sm.flagellumCooldownRatio * 7.6)}s`,
  );
  setFill(smFlagFill, 1 - sm.flagellumCooldownRatio);

  const conjReady = sm.conjunctionCooldownRatio <= 0.01;
  setClass(smNodeConjunction, 'ready', conjReady && (sm.goldAlive > 0 || sm.atrumAlive));
  setText(
    smConjState,
    sm.goldAlive <= 0 && !sm.atrumAlive ? 'NO STAR'
      : conjReady ? 'READY'
        : `${Math.ceil(sm.conjunctionCooldownRatio * 2.4)}s`,
  );
  setFill(smConjFill, 1 - sm.conjunctionCooldownRatio);

  const sc = sm.scutum;
  setClass(smNodeScutum, 'active', sc.active);
  setClass(smNodeScutum, 'ready', sc.selected && !sc.broken);
  setText(
    smScutumState,
    !sc.selected ? 'NOT EQUIPPED'
      : sc.broken ? `REFORM ${Math.ceil(sc.reformIn)}s`
        : sc.active ? `${Math.round(sc.integrityRatio * 100)}% INTEGRITY`
          : 'FORMING…',
  );
  setFill(smScutumFill, sc.broken ? 0 : sc.integrityRatio);
}

function hastaChargedReady(sm: HudState['starMagic']): boolean {
  return sm.hastaCharged && sm.goldAlive >= 4;
}

function updateHud(state: HudState): void {
  lastMatchStatus = state.matchStatus;
  const bossPct = Math.max(0, Math.min(100, (state.bossHp / state.bossMaxHp) * 100));
  const bossWidth = `${bossPct.toFixed(1)}%`;
  if (bossHpFill.style.width !== bossWidth) bossHpFill.style.width = bossWidth;
  setText(bossPhaseEl, PHASE_ROMAN[state.bossPhase]);
  const bossLabel = state.speech.binding ? SPEECH_COMMANDS[state.speech.binding].state : state.bossStateLabel;
  if (bossStateEl.textContent !== bossLabel) setText(bossStateEl, bossLabel);
  const silenced = state.speech.silenceLeft > 0;
  setClass(bossSilenceEl, 'hidden', !silenced);
  setClass(bossStateEl, 'hidden', silenced && state.bossStateLabel === `JUGON · ${SPEECH_COMMANDS.silence.state}`);
  if (silenced) {
    const left = `${state.speech.silenceLeft.toFixed(1)}s`;
    if (bossSilenceTimeEl.textContent !== left) setText(bossSilenceTimeEl, left);
  }

  setClass(beamWarningEl, 'hidden', !state.bossTelegraphWarning || state.beamClashActive || state.matchStatus !== 'playing');
  if (state.bossTelegraphWarning) {
    if (state.bossStateLabel.includes('CAGE')) {
      setText(beamWarningEl, '⚠ CROSS-LASER CAGE — DASH KELUAR!');
    } else if (state.bossStateLabel.includes('SKYFALL')) {
      setText(beamWarningEl, '⚠ SKYFALL METEOR RAIN — HINDARI LANGIT!');
    } else {
      setText(beamWarningEl, '⚠ CATACLYSM BLAST — AIR-DASH!');
    }
  }
  setClass(launchWarningEl, 'hidden', !state.playerLaunched || state.matchStatus !== 'playing');
  if (state.playerLaunched) {
    setText(launchWarningEl, state.nearWallForKick
      ? 'DEKAT DINDING — TEKAN DASH UNTUK WALL-KICK!'
      : 'TERHEMPAS — TEKAN DASH UNTUK RECOVERY!');
  }

  const showShrineBanner = state.shrineActiveTimer > 0;
  const showOverBadge =
    (showShrineBanner || state.zoneTimer > 0 || state.perfectDodgeTimer > 0) &&
    !state.beamClashActive &&
    state.matchStatus === 'playing';
  setClass(perfectDodgeBadgeEl, 'hidden', !showOverBadge);
  setClass(perfectDodgeBadgeEl, 'shrine-domain-mode', showShrineBanner);
  setClass(perfectDodgeBadgeEl, 'zone-mode', !showShrineBanner && state.zoneTimer > 0);
  if (showShrineBanner) {
    setText(perfectDodgeBadgeEl, state.inShrineDomain
      ? `「伏魔御廚子」 MALEVOLENT SHRINE · ${state.shrineActiveTimer.toFixed(1)}s · KING'S PRESENCE`
      : `「伏魔御廚子」 MALEVOLENT SHRINE · ${state.shrineActiveTimer.toFixed(1)}s`);
  } else if (state.zoneTimer > 0) {
    setText(perfectDodgeBadgeEl, `「黒閃」 ZONE 120% · ${state.zoneTimer.toFixed(1)}s`);
  } else {
    setText(perfectDodgeBadgeEl, 'PERFECT DODGE · INSTANT OVERCHARGE!');
  }
  // Stage 10 (D3): Minimalist Anime Epic Moment Notification Toast
  const showEpic = state.epicNotice !== null && state.matchStatus === 'playing';
  setClass(epicNotifyEl, 'hidden', !showEpic);
  if (state.epicNotice && state.epicNotice.id !== lastEpicNoticeId) {
    lastEpicNoticeId = state.epicNotice.id;
    const { text, tone } = state.epicNotice;
    const compact = text.startsWith('ROYAL DELUGE · ') ? text.slice('ROYAL DELUGE · '.length) :
      text.startsWith('ROYAL TREASURE · ') ? text.replace('ROYAL TREASURE', 'Treasure') :
      text.startsWith('ENUMA ELISH · ') ? 'ENUMA ELISH' :
      text.startsWith('BABYLON · KUNCI') ? 'KUNCI BABYLON' : '';
    setText(epicNotifyFullEl, text);
    setText(epicNotifyCompactEl, compact);
    setClassName(epicNotifyEl, `epic-notify tone-${tone}${compact ? ' has-compact' : ''}`);
  }
  setClass(tbtnBeam, 'overcharged', state.perfectDodgeTimer > 0);
  setClass(clashBarWrapEl, 'hidden', !state.beamClashActive || state.matchStatus !== 'playing');
  if (state.beamClashActive) {
    const pct = Math.max(0, Math.min(100, state.beamClashProgress * 100));
    const width = `${pct.toFixed(1)}%`;
    if (clashFillPlayerEl.style.width !== width) clashFillPlayerEl.style.width = width;
  }

  const hpPct = Math.max(0, Math.min(100, (state.playerHp / state.playerMaxHp) * 100));
  const hpWidth = `${hpPct.toFixed(1)}%`;
  if (playerHpFill.style.width !== hpWidth) playerHpFill.style.width = hpWidth;
  const hpText = `${Math.ceil(state.playerHp)}`;
  if (playerHpText.textContent !== hpText) setText(playerHpText, hpText);

  const manaPct = Math.max(0, Math.min(100, (state.playerMana / state.playerMaxMana) * 100));
  const manaWidth = `${manaPct.toFixed(1)}%`;
  if (playerManaFill.style.width !== manaWidth) playerManaFill.style.width = manaWidth;
  const manaText = `${Math.round(state.playerMana)}`;
  if (playerManaText.textContent !== manaText) setText(playerManaText, manaText);

  // Reticle charge ring
  const dashOff = (RETICLE_CIRCUMFERENCE * (1 - state.beamChargeRatio)).toFixed(1);
  if (reticleChargeEl.getAttribute('stroke-dashoffset') !== dashOff) {
    reticleChargeEl.setAttribute('stroke-dashoffset', dashOff);
  }

  const primaryBehavior = getSpellBehavior(state.grimoire.slots.primary.spellId);
  const heavyBehavior = getSpellBehavior(state.grimoire.slots.heavy.spellId);
  const signatureBehavior = getSpellBehavior(state.grimoire.slots.signature.spellId);
  const utilityBehavior = getSpellBehavior(state.grimoire.slots.utility.spellId);
  const gateEquipped = primaryBehavior === 'royal_armory';
  const delugeEquipped = heavyBehavior === 'royal_deluge';
  const showGate = gateEquipped && state.locked && state.matchStatus === 'playing' && !state.beamClashActive;
  const homing = gateEquipped && state.gateAimMode === 'homing';
  setClass(reticleEl, 'gate-equipped', showGate);
  setClass(reticleEl, 'gate-ready', showGate && state.gateReadyRatio >= 0.999);
  setClass(reticleEl, 'gate-aiming', showGate && homing);
  if (showGate) {
    setAttribute(reticleGateEl, 'stroke-dashoffset', (GATE_RING_CIRCUMFERENCE * (1 - state.gateReadyRatio)).toFixed(1));
  }

  // Deluge uses the equipped Heavy slot, with no separate readout or prompts.
  const { active, cooldown } = state.royalDeluge;
  const cooling = delugeEquipped && !active && cooldown > 0;
  const seconds = cooling ? `${Math.ceil(cooldown)}s` : '';
  if (gdockKeyHeavy.textContent !== (delugeEquipped ? 'F' : 'RMB')) setText(gdockKeyHeavy, delugeEquipped ? 'F' : 'RMB');
  setClass(gdockStatHeavy, 'hidden', !cooling);
  setClass(gdockStatHeavy, 'on-cd', cooling);
  if (gdockStatHeavy.textContent !== seconds) setText(gdockStatHeavy, seconds);
  setClass(tbtnBeam, 'deluge-mode', delugeEquipped);
  setClass(tbtnBeam, 'deluge-firing', delugeEquipped && active);
  setClass(tbtnBeam, 'deluge-cooling', cooling);
  setClass(tbtnBeamHint, 'hidden', !cooling);
  if (tbtnBeamHint.textContent !== seconds) setText(tbtnBeamHint, seconds);
  if (heavyBehavior === 'limitless_red') {
    const red = state.limitless.red;
    const redHint = red.chargeRatio > 0
      ? `${Math.round(red.chargeRatio * 100)}%`
      : red.cooldownRatio > 0 ? `${Math.ceil(red.cooldownRatio * red.cooldown)}s` : 'HOLD';
    removeClasses(tbtnBeamHint, 'hidden');
    if (tbtnBeamHint.textContent !== redHint) setText(tbtnBeamHint, redHint);
    setClass(tbtnBeam, 'charged', red.chargeRatio >= .55);
  } else {
    removeClasses(tbtnBeam, 'charged');
  }

  // Minimal Status Pills (mode + independent defense states)
  if (state.isFlying) {
    setText(pillMode, 'FLIGHT');
    setClassName(pillMode, 'pill pill-flight');
  } else if (state.isSliding) {
    setText(pillMode, 'SLIDE');
    setClassName(pillMode, 'pill pill-slide');
  } else {
    setText(pillMode, 'GROUND · +50% MP');
    setClassName(pillMode, 'pill pill-ground');
  }
  if (!state.autoDefense) {
    setText(pillAutoDef, 'HEX OFF');
    setClassName(pillAutoDef, 'pill pill-dim');
  } else if (state.aegisOvercharged) {
    setText(pillAutoDef, 'PRISM!');
    setClassName(pillAutoDef, 'pill pill-gold');
  } else if (state.aegisResonance > 0) {
    setText(pillAutoDef, `HEX ${state.aegisResonance}/4`);
    setClassName(pillAutoDef, 'pill pill-cyan');
  } else {
    setText(pillAutoDef, 'HEX ON');
    setClassName(pillAutoDef, 'pill pill-cyan');
  }

  syncDefenseControls(state.activeDefense, state.infinityActive);

  // Adaptive Mobile Vertical Labels (JUMP/SLIDE when grounded <-> NAIK/TURUN when flying!)
  setText(tbtnUpLabel, state.isFlying ? 'NAIK' : 'JUMP');
  setText(tbtnDownLabel, state.isFlying ? 'TURUN' : 'SLIDE');

  // Top-right 4 Clean Quick Chips
  setClass(btnHudPov, 'active', state.firstPerson);
  setText(btnHudPov, state.firstPerson ? '1ST' : '3RD');
  setChecked(optFpv, state.firstPerson);
  setChecked(optRagdoll, state.ragdollCamera);
  setClass(povThirdBtn, 'active', !state.firstPerson);
  setClass(povFirstBtn, 'active', state.firstPerson);
  setClass(btnHudLock, 'active', state.targetLock);
  const cameraMode = state.targetLock ? 'CAM LOCK' : 'CAM FREE';
  if (btnHudLock.textContent !== cameraMode) setText(btnHudLock, cameraMode);
  setChecked(optLock, state.targetLock);

  syncLimitlessHud(state);
  syncStarHud(state);

  // Active Grimoire 3-Deck HUD Synchronization (Unified Desktop Dock & Mobile Action Buttons!)
  const gHud = state.grimoire;
  const deckKey = gHud.activeDeck.toLowerCase();
  for (const key of ['a', 'b', 'c', 'd']) {
    setClass(hudDockDeckBtn, `deck-${key}`, deckKey === key);
    setClass(tbtnDeck, `deck-${key}`, deckKey === key);
  }
  setText(hudDockDeckLabel, `DECK ${gHud.activeDeck}`);
  setText(tbtnDeckSub, gHud.activeDeck);

  const syncDockSlot = (
    el: HTMLElement,
    labelEl: HTMLElement,
    slotHud: HudState['grimoire']['slots']['primary']
  ) => {
    setClass(el, 'sealed', !slotHud.equipped);
    setStyleProperty(el, '--slot-col', slotHud.colorHex);
    setText(labelEl, slotHud.shortLabel);
  };
  syncDockSlot(gdockSlotPrimary, gdockLabelPrimary, gHud.slots.primary);
  syncDockSlot(gdockSlotHeavy, gdockLabelHeavy, gHud.slots.heavy);
  syncDockSlot(gdockSlotSignature, gdockLabelSignature, gHud.slots.signature);
  syncDockSlot(gdockSlotUtility, gdockLabelUtility, gHud.slots.utility);

  setClass(tbtnFire, 'sealed', !gHud.slots.primary.equipped);
  setClass(tbtnFire, 'cleave-mode', primaryBehavior === 'cleave');
  setClass(tbtnFire, 'limitless-mode', primaryBehavior === 'limitless_blue');
  setClass(tbtnFire, 'gate-ready', gateEquipped && state.gateReadyRatio >= 0.999);
  setText(tbtnFireLabel, gHud.slots.primary.shortLabel);
  const bluePrimary = primaryBehavior === 'limitless_blue';
  const fireHint = bluePrimary
    ? state.limitless.blue.steering ? 'SWEEP' : state.limitless.blue.active ? 'TAP' : 'PLACE'
    : homing ? 'AUTO' : 'AIM';
  if (tbtnFireHint.textContent !== fireHint) setText(tbtnFireHint, fireHint);
  setClass(tbtnBeam, 'sealed', !gHud.slots.heavy.equipped);
  setClass(tbtnBeam, 'dismantle-mode', heavyBehavior === 'dismantle');
  setClass(tbtnBeam, 'limitless-mode', heavyBehavior === 'limitless_red');
  setText(tbtnBeamLabel, gHud.slots.heavy.shortLabel);

  // Integrated Cooldown Badges in Unified Grimoire Dock + Mobile Touch Buttons
  const sigEquipped = gHud.slots.signature.equipped;
  const isSpeechSig = signatureBehavior === 'jugon';
  const inDuel = engine.input.isPlayActive && state.matchStatus === 'playing';
  speechHud.update(state.speech, state.jugonPreset, isSpeechSig && inDuel, inDuel,
    engine.sandbox.infiniteMana ? Infinity : state.playerMana, engine.sandbox.effectIntensity.screenFlash < .05);
  const isFugaSig = signatureBehavior === 'fuga_arrow';
  const isWcsSig = signatureBehavior === 'world_slash';
  const isEnkiduSig = signatureBehavior === 'binding';
  const isPurpleSig = signatureBehavior === 'limitless_purple';
  setClass(tbtnSalvo, 'sealed', !sigEquipped);
  setClass(tbtnSalvo, 'fuga-mode', isFugaSig);
  setClass(tbtnSalvo, 'wcs-mode', isWcsSig);
  setClass(tbtnSalvo, 'enkidu-mode', isEnkiduSig);
  setClass(tbtnSalvo, 'limitless-mode', isPurpleSig);
  setClass(tbtnSalvo, 'speech-mode', isSpeechSig);
  const enkidu = state.enkiduStatus;
  const reject = isEnkiduSig && state.enkiduHint ? enkiduHints[state.enkiduHint] : '';
  const enkiduCd = isEnkiduSig && state.salvoCooldownRatio > 0 ? `${Math.ceil(state.salvoCooldownRatio * ENKIDU.cooldownSeconds)}s` : '';
  const salvoHint = isSpeechSig ? SPEECH_COMMANDS[state.speech.selected].reading :
    isEnkiduSig && enkidu ? enkiduActions[enkidu] : reject || enkiduCd;
  setClass(tbtnSalvoHint, 'hidden', !salvoHint);
  if (tbtnSalvoHint.textContent !== salvoHint) setText(tbtnSalvoHint, salvoHint);
  // Keep the toggle's accessible name stable; the hint describes its current action.
  const sigLabel = gHud.slots.signature.name;
  if (tbtnSalvo.getAttribute('aria-label') !== sigLabel) tbtnSalvo.setAttribute('aria-label', sigLabel);
  const pressed = isEnkiduSig ? String(state.salvoActive) : null;
  if (tbtnSalvo.getAttribute('aria-pressed') !== pressed) {
    if (pressed === null) tbtnSalvo.removeAttribute('aria-pressed');
    else tbtnSalvo.setAttribute('aria-pressed', pressed);
  }
  if (!sigEquipped) {
    setText(gdockStatSalvo, '--');
    setClassName(gdockStatSalvo, 'gdock-badge on-cd');
    removeClasses(tbtnSalvo, 'cooldown', 'active-salvo');
    setText(tbtnSalvoLabel, 'SEALED');
  } else if (isSpeechSig) {
    const sig = state.speech;
    const voiced = speechWordActive(sig, sig.selected);
    const cooldown = sig.cooldowns[sig.selected];
    const cooling = !voiced && (cooldown > .01 || !sig.hasMana);
    setText(gdockStatSalvo, voiced ? 'VOX' : cooldown > .01 ? `${Math.ceil(cooldown)}s` : sig.hasMana ? 'RDY' : 'MP');
    setClassName(gdockStatSalvo, voiced ? 'gdock-badge active-hot' : cooling ? 'gdock-badge on-cd' : 'gdock-badge');
    setClass(tbtnSalvo, 'active-salvo', voiced);
    setClass(tbtnSalvo, 'cooldown', cooling);
    setText(tbtnSalvoLabel, 'JUGON');
  } else if (isEnkiduSig) {
    const accent = Boolean(enkidu || reject);
    setText(gdockStatSalvo, salvoHint || 'RDY');
    setClassName(gdockStatSalvo, accent ? 'gdock-badge active-hot' : enkiduCd ? 'gdock-badge on-cd' : 'gdock-badge');
    setClass(tbtnSalvo, 'active-salvo', state.salvoActive);
    setClass(tbtnSalvo, 'cooldown', !accent && Boolean(enkiduCd));
    setText(tbtnSalvoLabel, 'ENKIDU');
  } else if (isPurpleSig) {
    const purple = state.limitless.purple;
    const cooled = purple.cooldownRatio > .01;
    setText(gdockStatSalvo, purple.armed ? 'FIRE' : purple.fused
      ? `${Math.round(purple.chargeRatio * 100)}%` : cooled ? `${Math.ceil(purple.cooldownRatio * purple.cooldown)}s` : 'FUSE');
    setClassName(gdockStatSalvo, purple.armed || purple.fused ? 'gdock-badge active-hot'
      : cooled ? 'gdock-badge on-cd' : 'gdock-badge');
    setClass(tbtnSalvo, 'active-salvo', purple.fused);
    setClass(tbtnSalvo, 'cooldown', !purple.fused && cooled);
    setText(tbtnSalvoLabel, purple.armed ? 'FIRE!' : purple.fused ? 'FUSING' : cooled ? `${Math.ceil(purple.cooldownRatio * purple.cooldown)}s` : 'FUSE');
  } else if (state.salvoActive) {
    const wcsBadge =
      state.wcsChantStage === 3 ? 'METEOR' : state.wcsChantStage === 2 ? 'RECOIL' : 'SCALES';
    setText(gdockStatSalvo, isWcsSig ? wcsBadge : isFugaSig ? 'OPEN' : 'FIRE');
    setClassName(gdockStatSalvo, 'gdock-badge active-hot');
    removeClasses(tbtnSalvo, 'cooldown');
    addClasses(tbtnSalvo, 'active-salvo');
    setText(tbtnSalvoLabel, isWcsSig ? `${wcsBadge}!` : isFugaSig ? 'OPEN!' : 'FIRE!');
  } else if (state.salvoCooldownRatio <= 0.01) {
    setText(gdockStatSalvo, 'RDY');
    setClassName(gdockStatSalvo, 'gdock-badge');
    removeClasses(tbtnSalvo, 'cooldown', 'active-salvo');
    setText(tbtnSalvoLabel, gHud.slots.signature.shortLabel);
  } else {
    const pct = Math.round((1 - state.salvoCooldownRatio) * 100);
    setText(gdockStatSalvo, `${pct}%`);
    setClassName(gdockStatSalvo, 'gdock-badge on-cd');
    addClasses(tbtnSalvo, 'cooldown');
    removeClasses(tbtnSalvo, 'active-salvo');
    setText(tbtnSalvoLabel, `${pct}%`);
  }

  const utilEquipped = gHud.slots.utility.equipped;
  const isRctUtil = utilityBehavior === 'domain_amp';
  const isAirStepUtil = utilityBehavior === 'air_step';
  const isShrineUtil = utilityBehavior === 'shrine_domain';
  const isEaUtil = utilityBehavior === 'ea_beam';
  const isBoogieUtil = utilityBehavior === 'smart_clap';
  const utilLabel = gHud.slots.utility.name;
  if (tbtnBlink.getAttribute('aria-label') !== utilLabel) tbtnBlink.setAttribute('aria-label', utilLabel);
  setClass(tbtnBlink, 'ea-mode', isEaUtil);
  setClass(tbtnBlink, 'active-ea', isEaUtil && state.ea.phase !== null);
  setClass(tbtnBlink, 'boogie-mode', isBoogieUtil);
  setClass(tbtnBlink, 'active-boogie', isBoogieUtil && (state.boogie.aiming || state.boogie.blindspotActive));
  setClass(tbtnBlink, 'sealed', !utilEquipped);
  setClass(tbtnBlink, 'rct-mode', isRctUtil);
  setClass(tbtnBlink, 'active-amp', isRctUtil && state.domainAmpActive);
  setClass(tbtnBlink, 'airstep-mode', isAirStepUtil);
  setClass(tbtnBlink, 'active-saw', isAirStepUtil && state.chainsawActive);
  setClass(tbtnBlink, 'shrine-mode', isShrineUtil);
  setClass(tbtnBlink, 'active-shrine', isShrineUtil && state.shrineActiveTimer > 0);
  if (!utilEquipped) {
    setText(gdockStatBlink, '--');
    setClassName(gdockStatBlink, 'gdock-badge on-cd');
    removeClasses(tbtnBlink, 'cooldown');
    setText(tbtnBlinkLabel, 'SEALED');
  } else if (isEaUtil) {
    const { phase, cooldown, hasMana, bossLocked } = state.ea;
    const phaseLabel = phase === 'beam' && bossLocked ? 'LOCK' : phase ? EA_LABEL[phase] : '';
    const ready = !phase && cooldown <= 0.00001 && hasMana;
    const label = phaseLabel || (ready ? 'EA' : cooldown > 0.00001 ? `${Math.ceil(cooldown * EA.cooldown)}s` : 'MANA');
    setText(gdockStatBlink, ready ? 'RDY' : label);
    setClassName(gdockStatBlink, phase ? 'gdock-badge active-hot' : ready ? 'gdock-badge' : 'gdock-badge on-cd');
    setClass(tbtnBlink, 'cooldown', !phase && !ready);
    setText(tbtnBlinkLabel, label);
  } else if (isShrineUtil) {
    if (state.shrineActiveTimer > 0) {
      setText(gdockStatBlink, `${state.shrineActiveTimer.toFixed(1)}s`);
      setClassName(gdockStatBlink, 'gdock-badge active-hot');
      removeClasses(tbtnBlink, 'cooldown');
      setText(tbtnBlinkLabel, `${state.shrineActiveTimer.toFixed(1)}s`);
    } else if (state.shrineCooldownRatio <= 0.01) {
      setText(gdockStatBlink, 'RDY');
      setClassName(gdockStatBlink, 'gdock-badge');
      removeClasses(tbtnBlink, 'cooldown');
      setText(tbtnBlinkLabel, gHud.slots.utility.shortLabel);
    } else {
      const pctShrine = Math.round((1 - state.shrineCooldownRatio) * 100);
      setText(gdockStatBlink, `${pctShrine}%`);
      setClassName(gdockStatBlink, 'gdock-badge on-cd');
      addClasses(tbtnBlink, 'cooldown');
      setText(tbtnBlinkLabel, `${pctShrine}%`);
    }
  } else if (isRctUtil) {
    if (state.domainAmpActive) {
      setText(gdockStatBlink, state.domainAmpAbsorbs > 0 ? `AMP×${state.domainAmpAbsorbs}` : 'AMP!');
      setClassName(gdockStatBlink, 'gdock-badge active-hot');
      removeClasses(tbtnBlink, 'cooldown');
      setText(tbtnBlinkLabel, state.domainAmpAbsorbs > 0 ? `AMP×${state.domainAmpAbsorbs}` : 'AMP!');
    } else if (state.rctCooldownRatio <= 0.01) {
      setText(gdockStatBlink, state.zoneTimer > 0 ? 'ZONE' : 'RDY');
      setClassName(gdockStatBlink, state.zoneTimer > 0 ? 'gdock-badge active-hot' : 'gdock-badge');
      removeClasses(tbtnBlink, 'cooldown');
      setText(tbtnBlinkLabel, state.zoneTimer > 0 ? 'ZONE!' : gHud.slots.utility.shortLabel);
    } else {
      const pctRct = Math.round((1 - state.rctCooldownRatio) * 100);
      setText(gdockStatBlink, `${pctRct}%`);
      setClassName(gdockStatBlink, 'gdock-badge on-cd');
      addClasses(tbtnBlink, 'cooldown');
      setText(tbtnBlinkLabel, `${pctRct}%`);
    }
  } else if (isAirStepUtil) {
    if (state.chainsawActive) {
      setText(gdockStatBlink, `SAW ${state.airStepCharges}`);
      setClassName(gdockStatBlink, 'gdock-badge active-hot');
      removeClasses(tbtnBlink, 'cooldown');
      setText(tbtnBlinkLabel, `SAW ${state.airStepCharges}`);
    } else if (state.airStepCharges > 0) {
      setText(gdockStatBlink, `${state.airStepCharges}/${state.airStepMaxCharges}`);
      setClassName(gdockStatBlink, 'gdock-badge');
      removeClasses(tbtnBlink, 'cooldown');
      setText(tbtnBlinkLabel, `STEP ${state.airStepCharges}`);
    } else {
      const pctStep = Math.round((1 - state.airStepCooldownRatio) * 100);
      setText(gdockStatBlink, `${pctStep}%`);
      setClassName(gdockStatBlink, 'gdock-badge on-cd');
      addClasses(tbtnBlink, 'cooldown');
      setText(tbtnBlinkLabel, `${pctStep}%`);
    }
  } else if (isBoogieUtil) {
    const bState = state.boogie;
    const smartIntentHot =
      bState.intentMode === 'counter' ||
      bState.intentMode === 'delivery' ||
      bState.intentMode === 'trap' ||
      (bState.intentMode === 'feint' && bState.mindgamePrimed);
    if (bState.aiming) {
      const pairLbl = bState.feintReady ? (bState.mindgamePrimed ? '530K!' : 'FEINT') : 'PAIR!';
      setText(gdockStatBlink, pairLbl);
      setClassName(gdockStatBlink, 'gdock-badge active-hot');
      removeClasses(tbtnBlink, 'cooldown');
      setText(tbtnBlinkLabel, bState.feintReady ? 'FEINT!' : 'SWAP!');
    } else if (bState.charges > 0 && smartIntentHot) {
      const smartTag =
        bState.intentMode === 'counter' ? `⚡${bState.charges}` :
        bState.intentMode === 'delivery' ? `DLVR ${bState.charges}` :
        bState.intentMode === 'trap' ? `TRAP ${bState.charges}` :
        `IQ! ${bState.charges}`;
      setText(gdockStatBlink, smartTag);
      setClassName(gdockStatBlink, 'gdock-badge active-hot');
      removeClasses(tbtnBlink, 'cooldown');
      setText(tbtnBlinkLabel, `CLAP ${bState.charges}`);
    } else if (bState.blindspotActive) {
      setText(gdockStatBlink, `BLIND ${bState.charges}`);
      setClassName(gdockStatBlink, 'gdock-badge active-hot');
      removeClasses(tbtnBlink, 'cooldown');
      setText(tbtnBlinkLabel, `CLAP ${bState.charges}`);
    } else if (bState.charges > 0) {
      const rhythmSuffix = bState.rhythmStacks > 0 ? `·×${bState.rhythmStacks}` : '';
      setText(gdockStatBlink, `${bState.charges}/${bState.maxCharges}${rhythmSuffix}`);
      setClassName(gdockStatBlink, bState.rhythmStacks >= 2 ? 'gdock-badge active-hot' : 'gdock-badge');
      removeClasses(tbtnBlink, 'cooldown');
      setText(tbtnBlinkLabel, `CLAP ${bState.charges}`);
    } else {
      const pctClap = Math.round((1 - bState.cooldownRatio) * 100);
      setText(gdockStatBlink, `${pctClap}%`);
      setClassName(gdockStatBlink, 'gdock-badge on-cd');
      addClasses(tbtnBlink, 'cooldown');
      setText(tbtnBlinkLabel, `${pctClap}%`);
    }
  } else if (state.blinkCharges > 0) {
    setText(gdockStatBlink, `${state.blinkCharges}/${state.blinkMaxCharges}`);
    setClassName(gdockStatBlink, 'gdock-badge');
    removeClasses(tbtnBlink, 'cooldown');
    setText(tbtnBlinkLabel, `${gHud.slots.utility.shortLabel} ${state.blinkCharges}`);
  } else {
    const pctBlink = Math.round((1 - state.blinkCooldownRatio) * 100);
    setText(gdockStatBlink, `${pctBlink}%`);
    setClassName(gdockStatBlink, 'gdock-badge on-cd');
    addClasses(tbtnBlink, 'cooldown');
    setText(tbtnBlinkLabel, `${pctBlink}%`);
  }
  if (state.dashCooldownRatio <= 0.01) {
    setText(gdockStatDash, 'RDY');
    setClassName(gdockStatDash, 'gdock-badge');
    removeClasses(tbtnDash, 'cooldown');
    setText(tbtnDashLabel, 'DASH');
  } else {
    const pct = Math.round((1 - state.dashCooldownRatio) * 100);
    setText(gdockStatDash, `${pct}%`);
    setClassName(gdockStatDash, 'gdock-badge on-cd');
    addClasses(tbtnDash, 'cooldown');
    setText(tbtnDashLabel, `${pct}%`);
  }

  // Let the contact frame breathe before showing the finishing KO's results.
  setClass(matchBanner, 'deluge-ko', state.matchStatus === 'victory' && state.royalDeluge.landed);
  if (state.matchStatus === 'playing') {
    addClasses(matchBanner, 'hidden');
  } else {
    removeClasses(matchBanner, 'hidden');

    const mins = Math.floor(state.duelTime / 60);
    const secs = Math.floor(state.duelTime % 60);
    const tenths = Math.floor((state.duelTime % 1) * 10);
    const timeStr = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}.${tenths}`;
    const hpRemPct = Math.round(hpPct);

    setText(statEndTime, timeStr);
    setText(statEndDeflects, `${state.autoDeflectCount}`);
    setText(statEndDodges, `${state.perfectDodgeCount}`);
    setText(statEndWallkicks, `${state.wallKickCount}`);
    setText(statEndClashes, `${state.beamClashWins}`);
    setText(statEndHp, `${hpRemPct}%`);

    const stylePts =
      state.perfectDodgeCount * 8 +
      state.beamClashWins * 14 +
      state.wallKickCount * 5 +
      Math.min(15, state.autoDeflectCount * 0.4);
    const diffBonus =
      state.bossDifficulty === 'hyper' ? 10 : state.bossDifficulty === 'zen' ? -6 : 0;

    let rank: 'S' | 'A' | 'B' | 'C' = 'C';
    if (state.matchStatus === 'victory') {
      const speedBonus = Math.max(0, Math.min(25, 25 - Math.max(0, state.duelTime - 35) * 0.25));
      const totalScore = hpRemPct * 0.45 + speedBonus + stylePts + diffBonus;
      rank = totalScore >= 82 ? 'S' : totalScore >= 64 ? 'A' : totalScore >= 46 ? 'B' : 'C';

      setText(bannerTitle, 'VICTORY');
      setClassName(bannerTitle, 'banner-title');
      setText(bannerSub, `Archmage dikalahkan · Mode ${state.bossDifficulty.toUpperCase()} · R / Enter untuk ulang`);
    } else {
      rank = state.bossPhase === 3 && stylePts >= 22 ? 'B' : 'C';
      setText(bannerTitle, 'SHATTERED');
      setClassName(bannerTitle, 'banner-title defeat');
      setText(bannerSub, `Gugur di ${PHASE_ROMAN[state.bossPhase]} · Ketuk REMATCH atau tekan R / Enter`);
    }

    setText(bannerRank, rank);
    setClassName(bannerRank, `banner-rank rank-${rank.toLowerCase()}`);
  }
}

const engine = new GameEngine(root, updateHud, (active) => {
  menuOverlay.classList.toggle('hidden', active);
  btnPlay.textContent = active ? 'LANJUTKAN DUEL' : 'LANJUTKAN / MULAI DUEL';
  syncTouchUiVisibility(active);
});

const speechHud = new SpeechHud(slot => {
  engine.audio.unlock();
  engine.input.triggerVirtualSpeechSlot(slot);
}, () => {
  engine.audio.unlock();
  engine.input.triggerVirtualJugonSwap();
});

let jugonEntry: HTMLElement | null = null;
const closeJugonEditor = (restoreFocus: boolean): void => {
  if (!jugonUi.isOpen) return;
  jugonUi.close();
  grimoireRoot.classList.remove('hidden');
  if (restoreFocus) {
    const entry = jugonEntry?.isConnected ? jugonEntry : grimoireRoot.querySelector<HTMLElement>('.g-jugon-entry');
    entry?.focus();
  } else {
    menuCard.scrollTop = 0;
  }
  jugonEntry = null;
};
const jugonUi = new JugonDeckUI(document.getElementById('jugon-editor')!, engine.jugonDeck, () => closeJugonEditor(true));

// Sync initial toggle states with engine auto-detection
optTouch.checked = engine.sandbox.showTouchControls;
optFpv.checked = engine.sandbox.firstPerson;
optRagdoll.checked = engine.sandbox.ragdollCamera;
optLock.checked = engine.sandbox.targetLock;
optAutoDef.checked = engine.getActiveDefense() === 'hex_aegis';
optInfinity.checked = engine.getActiveDefense() === 'infinity_veil';
optScutum.checked = engine.getActiveDefense() === 'quartile_scutum';
optAtrumScutum.checked = engine.getActiveDefense() === 'quintile_atrum_scutum';

// A phone/tablet without a precise pointer cannot aim with the mouse. Keep its
// touch controls on instead of letting the sandbox switch hand it pointer-lock
// mouse look that it can never drive.
const touchOnlyDevice = navigator.maxTouchPoints > 0 && !window.matchMedia('(any-pointer: fine)').matches;
if (touchOnlyDevice) {
  optTouch.checked = true;
  optTouch.disabled = true;
  engine.sandbox.showTouchControls = true;
  engine.input.isTouchMode = true;
  const touchRow = optTouch.closest('label');
  if (touchRow) {
    touchRow.title = 'Perangkat sentuh: kontrol sentuh selalu aktif.';
    touchRow.classList.add('is-locked');
  }
}

// Initialize Grimoire Codex & 3-Deck Builder UI
const grimoireUi = new GrimoireUI(
  grimoireRoot,
  engine.grimoire,
  (deckId) => {
    engine.audio.unlock();
    engine.setActiveGrimoireDeck(deckId);
  },
  (toDeckB) => {
    engine.audio.unlock();
    engine.audio.playGrimoireSwap(toDeckB);
  },
  entry => {
    jugonEntry = entry;
    grimoireRoot.classList.add('hidden');
    jugonUi.open();
  },
  {
    getActiveDefense: () => engine.getActiveDefense(),
    onSelectDefense: id => {
      engine.audio.unlock();
      engine.setActiveDefense(id);
    },
  },
);
engine.subscribeDefense(id => {
  grimoireUi.syncDefense(id);
  syncDefenseControls(id, id === 'infinity_veil');
  setText(pillAutoDef, id === 'hex_aegis' ? 'HEX ON' : 'HEX OFF');
  setClassName(pillAutoDef, id === 'hex_aegis' ? 'pill pill-cyan' : 'pill pill-dim');
});

// 3-Tab Menu Switcher (Duel & Visual | Grimoire Codex | Kontrol & Sandbox)
const setMenuTab = (tab: 'visual' | 'grimoire' | 'controls') => {
  closeJugonEditor(false);
  if (tab !== 'grimoire') grimoireUi.cancelInteraction();
  const isVisual = tab === 'visual';
  const isGrimoire = tab === 'grimoire';
  const isControls = tab === 'controls';

  tabBtnVisual.classList.toggle('active', isVisual);
  tabBtnVisual.setAttribute('aria-selected', String(isVisual));
  tabPanelVisual.classList.toggle('active', isVisual);

  tabBtnGrimoire.classList.toggle('active', isGrimoire);
  tabBtnGrimoire.setAttribute('aria-selected', String(isGrimoire));
  tabPanelGrimoire.classList.toggle('active', isGrimoire);

  tabBtnControls.classList.toggle('active', isControls);
  tabBtnControls.setAttribute('aria-selected', String(isControls));
  tabPanelControls.classList.toggle('active', isControls);

  menuCard.classList.toggle('grimoire-wide', isGrimoire);
  if (isGrimoire) {
    grimoireUi.syncEditingDeckToActive();
  }
};
tabBtnVisual.addEventListener('click', () => setMenuTab('visual'));
tabBtnGrimoire.addEventListener('click', () => setMenuTab('grimoire'));
tabBtnControls.addEventListener('click', () => setMenuTab('controls'));

// ==================== MENU & TOP-CHIP ACTIONS ====================
const restartDuel = (): void => {
  closeJugonEditor(false);
  grimoireUi.cancelInteraction();
  engine.resetMatch();
  // Relock the pointer / reactivate the touch session after the result screen.
  engine.startPlay();
};

btnPlay.addEventListener('click', () => {
  closeJugonEditor(false);
  grimoireUi.cancelInteraction();
  // "Lanjutkan" after victory/defeat must start a fresh duel; resuming with
  // zero HP would only replay the defeat.
  if (lastMatchStatus !== 'playing') engine.resetMatch();
  engine.startPlay();
});

btnReset.addEventListener('click', () => {
  closeJugonEditor(false);
  grimoireUi.cancelInteraction();
  engine.resetMatch();
  engine.startPlay();
});

btnRematch.addEventListener('click', restartDuel);

// While pointer lock is held the result card cannot be clicked. Enter is the
// keyboard twin of REMATCH; it stays inert whenever the pause menu is visible.
window.addEventListener('keydown', (event) => {
  if (event.code !== 'Enter' || event.repeat) return;
  if (lastMatchStatus === 'playing' || !menuOverlay.classList.contains('hidden')) return;
  if ((event.target as HTMLElement | null)?.closest?.('button, input, textarea, select, [contenteditable]')) return;
  event.preventDefault();
  restartDuel();
});

btnFullscreen.addEventListener('click', () => {
  const docEl = document.documentElement as HTMLElement & {
    webkitRequestFullscreen?: () => Promise<void>;
  };
  if (!document.fullscreenElement) {
    (docEl.requestFullscreen?.() ?? docEl.webkitRequestFullscreen?.())?.catch?.(() => {});
  } else {
    document.exitFullscreen?.().catch?.(() => {});
  }
});

hudDockDeckBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  engine.audio.unlock();
  engine.swapGrimoireDeck();
});

btnHudInfinity.addEventListener('click', (e) => {
  e.stopPropagation();
  engine.audio.unlock();
  engine.toggleInfinityVeil();
});

btnHudPov.addEventListener('click', (e) => {
  e.stopPropagation();
  engine.toggleFirstPerson();
  optFpv.checked = engine.sandbox.firstPerson;
});

btnHudLock.addEventListener('click', (e) => {
  e.stopPropagation();
  engine.sandbox.targetLock = !engine.sandbox.targetLock;
  optLock.checked = engine.sandbox.targetLock;
});

btnHudReset.addEventListener('click', (e) => {
  e.stopPropagation();
  grimoireUi.cancelInteraction();
  engine.resetMatch();
});

btnHudMenu.addEventListener('click', (e) => {
  e.stopPropagation();
  grimoireUi.cancelInteraction();
  engine.pausePlay();
});

// ==================== SANDBOX TOGGLES ====================
optTouch.addEventListener('change', () => {
  engine.sandbox.showTouchControls = optTouch.checked;
  engine.input.isTouchMode = optTouch.checked;
  syncTouchUiVisibility(engine.input.isPlayActive);
});
optFpv.addEventListener('change', () => {
  engine.setFirstPerson(optFpv.checked);
});
optRagdoll.addEventListener('change', () => {
  engine.sandbox.ragdollCamera = optRagdoll.checked;
});
optLock.addEventListener('change', () => {
  engine.sandbox.targetLock = optLock.checked;
});
optAutoDef.addEventListener('change', () => {
  if (optAutoDef.checked) engine.setActiveDefense('hex_aegis');
});
optInfinity.addEventListener('change', () => {
  if (optInfinity.checked) engine.setActiveDefense('infinity_veil');
});
optScutum.addEventListener('change', () => {
  if (optScutum.checked) engine.setActiveDefense('quartile_scutum');
});
optAtrumScutum.addEventListener('change', () => {
  if (optAtrumScutum.checked) engine.setActiveDefense('quintile_atrum_scutum');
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
optGateDebug.addEventListener('change', () => {
  engine.setGateDebugVisible(optGateDebug.checked);
});
optImpact.addEventListener('change', () => {
  engine.sandbox.impactFrames = optImpact.checked;
});
optMute.addEventListener('change', () => {
  engine.audio.setMuted(optMute.checked);
});

const setBossDifficulty = (diff: BossDifficulty) => {
  engine.sandbox.bossDifficulty = diff;
  diffZenBtn.classList.toggle('active', diff === 'zen');
  diffNormalBtn.classList.toggle('active', diff === 'normal');
  diffHyperBtn.classList.toggle('active', diff === 'hyper');
};
diffZenBtn.addEventListener('click', () => setBossDifficulty('zen'));
diffNormalBtn.addEventListener('click', () => setBossDifficulty('normal'));
diffHyperBtn.addEventListener('click', () => setBossDifficulty('hyper'));

const setArenaTheme = (theme: ArenaTheme) => {
  engine.setArenaTheme(theme);
  themeDaylightBtn.classList.toggle('active', theme === 'daylight');
  themeSunsetBtn.classList.toggle('active', theme === 'sunset');
  themeEclipseBtn.classList.toggle('active', theme === 'eclipse');
};
themeDaylightBtn.addEventListener('click', () => setArenaTheme('daylight'));
themeSunsetBtn.addEventListener('click', () => setArenaTheme('sunset'));
themeEclipseBtn.addEventListener('click', () => setArenaTheme('eclipse'));

const setCameraPov = (firstPerson: boolean) => {
  engine.setFirstPerson(firstPerson);
  optFpv.checked = firstPerson;
  povThirdBtn.classList.toggle('active', !firstPerson);
  povFirstBtn.classList.toggle('active', firstPerson);
};
povThirdBtn.addEventListener('click', () => setCameraPov(false));
povFirstBtn.addEventListener('click', () => setCameraPov(true));

// Stage 8 (D1): Graphics Quality Presets (HIGH / BALANCED / LITE)
const setGraphicsQuality = (quality: GraphicsQuality) => {
  engine.setGraphicsQuality(quality);
  gfxHighBtn.classList.toggle('active', quality === 'high');
  gfxBalancedBtn.classList.toggle('active', quality === 'balanced');
  gfxLiteBtn.classList.toggle('active', quality === 'lite');
};
gfxHighBtn.addEventListener('click', () => setGraphicsQuality('high'));
gfxBalancedBtn.addEventListener('click', () => setGraphicsQuality('balanced'));
gfxLiteBtn.addEventListener('click', () => setGraphicsQuality('lite'));
// Sync initial preset pill highlight with auto-detected mobile/PC default
gfxHighBtn.classList.toggle('active', engine.sandbox.graphicsQuality === 'high');
gfxBalancedBtn.classList.toggle('active', engine.sandbox.graphicsQuality === 'balanced');
gfxLiteBtn.classList.toggle('active', engine.sandbox.graphicsQuality === 'lite');

// Stage 8 (A3): Camera Sensitivity & Base FOV Sliders
sliderSens.value = engine.sandbox.cameraSensitivity.toFixed(1);
valSens.textContent = `${engine.sandbox.cameraSensitivity.toFixed(1)}x`;
sliderSens.addEventListener('input', () => {
  const v = parseFloat(sliderSens.value);
  engine.setCameraSensitivity(v);
  valSens.textContent = `${v.toFixed(1)}x`;
});

sliderFov.value = String(engine.sandbox.baseFov);
valFov.textContent = `${engine.sandbox.baseFov}°`;
sliderFov.addEventListener('input', () => {
  const deg = Math.round(parseFloat(sliderFov.value));
  engine.setBaseFov(deg);
  valFov.textContent = `${deg}°`;
});

// Accessibility: camera shake / screen flash / FOV punch intensity sliders
const syncEffectIntensity = () => {
  const shake = parseFloat(sliderShake.value) / 100;
  const flash = parseFloat(sliderFlash.value) / 100;
  const fov = parseFloat(sliderFovPunch.value) / 100;
  engine.sandbox.effectIntensity.cameraShake = shake;
  engine.sandbox.effectIntensity.screenFlash = flash;
  engine.sandbox.effectIntensity.fovPunch = fov;
  engine.setEffectIntensity(shake, flash, fov);
  valShake.textContent = `${sliderShake.value}%`;
  valFlash.textContent = `${sliderFlash.value}%`;
  valFovPunch.textContent = `${sliderFovPunch.value}%`;
};
sliderShake.addEventListener('input', syncEffectIntensity);
sliderFlash.addEventListener('input', syncEffectIntensity);
sliderFovPunch.addEventListener('input', syncEffectIntensity);
// Apply persisted defaults once the engine exists.
syncEffectIntensity();

// ==================== MOBILE MULTI-TOUCH CONTROLLER ====================
function safeCapture(el: Element, pointerId: number): void {
  try {
    el.setPointerCapture(pointerId);
  } catch {
    // Ignore on browsers where pointer capture is unavailable or already released
  }
}

function setupMobileTouchControls(): void {
  // 1. Floating Virtual Joystick on Left Half
  let joyPointerId: number | null = null;
  let joyOriginX = 0;
  let joyOriginY = 0;
  const maxJoyRadius = 46;

  const resetJoystickVisual = () => {
    joyPointerId = null;
    engine.input.virtualMoveX = 0;
    engine.input.virtualMoveY = 0;
    joyBase.classList.remove('active');
    joyBase.style.left = '';
    joyBase.style.top = '';
    joyBase.style.bottom = '';
    joyKnob.style.transform = 'translate(0px, 0px)';
  };

  touchLeftZone.addEventListener('pointerdown', (e) => {
    if (joyPointerId !== null) return;
    e.preventDefault();
    engine.audio.unlock();
    safeCapture(touchLeftZone, e.pointerId);
    joyPointerId = e.pointerId;
    joyOriginX = e.clientX;
    joyOriginY = e.clientY;

    // Anchor floating joystick directly under user's left thumb
    const half = joyBase.offsetWidth * 0.5 || 58;
    const clampedX = Math.max(half + 8, Math.min(window.innerWidth * 0.45, joyOriginX));
    const clampedY = Math.max(half + 80, Math.min(window.innerHeight - half - 10, joyOriginY));
    joyOriginX = clampedX;
    joyOriginY = clampedY;

    joyBase.style.left = `${clampedX - half}px`;
    joyBase.style.top = `${clampedY - half}px`;
    joyBase.style.bottom = 'auto';
    joyBase.classList.add('active');
    joyKnob.style.transform = 'translate(0px, 0px)';
  });

  touchLeftZone.addEventListener('pointermove', (e) => {
    if (e.pointerId !== joyPointerId) return;
    e.preventDefault();
    const dx = e.clientX - joyOriginX;
    const dy = e.clientY - joyOriginY;
    const dist = Math.hypot(dx, dy);
    const clamped = Math.min(dist, maxJoyRadius);
    const ang = Math.atan2(dy, dx);
    const kx = Math.cos(ang) * clamped;
    const ky = Math.sin(ang) * clamped;

    joyKnob.style.transform = `translate(${kx.toFixed(1)}px, ${ky.toFixed(1)}px)`;

    const norm = clamped / maxJoyRadius;
    if (norm < 0.08) {
      engine.input.virtualMoveX = 0;
      engine.input.virtualMoveY = 0;
    } else {
      engine.input.virtualMoveX = kx / maxJoyRadius;
      engine.input.virtualMoveY = -ky / maxJoyRadius; // up on screen = fly forward
    }
  });

  touchLeftZone.addEventListener('pointerup', (e) => {
    if (e.pointerId === joyPointerId) resetJoystickVisual();
  });
  touchLeftZone.addEventListener('pointercancel', (e) => {
    if (e.pointerId === joyPointerId) resetJoystickVisual();
  });

  // 2. Right-Half Direct 360° Touch Camera Look
  let lookPointerId: number | null = null;
  let lookLastX = 0;
  let lookLastY = 0;

  touchLookZone.addEventListener('pointerdown', (e) => {
    if (lookPointerId !== null) return;
    e.preventDefault();
    engine.audio.unlock();
    safeCapture(touchLookZone, e.pointerId);
    lookPointerId = e.pointerId;
    lookLastX = e.clientX;
    lookLastY = e.clientY;
  });

  touchLookZone.addEventListener('pointermove', (e) => {
    if (e.pointerId !== lookPointerId) return;
    e.preventDefault();
    const dx = e.clientX - lookLastX;
    const dy = e.clientY - lookLastY;
    lookLastX = e.clientX;
    lookLastY = e.clientY;
    engine.input.addTouchLookDelta(dx, dy);
  });

  const endLook = (e: PointerEvent) => {
    if (e.pointerId === lookPointerId) lookPointerId = null;
  };
  touchLookZone.addEventListener('pointerup', endLook);
  touchLookZone.addEventListener('pointercancel', endLook);

  // 3. FIRE Button (Gate of Babylon repeats one staged relic per cooldown while held)
  let firePointerId: number | null = null;
  let fireLastX = 0;
  let fireLastY = 0;

  tbtnFire.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    e.stopPropagation();
    engine.audio.unlock();
    safeCapture(tbtnFire, e.pointerId);
    firePointerId = e.pointerId;
    fireLastX = e.clientX;
    fireLastY = e.clientY;
    engine.input.triggerVirtualFire();
    engine.input.triggerVirtualClashTap();
    tbtnFire.classList.add('pressed');
  });

  tbtnFire.addEventListener('pointermove', (e) => {
    if (e.pointerId !== firePointerId) return;
    e.preventDefault();
    const dx = e.clientX - fireLastX;
    const dy = e.clientY - fireLastY;
    fireLastX = e.clientX;
    fireLastY = e.clientY;
    engine.input.addTouchLookDelta(dx * 0.85, dy * 0.85);
  });

  const endFire = (e: PointerEvent) => {
    if (e.pointerId !== firePointerId) return;
    firePointerId = null;
    engine.input.virtualFire = false;
    tbtnFire.classList.remove('pressed');
  };
  tbtnFire.addEventListener('pointerup', endFire);
  tbtnFire.addEventListener('pointercancel', endFire);

  // 4. Helper for Hold Action Buttons (BEAM, REFLECT, UP, DOWN)
  const bindHoldButton = (
    el: HTMLButtonElement,
    onDown: () => void,
    onUp: () => void,
    onCancel = onUp,
  ) => {
    let pid: number | null = null;
    el.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      if (pid !== null) return;
      e.stopPropagation();
      engine.audio.unlock();
      safeCapture(el, e.pointerId);
      pid = e.pointerId;
      el.classList.add('pressed');
      onDown();
    });
    const release = (e: PointerEvent) => {
      if (e.pointerId !== pid) return;
      pid = null;
      el.classList.remove('pressed');
      if (e.type === 'pointerup') onUp();
      else onCancel();
    };
    el.addEventListener('pointerup', release);
    el.addEventListener('pointercancel', release);
    el.addEventListener('lostpointercapture', release);
  };

  bindHoldButton(
    tbtnBeam,
    () => engine.input.triggerVirtualBeam(),
    () => { engine.input.virtualBeam = false; },
    () => engine.input.cancelVirtualBeam(),
  );

  bindHoldButton(
    tbtnUp,
    () => {
      engine.input.virtualAltY = 1;
      engine.input.triggerVirtualJump();
    },
    () => {
      if (engine.input.virtualAltY > 0) engine.input.virtualAltY = 0;
    }
  );

  bindHoldButton(
    tbtnDown,
    () => {
      engine.input.virtualAltY = -1;
    },
    () => {
      if (engine.input.virtualAltY < 0) engine.input.virtualAltY = 0;
    }
  );

  // 5. DASH & SALVO Buttons (Tap for Instant Sonic Air-Dash / Homing Zoltraak Barrage!)
  tbtnDash.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    e.stopPropagation();
    engine.audio.unlock();
    tbtnDash.classList.add('pressed');
    engine.input.triggerVirtualDash();
    window.setTimeout(() => tbtnDash.classList.remove('pressed'), 120);
  });

  tbtnSalvo.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    e.stopPropagation();
    engine.audio.unlock();
    tbtnSalvo.classList.add('pressed');
    engine.input.triggerVirtualSalvo();
    window.setTimeout(() => tbtnSalvo.classList.remove('pressed'), 140);
  });

  bindHoldButton(
    tbtnBlink,
    () => {
      engine.input.virtualBlinkHeld = true;
      engine.input.triggerVirtualBlink();
    },
    () => {
      engine.input.virtualBlinkHeld = false;
    }
  );

  tbtnInfinity.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    e.stopPropagation();
    engine.audio.unlock();
    tbtnInfinity.classList.add('pressed');
    engine.toggleInfinityVeil();
    window.setTimeout(() => tbtnInfinity.classList.remove('pressed'), 140);
  });

  tbtnDeck.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    e.stopPropagation();
    engine.audio.unlock();
    tbtnDeck.classList.add('pressed');
    engine.input.triggerVirtualDeckSwap();
    window.setTimeout(() => tbtnDeck.classList.remove('pressed'), 140);
  });
}

setupMobileTouchControls();

// Expose debug handle for automated inspection & tuning
(window as unknown as { __hean?: GameEngine }).__hean = engine;
