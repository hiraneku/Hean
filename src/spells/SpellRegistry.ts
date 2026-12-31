import { SPELL_ORDER } from './SpellTypes.ts';
export { SPELL_ORDER, SPELL_SLOT_ORDER } from './SpellTypes.ts';
import type { DeckId, GrimoireDeck, SpellDefinition, SpellId, SpellSlot } from './SpellTypes';
export { getSpellBehavior, hasSpellBehavior, SPELL_BEHAVIORS } from './SpellBehavior.ts';
export type { SpellBehavior } from './SpellBehavior.ts';
import { CURSED_SPEECH as speech, SPEECH_COMMANDS, SPEECH_ORDER } from './CursedSpeechConfig.ts';
import { BOOGIE_WOOGIE as boogie } from './BoogieWoogieConfig.ts';
import { ENKIDU as enkidu } from './EnkiduConfig.ts';
import { EA as ea, EA_RITUAL_TIME, EA_TIMES } from './EaConfig.ts';
import { GATE_OF_BABYLON as gate, ROYAL_VARIANT_SPECS } from './gateOfBabylon/GateOfBabylonConfig.ts';
import { DELUGE_FINALE, DELUGE_PASSES, DELUGE_RELIC_COUNTS, DELUGE_SHOT_COUNT, DELUGE_SITES, ROYAL_DELUGE as deluge } from './gateOfBabylon/RoyalDelugePlan.ts';

export const SPELL_SLOT_META: Record<
  SpellSlot,
  {
    roman: string;
    label: string;
    pcKey: string;
    mobileBtn: string;
    roleDesc: string;
    accentHex: string;
  }
> = {
  primary: {
    roman: 'I',
    label: 'PRIMARY',
    pcKey: 'KLIK KIRI',
    mobileBtn: 'FIRE',
    roleDesc: 'Sihir tembak utama berulang',
    accentHex: '#4be4ff',
  },
  heavy: {
    roman: 'II',
    label: 'HEAVY',
    pcKey: 'KLIK KANAN / F / Q',
    mobileBtn: 'BEAM',
    roleDesc: 'Sihir charge berat & Beam Clash',
    accentHex: '#ffbe48',
  },
  signature: {
    roman: 'III',
    label: 'SIGNATURE',
    pcKey: 'E / 3',
    mobileBtn: 'SALVO',
    roleDesc: 'Jurus ikonik: burst, salvo, atau kontrol',
    accentHex: '#7ef3ff',
  },
  utility: {
    roman: 'IV',
    label: 'UTILITY',
    pcKey: 'X / 2 / B',
    mobileBtn: 'BLINK',
    roleDesc: 'Manuver ruang, escape & utilitas',
    accentHex: '#c682ff',
  },
};

