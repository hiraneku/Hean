import { SPEECH_ORDER } from '../spells/CursedSpeechConfig.ts';
import type { GrimoireManager } from '../spells/GrimoireManager';
import {
  SPELL_CATALOG,
  SPELL_LIST,
  SPELL_SLOT_META,
  SPELL_SLOT_ORDER,
  renderSpellSigilSvg,
} from '../spells/SpellRegistry.ts';
import type { DeckId, SpellDefinition, SpellId, SpellSlot } from '../spells/SpellTypes';

const GOJO_SPELLS: SpellDefinition[] = [
  SPELL_CATALOG.lapse_blue,
  SPELL_CATALOG.reversal_red,
  SPELL_CATALOG.hollow_purple,
];

export class GrimoireUI {
  private container: HTMLElement;
  private grimoire: GrimoireManager;
  private onActivateDeck: (deckId: DeckId) => void;
  private onPlaySfx: (toDeckB: boolean) => void;
  private onOpenJugon: (entry: HTMLElement) => void;

  private editingDeck: DeckId = 'A';
  private filterSlot: SpellSlot | 'all' | 'gojo' = 'all';
  private selectedSpellId: SpellId = 'lapse_blue';

  constructor(
    container: HTMLElement,
    grimoire: GrimoireManager,
    onActivateDeck: (deckId: DeckId) => void,
    onPlaySfx: (toDeckB: boolean) => void,
    onOpenJugon: (entry: HTMLElement) => void,
  ) {
    this.container = container;
    this.grimoire = grimoire;
    this.onActivateDeck = onActivateDeck;
    this.onPlaySfx = onPlaySfx;
    this.onOpenJugon = onOpenJugon;
    this.editingDeck = grimoire.getActiveDeckId();

    this.grimoire.subscribe(() => this.render());
    this.container.addEventListener('click', this.handleClick);
    this.render();
  }

  public syncEditingDeckToActive(): void {
    this.editingDeck = this.grimoire.getActiveDeckId();
    this.render();
  }

  private handleClick = (e: Event): void => {
    const target = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-g-action]');
    if (!target) return;

    const action = target.dataset.gAction;
    if (action === 'open-jugon') {
      this.onOpenJugon(target);
      return;
    }
    if (action === 'select-deck') {
      const deckId = target.dataset.deck === 'B' ? 'B' : 'A';
      this.editingDeck = deckId;
      this.onPlaySfx(deckId === 'B');
      this.render();
      return;
    }

    if (action === 'activate-deck') {
      const deckId = target.dataset.deck === 'B' ? 'B' : 'A';
      this.editingDeck = deckId;
      this.onActivateDeck(deckId);
      this.render();
      return;
    }

    if (action === 'copy-deck') {
      const other: DeckId = this.editingDeck === 'A' ? 'B' : 'A';
      this.grimoire.copyDeck(this.editingDeck, other);
      this.onPlaySfx(other === 'B');
      return;
    }

    if (action === 'reset-deck') {
      this.grimoire.resetDeck(this.editingDeck);
      this.onPlaySfx(this.editingDeck === 'B');
      return;
    }

    if (action === 'focus-slot') {
      const slot = target.dataset.slot as SpellSlot | undefined;
      if (!slot) return;
      this.filterSlot = this.filterSlot === slot ? 'all' : slot;
      const deck = this.grimoire.getDeck(this.editingDeck);
      const equippedId = deck.slots[slot];
      if (equippedId) {
        this.selectedSpellId = equippedId;
      } else {
        const firstForSlot = SPELL_LIST.find((s) => s.slot === slot);
        if (firstForSlot) this.selectedSpellId = firstForSlot.id;
      }
      this.render();
      return;
    }

    if (action === 'clear-slot') {
      e.stopPropagation();
      const slot = target.dataset.slot as SpellSlot | undefined;
      if (!slot) return;
      this.grimoire.clearSlot(this.editingDeck, slot);
      this.onPlaySfx(this.editingDeck === 'B');
      return;
    }

    if (action === 'filter-slot') {
      const val = target.dataset.slot as SpellSlot | 'all' | 'gojo' | undefined;
      if (!val) return;
      this.filterSlot = val;
      const visible = this.getFilteredSpells();
      if (visible.length > 0 && !visible.some((s) => s.id === this.selectedSpellId)) {
        this.selectedSpellId = visible[0].id;
      }
      this.render();
      return;
    }

    if (action === 'select-spell') {
      const spellId = target.dataset.spell as SpellId | undefined;
      if (!spellId || !(spellId in SPELL_CATALOG)) return;
      this.selectedSpellId = spellId;
      this.render();
      return;
    }

