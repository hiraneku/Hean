# HEAN — 3D Anime Aerial Magic Combat

Prototipe game **3D High-Speed Anime Magic Combat** berbasis WebGL (TypeScript + Three.js + Custom GLSL Shaders + Web Audio API) yang bisa dimainkan langsung di browser dan dideploy ke **GitHub Pages**.

Pemain terbang bebas di arena monolit 1.120 m, melawan satu Archmage boss tiga fase, dan menyusun sendiri loadout dari **20 spell** di **3 deck** dengan **4 slot**. Hampir seluruh isi game dibuat secara prosedural: model, pedang, portal, ledakan, dan efek memakai geometri Three.js + shader kustom, sedangkan semua suara disintesis real-time lewat Web Audio API. Tidak ada file model, tekstur, atau audio eksternal — satu-satunya aset biner adalah font `ResonanceKana.woff2`.

- **Stack:** TypeScript strict, Three.js 0.172, GLSL, Web Audio, Vite 6.
- **Target:** desktop dan HP (kontrol sentuh otomatis aktif di perangkat layar sentuh).
- **Build statis:** hasil produksi ada di `docs/` untuk GitHub Pages.

## Fitur Utama

- **High-Speed 3D Free Flight & Air-Dash (`Shift`)**: terbang 360°, dash sonik, wall-kick, slide tanah, *white ribbon trail*, *sonic boom air-break shockwave ring*, *dynamic FOV kick*, *anime speed lines*, dan *ground-skim debris trench*.
- **Auto-Defense Hexagonal Magic Shield**: klaster perisai heksagonal cyan (*custom GLSL honeycomb shader*) otomatis mencegat serangan yang hampir mengenaimu. Empat panel membentuk lengkungan dekat di sekitar karakter dan mengikuti pergerakannya; konfigurasi formasi tersedia melalui katalog defence modular. Empat ancaman berbeda dalam 1,2 detik membuat perisai **OVERCHARGED / PRISM**, dan shield kembali siap setelah jeda singkat. Boss juga punya **Hex Guard** yang bisa memblokir relik dan beam pemain.
- **Infinity Veil (`I` / tombol `∞`)**: bubble ungu-original yang dapat di-toggle kapan saja tanpa cooldown atau biaya mana. Pilih **Hex Aegis ↔ Infinity Veil** di **Grimoire → Kategori Defence** (atau **Menu → Kontrol & Sandbox → Defence Aktif**); hanya satu defence aktif pada satu waktu. Selama Infinity aktif, serangan musuh yang menyentuh bubble dinetralkan, termasuk projectile cepat, beam, AoE, dan clash beam; aktivasi juga menghentikan knockback/launch yang sedang berjalan.
- **20 spell, 3 deck, 4 slot**: Primary (klik kiri), Heavy (RMB / `F` / `Q`), Signature (`E` / `3`), Utility (`X` / `2` / `B`). Kombinasi bebas lewat **Grimoire**.
- **Gate of Babylon · Royal Armory**: Primary 0 mana, portal riak emas, relik HOMING/FREE, formasi **Cascade** dan **Fan**, mark **Treasury**, dan bonus *surround* dari portal yang sudah terbuka.
- **Gate of Babylon · Royal Deluge**: Heavy 40 mana — 100 portal, 699 relik, tujuh lintasan, lalu pedang langit **Royal Treasure** setinggi 312 m yang menghantam arena.
- **Enkidu — Chains of Heaven**: Signature pengikat Boss di tanah, atap, atau udara; rantai emas 3D, tanpa damage, patah oleh benturan berat.
- **Cursed Speech · Jugon**: Signature dengan 16 titah; pilih empat untuk tiap preset J1/J2, lengkap dengan *Freeze Time*, *Die*, dan *Erase*.
- **Ea — Enuma Elish**: Utility sinematik 52 mana; kunci emas, kisi merah 216 m, ritual, lalu beam 8 detik yang bisa diarahkan.
- **Set kutukan ala JJK**:
  - **Cleave** — tebasan adaptif Primary 0 mana; jaring laba-laba 3D jarak dekat atau Twin Cross-Slash dari jauh.
  - **Dismantle** — Heavy charge yang benar-benar membelah menara monolit dan menghapus proyektil di bidang potong.
  - **World-Cutting Slash** — mantra tiga bait, waktu melambat, lalu satu tebasan 2.550 m yang membelah arena dan mengeksekusi Boss di bawah 22% HP.
  - **Malevolent Shrine** — domain 260 m selama 14 detik dengan blender *sure-hit*, eksekusi ≤18% HP, regen mana 2,4×, dan kombo Fuga.
  - **Fuga · Divine Flame** — anak panah api pelacak 2.650 m dan pilar thermobaric 315 m dari permukaan tanah.
  - **Air-Step · Chainsaw** — tiga tahap lompatan udara dengan gergaji Dismantle, Shred Barrage, dan Sky-Breaker.
  - **Boogie Woogie** — 7 charge tukar posisi "530.000 IQ": counter, delivery, trap, Cursed Pebble, Guillotine, dan Feint Clash.
  - **RCT · Domain Amplification** — heal +46 HP, parry 0,42 detik, penawar 100% proyektil/beam, dan **BLACK FLASH** + ZONE 120%.
- **Zoltraak Offensive Magic**: *Rapid Lance* 0 mana (klik kiri) dan *Grand Zoltraak Beam* charge yang bisa memicu **Beam Clash**.
- **3-Phase Archmage Boss Duel**: barrage, curved homing volley, 4 funnel orb, heavy orb, charged beam, **Cross-Laser Cage** (fase 2+), **Skyfall Meteor Rain** (fase 3), Hex Guard, dan three-phase intro.
- **Anime "Sakuga" VFX Pipeline**: dua gaya impact frame (radial halftone manga dan silhouette flash) plus varian Dismantle/WCS/Shrine/Jugon, hitstop freeze-frame, cel-shaded explosion, crater 3D, dan debris.
- **Procedural Web Audio SFX**: angin terbang, sonic boom, denting hex, beam charge, ledakan, genta Enkidu, riak Gate, dan tembakan Ea — semuanya disintesis tanpa file audio.
- **Aksesibilitas & sandbox**: slider camera shake / screen flash / FOV punch, god mode, infinite mana, boss on/off, tiga difficulty, tiga tema arena, tiga preset grafis, kamera orang pertama/ketiga, dan ragdoll camera.

