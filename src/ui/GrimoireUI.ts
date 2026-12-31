import { SPEECH_ORDER } from '../spells/CursedSpeechConfig.ts';
import { DEFENSE_LIST, isDefenseId, type DefenseId } from '../defense/DefenseCatalog.ts';
import { getSpellBehavior } from '../spells/SpellBehavior.ts';
import type { GrimoireManager } from '../spells/GrimoireManager';
import {
  SPELL_CATALOG,
  SPELL_LIST,
  SPELL_SLOT_META,
  SPELL_SLOT_ORDER,
  getSpellsForSlot,
  renderSpellSigilSvg,
} from '../spells/SpellRegistry.ts';
import { DECK_ORDER, isDeckId, isSpellId, isSpellSlot } from '../spells/SpellTypes.ts';
import type { DeckId, GrimoireDeck, GrimoireState, SpellDefinition, SpellId, SpellSlot } from '../spells/SpellTypes';

const SPELL_DRAG_TYPE = 'application/x-hean-spell';

export interface GrimoireDefenseOptions {
  getActiveDefense?: () => DefenseId;
  onSelectDefense?: (id: DefenseId) => void;
}

type FocusSnapshot = {
  key: string | null;
  action: string | null;
  deck: string | null;
  spell: string | null;
  slot: string | null;
  search: boolean;
  selectionStart: number | null;
};

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, character => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[character]!);
}

/** A focused loadout builder: edit one deck at a time, then activate it when ready. */
export class GrimoireUI {
  private container: HTMLElement;
  private grimoire: GrimoireManager;
  private onActivateDeck: (deckId: DeckId) => void;
  private onPlaySfx: (toDeckB: boolean) => void;
  private readonly onOpenJugon: (entry: HTMLElement) => void;
  private readonly getActiveDefense?: () => DefenseId;
  private readonly onSelectDefense: (id: DefenseId) => void;
  private unsubscribe: () => void;

  private activeDefense: DefenseId;
  private editingDeck: DeckId;
  private filterSlot: SpellSlot | 'all' = 'all';
  private selectedSpellId: SpellId = 'gate_of_babylon';
  private searchQuery = '';
  private draggedSpellId: SpellId | null = null;
  private dragOverSlot: SpellSlot | null = null;
  private dropMessage = '';

  constructor(
    container: HTMLElement,
    grimoire: GrimoireManager,
    onActivateDeck: (deckId: DeckId) => void,
    onPlaySfx: (toDeckB: boolean) => void,
    onOpenJugon: (entry: HTMLElement) => void,
    defenseOptions: GrimoireDefenseOptions = {},
  ) {
    this.container = container;
    this.grimoire = grimoire;
    this.onActivateDeck = onActivateDeck;
    this.onPlaySfx = onPlaySfx;
    this.onOpenJugon = onOpenJugon;
    this.getActiveDefense = defenseOptions.getActiveDefense;
    this.onSelectDefense = defenseOptions.onSelectDefense ?? (() => {});
    this.activeDefense = this.getActiveDefense?.() ?? 'hex_aegis';
    this.editingDeck = grimoire.getActiveDeckId();

    this.unsubscribe = this.grimoire.subscribe(() => this.render());
    this.container.addEventListener('click', this.handleClick);
    this.container.addEventListener('input', this.handleInput);
    this.container.addEventListener('dragstart', this.handleDragStart);
    this.container.addEventListener('dragend', this.handleDragEnd);
    this.container.addEventListener('dragover', this.handleDragOver);
    this.container.addEventListener('dragleave', this.handleDragLeave);
    this.container.addEventListener('drop', this.handleDrop);
    this.render();
  }

  public dispose(): void {
    this.unsubscribe();
    this.container.removeEventListener('click', this.handleClick);
    this.container.removeEventListener('input', this.handleInput);
    this.container.removeEventListener('dragstart', this.handleDragStart);
    this.container.removeEventListener('dragend', this.handleDragEnd);
    this.container.removeEventListener('dragover', this.handleDragOver);
    this.container.removeEventListener('dragleave', this.handleDragLeave);
    this.container.removeEventListener('drop', this.handleDrop);
  }

  public syncEditingDeckToActive(): void {
    this.editingDeck = this.grimoire.getActiveDeckId();
    this.clearDragState();
    this.render();
  }

  /** Update only the defense cards; do not rebuild the spell loadout every frame. */
  public syncDefense(id: DefenseId): void {
    if (!isDefenseId(id)) return;
    this.activeDefense = id;
    const cards = this.container.querySelectorAll<HTMLElement>('[data-g-action="select-defense"]');
    for (const card of cards) {
      const selected = card.dataset.defense === id;
      card.classList.toggle('selected', selected);
      card.setAttribute('aria-pressed', String(selected));
      const status = card.querySelector<HTMLElement>('[data-defense-status]');
      if (status) status.textContent = selected ? '● AKTIF' : 'PILIH';
    }
  }

