# HEAN — 3D Anime Aerial Magic Combat

Prototipe game **3D High-Speed Anime Magic Combat** berbasis WebGL (TypeScript + Three.js + Custom GLSL Shaders + Web Audio API), dirancang agar bisa dimainkan langsung di browser dan dideploy ke **GitHub Pages**.

## Fitur Utama

- **High-Speed 3D Free Flight & Air-Dash (`Shift`)**: Terbang bebas di arena monolith dengan *white ribbon trail*, *sonic boom air-break shockwave ring*, *dynamic FOV kick*, *anime speed lines*, dan *ground-skim debris trench*.
- **Auto-Defense Hexagonal Magic Shield**: Klaster perisai heksagonal biru-cyan menyala (*custom GLSL honeycomb shader*) muncul otomatis tepat di lintasan serangan musuh yang hampir mengenai pemain untuk memblokir dan membelokkan proyektil. Tahan **Klik Kanan (RMB)** untuk mengaktifkan *Overguard Reflect* dan memantulkan serangan langsung kembali ke Boss.
- **Gate of Babylon · Royal Armory**: Primary 0 mana dengan portal riak emas, empat relik emas bergagang yang tampil utuh sebelum melesat, dan jejak serat cahaya dengan taburan bintang emas. Gate masuk `HOMING` saat boss terlihat di layar tanpa batas jarak penguncian atau `CAM LOCK`, dan beralih ke `FREE` saat boss keluar layar atau tertutup monolith. Akuisisi diperbarui sampai relik lepas; relik `HOMING` tetap mengejar walau kamera menoleh, dan relik `FREE` tetap lurus. **Cascade** konvergen pada cast ke-8 dan **Fan** menyebar pada cast ke-16 (berulang). Enam hit tubuh memicu detonasi; Hex Guard maupun monolith tetap bisa menghentikan relik.
- **Gate of Babylon · Royal Deluge**: Pilihan **Heavy** yang bisa dipasang lewat **Grimoire**, terpisah dari Royal Armory. Tekan **RMB/F/Q** atau ketuk **DELUGE** sekali (**40 mana / 21 dtk cooldown sejak aktivasi**). **100 portal** terbuka dari dekat ke jauh; **699 relik** (559 pedang ilahi) melesat dalam tujuh lintasan, berpasangan tiap **44 ms**. Sayatan pedang, percikan tombak, dan dentuman kapak menambah retakan tekanan; stagger break memadamkan sigil persiapan dan mendorong Boss. Setelah Goldfall, **Royal Treasure** menjadi relik ke-700: formasi rentetan menutup. **Satu portal langit terpisah** terbuka di atas kolom Boss saat itu (`HOMING`) atau titik bidik awal (`FREE`), bukan menempel di atas pemain. Mulutnya mendatar, **menghadap ke tanah**, menaungi separuh arena, dan berada setidaknya **100 m** di atas portal rentetan tertinggi. Lingkaran portal terbentuk bertahap sebelum pedang emas **312 m** keluar dari ujungnya dan turun selama **2,68 dtk**. Kontak langsung dengan Boss di udara memicu impact frame ala proyektil dan menghempaskannya ke bawah tanpa damage tambahan. Saat ujung menyentuh lantai atau atap, muncul impact frame benturan dan satu ledakan emas. Gelombang permukaan dan dinding debu merambat hingga sekitar **280 m** sambil melontarkan puing; bilah menancap sebentar sebelum memudar, meninggalkan bekas tusukan emas hingga reset. Boss di dalam area yang ditandai (radius **108 m**) menerima **160 damage** dari benturan. Boss yang sudah terhempas ke bawah tidak dilontarkan kembali ke atas oleh gelombang itu. Durasi normal sekitar **20,9 dtk**. Pemain tetap bebas bergerak dan memakai Primary. Preset hanya mengubah detail visual. Deluge tidak mengisi mark Treasury.
- **Enkidu — Chains of Heaven (天の鎖)**: Signature pengikat Boss di tanah, di atap, maupun di udara. Celah cahaya merekah jadi portal beriak, lalu mata tombak dan rantai emas 3D mengunci Boss di titik kontak. Rantai ditarik kembali jika dilepas; benturan kuat mematahkannya dan melontarkan serpihan logam. Kamera tetap di bawah kendali pemain.
- **Cursed Speech · Jugon (呪言)**: Satu Signature dengan enam belas titah di Deck Jugon; pilih empat untuk tiap preset. Gelombang suara 3D berlapis mengguncang pandangan; tulisan Jepang muncul singkat di atas saat kata dilepas. [Catatan visual](references/cursed-speech.md).
- **Ea — Enuma Elish (天地乖離す開闢の星)**: Utility sinematik. Kunci emas mungil melayang dan membuka kisi merah berlapis. Pola padam dari atas ke bawah tanpa menyusut; setelah itu Ea terbentuk, mengisi bintang di ujungnya, dan melepas beam merah-hitam yang menghantam arena. [Catatan referensi](references/ea-enuma-elish.md).
- **Zoltraak Offensive Magic**: Tembakan cepat *magic bolts* (**Klik Kiri**) dan *Charged Giant Piercing Beam* (**Tahan `F` / `Q`**) dari lingkaran sihir berputar (*rotating ornate arcane sigil shader*).
- **Koreksi sihir pelacak**: Relik Babylon, Fuga, Rapid Lance, dan Octa-Halo Barrage mempertahankan lengkungan terbang semula. Jika lintasan akhir nyaris meleset, proyektil mengoreksi arah secara bertahap, dengan sedikit antisipasi saat boss menyilang cepat. Kontak dihitung sepanjang lintasan terhadap boss yang bergerak; pada hit langsung, pilar Fuga berpusat tepat di bawah posisi boss saat benturan.
- **Anime "Sakuga" VFX Pipeline**:
  - **2 Gaya Impact Frames** (*Radial Halftone B&W Manga Burst* & *High-Contrast Black Silhouette Flash*) + *Hitstop freeze-frames*.
  - **Cel-Shaded Anime Explosions** dengan *dark comic rim outline*, jarum percikan radial, dan kepulan asap.
  - **Dynamic 3D Rock Craters & Flying Debris** di permukaan tanah maupun dinding monolith.
