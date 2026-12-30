import {
  SPELL_CATALOG,
  SPELL_SLOT_META,
  SPELL_SLOT_ORDER,
  createDefaultDecks,
} from './SpellRegistry.ts';
import { DECK_ORDER, isDeckId, isSpellId, isSpellSlot } from './SpellTypes.ts';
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

export const GRIMOIRE_STORAGE_KEY = 'hean_grimoire_v9';
export const LEGACY_GRIMOIRE_STORAGE_KEY = 'hean_grimoire_v8';

export type DeckStorage = Pick<Storage, 'getItem' | 'setItem'>;
type GrimoireListener = (state: GrimoireState) => void;
type LoadedState = { state: GrimoireState; migrated: boolean };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function defaultStorage(): DeckStorage | null {
  try {
    if (typeof window !== 'undefined') return window.localStorage;
    if (typeof globalThis.localStorage !== 'undefined') return globalThis.localStorage;
  } catch {
    // Storage can be disabled by browser privacy settings.
  }
  return null;
}

/** Owns loadout state, persistence, validation, and HUD snapshots. */
export class GrimoireManager {
  private state: GrimoireState;
  private readonly storage: DeckStorage | null;
  private listeners = new Set<GrimoireListener>();
  // The HUD asks for this snapshot every frame; rebuild only when the decks change.
  private hudSnapshot: ActiveGrimoireHud | null = null;

  constructor(storage?: DeckStorage | null) {
    this.storage = storage === undefined ? defaultStorage() : storage;
    const loaded = this.loadState();
    this.state = loaded.state;
    if (loaded.migrated) this.persist();
  }

  private loadState(): LoadedState {
    const defaults: GrimoireState = {
      activeDeck: 'A',
      decks: createDefaultDecks(),
    };
    if (!this.storage) return { state: defaults, migrated: false };

    // Prefer the current format, but recover a valid legacy save if v9 is
    // absent or corrupt. The legacy key is deliberately left untouched so the
    // old save remains available for recovery or rollback.
    for (const [index, key] of [GRIMOIRE_STORAGE_KEY, LEGACY_GRIMOIRE_STORAGE_KEY].entries()) {
      let raw: string | null;
      try {
        raw = this.storage.getItem(key);
      } catch {
        return { state: defaults, migrated: false };
      }
      if (!raw) continue;
      try {
        const parsed: unknown = JSON.parse(raw);
        if (!isRecord(parsed)) continue;
        const state = this.sanitizeState(parsed, defaults);
        return { state, migrated: index === 1 };
      } catch {
        // Try the next known save format before falling back to defaults.
      }
    }
    return { state: defaults, migrated: false };
  }

  private sanitizeState(parsed: Record<string, unknown>, defaults: GrimoireState): GrimoireState {
    const decks = createDefaultDecks();
    const savedDecks = isRecord(parsed.decks) ? parsed.decks : {};
    for (const deckId of DECK_ORDER) {
      const savedDeck = savedDecks[deckId];
      const savedSlots = isRecord(savedDeck) && isRecord(savedDeck.slots) ? savedDeck.slots : null;
      if (!savedSlots) continue;
      for (const slot of SPELL_SLOT_ORDER) {
        const candidate = savedSlots[slot];
        if (candidate === null) {
          decks[deckId].slots[slot] = null;
        } else if (isSpellId(candidate) && SPELL_CATALOG[candidate].slot === slot) {
          decks[deckId].slots[slot] = candidate;
        }
        // Missing and invalid cells retain the default for that deck/slot.
      }
    }
    return {
      activeDeck: isDeckId(parsed.activeDeck) ? parsed.activeDeck : defaults.activeDeck,
      decks,
    };
  }

  private persist(): void {
    if (!this.storage) return;
    try {
      this.storage.setItem(GRIMOIRE_STORAGE_KEY, JSON.stringify(this.state));
    } catch {
      // A blocked or full storage device must not prevent local editing.
    }
  }

  private emit(): void {
    this.hudSnapshot = null;
    this.persist();
    for (const fn of this.listeners) fn(this.state);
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
    if (!isSpellSlot(slot)) return null;
    return this.state.decks[this.state.activeDeck].slots[slot];
  }