  public cancelInteraction(): void {
    const wasInteracting = this.draggedSpellId !== null || this.dragOverSlot !== null;
    this.clearDragState();
    if (wasInteracting) {
      this.dropMessage = 'Interaksi dibatalkan. Susunan tidak berubah.';
      this.render();
    }
  }

  private captureFocus(): FocusSnapshot | null {
    const active = this.container.ownerDocument.activeElement as HTMLElement | null;
    if (!active || !this.container.contains(active)) return null;
    const target = active.closest<HTMLElement>('[data-g-action], [data-g-search]');
    if (!target || !this.container.contains(target)) return null;
    return {
      key: target.dataset.focusKey ?? null,
      action: target.dataset.gAction ?? null,
      deck: target.dataset.deck ?? null,
      spell: target.dataset.spell ?? null,
      slot: target.dataset.slot ?? null,
      search: target.hasAttribute('data-g-search'),
      selectionStart: target.tagName === 'INPUT' ? (target as HTMLInputElement).selectionStart : null,
    };
  }

  private restoreFocus(snapshot: FocusSnapshot | null): void {
    if (!snapshot || this.container.classList.contains('hidden')) return;
    if (snapshot.search) {
      const input = this.container.querySelector<HTMLInputElement>('[data-g-search]');
      if (!input) return;
      input.focus({ preventScroll: true });
      const cursor = Math.min(snapshot.selectionStart ?? input.value.length, input.value.length);
      input.setSelectionRange(cursor, cursor);
      return;
    }
    if (!snapshot.action) return;
    let target = snapshot.key
      ? this.container.querySelector<HTMLElement>(`[data-focus-key="${snapshot.key}"]`)
      : null;
    if (!target) {
      target = Array.from(this.container.querySelectorAll<HTMLElement>(`[data-g-action="${snapshot.action}"]`))
        .find(element =>
          (!snapshot.deck || element.dataset.deck === snapshot.deck) &&
          (!snapshot.spell || element.dataset.spell === snapshot.spell) &&
          (!snapshot.slot || element.dataset.slot === snapshot.slot)) ?? null;
    }
    // Actions that disappear after completion return focus to a useful nearby control.
    if (!target && snapshot.action === 'clear-slot' && snapshot.slot) {
      target = this.container.querySelector<HTMLElement>(`[data-focus-key="slot-${snapshot.slot}"]`);
    }
    if (!target && snapshot.action === 'activate-deck' && snapshot.deck) {
      target = this.container.querySelector<HTMLElement>(`[data-focus-key="deck-${snapshot.deck}"]`);
    }
    if (!target && (snapshot.action === 'clear-search' || snapshot.action === 'clear-filters')) {
      target = this.container.querySelector<HTMLElement>('[data-g-search]');
    }
    target?.focus({ preventScroll: true });
  }

