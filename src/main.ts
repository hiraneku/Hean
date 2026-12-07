import './style.css';
import { GameEngine } from './engine/GameEngine';
import { GrimoireUI } from './ui/GrimoireUI';
import { DELUGE_FINALE, DELUGE_RELIC_TOTAL, DELUGE_SITES, DELUGE_WAVES, ROYAL_DELUGE } from './spells/gateOfBabylon/RoyalDelugePlan';
import type { ArenaTheme, BossDifficulty, GraphicsQuality, HudState } from './types/game';

const root = document.getElementById('game-root')!;
const menuOverlay = document.getElementById('menu-overlay')!;
const menuCard = menuOverlay.querySelector('.menu-card') as HTMLElement;
const grimoireRoot = document.getElementById('grimoire-root')!;
const btnPlay = document.getElementById('btn-play') as HTMLButtonElement;
const btnReset = document.getElementById('btn-reset') as HTMLButtonElement;
const btnFullscreen = document.getElementById('btn-fullscreen') as HTMLButtonElement;
const btnRematch = document.getElementById('btn-rematch') as HTMLButtonElement;
const btnEquipDeluge = document.getElementById('btn-equip-deluge') as HTMLButtonElement;
const delugeLoadoutSlot = document.getElementById('deluge-loadout-slot')!;
const delugeLoadoutHint = document.getElementById('deluge-loadout-hint')!;

// HUD DOM references
const hudEl = document.getElementById('hud')!;
const bossHpFill = document.getElementById('boss-hp-fill')!;
const bossPhaseEl = document.getElementById('boss-phase')!;
const bossStateEl = document.getElementById('boss-state')!;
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
const treasuryHudEl = document.getElementById('treasury-hud')!;
const treasuryPipsEl = document.getElementById('treasury-pips')!;
const treasuryCountEl = document.getElementById('treasury-count')!;
const treasuryTimeFillEl = document.getElementById('treasury-time-fill')!;
const gateAimEl = document.getElementById('gate-aim')!;
const gateTargetRangeEl = document.getElementById('gate-target-range')!;
const gateNextEl = document.getElementById('gate-next')!;
const gateNextCountEl = document.getElementById('gate-next-count')!;
const delugeHudEl = document.getElementById('deluge-hud')!;
const delugeAimEl = document.getElementById('deluge-aim')!;
const delugeWavesEl = document.getElementById('deluge-waves')!;
const delugeStatusEl = document.getElementById('deluge-status')!;
const delugeStatusShortEl = document.querySelector<HTMLElement>('.deluge-status-short')!;
const delugeValueEl = document.getElementById('deluge-value')!;
const delugeRoundsEl = document.getElementById('deluge-rounds')!;
const delugeFillEl = document.getElementById('deluge-progress-fill')!;
const delugeLookEl = document.getElementById('deluge-look')!;
const delugeLookArrow = document.getElementById('deluge-look-arrow')!;
const delugeLookLabel = document.getElementById('deluge-look-label')!;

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

function syncTouchUiVisibility(playing: boolean): void {
  const show = playing && engine.sandbox.showTouchControls;
  touchUi.classList.toggle('hidden', !show);
}

