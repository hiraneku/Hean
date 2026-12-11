import './style.css';
import { ENKIDU } from './spells/EnkiduConfig';
import { SPEECH_COMMANDS, speechWordActive } from './spells/CursedSpeechConfig';
import { SpeechHud } from './ui/SpeechHud';
import { EA, EA_LABEL } from './spells/EaConfig';
import { GameEngine } from './engine/GameEngine';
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

function setText(el: HTMLElement, text: string): void {
  if (el.textContent !== text) el.textContent = text;
}

/** Compact Limitless readout only while Deck C's family is actually carried. */
function syncLimitlessHud(state: HudState): void {
  const lm = state.limitless;
  const show = lm.visible && state.locked && state.matchStatus === 'playing';
  limitlessHudEl.classList.toggle('hidden', !show);
  if (!show) return;

  const blueCooling = lm.blue.cooldownRatio > .01;
  const redCooling = lm.red.cooldownRatio > .01;
  const purpleCooling = lm.purple.cooldownRatio > .01;
  const redCharging = lm.red.chargeRatio > .01;

  lmNodeBlue.classList.toggle('active', lm.blue.active);
  lmNodeBlue.classList.toggle('cooling', !lm.blue.active && blueCooling);
  lmNodeRed.classList.toggle('active', redCharging);
  lmNodeRed.classList.toggle('ready', lm.red.charged);
  lmNodeRed.classList.toggle('cooling', !redCharging && redCooling);
  lmNodePurple.classList.toggle('active', lm.purple.fused);
  lmNodePurple.classList.toggle('ready', lm.purple.armed);
  lmNodePurple.classList.toggle('cooling', !lm.purple.fused && purpleCooling);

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
  if (lmChainStatusText.textContent !== chainText) lmChainStatusText.textContent = chainText;
  lmChainStatusEl.classList.toggle('ready', lm.purple.armed);
  lmChainStatusEl.classList.toggle('fused', lm.purple.fused && !lm.purple.armed);

  setFill(lmBlueFill, lm.blue.active ? 1 : 1 - lm.blue.cooldownRatio);
  setFill(lmRedFill, redCharging ? lm.red.chargeRatio : 1 - lm.red.cooldownRatio);
  setFill(
    lmPurpleFill,
    lm.purple.armed ? 1
      : lm.purple.fused ? lm.purple.chargeRatio
      : 1 - lm.purple.cooldownRatio,
  );
  lmLinkA.classList.toggle('lit', lm.chain.blue || lm.chain.red);
  lmLinkB.classList.toggle('lit', lm.chain.purple);
}