  private handleClick = (event: Event): void => {
    const target = (event.target as HTMLElement | null)?.closest<HTMLElement>('[data-g-action]');
    if (!target) return;
    const action = target.dataset.gAction;

    if (action === 'open-jugon') {
      this.clearDragState();
      this.onOpenJugon(target);
      return;
    }
    if (action === 'select-defense') {
      const defenseId = target.dataset.defense;
      if (!isDefenseId(defenseId)) return;
      this.onSelectDefense(defenseId);
      this.activeDefense = defenseId;
      // Exclusive by construction: sync paints exactly this one card active.
      this.syncDefense(defenseId);
      this.dropMessage = `${DEFENSE_LIST.find(defense => defense.id === defenseId)?.name ?? defenseId} dipilih sebagai defence aktif. Hanya satu defence yang berjalan.`;
      this.render();
      return;
    }
    if (action === 'select-deck') {
      if (!isDeckId(target.dataset.deck)) return;
      this.editingDeck = target.dataset.deck;
      this.dropMessage = `Menyusun DECK ${this.editingDeck}. Aktifkan deck saat susunan siap.`;
      this.onPlaySfx(this.editingDeck !== 'A');
      this.render();
      return;
    }
    if (action === 'activate-deck') {
      if (!isDeckId(target.dataset.deck)) return;
      this.editingDeck = target.dataset.deck;
      const changed = this.grimoire.getActiveDeckId() !== this.editingDeck;
      this.onActivateDeck(this.editingDeck);
      this.finishMutation(`DECK ${this.editingDeck} sekarang aktif untuk duel.`, changed, this.editingDeck);
      return;
    }
    if (action === 'copy-deck') {
      const index = DECK_ORDER.indexOf(this.editingDeck);
      const other = DECK_ORDER[(index + 1) % DECK_ORDER.length];
      const previous = { ...this.grimoire.getDeck(other).slots };
      this.grimoire.copyDeck(this.editingDeck, other);
      const changed = this.deckChanged(other, previous);
      this.finishMutation(
        changed ? `DECK ${this.editingDeck} disalin ke DECK ${other}.` : `DECK ${other} sudah sama dengan DECK ${this.editingDeck}.`,
        changed,
        other,
      );
      return;
    }
    if (action === 'reset-deck') {
      const previous = { ...this.grimoire.getDeck(this.editingDeck).slots };
      this.grimoire.resetDeck(this.editingDeck);
      const changed = this.deckChanged(this.editingDeck, previous);
      this.finishMutation(
        changed ? `DECK ${this.editingDeck} dikembalikan ke susunan default.` : `DECK ${this.editingDeck} sudah menggunakan susunan default.`,
        changed,
        this.editingDeck,
      );
      return;
    }
    if (action === 'focus-slot') {
      if (!isSpellSlot(target.dataset.slot)) return;
      const slot = target.dataset.slot;
      this.filterSlot = this.filterSlot === slot ? 'all' : slot;
      const equippedId = this.grimoire.getDeck(this.editingDeck).slots[slot];
      this.selectedSpellId = equippedId ?? getSpellsForSlot(slot)[0]?.id ?? this.selectedSpellId;
      this.dropMessage = `${SPELL_SLOT_META[slot].label} dipilih. Pilih sihir yang cocok dari katalog.`;
      this.render();
      return;
    }
    if (action === 'clear-slot') {
      event.stopPropagation();
      if (!isSpellSlot(target.dataset.slot)) return;
      const slot = target.dataset.slot;
      const changed = this.grimoire.clearSlot(this.editingDeck, slot);
      this.finishMutation(
        changed ? `${SPELL_SLOT_META[slot].label} pada DECK ${this.editingDeck} dikosongkan.` : `${SPELL_SLOT_META[slot].label} sudah kosong.`,
        changed,
        this.editingDeck,
      );
      return;
    }
    if (action === 'filter-slot') {
      const value = target.dataset.slot;
      if (value !== 'all' && !isSpellSlot(value)) return;
      this.filterSlot = value;
      const visible = this.getFilteredSpells();
      if (visible.length > 0 && !visible.some(spell => spell.id === this.selectedSpellId)) {
        this.selectedSpellId = visible[0].id;
      }
      this.dropMessage = value === 'all' ? 'Menampilkan semua sihir.' : `Filter ${SPELL_SLOT_META[value].label} aktif.`;
      this.render();
      return;
    }
    if (action === 'select-spell') {
      const spellId = target.dataset.spell;
      if (!isSpellId(spellId)) return;
      this.selectedSpellId = spellId;
      this.dropMessage = `${SPELL_CATALOG[spellId].name} dipilih. Klik PASANG, atau tarik kartunya ke slot ${SPELL_SLOT_META[SPELL_CATALOG[spellId].slot].label}.`;
      this.render();
      return;
    }
    if (action === 'equip-spell' || action === 'unequip-spell' || action === 'toggle-equip') {
      if (!isDeckId(target.dataset.deck) || !isSpellId(target.dataset.spell)) return;
      const deckId = target.dataset.deck;
      const spellId = target.dataset.spell;
      const definition = SPELL_CATALOG[spellId];
      const before = this.grimoire.getDeck(deckId).slots[definition.slot];
      const wasEquipped = before === spellId;
      const shouldEquip = action === 'equip-spell' || (action === 'toggle-equip' && !wasEquipped);
      const changed = shouldEquip
        ? this.grimoire.equipSpell(deckId, spellId)
        : wasEquipped ? this.grimoire.clearSlot(deckId, definition.slot) : false;
      const message = !changed
        ? shouldEquip ? `${definition.name} sudah terpasang di DECK ${deckId}.` : `${definition.name} tidak terpasang di DECK ${deckId}.`
        : shouldEquip ? `${definition.name} dipasang ke DECK ${deckId} · ${SPELL_SLOT_META[definition.slot].label}.` : `${definition.name} dilepas dari DECK ${deckId}.`;
      this.finishMutation(message, changed, deckId);
      return;
    }
    if (action === 'clear-search' || action === 'clear-filters') {
      this.searchQuery = '';
      this.filterSlot = 'all';
      this.dropMessage = 'Pencarian dan filter dibersihkan.';
      this.render();
    }
  };

  private finishMutation(message: string, changed: boolean, deckId: DeckId): void {
    this.dropMessage = message;
    if (changed) this.onPlaySfx(deckId !== 'A');
    this.render();
  }

  private deckChanged(deckId: DeckId, previous: GrimoireDeck['slots']): boolean {
    const current = this.grimoire.getDeck(deckId).slots;
    return SPELL_SLOT_ORDER.some(slot => current[slot] !== previous[slot]);
  }

