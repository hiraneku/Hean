import { CURSED_SPEECH as S, SPEECH_COMMANDS, SPEECH_ORDER, type SpeechCommand, type SpeechStatus } from '../spells/CursedSpeechConfig';

const HINTS = { miss: 'TIDAK MENGENAI', cover: 'TERHALANG MEDAN', denied: 'BOSS SUDAH TERIKAT' } as const;

export class SpeechHud {
  private readonly palette = document.getElementById('speech-palette')!;
  private readonly readout = document.getElementById('speech-readout')!;
  private readonly caption = document.getElementById('speech-caption')!;
  private readonly word = document.getElementById('speech-caption-word')!;
  private readonly reading = document.getElementById('speech-caption-reading')!;
  private readonly cards: { button: HTMLButtonElement; badge: HTMLElement }[];
  private captionId = 0;

  constructor(cast: (command: SpeechCommand) => void) {
    const row = document.getElementById('speech-commands')!;
    this.cards = SPEECH_ORDER.map(command => {
      const spec = SPEECH_COMMANDS[command];
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'speech-command';
      button.dataset.command = command;
      button.setAttribute('aria-label', `${spec.label}, ${spec.mana} mana`);
      button.setAttribute('aria-keyshortcuts', String(spec.key));
      button.title = `${spec.reading} · ${spec.description}`;
      button.style.setProperty('--word-color', spec.color);
      button.innerHTML = `<span class="speech-key" aria-hidden="true">${spec.key}</span>` +
        `<span class="speech-rune" lang="ja" aria-hidden="true">${spec.rune}</span>` +
        `<span class="speech-command-label">${spec.label}</span><span class="speech-cost" aria-hidden="true">${spec.mana}<i></i></span>`;
      const badge = document.createElement('span');
      badge.className = 'speech-card-cd';
      badge.setAttribute('aria-hidden', 'true');
      button.append(badge);
      button.addEventListener('click', () => cast(command));
      row.append(button);
      return { button, badge };
    });
  }

  public update(state: SpeechStatus, showPalette: boolean, inDuel: boolean, mana: number, muteMotion: boolean): void {
    this.palette.classList.toggle('hidden', !showPalette);
    if (showPalette) {
      const bound = state.binding ? SPEECH_COMMANDS[state.binding] : null;
      const selectedCooldown = state.cooldowns[state.selected];
      const makingWord = state.casting.includes(state.selected);
      const text = state.hint ? HINTS[state.hint] : makingWord && state.binding !== state.selected ? 'RESONANSI' :
        state.binding === 'sleep' ? `TIDUR · ${state.sleepLeft.toFixed(1)}s` :
        state.binding === 'stop' ? `BEKU · ${Math.round(state.distance)} / ${S.stopRange} m` :
        state.binding === 'dont_move' ? `TERKUNCI · ${Math.round(state.distance)} / ${S.dontMoveRange} m` :
        bound ? 'TERUSIR' :
        selectedCooldown > .01 ? `PULIH · ${selectedCooldown.toFixed(1)}s` : !state.hasMana ? 'MANA KURANG' : `SIAP · ${S.range} m`;
      if (this.readout.textContent !== text) this.readout.textContent = text;
      const mode = bound ? 'bound' : makingWord ? 'cast' : selectedCooldown > .01 || !state.hasMana ? 'wait' : 'ready';
      if (this.palette.dataset.mode !== mode) this.palette.dataset.mode = mode;
      for (const [i, command] of SPEECH_ORDER.entries()) {
        const { button, badge } = this.cards[i];
        const spec = SPEECH_COMMANDS[command];
        const selected = String(state.selected === command);
        const voiced = command === state.binding || state.casting.includes(command);
        const remaining = state.cooldowns[command];
        const cooldown = !voiced && remaining > .01 ? Math.ceil(remaining) : 0;
        const label = `${spec.label}, ${spec.mana} mana${voiced ? ', aktif' : cooldown ? `, pulih ${cooldown} detik` : ''}`;
        if (button.getAttribute('aria-pressed') !== selected) button.setAttribute('aria-pressed', selected);
        if (button.getAttribute('aria-label') !== label) button.setAttribute('aria-label', label);
        button.classList.toggle('voiced', voiced);
        button.classList.toggle('cooling', cooldown > 0);
        button.classList.toggle('low-mana', mana < spec.mana);
        const value = cooldown ? `${cooldown}s` : '';
        if (badge.textContent !== value) badge.textContent = value;
      }
    }
    const caption = inDuel ? state.caption : null;
    if (!caption || caption.id !== this.captionId) {
      this.caption.classList.add('hidden');
      if (!caption) return;
      this.captionId = caption.id;
      const spec = SPEECH_COMMANDS[caption.command];
      this.caption.style.setProperty('--word-color', spec.color);
      this.caption.classList.toggle('speech-soft-motion', muteMotion);
      this.word.textContent = spec.japanese;
      this.word.dataset.ink = spec.japanese;
      this.reading.textContent = `${spec.reading}  /  ${spec.label}`;
      // A new word gets a fresh reveal; don't restart the animation per frame.
      void this.caption.offsetWidth;
      this.caption.classList.remove('hidden');
    }
  }
}