function updateDelugeHud(state: HudState, equipped: boolean): boolean {
  const { active, remaining, cooldown, wave, fired, opened, finale, lockedAim } = state.royalDeluge;
  const opening = active && wave === 0;
  const visible = (equipped || active || finale === 'landed') && state.locked && state.matchStatus === 'playing' && !state.beamClashActive;
  const homing = (lockedAim ?? state.gateAimMode) === 'homing';
  const manaReady = engine.sandbox.infiniteMana || state.playerMana >= ROYAL_DELUGE.manaCost;
  const ready = !active && cooldown <= 0 && manaReady;
  const skyGate = finale === 'opening';
  const swordFall = finale === 'descending';
  const finishing = active && (skyGate || swordFall);
  // Announce the finale before the downward-facing sky mouth opens.
  const gateNext = active && !finishing && remaining <= DELUGE_FINALE.gateLead + DELUGE_FINALE.descentSeconds + 1.2;
  const countdown = `${(Math.ceil(remaining * 10) / 10).toFixed(1)}s`;
  const time = `${Math.ceil(cooldown)}s`;
  const castPrompt = engine.sandbox.showTouchControls ? 'Ketuk DELUGE' : 'Tekan F';
  const setText = (el: HTMLElement, text: string) => { if (el.textContent !== text) el.textContent = text; };
  const lookAngle = visible ? state.royalDelugeLookAngle : null;
  delugeLookEl.classList.toggle('hidden', lookAngle === null);
  if (lookAngle !== null) {
    setText(delugeLookLabel, skyGate ? 'Portal Langit' : swordFall ? 'Pedang Turun' : 'Pedang Menancap');
    delugeLookArrow.style.transform = `rotate(${lookAngle.toFixed(3)}rad)`;
  }
  hudEl.classList.toggle('deluge-finale-view', visible && (gateNext || finishing || finale === 'landed'));
  delugeHudEl.classList.toggle('hidden', !visible);
  if (visible) {
    delugeHudEl.classList.toggle('ready', ready);
    delugeHudEl.classList.toggle('awakening', opening);
    delugeHudEl.classList.toggle('barrage', active && !opening);
    delugeHudEl.classList.toggle('finale-drop', gateNext || finishing);
    delugeAimEl.classList.toggle('homing', !finishing && homing);
    setText(delugeAimEl, finishing ? 'Area' : homing ? 'Homing' : 'Free');
    const phase = opening ? 'Buka Portal' : skyGate ? 'Portal Langit' : swordFall ? 'Pedang Turun' : gateNext ? 'Portal Langit Segera' : DELUGE_WAVES[wave - 1]?.name;
    setText(delugeStatusEl, active ? phase ?? '' : cooldown > 0 ? 'Cooldown' : manaReady ? castPrompt : 'Mana kurang');
    setText(delugeValueEl, active ? countdown : cooldown > 0 ? `${cooldown.toFixed(1)}s` : `${ROYAL_DELUGE.manaCost} MP`);
    const finished = fired === DELUGE_RELIC_TOTAL;
    delugeHudEl.classList.toggle('has-short-status', gateNext || finishing || finished);
    setText(delugeStatusShortEl, gateNext ? 'Langit' : skyGate ? 'Portal' : swordFall ? 'Pedang' : 'CD');
    delugeRoundsEl.classList.toggle('hidden', !active && !finished);
    const openedRatio = opened / DELUGE_SITES.length;
    if (active || finished) setText(delugeRoundsEl, opening ? `${opened}/${DELUGE_SITES.length}` : `${fired}/${DELUGE_RELIC_TOTAL}`);
    const progress = opening ? openedRatio : finishing ? Math.min(1, remaining / (DELUGE_FINALE.gateLead + DELUGE_FINALE.descentSeconds)) : active ? remaining / (ROYAL_DELUGE.durationSeconds - ROYAL_DELUGE.firstFireAt) :
      cooldown > 0 ? 1 - cooldown / ROYAL_DELUGE.cooldownSeconds : Number(ready);
    delugeFillEl.style.transform = `scaleX(${progress.toFixed(3)})`;
    const front = openedRatio * delugeWavesEl.children.length;
    const openingChip = Math.min(delugeWavesEl.children.length - 1, Math.floor(front));
    for (let i = 0; i < delugeWavesEl.children.length; i++) {
      const chip = delugeWavesEl.children[i];
      chip.classList.toggle('spent', finished || (opening ? i + 1 <= front : active && i < wave - 1));
      chip.classList.toggle('firing', active && !skyGate && i === wave - 1);
      chip.classList.toggle('drawn', (opening && i === openingChip) || (skyGate && i === DELUGE_WAVES.length));
    }
  }

  gdockStatHeavy.classList.toggle('hidden', !equipped);
  setText(gdockKeyHeavy, equipped ? 'F' : 'RMB');
  gdockStatHeavy.classList.toggle('on-cd', !active && !ready);
  gdockStatHeavy.classList.toggle('active-hot', active);
  if (equipped) setText(gdockStatHeavy, opening ? 'BUKA' : active ? countdown : cooldown > 0 ? time : ready ? 'RDY' : 'MP');
  tbtnBeam.classList.toggle('deluge-mode', equipped);
  tbtnBeam.classList.toggle('deluge-firing', equipped && active);
  tbtnBeam.classList.toggle('deluge-cooling', equipped && !active && !ready);
  tbtnBeamHint.classList.toggle('hidden', !equipped);
  if (equipped) setText(tbtnBeamHint, opening ? 'BUKA' : active ? countdown : cooldown > 0 ? time : ready ? 'KETUK' : `${ROYAL_DELUGE.manaCost} MP`);
  return visible && !active && homing;
}

