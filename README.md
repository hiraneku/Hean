# HEAN — 3D Anime Aerial Magic Combat

Prototipe game **3D High-Speed Anime Magic Combat** berbasis WebGL (TypeScript + Three.js + Custom GLSL Shaders + Web Audio API), dirancang agar bisa dimainkan langsung di browser dan dideploy ke **GitHub Pages**.

## Fitur Utama

- **High-Speed 3D Free Flight & Air-Dash (`Shift`)**: Terbang bebas di arena monolith dengan *white ribbon trail*, *sonic boom air-break shockwave ring*, *dynamic FOV kick*, *anime speed lines*, dan *ground-skim debris trench*.
- **Auto-Defense Hexagonal Magic Shield**: Klaster perisai heksagonal biru-cyan menyala (*custom GLSL honeycomb shader*) muncul otomatis tepat di lintasan serangan musuh yang hampir mengenai pemain untuk memblokir dan membelokkan proyektil. Tahan **Klik Kanan (RMB)** untuk mengaktifkan *Overguard Reflect* dan memantulkan serangan langsung kembali ke Boss.
- **Gate of Babylon · Royal Armory**: Primary 0 mana dengan portal riak emas, empat relik emas bergagang yang tampil utuh sebelum melesat, dan jejak serat cahaya dengan taburan bintang emas. Gate masuk `HOMING` saat boss terlihat di layar tanpa batas jarak penguncian atau `CAM LOCK`, dan beralih ke `FREE` saat boss keluar layar atau tertutup monolith. Akuisisi diperbarui sampai relik lepas; relik `HOMING` tetap mengejar walau kamera menoleh, dan relik `FREE` tetap lurus. **Cascade** konvergen pada cast ke-8 dan **Fan** menyebar pada cast ke-16 (berulang). HUD menunjukkan jarak boss, `NEXT`, `HOMING`/`FREE`, dan durasi Treasury. Enam hit tubuh memicu detonasi; Hex Guard maupun monolith tetap bisa menghentikan relik.
- **Gate of Babylon · Royal Deluge**: Pilihan **Heavy** terpisah dari Royal Armory. Tekan **RMB/F/Q** atau ketuk **DELUGE** sekali (**40 mana / 21 dtk cooldown sejak aktivasi**). **100 portal** terbuka dari dekat ke jauh; **699 relik** (559 pedang ilahi) melesat dalam tujuh lintasan, berpasangan tiap **44 ms**. Sayatan pedang, percikan tombak, dan dentuman kapak menambah retakan tekanan; stagger break memadamkan sigil persiapan dan mendorong Boss. Setelah Goldfall, **Royal Treasure** menjadi relik ke-700: formasi rentetan menutup. **Satu portal langit terpisah** terbuka di atas kolom Boss saat itu (`HOMING`) atau titik bidik awal (`FREE`), bukan menempel di atas pemain. Mulutnya mendatar, **menghadap ke tanah**, menaungi separuh arena, dan berada setidaknya **100 m** di atas portal rentetan tertinggi. Pedang emas setinggi **288 m** turun lurus, ujung dulu, selama **1,36 dtk**. Jika bilah menyentuh Boss yang sedang terbang, Boss langsung terhempas ke bawah tanpa menghentikan pedang. Baru ketika ujungnya menyentuh lantai atau atap, impact frame, dentuman, dan ledakan emas muncul bersamaan. Gelombang permukaan dan dinding debu merambat hingga sekitar **280 m** sambil melontarkan puing; bilah tetap terlihat menancap sebelum memudar. Boss di dalam area yang ditandai (radius **108 m**) menerima **160 damage** dari benturan. Boss yang sudah terhempas ke bawah tidak dilontarkan kembali ke atas oleh gelombang itu. Durasi normal sekitar **19,4 dtk**. Pemain tetap bebas bergerak dan memakai Primary. Preset hanya mengubah detail visual. Deluge tidak mengisi mark Treasury.
- **Zoltraak Offensive Magic**: Tembakan cepat *magic bolts* (**Klik Kiri**) dan *Charged Giant Piercing Beam* (**Tahan `F` / `Q`**) dari lingkaran sihir berputar (*rotating ornate arcane sigil shader*).
- **Koreksi sihir pelacak**: Relik Babylon, Fuga, Rapid Lance, dan Octa-Halo Barrage mempertahankan lengkungan terbang semula. Jika lintasan akhir nyaris meleset, proyektil mengoreksi arah secara bertahap, dengan sedikit antisipasi saat boss menyilang cepat. Kontak dihitung sepanjang lintasan terhadap boss yang bergerak; pada hit langsung, pilar Fuga berpusat tepat di bawah posisi boss saat benturan.
- **Anime "Sakuga" VFX Pipeline**:
  - **2 Gaya Impact Frames** (*Radial Halftone B&W Manga Burst* & *High-Contrast Black Silhouette Flash*) + *Hitstop freeze-frames*.
  - **Cel-Shaded Anime Explosions** dengan *dark comic rim outline*, jarum percikan radial, dan kepulan asap.
  - **Dynamic 3D Rock Craters & Flying Debris** di permukaan tanah maupun dinding monolith.
