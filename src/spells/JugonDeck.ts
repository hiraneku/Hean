import { SPEECH_COMMANDS, SPEECH_ORDER, type SpeechCommand } from './CursedSpeechConfig.ts';

export const JUGON_PRESET_IDS = ['J1', 'J2'] as const;
export const JUGON_SLOTS = [0, 1, 2, 3] as const;
export const JUGON_SLOT_KEYS = [4, 5, 6, 7] as const;
export const JUGON_PRESET_KEY = 'J';
export const JUGON_NAME_LIMIT = 22;
export const JUGON_STORAGE_KEY = 'hean_jugon_v1';

export type JugonPresetId = typeof JUGON_PRESET_IDS[number];
export type JugonSlot = typeof JUGON_SLOTS[number];
export type JugonSlots = readonly [SpeechCommand, SpeechCommand, SpeechCommand, SpeechCommand];

export interface JugonPreset {
  readonly id: JugonPresetId;
  readonly name: string;
  readonly slots: JugonSlots;
  readonly lastCast: SpeechCommand | null;
}

interface JugonDeckState {
  active: JugonPresetId;
  presets: Record<JugonPresetId, JugonPreset>;
}

type DeckStorage = Pick<Storage, 'getItem' | 'setItem'>;
type SlotChange = { replaced: SpeechCommand; swappedWith: number | null };
const DEFAULTS: Record<JugonPresetId, { name: string; slots: JugonSlots }> = {
  J1: { name: 'Kontrol', slots: ['dont_move', 'stop', 'sleep', 'run_away'] },
  J2: { name: 'Jarak', slots: ['run_away', 'sleep', 'stop', 'dont_move'] },
};

export const otherJugonPreset = (preset: JugonPresetId): JugonPresetId => preset === 'J1' ? 'J2' : 'J1';
export const jugonRepeat = (preset: JugonPreset): SpeechCommand => preset.lastCast ?? preset.slots[0];
const knownCommand = (value: unknown): value is SpeechCommand => typeof value === 'string' && Object.hasOwn(SPEECH_COMMANDS, value);
const cleanName = (value: unknown): string => typeof value === 'string' ? value.trim().replace(/\s+/g, ' ').slice(0, JUGON_NAME_LIMIT) : '';

function restorePreset(id: JugonPresetId, saved?: Partial<JugonPreset>): JugonPreset {
  const defaults = DEFAULTS[id];
  const incoming = Array.isArray(saved?.slots) ? saved.slots : [];
  const used = new Set<SpeechCommand>();
  const cells = JUGON_SLOTS.map(index => {
    const candidate = incoming[index];
    if (!knownCommand(candidate) || used.has(candidate)) return null;
    used.add(candidate);
    return candidate;
  });
  // Keep surviving words at their saved positions. Fill any corrupt/missing
  // cells with distinct words from the preset defaults, then the catalogue.
  const fallback = [...new Set([...defaults.slots, ...SPEECH_ORDER])].filter(word => !used.has(word));
  const [a, b, c, d] = cells;
  const slots: JugonSlots = [a ?? fallback.shift()!, b ?? fallback.shift()!, c ?? fallback.shift()!, d ?? fallback.shift()!];
  const lastCast = knownCommand(saved?.lastCast) && slots.includes(saved.lastCast) ? saved.lastCast : null;
  return { id, name: cleanName(saved?.name) || defaults.name, slots, lastCast };
}

/** Loadout/selection only. Flight, binding, and cooldown belong to the duel,
 * keyed by the spoken command, and are deliberately not owned by presets. */
export class JugonDeck {
  private readonly storage: DeckStorage | null;
  private readonly state: JugonDeckState;

  constructor(storage?: DeckStorage | null) {
    let parsed: Partial<JugonDeckState> | null = null;
    let device = storage ?? null;
    try {
      if (storage === undefined) device = globalThis.localStorage ?? null;
      const save = device?.getItem(JUGON_STORAGE_KEY);
      parsed = save ? JSON.parse(save) as Partial<JugonDeckState> : null;
    } catch { /* Defaults still work if storage is corrupt or unavailable. */ }
    this.storage = device;
    this.state = {
      active: parsed?.active === 'J2' ? 'J2' : 'J1',
      presets: { J1: restorePreset('J1', parsed?.presets?.J1), J2: restorePreset('J2', parsed?.presets?.J2) },
    };
  }

  public getPreset(id: JugonPresetId): JugonPreset { return this.state.presets[id]; }
  public getActivePreset(): JugonPreset { return this.getPreset(this.state.active); }

  public activate(id: JugonPresetId): boolean {
    if (id === this.state.active) return false;
    this.state.active = id;
    this.persist();
    return true;
  }

  public swap(): JugonPresetId {
    const next = otherJugonPreset(this.state.active);
    this.activate(next);
    return next;
  }

  public rememberCast(word: SpeechCommand): void {
    const preset = this.getActivePreset();
    if (word !== preset.lastCast && preset.slots.includes(word)) this.setPreset({ ...preset, lastCast: word });
  }

  public rename(id: JugonPresetId, value: string): boolean {
    const preset = this.getPreset(id), name = cleanName(value);
    if (!name || name === preset.name) return false;
    this.setPreset({ ...preset, name });
    return true;
  }

  public assign(id: JugonPresetId, slot: JugonSlot, word: SpeechCommand): SlotChange | null {
    const preset = this.getPreset(id), replaced = preset.slots[slot];
    if (replaced === word) return null;
    const slots: [...JugonSlots] = [...preset.slots];
    const occupied = slots.indexOf(word);
    // Selecting an equipped word moves it here and swaps its old occupant.
    // As the catalogue grows, picking an unequipped word just replaces one slot.
    slots[slot] = word;
    if (occupied !== -1) slots[occupied] = replaced;
    const lastCast = preset.lastCast && slots.includes(preset.lastCast) ? preset.lastCast : null;
    this.setPreset({ ...preset, slots, lastCast });
    return { replaced, swappedWith: occupied === -1 ? null : occupied };
  }

  private setPreset(preset: JugonPreset): void {
    this.state.presets[preset.id] = preset;
    this.persist();
  }

  private persist(): void {
    try { this.storage?.setItem(JUGON_STORAGE_KEY, JSON.stringify(this.state)); }
    catch { /* Keep the session playable even when storage is blocked. */ }
  }
}
