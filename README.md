# HEAN — 3D Anime Aerial Magic Combat

Prototipe game **3D High-Speed Anime Magic Combat** berbasis WebGL (TypeScript + Three.js + Custom GLSL Shaders + Web Audio API), dirancang agar bisa dimainkan langsung di browser dan dideploy ke **GitHub Pages**.

## Fitur Utama

- **High-Speed 3D Free Flight & Air-Dash (`Shift`)**: Terbang bebas di arena monolith dengan *white ribbon trail*, *sonic boom air-break shockwave ring*, *dynamic FOV kick*, *anime speed lines*, dan *ground-skim debris trench*.
- **Auto-Defense Hexagonal Magic Shield**: Klaster perisai heksagonal biru-cyan menyala (*custom GLSL honeycomb shader*) muncul otomatis tepat di lintasan serangan musuh yang hampir mengenai pemain untuk memblokir dan membelokkan proyektil. Tahan **Klik Kanan (RMB)** untuk mengaktifkan *Overguard Reflect* dan memantulkan serangan langsung kembali ke Boss.
- **「王の財宝」 Gate of Babylon (Gilgamesh)**: Volley relik emas dari Treasury — shuffle-bag Sword/Spear/Axe/Royal Treasure, formasi **ROYAL FAN** (3 Gate menyebar) & **ROYAL CASCADE** (4 Gate konvergen), bonus *surround* saat banyak Gate hidup, **Treasury Mark** (6 mark → detonasi emas), orbit ring lebar 6–9 m yang berputar dengan jarak sudut minimal + anti-tumpuk, serta 「全門解放」 FULL TREASURY UNSEALING: 10 detik gerombolan gerbang emas (hingga 140 riak + 10 gerbang nyata) menembak otomatis, koreografi cinematic 5-beat (DRAWN → PEEK + glint → WIND-UP → SNAP → flight), portal tilt ke kamera, occlusion dim, 3 PointLight emas berbagi, pooled trail, ring kesiapan Gate di reticle, dan debug overlay orbit (menu Sandbox).
- **Zoltraak Offensive Magic**: Tembakan cepat *magic bolts* (**Klik Kiri**) dan *Charged Giant Piercing Beam* (**Tahan `F` / `Q`**) dari lingkaran sihir berputar (*rotating ornate arcane sigil shader*).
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
- **BEAM**: Tahan untuk *charge* & menembakkan *Giant Piercing Beam*.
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
| `Tahan F` atau `Q` | Charge & Tembak Giant Piercing Beam |
| `Auto` | Auto-Defense Hex Shield (aktif otomatis saat serangan mendekat) |
| `Tahan Klik Kanan` | Overguard Reflect (pantulkan proyektil balik ke Boss) |
| `TAB` | Toggle Target Lock-On Boss |
| `R` / `T` / `ESC` | Reset Arena / Slow-Mo / Menu & Sandbox |

## Menjalankan Lokal & Deploy GitHub Pages

```bash
npm install
npm run dev      # Dev server lokal
npm run build    # Typecheck + build produksi ke dist/
```

Build statis siap pakai sudah tersedia di folder `docs/`. Untuk menjalankan di GitHub Pages:
1. Buka **Settings → Pages** di repositori GitHub.
2. Pada **Source**, pilih **Deploy from a branch**.
3. Pilih branch `arena/33d2f7fa-hean` (atau `main` setelah di-merge) dan folder **`/docs`**, lalu klik **Save**.