## Kontrol

### PC (Keyboard & Mouse)

| Input | Aksi |
| --- | --- |
| `W A S D` | Terbang / bergerak relatif terhadap kamera |
| `SPACE` | Naik / lompat; tekan **dua kali** untuk masuk mode terbang |
| `CTRL` / `C` | Turun / slide saat di tanah |
| `SHIFT` | Sonic Air-Dash (dash saat mendekati serangan memicu **Perfect Dodge**) |
| `Klik Kiri` | Primary: Zoltraak, relik Gate, tahan Cleave, atau tanam/sapu **Blue** |
| `RMB` / `F` / `Q` | Heavy: tekan sekali untuk Royal Deluge; tahan untuk Beam / Dismantle / **Red charge** |
| `E` / `3` | Signature terpasang (Enkidu, Jugon, Fuga, WCS, Octa-Halo, **Purple**) |
| `X` / `2` / `B` | Utility terpasang (Ea, Blink, Boogie, RCT, Air-Step, Shrine) |
| `4`–`7` | Ucapkan titah Jugon dari slot preset aktif |
| `J` | Ganti preset Jugon J1/J2 tanpa merapal |
| `Z` / `1` / Scroll | Tukar Deck A → B → C → A |
| `V` | Ganti kamera orang pertama / ketiga |
| `I` | Toggle **Infinity Veil** tanpa cooldown; tombol `∞` juga tersedia di HUD dan kontrol sentuh. Mematikan Infinity kembali ke Hex Aegis |
| Menu → Grimoire | **Kategori Defence**: pilih **Hex Aegis** atau **Infinity Veil** (satu defence aktif), tanpa mengubah Deck sihir A/B/C |
| Menu → Kontrol & Sandbox | Pilih **Defence Aktif** melalui radio pair yang tersinkron dengan Grimoire |
| `TAB` | Toggle Target Lock-On (CAM LOCK / CAM FREE) |
| `T` | Toggle Slow-Mo |
| `R` | Reset Arena |
| `ENTER` | Rematch langsung dari layar hasil (tanpa melepas pointer lock lebih dulu) |
| `ESC` | Buka menu & sandbox (melepas pointer lock) |

> Catatan: `RMB` adalah Heavy. Perisai heksagonal bekerja **otomatis** dan tidak punya tombol pantul manual. Pilih defence melalui **Grimoire → Kategori Defence** atau radio pair di menu; serangan milik pemain tetap berjalan.

### Mobile (HP — Otomatis Aktif di Layar Sentuh)

- **Floating Joystick (kiri)**: terbang 3D ke segala arah.
- **Geser sisi kanan**: putar kamera 360°. Mode **LOCK** aktif otomatis di HP.
- **FIRE**: tahan untuk Primary; untuk **Blue**, ketuk sekali untuk menanam, ketuk lagi lalu geser untuk sweep.
- **DASH**: dash / Perfect Dodge.
- **BEAM / DELUGE / SLICE / RED**: Heavy sesuai spell terpasang; tahan lalu lepas untuk launch.
- **SALVO / ENKIDU / JUGON / FUGA / WCS / SHRINE / 茈**: Signature.
- **BLINK / CLAP / RCT·DA / AIRSTEP / EA**: Utility.
- **Kartu titah di bawah tengah**: ketuk untuk merapal; **J1 / J2** untuk ganti preset; **JUGON** untuk mengulang titah terakhir.
- **▲ NAIK / ▼ TURUN**: rocker tipis di tepi kanan; label berubah menjadi JUMP / SLIDE saat di tanah.
- **DECK A/B/C**: tombol kecil di atas joystick kiri untuk memutar loadout, jauh dari jempol penembak.
- **Tombol cepat atas**: `∞` (Infinity Veil), `3RD/1ST` (kamera), `LOCK`, dan `☰` (menu & sandbox). Reset arena ada di menu.
- Panel kontrol sentuh bisa dimatikan lewat **Menu → Kontrol & Sandbox** pada perangkat hybrid; di HP/tablet tanpa pointer presisi, kontrol sentuh dikunci aktif agar kamera tetap bisa digerakkan.
- **Enter / R** juga berfungsi sebagai rematch saat layar hasil tampil.

### Menu & Sandbox

Menu punya tiga tab: **DUEL & VISUAL**, **GRIMOIRE**, dan **KONTROL & SANDBOX**.

- **Difficulty:** Zen / Normal / Hyper (tempo serangan, damage, dan dorongan Beam Clash Boss).
- **Tema arena:** Daylight / Sunset / Eclipse.
- **Grafis:** High / Balanced / Lite (DPR, shadow, jumlah partikel, detail trail).
- **Kamera:** third-person / first-person, target lock, ragdoll camera, sensitivitas 0,4–2,2×, base FOV 60–105°.
- **Efek:** slider camera shake, screen flash, dan FOV punch 0–150% untuk kenyamanan.
- **Sandbox:** auto defense, infinite mana, god mode, boss aktif/nonaktif, impact frames, slow-mo, gate debug ring, mute audio.
- **Reset Arena** memulihkan HP, monolit, puing, kawah, bekas Ea/WCS, dan cooldown.

## Grimoire: Build 20 Spell

Setiap deck punya empat slot bertipe tetap. Spell hanya bisa dipasang pada slot asalnya.

