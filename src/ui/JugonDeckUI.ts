import './jugonDeck.css';
import { SPEECH_CATEGORIES, SPEECH_COMMANDS, SPEECH_ORDER, type SpeechCategory, type SpeechCommand } from '../spells/CursedSpeechConfig';
import { JUGON_NAME_LIMIT, JUGON_PRESET_IDS, JUGON_PRESET_KEY, JUGON_SLOTS, JUGON_SLOT_KEYS, type JugonDeck, type JugonPresetId, type JugonSlot } from '../spells/JugonDeck';
import { renderSpellSigilSvg } from '../spells/SpellRegistry';

interface SlotCard {
  button: HTMLButtonElement;
  glyph: HTMLElement;
  reading: HTMLElement;
  label: HTMLElement;
}

const FILTERS = [['all', 'Semua'], ...Object.entries(SPEECH_CATEGORIES)] as [SpeechCategory | 'all', string][];
const slotNumber = (slot: JugonSlot): number => JUGON_SLOT_KEYS[slot];

/** Non-casting editor shared by the title and pause menu. All changes update
 * the same JugonDeck that the live palette and the keyboard read. */
export class JugonDeckUI {
  private readonly root: HTMLElement;
  private readonly deck: JugonDeck;
  private readonly title: HTMLElement;
  private readonly name: HTMLInputElement;
  private readonly status: HTMLElement;
  private readonly activate: HTMLButtonElement;
  private readonly destination: HTMLElement;
  private readonly library: HTMLElement;
  private readonly presetButtons: HTMLButtonElement[];
  private readonly slotCards: SlotCard[];
  private readonly words: HTMLButtonElement[];
  private readonly filters: HTMLButtonElement[];
  private filter: SpeechCategory | 'all' = 'all';
  private editing: JugonPresetId = 'J1';
  private slot: JugonSlot = 0;