  private handleInput = (event: Event): void => {
    const input = (event.target as HTMLElement | null)?.closest<HTMLInputElement>('[data-g-search]');
    if (!input) return;
    this.searchQuery = input.value;
    this.render();
  };

  private getFilteredSpells(): SpellDefinition[] {
    const spells = this.filterSlot === 'all' ? SPELL_LIST : getSpellsForSlot(this.filterSlot);
    const query = this.searchQuery.trim().toLowerCase();
    if (!query) return [...spells];
    return spells.filter(spell =>
      `${spell.name} ${spell.element} ${spell.castType} ${spell.summary}`.toLowerCase().includes(query));
  }

  private renderSlotCard(slot: SpellSlot, spell: SpellDefinition | null, selected: SpellDefinition): string {
    const meta = SPELL_SLOT_META[slot];
    const isFiltered = this.filterSlot === slot;
    const isViewing = spell?.id === selected.id;
    const compatible = this.draggedSpellId !== null && SPELL_CATALOG[this.draggedSpellId]?.slot === slot;
    const rejected = this.dragOverSlot === slot && this.draggedSpellId !== null && !compatible;
    const label = spell ? `${meta.label}: ${spell.name}` : `${meta.label}: slot kosong`;
    return `
      <div class="g-slot-card ${spell ? 'filled' : 'empty'} ${isFiltered ? 'filtered' : ''} ${isViewing ? 'viewing' : ''} ${this.dragOverSlot === slot ? 'drag-over' : ''} ${compatible ? 'drop-compatible' : ''} ${rejected ? 'drop-rejected' : ''}"
        style="--slot-accent:${spell ? spell.colorHex : meta.accentHex}" data-drop-slot="${slot}">
        <button type="button" class="g-slot-main" data-g-action="focus-slot" data-focus-key="slot-${slot}" data-slot="${slot}" aria-label="${escapeHtml(label)}">
          <span class="g-slot-head">
            <span class="g-slot-roman">${meta.roman} · ${meta.label}</span>
            ${spell ? '' : `<span class="g-slot-key">${meta.mobileBtn}</span>`}
          </span>
          <span class="g-slot-body">
            <span class="g-slot-sigil">${renderSpellSigilSvg(spell?.sigilVariant ?? 'empty', spell?.colorHex ?? meta.accentHex, spell?.accentHex)}</span>
            <span class="g-slot-info">
              <span class="g-slot-spell-name">${spell ? spell.name : 'Slot Kosong'}</span>
              <span class="g-slot-bind">${meta.mobileBtn} · ${meta.pcKey}</span>
            </span>
          </span>
        </button>
        ${spell
          ? `<button type="button" class="g-slot-clear" title="Kosongkan ${meta.label}" aria-label="Kosongkan ${meta.label}" data-g-action="clear-slot" data-focus-key="clear-${slot}" data-slot="${slot}">×</button>`
          : '<span class="g-slot-drop-hint">TARIK SIHIR KE SINI</span>'}
      </div>`;
  }

  private renderSpellList(spells: SpellDefinition[], state: GrimoireState): string {
    if (spells.length === 0) {
      return `<div class="g-empty-results"><strong>Tidak ada sihir yang cocok</strong><span>Coba kata kunci atau filter lain.</span><button type="button" class="g-tool-btn" data-g-action="clear-filters" data-focus-key="clear-filters">HAPUS FILTER</button></div>`;
    }
    return spells.map(spell => {
      const meta = SPELL_SLOT_META[spell.slot];
      const equippedDecks = DECK_ORDER.filter(deckId => state.decks[deckId].slots[spell.slot] === spell.id);
      const isSelected = spell.id === this.selectedSpellId;
      const equippedHere = state.decks[this.editingDeck].slots[spell.slot] === spell.id;
      const equipAction = equippedHere ? 'unequip-spell' : 'equip-spell';
      const quickLabel = equippedHere ? 'LEPAS' : '+ PASANG';
      const quickLabelFull = `${equippedHere ? 'Lepas' : 'Pasang'} ${spell.name} ${equippedHere ? 'dari' : 'ke'} DECK ${this.editingDeck}`;
      return `
        <div class="g-spell-item ${isSelected ? 'selected' : ''}" draggable="true" data-spell="${spell.id}"
          style="--spell-col:${spell.colorHex};--spell-acc:${spell.accentHex}" title="Tarik kartu untuk memasang ke slot ${meta.label}">
          <button type="button" class="g-spell-select" data-g-action="select-spell" data-focus-key="spell-${spell.id}" data-spell="${spell.id}" aria-pressed="${isSelected}">
            <span class="g-spell-item-sigil">${renderSpellSigilSvg(spell.sigilVariant, spell.colorHex, spell.accentHex)}</span>
            <span class="g-spell-item-main">
              <span class="g-spell-item-top">
                <span class="g-spell-item-name">${spell.name}</span>
                <span class="g-spell-item-slot">${meta.label}</span>
              </span>
              <span class="g-spell-item-meta"><span>${spell.element}</span><span>·</span><span>${spell.castType}</span></span>
              <span class="g-spell-item-badges">
                ${equippedDecks.map(deckId => `<span class="g-deck-pip pip-${deckId.toLowerCase()}">DECK ${deckId}</span>`).join('')}
                ${equippedDecks.length === 0 ? '<span class="g-deck-pip pip-none">TERBUKA</span>' : ''}
              </span>
            </span>
            <span class="g-spell-drag-hint" aria-hidden="true">⋮⋮</span>
          </button>
          <button type="button" class="g-spell-quick-equip ${equippedHere ? 'equipped' : ''}" data-g-action="${equipAction}" data-focus-key="quick-equip-${spell.id}" data-deck="${this.editingDeck}" data-spell="${spell.id}" aria-label="${escapeHtml(quickLabelFull)}">${quickLabel}</button>
        </div>`;
    }).join('');
  }