| Slot | Tombol | Isi |
| --- | --- | --- |
| **PRIMARY** | Klik kiri / FIRE | Zoltraak: Rapid Lance · Gate of Babylon · Cleave · **Blue Lapse** |
| **HEAVY** | RMB / F / Q · BEAM | Grand Zoltraak Beam · Dismantle · Royal Deluge · **Red Reversal** |
| **SIGNATURE** | E / 3 · SALVO | Octa-Halo Barrage · Enkidu · Cursed Speech · Fuga · World-Cutting Slash · **Hollow Purple** |
| **UTILITY** | X / 2 / B · BLINK | Ea · Arcane Blink · Boogie Woogie · RCT Domain Amp · Air-Step · Malevolent Shrine |

**Daftar lengkap:**

| Spell | Slot | Mana | Cooldown / charge | Peran |
| --- | --- | --- | --- | --- |
| Zoltraak: Rapid Lance | Primary | 0 | 0,13 dtk / tembakan | Tekanan konstan, pembangun stagger |
| Gate of Babylon · Royal Armory | Primary | 0 | 0,24 dtk / draw | Relik homing, formasi, Treasury |
| Cleave | Primary | 0 | 0,15 / 0,25 dtk | Tebasan adaptif dekat & jauh |
| Grand Zoltraak Beam | Heavy | 30 (12 saat overcharge) | charge 0,55 dtk | Beam besar & Beam Clash |
| Dismantle | Heavy | 28 (12) | charge 0,45 dtk | Potong monolit & proyektil |
| Royal Deluge | Heavy | 40 | 21 dtk sejak aktivasi | Finisher rentetan + pedang langit |
| Octa-Halo Homing Barrage | Signature | 24 (12) | 5 dtk | 12 tombak pelacak |
| Enkidu — Chains of Heaven | Signature | 26 | 3 dtk | Ikat Boss tanpa damage |
| Cursed Speech · Jugon | Signature | 17–64 | 2,8–14,5 dtk per titah | Kontrol, damage, utilitas |
| Fuga · Divine Flame | Signature | 34 (18) | 7,5 dtk | Panah api + pilar thermobaric |
| World-Cutting Slash | Signature | 38 (18) | 8,5 dtk | Tebasan dunia + eksekusi |
| Ea — Enuma Elish | Utility | 52 | 5 dtk setelah ritual | Beam sinematik 8 detik |
| Arcane Blink | Utility | 10 (+30 saat dodge) | 2 charge · 1,1 dtk | Warp 105 m, ambush, decoy |
| Boogie Woogie | Utility | 8 (Feint 0) | 7 charge · 1,28 dtk | Tukar posisi & mindgame |
| RCT · Domain Amplification | Utility | 16 (+45 saat Black Flash) | 5,5 dtk | Heal, parry, penawar serangan |
| Air-Step · Chainsaw | Utility | 8 (+7 saat shred) | 3 charge · 0,95 dtk | Rantai lompatan udara |
| Malevolent Shrine | Utility | 30 | 18 dtk per deck | Domain 14 detik |
| **Blue · Lapse** | Primary | 16 | 2,6 dtk setelah collapse | Tarikan gravitasi + sweep 360° |
| **Red · Reversal** | Heavy | 18 / 32 | 3,8 / 6,4 dtk | Tolakan; charged = launch jauh |
| **Hollow Purple** | Signature | 46 | 14 dtk | Fusion beam sampai batas dunia + lubang dinding nyata (geometri terpotong) |

**Cara memasang:**

1. Buka **GRIMOIRE** dari menu utama atau pause.
2. Pilih **Deck A**, **Deck B**, atau **Deck C**, lalu klik kartu slot untuk memfilter spell yang cocok.
3. Cari spell berdasarkan nama, elemen, atau gaya cast; filter slot juga tersedia di katalog.
4. Pilih spell di daftar, lalu gunakan tombol **+ PASANG / LEPAS** untuk deck yang sedang diedit. Di PC, kartu juga bisa ditarik langsung ke slot yang cocok; mengganti tab membatalkan drag tanpa mengubah loadout.
5. Gunakan **SALIN → DECK berikutnya** (A→B→C→A) untuk menyalin loadout, **RESET** untuk mengembalikan default, atau tombol **×** pada slot untuk mengosongkannya.

Susunan deck dan preset Jugon disimpan di perangkat (`localStorage`). Pengaturan visual/sandbox tidak disimpan dan kembali ke default setelah reload.

**Deck bawaan:**

- **DECK A · AETHER** — Rapid Lance · Grand Beam · Octa-Halo Barrage · Arcane Blink.
- **DECK B · SHRINE** — Cleave · Dismantle · World-Cutting Slash · Malevolent Shrine.
- **DECK C · LIMITLESS** — Blue · Lapse · Red · Reversal · Hollow Purple · Arcane Blink.

## Limitless · Deck C (Gojo Satoru)

Deck C memakai satu keluarga spell yang saling mengunci: **Blue** menahan ruang, **Red** menolak materi, dan **Purple** menghapus koridor di antara keduanya.

### Alur combo

1. **BLUE · 蒼** — ketuk Primary untuk menanam bola biru di titik bidik. Bola menarik Boss, proyektil musuh, dan puing dalam radius 58 m; proyektil yang menyentuh inti diserap (maksimal 14). Boss yang sudah tertangkap tidak bisa keluar dari medan sampai Blue hilang.
2. Ketuk Primary lagi untuk masuk **SWEEP 360°**. Selama 4 detik bola mengikuti bidik, menyapu target, dan menyeret tubuh besar yang tersentuh.
3. **RED · 赫** — ketuk Heavy untuk shove 200 knockback. Tahan sampai cincin penuh, lalu lepas untuk launch 620 selama 2,5 detik dengan wind-up 0,34 detik yang masih bisa dihindari.
4. Tembakkan Red **ke dalam medan Blue**. Red tidak meledak; keduanya berfusi menjadi inti **茈**.
5. Setelah inti menyala (±0,8 detik), tekan Signature untuk melepas **HOLLOW PURPLE**. Jika tidak dilepas, inti menembak otomatis ke arah bidik terakhir setelah 8 detik (dan tetap membayar 46 MP; bila mana belum cukup, inti menahan sampai cukup).

### Aturan damage