function updateHud(state: HudState): void {
  lastMatchStatus = state.matchStatus;
  const bossPct = Math.max(0, Math.min(100, (state.bossHp / state.bossMaxHp) * 100));
  const bossWidth = `${bossPct.toFixed(1)}%`;
  if (bossHpFill.style.width !== bossWidth) bossHpFill.style.width = bossWidth;
  bossPhaseEl.textContent = PHASE_ROMAN[state.bossPhase];
  const bossLabel = state.speech.binding ? SPEECH_COMMANDS[state.speech.binding].state : state.bossStateLabel;
  if (bossStateEl.textContent !== bossLabel) bossStateEl.textContent = bossLabel;
  const silenced = state.speech.silenceLeft > 0;
  bossSilenceEl.classList.toggle('hidden', !silenced);
  bossStateEl.classList.toggle('hidden', silenced && state.bossStateLabel === `JUGON · ${SPEECH_COMMANDS.silence.state}`);
  if (silenced) {
    const left = `${state.speech.silenceLeft.toFixed(1)}s`;
    if (bossSilenceTimeEl.textContent !== left) bossSilenceTimeEl.textContent = left;
  }

  beamWarningEl.classList.toggle('hidden', !state.bossTelegraphWarning || state.beamClashActive || state.matchStatus !== 'playing');
  if (state.bossTelegraphWarning) {
    if (state.bossStateLabel.includes('CAGE')) {
      beamWarningEl.textContent = '⚠ CROSS-LASER CAGE — DASH KELUAR!';
    } else if (state.bossStateLabel.includes('SKYFALL')) {
      beamWarningEl.textContent = '⚠ SKYFALL METEOR RAIN — HINDARI LANGIT!';
    } else {
      beamWarningEl.textContent = '⚠ CATACLYSM BLAST — AIR-DASH!';
    }
  }
  launchWarningEl.classList.toggle('hidden', !state.playerLaunched || state.matchStatus !== 'playing');
  if (state.playerLaunched) {
    launchWarningEl.textContent = state.nearWallForKick
      ? 'DEKAT DINDING — TEKAN DASH UNTUK WALL-KICK!'
      : 'TERHEMPAS — TEKAN DASH UNTUK RECOVERY!';
  }

  const showShrineBanner = state.shrineActiveTimer > 0;
  const showOverBadge =
    (showShrineBanner || state.zoneTimer > 0 || state.perfectDodgeTimer > 0) &&
    !state.beamClashActive &&
    state.matchStatus === 'playing';
  perfectDodgeBadgeEl.classList.toggle('hidden', !showOverBadge);
  perfectDodgeBadgeEl.classList.toggle('shrine-domain-mode', showShrineBanner);
  perfectDodgeBadgeEl.classList.toggle('zone-mode', !showShrineBanner && state.zoneTimer > 0);
  if (showShrineBanner) {
    perfectDodgeBadgeEl.textContent = state.inShrineDomain
      ? `「伏魔御廚子」 MALEVOLENT SHRINE · ${state.shrineActiveTimer.toFixed(1)}s · KING'S PRESENCE`
      : `「伏魔御廚子」 MALEVOLENT SHRINE · ${state.shrineActiveTimer.toFixed(1)}s`;
  } else if (state.zoneTimer > 0) {
    perfectDodgeBadgeEl.textContent = `「黒閃」 ZONE 120% · ${state.zoneTimer.toFixed(1)}s`;
  } else {
    perfectDodgeBadgeEl.textContent = 'PERFECT DODGE · INSTANT OVERCHARGE!';
  }
  // Stage 10 (D3): Minimalist Anime Epic Moment Notification Toast
  const showEpic = state.epicNotice !== null && state.matchStatus === 'playing';
  epicNotifyEl.classList.toggle('hidden', !showEpic);
  if (state.epicNotice && state.epicNotice.id !== lastEpicNoticeId) {
    lastEpicNoticeId = state.epicNotice.id;
    const { text, tone } = state.epicNotice;
    const compact = text.startsWith('ROYAL DELUGE · ') ? text.slice('ROYAL DELUGE · '.length) :
      text.startsWith('ROYAL TREASURE · ') ? text.replace('ROYAL TREASURE', 'Treasure') :
      text.startsWith('ENUMA ELISH · ') ? 'ENUMA ELISH' :
      text.startsWith('BABYLON · KUNCI') ? 'KUNCI BABYLON' : '';
    epicNotifyFullEl.textContent = text;
    epicNotifyCompactEl.textContent = compact;
    epicNotifyEl.className = `epic-notify tone-${tone}${compact ? ' has-compact' : ''}`;
  }
  tbtnBeam.classList.toggle('overcharged', state.perfectDodgeTimer > 0);
  clashBarWrapEl.classList.toggle(
    'hidden',
    !state.beamClashActive || state.matchStatus !== 'playing'
  );
  if (state.beamClashActive) {
    const pct = Math.max(0, Math.min(100, state.beamClashProgress * 100));
    const width = `${pct.toFixed(1)}%`;
    if (clashFillPlayerEl.style.width !== width) clashFillPlayerEl.style.width = width;
  }

  const hpPct = Math.max(0, Math.min(100, (state.playerHp / state.playerMaxHp) * 100));
  const hpWidth = `${hpPct.toFixed(1)}%`;
  if (playerHpFill.style.width !== hpWidth) playerHpFill.style.width = hpWidth;
  const hpText = `${Math.ceil(state.playerHp)}`;
  if (playerHpText.textContent !== hpText) playerHpText.textContent = hpText;

  const manaPct = Math.max(0, Math.min(100, (state.playerMana / state.playerMaxMana) * 100));
  const manaWidth = `${manaPct.toFixed(1)}%`;
  if (playerManaFill.style.width !== manaWidth) playerManaFill.style.width = manaWidth;
  const manaText = `${Math.round(state.playerMana)}`;
  if (playerManaText.textContent !== manaText) playerManaText.textContent = manaText;

  // Reticle charge ring
  const dashOff = (RETICLE_CIRCUMFERENCE * (1 - state.beamChargeRatio)).toFixed(1);
  if (reticleChargeEl.getAttribute('stroke-dashoffset') !== dashOff) {
    reticleChargeEl.setAttribute('stroke-dashoffset', dashOff);
  }

  const gateEquipped = state.grimoire.slots.primary.spellId === 'gate_of_babylon';
  const delugeEquipped = state.grimoire.slots.heavy.spellId === 'royal_deluge';
  const showGate = gateEquipped && state.locked && state.matchStatus === 'playing' && !state.beamClashActive;
  const homing = gateEquipped && state.gateAimMode === 'homing';
  reticleEl.classList.toggle('gate-equipped', showGate);
  reticleEl.classList.toggle('gate-ready', showGate && state.gateReadyRatio >= 0.999);
  reticleEl.classList.toggle('gate-aiming', showGate && homing);
  if (showGate) {
    reticleGateEl.setAttribute('stroke-dashoffset', (GATE_RING_CIRCUMFERENCE * (1 - state.gateReadyRatio)).toFixed(1));
  }

  // Deluge uses the equipped Heavy slot, with no separate readout or prompts.
  const { active, cooldown } = state.royalDeluge;
  const cooling = delugeEquipped && !active && cooldown > 0;
  const seconds = cooling ? `${Math.ceil(cooldown)}s` : '';
  if (gdockKeyHeavy.textContent !== (delugeEquipped ? 'F' : 'RMB')) gdockKeyHeavy.textContent = delugeEquipped ? 'F' : 'RMB';
  gdockStatHeavy.classList.toggle('hidden', !cooling);
  gdockStatHeavy.classList.toggle('on-cd', cooling);
  if (gdockStatHeavy.textContent !== seconds) gdockStatHeavy.textContent = seconds;
  tbtnBeam.classList.toggle('deluge-mode', delugeEquipped);
  tbtnBeam.classList.toggle('deluge-firing', delugeEquipped && active);
  tbtnBeam.classList.toggle('deluge-cooling', cooling);
  tbtnBeamHint.classList.toggle('hidden', !cooling);
  if (tbtnBeamHint.textContent !== seconds) tbtnBeamHint.textContent = seconds;
  if (state.grimoire.slots.heavy.spellId === 'red_reversal') {
    const red = state.limitless.red;
    const redHint = red.chargeRatio > 0
      ? `${Math.round(red.chargeRatio * 100)}%`
      : red.cooldownRatio > 0 ? `${Math.ceil(red.cooldownRatio * red.cooldown)}s` : 'HOLD';
    tbtnBeamHint.classList.remove('hidden');
    if (tbtnBeamHint.textContent !== redHint) tbtnBeamHint.textContent = redHint;
    tbtnBeam.classList.toggle('charged', red.chargeRatio >= .55);
  } else {
    tbtnBeam.classList.remove('charged');
  }

  // Minimal Status Pills (Mode + Auto-Hex only)
  if (state.isFlying) {
    pillMode.textContent = 'FLIGHT';
    pillMode.className = 'pill pill-flight';
  } else if (state.isSliding) {
    pillMode.textContent = 'SLIDE';
    pillMode.className = 'pill pill-slide';
  } else {
    pillMode.textContent = 'GROUND · +50% MP';
    pillMode.className = 'pill pill-ground';
  }
  if (!state.autoDefense) {
    pillAutoDef.textContent = 'HEX OFF';
    pillAutoDef.className = 'pill pill-dim';
  } else if (state.aegisOvercharged) {
    pillAutoDef.textContent = 'PRISM!';
    pillAutoDef.className = 'pill pill-gold';
  } else if (state.aegisResonance > 0) {
    pillAutoDef.textContent = `HEX ${state.aegisResonance}/4`;
    pillAutoDef.className = 'pill pill-cyan';
  } else {
    pillAutoDef.textContent = 'HEX ON';
    pillAutoDef.className = 'pill pill-cyan';
  }

  // Adaptive Mobile Vertical Labels (JUMP/SLIDE when grounded <-> NAIK/TURUN when flying!)
  tbtnUpLabel.textContent = state.isFlying ? 'NAIK' : 'JUMP';
  tbtnDownLabel.textContent = state.isFlying ? 'TURUN' : 'SLIDE';

  // Top-right 4 Clean Quick Chips
  btnHudPov.classList.toggle('active', state.firstPerson);
  btnHudPov.textContent = state.firstPerson ? '1ST' : '3RD';
  optFpv.checked = state.firstPerson;
  optRagdoll.checked = state.ragdollCamera;
  povThirdBtn.classList.toggle('active', !state.firstPerson);
  povFirstBtn.classList.toggle('active', state.firstPerson);
  btnHudLock.classList.toggle('active', state.targetLock);
  const cameraMode = state.targetLock ? 'CAM LOCK' : 'CAM FREE';
  if (btnHudLock.textContent !== cameraMode) btnHudLock.textContent = cameraMode;
  optLock.checked = state.targetLock;

  syncLimitlessHud(state);

  // Active Grimoire 3-Deck HUD Synchronization (Unified Desktop Dock & Mobile Action Buttons!)
  const gHud = state.grimoire;
  const deckKey = gHud.activeDeck.toLowerCase();
  for (const key of ['a', 'b', 'c']) {
    hudDockDeckBtn.classList.toggle(`deck-${key}`, deckKey === key);
    tbtnDeck.classList.toggle(`deck-${key}`, deckKey === key);
  }
  hudDockDeckLabel.textContent = `DECK ${gHud.activeDeck}`;
  tbtnDeckSub.textContent = gHud.activeDeck;

  const syncDockSlot = (
    el: HTMLElement,
    labelEl: HTMLElement,
    slotHud: HudState['grimoire']['slots']['primary']
  ) => {
    el.classList.toggle('sealed', !slotHud.equipped);
    el.style.setProperty('--slot-col', slotHud.colorHex);
    labelEl.textContent = slotHud.shortLabel;
  };
  syncDockSlot(gdockSlotPrimary, gdockLabelPrimary, gHud.slots.primary);
  syncDockSlot(gdockSlotHeavy, gdockLabelHeavy, gHud.slots.heavy);
  syncDockSlot(gdockSlotSignature, gdockLabelSignature, gHud.slots.signature);
  syncDockSlot(gdockSlotUtility, gdockLabelUtility, gHud.slots.utility);

  tbtnFire.classList.toggle('sealed', !gHud.slots.primary.equipped);
  tbtnFire.classList.toggle('cleave-mode', gHud.slots.primary.spellId === 'cleave');
  tbtnFire.classList.toggle('limitless-mode', gHud.slots.primary.spellId === 'blue_lapse');
  tbtnFire.classList.toggle('gate-ready', gateEquipped && state.gateReadyRatio >= 0.999);
  tbtnFireLabel.textContent = gHud.slots.primary.shortLabel;
  const bluePrimary = gHud.slots.primary.spellId === 'blue_lapse';
  const fireHint = bluePrimary
    ? state.limitless.blue.steering ? 'SWEEP' : state.limitless.blue.active ? 'TAP' : 'PLACE'
    : homing ? 'AUTO' : 'AIM';
  if (tbtnFireHint.textContent !== fireHint) tbtnFireHint.textContent = fireHint;
  tbtnBeam.classList.toggle('sealed', !gHud.slots.heavy.equipped);
  tbtnBeam.classList.toggle('dismantle-mode', gHud.slots.heavy.spellId === 'dismantle');
  tbtnBeam.classList.toggle('limitless-mode', gHud.slots.heavy.spellId === 'red_reversal');
  tbtnBeamLabel.textContent = gHud.slots.heavy.shortLabel;

  // Integrated Cooldown Badges in Unified Grimoire Dock + Mobile Touch Buttons
  const sigEquipped = gHud.slots.signature.equipped;
  const isSpeechSig = gHud.slots.signature.spellId === 'cursed_speech';
  const inDuel = engine.input.isPlayActive && state.matchStatus === 'playing';
  speechHud.update(state.speech, state.jugonPreset, isSpeechSig && inDuel, inDuel,
    engine.sandbox.infiniteMana ? Infinity : state.playerMana, engine.sandbox.effectIntensity.screenFlash < .05);
  const isFugaSig = gHud.slots.signature.spellId === 'fuga';
  const isWcsSig = gHud.slots.signature.spellId === 'world_cutting_slash';
  const isEnkiduSig = gHud.slots.signature.spellId === 'enkidu';
  const isPurpleSig = gHud.slots.signature.spellId === 'hollow_purple';
  tbtnSalvo.classList.toggle('sealed', !sigEquipped);
  tbtnSalvo.classList.toggle('fuga-mode', isFugaSig);
  tbtnSalvo.classList.toggle('wcs-mode', isWcsSig);
  tbtnSalvo.classList.toggle('enkidu-mode', isEnkiduSig);
  tbtnSalvo.classList.toggle('limitless-mode', isPurpleSig);
  tbtnSalvo.classList.toggle('speech-mode', isSpeechSig);
  const enkidu = state.enkiduStatus;
  const reject = isEnkiduSig && state.enkiduHint ? enkiduHints[state.enkiduHint] : '';
  const enkiduCd = isEnkiduSig && state.salvoCooldownRatio > 0 ? `${Math.ceil(state.salvoCooldownRatio * ENKIDU.cooldownSeconds)}s` : '';
  const salvoHint = isSpeechSig ? SPEECH_COMMANDS[state.speech.selected].reading :
    isEnkiduSig && enkidu ? enkiduActions[enkidu] : reject || enkiduCd;
  tbtnSalvoHint.classList.toggle('hidden', !salvoHint);
  if (tbtnSalvoHint.textContent !== salvoHint) tbtnSalvoHint.textContent = salvoHint;
  // Keep the toggle's accessible name stable; the hint describes its current action.
  const sigLabel = gHud.slots.signature.name;
  if (tbtnSalvo.getAttribute('aria-label') !== sigLabel) tbtnSalvo.setAttribute('aria-label', sigLabel);
  const pressed = isEnkiduSig ? String(state.salvoActive) : null;
  if (tbtnSalvo.getAttribute('aria-pressed') !== pressed) {
    if (pressed === null) tbtnSalvo.removeAttribute('aria-pressed');
    else tbtnSalvo.setAttribute('aria-pressed', pressed);
  }
  if (!sigEquipped) {
    gdockStatSalvo.textContent = '--';
    gdockStatSalvo.className = 'gdock-badge on-cd';
    tbtnSalvo.classList.remove('cooldown', 'active-salvo');
    tbtnSalvoLabel.textContent = 'SEALED';
  } else if (isSpeechSig) {
    const sig = state.speech;
    const voiced = speechWordActive(sig, sig.selected);
    const cooldown = sig.cooldowns[sig.selected];
    const cooling = !voiced && (cooldown > .01 || !sig.hasMana);
    gdockStatSalvo.textContent = voiced ? 'VOX' : cooldown > .01 ? `${Math.ceil(cooldown)}s` : sig.hasMana ? 'RDY' : 'MP';
    gdockStatSalvo.className = voiced ? 'gdock-badge active-hot' : cooling ? 'gdock-badge on-cd' : 'gdock-badge';
    tbtnSalvo.classList.toggle('active-salvo', voiced);
    tbtnSalvo.classList.toggle('cooldown', cooling);
    tbtnSalvoLabel.textContent = 'JUGON';
  } else if (isEnkiduSig) {
    const accent = Boolean(enkidu || reject);
    gdockStatSalvo.textContent = salvoHint || 'RDY';
    gdockStatSalvo.className = accent ? 'gdock-badge active-hot' : enkiduCd ? 'gdock-badge on-cd' : 'gdock-badge';
    tbtnSalvo.classList.toggle('active-salvo', state.salvoActive);
    tbtnSalvo.classList.toggle('cooldown', !accent && Boolean(enkiduCd));
    tbtnSalvoLabel.textContent = 'ENKIDU';
  } else if (isPurpleSig) {
    const purple = state.limitless.purple;
    const cooled = purple.cooldownRatio > .01;
    gdockStatSalvo.textContent = purple.armed ? 'FIRE' : purple.fused
      ? `${Math.round(purple.chargeRatio * 100)}%` : cooled ? `${Math.ceil(purple.cooldownRatio * purple.cooldown)}s` : 'FUSE';
    gdockStatSalvo.className = purple.armed || purple.fused ? 'gdock-badge active-hot'
      : cooled ? 'gdock-badge on-cd' : 'gdock-badge';
    tbtnSalvo.classList.toggle('active-salvo', purple.fused);
    tbtnSalvo.classList.toggle('cooldown', !purple.fused && cooled);
    tbtnSalvoLabel.textContent = purple.armed ? 'FIRE!' : purple.fused ? 'FUSING' : cooled ? `${Math.ceil(purple.cooldownRatio * purple.cooldown)}s` : 'FUSE';
  } else if (state.salvoActive) {
    const wcsBadge =
      state.wcsChantStage === 3 ? 'METEOR' : state.wcsChantStage === 2 ? 'RECOIL' : 'SCALES';
    gdockStatSalvo.textContent = isWcsSig ? wcsBadge : isFugaSig ? 'OPEN' : 'FIRE';
    gdockStatSalvo.className = 'gdock-badge active-hot';
    tbtnSalvo.classList.remove('cooldown');
    tbtnSalvo.classList.add('active-salvo');
    tbtnSalvoLabel.textContent = isWcsSig ? `${wcsBadge}!` : isFugaSig ? 'OPEN!' : 'FIRE!';
  } else if (state.salvoCooldownRatio <= 0.01) {
    gdockStatSalvo.textContent = 'RDY';
    gdockStatSalvo.className = 'gdock-badge';
    tbtnSalvo.classList.remove('cooldown', 'active-salvo');
    tbtnSalvoLabel.textContent = gHud.slots.signature.shortLabel;
  } else {
    const pct = Math.round((1 - state.salvoCooldownRatio) * 100);
    gdockStatSalvo.textContent = `${pct}%`;
    gdockStatSalvo.className = 'gdock-badge on-cd';
    tbtnSalvo.classList.add('cooldown');
    tbtnSalvo.classList.remove('active-salvo');
    tbtnSalvoLabel.textContent = `${pct}%`;
  }

  const utilEquipped = gHud.slots.utility.equipped;
  const isRctUtil = gHud.slots.utility.spellId === 'rct_domain_amp';
  const isAirStepUtil = gHud.slots.utility.spellId === 'cursed_air_step';
  const isShrineUtil = gHud.slots.utility.spellId === 'malevolent_shrine';
  const isEaUtil = gHud.slots.utility.spellId === 'ea_enuma_elish';
  const isBoogieUtil = gHud.slots.utility.spellId === 'boogie_woogie';
  const utilLabel = gHud.slots.utility.name;
  if (tbtnBlink.getAttribute('aria-label') !== utilLabel) tbtnBlink.setAttribute('aria-label', utilLabel);
  tbtnBlink.classList.toggle('ea-mode', isEaUtil);
  tbtnBlink.classList.toggle('active-ea', isEaUtil && state.ea.phase !== null);
  tbtnBlink.classList.toggle('boogie-mode', isBoogieUtil);
  tbtnBlink.classList.toggle('active-boogie', isBoogieUtil && (state.boogie.aiming || state.boogie.blindspotActive));
  tbtnBlink.classList.toggle('sealed', !utilEquipped);
  tbtnBlink.classList.toggle('rct-mode', isRctUtil);
  tbtnBlink.classList.toggle('active-amp', isRctUtil && state.domainAmpActive);
  tbtnBlink.classList.toggle('airstep-mode', isAirStepUtil);
  tbtnBlink.classList.toggle('active-saw', isAirStepUtil && state.chainsawActive);
  tbtnBlink.classList.toggle('shrine-mode', isShrineUtil);
  tbtnBlink.classList.toggle('active-shrine', isShrineUtil && state.shrineActiveTimer > 0);
  if (!utilEquipped) {
    gdockStatBlink.textContent = '--';
    gdockStatBlink.className = 'gdock-badge on-cd';
    tbtnBlink.classList.remove('cooldown');
    tbtnBlinkLabel.textContent = 'SEALED';
  } else if (isEaUtil) {
    const { phase, cooldown, hasMana, bossLocked } = state.ea;
    const phaseLabel = phase === 'beam' && bossLocked ? 'LOCK' : phase ? EA_LABEL[phase] : '';
    const ready = !phase && cooldown <= 0.00001 && hasMana;
    const label = phaseLabel || (ready ? 'EA' : cooldown > 0.00001 ? `${Math.ceil(cooldown * EA.cooldown)}s` : 'MANA');
    gdockStatBlink.textContent = ready ? 'RDY' : label;
    gdockStatBlink.className = phase ? 'gdock-badge active-hot' : ready ? 'gdock-badge' : 'gdock-badge on-cd';
    tbtnBlink.classList.toggle('cooldown', !phase && !ready);
    tbtnBlinkLabel.textContent = label;
  } else if (isShrineUtil) {
    if (state.shrineActiveTimer > 0) {
      gdockStatBlink.textContent = `${state.shrineActiveTimer.toFixed(1)}s`;
      gdockStatBlink.className = 'gdock-badge active-hot';
      tbtnBlink.classList.remove('cooldown');
      tbtnBlinkLabel.textContent = `${state.shrineActiveTimer.toFixed(1)}s`;
    } else if (state.shrineCooldownRatio <= 0.01) {
      gdockStatBlink.textContent = 'RDY';
      gdockStatBlink.className = 'gdock-badge';
      tbtnBlink.classList.remove('cooldown');
      tbtnBlinkLabel.textContent = gHud.slots.utility.shortLabel;
    } else {
      const pctShrine = Math.round((1 - state.shrineCooldownRatio) * 100);
      gdockStatBlink.textContent = `${pctShrine}%`;
      gdockStatBlink.className = 'gdock-badge on-cd';
      tbtnBlink.classList.add('cooldown');
      tbtnBlinkLabel.textContent = `${pctShrine}%`;
    }
  } else if (isRctUtil) {
    if (state.domainAmpActive) {
      gdockStatBlink.textContent = state.domainAmpAbsorbs > 0 ? `AMP×${state.domainAmpAbsorbs}` : 'AMP!';
      gdockStatBlink.className = 'gdock-badge active-hot';
      tbtnBlink.classList.remove('cooldown');
      tbtnBlinkLabel.textContent = state.domainAmpAbsorbs > 0 ? `AMP×${state.domainAmpAbsorbs}` : 'AMP!';
    } else if (state.rctCooldownRatio <= 0.01) {
      gdockStatBlink.textContent = state.zoneTimer > 0 ? 'ZONE' : 'RDY';
      gdockStatBlink.className = state.zoneTimer > 0 ? 'gdock-badge active-hot' : 'gdock-badge';
      tbtnBlink.classList.remove('cooldown');
      tbtnBlinkLabel.textContent = state.zoneTimer > 0 ? 'ZONE!' : gHud.slots.utility.shortLabel;
    } else {
      const pctRct = Math.round((1 - state.rctCooldownRatio) * 100);
      gdockStatBlink.textContent = `${pctRct}%`;
      gdockStatBlink.className = 'gdock-badge on-cd';
      tbtnBlink.classList.add('cooldown');
      tbtnBlinkLabel.textContent = `${pctRct}%`;
    }
  } else if (isAirStepUtil) {
    if (state.chainsawActive) {
      gdockStatBlink.textContent = `SAW ${state.airStepCharges}`;
      gdockStatBlink.className = 'gdock-badge active-hot';
      tbtnBlink.classList.remove('cooldown');
      tbtnBlinkLabel.textContent = `SAW ${state.airStepCharges}`;
    } else if (state.airStepCharges > 0) {
      gdockStatBlink.textContent = `${state.airStepCharges}/${state.airStepMaxCharges}`;
      gdockStatBlink.className = 'gdock-badge';
      tbtnBlink.classList.remove('cooldown');
      tbtnBlinkLabel.textContent = `STEP ${state.airStepCharges}`;
    } else {
      const pctStep = Math.round((1 - state.airStepCooldownRatio) * 100);
      gdockStatBlink.textContent = `${pctStep}%`;
      gdockStatBlink.className = 'gdock-badge on-cd';
      tbtnBlink.classList.add('cooldown');
      tbtnBlinkLabel.textContent = `${pctStep}%`;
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
      gdockStatBlink.textContent = pairLbl;
      gdockStatBlink.className = 'gdock-badge active-hot';
      tbtnBlink.classList.remove('cooldown');
      tbtnBlinkLabel.textContent = bState.feintReady ? 'FEINT!' : 'SWAP!';
    } else if (bState.charges > 0 && smartIntentHot) {
      const smartTag =
        bState.intentMode === 'counter' ? `⚡${bState.charges}` :
        bState.intentMode === 'delivery' ? `DLVR ${bState.charges}` :
        bState.intentMode === 'trap' ? `TRAP ${bState.charges}` :
        `IQ! ${bState.charges}`;
      gdockStatBlink.textContent = smartTag;
      gdockStatBlink.className = 'gdock-badge active-hot';
      tbtnBlink.classList.remove('cooldown');
      tbtnBlinkLabel.textContent = `CLAP ${bState.charges}`;
    } else if (bState.blindspotActive) {
      gdockStatBlink.textContent = `BLIND ${bState.charges}`;
      gdockStatBlink.className = 'gdock-badge active-hot';
      tbtnBlink.classList.remove('cooldown');
      tbtnBlinkLabel.textContent = `CLAP ${bState.charges}`;
    } else if (bState.charges > 0) {
      const rhythmSuffix = bState.rhythmStacks > 0 ? `·×${bState.rhythmStacks}` : '';
      gdockStatBlink.textContent = `${bState.charges}/${bState.maxCharges}${rhythmSuffix}`;
      gdockStatBlink.className = bState.rhythmStacks >= 2 ? 'gdock-badge active-hot' : 'gdock-badge';
      tbtnBlink.classList.remove('cooldown');
      tbtnBlinkLabel.textContent = `CLAP ${bState.charges}`;
    } else {
      const pctClap = Math.round((1 - bState.cooldownRatio) * 100);
      gdockStatBlink.textContent = `${pctClap}%`;
      gdockStatBlink.className = 'gdock-badge on-cd';
      tbtnBlink.classList.add('cooldown');
      tbtnBlinkLabel.textContent = `${pctClap}%`;
    }
  } else if (state.blinkCharges > 0) {
    gdockStatBlink.textContent = `${state.blinkCharges}/${state.blinkMaxCharges}`;
    gdockStatBlink.className = 'gdock-badge';
    tbtnBlink.classList.remove('cooldown');
    tbtnBlinkLabel.textContent = `${gHud.slots.utility.shortLabel} ${state.blinkCharges}`;
  } else {
    const pctBlink = Math.round((1 - state.blinkCooldownRatio) * 100);
    gdockStatBlink.textContent = `${pctBlink}%`;
    gdockStatBlink.className = 'gdock-badge on-cd';
    tbtnBlink.classList.add('cooldown');
    tbtnBlinkLabel.textContent = `${pctBlink}%`;
  }
  if (state.dashCooldownRatio <= 0.01) {
    gdockStatDash.textContent = 'RDY';
    gdockStatDash.className = 'gdock-badge';
    tbtnDash.classList.remove('cooldown');
    tbtnDashLabel.textContent = 'DASH';
  } else {
    const pct = Math.round((1 - state.dashCooldownRatio) * 100);
    gdockStatDash.textContent = `${pct}%`;
    gdockStatDash.className = 'gdock-badge on-cd';
    tbtnDash.classList.add('cooldown');
    tbtnDashLabel.textContent = `${pct}%`;
  }

  // Let the contact frame breathe before showing the finishing KO's results.
  matchBanner.classList.toggle('deluge-ko', state.matchStatus === 'victory' && state.royalDeluge.landed);
  if (state.matchStatus === 'playing') {
    matchBanner.classList.add('hidden');
  } else {
    matchBanner.classList.remove('hidden');

    const mins = Math.floor(state.duelTime / 60);
    const secs = Math.floor(state.duelTime % 60);
    const tenths = Math.floor((state.duelTime % 1) * 10);
    const timeStr = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}.${tenths}`;
    const hpRemPct = Math.round(hpPct);

    statEndTime.textContent = timeStr;
    statEndDeflects.textContent = `${state.autoDeflectCount}`;
    statEndDodges.textContent = `${state.perfectDodgeCount}`;
    statEndWallkicks.textContent = `${state.wallKickCount}`;
    statEndClashes.textContent = `${state.beamClashWins}`;
    statEndHp.textContent = `${hpRemPct}%`;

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

      bannerTitle.textContent = 'VICTORY';
      bannerTitle.className = 'banner-title';
      bannerSub.textContent = `Archmage dikalahkan · Mode ${state.bossDifficulty.toUpperCase()} · R / Enter untuk ulang`;
    } else {
      rank = state.bossPhase === 3 && stylePts >= 22 ? 'B' : 'C';
      bannerTitle.textContent = 'SHATTERED';
      bannerTitle.className = 'banner-title defeat';
      bannerSub.textContent = `Gugur di ${PHASE_ROMAN[state.bossPhase]} · Ketuk REMATCH atau tekan R / Enter`;
    }

    bannerRank.textContent = rank;
    bannerRank.className = `banner-rank rank-${rank.toLowerCase()}`;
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
);

// 3-Tab Menu Switcher (Duel & Visual | Grimoire Codex | Kontrol & Sandbox)
const setMenuTab = (tab: 'visual' | 'grimoire' | 'controls') => {
  closeJugonEditor(false);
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
  engine.resetMatch();
  // Relock the pointer / reactivate the touch session after the result screen.
  engine.startPlay();
};

btnPlay.addEventListener('click', () => {
  closeJugonEditor(false);
  // "Lanjutkan" after victory/defeat must start a fresh duel; resuming with
  // zero HP would only replay the defeat.
  if (lastMatchStatus !== 'playing') engine.resetMatch();
  engine.startPlay();
});

btnReset.addEventListener('click', () => {
  closeJugonEditor(false);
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
  engine.resetMatch();
});

btnHudMenu.addEventListener('click', (e) => {
  e.stopPropagation();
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