  private renderDefenseCategory(): string {
    const cards = DEFENSE_LIST.map(defense => {
      const selected = this.activeDefense === defense.id;
      const isHex = defense.id === 'hex_aegis';
      const isScutum = defense.id === 'quartile_scutum' || defense.id === 'quintile_atrum_scutum';
      const glyph = isHex ? '⬡' : isScutum ? '✦' : '∞';
      const meta = isHex
        ? 'AUTONOMOUS HEX FORMATION'
        : isScutum
          ? (defense.id === 'quintile_atrum_scutum' ? 'BLACK-STAR BARRIER · REACTIVE INTEGRITY' : 'REACTIVE STAR BARRIER · INTEGRITY')
          : 'NULLIFICATION BUBBLE · NO COOLDOWN';
      return `
        <button type="button" class="g-defense-card defense-${defense.id} ${selected ? 'selected' : ''}"
          data-g-action="select-defense" data-focus-key="defense-${defense.id}" data-defense="${defense.id}" aria-pressed="${selected}">
          <span class="g-defense-card-top">
            <span class="g-defense-glyph" aria-hidden="true">${glyph}</span>
            <span class="g-defense-card-name">${escapeHtml(defense.name)}</span>
            <span class="g-defense-card-status" data-defense-status>${selected ? '● AKTIF' : 'PILIH'}</span>
          </span>
          <span class="g-defense-card-description">${escapeHtml(defense.description)}</span>
          <span class="g-defense-card-meta">${meta}</span>
        </button>`;
    }).join('');
    return `
      <section class="g-defense-category" aria-labelledby="g-defense-title">
        <div class="g-defense-category-head">
          <div><span class="g-defense-kicker">KATEGORI GRIMOIRE</span><h3 id="g-defense-title">DEFENCE</h3></div>
          <span class="g-defense-category-note">SATU AKTIF · GANTI KAPAN SAJA</span>
        </div>
        <p class="g-defense-category-desc">Pilih defense aktif tanpa mengubah Deck sihir A/B/C/D.</p>
        <div class="g-defense-cards" role="group" aria-label="Pilih defense aktif">${cards}</div>
      </section>`;
  }

