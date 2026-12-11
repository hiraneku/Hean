import {
  SPELL_CATALOG,
  SPELL_SLOT_META,
  SPELL_SLOT_ORDER,
  createDefaultDecks,
} from './SpellRegistry.ts';
import { DECK_ORDER } from './SpellTypes.ts';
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

const STORAGE_KEY = 'hean_grimoire_v9';

type GrimoireListener = (state: GrimoireState) => void;

export class GrimoireManager {
  private state: GrimoireState;
  private listeners = new Set<GrimoireListener>();
  // The HUD asks for this snapshot every frame; rebuild only when the decks change.
  private hudSnapshot: ActiveGrimoireHud | null = null;

  constructor() {
    this.state = this.loadState();
  }

  private loadState(): GrimoireState {
    const defaults: GrimoireState = {
      activeDeck: 'A',
      decks: createDefaultDecks(),
    };

    try {
      const raw = window.localStorage.getItem(STORAGE_KEY) ?? window.localStorage.getItem('hean_grimoire_v8');
      if (!raw) return defaults;
      const parsed = JSON.parse(raw) as Partial<GrimoireState>;
      const activeDeck: DeckId = DECK_ORDER.includes(parsed.activeDeck as DeckId)
        ? (parsed.activeDeck as DeckId)
        : 'A';
      const decks = createDefaultDecks();

      for (const deckId of DECK_ORDER) {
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
    this.hudSnapshot = null;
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
    const index = DECK_ORDER.indexOf(this.state.activeDeck);
    this.state.activeDeck = DECK_ORDER[(index + 1) % DECK_ORDER.length];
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
    if (this.hudSnapshot) return this.hudSnapshot;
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

    this.hudSnapshot = {
      activeDeck: deck.id,
      activeDeckName: deck.name,
      activeDeckAccent: deck.accentHex,
      slots,
    };
    return this.hudSnapshot;
  }
}
