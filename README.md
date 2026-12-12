# Jadilah Algoritma — Be The Algorithm

Game simulasi sistem rekomendasi media sosial berbasis **Next.js (App Router), TypeScript, Tailwind CSS, dan Framer Motion**.

**Main sekarang:** [be-the-algorithm.vercel.app](https://be-the-algorithm.vercel.app)

Pemain berperan sebagai algoritma pengumpan konten yang harus menjaga satu pengguna virtual tetap *scrolling* dari pukul **21:00** hingga pagi demi mencetak **Ad Revenue**, tanpa membuatnya bosan (`dopamine <= 0`), emosi lalu *uninstall* (`rage >= 100`), atau ketiduran (`sleepiness >= 100`).

## Fitur Utama

- **Split-screen interaktif:** POV ponsel pengguna dan *Algorithm Control Panel* bertema gelap. Di layar kecil panel kontrol tampil lebih dulu, dilengkapi HUD ringkas lengket (jam, revenue, dan tiga bar status) agar kartu langsung bisa dimainkan tanpa menggulir.
- **30 kartu konten (5 kategori):** `hiburan`, `drama`, `edukasi`, `iklan`, dan `absurd` — masing-masing 6 kartu.
- **Mekanik Rabbit Hole (Echo Chamber):** 3 kartu berkategori sama berturut-turut menggandakan *Ad Revenue* (`2x`) sekaligus memperbesar efek status (`1.5x`).
- **Peringatan risiko pada kartu:** kartu yang mendorong status ke zona kritis berlabel **Zona kritis**, dan yang langsung mengakhiri sesi berlabel **Berakhir sesi!** (proyeksi sudah termasuk pengali Rabbit Hole).
- **Jeda permainan:** tombol Jeda/Lanjut atau tombol `P`/`Esc`; permainan juga jeda otomatis saat tab disembunyikan.
- **Feedback visual & audio:** layar HP bergetar saat emosi tinggi (`rage > 75`), *vignette* gelap saat kantuk berat (`sleepiness > 75`), animasi uang terbang (`+$XX`), efek suara Web Audio API, dan penyimpanan *high score* di `localStorage`.
- **Aksesibilitas & responsif:** target sentuh minimal 44px, `aria-label` deskriptif pada kartu, `role="progressbar"` pada bar status, fokus keyboard terlihat, menghormati `prefers-reduced-motion`, dan aman terhadap *safe area* perangkat.

## Kontrol

| Aksi | Cara |
| --- | --- |
| Push kartu | Klik/ketuk kartu, atau tombol `1`–`4` |
| Jeda / lanjut | Tombol Jeda, atau `P` / `Esc` |
| Mulai / main lagi | Tombol di layar, atau `Enter` / `Space` |

## Menjalankan Secara Lokal

Butuh Node.js >= 20.9.

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

## Verifikasi

```bash
npm run lint
npm run build
npx tsc --noEmit
```

Catatan: `tsc` dijalankan setelah `build` karena tipe `LayoutProps` dihasilkan oleh Next.js saat build.

## Struktur Repo

```text
docs/
└── rancangan-game.md        # Spesifikasi teknis & balancing game
src/
├── app/
│   ├── page.tsx             # Layout utama + HUD + briefing
│   ├── layout.tsx           # Metadata, viewport, font
│   ├── globals.css          # Tailwind + aturan global
│   └── icon.svg             # Ikon aplikasi
├── components/
│   ├── VirtualPhone.tsx     # Layar HP user, avatar ekspresif, bubble pikiran
│   ├── StatBars.tsx         # 3 bar status (Dopamin, Emosi, Kantuk)
│   ├── AlgorithmDeck.tsx    # 4 kartu konten + peringatan risiko
│   ├── RabbitHoleBadge.tsx  # Indikator kombo Rabbit Hole
│   └── GameOverModal.tsx    # Ringkasan skor & tombol main lagi
├── data/cards.ts            # 30 kartu konten + metadata kategori
├── hooks/useAlgorithmGame.ts# Game loop, jeda, kalkulasi efek, high score
├── lib/sound.ts             # Efek suara Web Audio API
└── types/game.ts            # Definisi tipe TypeScript
```