export const SPELL_CATALOG: Record<SpellId, SpellDefinition> = {
  zoltraak_rapid: {
    id: 'zoltraak_rapid',
    name: 'Zoltraak: Rapid Lance',
    arcaneTitle: 'ORDINARY OFFENSIVE MAGIC · RAPID ARRAY',
    shortLabel: 'FIRE',
    slot: 'primary',
    element: 'Aether Cyan',
    castType: 'TAHAN · RAPID',
    manaCostLabel: '0 MANA',
    cooldownLabel: '0.13s / SHOT',
    colorHex: '#46e2ff',
    accentHex: '#bff7ff',
    sigilPalette: 'cyan',
    sigilVariant: 'lance',
    stats: {
      power: 46,
      speed: 96,
      control: 90,
      impact: 58,
    },
    summary:
      'Menembakkan rentetan tombak sihir Zoltraak berkecepatan tinggi dengan cincin akselerasi ganda dan sedikit pelacakan otomatis ke arah target.',
    guide: {
      pc: 'Tahan KLIK KIRI sambil terbang untuk menembak terus-menerus. Otomatis lebih akurat saat CAM: LOCK aktif.',
      mobile: 'Tahan tombol FIRE lalu GESER jempol di atas tombol untuk membidik sambil menembak tanpa melepas jari.',
      mechanics: [
        'Tanpa biaya Mana — ideal untuk menekan Boss secara konstan sambil menjaga regenerasi Barrier Mana.',
        'Setiap proyektil membangun Stagger Meter Boss; rentetan tembakan beruntun dapat menghempaskan Boss!',
        'Otomatis membantu mendorong balik saat terjadi adu energi (Beam Clash).',
      ],
      proTip:
        'Kombinasikan dengan terbang melingkar (strafe) berkecepatan tinggi untuk menghujani Boss sembari menghindari barrage oranye.',
    },
  },

  gate_of_babylon: {
    id: 'gate_of_babylon',
    name: 'Gate of Babylon · Royal Armory',
    arcaneTitle: '王の財宝 · GATE OF BABYLON · KING’S TREASURY',
    shortLabel: 'BABYLON',
    slot: 'primary',
    element: 'Treasury Gold',
    castType: 'TAP / HOLD · HOMING RELICS',
    manaCostLabel: '0 MANA',
    cooldownLabel: `${gate.fireInterval}s · ROYAL DRAW`,
    colorHex: '#f6c452',
    accentHex: '#fff1b1',
    sigilPalette: 'gold',
    sigilVariant: 'gate',
    stats: {
      power: 78,
      speed: 97,
      control: 95,
      impact: 84,
    },
    summary:
      `Buka perbendaharaan Raja Pahlawan dan luncurkan relik fisik dari aperture emas. Tap untuk satu relik, tahan FIRE untuk mengulang tiap ${gate.fireInterval} detik. Royal Cascade dan Royal Fan bergantian setiap ${gate.formationEvery} aksi tembak yang diterima.`,
    guide: {
      pc: 'Klik kiri saat ring siap. Gate masuk HOMING selama Boss terlihat di layar, juga dari jauh dan tanpa CAM LOCK. Saat Boss keluar layar atau tertutup monolit, relik yang belum lepas kembali ke bidikan FREE.',
      mobile: 'Tap atau tahan BABYLON. Saat HUD menunjukkan HOMING, kamu bisa fokus menghindar; relik mengejar boss sendiri. Pada FREE, geser layar untuk membidik.',
      mechanics: [
        `ARMORY: Sword seimbang; Spear paling cepat; Axe memberi stagger lebih besar. Royal Treasure (${ROYAL_VARIANT_SPECS.royal.weight}% dari bag) punya siluet mahkota dan ${ROYAL_VARIANT_SPECS.royal.damage} damage dasar. Semua relik dapat diblokir Hex Guard.`,
        `FORMASI: Aksi ke-${gate.formationEvery} membuka CASCADE (${gate.cascadeShots} relik, selang lepas ${Math.round(gate.cascadeDelay * 1000)} ms). Aksi ke-${gate.formationEvery * 2} membuka FAN (${gate.fanShots} jalur melebar sebelum berbelok pada mode HOMING). Lalu pola berulang.`,
        'HOMING: Gate mengecek pandangan sampai relik lepas. Tidak ada batas jarak penguncian. Setelah lepas, relik HOMING tetap mengejar meski kamu menoleh; relik FREE tetap lurus mengikuti bidikan saat cast.',
        `TREASURY: Hit tubuh mengisi satu mark. Mark hilang sekaligus setelah ${gate.treasury.stackDuration} detik tanpa hit. Hit ke-${gate.treasury.maxStacks} langsung memberi +${gate.treasury.burstDamage} damage dan mengosongkan mark. Blok dan tumbukan dinding tidak dihitung.`,
        `SURROUND: Tiap aperture yang sudah terbuka saat cast memberi +${gate.surroundBonusPerGate * 100}% damage relik, hingga +${gate.surroundBonusMax * 100}%.`,
        'ROYAL DRAW: Riak emas merekah, relik tampil utuh, lalu ditarik singkat sebelum melesat dan meninggalkan serpihan cahaya emas. Berbeda dengan Rapid Lance yang langsung lepas, antisipasi celah pertahanan. Tap saat cooldown tidak masuk antrean.',
      ],
      proTip:
        'Gunakan HOMING untuk menembak sambil menghindar. Tunggu celah di antara Hex Guard dan monolith sebelum memicu formasi. Rangkai hit bersih sebelum mark habis.',
    },
  },

  cleave: {
    id: 'cleave',
    name: 'Cleave',
    arcaneTitle: 'ADAPTIVE SPIDERWEB SEVERANCE · HYBRID PRIMARY',
    shortLabel: 'CLEAVE',
    slot: 'primary',
    element: 'Spatial Crimson',
    castType: 'TAP / TAHAN · HYBRID',
    manaCostLabel: '0 MANA',
    cooldownLabel: '0.15s / 0.25s',
    colorHex: '#ff3660',
    accentHex: '#7ef3ff',
    sigilPalette: 'crimson',
    sigilVariant: 'cleave',
    stats: {
      power: 84,
      speed: 92,
      control: 88,
      impact: 90,
    },
    summary:
      'Tebasan adaptif bergaya JJK bervisibilitas tinggi: di jarak dekat-menengah (≤58m) langsung mengukir Jaring Spiderweb 3D raksasa (24-32m) yang meledakkan 26-38 kubus batu membara & mencincang Boss dengan Malevolent Slash Cage; dari jauh meluncurkan Twin Cross-Slash X-Wave raksasa!',
    guide: {
      pc: 'Tahan KLIK KIRI untuk menebas. ≤58m (atau ≤74m setelah Arcane Blink) memicu TRUE CLEAVE Spiderweb 3D raksasa; >58m meluncurkan Twin Cross-Slash X-Wave + Mini Spiderweb!',
      mobile: 'Tahan tombol CLEAVE lalu geser jempol untuk membidik. Dekati target atau tekan BLINK Ambush untuk langsung memasang Jaring Spiderweb 3D raksasa!',
      mechanics: [
        'HYBRID ADAPTIVE RANGE: ≤58m memicu TRUE CLEAVE (jaring Spiderweb 3D kontras tinggi 24-32m); >58m melepaskan Twin Cross-Slash X-Wave raksasa yang memotong peluru Boss + Mini Spiderweb!',
        'MALEVOLENT SLASH CAGE & ADAPTIVE DAMAGE (BOSS): Jaring 3D membungkus Boss lalu meledak jadi 6-8 sayatan silang 3D dengan Adaptive Damage hingga +85% mengikuti ketahanan Boss!',
        'SPIDERWEB SHATTER (BATU & LANTAI): Garis kisi-kisi gelap-merah menyala menggores cepat lalu MELEDAK menjadi 26-38 bongkahan kubus batu 3D bertepi merah membara!',
        'SINERGI BLINK AMBUSH: Setelah Arcane Blink, jangkauan True Cleave melebar ke 74m dalam kondisi OVERCHARGED (+25% damage, jaring 32m, & pecahan kubus lebih masif)!',
      ],
      proTip:
        'Kombo maut Deck B: tekan BLINK (X) ke punggung Boss → tahan CLEAVE (LMB) untuk mencacah Boss dengan Overcharged Spiderweb → akhiri dengan DISMANTLE (RMB)!',
    },
  },

  giant_zoltraak_beam: {
    id: 'giant_zoltraak_beam',
    name: 'Grand Zoltraak Beam',
    arcaneTitle: 'HIGH-OUTPUT ANNIHILATION RAY · CLASH GRADE',
    shortLabel: 'BEAM',
    slot: 'heavy',
    element: 'Solar-Cyan',
    castType: 'CHARGE · CLASH',
    manaCostLabel: '30 MANA (12 OVERCHARGE)',
    cooldownLabel: 'CHARGE 0.55s',
    colorHex: '#ffbe44',
    accentHex: '#7ef3ff',
    sigilPalette: 'gold',
    sigilVariant: 'beam',
    stats: {
      power: 96,
      speed: 82,
      control: 74,
      impact: 100,
    },
    summary:
      'Memusatkan energi pada lingkaran sihir raksasa lalu melepaskan sinar penghancur kolosal yang membelah arena, memicu Impact Frame, dan mampu beradu langsung dalam Beam Clash.',
    guide: {
      pc: 'Tahan KLIK KANAN (atau F / Q) hingga cincin reticle penuh, lalu LEPASKAN untuk menembak. Saat Beam Clash, tap/tahan FIRE untuk menang!',
      mobile: 'Tahan tombol BEAM sampai reticle melingkar penuh, lalu lepas. Saat menyala emas (Overcharge), cukup tap cepat!',
      mechanics: [
        'Memicu Freeze Hitstop + 4-Stage Anime Impact Frame dan melontarkan Boss keras menabrak monolit.',
        'Jika berbenturan dengan Giant Beam milik Boss, memicu adu kekuatan sinematik BEAM CLASH.',
        'Setelah PERFECT DODGE, biaya Mana turun drastis (12 Mana) dan charge selesai secara INSTAN!',
      ],
      proTip:
        'Tunggu Boss melakukan telegraph beam raksasa, lalu lepaskan Grand Zoltraak Beam tepat ke arahnya untuk memaksa Beam Clash yang menguntungkan.',
    },
  },

  royal_deluge: {
    id: 'royal_deluge',
    name: 'Gate of Babylon · Royal Deluge',
    arcaneTitle: '王の財宝 · THE RAIN OF NOBLE PHANTASMS',
    shortLabel: 'DELUGE',
    slot: 'heavy',
    element: 'Treasury Gold',
    castType: `SEKALI TEKAN · ${deluge.durationSeconds.toFixed(1)}s`,
    manaCostLabel: `${deluge.manaCost} MANA`,
    cooldownLabel: `${deluge.cooldownSeconds}s · ROYAL DELUGE`,
    colorHex: '#ffc965',
    accentHex: '#fff1bf',
    sigilPalette: 'gold',
    sigilVariant: 'deluge',
    stats: { power: 98, speed: 96, control: 84, impact: 99 },
    summary:
      `${DELUGE_SITES.length} portal emas terbuka dari dekat ke jauh, lalu mengisi ulang untuk meluncurkan ${DELUGE_SHOT_COUNT} relik. Formasi menutup. Satu portal terpisah terbuka jauh di langit, menghadap tanah, dan menjatuhkan pedang emas raksasa Royal Treasure.`,
    guide: {
      pc: 'Bidik, lalu tekan KLIK KANAN / F / Q sekali. Gelombang portal membuka dari dekat ke jauh, lalu langsung menembak otomatis. Tidak perlu ditahan.',
      mobile: 'Bidik dengan geser layar, lalu ketuk DELUGE sekali. Saat portal menembak, kamu tetap bisa terbang, dash, atau pakai Primary.',
      mechanics: [
        'Saat diaktifkan, posisi portal menetap di dunia. Rentetan memilih HOMING jika Boss terlihat, atau FREE ke arah bidik jika Boss tertutup atau di luar layar. Tidak butuh CAM LOCK.',
        `${deluge.relicsPerBeat} relik melesat tiap ${Math.round(deluge.beatSeconds * 1000)} ms, termasuk dari portal di luar layar. Ada ${DELUGE_PASSES} lintasan rentetan, dengan satu relik disimpan untuk finisher. Dari ${DELUGE_SHOT_COUNT} relik, ${DELUGE_RELIC_COUNTS.sword} adalah pedang ilahi.`,
        'Jejak emas berpilin seperti Royal Armory, dengan serpihan emas yang tertinggal saat relik melesat. Goldfall mereda sebelum lingkaran langit terbuka.',
        'Berturut-turut mengenai Boss bisa membuatnya stagger dan membatalkan persiapan serangan. Relik yang tertahan mengikis Hex Guard dan monolit rapuh; kapak paling kuat memecah pertahanan.',
        `Portal langit muncul di atas kolom Boss (HOMING) atau titik bidik awal (FREE), minimal ${DELUGE_FINALE.barrageClearance} m di atas formasi rentetan. Portal menaungi separuh arena, dengan mulut mendatar menghadap tanah. Portal terbentuk bertahap sebelum pedang ${DELUGE_FINALE.swordLength} m turun, ujung dulu, selama ${DELUGE_FINALE.descentSeconds.toFixed(1)} detik.`,
        'Kontak langsung dengan Boss yang terbang memicu impact frame dan menghempaskannya ke bawah tanpa damage tambahan. Pedang tetap turun.',
        `Baru saat ujung menyentuh lantai atau atap, ledakan memberi ${DELUGE_FINALE.damage} damage di area bertanda (radius ${DELUGE_FINALE.radius} m). Benturan memicu impact frame kedua jika bilah sempat mengenai Boss. Gelombang menyapu hingga sekitar ${DELUGE_FINALE.waveReach} m. Pedang menancap sebentar, lalu meninggalkan retakan emas sampai arena direset. Deluge tidak mengisi mark Treasury.`,
        'Semua preset memakai posisi portal dan ritme tembakan yang sama. Preset lebih ringan mengurangi detail efek, bukan jumlah relik atau kekuatannya.',
      ],
      proTip: 'Untuk HOMING, pastikan Boss terlihat saat menekan. Portal dan pedang muncul langsung di arena; kamera tetap di tangan pemain.',
    },
  },

  dismantle: {
    id: 'dismantle',
    name: 'Dismantle',
    arcaneTitle: 'WORLD-SLICING SEVERANCE · SPATIAL CLEAVE',
    shortLabel: 'SLICE',
    slot: 'heavy',
    element: 'Crimson-Cyan',
    castType: 'CHARGE · WORLD SLICE',
    manaCostLabel: '28 MANA (12 OVERCHARGE)',
    cooldownLabel: 'CHARGE 0.45s',
    colorHex: '#ff3b5c',
    accentHex: '#66f0ff',
    sigilPalette: 'crimson',
    sigilVariant: 'dismantle',
    stats: {
      power: 98,
      speed: 92,
      control: 86,
      impact: 100,
    },
    summary:
      'Mengunci bidang potong ruang di cakrawala lalu melepaskan tebasan pemisah absolut yang benar-benar membelah menara monolit menjadi dua dengan penampang menyala emas, menghancurkan proyektil di jalurnya, dan merobek tubuh Boss.',
    guide: {
      pc: 'Tahan KLIK KANAN (atau F / Q) hingga garis tebasan spasial berkilat cyan, lalu LEPASKAN untuk membelah seluruh bangunan & target di depanmu!',
      mobile: 'Tahan tombol SLICE sampai garis potong menyala terang, lalu lepas. Saat Overcharge (Perfect Dodge), tap singkat langsung menebas!',
      mechanics: [
        'REAL 3D BUILDING SLICING: Seluruh menara & pilar monolit di jalur tebasan benar-benar terbelah dua — bagian atas sempat jeda lalu meluncur miring & runtuh dengan penampang menyala kuning-emas!',
        'Memotong dan melenyapkan seluruh proyektil & meteor Boss yang melintas di bidang tebasan.',
        'Memicu 4-Stage Sakuga Impact Frame (Blue Lightning → White Slash → Black Starburst) + Space-Warp Lens Distortion & Triple Shockwave Rings!',
      ],
      proTip:
        'Terbang menyamping sedikit saat men-charge agar sudut tebasan miring secara sinematik — kamu bahkan bisa membelah menara yang sama berkali-kali!',
    },
  },

  enkidu: {
    id: 'enkidu',
    name: 'Enkidu — Chains of Heaven',
    arcaneTitle: '天の鎖 · THE BINDING OF THE GODS',
    shortLabel: 'ENKIDU',
    slot: 'signature',
    element: 'Heavenly Gold',
    castType: 'TOGGLE · TANAH / UDARA',
    manaCostLabel: `${enkidu.manaCost} MANA`,
    cooldownLabel: `${enkidu.cooldownSeconds}s CD`,
    colorHex: '#ffd16d',
    accentHex: '#fff0bd',
    sigilPalette: 'gold',
    sigilVariant: 'enkidu',
    stats: { power: 0, speed: 76, control: 100, impact: 89 },
    summary: 'Mata tombak keluar dari riak portal emas. Rantai menyilang setinggi badan dan menahan Boss di tanah, di atap, atau di udara agar kamu bisa melanjutkan dengan relik Gate of Babylon.',
    guide: {
      pc: 'Saat Boss terlihat, tekan E atau 3 untuk mengikat, baik di tanah maupun di udara. Tekan lagi untuk membatalkan atau melepasnya. CAM LOCK tidak wajib.',
      mobile: 'Ketuk ENKIDU saat Boss terlihat. Ketuk tombol yang sama saat bertuliskan LEPAS untuk menarik kembali rantainya.',
      mechanics: [
        `Butuh sasaran terlihat dalam ${enkidu.range} m dan ruang untuk portal. Portal terbuka bertingkat dan rantainya menyilang ke badan Boss. Portal bawah menyesuaikan lantai atau atap.`,
        `Portal membuka sekitar ${enkidu.windup.toFixed(1)} detik sebelum mata tombak menyambar. Boss dapat lolos dengan keluar dari formasi atau mencari perlindungan sebelum kontak. Mana hanya terpakai jika portal berhasil terbuka.`,
        'Boss berhenti di titik tangkapnya tanpa batas durasi atau biaya mana tambahan. Persiapan serangan batal, tetapi proyektil dan beam yang sudah lepas tetap aktif. Ikatan tidak memberi damage atau mark Treasury.',
        'Hit biasa tidak melepas Boss. Benturan yang benar-benar mengenai Boss, seperti stagger break, ledakan Treasury, atau bilah finisher Royal Deluge, mematahkan rantai. Mengatur Impact Frames tidak mengubah ini.',
        `Cooldown ${enkidu.cooldownSeconds} detik mulai saat dilepas, gagal menangkap, atau patah. Cooldown dibagi antar deck dan ikatan tetap aktif saat kamu berganti deck.`,
      ],
      proTip: 'Pasang Gate of Babylon di slot Primary. Tangkap Boss saat mulai menyiapkan serangan, tunggu dentang rantai menegang, lalu tahan FIRE selagi dia masih terikat.',
    },
  },

  cursed_speech: {
    id: 'cursed_speech',
    name: 'Cursed Speech · Jugon',
    arcaneTitle: '呪言 · ARSIP TITAH TERKUTUK',
    shortLabel: 'JUGON',
    slot: 'signature',
    element: 'Violet Resonance',
    castType: `TAP · ${SPEECH_ORDER.length} TITAH`,
    manaCostLabel: '17–64 MANA',
    cooldownLabel: '2.8–14.5s CD',
    colorHex: '#bfa1ff',
    accentHex: '#eee4ff',
    sigilPalette: 'violet',
    sigilVariant: 'speech',
    stats: { power: 92, speed: 86, control: 100, impact: 96 },
    summary:
      `Pilih empat dari ${SPEECH_ORDER.length} titah untuk tiap preset di Deck Jugon. Kendalikan atau lemahkan Boss, hentikan waktu di area selama 7 detik, eksekusi musuh, atau hapus target dari eksistensi arena.`,
    guide: {
      pc: 'Tekan 4–7 untuk mengucapkan titah dari slot, atau J untuk ganti preset. E / 3 mengulang titah terakhir di preset aktif (atau slot pertama jika belum ada).',
      mobile: 'Ketuk kartu untuk mengucapkan titah, J1 / J2 untuk ganti preset, dan JUGON untuk mengulang titah terakhir dari preset aktif.',
      mechanics: [
        ...SPEECH_ORDER.map(id => {
          const c = SPEECH_COMMANDS[id];
          return `${c.japanese} · ${c.label}: ${c.description} (${c.mana} mana · ${c.cooldown}s CD)`;
        }),
        `Jangkauan ${speech.range} m. Medan bisa menutup gelombang. Titah Utilitas mengikuti bidikanmu, tanpa bantuan bidik ke Boss.`,
        'Weaken memangkas seluruh serangan fisik, proyektil, beam, dan clash Boss sebesar 50% selama 10 detik sekaligus melemahkan ketahanan Hex Shield Boss, namun proyektil yang dipantulkan via Return tetap memulihkan 100% damage aslinya ke Boss.',
        'Die memberi kematian instan tanpa syarat pada sasaran yang tersapu gelombang — langsung menghancurkan Funnel di jalur suara dan membunuh Boss seketika berapa pun sisa HP maupun perisainya.',
        'Erase benar-benar mencabut target, proyektil, beam, maupun rintangan arena dari eksistensi tanpa puing ledakan. Freeze Time menghentikan seluruh aktivitas musuh, proyektil, dan objek fisik di kubah 46 m selama 7 detik sementara kamu bergerak bebas dan menumpuk impuls serangan.',
        'Cooldown mengikuti titah lintas preset dan Deck A/B/C, serta mulai setelah gelombang dan efek titah itu berakhir.',
      ],
      proTip: 'Gunakan Freeze Time untuk membekukan pergerakan Boss di dalam kubah stasis 7 detik agar gelombang Die pasti mengeksekusi sasaran tanpa meleset, atau ucapkan Erase untuk melenyapkan rintangan dan ancaman beserta eksistensinya.',
    },
  },

  homing_zoltraak_barrage: {
    id: 'homing_zoltraak_barrage',
    name: 'Octa-Halo Homing Barrage',
    arcaneTitle: 'MULTI-CIRCLE TRACKING ART · 8 HALOS',
    shortLabel: 'SALVO',
    slot: 'signature',
    element: 'Prism Aether',
    castType: 'BURST · 12 LANCES',
    manaCostLabel: '24 MANA (12 OVERCHARGE)',
    cooldownLabel: '5.0s CD',
    colorHex: '#5ef0ff',
    accentHex: '#8d9bff',
    sigilPalette: 'cyan',
    sigilVariant: 'barrage',
    stats: {
      power: 84,
      speed: 86,
      control: 98,
      impact: 78,
    },
    summary:
      'Memanggil 8 lingkaran sihir melayang membentuk sayap di sekeliling penyihir, lalu meluncurkan 12 tombak pelacak melengkung bergaya anime secara beruntun ke arah Boss.',
    guide: {
      pc: 'Tekan E (atau tombol angka 3) kapan saja saat terbang bebas untuk langsung memanggil 8 lingkaran sihir.',
      mobile: 'Tap tombol SALVO di busur kanan. Kamu tetap bebas terbang, dash, dan menghindar selagi ke-12 tombak meluncur.',
      mechanics: [
        'Setiap tombak melesat melebar sebelum berbelok mengejar Boss. Koreksi kecil hanya terjadi di ujung lintasan jika tombak hampir meleset.',
        'Tetap menembak otomatis walaupun kamu terus bermanuver mengelilingi monolit atau menghindar.',
        'Biaya Mana dipotong setengah (12 Mana) bila diaktifkan dalam kondisi Perfect Dodge Overcharge.',
      ],
      proTip:
        'Aktifkan tepat saat Boss mulai berputar cepat di Phase II/III — lengkungan homing-nya mampu mematahkan ritme Boss sambil terus memberi damage.',
    },
  },

  fuga: {
    id: 'fuga',
    name: 'Fuga · Divine Flame',
    arcaneTitle: 'FURNACE OPEN 「竈 開」 · THERMOBARIC ARROW',
    shortLabel: 'FUGA',
    slot: 'signature',
    element: 'Divine Flame',
    castType: 'TAP · OPEN → FLAME ARROW',
    manaCostLabel: '34 MANA',
    cooldownLabel: '7.5s CD',
    colorHex: '#ff7b24',
    accentHex: '#fff0a8',
    sigilPalette: 'gold',
    sigilVariant: 'fuga',
    stats: {
      power: 99,
      speed: 88,
      control: 84,
      impact: 100,
    },
    summary:
      '「竈 開」 Open — Tanpa busur fisik! Langsung menyalakan bola api tungku dan menarik Anak Panah Api Ilahi 4-Sayap di udara, lalu melesatkannya sejauh 2.650m hingga menghantam target dan meledakkan Pilar Api Thermobaric 315m+ langsung dari permukaan tanah!',
    guide: {
      pc: 'Tekan E (atau 3) untuk membuka 「開」 dan langsung membentuk Anak Panah Api Fuga (0.62s) sambil membidik — anak panah terus melesat jauh sampai menghantam target lalu meledakkan Pilar Api raksasa dari tanah!',
      mobile: 'Tap tombol FUGA lalu arahkan bidikan saat bola api memanjang menjadi Anak Panah Api Ilahi — begitu menghantam target, Pilar Api Thermobaric meledak menjulang dari tanah ke langit!',
      mechanics: [
        'CANON DIRECT FLAME ARROW (TANPA BUSUR): Membuka Bola Api Tungku lalu langsung memanjangkan Anak Panah Api 4-Sayap berheliks plasma di antara tangan!',
        'PELACAK: Jika Boss terlihat saat panah lepas, Fuga terbang melengkung dengan koreksi singkat bila hampir meleset. Pada hit langsung, pilar meletus dari tanah tepat di bawah Boss saat benturan. Jika Boss tidak terlihat, Fuga mengikuti bidikan.',
        'LONG-RANGE IMPACT & GROUNDED INFERNO: Anak panah terus melesat sejauh 2.650m sampai menabrak Boss/monolit/tanah — dan ledakan Pilar Api 315m+, awan jamur, serta retakan lava SELALU mengakar di permukaan tanah (tidak pernah melayang)!',
        'SHRINE DUST SYNERGY (LORE JJK): Tebasan Cleave, Dismantle, & World-Cutting Slash sebelumnya mengumpulkan hingga 5 Shrine Dust Stack — memperbesar pilar api & menambah damage hingga +45%!',
      ],
      proTip:
        'Tebas Boss atau batu berkali-kali dengan Cleave & Dismantle terlebih dulu untuk mengisi Shrine Dust, lalu tekan E (FUGA) sebagai jurus pamungkas pembakar arena!',
    },
  },

  world_cutting_slash: {
    id: 'world_cutting_slash',
    name: 'World-Cutting Slash',
    arcaneTitle: '世界を断つ斬撃 · DRAGON SCALES · RECOIL · TWIN METEORS',
    shortLabel: 'WCS',
    slot: 'signature',
    element: 'Spatial Void',
    castType: '3-CHANT RITUAL → WORLD BISECT',
    manaCostLabel: '38 MANA (18 OVERCHARGE)',
    cooldownLabel: '8.5s CD',
    colorHex: '#ff1e42',
    accentHex: '#ffffff',
    sigilPalette: 'crimson',
    sigilVariant: 'wcs',
    stats: {
      power: 100,
      speed: 98,
      control: 84,
      impact: 100,
    },
    summary:
      '「龍鱗 · 反発 · 番の流星」 — Jurus pamungkas Raja Kutukan yang membelah RUANG & DUNIA itu sendiri! Menggelapkan langit dalam tekanan kutukan & memperlambat waktu, lalu melepas SATU tebasan mutlak yang membelah layar, langit, seluruh monolit 860m, dan mengeksekusi Boss!',
    guide: {
      pc: 'Tekan E (atau 3) untuk memulai 3 bait mantra Shinjuku (0.96s) — langit menggelap & waktu melambat saat membidik, lalu SATU tebasan mutlak membelah dunia!',
      mobile: 'Tap tombol WCS untuk mengaktifkan tekanan kutukan & mantra 3-bait — arahkan crosshair pada Boss & deretan monolit, lalu saksikan seluruh dunia terbelah dua!',
      mechanics: [
        'VILLAIN ECLIPSE CHANT (TIME FREEZE): Dragon Scales → Recoil (waktu melambat 0.56x) → Twin Meteors (dunia hampir membeku 0.30x di bawah langit gelap kutukan) → jeda hening hitam-putih → DUNIA TERBELAH!',
        'INFINITE HORIZON CUT & PERMANENT CHASM: Bilah sabit 5-lapis melesat sejauh 2.550m dengan gelombang kejut Mach beruntun, membelah hingga 60 monolit sampai ujung cakrawala, dan mengukir PARIT LUKA TANAH 1.950m PERMANEN sampai arena di-reset!',
        'OVERPOWERED INFINITY BYPASS & EXECUTION: Menembus pertahanan Boss hingga jarak 2.500m dengan damage mutlak (520 + 18% Max HP), dan LANGSUNG MENGEKSEKUSI Boss jika HP ≤ 22%!',
      ],
      proTip:
        'Sejajarkan Boss di depan deretan Monolith Titanic lalu tekan E (WCS) — satu tebasan akan membelah Boss sekaligus meruntuhkan seluruh barisan menara batu di belakangnya!',
    },
  },

  ea_enuma_elish: {
    id: 'ea_enuma_elish',
    name: 'Ea — Enuma Elish',
    arcaneTitle: '天地乖離す開闢の星 · THE STAR OF CREATION THAT SPLIT HEAVEN AND EARTH',
    shortLabel: 'EA',
    slot: 'utility',
    element: 'Ruptur Ruang · Anti-World',
    castType: `RITUAL · BEAM ${EA_TIMES.beam} DETIK`,
    manaCostLabel: `${ea.manaCost} MANA`,
    cooldownLabel: `${ea.cooldown}s · SETELAH RITUAL`,
    colorHex: '#ff4068',
    accentHex: '#ffd080',
    sigilPalette: 'crimson',
    sigilVariant: 'ea',
    stats: { power: 94, speed: 39, control: 82, impact: 99 },
    summary: 'Kunci Babylon membuka kipas kisi merah berkilau yang bercabang sampai ke langit. Setelah kisi pudar, Ea diputar di tengah pusaran dan petir untuk menyalakan bola api di mahkotanya. Enuma Elish bisa diarahkan sambil menyala.',
    guide: {
      pc: `Tekan X / 2 / B sekali. Setelah ritual sekitar ${Math.round(EA_RITUAL_TIME)} detik, gerakkan mouse untuk mengarahkan beam selama tembakan. Tekan tombol EA lagi saat beam menyala untuk melepaskan lock dan membidik bebas.`,
      mobile: 'Ketuk EA sekali, lalu geser layar untuk membidik sebelum dan selama tembakan. Ketuk lagi saat beam menyala untuk melepaskan lock; ini tidak membatalkan tembakan.',
      mechanics: [
        `ENUMA ELISH: Beam merah-hitam menyala ${EA_TIMES.beam} detik dan mengikuti ujung Ea tanpa batas jarak tetap. Boss di depan yang terlihat terkunci dan tetap diikuti saat kamu bergerak. Cam Lock membantu menangkap Boss dari sudut lebih lebar.`,
        `Kontak pertama mendorong Boss searah beam, lalu menahannya sampai beam padam walau arahmu berubah. Kontak memberi ${ea.damagePerPulse} damage tiap ${ea.pulseInterval.toString().replace('.', ',')} detik; menyapu keluar menghentikan damage, bukan tahanannya. Bolt musuh yang tersentuh terurai.`,
        'Beam tertahan di dinding gunung atau lantai. Jika monolit remuk, beam lanjut dari permukaannya. Bekas hangus dan retakan di lantai bertahan sampai Reset Arena.',
        `Biaya ${ea.manaCost} mana. Kunci dan Ea bisa hilang jika kamu terhempas atau mengganti Utility sebelum beam menyala. Cooldown ${ea.cooldown} detik dibagi antar deck, dimulai setelah serpihan Ea lenyap atau setelah ritual batal.`,
      ],
      proTip: 'Saat badge LOCK muncul, kamu bisa terbang menyamping tanpa kehilangan sasaran. Arahkan ke lantai atau ketuk EA lagi saat menyala untuk menyapu arena sendiri.',
    },
  },
  arcane_blink: {
    id: 'arcane_blink',
    name: 'Arcane Blink',
    arcaneTitle: 'SPATIAL FOLDING · PHASE-THROUGH & AMBUSH WARP',
    shortLabel: 'BLINK',
    slot: 'utility',
    element: 'Astral-Violet',
    castType: '2 CHARGES · FLIGHT WARP',
    manaCostLabel: '10 MANA (+30 ON DODGE)',
    cooldownLabel: '1.1s / CHARGE',
    colorHex: '#c47dff',
    accentHex: '#7ef3ff',
    sigilPalette: 'violet',
    sigilVariant: 'blink',
    stats: {
      power: 35,
      speed: 100,
      control: 99,
      impact: 88,
    },
    summary:
      'Melipat ruang sejauh ~105m menembus monolit padat, menyergap tepat di belakang punggung Boss, dan meninggalkan Astral Afterimage Decoy yang mengecoh proyektil homing musuh.',
    guide: {
      pc: 'TAP X (atau 2 / B) untuk Warp instan SEARAH TERBANGMU (WASD/Space/C) — atau bidik Boss untuk AMBUSH! TAHAN tombol untuk Slow-Mo Portal Beacon 3D. Punya 2 Charge!',
      mobile: 'Arahkan joystick ke arah terbangmu lalu TAP BLINK (punya 2 Charge!), atau TAHAN untuk membidik Portal Beacon dalam slow-mo!',
      mechanics: [
        'FLIGHT-DIRECTION WARP & 2-CHARGE STACK: Warp mengikuti arah terbang/gerakmu (kiri, kanan, mundur, naik, turun) dengan 2 Charge super cepat (1,1 detik/charge)!',
        'PHASE-THROUGH, AMBUSH & SPATIAL PARRY: Menembus dinding monolit Titanic, menyergap punggung Boss, dan gelombang kedatangannya otomatis memusnahkan peluru Boss di sekitar titik mendarat!',
        '5-GHOST AFTERIMAGE DECOY & CHARGE COMBO: Meninggalkan 5 bayangan astral + Decoy yang mengecoh homing Boss, serta TIDAK membatalkan charge Dismantle / Beam!',
      ],
      proTip:
        'Tahan Dismantle sampai hampir penuh, lalu TAP X sambil membidik Boss untuk muncul tepat di punggungnya dan langsung melepas tebasan!',
    },
  },

  boogie_woogie: {
    id: 'boogie_woogie',
    name: 'Boogie Woogie · Fugi Yūgi',
    arcaneTitle: '不義遊戯 · CLAP TRANSPOSITION, TACTICAL PAIR & FEINT',
    shortLabel: 'CLAP',
    slot: 'utility',
    element: 'Cobalt Cursed Energy',
    castType: `${boogie.maxCharges} CHARGES · TAP / HOLD / FEINT`,
    manaCostLabel: `${boogie.manaCost} MANA (0 FEINT · +${boogie.perfectDodgeManaBonus} DODGE)`,
    cooldownLabel: `${boogie.rechargeDuration}s / CHARGE`,
    colorHex: '#3b82ff',
    accentHex: '#d6ecff',
    sigilPalette: 'cyan',
    sigilVariant: 'boogie',
    stats: {
      power: 35,
      speed: 100,
      control: 100,
      impact: 88,
    },
    summary:
      'Teknik tepukan tangan "530.000 IQ" ala Aoi Todo dengan 7 Charge! Menukar posisi secara instan sekaligus membaca konteks duel otomatis (Auto-Counter Rescue, Delivery Clap untuk jurus yang meleset, Trap Zone Pull, pantulan Cursed Pebble ke punggung Boss, Guillotine Batu Runtuh, hingga Mindgame Break lewat Feint Clap!).',
    guide: {
      pc: 'TAP X (atau 2 / B) untuk Smart Clap instan (otomatis memilih Counter / Delivery / Trap / Swap — atau arahkan ke ruang kosong untuk Feint Clap + Cursed Pebble pantul!). TAHAN singkat (0.16s) untuk Slow-Mo Tactical Pair.',
      mobile: 'TAP CLAP (7 Charge!) untuk Smart Transposition atau Feint + Pebble pantul ke punggung Boss. TAHAN CLAP sebentar untuk menukar posisi dua objek berbeda!',
      mechanics: [
        `7 CHARGES + POLYRHYTHM (連拍): Punya ${boogie.maxCharges} Charge cepat (${boogie.rechargeDuration}s/charge)! Menukar variasi entitas berbeda secara beruntun membangun Polyrhythm hingga 4 lapis (+60% kecepatan recharge & memperpanjang disorientasi Boss)!`,
        '530,000 IQ SMART TAP (AUTO-COUNTER, DELIVERY & TRAP): Otomatis menyelamatkanmu lewat Counter Swap saat serangan Boss hampir kena, mengantar panah Fuga / Heavy Orb yang meleset langsung ke leher Boss, serta menarik Boss yang kabur kembali ke dalam Malevolent Shrine / Freeze Time!',
        'CONDITIONING & MINDGAME BREAK (1.45× CRIT): Setelah mengondisikan Boss dengan 2+ pertukaran langsung, picu FEINT CLAP (0 Mana, 0 Charge) untuk menghancurkan seluruh Hex Shield Boss seketika, memberi Flinch berat, dan membuka 1.45× Super Blindspot Crit!',
        'SMART FLANK PEBBLE & MONOLITH GUILLOTINE: Lemparan Cursed Pebble yang memantul di lantai/pilar otomatis melengkung ke titik buta belakang Boss, dan potongan monolit yang ditukar ke atas kepala Boss menghantam turun sebagai Guillotine Crush!',
      ],
      proTip:
        'Kondisikan Boss dengan 2× TAP CLAP beruntun, lalu arahkan sedikit ke samping untuk FEINT CLAP — seluruh Hex Shield Boss langsung pecah oleh 530,000 IQ Mindgame Break, siap disambut Fuga / Cleave 1.45× Crit!',
    },
  },

  rct_domain_amp: {
    id: 'rct_domain_amp',
    name: 'RCT · Domain Amplification',
    arcaneTitle: '反転術式 · 領域展延 — STEAM HEAL, NULLIFY & BLACK FLASH',
    shortLabel: 'RCT·DA',
    slot: 'utility',
    element: 'Cursed Crimson',
    castType: 'TAP HEAL · HOLD AMP → 黒閃',
    manaCostLabel: '16 MANA (+45 ON 黒閃)',
    cooldownLabel: '5.5s CD (3.2s GUARD)',
    colorHex: '#ff2442',
    accentHex: '#ffe9ec',
    sigilPalette: 'crimson',
    sigilVariant: 'rct_amp',
    stats: {
      power: 88,
      speed: 90,
      control: 98,
      impact: 96,
    },
    summary:
      '「反転術式 · 領域展延」 Dua teknik bertahan & pembalikan maut Sukuna: TAP untuk semburan uap Reverse Cursed Technique (+46 HP & bebas knockback) disertai 0.42s jendela parry; TAHAN untuk menyelimuti diri dengan cairan kutukan Domain Amplification yang menetralkan 100% peluru & beam Boss — counter di timing tepat memicu BLACK FLASH (黒閃) & ZONE 120%!',
    guide: {
      pc: 'TAP X (atau 2 / B) untuk RCT Steam Heal (+46 HP & ukemi instan) + 0.42s counter window. TAHAN X untuk membuka selubung Domain Amplification — serap serangan di timing tepat (0.42s pertama atau 3× serap) untuk meledakkan BLACK FLASH (黒閃)!',
      mobile: 'TAP tombol RCT·DA untuk memulihkan HP + uap regenerasi & lepas dari stagger, atau TAHAN tombol saat peluru/beam Boss datang untuk menyerap & membalas dengan BLACK FLASH (黒閃)!',
      mechanics: [
        'REVERSE CURSED TECHNIQUE (反転術式): Semburan uap putih-merah panas memulihkan +34 HP instan + 12 HP over-time (total +46 HP) dan langsung menghentikan knockback/ragdoll!',
        'DOMAIN AMPLIFICATION (領域展延): Selubung cairan kutukan hitam-merah menetralkan 100% proyektil Boss (termasuk Cataclysm Orb & Beam raksasa!) tanpa damage + menyedot +8 Mana per serangan!',
        'BLACK FLASH COUNTER (黒閃) & ZONE 120% (8 DETIK): Parry tepat dalam 0.42s pertama (atau serap 3 serangan) memicu petir hitam-merah 3D yang menyambar balik Boss (135 DMG + Stagger Break), memusnahkan peluru sekitar, +35 HP/+45 Mana, +2 Shrine Dust, & masuk ZONE 120% (+20% Speed, +65% Mana Regen, 1.35× Cooldown, & Overcharge)!',
      ],
      proTip:
        'Saat Boss menembakkan Giant Beam atau Cataclysm Orb, tekan atau tahan X tepat sebelum serangan menyentuhmu — Domain Amplification akan menelannya mentah-mentah lalu membalas dengan BLACK FLASH dan mengaktifkan ZONE 120%!',
    },
  },

  cursed_air_step: {
    id: 'cursed_air_step',
    name: 'Air-Step · Chainsaw',
    arcaneTitle: '空中跳躍 · 解の鎖鋸 — SONIC AIR-HOP BLITZ & MICRO-DISMANTLE GUARD',
    shortLabel: 'AIRSTEP',
    slot: 'utility',
    element: 'Sonic Crimson',
    castType: '3 CHARGES · AIR-HOP & SAW',
    manaCostLabel: '8 MANA (+7 ON SHRED)',
    cooldownLabel: '0.95s / CHARGE',
    colorHex: '#ff3450',
    accentHex: '#fff0f2',
    sigilPalette: 'crimson',
    sigilVariant: 'air_step',
    stats: {
      power: 72,
      speed: 100,
      control: 99,
      impact: 92,
    },
    summary:
      '「空中跳躍 · 解の鎖鋸」 Bukan sekadar dash biasa! 3-Stage Chain Air-Step beruntun (Step I: Sonic Wake Tunnel 215 m/s → Step II: 3 Bilah Dismantle Kipas 235 m/s → Step III: SKY-BREAKER 255 m/s yang melepas X-Cross Dismantle PEMBELAH MONOLIT!) sambil menyalakan Gergaji Dismantle 3D di kedua tangan!',
    guide: {
      pc: 'TAP X (atau 2 / B) beruntun dalam 2.2 detik untuk memicu kombo 3 tahap: Step I (Sonic Wake Tunnel) → Step II (Triple Razor Fan!) → Step III (SKY-BREAKER X-Cross Dismantle Pembelah Monolit!). TAHAN X untuk Chainsaw Overdrive!',
      mobile: 'Ketuk AIRSTEP beruntun untuk eskalasi 3 tahap (Step I → Step II Triple Razor → Step III Sky-Breaker X-Slash!) sambil memutar Gergaji Dismantle di sekeliling tubuh!',
      mechanics: [
        '3-STAGE SKY-BREAKER CHAIN (空中跳躍 → 双空踏 → 天裂空踏): Instant zero-inertia pivot + 4 cincin Sonic Wake Tunnel beruntun! Step II otomatis menembakkan 3 Bilah Dismantle Kipas; Step III melepas Giant X-Cross Dismantle yang MEMBELAH MONOLIT & Boss!',
        'VISIBLE TWIN CHAINSAW GAUNTLETS (解の鎖鋸): Gergaji ratusan sayatan mikro berputar menyala di kedua sisi pandangan (1st-Person) & 3 lapisan orbital (3rd-Person) — mencincang peluru Boss (+7 Mana, +1 Shrine Dust) & menghancurkan pinggiran batu yang terserempet!',
        'DRIVE-BY SHRED BARRAGE & OVERCHARGED CLEAVE: Melesat dekat Boss saat Chainsaw aktif langsung melancarkan 55 DMG Shred Barrage + Stagger, serta membuka 1.65s OVERCHARGED CLEAVE SPIDERWEB!',
      ],
      proTip:
        'Rangkai 3× Air-Step (X → X → X) ke arah Boss di depan deretan monolit: Step I memotong peluru, Step II menghujani 3 bilah kipas, dan Step III SKY-BREAKER langsung membelah Boss sekaligus monolit di belakangnya!',
    },
  },

  malevolent_shrine: {
    id: 'malevolent_shrine',
    name: 'Malevolent Shrine',
    arcaneTitle: '領域展開 · 伏魔御廚子 — OPEN-BARRIER DOMAIN & SURE-HIT STORM',
    shortLabel: 'SHRINE',
    slot: 'utility',
    element: 'Abyssal Blood',
    castType: 'DOMAIN EXPANSION · 14s',
    manaCostLabel: '30 MANA (+140% REGEN)',
    cooldownLabel: '18.0s CD (PER DECK)',
    colorHex: '#ff1430',
    accentHex: '#ffe4e8',
    sigilPalette: 'crimson',
    sigilVariant: 'shrine',
    stats: {
      power: 100,
      speed: 86,
      control: 100,
      impact: 100,
    },
    summary:
      '「領域展開 · 伏魔御廚子」 Membuka Open-Barrier Domain kolosal beradius 260m & membangkitkan Monumen Kuil Iblis ~108m (420 tengkorak, 24 tulang rusuk, 96 taring, tali Shimenawa, 8 gerbang Torii, tanduk 44m, & pusaran langit merah darah)! Selama 14 detik: langsung membabat 14 monolit saat erupsi, mencincang Boss tanpa henti (~158 DPS + Eksekusi ≤18% HP!), melumat seluruh proyektil musuh, dan menyalakan kombo dewa SHRINE → FUGA APOCALYPSE!',
    guide: {
      pc: 'Tekan X (atau 2 / B) untuk memicu ritual 「領域展開 · 伏魔御廚子」 (0.56s) — Monumen Kuil Iblis 108m muncul dari bumi dan melahap radius 260m dalam badai Cleave & Dismantle selama 14 detik!',
      mobile: 'Tap tombol SHRINE untuk membangkitkan Malevolent Shrine 108m dari tanah — melumat seluruh peluru Boss, membelah monolit jadi debu Shibuya, dan mencincang Boss tanpa henti di radius 260m!',
      mechanics: [
        'SHIBUYA CATACLYSM (260m · 14s): Saat erupsi langsung mengiris hingga 14 monolit + 115 DMG Stagger Break! Selama 14 detik: Sure-Hit Blender 38 TRUE DMG tiap 0.24s (~158 DPS) + memperlambat Boss + EKSEKUSI INSTAN jika HP Boss ≤ 18%, memusnahkan SEMUA proyektil musuh, dan meratakan monolit arena tiap 0.32s!',
        'KING’S SUPREME PRESENCE: Di dalam radius 260m Kuil: Regenerasi Mana +140% (2.4×), Cooldown 2.0× lebih cepat, Auto-Heal RCT +8 HP/dtk, Pengurangan Damage -35%, dan Overcharge permanen!',
        'KOMBO DEWA SHIBUYA (SHRINE → FUGA APOCALYPSE): Shrine Dust otomatis penuh 5/5 — melepaskan Fuga · Divine Flame di dalam 260m Shrine memicu SHIBUYA THERMOBARIC APOCALYPSE (Pilar Api 520m+ raksasa, +75% Bonus Boss DMG, & gelombang pembelah monolit)!',
      ],
      proTip:
        'Buka Malevolent Shrine (X) untuk mengunci Boss di dalam blender sayatan 260m, lalu segera lepas Fuga · Divine Flame (E) atau spam World-Cutting Slash dengan Cooldown 2× lebih cepat untuk menghapus Boss dalam hitungan detik!',
    },
  },

  blue_lapse: {
    id: 'blue_lapse',
    name: 'BLUE · LAPSE',
    arcaneTitle: 'Cursed Technique Lapse: Blue',
    shortLabel: 'BLUE',
    slot: 'primary',
    element: 'Limitless · Lapse',
    castType: 'Tap · Anchor / Tap · Sweep',
    manaCostLabel: '16 MP',
    cooldownLabel: '4.2 dtk',
    colorHex: '#2f9dff',
    accentHex: '#d9f8ff',
    sigilPalette: 'cyan',
    sigilVariant: 'blue',
    stats: { power: 58, speed: 72, control: 100, impact: 74 },
    summary:
      'Ciptakan gravitasi negatif: bola biru yang menahan ruang dan menyeret semua yang ada di dekatnya ke satu titik.',
    guide: {
      pc: 'Klik kiri untuk menaruh BLUE di titik bidik. Klik kiri lagi untuk masuk SWEEP, lalu gerakkan kursor 360° selama 3.8 detik.',
      mobile: 'Ketuk FIRE untuk menaruh BLUE. Ketuk FIRE lagi, lalu geser layar untuk menyapu bola ke mana pun.',
      mechanics: [
        'TARIKAN NEGATIF: Bola menarik Boss, proyektil musuh, dan puing dalam radius 54m. Proyektil yang menyentuh inti diserap dan menambah daya tampung (maksimal 14).',
        'SWEEP 360°: Setelah ditanam, ketuk lagi untuk mengendalikan posisi bola. Saat menyapu, bola ikut menyeret target besar yang bersentuhan dan menahan laju mereka.',
        'BUKAN DAMAGE SPELL: BLUE tidak melukai. Nilainya adalah mengunci posisi, membelokkan barrage, dan menyiapkan bahan bakar untuk PURPLE.',
      ],
      proTip:
        'Tanam BLUE di jalur serangan Boss, biarkan proyektilnya tersedot, lalu tembak RED tepat ke inti biru. Jangan buang SWEEP terlalu cepat — durasi penuhnya adalah jendela fusion terbaik.',
    },
  },

  red_reversal: {
    id: 'red_reversal',
    name: 'RED · REVERSAL',
    arcaneTitle: 'Cursed Technique Reversal: Red',
    shortLabel: 'RED',
    slot: 'heavy',
    element: 'Limitless · Reversal',
    castType: 'Tap · Shove / Hold · Launch',
    manaCostLabel: '18–32 MP',
    cooldownLabel: '5.6–9.0 dtk',
    colorHex: '#ff355d',
    accentHex: '#ffd7de',
    sigilPalette: 'crimson',
    sigilVariant: 'red',
    stats: { power: 92, speed: 82, control: 64, impact: 100 },
    summary:
      'Balikkan kutukan menjadi tolakan: bola merah padat yang meledak menjadi gelombang kejut. Tahan untuk meluncurkan musuh jauh melampaui cakrawala.',
    guide: {
      pc: 'Klik kanan / F untuk menembak RED. Tahan hingga cincin penuh, lalu lepaskan untuk tembakan maksimal.',
      mobile: 'Ketuk HEAVY untuk tembakan cepat. Tahan tombol sampai reticle penuh, lalu lepaskan untuk launch besar.',
      mechanics: [
        'TAP · SHOVE: RED meledak dengan knockback 96 dan damage 58. Cukup untuk mematahkan ritme, bukan untuk membunuh.',
        'HOLD · LAUNCH: Charged penuh melepaskan proyektil yang lebih besar, damage 128, dan launch 330 selama 1.85 detik. Ada wind-up 0.36 detik — lawan masih bisa menghindar.',
        'FUSION FUEL: Jika RED masuk ke medan BLUE, keduanya tidak meledak. Mereka berfusi menjadi HOLLOW PURPLE dan menunggu input signature.',
      ],
      proTip:
        'Jangan langsung lepas saat charge penuh. Bidik sedikit di depan gerakan Boss: proyektil RED lurus dan tidak homing, jadi tembakan yang terlalu mepet justru bisa meleset.',
    },
  },

  hollow_purple: {
    id: 'hollow_purple',
    name: 'HOLLOW PURPLE',
    arcaneTitle: 'Hollow Technique: Purple',
    shortLabel: 'PURPLE',
    slot: 'signature',
    element: 'Limitless · Imaginary Mass',
    castType: 'Fusion · Fire',
    manaCostLabel: '46 MP',
    cooldownLabel: '23 dtk',
    colorHex: '#b06bff',
    accentHex: '#ffe6ff',
    sigilPalette: 'violet',
    sigilVariant: 'purple',
    stats: { power: 100, speed: 96, control: 58, impact: 100 },
    summary:
      'Satukan biru dan merah menjadi massa imajiner. Satu koridor ungu yang menghapus materi di jalurnya — menembus dinding, tidak pernah menghapus Boss sehat dalam satu tembakan.',
    guide: {
      pc: 'Tembakkan RED ke dalam BLUE. Saat inti PURPLE menyala, tekan E untuk melepaskan koridor ungu.',
      mobile: 'Taruh BLUE, tembakkan RED ke intinya, lalu ketuk SIGNATURE saat label berubah menjadi FIRE.',
      mechanics: [
        'FUSION: RED yang menyentuh medan BLUE berubah menjadi inti PURPLE. Inti menyala 0.86 detik, lalu menunggu input hingga 7.5 detik. Jika tidak dilepas, inti melepaskan tembakan otomatis ke arah bidik terakhir.',
        'KORIDOR PENGHAPUS: Beam menembus hingga 5 lapis dinding. Dinding yang ditembus mendapat kavitas bulat saat tembakan mengenai permukaan, atau sabit saat hanya menyayat tepinya.',
        'BATAS DAMAGE: 48% max HP Boss dalam satu hit. Damage ini hanya bisa membunuh jika HP Boss sudah di bawah 50%, sehingga tidak pernah menjadi one-shot dari kondisi penuh.',
      ],
      proTip:
        'Fusion tidak butuh jarak dekat. Tanam BLUE di depan, tembak RED dari jauh, lalu biarkan tarikan BLUE yang menangkap RED. Gunakan jeda slow-motion untuk mengarahkan ulang beam sebelum melepas E.',
    },
  },

  starlight_barrage: {
    id: 'starlight_barrage',
    name: 'STARLIGHT BARRAGE',
    arcaneTitle: '星魔法 · 個々の星光',
    shortLabel: 'STAR',
    slot: 'primary',
    element: 'Star Magic · Yuno',
    castType: 'Hold · Cycling Star Beams',
    manaCostLabel: '4 MP / tembakan',
    cooldownLabel: '0.3 dtk',
    colorHex: '#6ecbff',
    accentHex: '#fff6d8',
    sigilPalette: 'gold',
    sigilVariant: 'star',
    stats: { power: 62, speed: 78, control: 84, impact: 52 },
    summary:
      'Empat bintang beton cahaya Yuno melayang sebagai jangkar abadi. Tahan FIRE: bintang-bintang menembakkan beam cahaya satu per satu bergantian, seperti hujan tembakan laser dari konstelasi.',
    guide: {
      pc: 'Tahan klik kiri. Setiap bintang yang hidup menembak bergantian ke bidikanmu — gerakkan kursor untuk menyapu beam antar bintang.',
      mobile: 'Tahan tombol FIRE untuk barrage bintang bergantian. Geser layar saat menahan untuk mengarahkan beam-nya.',
      mechanics: [
        'BINTANG JANGKAR: 9 bintang runcing bercahaya melayang di depanmu sebagai konstelasi hidup. Beam individual keluar dari posisi bintang sungguhan, bukan dari tangan.',
        'BERGANTIAN: Satu bintang menembak tiap 0.3 detik. Jika satu bintang dihancurkan Boss, barrage berlanjut dari bintang yang tersisa — tetapi total output turun.',
        'BINTANG BISA HANCUR: Proyektil & beam Boss yang menyentuh bintang menghancurkannya. Bintang yang pecah tidak langsung beregenerasi (6 detik) — canon weakness Yuno.',
      ],
      proTip:
        'Posisikan konstelasi dengan menggerakkan bidikan: bintang-bintang mengikuti titik bidikmu. Tembak dari sudut berbeda agar beam yang bergantian menyulitkan Boss membaca arah datangnya.',
    },
  },

  quartile_hasta: {
    id: 'quartile_hasta',
    name: 'QUARTILE HASTA',
    arcaneTitle: '四天・星槍',
    shortLabel: 'HASTA',
    slot: 'heavy',
    element: 'Star Magic · Quartile',
    castType: 'Hold · Charge / Release · Converge',
    manaCostLabel: '24–34 MP',
    cooldownLabel: '5.2–7.0 dtk',
    colorHex: '#6ecbff',
    accentHex: '#fff6d8',
    sigilPalette: 'gold',
    sigilVariant: 'star',
    stats: { power: 88, speed: 74, control: 80, impact: 92 },
    summary:
      '星槍: sembilan bintang berkonstelasi — enam terdekat menyatukan cahayanya menjadi satu badai beam menusuk ke satu titik. Hasta adalah bahasa Latin untuk “tombak”.',
    guide: {
      pc: 'Tahan klik kanan / F untuk mengisi konvergensi — garis cahaya dari 6 bintang terdekatmu menuju titik bidikmu. Lepaskan untuk meledakkan keenam beam sekaligus.',
      mobile: 'Tahan HEAVY sampai reticle penuh, lalu lepas. Tap singkat tetap menembak dengan daya lebih kecil.',
      mechanics: [
        'KONVERGENSI BINTANG: Enam bintang terdekat menembak serentak ke titik bidik; sisanya siaga di reserve. Charge penuh = keenam beam menghantam satu titik dengan damage total terbesar.',
        'GARIS BIDIK: Saat mengisi, beam cahaya tipis menghubungkan bintang ke titik konvergensi — pembaca serangan jelas, jadi bidiklah dengan teliti sebelum lepas.',
        'JUMLAH BINTANG HIDUP: Beam hanya keluar dari bintang yang hidup. Bintang yang hancur mengurangi jumlah beam sampai ia beregenerasi.',
      ],
      proTip:
        'Bidik titik di dada Boss, bukan tepi tubuhnya: beam-beam itu menyatu di titik bidik, jadi satu meleset pun tetap mengenai jika titiknya di inti.',
    },
  },

  quintile_atrum_hasta: {
    id: 'quintile_atrum_hasta',
    name: 'QUINTILE ATRUM HASTA',
    arcaneTitle: '五天・黒槍',
    shortLabel: 'A.HASTA',
    slot: 'heavy',
    element: 'Star Magic · Anti Magic',
    castType: 'Hold · Charge / Release · Converge',
    manaCostLabel: '28–38 MP',
    cooldownLabel: '7.5–9.5 dtk',
    colorHex: '#8b6cff',
    accentHex: '#d9ccff',
    sigilPalette: 'violet',
    sigilVariant: 'star_atrum',
    stats: { power: 96, speed: 78, control: 78, impact: 98 },
    summary:
      '五天・黒槍: varian Anti Magic dengan satu bintang hitam. Cahaya hitam bintang Anti Magic milik Asta menyatu dengan beam azure menjadi badai kehampaan raksasa.',
    guide: {
      pc: 'Tahan klik kanan / F untuk mengisi. Bintang hitam bergabung ke konstelasi. Lepaskan untuk enam beam azure + satu beam hitam yang konvergen.',
      mobile: 'Tahan HEAVY hingga penuh lalu lepas — tujuh beam menembak serentak ke titik bidik.',
      mechanics: [
        'BINTANG KELIMA: Bintang hitam Anti Magic muncul di puncak konstelasi. Wajib hidup — jika hancur, varian ini tidak bisa dilepas sampai ia beregenerasi (8.5 detik).',
        'CAHAYA HITAM: Lima beam hitam dengan damage & radius lebih besar dari Quartile Hasta, ditukar cooldown lebih panjang.',
        'ANTI MAGIC: Beam hitam menelan sihir di jalurnya — bukan sekadar damage, ia adalah versi “pembatal” dari Hasta biasa.',
      ],
      proTip:
        'Jaga bintang hitam tetap hidup: jangan biarkan konstelasi berada di jalur barrage Boss saat mengisi daya. Lepaskan dari posisi aman dengan bidikan terkunci ke Boss.',
    },
  },

  quartile_flagellum: {
    id: 'quartile_flagellum',
    name: 'QUARTILE FLAGELLUM',
    arcaneTitle: '四天・星鞭',
    shortLabel: 'FLAGEL',
    slot: 'signature',
    element: 'Star Magic · Quartile',
    castType: 'Hold to Charge · Starlight Lashes',
    manaCostLabel: '13 MP / Lilitan',
    cooldownLabel: '6.5 dtk',
    colorHex: '#6ecbff',
    accentHex: '#fff6d8',
    sigilPalette: 'cyan',
    sigilVariant: 'star_whip',
    stats: { power: 84, speed: 92, control: 76, impact: 88 },
    summary:
      '四天・星鞭: setiap bintang Yuno adalah cambuknya sendiri. Tahan SIGNATURE untuk memanggil lilitan cahaya dari konstelasi — cambuk melilit spiral mengelilingi Boss, mengencang, lalu menyentak (snap). Flagellum = Latin untuk “cambuk”.',
    guide: {
      pc: 'TAHAN E / 3 untuk mengisi daya: bintang-bintang hidupmu melesat dan melilitkan satu lilitan cahaya per bintang mengelilingi Boss. LEPAS untuk mengencangkan jeratan & menyentak. Charge penuh = 6 lilitan. TEKAN E / 3 LAGI saat jeratan melilit untuk SNAP DINI.',
      mobile: 'TAHAN SIGNATURE: semua bintang melilitkan cambuknya ke Boss; lepas untuk mengencangkan & menyentak.',
      mechanics: [
        'SATU BINTANG, SATU CAMBUK: Jumlah lilitan = jumlah bintang azure yang hidup (maks 6). Satu bintang hancur = satu cambuk hilang — jaga konstelasi tetap utuh.',
        'LILITAN & SENTAKAN: Setelah melilit, jeratan mengencang dengan damage per lilitan, lalu SNAP memberi damage bonus bila ≥3 lilitan mendarat.',
        'SNAP DINI: Tekan SIGNATURE lagi saat jeratan masih melilit — semua lilitan menggigit sekarang juga dan pin lebih cepat mendarat. Cepat, tapi kamu kehilangan potensi tarikan.',
        'TARIKAN: Bergerak cepat saat jeratan melilit menarik noose lebih kencang — damage sentakan bonus dan pin lebih lama. Boss yang meronta cepat juga membuat lilitan ganjil tergelincir.',
        'PIN PENUH: Charge ≥75% (4 lilitan) mengunci Boss 1,6 detik — tidak bisa menyerang sama sekali. Jendela gratis untuk Hasta penuh atau kabur.',
      ],
      proTip:
        'Charge sampai 4 lilitan, pin Boss, lalu tembakkan Hasta penuh ke muka yang terkunci. Bintang yang sedang mencambuk ikut tertarik mendekat — jangan biarkan mereka di jalur beam saat melilit.',
    },
  },

  quintile_atrum_flagellum: {
    id: 'quintile_atrum_flagellum',
    name: 'QUINTILE ATRUM FLAGELLUM',
    arcaneTitle: '五天・黒鞭',
    shortLabel: 'A.FLAGEL',
    slot: 'signature',
    element: 'Star Magic · Anti Magic',
    castType: 'Hold to Charge · Starlight Lashes',
    manaCostLabel: '13–18 MP / Lilitan',
    cooldownLabel: '8.5 dtk',
    colorHex: '#8b6cff',
    accentHex: '#d9ccff',
    sigilPalette: 'violet',
    sigilVariant: 'star_atrum',
    stats: { power: 95, speed: 94, control: 74, impact: 96 },
    summary:
      '五天・黒鞭: bintang hitam ikut melilit terakhir — cambuk ungu Anti Magic selalu menjadi lilitan terkeras, lalu seluruh jeratan menyentak sekaligus.',
    guide: {
      pc: 'TAHAN E / 3: bintang-bintang terdekatmu (6 azure + bintang hitam) melilitkan cambuknya mengelilingi Boss. Lepas untuk jeratan + snap pamungkas.',
      mobile: 'TAHAN SIGNATURE: tujuh cambuk bintang melilit & menyentak Boss.',
      mechanics: [
        'LILITAN HITAM TERAKHIR: Bintang hitam selalu mencambuk terakhir dengan damage & stagger terbesar — varian ini butuh bintang hitam hidup.',
        'SNAP DINI: Tekan SIGNATURE lagi di tengah lilitan untuk sentakan seketika + pin yang lebih cepat — tempo eksekusi tanpa menunggu jeratan selesai.',
        'SNAP ANTI MAGIC: Bonus sentakan & pin lebih kuat dari Quartile; cocok menembus perlindungan Boss yang sedang aktif.',
        'PIN PENUH: 4+ lilitan mengunci Boss total — damage eksekusi selama pin tidak diganggu sama sekali.',
      ],
      proTip:
        'Urutan mematikan: pin dengan Atrum Flagellum charge penuh → Conjunction ke belakang Boss → Atrum Hasta dari jarak nol. Tiga slot, satu eksekusi.',
    },
  },

  star_conjunction: {
    id: 'star_conjunction',
    name: 'CONJUNCTION',
    arcaneTitle: '星魔法 · 結合',
    shortLabel: 'CONJUNC',
    slot: 'utility',
    element: 'Star Magic · Supplementary',
    castType: 'Hold to Draw · Beacon Star Teleport',
    manaCostLabel: '14 MP',
    cooldownLabel: '2.4 dtk',
    colorHex: '#6ecbff',
    accentHex: '#d8f4ff',
    sigilPalette: 'cyan',
    sigilVariant: 'star_conjunction',
    stats: { power: 40, speed: 100, control: 88, impact: 44 },
    summary:
      'Yuno mengangkat dua jari dan menggambar lingkaran — lalu satu bintangnya MELUNCUR ke titik yang kamu tunjuk (belakang musuh, depan musuh, di mana saja), menandainya, dan Yuno muncul di bawah bintang itu. Di HEAN: tahan Utility untuk menggambar lingkaran & menentukan titik tujuan, lepas untuk menerbangkan bintang beacon lalu teleport ke bawahnya.',
    guide: {
      pc: 'TAHAN X / 2 / B untuk menggambar lingkaran: geser bidik untuk memilih bintang pengantar sekaligus titik tujuannya, lalu LEPAS untuk menerbangkan bintang itu — kamu muncul di bawahnya saat mendarat.',
      mobile: 'Tahan tombol UTILITY untuk menggambar lingkaran dan mengarahkan titik tujuan, lalu lepas untuk menerbangkan bintang beacon dan berpindah ke bawahnya.',
      mechanics: [
        'BINTANG TERBANG DULU: Bintang pilihanmu meluncur sebagai beacon ke titik bidik (belakang Boss, samping Boss, titik jauh mana pun) — jejak cahayanya terlihat jelas — lalu kamu muncul tepat di bawahnya begitu mendarat.',
        'BEACON ANCHOR: Bintang yang mendarat bertahan ~2,5 detik sebagai portal dua arah. Conjunction berantai bisa kembali ke titik yang sama dengan murah — tinggalkan bintang di belakang Boss, serang, lalu pulang kapan saja.',
        'CHAIN KONJUNGSI: Cast berantai dalam 1,4 detik mengabaikan cooldown, menggambar 2× lebih cepat, dan mana 40% lebih murah — counter ×2, ×3, dst. untuk tarian udara antar-bintang.',
        'BEBAS DARI JEBAKAN: Kedatangan membatalkan launch & menangkis proyektil di titik tujuan. Tapi hati-hati: bintang yang sedang terbang bisa DITembak jatuh Boss — dan ritualmu gagal!',
      ],
      proTip:
        'Bidik titik DI BELAKANG Boss, lepas Conjunction, dan kamu muncul di punggungnya untuk Flagellum jarak dekat. Scutum aktif akan runtuh bila salah satu bintangnya pergi jadi beacon — pilih momennya!',
    },
  },
};