  public getActiveSlotSpell(slot: SpellSlot): SpellDefinition | null {
    const id = this.getActiveSlotSpellId(slot);
    return id ? SPELL_CATALOG[id] : null;
  }

  public isSpellEquipped(deckId: DeckId, spellId: SpellId): boolean {
    if (!isDeckId(deckId) || !isSpellId(spellId)) return false;
    const deck = this.state.decks[deckId];
    return deck.slots[SPELL_CATALOG[spellId].slot] === spellId;
  }

  public isSpellEquippedInAnyDeck(spellId: SpellId): boolean {
    return isSpellId(spellId) && DECK_ORDER.some(deckId => this.isSpellEquipped(deckId, spellId));
  }

  public setActiveDeck(deckId: DeckId): boolean {
    if (!isDeckId(deckId) || this.state.activeDeck === deckId) return false;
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

  /** Equip a spell into its registered slot, optionally checking an explicit target. */
  public equipSpell(deckId: DeckId, spellId: SpellId, slot?: SpellSlot): boolean {
    if (!isDeckId(deckId) || !isSpellId(spellId)) return false;
    const definition = SPELL_CATALOG[spellId];
    const targetSlot = slot ?? definition.slot;
    if (!isSpellSlot(targetSlot) || targetSlot !== definition.slot) return false;
    const deck = this.state.decks[deckId];
    if (deck.slots[targetSlot] === spellId) return false;
    deck.slots[targetSlot] = spellId;
    this.emit();
    return true;
  }

  /** Explicit slot-targeted entry point used by drag-and-drop loadout edits. */
  public equipSpellToSlot(deckId: DeckId, slot: SpellSlot, spellId: SpellId): boolean {
    return this.equipSpell(deckId, spellId, slot);
  }

  public clearSlot(deckId: DeckId, slot: SpellSlot): boolean {
    if (!isDeckId(deckId) || !isSpellSlot(slot)) return false;
    const deck = this.state.decks[deckId];
    if (deck.slots[slot] === null) return false;
    deck.slots[slot] = null;
    this.emit();
    return true;
  }

  public toggleSpellInDeck(deckId: DeckId, spellId: SpellId, slot?: SpellSlot): boolean {
    if (!isDeckId(deckId) || !isSpellId(spellId)) return false;
    const definition = SPELL_CATALOG[spellId];
    const targetSlot = slot ?? definition.slot;
    if (!isSpellSlot(targetSlot) || targetSlot !== definition.slot) return false;
    const deck = this.state.decks[deckId];
    if (deck.slots[targetSlot] === spellId) {
      deck.slots[targetSlot] = null;
      this.emit();
      return false; // now unequipped
    }
    deck.slots[targetSlot] = spellId;
    this.emit();
    return true; // now equipped
  }

  public copyDeck(from: DeckId, to: DeckId): void {
    if (!isDeckId(from) || !isDeckId(to) || from === to) return;
    const source = this.state.decks[from].slots;
    const destination = this.state.decks[to].slots;
    for (const slot of SPELL_SLOT_ORDER) destination[slot] = source[slot];
    this.emit();
  }

  public resetDeck(deckId: DeckId): void {
    if (!isDeckId(deckId)) return;
    const defaults = createDefaultDecks()[deckId].slots;
    this.state.decks[deckId].slots = { ...defaults };
    this.emit();
  }

  public buildActiveHudSnapshot(): ActiveGrimoireHud {
    if (this.hudSnapshot) return this.hudSnapshot;
    const deck = this.getActiveDeck();
    const slots = {} as Record<SpellSlot, ActiveDeckSlotHud>;

    for (const slot of SPELL_SLOT_ORDER) {
      const spellId = deck.slots[slot];
      const definition = spellId ? SPELL_CATALOG[spellId] : null;
      slots[slot] = {
        slot,
        spellId,
        shortLabel: definition ? definition.shortLabel : 'SEALED',
        name: definition ? definition.name : 'Slot Kosong',
        colorHex: definition ? definition.colorHex : SPELL_SLOT_META[slot].accentHex,
        equipped: definition !== null,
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