- **3-Phase Archmage Boss Duel**: Rapid Zoltraak Barrage, 4 Orbiting Arcane Funnel Orbs, Curving Homing Bolts, Boss Hex Guard, dan Giant Cataclysm Charged Beam.
- **Procedural Web Audio SFX**: Seluruh suara (angin terbang, *sonic boom*, denting kristal *hex deflect*, *beam charge*, ledakan) disintesis secara real-time tanpa file audio eksternal.

## Mencoba finisher Royal Deluge

1. Di menu **Grimoire**, pilih **Gate of Babylon · Royal Deluge**, lalu pasang di slot **Heavy** pada deck yang ingin dipakai. Deck tersimpan tidak diubah otomatis.
2. Pilih **Mulai Duel**, lalu tekan **F** sekali di PC atau ketuk **DELUGE** sekali di layar sentuh. Kamu bisa tetap bergerak dan menembak selama rentetan.
3. Setelah **699 relik** (sekitar **17 detik permainan**), tengok ke portal langit di atas kolom sasaran. Seluruh finisher berlangsung langsung di arena, tanpa mengambil alih kamera duel. Cast batal jika duel berakhir sebelum benturan.

## Mencoba kombo Enkidu + Gate of Babylon

1. Di **Grimoire**, pasang **Enkidu — Chains of Heaven** di slot **Signature** dan **Gate of Babylon · Royal Armory** di slot **Primary** pada deck yang sama. Default dan deck tersimpan tidak diganti otomatis.
2. Saat Boss **terlihat dan dalam 180 m**, tekan **E / 3** atau ketuk **ENKIDU** (**26 mana sekali aktivasi**). Portal terbuka bertingkat di sekitar Boss agar rantai menyambar dari beberapa arah, bukan dari satu baris mendatar. Portal bawah menyesuaikan lantai atau atap dan lilitan tetap mengunci di badan Boss. Jika Boss bergerak, formasi mengantisipasi arahnya dan ujung rantai mengoreksi saat menyambar. Cast ditolak tanpa biaya jika sasaran tidak terlihat atau tidak ada ruang untuk portal. Jika portal sudah terbuka, Boss masih bisa keluar dari formasi sebelum rantai menutup.
3. Portal terbuka selama sekitar **0,4 dtk**, lalu rantai mengunci Boss setelah benar-benar menyambar. Serangan yang sedang disiapkan batal, tetapi tembakan dan beam yang sudah lepas tetap aktif. Tidak ada timer ikatan atau biaya pemeliharaan; lilitannya makin tebal di fase yang lebih tinggi. Rantai sendiri tidak memberi damage.
4. Saat terdengar dentang logam, **tahan FIRE / klik kiri** untuk menembakkan relik Gate. Hit biasa tidak melepas Boss; benturan terkonfirmasi seperti stagger break, ledakan Treasury, atau finisher Royal Deluge mematahkan rantai. Untuk melepas manual, tekan **E / 3** atau ketuk **ENKIDU** lagi. **Cooldown 3 dtk** mulai ketika sihir berakhir dan dibagi antar deck.