/** Catalog order is derived once, so adding a spell cannot desynchronize the list. */
export const SPELL_LIST: SpellDefinition[] = SPELL_ORDER.map(id => SPELL_CATALOG[id]);

export const SPELLS_BY_SLOT: Record<SpellSlot, readonly SpellDefinition[]> = {
  primary: SPELL_LIST.filter(spell => spell.slot === 'primary'),
  heavy: SPELL_LIST.filter(spell => spell.slot === 'heavy'),
  signature: SPELL_LIST.filter(spell => spell.slot === 'signature'),
  utility: SPELL_LIST.filter(spell => spell.slot === 'utility'),
};

export function getSpellsForSlot(slot: SpellSlot): readonly SpellDefinition[] {
  return SPELLS_BY_SLOT[slot];
}

export function createDefaultDecks(): Record<DeckId, GrimoireDeck> {
  return {
    A: {
      id: 'A',
      name: 'DECK A · AETHER',
      subtitle: 'Loadout Aether · 4 slot sihir',
      accentHex: '#5eeeff',
      sigilPalette: 'cyan',
      slots: {
        primary: 'zoltraak_rapid',
        heavy: 'giant_zoltraak_beam',
        signature: 'homing_zoltraak_barrage',
        utility: 'arcane_blink',
      },
    },
    B: {
      id: 'B',
      name: 'DECK B · SHRINE',
      subtitle: 'Cleave + Dismantle + WCS + Malevolent Shrine (Fuga/Air-Step/RCT di Grimoire)',
      accentHex: '#ff5248',
      sigilPalette: 'violet',
      slots: {
        primary: 'cleave',
        heavy: 'dismantle',
        signature: 'world_cutting_slash',
        utility: 'malevolent_shrine',
      },
    },
    C: {
      id: 'C',
      name: 'DECK C · LIMITLESS',
      subtitle: 'Mata Enam · Blue Lapse + Red Reversal + Hollow Purple (Gojo Satoru)',
      accentHex: '#a78bfa',
      sigilPalette: 'violet',
      slots: {
        primary: 'blue_lapse',
        heavy: 'red_reversal',
        signature: 'hollow_purple',
        utility: 'arcane_blink',
      },
    },
    D: {
      id: 'D',
      name: 'DECK D · YUNO — STAR MAGIC',
      subtitle: 'Hoshi Mahō · Starlight Barrage + Quartile Hasta/Flagellum + Conjunction',
      accentHex: '#6ecbff',
      sigilPalette: 'cyan',
      slots: {
        primary: 'starlight_barrage',
        heavy: 'quartile_hasta',
        signature: 'quartile_flagellum',
        utility: 'star_conjunction',
      },
    },
  };
}

