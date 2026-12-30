import { CURSED_SPEECH as S, SPEECH_COMMANDS, speechWordActive, type SpeechStatus } from '../spells/CursedSpeechConfig';
import { JUGON_PRESET_KEY, JUGON_SLOTS, JUGON_SLOT_KEYS, otherJugonPreset, type JugonPreset, type JugonSlot } from '../spells/JugonDeck';
import { setText, setClass, setAttribute, setStyleProperty } from './dom';

const HINTS = {
  miss: 'TIDAK MENGENAI',
  cover: 'TERHALANG MEDAN',
  denied: 'BOSS SUDAH TERIKAT',
} as const;

interface SpeechCard {
  button: HTMLButtonElement;
  badge: HTMLElement;
  rune: HTMLElement;
  name: HTMLElement;
  mana: HTMLElement;
}

export class SpeechHud {
  private readonly palette = document.getElementById('speech-palette')!;
  private readonly readout = document.getElementById('speech-readout')!;
  private readonly swap = document.getElementById('speech-preset-switch')!;
  private readonly presetId = document.getElementById('speech-preset-id')!;
  private readonly presetName = document.getElementById('speech-preset-name')!;
  private readonly caption = document.getElementById('speech-caption')!;
  private readonly word = document.getElementById('speech-caption-word')!;
  private readonly reading = document.getElementById('speech-caption-reading')!;
  private readonly cards: SpeechCard[];
  private captionId = 0;

  constructor(cast: (slot: JugonSlot) => void, swapPreset: () => void) {
    const row = document.getElementById('speech-commands')!;
    document.getElementById('speech-preset-key')!.textContent = JUGON_PRESET_KEY;
    this.swap.setAttribute('aria-keyshortcuts', JUGON_PRESET_KEY);
    this.swap.addEventListener('click', swapPreset);
    this.cards = JUGON_SLOTS.map(slot => {
      const key = String(JUGON_SLOT_KEYS[slot]);
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'speech-command';
      button.dataset.speechSlot = String(slot);
      button.setAttribute('aria-keyshortcuts', key);
      button.innerHTML = `<span class="speech-key" aria-hidden="true">${key}</span>` +
        '<span class="speech-rune" lang="ja" aria-hidden="true"></span><span class="speech-command-label"></span>' +
        '<span class="speech-cost" aria-hidden="true"><span class="speech-mana"></span><i></i></span>' +
        '<span class="speech-card-cd" aria-hidden="true"></span>';
      button.addEventListener('click', () => cast(slot));
      row.append(button);
      return { button, rune: button.querySelector('.speech-rune')!, name: button.querySelector('.speech-command-label')!,
        mana: button.querySelector('.speech-mana')!, badge: button.querySelector('.speech-card-cd')! };
    });
  }

  public update(state: SpeechStatus, preset: JugonPreset, showPalette: boolean, inDuel: boolean, mana: number, muteMotion: boolean): void {
    setClass(this.palette, 'hidden', !showPalette);
    if (showPalette) {
      if (this.presetId.textContent !== preset.id || this.presetName.textContent !== preset.name || !this.swap.hasAttribute('aria-label')) {
        const next = otherJugonPreset(preset.id);
        setText(this.presetId, preset.id);
        setText(this.presetName, preset.name);
        setAttribute(this.swap, 'aria-label', `Preset ${preset.id} · ${preset.name}. Ganti ke ${next}`);
        this.swap.title = `Ganti ke ${next} (${JUGON_PRESET_KEY})`;
        this.palette.dataset.preset = preset.id;
      }
      const selectedCooldown = state.cooldowns[state.selected];
      const makingWord = state.casting.includes(state.selected);
      const selectedBound =
        state.binding === state.selected ||
        (state.selected === 'silence' && state.silenceLeft > 0) ||
        (state.selected === 'weaken' && state.weakenLeft > 0) ||
        (state.selected === 'freeze_time' && state.freezeLeft > 0);
      const text = state.contactCount ? `${SPEECH_COMMANDS[state.selected].state} ×${state.contactCount}` :
        state.hint ? HINTS[state.hint] : makingWord && !selectedBound ? 'RESONANSI' :
        state.freezeLeft > 0 ? `WAKTU BEKU · ${state.freezeLeft.toFixed(1)}s` :
        state.binding === 'sleep' ? `TIDUR · ${state.bindingLeft.toFixed(1)}s` :
        state.binding === 'stop' ? `BEKU · ${Math.round(state.distance)} / ${S.stopRange} m` :
        state.binding === 'dont_move' ? `TERKUNCI · ${Math.round(state.distance)} / ${S.dontMoveRange} m` :
        state.binding === 'crush' ? `TERTEKAN · ${state.bindingLeft.toFixed(1)}s` :
        state.binding ? SPEECH_COMMANDS[state.binding].state :
        state.silenceLeft > 0 ? `BUNGKAM · ${state.silenceLeft.toFixed(1)}s` :
        state.weakenLeft > 0 ? `MELEMAH -50% · ${state.weakenLeft.toFixed(1)}s` :
        selectedCooldown > .01 ? `PULIH · ${selectedCooldown.toFixed(1)}s` : !state.hasMana ? 'MANA KURANG' : `SIAP · ${S.range} m`;
      setText(this.readout, text);
      const mode = state.binding || state.silenceLeft > 0 || state.weakenLeft > 0 || state.freezeLeft > 0
        ? 'bound' : makingWord ? 'cast' : selectedCooldown > .01 || !state.hasMana ? 'wait' : 'ready';
      if (this.palette.dataset.mode !== mode) this.palette.dataset.mode = mode;
      for (const slot of JUGON_SLOTS) {
        const command = preset.slots[slot], card = this.cards[slot], { button, badge } = card;
        const spec = SPEECH_COMMANDS[command];
        if (button.dataset.command !== command) {
          button.dataset.command = command;
          setStyleProperty(button, '--word-color', spec.color);
          button.title = `${spec.reading} · ${spec.description}`;
          setText(card.rune, spec.rune);
          setText(card.name, spec.label);
          setText(card.mana, String(spec.mana));
        }
        const selected = String(state.selected === command);
        const voiced = speechWordActive(state, command);
        const remaining = state.cooldowns[command];
        const cooldown = !voiced && remaining > .01 ? Math.ceil(remaining) : 0;
        const label = `${spec.label}, ${spec.mana} mana${voiced ? ', aktif' : cooldown ? `, pulih ${cooldown} detik` : ''}`;
        setAttribute(button, 'aria-pressed', selected);
        setAttribute(button, 'aria-label', label);
        setClass(button, 'voiced', voiced);
        setClass(button, 'cooling', cooldown > 0);
        setClass(button, 'low-mana', mana < spec.mana);
        const value = cooldown ? `${cooldown}s` : '';
        setText(badge, value);
      }
    }
    const caption = inDuel ? state.caption : null;
    if (!caption) {
      setClass(this.caption, 'hidden', true);
      this.captionId = 0;
    } else if (caption.id !== this.captionId) {
      this.captionId = caption.id;
      setClass(this.caption, 'hidden', true);
      const spec = SPEECH_COMMANDS[caption.command];
      setStyleProperty(this.caption, '--word-color', spec.color);
      setClass(this.caption, 'speech-soft-motion', muteMotion);
      setText(this.word, spec.japanese);
      this.word.dataset.ink = spec.japanese;
      setText(this.reading, `${spec.reading}  /  ${spec.label}`);
      // A new word gets a fresh reveal; don't restart the animation per frame.
      void this.caption.offsetWidth;
      setClass(this.caption, 'hidden', false);
    }
  }
}