## Mencoba Ea — Enuma Elish

1. Pasang **Ea — Enuma Elish** di **Grimoire → Utility**. Utility bawaan dan deck tersimpan tidak diganti otomatis.
2. Tekan **X / 2 / B** atau ketuk **EA** sekali (**52 mana**). Kunci emas turun dari portal dan melayang tanpa tangan. *Mystic Geometric Pattern* mempertahankan kisi awal 57 m, lalu menambah panel dan cabang bertingkat hingga **216 m** dengan bentang sekitar **130 m**. Pola bertahan lebih dari 2 detik, lalu pudar dari puncak ke pangkal tanpa mengubah ukuran atau posisi. Cahaya emas menempa Ea sebelum drum, badai, petir, dan bola energi mulai menguat.
3. Kamu tetap bisa bergerak selama persiapan sekitar **14 detik**. Kisi berkobar merah; tiga drum mengaduk pusaran dan petir, lalu bola api berkilau terbentuk di mahkota Ea. Saat **SIAP** berakhir, tembakan menyala otomatis. **Gerakkan mouse atau geser layar untuk mengarahkan beam saat menyala.** Boss yang terlihat dekat bidikan memicu **LOCK** dan tetap diikuti meski kamu bergerak; Cam Lock memperlebar sudut tangkap. Gunakan tombol **EA** lagi saat beam menyala untuk membidik bebas sampai tembakan berakhir.
4. Beam bertahan **8 detik**, dengan penampang lebih lebar dan tanpa batas jarak tetap. Ia tertahan di lantai atau dinding gunung dan lanjut dari titik benturan bila monolit di depannya remuk. Kontak pertama mendorong Boss searah tembakan, lalu Boss tidak bergerak atau menyerang sampai beam padam. Boss menerima **32 damage saat kontak**, lalu **32 tiap 0,25 detik** selama berada dalam volume aktif. Arahkan menjauh untuk menghentikan damage; Boss tetap tertahan dan tidak terdorong dua kali. Bolt musuh yang menyentuh beam terurai. Lantai yang tersapu hangus; tembakan menukik meninggalkan retakan, debu, bara, dan puing. **Reset Arena** menghapus bekas itu dan memulihkan monolit. Beam reguler dan **Beam Clash** tetap terpisah dari Ea.
5. Ea baru terurai setelah beam padam. **Cooldown 5 detik** dibagi antar deck dan dimulai setelah Ea lenyap. Terhempas atau mengganti Utility sebelum tembakan membatalkan ritual dan memulai cooldown tanpa mengembalikan mana. Setelah beam menyala, ia selesai meski deck berganti atau duel berakhir.