/**
 * Generates crisp procedural SVG Arcane Sigils tailored to each spell's identity!
 */
export function renderSpellSigilSvg(
  variant: SpellDefinition['sigilVariant'] | 'empty',
  colorHex: string,
  accentHex = '#ffffff'
): string {
  if (variant === 'empty') {
    return `<svg viewBox="0 0 100 100" class="grimoire-sigil-svg empty" aria-hidden="true">
      <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(160,185,220,0.28)" stroke-width="1.5" stroke-dasharray="5 6"/>
      <circle cx="50" cy="50" r="24" fill="none" stroke="rgba(160,185,220,0.2)" stroke-width="1.2"/>
      <line x1="36" y1="50" x2="64" y2="50" stroke="rgba(160,185,220,0.32)" stroke-width="1.5"/>
      <line x1="50" y1="36" x2="50" y2="64" stroke="rgba(160,185,220,0.32)" stroke-width="1.5"/>
    </svg>`;
  }

  if (variant === 'speech') {
    return `<svg viewBox="0 0 100 100" class="grimoire-sigil-svg" aria-hidden="true">
      <circle cx="50" cy="50" r="44" fill="#100a20" stroke="${colorHex}" stroke-width="1.5"/>
      <circle cx="50" cy="50" r="39.5" fill="none" stroke="${colorHex}" stroke-dasharray="1 5" opacity=".65"/>
      <path d="M12 43L23 44 29 32 35 54 44 26 50 70 56 26 65 54 71 32 77 44 88 43" fill="none" stroke="${accentHex}" stroke-width="1.7" stroke-linejoin="round"/>
      <path d="M23 58Q50 79 77 58 M30 58L38 66 39 57 M70 58L62 66 61 57 M19 42Q50 11 81 42" fill="none" stroke="${colorHex}" stroke-width="2"/>
      <path d="M50 11l2.4 3.8-2.4 3.8-2.4-3.8z M50 81l2.4 3.8-2.4 3.8-2.4-3.8z" fill="${accentHex}"/>
    </svg>`;
  }

  if (variant === 'ea') {
    return `<svg viewBox="0 0 100 100" class="grimoire-sigil-svg" aria-hidden="true">
      <circle cx="50" cy="50" r="44" fill="#1a0717" stroke="${colorHex}" stroke-width="1.8"/>
      <path d="M16 41 Q36 9 72 24 T73 60 M84 57 Q65 92 29 78 T30 42" fill="none" stroke="${colorHex}" stroke-width="2"/>
      <path d="M12 54 Q39 32 65 45 M88 43 Q64 68 37 55" fill="none" stroke="${accentHex}" stroke-width="1" opacity=".65"/>
      <g transform="rotate(24 50 50)">
        <path d="M46 19 Q50 12 54 19 V61 H46 Z" fill="#211722" stroke="${accentHex}" stroke-width="1.8"/>
        <path d="M47 22 L53 25 L47 30 M53 35 L47 39 L53 44 M47 49 L53 53 L47 58 M46 32 H54 M46 46 H54"
          fill="none" stroke="${colorHex}" stroke-width="2"/>
        <path d="M37 60 L44 63 H56 L64 59 L57 69 L53 71 V83 H47 V71 L42 68 Z" fill="${accentHex}"/>
        <path d="M42 64 L50 67 L58 64 L52 70 H48 Z" fill="#204883"/>
      </g>
    </svg>`;
  }

  if (variant === 'lance') {
    return `<svg viewBox="0 0 100 100" class="grimoire-sigil-svg" aria-hidden="true">
      <circle cx="50" cy="50" r="45" fill="none" stroke="${colorHex}" stroke-width="1.8" opacity="0.9"/>
      <circle cx="50" cy="50" r="37" fill="none" stroke="${accentHex}" stroke-width="1" stroke-dasharray="4 4" opacity="0.7"/>
      <polygon points="50,10 61,40 90,50 61,60 50,90 39,60 10,50 39,40" fill="none" stroke="${colorHex}" stroke-width="1.6" opacity="0.88"/>
      <polygon points="50,21 71,50 50,79 29,50" fill="none" stroke="${accentHex}" stroke-width="1.4" opacity="0.95"/>
      <circle cx="50" cy="50" r="7" fill="${accentHex}" opacity="0.85"/>
    </svg>`;
  }

  if (variant === 'gate') {
    return `<svg viewBox="0 0 100 100" class="grimoire-sigil-svg" aria-hidden="true">
      <!-- Golden Treasury: opened spatial gate with layered concentric apertures -->
      <circle cx="50" cy="50" r="44" fill="rgba(95,54,7,0.28)" stroke="${colorHex}" stroke-width="2.2"/>
      <circle cx="50" cy="50" r="37" fill="none" stroke="${accentHex}" stroke-width="1.2" stroke-dasharray="2 3"/>
      <circle cx="50" cy="50" r="29" fill="none" stroke="${colorHex}" stroke-width="1.8"/>
      <ellipse cx="50" cy="50" rx="19" ry="33" fill="none" stroke="${accentHex}" stroke-width="1.5" transform="rotate(35 50 50)"/>
      <ellipse cx="50" cy="50" rx="19" ry="33" fill="none" stroke="${colorHex}" stroke-width="1.5" transform="rotate(-35 50 50)"/>
      <!-- One jeweled royal relic framed by its Gate -->
      <path d="M50 13 L56 38 L53 47 L50 44 L47 47 L44 38 Z" fill="${accentHex}" stroke="${colorHex}" stroke-width="1.2"/>
      <path d="M39 49 Q50 45 61 49 L57 54 Q50 51 43 54 Z" fill="${colorHex}" stroke="${accentHex}" stroke-width="1.1"/>
      <path d="M47 54 L53 54 L52 73 L50 82 L48 73 Z" fill="${colorHex}" stroke="${accentHex}" stroke-width="0.9"/>
      <circle cx="50" cy="50" r="5.5" fill="#fff7d1" stroke="${colorHex}" stroke-width="1.5"/>
      <circle cx="50" cy="50" r="3.1" fill="#ff5b4a" stroke="${accentHex}" stroke-width="0.9"/>
      <circle cx="50" cy="7" r="2.4" fill="${accentHex}"/>
      <circle cx="13" cy="50" r="2.4" fill="${accentHex}"/>
      <circle cx="87" cy="50" r="2.4" fill="${accentHex}"/>
    </svg>`;
  }

  if (variant === 'deluge') {
    return `<svg viewBox="0 0 100 100" class="grimoire-sigil-svg" aria-hidden="true">
      <path d="M7 57 Q12 17 50 8 Q88 17 93 57 M15 60 Q20 28 50 20 Q80 28 85 60" fill="none" stroke="${colorHex}" stroke-width="1.2" stroke-dasharray="2 4"/>
      <g fill="#35200e" stroke="${colorHex}" stroke-width="2">
        <circle cx="16" cy="50" r="7"/><circle cx="29" cy="32" r="9"/><circle cx="50" cy="38" r="17"/>
        <circle cx="71" cy="32" r="9"/><circle cx="84" cy="50" r="7"/>
        <circle cx="50" cy="38" r="11" fill="none" stroke="${accentHex}" stroke-dasharray="2 2"/>
      </g>
      <path d="M16 54l16 32 M29 38l13 39 M71 38l-13 39 M84 54L68 86" fill="none" stroke="${accentHex}" stroke-width="1.5"/>
      <path d="M50 90l-4-10 2-27-8-2 8-3v-8h4v8l8 3-8 2 2 27Z" fill="${accentHex}" stroke="${colorHex}" stroke-width="1.1"/>
      <circle cx="50" cy="51" r="2" fill="#e56843"/>
    </svg>`;
  }

  if (variant === 'cleave') {
    return `<svg viewBox="0 0 100 100" class="grimoire-sigil-svg" aria-hidden="true">
      <circle cx="50" cy="50" r="44" fill="none" stroke="${colorHex}" stroke-width="1.7" stroke-dasharray="10 4"/>
      <!-- 3x3 Cross-Grid Spiderweb Lattice -->
      <line x1="20" y1="34" x2="80" y2="34" stroke="${colorHex}" stroke-width="1.7"/>
      <line x1="20" y1="50" x2="80" y2="50" stroke="#ffffff" stroke-width="1.9"/>
      <line x1="20" y1="66" x2="80" y2="66" stroke="${colorHex}" stroke-width="1.7"/>
      <line x1="34" y1="20" x2="34" y2="80" stroke="${colorHex}" stroke-width="1.7"/>
      <line x1="50" y1="20" x2="50" y2="80" stroke="#ffffff" stroke-width="1.9"/>
      <line x1="66" y1="20" x2="66" y2="80" stroke="${colorHex}" stroke-width="1.7"/>
      <!-- Diagonal Spiderweb Sever Lines -->
      <line x1="14" y1="14" x2="86" y2="86" stroke="${accentHex}" stroke-width="1.4" opacity="0.9"/>
      <line x1="86" y1="14" x2="14" y2="86" stroke="${accentHex}" stroke-width="1.4" opacity="0.9"/>
      <polygon points="50,24 76,50 50,76 24,50" fill="none" stroke="#ffffff" stroke-width="1.2" opacity="0.78"/>
      <circle cx="50" cy="50" r="4.8" fill="#ffffff"/>
    </svg>`;
  }

  if (variant === 'beam') {
    return `<svg viewBox="0 0 100 100" class="grimoire-sigil-svg" aria-hidden="true">
      <circle cx="50" cy="50" r="46" fill="none" stroke="${colorHex}" stroke-width="2.2"/>
      <circle cx="50" cy="50" r="38" fill="none" stroke="${accentHex}" stroke-width="1.2" stroke-dasharray="7 3"/>
      <circle cx="50" cy="50" r="24" fill="none" stroke="${colorHex}" stroke-width="1.8"/>
      <polygon points="50,6 88,72 12,72" fill="none" stroke="${colorHex}" stroke-width="1.5" opacity="0.9"/>
      <polygon points="50,94 12,28 88,28" fill="none" stroke="${accentHex}" stroke-width="1.5" opacity="0.9"/>
      <circle cx="50" cy="50" r="10" fill="${colorHex}" opacity="0.9"/>
      <circle cx="50" cy="50" r="5" fill="#ffffff"/>
    </svg>`;
  }

  if (variant === 'dismantle') {
    return `<svg viewBox="0 0 100 100" class="grimoire-sigil-svg" aria-hidden="true">
      <circle cx="50" cy="50" r="44" fill="none" stroke="${colorHex}" stroke-width="1.8" stroke-dasharray="18 5 4 5"/>
      <circle cx="50" cy="50" r="28" fill="none" stroke="${accentHex}" stroke-width="1.3" opacity="0.85"/>
      <!-- Primary world-slicing severance blade -->
      <polygon points="4,52 44,47 50,41 56,47 96,48 56,53 50,59 44,53" fill="${colorHex}" opacity="0.9"/>
      <line x1="6" y1="50" x2="94" y2="50" stroke="#ffffff" stroke-width="2.2"/>
      <!-- Secondary diagonal cleave lines -->
      <line x1="22" y1="22" x2="78" y2="78" stroke="${accentHex}" stroke-width="1.3" opacity="0.82"/>
      <line x1="78" y1="22" x2="22" y2="78" stroke="${colorHex}" stroke-width="1.3" opacity="0.82"/>
      <circle cx="50" cy="50" r="4.5" fill="#ffffff"/>
    </svg>`;
  }

  if (variant === 'enkidu') {
    return `<svg viewBox="0 0 100 100" class="grimoire-sigil-svg" aria-hidden="true">
      <circle cx="50" cy="50" r="44" fill="none" stroke="${colorHex}" stroke-width="1.6" stroke-dasharray="21 7 3 7"/>
      <circle cx="50" cy="50" r="37" fill="none" stroke="${accentHex}" stroke-width="1" opacity=".63"/>
      <g transform="rotate(-42 50 50)" stroke-linejoin="round">
        <rect x="13" y="43" width="30" height="14" rx="5.3" fill="none" stroke="${colorHex}" stroke-width="3.5"/>
        <rect x="37" y="43" width="29" height="14" rx="5.3" fill="none" stroke="${colorHex}" stroke-width="3.5"/>
        <path d="M29 50h21m9 0h17" stroke="${accentHex}" stroke-width="4.3" stroke-linecap="round"/>
        <path d="m75 50-4-7 20 7-20 7z" fill="${colorHex}" stroke="${accentHex}" stroke-width="1.2"/>
      </g>
      <path d="M50 12v12m-6-6h12M50 76v12m-6-6h12" stroke="${accentHex}" stroke-width="1.4" opacity=".86"/>
    </svg>`;
  }

  if (variant === 'barrage') {
    return `<svg viewBox="0 0 100 100" class="grimoire-sigil-svg" aria-hidden="true">
      <circle cx="50" cy="50" r="44" fill="none" stroke="${colorHex}" stroke-width="1.6" stroke-dasharray="10 4"/>
      <circle cx="50" cy="50" r="30" fill="none" stroke="${accentHex}" stroke-width="1.4"/>
      <rect x="23" y="23" width="54" height="54" fill="none" stroke="${colorHex}" stroke-width="1.3" opacity="0.85"/>
      <rect x="23" y="23" width="54" height="54" transform="rotate(45 50 50)" fill="none" stroke="${accentHex}" stroke-width="1.3" opacity="0.85"/>
      <circle cx="50" cy="11" r="3.4" fill="${colorHex}"/>
      <circle cx="89" cy="50" r="3.4" fill="${colorHex}"/>
      <circle cx="50" cy="89" r="3.4" fill="${colorHex}"/>
      <circle cx="11" cy="50" r="3.4" fill="${colorHex}"/>
      <circle cx="77" cy="23" r="2.8" fill="${accentHex}"/>
      <circle cx="77" cy="77" r="2.8" fill="${accentHex}"/>
      <circle cx="23" cy="77" r="2.8" fill="${accentHex}"/>
      <circle cx="23" cy="23" r="2.8" fill="${accentHex}"/>
      <circle cx="50" cy="50" r="6" fill="#ffffff" opacity="0.9"/>
    </svg>`;
  }

  if (variant === 'fuga') {
    return `<svg viewBox="0 0 100 100" class="grimoire-sigil-svg" aria-hidden="true">
      <circle cx="50" cy="50" r="45" fill="none" stroke="${colorHex}" stroke-width="1.8" stroke-dasharray="14 4"/>
      <!-- Hexagonal Furnace Open Seal -->
      <polygon points="50,18 78,34 78,66 50,82 22,66 22,34" fill="none" stroke="${accentHex}" stroke-width="1.2" opacity="0.72"/>
      <!-- Pure Direct-Forged Divine Flame Arrow (NO bow!) -->
      <line x1="12" y1="50" x2="84" y2="50" stroke="${colorHex}" stroke-width="5.2" opacity="0.55" stroke-linecap="round"/>
      <line x1="14" y1="50" x2="86" y2="50" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round"/>
      <!-- Swept Flame Fletching Tail -->
      <polyline points="28,38 14,50 28,62" fill="none" stroke="${colorHex}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- 4-Winged Broadhead Flame Spearhead -->
      <polygon points="94,50 70,37 76,50 70,63" fill="${colorHex}"/>
      <polygon points="91,50 75,43 78,50 75,57" fill="#ffffff"/>
      <!-- Open Furnace Core Orb -->
      <circle cx="48" cy="50" r="7.5" fill="${colorHex}" opacity="0.88"/>
      <circle cx="48" cy="50" r="4" fill="#ffffff"/>
    </svg>`;
  }

  if (variant === 'wcs') {
    return `<svg viewBox="0 0 100 100" class="grimoire-sigil-svg" aria-hidden="true">
      <!-- Severed upper half of the world circle (shifted up-left) -->
      <path d="M 12 64 A 42 42 0 0 1 78 14" fill="none" stroke="${colorHex}" stroke-width="2.1"/>
      <path d="M 22 58 A 28 28 0 0 1 68 22" fill="none" stroke="${accentHex}" stroke-width="1.2" opacity="0.8"/>
      <!-- Severed lower half of the world circle (shifted down-right) -->
      <path d="M 88 36 A 42 42 0 0 1 22 86" fill="none" stroke="${colorHex}" stroke-width="2.1"/>
      <path d="M 78 42 A 28 28 0 0 1 32 78" fill="none" stroke="${accentHex}" stroke-width="1.2" opacity="0.8"/>
      <!-- Twin Meteors flanking the spatial tear -->
      <circle cx="32" cy="28" r="4.5" fill="#09050e" stroke="${accentHex}" stroke-width="1.8"/>
      <circle cx="68" cy="72" r="4.5" fill="#09050e" stroke="${colorHex}" stroke-width="1.8"/>
      <!-- Pitch-black Void Seam + Blazing Razor World-Cutting Slash -->
      <polygon points="4,76 48,43 96,14 96,24 52,57 4,86" fill="#07030a" stroke="${colorHex}" stroke-width="1.4"/>
      <line x1="2" y1="81" x2="98" y2="19" stroke="#ffffff" stroke-width="2.6"/>
    </svg>`;
  }

  if (variant === 'rct_amp') {
    return `<svg viewBox="0 0 100 100" class="grimoire-sigil-svg" aria-hidden="true">
      <!-- Outer Domain Amplification Obsidian-Crimson Ring -->
      <circle cx="50" cy="50" r="44" fill="none" stroke="${colorHex}" stroke-width="2.1" stroke-dasharray="16 5"/>
      <circle cx="50" cy="50" r="33" fill="rgba(14,3,10,0.72)" stroke="${colorHex}" stroke-width="1.6"/>
      <!-- 4 Jagged Black Flash Spatial Lightning Forks -->
      <polyline points="50,6 45,20 53,26 48,36" fill="none" stroke="${colorHex}" stroke-width="2.6" stroke-linejoin="round"/>
      <polyline points="50,94 55,80 47,74 52,64" fill="none" stroke="${colorHex}" stroke-width="2.6" stroke-linejoin="round"/>
      <polyline points="6,50 20,45 26,53 36,48" fill="none" stroke="${colorHex}" stroke-width="2.6" stroke-linejoin="round"/>
      <polyline points="94,50 80,55 74,47 64,52" fill="none" stroke="${colorHex}" stroke-width="2.6" stroke-linejoin="round"/>
      <!-- Inner Pitch-Black Lightning Core Overlays -->
      <polyline points="50,8 46,20 52,26 49,35" fill="none" stroke="#080208" stroke-width="1.1"/>
      <polyline points="50,92 54,80 48,74 51,65" fill="none" stroke="#080208" stroke-width="1.1"/>
      <!-- White-Hot Positive RCT Cross Star in Center -->
      <polygon points="50,28 55,45 72,50 55,55 50,72 45,55 28,50 45,45" fill="${accentHex}" stroke="${colorHex}" stroke-width="1.1"/>
      <circle cx="50" cy="50" r="5" fill="#ffffff"/>
    </svg>`;
  }

  if (variant === 'air_step') {
    return `<svg viewBox="0 0 100 100" class="grimoire-sigil-svg" aria-hidden="true">
      <!-- Outer Dismantle Chainsaw Sawtooth Orbit Ring -->
      <circle cx="50" cy="50" r="44" fill="none" stroke="${colorHex}" stroke-width="2.0" stroke-dasharray="9 4"/>
      <polygon points="50,6 55,15 68,10 66,21 80,22 73,32 88,38 78,46 92,55 80,60 88,73 74,73 76,87 63,81 58,94 49,85 40,94 37,81 24,87 26,73 12,73 20,60 8,55 22,46 12,38 27,32 20,22 34,21 32,10 45,15" fill="none" stroke="${colorHex}" stroke-width="1.35" opacity="0.82"/>
      <!-- Double Sonic Air-Foothold Shock Rings -->
      <ellipse cx="34" cy="68" rx="18" ry="8" transform="rotate(-38 34 68)" fill="none" stroke="${accentHex}" stroke-width="1.8" opacity="0.9"/>
      <ellipse cx="42" cy="60" rx="13" ry="5.5" transform="rotate(-38 42 60)" fill="none" stroke="${colorHex}" stroke-width="1.5"/>
      <!-- Supersonic Blitz Spear Vector cutting diagonally across the saw ring -->
      <line x1="20" y1="80" x2="78" y2="22" stroke="${colorHex}" stroke-width="5.2" opacity="0.55" stroke-linecap="round"/>
      <line x1="22" y1="78" x2="80" y2="20" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round"/>
      <polygon points="86,14 63,22 73,27 78,37" fill="${colorHex}"/>
      <polygon points="84,16 68,23 74,26 77,32" fill="#ffffff"/>
    </svg>`;
  }

  if (variant === 'shrine') {
    return `<svg viewBox="0 0 100 100" class="grimoire-sigil-svg" aria-hidden="true">
      <!-- Open-Barrier 200m Domain Outer Ring -->
      <circle cx="50" cy="50" r="46" fill="rgba(22,3,8,0.65)" stroke="${colorHex}" stroke-width="2.0" stroke-dasharray="14 4"/>
      <!-- Sweeping Demon Horns crowning the Shrine -->
      <path d="M 38 24 Q 24 14 18 6" fill="none" stroke="${accentHex}" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M 62 24 Q 76 14 82 6" fill="none" stroke="${accentHex}" stroke-width="2.4" stroke-linecap="round"/>
      <!-- Double-Tier Swept Pagoda Roof (upturned eaves!) -->
      <path d="M 22 36 Q 50 25 78 36 Q 50 32 22 36 Z" fill="${colorHex}" stroke="#ffffff" stroke-width="0.9"/>
      <path d="M 14 50 Q 50 37 86 50 Q 50 45 14 50 Z" fill="${colorHex}" stroke="${accentHex}" stroke-width="1.1"/>
      <!-- Torii Pillars & Gaping Demon Maw Sanctum -->
      <rect x="27" y="50" width="5" height="28" fill="${colorHex}"/>
      <rect x="68" y="50" width="5" height="28" fill="${colorHex}"/>
      <ellipse cx="50" cy="64" rx="15" ry="11" fill="#090208" stroke="${colorHex}" stroke-width="1.6"/>
      <!-- Upper & Lower White Fangs inside Demon Maw -->
      <polygon points="39,56 42,63 45,56 48,62 51,56 54,62 57,56 60,63 61,56" fill="#ffffff"/>
      <polygon points="41,72 44,66 47,72 50,67 53,72 56,66 59,72" fill="#ffffff"/>
      <!-- Ossuary Base & Criss-Crossing Sure-Hit Slash Lines -->
      <line x1="16" y1="80" x2="84" y2="80" stroke="${accentHex}" stroke-width="2.0"/>
      <line x1="12" y1="22" x2="88" y2="78" stroke="#ffffff" stroke-width="1.1" opacity="0.62"/>
      <line x1="88" y1="22" x2="12" y2="78" stroke="${colorHex}" stroke-width="1.1" opacity="0.72"/>
    </svg>`;
  }

  if (variant === 'blue') {
    return `<svg viewBox="0 0 100 100" class="grimoire-sigil-svg" aria-hidden="true">
      <circle cx="50" cy="50" r="45" fill="rgba(3,18,44,0.72)" stroke="${colorHex}" stroke-width="1.7"/>
      <circle cx="50" cy="50" r="38" fill="none" stroke="${accentHex}" stroke-width="1" stroke-dasharray="2 5" opacity=".8"/>
      <circle cx="50" cy="50" r="30" fill="none" stroke="${colorHex}" stroke-width="1.3" opacity=".72"/>
      <circle cx="50" cy="50" r="22" fill="none" stroke="${accentHex}" stroke-width=".8" opacity=".5"/>
      <circle cx="50" cy="50" r="12" fill="rgba(0,0,0,.92)" stroke="${accentHex}" stroke-width="1.5"/>
      <circle cx="50" cy="50" r="5.5" fill="${colorHex}"/>
      <g fill="none" stroke="${accentHex}" stroke-width="1.6" stroke-linecap="round">
        <path d="M50 5v9M50 86v9M5 50h9M86 50h9"/>
        <path d="M21 21l6 6M73 73l6 6M79 21l-6 6M27 73l-6 6"/>
        <path d="M50 14l-4 6h8zM50 86l-4-6h8zM14 50l6-4v8zM86 50l-6-4v8z"/>
      </g>
      <path d="M28 50a22 22 0 0 1 44 0" fill="none" stroke="${colorHex}" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M72 50a22 22 0 0 1-44 0" fill="none" stroke="${colorHex}" stroke-width="2.2" stroke-linecap="round" opacity=".55"/>
      <circle cx="50" cy="50" r="33" fill="none" stroke="#ffffff" stroke-width=".7" opacity=".38"/>
    </svg>`;
  }

  if (variant === 'red') {
    return `<svg viewBox="0 0 100 100" class="grimoire-sigil-svg" aria-hidden="true">
      <circle cx="50" cy="50" r="45" fill="rgba(30,3,8,0.76)" stroke="${colorHex}" stroke-width="1.8"/>
      <circle cx="50" cy="50" r="37" fill="none" stroke="${accentHex}" stroke-width="1.1" stroke-dasharray="10 4" opacity=".8"/>
      <circle cx="50" cy="50" r="26" fill="none" stroke="${colorHex}" stroke-width="1.6"/>
      <circle cx="50" cy="50" r="14" fill="#000000" stroke="${colorHex}" stroke-width="2.2"/>
      <circle cx="50" cy="50" r="4.6" fill="${accentHex}"/>
      <g fill="${colorHex}" opacity=".9">
        <path d="M50 6l5 18-5-3-5 3z"/>
        <path d="M50 94l5-18-5 3-5-3z"/>
        <path d="M6 50l18-5-3 5 3 5z"/>
        <path d="M94 50l-18-5 3 5-3 5z"/>
        <path d="M19 19l13 9-2 4-4 2z"/>
        <path d="M81 81l-13-9 2-4 4-2z"/>
        <path d="M81 19l-13 9 2 4 4 2z"/>
        <path d="M19 81l13-9-2-4-4-2z"/>
      </g>
      <path d="M22 50h12M66 50h12M50 22v12M50 66v12" stroke="${accentHex}" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M31 31l7 7M69 69l-7-7M69 31l-7 7M31 69l7-7" stroke="${accentHex}" stroke-width="1.4" opacity=".8"/>
    </svg>`;
  }

  if (variant === 'purple') {
    return `<svg viewBox="0 0 100 100" class="grimoire-sigil-svg" aria-hidden="true">
      <circle cx="50" cy="50" r="45" fill="rgba(15,5,30,0.82)" stroke="${colorHex}" stroke-width="1.8"/>
      <circle cx="50" cy="50" r="38" fill="none" stroke="${accentHex}" stroke-width=".9" stroke-dasharray="1 4" opacity=".8"/>
      <circle cx="41" cy="50" r="23" fill="none" stroke="#2f9dff" stroke-width="1.6" opacity=".92"/>
      <circle cx="59" cy="50" r="23" fill="none" stroke="#ff355d" stroke-width="1.6" opacity=".92"/>
      <path d="M50 21a23 23 0 0 1 0 58 23 23 0 0 1 0-58z" fill="rgba(176,107,255,.17)" stroke="${colorHex}" stroke-width="1.2"/>
      <ellipse cx="50" cy="50" rx="14" ry="26" fill="rgba(0,0,0,.94)" stroke="${accentHex}" stroke-width="1.4"/>
      <path d="M50 10v17M50 73v17" stroke="${accentHex}" stroke-width="2" stroke-linecap="round"/>
      <path d="M50 14l-4 7h8zM50 86l-4-7h8z" fill="${accentHex}"/>
      <path d="M24 50h8M68 50h8" stroke="${colorHex}" stroke-width="1.6" opacity=".8"/>
      <circle cx="50" cy="50" r="31" fill="none" stroke="#ffffff" stroke-width=".65" opacity=".3"/>
    </svg>`;
  }

  if (variant === 'star') {
    const starAt = (x: number, y: number, s: number, fill: string) =>
      `<path transform="translate(${x} ${y}) scale(${s})" d="M0-9 L2.2-2.2 L9 0 L2.2 2.2 L0 9 L-2.2 2.2 L-9 0 L-2.2-2.2 Z" fill="${fill}" stroke="${accentHex}" stroke-width="0.7"/>`;
    return `<svg viewBox="0 0 100 100" class="grimoire-sigil-svg" aria-hidden="true">
      <circle cx="50" cy="50" r="45" fill="rgba(32,22,2,0.82)" stroke="${colorHex}" stroke-width="1.8"/>
      <circle cx="50" cy="50" r="38" fill="none" stroke="${accentHex}" stroke-width="1" stroke-dasharray="2 5" opacity=".75"/>
      <rect x="28" y="28" width="44" height="44" fill="none" stroke="${colorHex}" stroke-width="1.2" opacity=".8"/>
      <path d="M28 28L50 50M72 28L50 50M72 72L50 50M28 72L50 50" stroke="${accentHex}" stroke-width="1" opacity=".65"/>
      ${starAt(28, 28, 1.15, colorHex)}${starAt(72, 28, 1.15, colorHex)}${starAt(72, 72, 1.15, colorHex)}${starAt(28, 72, 1.15, colorHex)}
      <circle cx="50" cy="50" r="5" fill="#ffffff"/>
      <path d="M50 34v8M50 58v8M34 50h8M58 50h8" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round"/>
    </svg>`;
  }

  if (variant === 'star_whip') {
    const starAt = (x: number, y: number, s: number, fill: string) =>
      `<path transform="translate(${x} ${y}) scale(${s})" d="M0-9 L2.2-2.2 L9 0 L2.2 2.2 L0 9 L-2.2 2.2 L-9 0 L-2.2-2.2 Z" fill="${fill}" stroke="${accentHex}" stroke-width="0.7"/>`;
    return `<svg viewBox="0 0 100 100" class="grimoire-sigil-svg" aria-hidden="true">
      <circle cx="50" cy="50" r="45" fill="rgba(32,22,2,0.82)" stroke="${colorHex}" stroke-width="1.8"/>
      <circle cx="50" cy="50" r="38" fill="none" stroke="${accentHex}" stroke-width="1" stroke-dasharray="2 5" opacity=".7"/>
      <path d="M24 78 Q34 48 22 30 Q44 40 50 50 Q64 58 76 44 Q82 34 90 22" fill="none" stroke="${accentHex}" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M24 78 Q34 48 22 30 Q44 40 50 50 Q64 58 76 44 Q82 34 90 22" fill="none" stroke="#ffffff" stroke-width="1" stroke-linecap="round"/>
      ${starAt(22, 30, 1.1, colorHex)}${starAt(50, 38, 1.25, '#ffffff')}${starAt(76, 44, 1.1, colorHex)}${starAt(38, 66, 0.95, colorHex)}
      <path d="M18 84l6-6M24 90l4-10" stroke="${accentHex}" stroke-width="2.2" stroke-linecap="round"/>
      <circle cx="24" cy="78" r="3.4" fill="#ffffff"/>
    </svg>`;
  }

  if (variant === 'star_conjunction') {
    return `<svg viewBox="0 0 100 100" class="grimoire-sigil-svg" aria-hidden="true">
      <circle cx="50" cy="50" r="45" fill="rgba(32,22,2,0.82)" stroke="${colorHex}" stroke-width="1.8"/>
      <path transform="translate(50 26) scale(1.5)" d="M0-9 L2.2-2.2 L9 0 L2.2 2.2 L0 9 L-2.2 2.2 L-9 0 L-2.2-2.2 Z" fill="${colorHex}" stroke="${accentHex}" stroke-width="0.6"/>
      <path d="M50 40v14M42 48l8 8 8-8" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M28 62a24 24 0 1 1 30 22" fill="none" stroke="${accentHex}" stroke-width="2" stroke-linecap="round"/>
      <polygon points="58,88 50,76 66,74" fill="${accentHex}"/>
      <path d="M36 70l6 4M64 70l-6 4" stroke="${colorHex}" stroke-width="2" stroke-linecap="round"/>
      <circle cx="50" cy="50" r="38" fill="none" stroke="${accentHex}" stroke-width="1" stroke-dasharray="2 5" opacity=".7"/>
    </svg>`;
  }

  if (variant === 'star_atrum') {
    const starAt = (x: number, y: number, s: number) =>
      `<path transform="translate(${x} ${y}) scale(${s})" d="M0-9 L2.2-2.2 L9 0 L2.2 2.2 L0 9 L-2.2 2.2 L-9 0 L-2.2-2.2 Z" fill="#17102e" stroke="${colorHex}" stroke-width="1"/>`;
    return `<svg viewBox="0 0 100 100" class="grimoire-sigil-svg" aria-hidden="true">
      <circle cx="50" cy="50" r="45" fill="rgba(10,6,26,0.92)" stroke="${colorHex}" stroke-width="1.9"/>
      <path d="M50 14L82 40L68 78L32 78L18 40Z" fill="none" stroke="${accentHex}" stroke-width="1.1" opacity=".8"/>
      <path d="M50 14L50 50M82 40L50 50M68 78L50 50M32 78L50 50M18 40L50 50" stroke="${colorHex}" stroke-width="1" opacity=".65"/>
      ${starAt(50, 14, 1.2)}${starAt(82, 40, 1.2)}${starAt(68, 78, 1.2)}${starAt(32, 78, 1.2)}${starAt(18, 40, 1.2)}
      <circle cx="50" cy="50" r="6.5" fill="#000000" stroke="${accentHex}" stroke-width="1.6"/>
      <circle cx="50" cy="50" r="2.4" fill="${accentHex}"/>
    </svg>`;
  }

  if (variant === 'boogie') {
    return `<svg viewBox="0 0 100 100" class="grimoire-sigil-svg" aria-hidden="true">
      <!-- Cobalt Cursed Energy Outer Ring & Acoustic Clap Shock Starburst -->
      <circle cx="50" cy="50" r="45" fill="rgba(8,20,48,0.58)" stroke="${colorHex}" stroke-width="2.0"/>
      <circle cx="50" cy="50" r="38" fill="none" stroke="${accentHex}" stroke-width="1.1" stroke-dasharray="4 4" opacity="0.8"/>
      <!-- Twin Counter-Swapping Transposition Arcs (Entity A <-> Entity B) -->
      <path d="M 22 44 A 28 24 0 0 1 76 34" fill="none" stroke="${colorHex}" stroke-width="2.4" stroke-linecap="round"/>
      <polygon points="80,36 71,29 73,40" fill="${accentHex}"/>
      <path d="M 78 56 A 28 24 0 0 1 24 66" fill="none" stroke="${accentHex}" stroke-width="2.2" stroke-linecap="round"/>
      <polygon points="20,64 29,71 27,60" fill="${colorHex}"/>
      <!-- Stylized Clapping Palms / Acoustic Impact Core at Center -->
      <path d="M 38 64 L 34 45 Q 34 36 41 36 L 47 46 L 47 64 Z" fill="${colorHex}" stroke="${accentHex}" stroke-width="1.2"/>
      <path d="M 62 64 L 66 45 Q 66 36 59 36 L 53 46 L 53 64 Z" fill="${accentHex}" stroke="${colorHex}" stroke-width="1.2"/>
      <!-- Sharp Clap Starburst Rays -->
      <polygon points="50,14 53,28 50,24 47,28" fill="#ffffff"/>
      <polygon points="50,86 53,72 50,76 47,72" fill="#ffffff"/>
      <line x1="50" y1="28" x2="50" y2="72" stroke="#ffffff" stroke-width="2.0"/>
      <circle cx="24" cy="48" r="4.2" fill="${accentHex}" stroke="${colorHex}" stroke-width="1.3"/>
      <circle cx="76" cy="52" r="4.2" fill="${colorHex}" stroke="${accentHex}" stroke-width="1.3"/>
    </svg>`;
  }

  // blink (Spatial Void Geometric Sigil)
  return `<svg viewBox="0 0 100 100" class="grimoire-sigil-svg" aria-hidden="true">
    <circle cx="50" cy="50" r="45" fill="none" stroke="${colorHex}" stroke-width="1.8" stroke-dasharray="14 5"/>
    <ellipse cx="50" cy="50" rx="40" ry="18" transform="rotate(30 50 50)" fill="none" stroke="${accentHex}" stroke-width="1.3" opacity="0.85"/>
    <ellipse cx="50" cy="50" rx="40" ry="18" transform="rotate(-30 50 50)" fill="none" stroke="${colorHex}" stroke-width="1.3" opacity="0.85"/>
    <polygon points="50,16 66,50 50,84 34,50" fill="none" stroke="#ffffff" stroke-width="1.6"/>
    <circle cx="50" cy="50" r="6.5" fill="${colorHex}"/>
  </svg>`;
}