  public render(): void {
    const focusSnapshot = this.captureFocus();
    const currentDefense = this.getActiveDefense?.();
    if (currentDefense) this.activeDefense = currentDefense;
    const state = this.grimoire.getState();
    const editingDeckObj = state.decks[this.editingDeck];
    const otherDeckId: DeckId = DECK_ORDER[(DECK_ORDER.indexOf(this.editingDeck) + 1) % DECK_ORDER.length];
    const isEditingActive = state.activeDeck === this.editingDeck;
    const filteredSpells = this.getFilteredSpells();
    if (filteredSpells.length > 0 && !filteredSpells.some(spell => spell.id === this.selectedSpellId)) {
      this.selectedSpellId = filteredSpells[0].id;
    }
    const selected = SPELL_CATALOG[this.selectedSpellId] ?? SPELL_LIST[0];

    const deckCardsHtml = DECK_ORDER.map(deckId => {
      const deck = state.decks[deckId];
      const filledCount = SPELL_SLOT_ORDER.filter(slot => deck.slots[slot] !== null).length;
      const isEdit = this.editingDeck === deckId;
      const isLive = state.activeDeck === deckId;
      return `
        <button type="button" class="g-deck-tab deck-${deckId.toLowerCase()} ${isEdit ? 'editing' : ''} ${isLive ? 'live' : ''}"
          data-g-action="select-deck" data-focus-key="deck-${deckId}" data-deck="${deckId}" aria-pressed="${isEdit}">
          <span class="g-deck-tab-top">
            <span class="g-deck-name">${deck.name}</span>
            <span class="g-deck-badges">${isLive ? '<span class="g-live-badge">● AKTIF</span>' : '<span class="g-standby-badge">QUICK-SWAP</span>'}${isEdit ? '<span class="g-editing-badge">EDIT</span>' : ''}</span>
          </span>
          <span class="g-deck-tab-sub"><span>${filledCount}/4 Slot Terisi</span><span class="g-deck-swap-hint">${deckId === 'A' ? 'Cyan Resonance' : deckId === 'B' ? 'Eclipse Resonance' : deckId === 'D' ? 'Starlight Resonance' : 'Limitless Void'}</span></span>
        </button>`;
    }).join('');

    const rackHtml = SPELL_SLOT_ORDER.map(slot => this.renderSlotCard(
      slot,
      editingDeckObj.slots[slot] ? SPELL_CATALOG[editingDeckObj.slots[slot]!] : null,
      selected,
    )).join('');

    const filterButtonsHtml = [
      { id: 'all' as const, label: 'SEMUA' },
      ...SPELL_SLOT_ORDER.map(slot => ({ id: slot, label: SPELL_SLOT_META[slot].label })),
    ].map(filter => `
      <button type="button" class="g-filter-pill ${this.filterSlot === filter.id ? 'active' : ''}" data-g-action="filter-slot" data-focus-key="filter-${filter.id}" data-slot="${filter.id}" aria-pressed="${this.filterSlot === filter.id}">${filter.label}</button>`).join('');

    const slotMeta = SPELL_SLOT_META[selected.slot];
    const selectedEquipped = editingDeckObj.slots[selected.slot] === selected.id;
    const statRows: Array<{ label: string; value: number }> = [
      { label: 'DAYA HANCUR', value: selected.stats.power },
      { label: 'KECEPATAN', value: selected.stats.speed },
      { label: 'KONTROL', value: selected.stats.control },
      { label: 'STAGGER', value: selected.stats.impact },
    ];
    const statsHtml = statRows.map(row => `
      <div class="g-stat-row"><span class="g-stat-label">${row.label}</span><div class="g-stat-track"><div class="g-stat-fill" style="width:${row.value}%"></div></div><span class="g-stat-num">${row.value}</span></div>`).join('');
    const mechanicsHtml = selected.guide.mechanics.map(mechanic => `<li><span class="g-rune-bullet">✦</span><span>${mechanic}</span></li>`).join('');
    const deckStatus = DECK_ORDER.map(deckId => {
      const equipped = state.decks[deckId].slots[selected.slot] === selected.id;
      return `<span class="g-deck-status-pip deck-${deckId.toLowerCase()} ${equipped ? 'equipped' : ''}">${deckId}${equipped ? ' ✓' : ''}</span>`;
    }).join('');

    this.container.innerHTML = `
      <div class="grimoire-shell">
        <header class="g-revamp-header">
          <div><span class="g-revamp-kicker">LOADOUT BUILDER</span><h2>GRIMOIRE</h2><p>Susun sihir, pilih deck, atau ganti defence dari kategori DEFENCE.</p></div>
          <div class="g-active-summary"><span>DECK AKTIF</span><strong>${state.activeDeck}</strong><small>${state.decks[state.activeDeck].name}</small></div>
        </header>

        <div class="g-topbar">
          <div class="g-deck-tabs" role="group" aria-label="Pilih deck untuk diedit">${deckCardsHtml}</div>
          <div class="g-deck-tools">
            ${!isEditingActive
              ? `<button type="button" class="g-tool-btn primary" data-g-action="activate-deck" data-focus-key="activate-${this.editingDeck}" data-deck="${this.editingDeck}">AKTIFKAN DECK ${this.editingDeck}</button>`
              : '<span class="g-quickswap-chip">QUICK-SWAP: Z / 1 / SCROLL</span>'}
            <button type="button" class="g-tool-btn" data-g-action="copy-deck" data-focus-key="copy-deck">SALIN → DECK ${otherDeckId}</button>
            <button type="button" class="g-tool-btn" data-g-action="reset-deck" data-focus-key="reset-deck">RESET</button>
          </div>
        </div>

        <div class="g-edit-banner ${isEditingActive ? 'is-active' : ''}">
          <div><span>SEDANG MENYUSUN</span><strong>DECK ${this.editingDeck} · ${editingDeckObj.name}</strong></div>
          <p>${isEditingActive ? 'Deck ini aktif. Perubahan langsung berlaku untuk duel.' : 'Deck ini masih standby. Aktifkan setelah susunan selesai.'}</p>
        </div>

        ${this.renderDefenseCategory()}

        <button type="button" class="g-jugon-entry" data-g-action="open-jugon" data-focus-key="jugon-entry" aria-controls="jugon-editor">
          <span class="g-jugon-seal" lang="ja" aria-hidden="true">呪言</span>
          <span class="g-jugon-entry-copy"><small>SIGNATURE · CURSED SPEECH</small><strong>Deck Jugon</strong></span>
          <span class="g-jugon-entry-meta">${SPEECH_ORDER.length} TITAH <i></i> 4 SLOT</span>
          <span class="g-jugon-cta">Atur Deck <span aria-hidden="true">→</span></span>
        </button>

        <section class="g-rack-wrap" aria-labelledby="g-rack-title">
          <div class="g-rack-header"><div><span class="g-rack-title" id="g-rack-title">SUSUNAN ${editingDeckObj.name}</span><span class="g-rack-note">Klik slot untuk filter · tarik kartu (PC) atau gunakan + PASANG (HP/keyboard)</span></div><span class="g-rack-count">${SPELL_SLOT_ORDER.filter(slot => editingDeckObj.slots[slot] !== null).length}/4 TERISI</span></div>
          <div class="g-slot-rack">${rackHtml}</div>
          <div class="g-drop-status" role="status" aria-live="polite">${this.dropMessage || 'Pilih sihir dari katalog, atau tarik kartunya langsung ke slot.'}</div>
        </section>

        <div class="g-codex-grid">
          <section class="g-catalog-col" aria-labelledby="g-catalog-title">
            <div class="g-codex-head"><h3 id="g-catalog-title">ARCANUM INDEX <span class="g-count-pill">${filteredSpells.length} DITEMUKAN</span></h3>
              <div class="g-catalog-tools"><label class="g-search-box"><span class="sr-only">Cari sihir</span><input type="search" data-g-search data-focus-key="spell-search" value="${escapeHtml(this.searchQuery)}" placeholder="Cari nama / elemen / gaya cast…" autocomplete="off" /></label>${this.searchQuery ? '<button type="button" class="g-tool-btn" data-g-action="clear-search" data-focus-key="clear-search">BERSIHKAN</button>' : ''}</div>
              <div class="g-filter-bar">${filterButtonsHtml}</div>
            </div>
            <div class="g-spell-list">${this.renderSpellList(filteredSpells, state)}</div>
          </section>

          <section class="g-folio-col" data-spell-id="${selected.id}" style="--spell-col:${selected.colorHex};--spell-acc:${selected.accentHex}" aria-labelledby="g-folio-title">
            <div class="g-folio-hero"><div class="g-folio-emblem"><div class="g-folio-halo"></div>${renderSpellSigilSvg(selected.sigilVariant, selected.colorHex, selected.accentHex)}</div>
              <div class="g-folio-title-block"><div class="g-folio-kicker">${selected.arcaneTitle}</div><h2 class="g-folio-title" id="g-folio-title">${selected.name}</h2><div class="g-folio-tags"><span class="g-tag g-tag-slot">SLOT ${slotMeta.roman} · ${slotMeta.label}</span><span class="g-tag">${selected.element}</span><span class="g-tag">${selected.manaCostLabel}</span><span class="g-tag">${selected.cooldownLabel}</span></div></div>
            </div>
            <p class="g-folio-summary">${selected.summary}</p>
            ${getSpellBehavior(selected.id) === 'jugon' ? '<button type="button" class="g-jugon-folio-link" data-g-action="open-jugon" data-focus-key="jugon-folio" aria-controls="jugon-editor">Atur Deck Jugon <span aria-hidden="true">→</span></button>' : ''}
            <div class="g-folio-stats">${statsHtml}</div>
            <div class="g-folio-section"><h4>CARA MENGGUNAKAN</h4><div class="g-usage-grid"><div class="g-usage-box"><span class="g-usage-plat">PC · KEYBOARD / MOUSE</span><p>${selected.guide.pc}</p></div><div class="g-usage-box"><span class="g-usage-plat">HP · TOUCHSCREEN</span><p>${selected.guide.mobile}</p></div></div></div>
            <div class="g-folio-section"><h4>MEKANIK &amp; INTERAKSI PERTARUNGAN</h4><ul class="g-mechanics-list">${mechanicsHtml}</ul></div>
            <div class="g-protip-box"><span class="g-protip-label">✦ TIPS DUEL</span><span>${selected.guide.proTip}</span></div>
            <div class="g-equip-bar single">
              <div class="g-deck-status" aria-label="Status deck untuk sihir ini">${deckStatus}</div>
              <button type="button" class="g-equip-btn deck-${this.editingDeck.toLowerCase()} ${selectedEquipped ? 'equipped' : ''}" data-g-action="${selectedEquipped ? 'unequip-spell' : 'equip-spell'}" data-focus-key="folio-equip" data-deck="${this.editingDeck}" data-spell="${selected.id}" aria-pressed="${selectedEquipped}">${selectedEquipped ? `✓ TERPASANG DI DECK ${this.editingDeck} · KLIK UNTUK LEPAS` : `+ PASANG KE DECK ${this.editingDeck}`}</button>
              <p class="g-equip-hint">Satu tindakan untuk deck yang sedang diedit · atau tarik kartu ke slot ${slotMeta.label}.</p>
              <p class="g-equip-feedback">${this.dropMessage || 'Pilih sihir, lalu gunakan tombol pasang/lepas.'}</p>
            </div>
          </section>
        </div>
      </div>`;
    this.restoreFocus(focusSnapshot);
  }