- Purple menghapus **48% max HP** Boss dalam satu hit, menembus hingga 8 lapis dinding, dan beam berhenti tepat di batas arena, bukan di tengah udara. Setiap dinding yang dilewati benar-benar berlubang: fragmen permukaan dibuang, dinding dalam (sleeve) dibentuk, dan tabrakan memakai rongga silinder yang solid — pemain bisa menyentuh/menempel di permukaan lubang tanpa teleport, sementara proyektil dan beam tetap bisa lewat. Sambungan potongan Dismantle/World Cut juga mewarisi lubangnya, jadi tidak tertutup cap.
- Dari HP penuh, satu Purple **tidak pernah** membunuh; eksekusi hanya mungkin jika HP Boss sudah di bawah 50%.
- Dinding yang ditembus mendapat **lubang bulat bersih** dengan tepi menyala. Lubang bertahan 26 detik dan ikut dibersihkan saat Reset Arena.
- Blue tidak memberi damage. Nilainya adalah kontrol, pengalihan barrage, dan penyiapan fusion.
- Cooldown Purple 14 detik; Blue 2,6 detik setelah collapse; Red 3,8 detik (tap) atau 6,4 detik (charged).

### Visual & audio

- Blue: inti cyan-white dengan rongga hitam, cincin lensa, pusaran dan partikel yang bergerak ke dalam, glow biru, dan drone hisap kontinu. Boss tertahan di dalam medan sampai orb lenyap.
- Red: inti merah menyala dengan pusat hitam, busur listrik, spike kompresi, glow merah, lalu gelombang kejut dan ember saat meledak. Charged knockback melempar Boss jauh melintasi arena.
- Purple juga **membawa Boss** yang terkena sepanjang arah beam sampai menabrak dinding/batas arena, bukan mendiamkannya di tempat.
- Purple: orb fusi violet dengan ribbon berputar, beam putih-violet **radius 6 m** yang menyala sampai batas dunia, dan **lubang dinding sungguhan radius 14 m** (selaras lebar beam): shader membuang fragmen batu di sepanjang sumbu beam lalu memasang sleeve batu gelap, jadi rongganya bisa dilihat dari samping dan ditembus proyektil — bukan decal yang ditempel.
- Fusion memicu slow-motion singkat, hitstop, chromatic punch, dan flash; semua efek menghormati slider intensitas serta preset grafis.

## Panduan Spell

### Zoltraak & Aether

- **Rapid Lance** (Primary, 0 mana): tahan klik kiri untuk rentetan tombak sihir dengan aksen cincin akselerasi. Tetap menekan Boss membangun stagger; ideal sambil strafe.
- **Grand Zoltraak Beam** (Heavy, 30 mana): tahan hingga cincin reticle penuh lalu lepas. Beam memicu impact frame + hitstop dan menghantam Boss. Bila bertemu beam Boss, terjadi **Beam Clash**: tahan/tap FIRE untuk mendorong bar ke arah lawan. Setelah **Perfect Dodge**, biaya turun ke 12 mana dan charge selesai instan.
- **Octa-Halo Homing Barrage** (Signature, 24 mana): delapan lingkaran sihir membentuk sayap, lalu 12 tombak melengkung mengejar Boss. Tetap menembak walau kamu bermanuver. Biaya 12 mana saat overcharge.
- **Arcane Blink** (Utility, 10 mana, 2 charge): warp ±105 m mengikuti arah terbang, menembus monolit, dan bisa mengunci punggung Boss sebagai **Ambush**. Meninggalkan lima bayangan + decoy yang mengecoh proyektil homing; gelombang kedatangan memusnahkan peluru di sekitar titik mendarat. Tahan tombol untuk mode bidik slow-mo.

### Gate of Babylon · Royal Armory

Primary 0 mana. Portal riak emas menampilkan relik utuh sebelum dilesatkan.

- **Aim mode:** `HOMING` selama Boss terlihat di layar — tanpa batas jarak dan tanpa CAM LOCK; `FREE` saat Boss keluar layar atau tertutup monolit. Akuisisi diperbarui sampai relik lepas. Relik HOMING tetap mengejar walau kamera menoleh; relik FREE tetap lurus mengikuti bidikan saat cast.
- **Formasi:** aksi tembak ke-8 membuka **Cascade** (4 relik, selang 55 ms), aksi ke-16 membuka **Fan** (3 jalur melebar), lalu pola berulang.
- **Treasury:** tiap hit tubuh mengisi satu mark; mark hangus setelah 4 detik tanpa hit. Hit ke-6 meledak untuk **+34 damage** dan mengosongkan mark. Blok dan tumbukan dinding tidak dihitung.
- **Surround:** tiap portal yang sudah terbuka saat cast menambah **+4,5% damage**, maksimal **+13,5%**.
- Relik tetap bisa dihentikan Hex Guard Boss maupun monolit.

### Gate of Babylon · Royal Deluge

Heavy 40 mana, cooldown 21 detik sejak aktivasi, durasi normal ±20,9 detik. Tekan **RMB / F / Q** atau ketuk **DELUGE** sekali.

1. **100 portal** terbuka dari dekat ke jauh; **699 relik** (559 pedang ilahi) melesat dalam tujuh lintasan, berpasangan tiap **44 ms**. Pemain tetap bebas bergerak dan memakai Primary.
2. Sayatan pedang, percikan tombak, dan dentuman kapak menambah retakan tekanan; rangkaian hit bisa membuat Boss stagger dan membatalkan persiapan serangannya.
3. Setelah Goldfall, **Royal Treasure** menjadi relik ke-700. Satu **portal langit terpisah** terbuka di atas kolom Boss saat itu (`HOMING`) atau titik bidik awal (`FREE`) — minimal **100 m** di atas portal rentetan tertinggi, mulutnya mendatar menghadap tanah.
4. Pedang emas **312 m** keluar ujung-dulu dan turun selama **2,68 detik**. Kontak langsung dengan Boss di udara memicu impact frame dan menghempaskannya ke bawah tanpa damage tambahan.
5. Saat ujung menyentuh lantai atau atap, impact frame benturan + satu ledakan emas. Gelombang permukaan dan dinding debu merambat hingga ±**280 m**, melontarkan puing, dan meninggalkan bekas tusukan emas sampai arena direset. Boss di area bertanda (radius **108 m**) menerima **160 damage**.
6. Deluge tidak mengisi mark Treasury. Preset grafis hanya mengubah detail visual, bukan jumlah relik atau damage.