## Cursed Speech · Deck Jugon

1. Buka **Grimoire → Deck Jugon → Atur Deck** dari menu utama atau pause. Pilih J1/J2, pilih slot, lalu pilih dari **enam belas titah** berkategori Kontrol, Gerak, Damage, dan Utilitas. Titah yang sudah terpasang akan bertukar posisi. Susunan, nama, dan preset aktif tersimpan di perangkat.
2. Pasang **Cursed Speech · Jugon** di slot **Signature** Deck A atau B. Palet empat titah hanya muncul saat Deck A/B yang aktif memakai Jugon. Ganti preset dengan **J** atau ketuk tombol **J1 / J2** di palet. Ini tidak mengganti Deck A/B dan tidak merapal.
3. Bidik sasaran titah, lalu tekan **4–7** atau ketuk kartu untuk merapal dari slot itu. **E / 3** atau tombol **JUGON** mengulang titah terakhir di preset aktif, atau slot pertama jika belum ada. Gelombang merambat hingga **190 m** dan tidak menembus medan.

| Tombol bawaan J1 | Titah | Efek saat gelombang mengenai Boss | Mana / cooldown |
| --- | --- | --- | --- |
| **4** | **Don’t Move** · 動くな (*Ugoku na*) | Boss terkunci sampai benturan langsung mengenainya atau kamu menjauh **254 m**. Proyektil yang sudah dilepas tetap berjalan. | 17 / 2,8 dtk |
| **5** | **Stop** · 止まれ (*Tomare*) | Boss dan semua proyektilnya, termasuk beam, berhenti. Proyektil tidak membahayakan selama beku; mereka melanjutkan lintasan ketika kamu menjauh **208 m**. Hit tidak membatalkan Stop. | 28 / 4,6 dtk |
| **6** | **Sleep** · 眠れ (*Nemure*) | Boss jatuh bila sedang terbang. Tidur hingga **6 detik** dan mengabaikan hit ringan. Hit berat seperti Dismantle atau impact awal beam langsung membangunkannya dan tetap memberi damage normal. Proyektil lama tidak ikut tertidur. | 31 / 4,1 dtk |
| **7** | **Run Away** · 逃げろ (*Nigero*) | Boss terhempas menjauh hingga **124 m**, atau berhenti lebih awal saat terhalang. Ini gerak paksa tanpa damage, knockback, atau ledakan benturan. | 21 / 3,2 dtk |

Titah lainnya bisa dipasang ke **slot mana saja**. Susunan bawaan dan simpanan J1/J2 tidak berubah.

