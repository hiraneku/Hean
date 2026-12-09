export const SPEECH_STARTERS = ['dont_move', 'stop', 'sleep', 'run_away'] as const;
export const SPEECH_MOTION_WORDS = [...SPEECH_STARTERS, 'launch', 'come_here', 'blast_away', 'crush'] as const;
export const SPEECH_BOSS_WORDS = [...SPEECH_STARTERS, 'silence', 'weaken', 'launch', 'come_here', 'blast_away', 'crush', 'die', 'erase'] as const;
export const SPEECH_ORDER = [...SPEECH_BOSS_WORDS, 'break', 'return', 'scatter', 'freeze_time'] as const;
export type SpeechCommand = typeof SPEECH_ORDER[number];
export type SpeechBossCommand = typeof SPEECH_BOSS_WORDS[number];
export type SpeechMotion = typeof SPEECH_MOTION_WORDS[number];
export type SpeechSlam = Extract<SpeechMotion, 'blast_away' | 'crush'>;
export type SpeechBindingCommand = Exclude<SpeechMotion, 'blast_away'>;
export type SpeechProjectileCommand = 'return' | 'scatter';
export type SpeechHint = 'miss' | 'cover' | 'denied' | 'resisted';
export type SpeechCategory = 'control' | 'motion' | 'damage' | 'utility';
export const SPEECH_CATEGORIES = { control: 'Kontrol', motion: 'Gerak', damage: 'Damage', utility: 'Utilitas' } as const satisfies Record<SpeechCategory, string>;

export function isProjectileWord(word: SpeechCommand): word is SpeechProjectileCommand { return word === 'return' || word === 'scatter'; }
export function isBossWord(word: SpeechCommand): word is SpeechBossCommand {
  return word !== 'break' && word !== 'freeze_time' && !isProjectileWord(word);
}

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
  silenceTime: 7,
  weakenTime: 10,
  weakenAttackMult: .5,
  weakenClashMult: .75,
  weakenGuardStress: 1.35,
  launchSpeed: 182,
  launchGravity: 125,
  launchFallSpeed: 156,
  pullGap: 16,
  pullSpeed: 238,
  blastDamage: 170,
  blastSpeed: 448,
  blastLift: 48,
  blastTime: 1.63,
  blastReleaseSpeed: 36,
  blastHitstop: .108,
  blastSlamHitstop: .092,
  crushTime: 3.2,
  crushRadius: 25,
  crushInterval: .4,
  crushDamage: 24,
  crushStartFall: 336,
  crushGravity: 860,
  crushFallSpeed: 556,
  crushSlamHitstop: .14,
  crushCarry: 36,
  crushDrag: 3.45,
  dieBaseThreshold: .18,
  dieDebuffBonus: .05,
  dieBoundBonus: .04,
  dieMaxThreshold: .32,
  dieResistDamage: 140,
  dieLowHpBonusDamage: 70,
  dieBacklashDamage: 12,
  dieHitstop: .22,
  eraseHitstop: .20,
  freezeTime: 7,
  freezeRadius: 46,
  freezeAnchorDistance: 42,
} as const;