### Enkidu — Chains of Heaven (天の鎖)

Signature 26 mana, cooldown 3 detik, jangkauan 180 m.

1. Saat Boss terlihat, tekan **E / 3**. Portal terbuka bertingkat di sekitar Boss — bukan satu baris mendatar — agar rantai menyambar dari beberapa arah. Portal bawah menyesuaikan lantai atau atap.
2. Portal terbuka ±0,4 detik sebelum rantai mengunci. Boss masih bisa keluar dari formasi atau mencari perlindungan sebelum kontak. Cast ditolak tanpa biaya jika sasaran tidak terlihat atau tidak ada ruang portal.
3. Ikatan tidak punya timer atau biaya pemeliharaan. Persiapan serangan Boss batal, tetapi proyektil dan beam yang sudah lepas tetap aktif. Rantai sendiri tidak memberi damage.
4. Tahan **FIRE** untuk menembakkan relik Gate. Hit biasa tidak melepas; benturan terkonfirmasi seperti stagger break, ledakan Treasury, atau bilah finisher Deluge mematahkan rantai. Tekan **E / 3** lagi untuk melepas manual.
5. Cooldown mulai saat sihir berakhir dan dibagi antar deck; ikatan tetap aktif walau kamu berganti deck.

### Cursed Speech · Jugon (呪言)

Signature dengan 16 titah di **Deck Jugon**; pilih empat untuk tiap preset J1/J2. Gelombang merambat hingga **190 m**, tidak menembus medan, dan bidikan mengikuti arah kamera.

1. Buka **GRIMOIRE → Deck Jugon → Atur Deck** dari menu utama atau pause. Pilih J1/J2, pilih slot, lalu pilih titah. Titah yang sudah terpasang akan bertukar posisi bila bentrok.
2. Pasang **Cursed Speech · Jugon** di slot Signature Deck A/B/C. Palet empat titah hanya muncul saat deck aktif memakai Jugon.
3. Tekan **4–7** atau ketuk kartu untuk merapal. **E / 3** atau **JUGON** mengulang titah terakhir di preset aktif (slot pertama jika belum ada). **J** mengganti preset tanpa merapal.
4. Cooldown tiap titah mulai setelah gelombang dan efeknya selesai, serta dibagi antar preset dan Deck A/B/C. Titah fisik terakhir yang mengenai Boss menggantikan kendali gerak sebelumnya; **Silence** berjalan terpisah.

| Titah | Efek saat gelombang mengenai Boss | Mana / cooldown |
| --- | --- | --- |
| **Don’t Move** · 動くな (*Ugoku na*) | Boss terkunci sampai benturan langsung atau jarakmu mencapai 254 m. Proyektil yang sudah lepas tetap berjalan. | 17 / 2,8 dtk |
| **Stop** · 止まれ (*Tomare*) | Boss dan semua proyekilnya, termasuk beam, berhenti. Proyektil tidak membahayakan selama beku; lanjut saat jarakmu mencapai 208 m. Hit tidak membatalkan Stop. | 28 / 4,6 dtk |
| **Sleep** · 眠れ (*Nemure*) | Boss jatuh bila terbang. Tidur hingga 6 detik; hit ringan diabaikan, hit berat membangunkan dan tetap memberi damage normal. | 31 / 4,1 dtk |
| **Run Away** · 逃げろ (*Nigero*) | Boss terhempas menjauh hingga 124 m, lebih awal bila terhalang. Tanpa damage atau ledakan. | 21 / 3,2 dtk |
| **Silence** · 黙れ (*Damare*) | Memutus persiapan skill dan menonaktifkan serangan, funnel, serta Hex Guard selama 7 detik. Boss masih bisa bergerak. | 27 / 6,4 dtk |
| **Weaken** · 衰えろ (*Otoroero*) | Memangkas seluruh kekuatan serangan Boss 50% selama 10 detik dan melemahkan ketahanan Hex Guard 35%. Return tetap memulihkan 100% damage asli. | 25 / 6,2 dtk |
| **Launch** · 舞い上がれ (*Maiagare*) | Sentakan vertikal hingga 182 m/dtk, ±132 m lebih tinggi bila ada ruang. Tanpa damage; kendali pulih saat mendarat. | 22 / 3,9 dtk |
| **Come Here** · 来い (*Koi*) | Menarik Boss ke posisimu, berhenti pada jarak 16 m atau saat terbentur medan. Tanpa damage. | 20 / 3,6 dtk |
| **Blast Away** · 吹き飛べ (*Fukitobe*) | 170 damage saat gelombang kena, lalu hempasan 448 m/dtk (bisa ±560 m di jalur terbuka). | 34 / 5,6 dtk |
| **Crush** · 潰れろ (*Tsuburero*) | Menghunjamkan Boss hingga 556 m/dtk. Impact frame dan gelombang muncul saat Boss menghantam lantai/atap. Tekanan 24 damage tiap 0,4 dtk maksimal 3,2 dtk atau sampai keluar zona 25 m. | 36 / 6 dtk |
| **Die** · 死ね (*Shine*) | Kematian instan: menghancurkan Funnel yang tersapu dan membunuh Boss seketika, berapa pun HP, fase, atau Hex Guard-nya. | 48 / 11,5 dtk |
| **Erase** · 消えろ (*Kiero*) | Mencabut target, proyektil, beam, atau rintangan non-bedrock dari eksistensi dan *scene graph* tanpa puing. | 64 / 14,5 dtk |
| **Break** · 砕けろ (*Kudakero*) | Menghancurkan pilar, batuan, dan potongan batu yang tersapu (kecuali dinding gunung batas arena), tanpa efek langsung ke Boss. | 19 / 3,3 dtk |
| **Return** · 戻れ (*Modore*) | Mengembalikan proyektil lepas yang tersapu langsung ke arah Boss dengan damage dan efek benturan aslinya. | 26 / 4,4 dtk |
| **Scatter** · 散れ (*Chire*) | Menyebarkan proyektil yang tersapu ke berbagai arah tanpa mengubah laju atau tim asal. | 24 / 4,1 dtk |
| **Freeze Time** · 時よ止まれ (*Toki yo Tomare*) | Menghentikan waktu di kubah radius 46 m selama 7 detik — Boss, proyektil, beam, dan puing membeku; pemain tetap bebas. Impuls serangan menumpuk lalu meledak serentak saat waktu berjalan lagi. | 44 / 12,5 dtk |