    if (action === 'toggle-equip') {
      const deckId = target.dataset.deck === 'B' ? 'B' : 'A';
      const spellId = target.dataset.spell as SpellId | undefined;
      if (!spellId || !(spellId in SPELL_CATALOG)) return;
      this.grimoire.toggleSpellInDeck(deckId, spellId);
      this.onPlaySfx(deckId === 'B');
    }
  };

  private getFilteredSpells(): SpellDefinition[] {
    if (this.filterSlot === 'all') return SPELL_LIST;
    if (this.filterSlot === 'gojo') return GOJO_SPELLS;
    return SPELL_LIST.filter((s) => s.slot === this.filterSlot);
  }

  public render(): void {
    const state = this.grimoire.getState();
    const editingDeckObj = state.decks[this.editingDeck];
    const otherDeckId: DeckId = this.editingDeck === 'A' ? 'B' : 'A';
    const isEditingActive = state.activeDeck === this.editingDeck;
    const filteredSpells = this.getFilteredSpells();
    const selected = SPELL_CATALOG[this.selectedSpellId] ?? SPELL_LIST[0];

    const deckA = state.decks.A;
    const deckB = state.decks.B;
    const equippedInA = deckA.slots[selected.slot] === selected.id;
    const equippedInB = deckB.slots[selected.slot] === selected.id;

    // 1. Dual-Deck Header Switcher
    const deckCardsHtml = (['A', 'B'] as const)
      .map((deckId) => {
        const d = state.decks[deckId];
        const filledCount = SPELL_SLOT_ORDER.filter((sl) => d.slots[sl] !== null).length;
        const isEdit = this.editingDeck === deckId;
        const isLive = state.activeDeck === deckId;
        return `
          <button
            type="button"
            class="g-deck-tab ${isEdit ? 'editing' : ''} ${deckId === 'B' ? 'deck-b' : 'deck-a'}"
            data-g-action="select-deck"
            data-deck="${deckId}"
          >
            <div class="g-deck-tab-top">
              <span class="g-deck-name">${d.name}</span>
              ${
                isLive
                  ? '<span class="g-live-badge">● AKTIF</span>'
                  : '<span class="g-standby-badge">QUICK-SWAP</span>'
              }
            </div>
            <div class="g-deck-tab-sub">
              <span>${filledCount}/4 Slot Terisi</span>
              <span class="g-deck-swap-hint">${deckId === 'A' ? 'Cyan Resonance' : 'Eclipse Resonance'}</span>
            </div>
          </button>
        `;
      })
      .join('');

    // 2. 4-Slot Interactive Deck Rack
    const rackHtml = SPELL_SLOT_ORDER.map((slot) => {
      const meta = SPELL_SLOT_META[slot];
      const spellId = editingDeckObj.slots[slot];
      const spell = spellId ? SPELL_CATALOG[spellId] : null;
      const isFiltered = this.filterSlot === slot;
      const isViewingThis = spell !== null && spell.id === selected.id;

      return `
        <div
          class="g-slot-card ${spell ? 'filled' : 'empty'} ${isFiltered ? 'filtered' : ''} ${isViewingThis ? 'viewing' : ''}"
          style="--slot-accent:${spell ? spell.colorHex : meta.accentHex}"
          data-g-action="focus-slot"
          data-slot="${slot}"
          role="button"
          tabindex="0"
        >
          <div class="g-slot-head">
            <span class="g-slot-roman">${meta.roman} · ${meta.label}</span>
            ${
              spell
                ? `<button type="button" class="g-slot-clear" title="Kosongkan slot ini" data-g-action="clear-slot" data-slot="${slot}">×</button>`
                : `<span class="g-slot-key">${meta.mobileBtn}</span>`
            }
          </div>
          <div class="g-slot-body">
            <div class="g-slot-sigil">
              ${
                spell
                  ? renderSpellSigilSvg(spell.sigilVariant, spell.colorHex, spell.accentHex)
                  : renderSpellSigilSvg('empty', meta.accentHex)
              }
            </div>
            <div class="g-slot-info">
              <div class="g-slot-spell-name">${spell ? spell.name : 'Slot Kosong'}</div>
              <div class="g-slot-bind">${meta.mobileBtn} · ${meta.pcKey}</div>
            </div>
          </div>
        </div>
      `;
    }).join('');

    // 3. Codex Filter Pills
    const filterButtonsHtml = [
      { id: 'all', label: 'SEMUA' },
      { id: 'gojo', label: 'GOJO' },
      ...SPELL_SLOT_ORDER.map((sl) => ({ id: sl, label: SPELL_SLOT_META[sl].label })),
    ]
      .map(
        (f) => `
        <button
          type="button"
          class="g-filter-pill ${this.filterSlot === f.id ? 'active' : ''}"
          data-g-action="filter-slot"
          data-slot="${f.id}"
        >${f.label}</button>`
      )
      .join('');

    // 4. Codex Index Cards
    const spellListHtml = filteredSpells
      .map((s) => {
        const meta = SPELL_SLOT_META[s.slot];
        const inA = deckA.slots[s.slot] === s.id;
        const inB = deckB.slots[s.slot] === s.id;
        const isSelected = s.id === selected.id;
        return `
          <button
            type="button"
            class="g-spell-item ${isSelected ? 'selected' : ''}"
            style="--spell-col:${s.colorHex};--spell-acc:${s.accentHex}"
            data-g-action="select-spell"
            data-spell="${s.id}"
          >
            <div class="g-spell-item-sigil">
              ${renderSpellSigilSvg(s.sigilVariant, s.colorHex, s.accentHex)}
            </div>
            <div class="g-spell-item-main">
              <div class="g-spell-item-top">
                <span class="g-spell-item-name">${s.name}</span>
                <span class="g-spell-item-slot">${meta.label}</span>
              </div>
              <div class="g-spell-item-meta">
                <span>${s.element}</span>
                <span>·</span>
                <span>${s.castType}</span>
              </div>
              <div class="g-spell-item-badges">
                ${inA ? '<span class="g-deck-pip pip-a">DECK A</span>' : ''}
                ${inB ? '<span class="g-deck-pip pip-b">DECK B</span>' : ''}
                ${!inA && !inB ? '<span class="g-deck-pip pip-none">TERBUKA</span>' : ''}
              </div>
            </div>
          </button>
        `;
      })
      .join('');

    // 5. Illuminated Spell Folio (Right Detail Pane)
    const slotMeta = SPELL_SLOT_META[selected.slot];
    const statRows: Array<{ label: string; value: number }> = [
      { label: 'DAYA HANCUR', value: selected.stats.power },
      { label: 'KECEPATAN', value: selected.stats.speed },
      { label: 'KONTROL', value: selected.stats.control },
      { label: 'STAGGER', value: selected.stats.impact },
    ];
    const statsHtml = statRows
      .map(
        (r) => `
        <div class="g-stat-row">
          <span class="g-stat-label">${r.label}</span>
          <div class="g-stat-track">
            <div class="g-stat-fill" style="width:${r.value}%"></div>
          </div>
          <span class="g-stat-num">${r.value}</span>
        </div>
      `
      )
      .join('');

    const mechanicsHtml = selected.guide.mechanics
      .map((m) => `<li><span class="g-rune-bullet">✦</span><span>${m}</span></li>`)
      .join('');

    const gojoCardsHtml = GOJO_SPELLS.map((spell) => {
      const meta = SPELL_SLOT_META[spell.slot];
      const isSelected = selected.id === spell.id;
      const inA = deckA.slots[spell.slot] === spell.id;
      const inB = deckB.slots[spell.slot] === spell.id;
      const deckPresence = [inA ? 'A' : '', inB ? 'B' : '']
        .filter(Boolean)
        .join(' · ') || 'BELUM DIPASANG';
      return `
        <button
          type="button"
          class="g-gojo-technique ${isSelected ? 'selected' : ''}"
          style="--spell-col:${spell.colorHex}"
          data-g-action="select-spell"
          data-spell="${spell.id}"
          aria-pressed="${isSelected}"
        >
          <span class="g-gojo-technique-sigil">
            ${renderSpellSigilSvg(spell.sigilVariant, spell.colorHex, spell.accentHex)}
          </span>
          <span class="g-gojo-technique-copy">
            <span class="g-gojo-technique-slot">${meta.roman} · ${meta.label}</span>
            <strong class="g-gojo-technique-name">${spell.name}</strong>
            <span class="g-gojo-technique-equipped">${deckPresence}</span>
          </span>
          <span class="g-gojo-technique-arrow" aria-hidden="true">↗</span>
        </button>
      `;
    }).join('');

    const gojoSectionHtml = `
      <section class="g-gojo-feature" aria-labelledby="g-gojo-feature-title">
        <div class="g-gojo-feature-head">
          <div>
            <span class="g-gojo-feature-kicker">GOJO SATORU · LIMITLESS</span>
            <h2 id="g-gojo-feature-title" class="g-gojo-feature-title">TEKNIK GOJO</h2>
          </div>
          <span class="g-gojo-feature-count">3 TEKNIK</span>
        </div>
        <div class="g-gojo-technique-list">${gojoCardsHtml}</div>
      </section>
    `;

    this.container.innerHTML = `
      <div class="grimoire-shell">
        ${gojoSectionHtml}

        <!-- Header Dual-Deck Bar -->
        <div class="g-topbar">
          <div class="g-deck-tabs">${deckCardsHtml}</div>
          <div class="g-deck-tools">
            ${
              !isEditingActive
                ? `<button type="button" class="g-tool-btn primary" data-g-action="activate-deck" data-deck="${this.editingDeck}">AKTIFKAN DECK ${this.editingDeck}</button>`
                : `<span class="g-quickswap-chip">QUICK-SWAP: Z / 1 / SCROLL · HP: DECK</span>`
            }
            <button type="button" class="g-tool-btn" data-g-action="copy-deck">SALIN → DECK ${otherDeckId}</button>
            <button type="button" class="g-tool-btn" data-g-action="reset-deck">RESET</button>
          </div>
        </div>

        <button type="button" class="g-jugon-entry" data-g-action="open-jugon" aria-controls="jugon-editor">
          <span class="g-jugon-seal" lang="ja" aria-hidden="true">呪言</span>
          <span class="g-jugon-entry-copy"><small>SIGNATURE · CURSED SPEECH</small><strong>Deck Jugon</strong></span>
          <span class="g-jugon-entry-meta">${SPEECH_ORDER.length} TITAH <i></i> 4 SLOT</span>
          <span class="g-jugon-cta">Atur Deck <span aria-hidden="true">→</span></span>
        </button>

        <!-- 4-Slot Interactive Deck Rack -->
        <div class="g-rack-wrap">
          <div class="g-rack-header">
            <span class="g-rack-title">SUSUNAN ${editingDeckObj.name}</span>
            <span class="g-rack-note">Klik slot untuk filter · Klik × untuk lepas</span>
          </div>
          <div class="g-slot-rack">${rackHtml}</div>
        </div>

        <!-- Split-View Arcane Codex -->
        <div class="g-codex-grid">
          <!-- Left: Catalog Index -->
          <div class="g-catalog-col">
            <div class="g-codex-head">
              <h3>ARCANUM INDEX <span class="g-count-pill">${SPELL_LIST.length} TERBUKA</span></h3>
              <div class="g-filter-bar">${filterButtonsHtml}</div>
            </div>
            <div class="g-spell-list">${spellListHtml}</div>
          </div>

          <!-- Right: Illuminated Spell Folio -->
          <div class="g-folio-col" data-spell-id="${selected.id}" style="--spell-col:${selected.colorHex};--spell-acc:${selected.accentHex}">
            <div class="g-folio-hero">
              <div class="g-folio-emblem">
                <div class="g-folio-halo"></div>
                ${renderSpellSigilSvg(selected.sigilVariant, selected.colorHex, selected.accentHex)}
              </div>
              <div class="g-folio-title-block">
                <div class="g-folio-kicker">${selected.arcaneTitle}</div>
                <h2 class="g-folio-title">${selected.name}</h2>
                <div class="g-folio-tags">
                  <span class="g-tag g-tag-slot">SLOT ${slotMeta.roman} · ${slotMeta.label}</span>
                  <span class="g-tag">${selected.element}</span>
                  <span class="g-tag">${selected.manaCostLabel}</span>
                  <span class="g-tag">${selected.cooldownLabel}</span>
                </div>
              </div>
            </div>

            <p class="g-folio-summary">${selected.summary}</p>
            ${selected.id === 'cursed_speech'
              ? '<button type="button" class="g-jugon-folio-link" data-g-action="open-jugon" aria-controls="jugon-editor">Atur Deck Jugon <span aria-hidden="true">→</span></button>'
              : ''}

            <div class="g-folio-stats">${statsHtml}</div>

            <div class="g-folio-section">
              <h4>CARA MENGGUNAKAN</h4>
              <div class="g-usage-grid">
                <div class="g-usage-box">
                  <span class="g-usage-plat">PC · KEYBOARD / MOUSE</span>
                  <p>${selected.guide.pc}</p>
                </div>
                <div class="g-usage-box">
                  <span class="g-usage-plat">HP · TOUCHSCREEN</span>
                  <p>${selected.guide.mobile}</p>
                </div>
              </div>
            </div>

            <div class="g-folio-section">
              <h4>MEKANIK &amp; INTERAKSI PERTARUNGAN</h4>
              <ul class="g-mechanics-list">${mechanicsHtml}</ul>
            </div>

            <div class="g-protip-box">
              <span class="g-protip-label">✦ TIPS DUEL</span>
              <span>${selected.guide.proTip}</span>
            </div>

            <div class="g-equip-bar">
              <button
                type="button"
                class="g-equip-btn deck-a ${equippedInA ? 'equipped' : ''}"
                data-g-action="toggle-equip"
                data-deck="A"
                data-spell="${selected.id}"
              >
                ${equippedInA ? '✓ TERPASANG DI DECK A (LEPAS)' : '+ PASANG KE DECK A'}
              </button>
              <button
                type="button"
                class="g-equip-btn deck-b ${equippedInB ? 'equipped' : ''}"
                data-g-action="toggle-equip"
                data-deck="B"
                data-spell="${selected.id}"
              >
                ${equippedInB ? '✓ TERPASANG DI DECK B (LEPAS)' : '+ PASANG KE DECK B'}
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  }
}
