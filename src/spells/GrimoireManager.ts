import {
  SPELL_CATALOG,
  SPELL_SLOT_META,
  SPELL_SLOT_ORDER,
  createDefaultDecks,
} from './SpellRegistry.ts';
import type {
  ActiveDeckSlotHud,
  ActiveGrimoireHud,
  DeckId,
  GrimoireDeck,
  GrimoireState,
  SpellDefinition,
  SpellId,
  SpellSlot,
} from './SpellTypes';

const STORAGE_KEY = 'hean_grimoire_v8';

type GrimoireListener = (state: GrimoireState) => void;

export class GrimoireManager {
  private state: GrimoireState;
  private listeners = new Set<GrimoireListener>();

  constructor() {
    this.state = this.loadState();
  }

  private loadState(): GrimoireState {
    const defaults: GrimoireState = {
      activeDeck: 'A',
      decks: createDefaultDecks(),
    };

    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaults;
      const parsed = JSON.parse(raw) as Partial<GrimoireState>;
      const activeDeck: DeckId = parsed.activeDeck === 'B' ? 'B' : 'A';
      const decks = createDefaultDecks();

      for (const deckId of ['A', 'B'] as const) {
        const savedDeck = parsed.decks?.[deckId];
        if (!savedDeck || !savedDeck.slots) continue;
        for (const slot of SPELL_SLOT_ORDER) {
          const candidate = savedDeck.slots[slot];
          if (candidate === null) {
            decks[deckId].slots[slot] = null;
          } else if (
            typeof candidate === 'string' &&
            candidate in SPELL_CATALOG &&
            SPELL_CATALOG[candidate as SpellId].slot === slot
          ) {
            decks[deckId].slots[slot] = candidate as SpellId;
          }
        }
      }

      return { activeDeck, decks };
    } catch {
      return defaults;
    }
  }

  private persist(): void {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
    } catch {
      // Ignore storage quota or private-mode errors gracefully
    }
  }

  private emit(): void {
    this.persist();
    for (const fn of this.listeners) {
      fn(this.state);
    }
  }

  public subscribe(listener: GrimoireListener): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  public getState(): GrimoireState {
    return this.state;
  }

  public getActiveDeckId(): DeckId {
    return this.state.activeDeck;
  }

  public getDeck(deckId: DeckId): GrimoireDeck {
    return this.state.decks[deckId];
  }

  public getActiveDeck(): GrimoireDeck {
    return this.state.decks[this.state.activeDeck];
  }

  public getActiveSlotSpellId(slot: SpellSlot): SpellId | null {
    return this.state.decks[this.state.activeDeck].slots[slot];
  }

  public getActiveSlotSpell(slot: SpellSlot): SpellDefinition | null {
    const id = this.getActiveSlotSpellId(slot);
    return id ? SPELL_CATALOG[id] : null;
  }

  public setActiveDeck(deckId: DeckId): boolean {
    if (this.state.activeDeck === deckId) return false;
    this.state.activeDeck = deckId;
    this.emit();
    return true;
  }

  public swapActiveDeck(): DeckId {
    this.state.activeDeck = this.state.activeDeck === 'A' ? 'B' : 'A';
    this.emit();
    return this.state.activeDeck;
  }

  /**
   * Equips a spell into its matching slot on the chosen deck.
   * Returns true if state changed.
   */
  public equipSpell(deckId: DeckId, spellId: SpellId): boolean {
    const def = SPELL_CATALOG[spellId];
    if (!def) return false;
    const deck = this.state.decks[deckId];
    if (deck.slots[def.slot] === spellId) return false;
    deck.slots[def.slot] = spellId;
    this.emit();
    return true;
  }

  /** Installs the three-spell Blue/Red/Purple combo without changing Utility or the other deck. */
  public equipGojoKit(deckId: DeckId): boolean {
    const deck = this.state.decks[deckId];
    const next = {
      ...deck.slots,
      primary: 'lapse_blue' as const,
      heavy: 'reversal_red' as const,
      signature: 'hollow_purple' as const,
    };
    if (
      deck.slots.primary === next.primary &&
      deck.slots.heavy === next.heavy &&
      deck.slots.signature === next.signature
    ) return false;
    deck.slots = next;
    this.emit();
    return true;
  }

  public clearSlot(deckId: DeckId, slot: SpellSlot): boolean {
    const deck = this.state.decks[deckId];
    if (deck.slots[slot] === null) return false;
    deck.slots[slot] = null;
    this.emit();
    return true;
  }

  public toggleSpellInDeck(deckId: DeckId, spellId: SpellId): boolean {
    const def = SPELL_CATALOG[spellId];
    if (!def) return false;
    const deck = this.state.decks[deckId];
    if (deck.slots[def.slot] === spellId) {
      deck.slots[def.slot] = null;
      this.emit();
      return false; // now unequipped
    }
    deck.slots[def.slot] = spellId;
    this.emit();
    return true; // now equipped
  }

  public copyDeck(from: DeckId, to: DeckId): void {
    if (from === to) return;
    const src = this.state.decks[from].slots;
    const dst = this.state.decks[to].slots;
    for (const slot of SPELL_SLOT_ORDER) {
      dst[slot] = src[slot];
    }
    this.emit();
  }

  public resetDeck(deckId: DeckId): void {
    const def = createDefaultDecks()[deckId];
    this.state.decks[deckId].slots = { ...def.slots };
    this.emit();
  }

  public buildActiveHudSnapshot(): ActiveGrimoireHud {
    const deck = this.getActiveDeck();
    const slots = {} as Record<SpellSlot, ActiveDeckSlotHud>;

    for (const slot of SPELL_SLOT_ORDER) {
      const spellId = deck.slots[slot];
      const def = spellId ? SPELL_CATALOG[spellId] : null;
      slots[slot] = {
        slot,
        spellId,
        shortLabel: def ? def.shortLabel : 'SEALED',
        name: def ? def.name : 'Slot Kosong',
        colorHex: def ? def.colorHex : SPELL_SLOT_META[slot].accentHex,
        equipped: def !== null,
      };
    }

    return {
      activeDeck: deck.id,
      activeDeckName: deck.name,
      activeDeckAccent: deck.accentHex,
      slots,
    };
  }
}