Return dan Scatter berlaku untuk **proyektil lepas**, termasuk relik Gate dan panah Fuga. Beam tertambat, senjata yang masih ditarik dari portal, dan pedang Royal Deluge bukan proyektil lepas.

### Ea — Enuma Elish (天地乖離す開闢の星)

Utility 52 mana, cooldown 5 detik setelah Ea lenyap.

1. Tekan **X / 2 / B** sekali. Kunci emas turun dari portal dan melayang tanpa tangan. *Mystic Geometric Pattern* mempertahankan kisi awal 57 m, lalu menambah panel dan cabang bertingkat hingga **216 m** dengan bentang ±130 m. Pola pudar dari atas ke bawah tanpa menyusut.
2. Cahaya emas menempa Ea sebelum drum, badai, petir, dan bola energi mulai menguat. Kamu tetap bebas bergerak selama persiapan ±**14 detik**.
3. Saat **SIAP**, tembakan menyala otomatis. Gerakkan mouse atau geser layar untuk mengarahkan beam selama menyala. Boss yang terlihat dekat bidikan memicu **LOCK** dan tetap diikuti; tekan tombol EA lagi saat beam menyala untuk melepas lock dan membidik bebas.
4. Beam bertahan **8 detik**, tanpa batas jarak tetap, dan tertahan di lantai atau dinding gunung. Kontak pertama mendorong Boss searah tembakan, lalu Boss tertahan dan tidak menyerang sampai beam padam. Damage **32 saat kontak**, lalu **32 tiap 0,25 detik** selama berada dalam volume aktif. Bolt musuh yang tersentuh terurai. Lantai yang tersapu hangus; tembakan menukik meninggalkan retakan, debu, bara, dan puing.
5. Terhempas atau mengganti Utility sebelum beam menyala membatalkan ritual dan memulai cooldown tanpa mengembalikan mana. Setelah beam menyala, Ea menyelesaikan tembakannya meski deck berganti atau duel berakhir. **Reset Arena** menghapus semua bekas.

### Cleave

Primary 0 mana. Tahan **klik kiri** untuk menebas; jangkauan dan hasil menyesuaikan jarak.

- **≤58 m (≤74 m setelah Arcane Blink):** **True Cleave** memasang jaring laba-laba 3D raksasa 24–32 m, lalu meledakkan 26–38 kubus batu membara dan mencacah Boss dengan Malevolent Slash Cage.
- **>58 m:** meluncurkan **Twin Cross-Slash X-Wave** raksasa + Mini Spiderweb. X-Wave juga memotong peluru Boss di jalurnya.
- Damage adaptif hingga **+85%** mengikuti ketahanan Boss. Setelah Blink, Cleave menjadi **Overcharged**: +25% damage, jaring 32 m, dan pecahan kubus lebih masif.
- Cocok sebagai Primary Deck B untuk membangun **Shrine Dust** sebelum Fuga.

### Dismantle

Heavy 28 mana (12 saat overcharge), charge 0,45 detik. Tahan **RMB / F / Q** sampai garis tebasan spasial berkilat cyan, lalu lepas.

- Benar-benar memotong mesh menara monolit menjadi dua; bagian atas tertahan sesaat lalu meluncur dan runtuh dengan penampang menyala keemasan.
- Memotong dan melenyapkan seluruh proyektil serta meteor Boss yang melintasi bidang tebasan.
- Memicu impact frame empat tahap (blue lightning → white slash → black starburst), distorsi lensa, dan tiga shockwave ring.
- Saat **Perfect Dodge**, charge selesai instan dan biayanya 12 mana.

### World-Cutting Slash (世界を断つ斬撃)

Signature 38 mana (18 saat overcharge), cooldown 8,5 detik. Tekan **E / 3** untuk memulai tiga bait mantra Shinjuku (±0,96 detik).

1. **Dragon Scales → Recoil → Twin Meteors**: langit menggelap, waktu melambat ke 0,56×, lalu hampir membeku 0,30× saat crosshair diarahkan.
2. Satu tebasan sabit lima lapis melesat sejauh **2.550 m**, membelah hingga **60 monolit**, dan mengukir parit tanah **1.950 m** yang permanen sampai Reset Arena.
3. Menembus pertahanan Boss hingga 2.500 m dengan **520 + 18% Max HP**, dan langsung **mengeksekusi** Boss bila HP-nya ≤ **22%**.
4. Gerakkan kamera saat mantra untuk memilih barisan monolit yang akan dibelah bersama Boss.

### Malevolent Shrine (領域展開 · 伏魔御廚子)

Utility 30 mana, cooldown 18 detik per deck, durasi 14 detik. Tekan **X / 2 / B**.

- Ritual 0,56 detik membangkitkan monumen kuil iblis ±108 m dan domain radius **260 m**.
- Saat erupsi: mengiris hingga 14 monolit + stagger break. Selama aktif: **38 true damage tiap 0,24 detik** (±158 DPS), memperlambat Boss, memusnahkan proyektil musuh, meratakan monolit tiap 0,32 detik, dan **mengeksekusi** Boss bila HP ≤ **18%**.
- **King's Presence** di dalam domain: regen mana **2,4×**, cooldown **2× lebih cepat**, auto-heal **+8 HP/dtk**, damage masuk **−35%**, dan overcharge permanen.
- Shrine Dust otomatis penuh 5/5. Melepas **Fuga** di dalam domain memicu **Shibuya Thermobaric Apocalypse**: pilar api 520 m, +75% damage ke Boss, dan gelombang pembelah monolit.

