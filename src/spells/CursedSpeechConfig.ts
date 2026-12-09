export const SPEECH_ORDER = ['dont_move', 'stop', 'sleep', 'run_away'] as const;
export type SpeechCommand = typeof SPEECH_ORDER[number];

export const CURSED_SPEECH = {
  windup: .19,
  range: 190,
  speed: 318,
  baseRadius: 2.5,
  spread: .29,
  packet: 10,
  echo: .37,
  caption: 1.72,
  dontMoveRange: 254,
  stopRange: 208,
  sleepTime: 6,
  gravity: 103,
  fallSpeed: 92,
  retreatTime: 1.04,
  retreatDistance: 124,
} as const;

export const SPEECH_COMMANDS = {
  dont_move: { label: 'DON’T MOVE', japanese: '動くな', reading: 'Ugoku na', rune: '動', key: 4, color: '#d5a7ff',
    mana: 17, cooldown: 2.8, state: 'TERKUNCI', description: `Tahan posisi Boss sampai benturan langsung atau jarakmu mencapai ${CURSED_SPEECH.dontMoveRange} m.` },
  stop: { label: 'STOP', japanese: '止まれ', reading: 'Tomare', rune: '止', key: 5, color: '#a9dbff',
    mana: 28, cooldown: 4.6, state: 'TERHENTI', description: `Bekukan Boss dan seluruh proyektilnya; bergerak lagi saat jarakmu mencapai ${CURSED_SPEECH.stopRange} m.` },
  sleep: { label: 'SLEEP', japanese: '眠れ', reading: 'Nemure', rune: '眠', key: 6, color: '#b7b5ff',
    mana: 31, cooldown: 4.1, state: 'TERTIDUR', description: `Jatuhkan Boss yang terbang. Tidur hingga ${CURSED_SPEECH.sleepTime} detik; hit berat membangunkannya, hit ringan diabaikan.` },
  run_away: { label: 'RUN AWAY', japanese: '逃げろ', reading: 'Nigero', rune: '逃', key: 7, color: '#f6b1c9',
    mana: 21, cooldown: 3.2, state: 'TERUSIR', description: 'Usir Boss jauh dari pemain. Tanpa damage atau knockback; medan menghentikan dorongan.' },
} as const satisfies Record<SpeechCommand, {
  label: string; japanese: string; reading: string; rune: string; key: number; color: string;
  mana: number; cooldown: number; state: string; description: string;
}>;

export interface SpeechCaption { id: number; command: SpeechCommand }

export interface SpeechStatus {
  selected: SpeechCommand;
  casting: readonly SpeechCommand[];
  binding: SpeechCommand | null;
  cooldowns: Readonly<Record<SpeechCommand, number>>;
  hasMana: boolean;
  distance: number;
  sleepLeft: number;
  hint: 'miss' | 'cover' | 'denied' | null;
  caption: SpeechCaption | null;
}