  private handleDragStart = (event: DragEvent): void => {
    const target = (event.target as HTMLElement | null)?.closest<HTMLElement>('[data-spell][draggable="true"]');
    const spellId = target?.dataset.spell;
    if (!target || !isSpellId(spellId)) {
      event.preventDefault();
      return;
    }
    this.draggedSpellId = spellId;
    this.dropMessage = '';
    target.classList.add('dragging');
    if (event.dataTransfer) {
      event.dataTransfer.effectAllowed = 'copy';
      event.dataTransfer.setData(SPELL_DRAG_TYPE, spellId);
      event.dataTransfer.setData('text/plain', spellId);
    }
  };

  private handleDragEnd = (): void => {
    this.clearDragState();
  };

  private handleDragOver = (event: DragEvent): void => {
    const target = (event.target as HTMLElement | null)?.closest<HTMLElement>('[data-drop-slot]');
    const slot = target?.dataset.dropSlot;
    const spellId = this.draggedSpellId;
    if (!target || !isSpellSlot(slot) || !spellId) return;
    const compatible = SPELL_CATALOG[spellId].slot === slot;
    this.setDragOverSlot(slot, compatible);
    // Accept the drop event even for an invalid slot so the UI can explain the mismatch.
    event.preventDefault();
    if (event.dataTransfer) event.dataTransfer.dropEffect = compatible ? 'copy' : 'none';
  };

