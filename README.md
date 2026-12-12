# Be-The-Algorithm

**Jadilah Algoritma (Be The Algorithm)** adalah game simulasi sistem rekomendasi media sosial berbasis Next.js (App Router), TypeScript, Tailwind CSS, dan Framer Motion.

Pemain berperan sebagai algoritma pengumpan konten yang harus menjaga satu pengguna virtual tetap *scrolling* dari pukul **21:00** hingga pagi demi mencetak **Ad Revenue**, tanpa membuatnya bosan (`dopamine <= 0`), emosi lalu *uninstall* (`rage >= 100`), atau ketiduran (`sleepiness >= 100`).

## Fitur Utama

- **Split-Screen Interaktif:** POV ponsel pengguna di sisi kiri dan *Algorithm Control Panel* bertema gelap di sisi kanan.
- **30 Kartu Konten (5 Kategori):** `hiburan`, `drama`, `edukasi`, `iklan`, dan `absurd`.
- **Mekanik Rabbit Hole (Echo Chamber):** 3 kartu berkategori sama berturut-turut menggandakan *Ad Revenue* (`2x`) sekaligus memperbesar efek status (`1.5x`).
- **Feedback Visual & Audio:** Layar HP bergetar saat emosi tinggi (`rage > 75`), *vignette* gelap saat kantuk berat (`sleepiness > 75`), animasi uang terbang (`+$XX`), efek suara Web Audio API, dan penyimpanan *High Score* di `localStorage`.

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

## Verifikasi Build

```bash
npx tsc --noEmit
npm run lint
npm run build
```