### Fuga · Divine Flame (竈開)

Signature 34 mana (18 saat overcharge), cooldown 7,5 detik. Tekan **E / 3**.

- Membuka bola api tungku lalu membentuk **Anak Panah Api 4-Sayap** berheliks plasma selama 0,62 detik tanpa busur fisik.
- Panah melesat hingga **2.650 m**, melengkung mengejar Boss yang terlihat, dan meledak menjadi **Pilar Api Thermobaric 315 m+** yang selalu berakar di permukaan tanah.
- **Shrine Dust**: tebasan Cleave, Dismantle, dan WCS mengumpulkan hingga 5 stack; tiap stack memperbesar pilar dan menambah damage hingga **+45%**.
- Di dalam Malevolent Shrine, Fuga berubah menjadi apocalypse 520 m dengan +75% damage Boss.

### Air-Step · Chainsaw (空中跳躍 · 解の鎖鋸)

Utility 8 mana (+7 saat shred), 3 charge, recharge 0,95 detik.

- Ketuk **X / 2 / B** beruntun dalam 2,2 detik untuk tiga tahap: **Step I** Sonic Wake Tunnel 215 m/s → **Step II** 3 Bilah Dismantle Kipas 235 m/s → **Step III** **SKY-BREAKER** 255 m/s dengan X-Cross Dismantle yang membelah monolit.
- Gergaji Dismantle 3D menyala di kedua tangan; mencacah peluru Boss (+7 mana, +1 Shrine Dust) dan pinggiran batu yang terserempet.
- Melintas dekat Boss saat chainsaw aktif memicu **Shred Barrage 55 damage** + stagger dan membuka **Overcharged Cleave** selama 1,65 detik.
- Tahan tombol untuk Chainsaw Overdrive.

### Boogie Woogie · Fugi Yūgi (不義遊戯)

Utility 8 mana, **7 charge**, recharge 1,28 detik. Tepukan tangan "530.000 IQ".

- **Tap** untuk Smart Clap: otomatis memilih **Counter Swap** (menyelamatkanmu dari serangan yang hampir kena), **Delivery Clap** (mengantar Fuga/heavy orb yang meleset ke Boss), **Trap Pull** (menarik Boss kembali ke Shrine/Freeze Time), atau swap biasa.
- Arahkan ke ruang kosong untuk **Feint Clap** (0 mana, 0 charge) + **Cursed Pebble** yang memantul di lantai/pilar menuju titik buta Boss.
- **Tahan** singkat (0,16 detik) untuk **Slow-Mo Tactical Pair**: menukar posisi dua objek berbeda, misalnya Boss dengan batu yang di-imbue.
- Setelah dua pertukaran langsung, Feint Clap memicu **Mindgame Break**: menghancurkan Hex Guard Boss, flinch berat, dan membuka **1,45× Super Blindspot Crit**.
- **Polyrhythm** hingga 4 lapis mempercepat recharge +60% dan memperpanjang disorientasi Boss.
- Potongan monolit yang ditukar ke atas kepala Boss menghantam turun sebagai **Guillotine Crush**.

### RCT · Domain Amplification (反転術式 · 領域展延)

Utility 16 mana, cooldown 5,5 detik.

- **Tap**: **Reverse Cursed Technique** memulihkan +34 HP instan + 12 HP selama 1,5 detik (**total +46 HP**) dan langsung menghentikan knockback/ragdoll. Membuka jendela parry **0,42 detik**.
- **Tahan**: selubung **Domain Amplification** menetralkan **100% proyektil dan beam Boss**, termasuk Cataclysm Orb, tanpa damage, dan menyerap **+8 mana** per serangan.
- Parry di 0,42 detik pertama atau menyerap 3 serangan memicu **BLACK FLASH (黒閃)**: petir hitam-merah 135 damage + stagger break, memusnahkan peluru di sekitar, **+35 HP / +45 mana / +2 Shrine Dust**, lalu masuk **ZONE 120%** selama 8 detik (+20% kecepatan, +65% regen mana, cooldown 1,35× lebih cepat, overcharge permanen).
- Menahan tombol saat beam besar datang adalah cara paling aman membalas tanpa damage.

## Boss, Shield, dan Bertahan

- **HP Boss:** 2.400. Fase 2 di 65% HP, fase 3 di 32% HP; tiap transisi memicu intro singkat.
- **Serangan:** barrage Zoltraak, curved homing volley, 4 funnel orb, heavy orb charge, charged beam, **Cross-Laser Cage** (fase 2+), dan **Skyfall Meteor Rain** (fase 3). Selalu ada garis peringatan sebelum serangan besar.
- **Hex Guard Boss:** memblokir relik, tombak, dan sebagian beam. Kapak Royal Armory, stagger break, Weaken, Boogie Feint, dan damage besar bisa memecahnya.
- **Auto Hex Shield pemain:** panel heksagonal membentuk lengkungan dekat dalam radius **3,6 world unit** di sekitar karakter, bukan panel tunggal yang jauh di lintasan proyektil. Formasi mengikuti karakter dan arah ancaman; konfigurasi radius, ukuran, arah, dan jumlah panel berada di `src/defense/DefenseCatalog.ts`. Empat ancaman berbeda dalam 1,2 detik memicu **PRISM overcharge**; status ini punya jeda 1,35 detik sebelum bisa terpicu lagi.
- **Infinity Veil pemain:** bubble radius **4,2 world unit** di sekitar karakter. Pilih melalui **Grimoire → Kategori Defence** atau **Menu → Kontrol & Sandbox → Defence Aktif**, atau tekan `I` / `∞` sebagai shortcut. Tidak ada cooldown, durasi, atau konsumsi mana; mematikan Infinity mengembalikan Hex Aegis. Bubble menetralkan serangan Boss yang menyentuh batasnya, termasuk spawning di dalam bubble, ray/beam yang melewati radius serangan, dan area explosion yang menyentuh bubble. Clash beam yang sedang aktif dibatalkan tanpa damage, recoil, launch, atau reward. Serangan pemain tidak dinetralkan.
- **Perfect Dodge:** dash, Blink, atau Air-Step yang dimulai saat ancaman hampir mengenaimu memberi **overcharge 3,4 detik** — charge Beam/Dismantle instan serta biaya Beam, Salvo, Fuga, dan WCS setengah. Dash juga memantulkan peluru di sekitar titik mendarat (Blink) dan memberi **wall-kick** saat menabrak dinding.
- **Beam Clash:** saat beam pemain dan Boss bertemu, tahan atau tap FIRE untuk mendorong bar. Menang memberi damage besar dan peluang balasan; seri memicu burst di tengah.
- **Ground vs Flight:** di tanah regen mana 27/dtk dan tersedia slide; di udara 18/dtk. Beberapa spell mengubah mobilitas dan regen saat aktif (Shrine, RCT, WCS chant).