  constructor(root: HTMLElement, deck: JugonDeck, close: () => void) {
    this.root = root;
    this.deck = deck;
    root.innerHTML = `
      <nav class="jugon-breadcrumb" aria-label="Navigasi Deck Jugon">
        <button type="button" class="jugon-back"><span aria-hidden="true">←</span> Grimoire</button>
        <span class="jugon-scope">SIGNATURE <i></i> ARSIP TITAH</span>
      </nav>
      <header class="jugon-hero">
        <div class="jugon-crest" aria-hidden="true">${renderSpellSigilSvg('speech', '#bfa1ff', '#eee4ff')}</div>
        <div class="jugon-title-block">
          <span class="jugon-kicker"><span lang="ja">呪言</span> <i></i> CURSED SPEECH</span>
          <h2 id="jugon-editor-title" tabindex="-1">Deck Jugon</h2>
          <p>Pilih empat dari ${SPEECH_ORDER.length} titah untuk dibawa ke duel.</p>
        </div>
        <div class="jugon-folio-mark" aria-hidden="true"><b>02</b><span>PRESET</span></div>
      </header>
      <div class="jugon-presets" role="group" aria-label="Pilih preset untuk disusun">
        ${JUGON_PRESET_IDS.map(id => `
          <button type="button" class="jugon-preset-card" data-edit-preset="${id}">
            <span class="jugon-preset-number">${id}</span>
            <span class="jugon-preset-caption"><small>SUSUN PRESET</small><b data-preset-name></b></span>
            <span class="jugon-live-tag" data-preset-status></span>
          </button>`).join('')}
      </div>
      <div class="jugon-workbench">
        <section class="jugon-panel jugon-loadout" aria-labelledby="jugon-slots-title">
          <div class="jugon-panel-head">
            <div class="jugon-step" aria-hidden="true">01</div>
            <h3 id="jugon-slots-title">Susunan titah</h3>
            <button type="button" class="jugon-activate"></button>
          </div>
          <div class="jugon-slots" role="group" aria-label="Pilih slot untuk diganti">
            ${JUGON_SLOTS.map(slot => `
              <button type="button" class="jugon-slot" data-edit-slot="${slot}">
                <span class="jugon-slot-head"><small>SLOT ${slot + 1}</small><kbd>${slotNumber(slot)}</kbd></span>
                <strong class="jugon-slot-glyph" lang="ja" aria-hidden="true"></strong>
                <span class="jugon-slot-reading"></span>
                <span class="jugon-slot-label"></span>
              </button>`).join('')}
          </div>
          <p class="jugon-instruction">Pilih slot, lalu pilih titah dari koleksi. Jika titah itu sudah ada di preset, kedua posisi akan ditukar.</p>
          <form class="jugon-rename" autocomplete="off">
            <label for="jugon-preset-name">Nama preset</label>
            <div class="jugon-rename-line">
              <input id="jugon-preset-name" type="text" maxlength="${JUGON_NAME_LIMIT}" required spellcheck="false" />
              <button type="submit">Simpan</button>
            </div>
          </form>
        </section>
        <section class="jugon-panel jugon-library" aria-labelledby="jugon-library-title">
          <div class="jugon-panel-head">
            <div class="jugon-step" aria-hidden="true">02</div>
            <h3 id="jugon-library-title">Koleksi titah</h3>
            <span class="jugon-count">${SPEECH_ORDER.length} TITAH</span>
          </div>
          <div class="jugon-feedback">
            <p class="jugon-destination"></p>
            <p class="jugon-status" role="status"></p>
          </div>
          <div class="jugon-filters" role="group" aria-label="Filter koleksi titah">
            ${FILTERS.map(([id, name]) => `<button type="button" data-library-filter="${id}" aria-pressed="${id === 'all'}">${name}</button>`).join('')}
          </div>
          <div class="jugon-word-list" role="group" aria-label="Titah yang bisa dipasang">
            ${SPEECH_ORDER.map(word => {
              const spec = SPEECH_COMMANDS[word];
              return `<button type="button" class="jugon-word" data-library-word="${word}" style="--word-color:${spec.color}">
                <span class="jugon-word-glyph" lang="ja" aria-hidden="true">${spec.rune}</span>
                <span class="jugon-word-name"><b>${spec.reading}</b><small>${spec.label}</small></span>
                <span class="jugon-word-place"></span>
                <span class="jugon-word-spec"><span>${spec.mana} mana</span><span>CD ${String(spec.cooldown).replace('.', ',')} dtk</span></span>
                <span class="jugon-word-description">${spec.description}</span>
              </button>`;
            }).join('')}
          </div>
        </section>
      </div>
      <footer class="jugon-footer">
        <p>Susunan dan preset aktif tersimpan di perangkat ini.</p>
        <p class="jugon-duel-tip">Saat duel: <kbd>4</kbd>–<kbd>7</kbd> merapal · <kbd>${JUGON_PRESET_KEY}</kbd> / ketuk J1 atau J2 untuk ganti preset.</p>
      </footer>`;

    this.title = root.querySelector('#jugon-editor-title')!;
    this.name = root.querySelector('#jugon-preset-name')!;
    this.status = root.querySelector('.jugon-status')!;
    this.activate = root.querySelector('.jugon-activate')!;
    this.destination = root.querySelector('.jugon-destination')!;
    this.library = root.querySelector('.jugon-library')!;
    this.presetButtons = Array.from(root.querySelectorAll('[data-edit-preset]'));
    this.slotCards = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-edit-slot]'), button => ({
      button, glyph: button.querySelector('.jugon-slot-glyph')!, reading: button.querySelector('.jugon-slot-reading')!,
      label: button.querySelector('.jugon-slot-label')!,
    }));
    this.words = Array.from(root.querySelectorAll('[data-library-word]'));
    this.filters = Array.from(root.querySelectorAll('[data-library-filter]'));
    for (const [i, button] of this.filters.entries()) button.addEventListener('click', () => this.filterLibrary(FILTERS[i][0]));

    root.querySelector('.jugon-back')!.addEventListener('click', close);
    this.activate.addEventListener('click', () => {
      if (!this.deck.activate(this.editing)) return;
      this.render();
      this.status.textContent = `${this.editing} · ${this.deck.getPreset(this.editing).name} sekarang aktif untuk duel.`;
    });
    root.querySelector('.jugon-rename')!.addEventListener('submit', e => {
      e.preventDefault();
      if (!this.name.value.trim()) {
        this.status.textContent = 'Isi nama preset terlebih dahulu.';
        this.name.focus();
        return;
      }
      this.deck.rename(this.editing, this.name.value);
      this.name.value = this.deck.getPreset(this.editing).name;
      this.render();
      this.status.textContent = `Nama ${this.editing} disimpan.`;
    });
    for (const [i, button] of this.presetButtons.entries()) {
      button.addEventListener('click', () => {
        const id = JUGON_PRESET_IDS[i];
        if (this.editing !== id) this.edit(id);
      });
    }
    for (const slot of JUGON_SLOTS) {
      this.slotCards[slot].button.addEventListener('click', () => {
        this.slot = slot;
        this.render();
        this.status.textContent = '';
        if (window.matchMedia('(max-width: 700px) and (orientation: portrait)').matches) this.words.find(word => !word.classList.contains('hidden'))?.scrollIntoView({ block: 'nearest' });
      });
    }
    for (const [i, button] of this.words.entries()) button.addEventListener('click', () => this.assign(SPEECH_ORDER[i]));
  }

  public open(): void {
    this.root.classList.remove('hidden');
    this.filterLibrary('all');
    this.edit(this.deck.getActivePreset().id);
    this.title.focus({ preventScroll: true });
    this.root.scrollIntoView({ block: 'start' });
  }

  public close(): void { this.root.classList.add('hidden'); }
  public get isOpen(): boolean { return !this.root.classList.contains('hidden'); }

  private edit(id: JugonPresetId): void {
    this.editing = id;
    this.slot = 0;
    this.name.value = this.deck.getPreset(id).name;
    this.render();
    this.status.textContent = '';
  }

  private filterLibrary(filter: SpeechCategory | 'all'): void {
    this.filter = filter;
    for (const [i, button] of this.filters.entries()) button.setAttribute('aria-pressed', String(FILTERS[i][0] === this.filter));
    for (const [i, button] of this.words.entries()) {
      button.classList.toggle('hidden', this.filter !== 'all' && SPEECH_COMMANDS[SPEECH_ORDER[i]].category !== this.filter);
    }
  }

  private assign(word: SpeechCommand): void {
    const changed = this.deck.assign(this.editing, this.slot, word);
    this.render();
    const label = SPEECH_COMMANDS[word].label;
    this.status.textContent = changed?.swappedWith != null
      ? `${SPEECH_COMMANDS[word].reading} dan ${SPEECH_COMMANDS[changed.replaced].reading} bertukar slot.`
      : changed ? `${label} dipasang ke tombol ${slotNumber(this.slot)}.` : `${label} sudah ada di slot ini.`;
  }

  private render(): void {
    const current = this.deck.getActivePreset().id;
    const preset = this.deck.getPreset(this.editing);
    for (const [i, button] of this.presetButtons.entries()) {
      const id = JUGON_PRESET_IDS[i];
      button.setAttribute('aria-pressed', String(id === this.editing));
      button.dataset.active = String(id === current);
      const name = button.querySelector<HTMLElement>('[data-preset-name]')!;
      name.title = name.textContent = this.deck.getPreset(id).name;
      button.querySelector('[data-preset-status]')!.textContent = id === current ? 'Aktif' : 'Cadangan';
    }
    this.activate.setAttribute('aria-disabled', String(current === this.editing));
    this.activate.textContent = current === this.editing ? `${current} aktif` : `Aktifkan ${this.editing}`;
    for (const slot of JUGON_SLOTS) {
      const word = preset.slots[slot], spec = SPEECH_COMMANDS[word];
      const { button, glyph, reading, label } = this.slotCards[slot];
      button.setAttribute('aria-pressed', String(slot === this.slot));
      button.setAttribute('aria-label', `Slot ${slot + 1}, tombol ${slotNumber(slot)}, ${spec.reading}`);
      button.style.setProperty('--word-color', spec.color);
      glyph.textContent = spec.rune;
      reading.textContent = spec.reading;
      label.textContent = spec.label;
    }
    for (const [i, button] of this.words.entries()) {
      const word = SPEECH_ORDER[i];
      const index = preset.slots.indexOf(word);
      button.setAttribute('aria-pressed', String(index === this.slot));
      button.querySelector('.jugon-word-place')!.textContent = index >= 0 ? `TOMBOL ${slotNumber(index as JugonSlot)}` : 'KOLEKSI';
    }
    this.destination.textContent = `Pilih titah untuk slot ${this.slot + 1} · tombol ${slotNumber(this.slot)}.`;
    this.library.style.setProperty('--selection-accent', SPEECH_COMMANDS[preset.slots[this.slot]].color);
  }
}