function updateHud(state: HudState): void {
  const bossPct = Math.max(0, Math.min(100, (state.bossHp / state.bossMaxHp) * 100));
  bossHpFill.style.width = `${bossPct.toFixed(1)}%`;
  bossPhaseEl.textContent = PHASE_ROMAN[state.bossPhase];
  bossStateEl.textContent = state.bossStateLabel;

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
      text.startsWith('ROYAL TREASURE · ') ? text.replace('ROYAL TREASURE', 'Treasure') : '';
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
    clashFillPlayerEl.style.width = `${pct.toFixed(1)}%`;
  }

  const hpPct = Math.max(0, Math.min(100, (state.playerHp / state.playerMaxHp) * 100));
  playerHpFill.style.width = `${hpPct.toFixed(1)}%`;
  playerHpText.textContent = `${Math.ceil(state.playerHp)}`;

  const manaPct = Math.max(0, Math.min(100, (state.playerMana / state.playerMaxMana) * 100));
  playerManaFill.style.width = `${manaPct.toFixed(1)}%`;
  playerManaText.textContent = `${Math.round(state.playerMana)}`;

  // Reticle charge ring
  const dashOff = RETICLE_CIRCUMFERENCE * (1 - state.beamChargeRatio);
  reticleChargeEl.setAttribute('stroke-dashoffset', dashOff.toFixed(1));

  const gateEquipped = state.grimoire.slots.primary.spellId === 'gate_of_babylon';
  const delugeEquipped = state.grimoire.slots.heavy.spellId === 'royal_deluge';
  const delugeAiming = updateDelugeHud(state, delugeEquipped);
  const homing = gateEquipped && state.gateAimMode === 'homing';
  const showGate = gateEquipped && state.locked && state.matchStatus === 'playing' && !state.beamClashActive;
  reticleEl.classList.toggle('gate-equipped', showGate);
  reticleEl.classList.toggle('gate-ready', showGate && state.gateReadyRatio >= 0.999);
  reticleEl.classList.toggle('gate-aiming', (showGate && homing) || delugeAiming);
  treasuryHudEl.classList.toggle('hidden', !showGate);
  if (showGate) {
    reticleGateEl.setAttribute('stroke-dashoffset', (GATE_RING_CIRCUMFERENCE * (1 - state.gateReadyRatio)).toFixed(1));
    const { treasuryStacks: marks, treasuryMaxStacks: max, treasuryTimeRatio: time, treasuryDetonating: burst } = state;
    if (treasuryPipsEl.childElementCount !== max) {
      treasuryPipsEl.replaceChildren(...Array.from({ length: max }, () => {
        const pip = document.createElement('span');
        pip.className = 'treasury-pip';
        return pip;
      }));
    }
    const pips = treasuryPipsEl.children;
    for (let i = 0; i < pips.length; i++) pips[i].classList.toggle('filled', i < marks);
    treasuryHudEl.classList.toggle('primed', marks === max - 1);
    treasuryHudEl.classList.toggle('expiring', marks > 0 && time < 0.24);
    treasuryHudEl.classList.toggle('detonating', burst);
    treasuryTimeFillEl.style.transform = `scaleX(${time.toFixed(3)})`;
    const count = burst ? 'Burst' : `${marks}/${max}`;
    if (treasuryCountEl.textContent !== count) {
      treasuryCountEl.textContent = count;
    }
    const marksLabel = `${marks} of ${max} Treasury marks`;
    if (treasuryPipsEl.getAttribute('aria-label') !== marksLabel) treasuryPipsEl.setAttribute('aria-label', marksLabel);
    const aim = homing ? 'Homing' : 'Free';
    gateAimEl.classList.toggle('homing', homing);
    if (gateAimEl.textContent !== aim) gateAimEl.textContent = aim;
    const range = state.gateTargetDistance === null ? '—' : `${Math.round(state.gateTargetDistance)} m`;
    if (gateTargetRangeEl.textContent !== range) gateTargetRangeEl.textContent = range;
    const { name, remaining } = state.gateNextFormation;
    const next = name === 'cascade' ? 'Cascade' : 'Fan';
    const nextCount = remaining === 1 ? 'Next cast' : `${remaining} casts`;
    if (gateNextEl.textContent !== next) gateNextEl.textContent = next;
    if (gateNextCountEl.textContent !== nextCount) gateNextCountEl.textContent = nextCount;
    treasuryHudEl.classList.toggle('formation-ready', remaining === 1 && state.gateReadyRatio >= 0.999);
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
  pillAutoDef.textContent = state.autoDefense ? 'HEX ON' : 'HEX OFF';
  pillAutoDef.className = state.autoDefense ? 'pill pill-cyan' : 'pill pill-dim';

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

  // Active Grimoire 2-Deck HUD Synchronization (Unified Desktop Dock & Mobile Action Buttons!)
  const gHud = state.grimoire;
  const isDeckB = gHud.activeDeck === 'B';

  hudDockDeckBtn.classList.toggle('deck-a', !isDeckB);
  hudDockDeckBtn.classList.toggle('deck-b', isDeckB);
  hudDockDeckLabel.textContent = `DECK ${gHud.activeDeck}`;

  tbtnDeck.classList.toggle('deck-a', !isDeckB);
  tbtnDeck.classList.toggle('deck-b', isDeckB);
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
  tbtnFire.classList.toggle('gate-ready', gateEquipped && state.gateReadyRatio >= 0.999);
  tbtnFireLabel.textContent = gHud.slots.primary.shortLabel;
  const fireHint = homing ? 'AUTO' : 'AIM';
  if (tbtnFireHint.textContent !== fireHint) tbtnFireHint.textContent = fireHint;
  tbtnBeam.classList.toggle('sealed', !gHud.slots.heavy.equipped);
  tbtnBeam.classList.toggle('dismantle-mode', gHud.slots.heavy.spellId === 'dismantle');
  tbtnBeamLabel.textContent = gHud.slots.heavy.shortLabel;

  // Integrated Cooldown Badges in Unified Grimoire Dock + Mobile Touch Buttons
  const sigEquipped = gHud.slots.signature.equipped;
  const isFugaSig = gHud.slots.signature.spellId === 'fuga';
  const isWcsSig = gHud.slots.signature.spellId === 'world_cutting_slash';
  tbtnSalvo.classList.toggle('sealed', !sigEquipped);
  tbtnSalvo.classList.toggle('fuga-mode', isFugaSig);
  tbtnSalvo.classList.toggle('wcs-mode', isWcsSig);
  if (!sigEquipped) {
    gdockStatSalvo.textContent = '--';
    gdockStatSalvo.className = 'gdock-badge on-cd';
    tbtnSalvo.classList.remove('cooldown', 'active-salvo');
    tbtnSalvoLabel.textContent = 'SEALED';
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
  matchBanner.classList.toggle('deluge-ko', state.matchStatus === 'victory' && state.royalDeluge.finale === 'landed');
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
      bannerSub.textContent = `Archmage dikalahkan · Mode ${state.bossDifficulty.toUpperCase()}`;
    } else {
      rank = state.bossPhase === 3 && stylePts >= 22 ? 'B' : 'C';
      bannerTitle.textContent = 'SHATTERED';
      bannerTitle.className = 'banner-title defeat';
      bannerSub.textContent = `Gugur di ${PHASE_ROMAN[state.bossPhase]} · Ketuk REMATCH atau tekan R`;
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

// Sync initial toggle states with engine auto-detection
optTouch.checked = engine.sandbox.showTouchControls;
optFpv.checked = engine.sandbox.firstPerson;
optRagdoll.checked = engine.sandbox.ragdollCamera;
optLock.checked = engine.sandbox.targetLock;

function syncDelugeLoadout(): void {
  const deck = engine.grimoire.getActiveDeckId();
  const heavy = engine.grimoire.getActiveSlotSpell('heavy');
  const equipped = heavy?.id === 'royal_deluge';
  const cast = engine.sandbox.showTouchControls ? 'ketuk DELUGE' : 'tekan F';
  delugeLoadoutSlot.textContent = `Heavy · Deck ${deck} · ${heavy?.shortLabel ?? 'KOSONG'}`;
  delugeLoadoutHint.textContent = equipped
    ? `Mulai duel, lalu ${cast} sekali. Portal langit terpisah muncul di atas sasaran setelah ${DELUGE_RELIC_TOTAL - 1} relik (sekitar ${Math.round(DELUGE_FINALE.gateAt)} detik).`
    : `Pasang Royal Deluge untuk mengganti Heavy di Deck ${deck} saja. Primary tidak berubah.`;
  btnEquipDeluge.classList.toggle('hidden', equipped);
}
engine.grimoire.subscribe(syncDelugeLoadout);
syncDelugeLoadout();

// Initialize Grimoire Codex & 2-Deck Builder UI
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
  }
);

// 3-Tab Menu Switcher (Duel & Visual | Grimoire Codex | Kontrol & Sandbox)
const setMenuTab = (tab: 'visual' | 'grimoire' | 'controls') => {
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
btnEquipDeluge.addEventListener('click', () => {
  if (engine.grimoire.equipSpell(engine.grimoire.getActiveDeckId(), 'royal_deluge')) btnPlay.focus();
});

btnPlay.addEventListener('click', () => {
  engine.startPlay();
});

btnReset.addEventListener('click', () => {
  engine.resetMatch();
  engine.startPlay();
});

btnRematch.addEventListener('click', () => {
  engine.resetMatch();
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
  syncDelugeLoadout();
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