## Visual, Audio & Performa

- Semua model, relik, portal, monolit, puing, kawah, dan decal dibuat dari geometri Three.js dan shader GLSL kustom.
- Pipeline post-processing: bloom dua pass, komposit impact frame (halftone, silhouette, Dismantle, WCS, Shrine, Jugon), chromatic punch, flash, speed lines, dan tint khusus spell.
- Audio sepenuhnya prosedural: wind loop, sonic boom, denting hex, beam charge, ledakan, genta Enkidu, riak Gate, dan tembakan Ea.
- Tiga preset grafis mengatur DPR (High/Balanced/Lite), shadow map, jumlah partikel, dan detail trail. Perangkat sentuh otomatis memakai DPR lebih rendah dan default **Balanced**.
- Cap DPR: High ≤2,0 (mobile ≤1,35), Balanced ≤1,5 (mobile ≤1,05), Lite ≤1,0 (mobile ≤0,82).

## Menjalankan Lokal & Deploy GitHub Pages

```bash
npm install
npm run dev      # Dev server Vite (0.0.0.0:5173)
npm test         # 295 tes regresi combat, geometri, input, Limitless, defence, dan Grimoire (Node 22+)
npm run build    # Typecheck + build produksi ke dist/
npm run preview  # Preview build produksi (0.0.0.0:4173)
```

Build memecah Three.js ke chunk `three-*.js` yang bisa di-cache terpisah dari kode gameplay. Build statis siap pakai sudah tersedia di folder `docs/` dan **disinkronkan dengan source saat ini**. Setelah mengubah source:

1. Jalankan `npm run build`.
2. Salin isi `dist/` ke `docs/` (pertahankan `.nojekyll`, hapus aset hash lama).
3. Buka **Settings → Pages** di GitHub, pilih **Deploy from a branch** → branch yang memuat build → folder **`/docs`** → **Save**.

## Struktur Proyek

| Folder | Isi |
| --- | --- |
| `src/engine/` | `GameEngine` (loop, state, kamera, hitstop), `InputManager`, `AudioSystem`, `PostProcessor`, `CameraBoom` |
| `src/combat/` | `PlayerController`, `BossAI`, `ProjectileSystem`, `LimitlessSystem`, `Enkidu`, `Ea`, `CursedSpeech`, `RoyalDeluge`, `BoogieWoogie`, serta modul matematika peluru/gerak |
| `src/spells/` | Katalog 20 spell, registry perilaku `SpellBehavior`, config tuning, `GrimoireManager`, `JugonDeck`, geometri Gate of Babylon |
| `src/defense/` | Katalog defence pemain, konfigurasi formasi Hex Aegis, dan Infinity Veil |
| `src/vfx/` | 36 modul visual: shader, partikel, trail, impact frame, monumen Shrine, kawah, decal |
| `src/world/` | `ArenaWorld`, `DestructionSystem`, `MonolithSlicer` |
| `src/ui/` | `GrimoireUI`, `JugonDeckUI`, `SpeechHud`, helper DOM dirty-check (`dom.ts`) |
| `src/types/` | `HudState`, `SandboxConfig`, `BoxObstacle`, dan tipe bersama |
| `tools/` | 27 file tes Node (`node --experimental-strip-types --test`) |
| `docs/` | Build produksi untuk GitHub Pages |
| `references/` | Video referensi visual & catatan desain (tidak ikut build) |

## Catatan Pengembangan

- Katalog spell bersifat modular: tambahkan ID baru di `SPELL_ORDER` (`SpellTypes.ts`), definisi visual/teks di `SpellRegistry.ts`, dan perilaku cast di `SpellBehavior.ts`. Dispatch combat/HUD memakai behavior tersebut, bukan lagi perbandingan ID hard-coded.
- Katalog defence pemain berada di `src/defense/DefenseCatalog.ts`; Hex Aegis adalah entry default dan Infinity Veil memiliki sistem bubble terpisah. **Grimoire → Kategori Defence** menampilkan kartu kedua defence tersebut dan tersinkron dengan radio pair sandbox serta shortcut; Hex Guard Boss tetap memiliki placement terpisah dan tidak ikut terganti.
- Semua angka balance utama berada di file config: `GateOfBabylonConfig.ts`, `RoyalDelugePlan.ts`, `EaConfig.ts`, `EnkiduConfig.ts`, `CursedSpeechConfig.ts`, `BoogieWoogieConfig.ts`, `LimitlessConfig.ts`.
- Modul matematika murni (`GateOrbitMath`, `HomingFlight`, `FlightContact`, `EaSweep`, `TargetSight`, `SpeechBinding`) bebas DOM sehingga bisa dites di Node.
- Referensi visual tambahan dapat diletakkan di `references/`; lihat [catatan Cursed Speech](references/cursed-speech.md) dan [Ea](references/ea-enuma-elish.md).
- Pengaturan visual/sandbox belum disimpan ke perangkat; hanya deck Grimoire dan preset Jugon yang persisten.