export const SPEECH_COMMANDS = {
  dont_move: { label: 'DON’T MOVE', japanese: '動くな', reading: 'Ugoku na', rune: '動', color: '#d5a7ff',
    category: 'control', mana: 17, cooldown: 2.8, state: 'TERKUNCI', description: `Tahan posisi Boss sampai benturan langsung atau jarakmu mencapai ${CURSED_SPEECH.dontMoveRange} m.` },
  stop: { label: 'STOP', japanese: '止まれ', reading: 'Tomare', rune: '止', color: '#a9dbff',
    category: 'control', mana: 28, cooldown: 4.6, state: 'TERHENTI', description: `Bekukan Boss dan seluruh proyektilnya; bergerak lagi saat jarakmu mencapai ${CURSED_SPEECH.stopRange} m.` },
  sleep: { label: 'SLEEP', japanese: '眠れ', reading: 'Nemure', rune: '眠', color: '#b7b5ff',
    category: 'control', mana: 31, cooldown: 4.1, state: 'TERTIDUR', description: `Jatuhkan Boss yang terbang. Tidur hingga ${CURSED_SPEECH.sleepTime} detik; hit berat membangunkannya, hit ringan diabaikan.` },
  run_away: { label: 'RUN AWAY', japanese: '逃げろ', reading: 'Nigero', rune: '逃', color: '#f6b1c9',
    category: 'motion', mana: 21, cooldown: 3.2, state: 'TERUSIR', description: 'Usir Boss jauh dari pemain. Tanpa damage atau knockback; medan menghentikan dorongan.' },
  silence: { label: 'SILENCE', japanese: '黙れ', reading: 'Damare', rune: '黙', color: '#9af4d1',
    category: 'control', mana: 27, cooldown: 6.4, state: 'BUNGKAM', description: `Bungkam semua skill dan Hex Guard Boss selama ${CURSED_SPEECH.silenceTime} detik. Ia tetap bisa bergerak; tembakan yang sudah lepas tetap melaju.` },
  weaken: { label: 'WEAKEN', japanese: '衰えろ', reading: 'Otoroero', rune: '衰', color: '#c8f59a',
    category: 'control', mana: 25, cooldown: 6.2, state: 'MELEMAH', description: `Pangkas kekuatan serangan fisik maupun kemampuan damage Boss sebesar 50% selama ${CURSED_SPEECH.weakenTime} detik, serta melemahkan dorongan Beam Clash dan ketahanan Hex Guard.` },
  launch: { label: 'LAUNCH', japanese: '舞い上がれ', reading: 'Maiagare', rune: '舞', color: '#ffdd91',
    category: 'motion', mana: 22, cooldown: 3.9, state: 'MELAMBUNG', description: 'Sentakkan Boss tinggi lurus ke atas tanpa damage. Gravitasi menariknya kembali; kendali pulih saat mendarat.' },
  come_here: { label: 'COME HERE', japanese: '来い', reading: 'Koi', rune: '来', color: '#83ddfd',
    category: 'motion', mana: 20, cooldown: 3.6, state: 'TERTARIK', description: `Tarik Boss ke posisimu saat ini tanpa damage. Berhenti ${CURSED_SPEECH.pullGap} m darimu atau lebih awal bila terhalang medan.` },
  blast_away: { label: 'BLAST AWAY', japanese: '吹き飛べ', reading: 'Fukitobe', rune: '吹', color: '#ffa184',
    category: 'damage', mana: 34, cooldown: 5.6, state: 'TERHEMPAS', description: `${CURSED_SPEECH.blastDamage} damage saat gelombang kena, lalu hempaskan Boss jauh dengan laju supersonik. Medan bisa menghentikannya dengan benturan berat.` },
  crush: { label: 'CRUSH', japanese: '潰れろ', reading: 'Tsuburero', rune: '潰', color: '#efa1fb',
    category: 'damage', mana: 36, cooldown: 6, state: 'TERTEKAN', description: `Hunjamkan Boss; impact frame muncul saat ia menghantam permukaan. Tekanan dalam zona ${CURSED_SPEECH.crushRadius} m memberi ${CURSED_SPEECH.crushDamage} damage tiap ${String(CURSED_SPEECH.crushInterval).replace('.', ',')} detik, maksimal ${String(CURSED_SPEECH.crushTime).replace('.', ',')} detik atau sampai keluar zona.` },
  die: { label: 'DIE', japanese: '死ね', reading: 'Shine', rune: '死', color: '#ff4d6d',
    category: 'damage', mana: 48, cooldown: 11.5, state: 'EKSEKUSI', description: 'Perintahkan kematian instan. Mengeksekusi Boss seketika saat energi kutukannya goyah dan menghancurkan Funnel; bila ditahan energi kutukan besar, merobek pertahanan Boss namun memicu recoil tenggorokan.' },
  erase: { label: 'ERASE', japanese: '消えろ', reading: 'Kiero', rune: '消', color: '#e5d4ff',
    category: 'damage', mana: 64, cooldown: 14.5, state: 'LENYAP', description: 'Hapus target beserta seluruh keberadaannya dari arena secara mutlak—bukan sekadar transparan atau berpindah tempat. Melenyapkan proyektil, perisai, Funnel, bebatuan, hingga Boss tanpa sisa.' },
  break: { label: 'BREAK', japanese: '砕けろ', reading: 'Kudakero', rune: '砕', color: '#ffba72',
    category: 'utility', mana: 19, cooldown: 3.3, state: 'PECAH', description: 'Hancurkan pilar, bebatuan monolit, dan potongan batu yang tersapu gelombang. Medan utuh di depannya tetap menghalangi; Boss tidak terkena efek langsung.' },
  return: { label: 'RETURN', japanese: '戻れ', reading: 'Modore', rune: '戻', color: '#75f5e6',
    category: 'utility', mana: 26, cooldown: 4.4, state: 'BERBALIK', description: 'Kembalikan proyektil apa pun yang tersapu gelombang langsung ke arah Boss dengan laju, damage, dan efek benturan penuhnya.' },
  scatter: { label: 'SCATTER', japanese: '散れ', reading: 'Chire', rune: '散', color: '#fa92cf',
    category: 'utility', mana: 24, cooldown: 4.1, state: 'MENYEBAR', description: 'Belokkan semua proyektil yang terkena gelombang ke arah berbeda. Proyektil asli tetap melaju tanpa dihancurkan, digandakan, atau diambil alih.' },
  freeze_time: { label: 'FREEZE TIME', japanese: '時よ止まれ', reading: 'Toki yo Tomare', rune: '時', color: '#7ce8ff',
    category: 'utility', mana: 44, cooldown: 12.5, state: 'WAKTU BEKU', description: `Hentikan seluruh aktivitas di zona radius ${CURSED_SPEECH.freezeRadius} m selama ${CURSED_SPEECH.freezeTime} detik—membekukan Boss, proyektil, serta bongkahan dan tebasan batu di udara. Pemain tetap bebas bergerak.` },
} as const satisfies Record<SpeechCommand, {
  label: string; japanese: string; reading: string; rune: string; color: string;
  category: SpeechCategory; mana: number; cooldown: number; state: string; description: string;
}>;

export interface SpeechCaption { id: number; command: SpeechCommand }

export interface SpeechStatus {
  selected: SpeechCommand;
  casting: readonly SpeechCommand[];
  binding: SpeechMotion | null;
  cooldowns: Readonly<Record<SpeechCommand, number>>;
  hasMana: boolean;
  distance: number;
  bindingLeft: number;
  silenceLeft: number;
  weakenLeft: number;
  freezeLeft: number;
  hint: SpeechHint | null;
  contactCount: number;
  caption: SpeechCaption | null;
}

export function speechWordActive(state: SpeechStatus, word: SpeechCommand): boolean {
  return state.binding === word
    || (word === 'silence' && state.silenceLeft > 0)
    || (word === 'weaken' && state.weakenLeft > 0)
    || (word === 'freeze_time' && state.freezeLeft > 0)
    || state.casting.includes(word);
}