| Titah | Efek saat gelombang mengenai Boss | Mana / cooldown |
| --- | --- | --- |
| **Silence** · 黙れ (*Damare*) | Memutus persiapan skill dan menonaktifkan serangan, funnel, serta Hex Guard selama **7 detik duel aktif**. Boss masih bisa bergerak dan naik/turun. Tembakan yang sudah lepas tidak ikut berhenti. | 27 / 6,4 dtk |
| **Weaken** · 衰えろ (*Otoroero*) | Memangkas seluruh kekuatan serangan Boss sebesar **50% selama 10 detik** (serangan fisik, proyektil, beam, maupun Beam Clash) sekaligus melemahkan ketahanan Hex Shield Boss sebesar **35%**. Proyektil yang dipantulkan via Return tetap memulihkan **100% damage aslinya** ke Boss. | 25 / 6,2 dtk |
| **Launch** · 舞い上がれ (*Maiagare*) | Sentakan vertikal hingga **182 m/dtk**, sekitar **132 m** lebih tinggi bila ruang bebas. Tidak memberi damage; kontrol pulih saat Boss mendarat di permukaan solid. | 22 / 3,9 dtk |
| **Come Here** · 来い (*Koi*) | Menarik Boss ke posisi pemain saat ini tanpa damage, berhenti pada jarak **16 m** atau lebih awal saat terbentur medan. | 20 / 3,6 dtk |
| **Blast Away** · 吹き飛べ (*Fukitobe*) | **170 damage** saat gelombang kena, lalu hempasan **448 m/dtk**. Bisa melesat sekitar **560 m** di jalur terbuka; benturan medan tidak memberi damage kedua. | 34 / 5,6 dtk |
| **Crush** · 潰れろ (*Tsuburero*) | Menghunjamkan Boss hingga **556 m/dtk**. Impact frame, hitstop, gelombang permukaan, dan puing muncul **saat Boss menghantam lantai atau atap**, bukan saat titah diucapkan. Tekanan tetap **24 damage tiap 0,4 dtk** selama maksimal **3,2 dtk** atau sampai Boss keluar dari zona beradius **25 m**. | 36 / 6 dtk |
| **Die** · 死ね (*Shine*) | Memerintahkan target mati seketika. Menghancurkan Funnel berenergi rendah seketika dan langsung mengalahkan Boss saat cadangan energi kutukannya goyah (**≤18% HP**, meningkat hingga **32% HP** saat Boss terkena Weaken, Silence, atau ikatan gerak). Jika ditahan energi kutukan tinggi, Boss tetap menerima **140–210 kerusakan internal** + pemecahan Hex Shield sementara perapal merasakan recoil tenggorokan non-mematikan. | 48 / 11,5 dtk |
| **Erase** · 消えろ (*Kiero*) | Menghapus eksistensi target, proyektil, beam, maupun rintangan non-bedrock yang tersapu **sepenuhnya dari arena** — objek benar-benar dicabut dari eksistensi dan *scene graph* tanpa puing ledakan atau sekadar disembunyikan. | 64 / 14,5 dtk |

| Titah Utilitas | Efek saat gelombang mengenai sasaran | Mana / cooldown |
| --- | --- | --- |
| **Break** · 砕けろ (*Kudakero*) | Hancurkan setiap pilar, bebatuan monolit arena, dan potongan batu yang tersapu pada permukaan terbuka (kecuali dinding gunung batas luar), tanpa efek langsung pada Boss. Objek di balik cover utuh tetap terlindungi pada cast yang sama. | 19 / 3,3 dtk |
| **Return** · 戻れ (*Modore*) | Kembalikan proyektil lepas apa pun yang tersapu gelombang **langsung ke arah Boss**, mengalihkan proyektil musuh untuk menghantam Boss dengan laju, **damage**, dan **efek benturan (impact/knockback/pierce)** yang sama seperti aslinya. | 26 / 4,4 dtk |
| **Scatter** · 散れ (*Chire*) | Sebar semua proyektil yang tersapu ke berbagai arah. Proyektil, laju, dan tim asal dipertahankan; tidak ada duplikasi atau penghancuran oleh titah. | 24 / 4,1 dtk |
| **Freeze Time** · 時よ止まれ (*Toki yo Tomare*) | Menghentikan waktu di kubah beradius **46 m** selama **7 detik** — membekukan Boss, proyektil, beam, dan puing/potongan batu fisik di dalamnya sementara pemain tetap bergerak bebas. Seluruh impuls serangan pemain terhadap Boss yang membeku ditumpuk dan meledak serentak saat waktu kembali berjalan. | 44 / 12,5 dtk |

Return dan Scatter berlaku untuk **proyektil lepas**, termasuk relic dan panah Fuga. Beam yang tertambat, senjata yang masih ditarik dari portal, dan pedang penutup Royal Deluge yang jatuh lewat animasi serangan bukan proyektil lepas. Jika Stop masih aktif, **Return** langsung melesatkan proyektil Boss yang tersapu kembali ke Boss, sedangkan **Scatter** menyimpan arah sebaran baru dan menahan proyektil Boss sampai Stop berakhir. Ketiga titah utilitas mengikuti bidikan saat dilepas tanpa menarik gelombang ke Boss.