  private handleDragLeave = (event: DragEvent): void => {
    const target = (event.target as HTMLElement | null)?.closest<HTMLElement>('[data-drop-slot]');
    if (!target || this.dragOverSlot !== target.dataset.dropSlot) return;
    const related = event.relatedTarget as Node | null;
    if (related && target.contains(related)) return;
    this.setDragOverSlot(null, false);
  };

  private handleDrop = (event: DragEvent): void => {
    const target = (event.target as HTMLElement | null)?.closest<HTMLElement>('[data-drop-slot]');
    const slot = target?.dataset.dropSlot;
    if (!target || !isSpellSlot(slot)) return;
    event.preventDefault();
    event.stopPropagation();
    const transferred = event.dataTransfer?.getData(SPELL_DRAG_TYPE) || event.dataTransfer?.getData('text/plain');
    const spellId = this.draggedSpellId ?? transferred;
    this.clearDragState();
    if (!isSpellId(spellId)) return;
    const definition = SPELL_CATALOG[spellId];
    if (definition.slot !== slot) {
      this.dropMessage = `${definition.name} hanya cocok untuk slot ${SPELL_SLOT_META[definition.slot].label}.`;
      this.render();
      return;
    }
    this.selectedSpellId = spellId;
    this.dropMessage = `${definition.name} → DECK ${this.editingDeck} · ${SPELL_SLOT_META[slot].label}`;
    const changed = this.grimoire.equipSpellToSlot(this.editingDeck, slot, spellId);
    if (changed) this.onPlaySfx(this.editingDeck !== 'A');
    if (!changed) this.render();
  };

  private setDragOverSlot(slot: SpellSlot | null, compatible: boolean): void {
    if (this.dragOverSlot === slot) return;
    this.container.querySelectorAll<HTMLElement>('.drag-over, .drop-compatible, .drop-rejected').forEach(element => {
      element.classList.remove('drag-over', 'drop-compatible', 'drop-rejected');
    });
    this.dragOverSlot = slot;
    if (!slot) return;
    const target = this.container.querySelector<HTMLElement>(`[data-drop-slot="${slot}"]`);
    target?.classList.add('drag-over', compatible ? 'drop-compatible' : 'drop-rejected');
  }

  private clearDragState(): void {
    this.draggedSpellId = null;
    this.dragOverSlot = null;
    this.container.querySelectorAll<HTMLElement>('.dragging, .drag-over, .drop-compatible, .drop-rejected').forEach(element => {
      element.classList.remove('dragging', 'drag-over', 'drop-compatible', 'drop-rejected');
    });
  }
}
