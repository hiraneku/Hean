# HEAN — 3D Anime Aerial Magic Combat

Prototipe game **3D High-Speed Anime Magic Combat** berbasis WebGL (TypeScript + Three.js + Custom GLSL Shaders + Web Audio API), dirancang agar bisa dimainkan langsung di browser dan dideploy ke **GitHub Pages**.

## Fitur Utama

- **High-Speed 3D Free Flight & Air-Dash (`Shift`)**: Terbang bebas di arena monolith dengan *white ribbon trail*, *sonic boom air-break shockwave ring*, *dynamic FOV kick*, *anime speed lines*, dan *ground-skim debris trench*.
- **Auto-Defense Hexagonal Magic Shield**: Klaster perisai heksagonal biru-cyan menyala (*custom GLSL honeycomb shader*) muncul otomatis tepat di lintasan serangan musuh yang hampir mengenai pemain untuk memblokir dan membelokkan proyektil. Tahan **Klik Kanan (RMB)** untuk mengaktifkan *Overguard Reflect* dan memantulkan serangan langsung kembali ke Boss.
- **Gate of Babylon · Royal Armory**: Primary 0 mana dengan portal riak emas, empat relik emas bergagang yang tampil utuh sebelum melesat, dan jejak serat cahaya dengan taburan bintang emas. Gate masuk `HOMING` saat boss terlihat di layar tanpa batas jarak penguncian atau `CAM LOCK`, dan beralih ke `FREE` saat boss keluar layar atau tertutup monolith. Akuisisi diperbarui sampai relik lepas; relik `HOMING` tetap mengejar walau kamera menoleh, dan relik `FREE` tetap lurus. **Cascade** konvergen pada cast ke-8 dan **Fan** menyebar pada cast ke-16 (berulang). HUD menunjukkan jarak boss, `NEXT`, `HOMING`/`FREE`, dan durasi Treasury. Enam hit tubuh memicu detonasi; Hex Guard maupun monolith tetap bisa menghentikan relik.
- **Gate of Babylon · Royal Deluge**: Pilihan **Heavy** di Grimoire, terpisah dari Royal Armory. Tekan **RMB/F/Q** atau ketuk **DELUGE** sekali (**40 mana / 21 dtk cooldown sejak aktivasi**). **100 portal** terbuka dari dekat ke jauh, termasuk di luar layar. Setelah bukaan selesai, setiap portal menembakkan **7 relik** dengan mengisi ulang di mulut yang sama. Total **700 relik fisik** (559 pedang ilahi) melesat berpasangan tiap **44 ms**, kecuali Royal Treasure yang menutup rentetan sendiri. Jejak berpilin dan serpihan emas mengambil gaya Royal Armory. Aktif sekitar **16,8 dtk** termasuk pembukaan. Hantaman beruntun bisa memecah Hex Guard, merobohkan monolit rapuh, dan menginterupsi serangan Boss dengan stagger. Royal Treasure memberi **160 damage** dan melontarkan Boss pada hit langsung; Hex dan batu masih bisa mencegatnya. Formasi dan mode bidik dikunci saat aktivasi (`HOMING` jika Boss terlihat, `FREE` jika tidak). Pemain tetap bisa bergerak dan memakai Primary. Semua preset memakai ritme, jumlah, dan kekuatan yang sama; Deluge tidak mengisi mark Treasury.
- **Zoltraak Offensive Magic**: Tembakan cepat *magic bolts* (**Klik Kiri**) dan *Charged Giant Piercing Beam* (**Tahan `F` / `Q`**) dari lingkaran sihir berputar (*rotating ornate arcane sigil shader*).
- **Koreksi sihir pelacak**: Relik Babylon, Fuga, Rapid Lance, dan Octa-Halo Barrage mempertahankan lengkungan terbang semula. Jika lintasan akhir nyaris meleset, proyektil mengoreksi arah secara bertahap, dengan sedikit antisipasi saat boss menyilang cepat. Kontak dihitung sepanjang lintasan terhadap boss yang bergerak; pada hit langsung, pilar Fuga berpusat tepat di bawah posisi boss saat benturan.
- **Anime "Sakuga" VFX Pipeline**:
  - **2 Gaya Impact Frames** (*Radial Halftone B&W Manga Burst* & *High-Contrast Black Silhouette Flash*) + *Hitstop freeze-frames*.
  - **Cel-Shaded Anime Explosions** dengan *dark comic rim outline*, jarum percikan radial, dan kepulan asap.
  - **Dynamic 3D Rock Craters & Flying Debris** di permukaan tanah maupun dinding monolith.
- **3-Phase Archmage Boss Duel**: Rapid Zoltraak Barrage, 4 Orbiting Arcane Funnel Orbs, Curving Homing Bolts, Boss Hex Guard, dan Giant Cataclysm Charged Beam.
- **Procedural Web Audio SFX**: Seluruh suara (angin terbang, *sonic boom*, denting kristal *hex deflect*, *beam charge*, ledakan) disintesis secara real-time tanpa file audio eksternal.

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