- **3-Phase Archmage Boss Duel**: Rapid Zoltraak Barrage, 4 Orbiting Arcane Funnel Orbs, Curving Homing Bolts, Boss Hex Guard, dan Giant Cataclysm Charged Beam.
- **Procedural Web Audio SFX**: Seluruh suara (angin terbang, *sonic boom*, denting kristal *hex deflect*, *beam charge*, ledakan) disintesis secara real-time tanpa file audio eksternal.

## Mencoba finisher Royal Deluge

1. Di menu, pastikan kartu **Royal Deluge** menampilkan `Heavy · Deck … · DELUGE`. Deck A baru sudah memasangnya. Jika deck tersimpan memakai spell lain, pilih **Pasang Deluge** untuk mengganti slot Heavy di deck aktif saja.
2. Pilih **Mulai Duel**, lalu tekan **F** sekali di PC atau ketuk **DELUGE** sekali di layar sentuh. Kamu bisa tetap bergerak dan menembak selama rentetan.
3. Setelah **699 relik** (sekitar **17 detik permainan**), portal langit terpisah terbuka di atas sasaran dan terlihat utuh pada tayangan samping **Royal Treasure**. Tayangan langsung ini memperlihatkan portal yang sama di dunia tanpa mengubah bidikan. Portal terbuka hampir satu detik sebelum pedang mulai turun selama **1,36 detik**, lalu menghantam permukaan satu kali. Jika duel berakhir sebelum itu, cast terhenti.

## Kontrol (Mobile HP & PC)

### Mobile (HP — Otomatis Aktif di Layar Sentuh)
- **Floating Joystick (Sisi Kiri)**: Sentuh & seret area kiri layar untuk terbang 3D ke segala arah.
- **Geser Sisi Kanan**: Putar kamera 360° (mode **LOCK** aktif otomatis di HP untuk menjaga Boss tetap terbingkai).
- **FIRE**: Tahan untuk menembak *Zoltraak Bolts*, bisa digeser bersamaan untuk membidik.
- **DASH**: Ketuk untuk *Sonic Air-Dash* + *shockwave*.
- **Heavy**: Ketuk **DELUGE** untuk rentetan otomatis. Tahan **BEAM** sampai penuh, atau tahan lalu lepas **DISMANTLE**.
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
| `Auto` | Auto-Defense Hex Shield (aktif otomatis saat serangan mendekat) |
| `Tahan Klik Kanan` | Overguard Reflect (pantulkan proyektil balik ke Boss) |
| `TAB` | Toggle Target Lock-On Boss |
| `R` / `T` / `ESC` | Reset Arena / Slow-Mo / Menu & Sandbox |

## Menjalankan Lokal & Deploy GitHub Pages

```bash
npm install
npm run dev      # Dev server lokal
npm test         # Regresi orbit, formasi, homing, kontak, dan VFX Gate (Node 22+)
npm run build    # Typecheck + build produksi ke dist/
```

Build statis siap pakai sudah tersedia di folder `docs/`. Untuk menjalankan di GitHub Pages:
1. Buka **Settings → Pages** di repositori GitHub.
2. Pada **Source**, pilih **Deploy from a branch**.
3. Pilih branch yang memuat build dan folder **`/docs`**, lalu klik **Save**. Setelah mengubah source, jalankan `npm run build` dan salin isi `dist/` ke `docs/`, pertahankan `.nojekyll` dan hapus aset hash lama.