Cooldown tiap titah mulai setelah gelombang dan efek **titah itu** selesai, dan tetap sama lintas preset serta Deck A/B. Titah lain tetap bisa dirapal saat yang sebelumnya aktif. Titah fisik terakhir yang mengenai Boss mengganti kendali gerak lama; **Silence berjalan terpisah** dan tidak membatalkan ikatan fisik. Mengganti preset tidak memutus persiapan, gelombang, atau efek. Enkidu atau Ea yang sudah mengikat Boss tetap mendapat prioritas.

## Kontrol (Mobile HP & PC)

### Mobile (HP — Otomatis Aktif di Layar Sentuh)
- **Floating Joystick (Sisi Kiri)**: Sentuh & seret area kiri layar untuk terbang 3D ke segala arah.
- **Geser Sisi Kanan**: Putar kamera 360° (mode **LOCK** aktif otomatis di HP untuk menjaga Boss tetap terbingkai).
- **FIRE**: Tahan untuk menembak *Zoltraak Bolts*, bisa digeser bersamaan untuk membidik.
- **DASH**: Ketuk untuk *Sonic Air-Dash* + *shockwave*.
- **Heavy**: Ketuk **DELUGE** untuk rentetan otomatis. Tahan **BEAM** sampai penuh, atau tahan lalu lepas **DISMANTLE**.
- **Signature**: Ketuk **ENKIDU** untuk mengikat atau melepas Boss. Jika **JUGON** terpasang, ketuk salah satu dari empat titah di bawah tengah. Ketuk **J1 / J2** untuk ganti preset.
- **Utility**: Ketuk **EA** sekali untuk memulai ritual. Arahkan kamera sebelum indikator **SIAP**.
- **REFLECT**: Tahan untuk mengaktifkan *Overguard Reflect* (memantulkan proyektil Auto-Hex Shield langsung balik ke Boss).
- **▲ NAIK / ▼ TURUN**: Atur ketinggian vertikal secara instan.
- **Tombol Cepat Atas**: `LOCK` (Target Lock-On), `SLOW` (Slow-Mo), `R` (Reset Arena), `☰` (Menu & Sandbox).

### PC (Keyboard & Mouse)
| Input | Aksi |
| --- | --- |
| `W A S D` | Terbang 3D ke arah kamera |
| `SPACE` / `CTRL` | Naik / Turun ketinggian |
| `SHIFT` | Sonic Air-Dash |
| `Klik Kiri` | Tembak Zoltraak Bolts |
| `RMB`, `F` atau `Q` | Tekan sekali untuk Royal Deluge; tahan untuk Beam / Dismantle |
| `E` / `3` | Gunakan Signature terpasang (toggle Enkidu; ulangi titah Jugon) |
| `4`–`7` | Ucapkan titah dari slot preset aktif saat Jugon terpasang |
| `J` | Ganti preset Jugon J1/J2 tanpa merapal |
| `X` / `2` / `B` | Gunakan Utility terpasang (Ea: tekan sekali, lalu bidik) |
| `Auto` | Auto-Defense Hex Shield (aktif otomatis saat serangan mendekat) |
| `Tahan Klik Kanan` | Overguard Reflect (pantulkan proyektil balik ke Boss) |
| `TAB` | Toggle Target Lock-On Boss |
| `R` / `T` / `ESC` | Reset Arena / Slow-Mo / Menu & Sandbox |

## Menjalankan Lokal & Deploy GitHub Pages

```bash
npm install
npm run dev      # Dev server lokal
npm test         # Regresi combat, geometri, dan Grimoire (Node 22+)
npm run build    # Typecheck + build produksi ke dist/
```

Build statis siap pakai sudah tersedia di folder `docs/`. Untuk menjalankan di GitHub Pages:
1. Buka **Settings → Pages** di repositori GitHub.
2. Pada **Source**, pilih **Deploy from a branch**.
3. Pilih branch yang memuat build dan folder **`/docs`**, lalu klik **Save**. Setelah mengubah source, jalankan `npm run build` dan salin isi `dist/` ke `docs/`, pertahankan `.nojekyll` dan hapus aset hash lama.
