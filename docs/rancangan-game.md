# Jadilah Algoritma (Be The Algorithm) — Spesifikasi Teknis

## 1. Konsep Game
Pemain berperan sebagai sistem rekomendasi media sosial. Tugas utama pemain adalah menjaga satu pengguna virtual tetap *scrolling* selama mungkin dari pukul 21.00 sampai pagi demi mencetak **Ad Revenue**, tanpa membuatnya bosan (menutup aplikasi), marah (*uninstall*), atau ketiduran.

## 2. Tech Stack
- **Framework:** Next.js (App Router) + TypeScript
- **Styling & Animasi:** Tailwind CSS + Framer Motion + `lucide-react`
- **State Management:** React `useReducer` atau Zustand
- **Persistence:** `localStorage` (untuk *High Score* dan rekor durasi bertahan)
- **Audio (Opsional):** Web Audio API sederhana untuk efek klik, notifikasi, dan alarm bahaya

---

## 3. Struktur Folder
```text
src/
├── app/
│   └── page.tsx              # Layout utama (Split Screen)
├── components/
│   ├── VirtualPhone.tsx      # Layar HP user, avatar ekspresif, bubble pikiran
│   ├── StatBars.tsx          # 3 bar status (Dopamin, Emosi, Kantuk)
│   ├── AlgorithmDeck.tsx     # 4 kartu konten di tangan pemain + tombol Push
│   ├── RabbitHoleBadge.tsx   # Indikator kombo tema beruntun
│   └── GameOverModal.tsx     # Ringkasan skor, alasan user keluar, tombol retry
├── data/
│   └── cards.ts              # Daftar kartu konten (minimal 25-30 kartu)
├── types/
│   └── game.ts               # Definisi tipe TypeScript
└── hooks/
    └── useAlgorithmGame.ts   # Game loop (tick per detik), kalkulasi efek, RNG kartu
```

---

## 4. Data Model (`src/types/game.ts`)
```typescript
export type CardCategory = 'hiburan' | 'drama' | 'edukasi' | 'iklan' | 'absurd';

export interface ContentCard {
  id: string;
  title: string;
  category: CardCategory;
  dopamineDelta: number;   // Contoh: +15 atau -10
  rageDelta: number;       // Contoh: +25 (konten drama) atau -10 (kucing lucu)
  sleepinessDelta: number; // Contoh: +15 (edukasi panjang) atau -10 (konspirasi)
  revenue: number;         // Uang iklan ($) yang didapat
  userReaction: string;    // Komentar singkat user saat melihat konten ini
}

export interface GameState {
  status: 'idle' | 'playing' | 'gameover';
  gameOverReason?: 'bored' | 'rage_quit' | 'fell_asleep';
  timeMinutes: number;     // Mulai dari 21:00 (1260 menit)
  dopamine: number;        // 0 - 100 (Kalah jika <= 0)
  rage: number;            // 0 - 100 (Kalah jika >= 100)
  sleepiness: number;      // 0 - 100 (Kalah jika >= 100)
  revenue: number;         // Skor utama ($)
  streakCategory: CardCategory | null;
  streakCount: number;     // >= 3 memicu "Rabbit Hole" (2x Revenue & 1.5x efek)
  hand: ContentCard[];     // 4 kartu aktif yang bisa dipilih pemain
  currentFeed: ContentCard | null;
}
```

---

## 5. Mekanik Inti & Balancing
- **Passive Decay (Per Detik):**
  - `dopamine` turun `-2` per detik (user cepat bosan jika tidak disuguhi konten).
  - `sleepiness` naik `+1` per detik (meningkat jadi `+2` setelah lewat jam 01.00).
  - `rage` turun alami `-0.5` per detik.
  - Waktu bertambah (misal: 1 detik dunia nyata = 2 menit waktu game).
- **Mekanik *Rabbit Hole*:**
  - Jika pemain menyodorkan **3 kartu berkategori sama berturut-turut**, aktifkan mode *Echo Chamber*.
  - Efek: Pendapatan iklan (`revenue`) menjadi **2x lipat**, namun perubahan status (`dopamine`, `rage`, `sleepiness`) menjadi **1.5x lebih ekstrem**.
- **Kondisi Kalah (*Game Over*):**
  - `dopamine <= 0` → Alasan: *User bosan dan menutup aplikasi.*
  - `rage >= 100` → Alasan: *User emosi dan langsung uninstall aplikasi.*
  - `sleepiness >= 100` → Alasan: *User ketiduran sambil memegang HP.*

### Contoh Data Kartu (`src/data/cards.ts`)
| Judul Konten | Kategori | Dopamin | Emosi | Kantuk | Revenue | Reaksi User |
| :--- | :--- | :---: | :---: | :---: | :---: | :--- |
| Video Kucing Jatuh | `hiburan` | +15 | -10 | +5 | $0 | "Hehe lucu banget anjir" |
| Debat Panas Politik | `drama` | +20 | +30 | -15 | $5 | "Siapa sih yang pilih ini?!" |
| Iklan Game Palsu | `iklan` | -18 | +15 | +5 | $45 | "Skip ah, iklan mulu!" |
| Dokumenter Sejarah 40 Menit | `edukasi` | -5 | -15 | +25 | $2 | "Bagus sih, tapi ngantuk..." |
| Teori Konspirasi Jam 2 Pagi | `absurd` | +25 | +5 | -25 | $5 | "Tunggu, masuk akal juga..." |

---

## 6. Desain UI/UX
- **Layout:** *Split-screen* responsif.
  - **Kiri (User POV):** Tampilan layar ponsel terang/kasual dengan avatar pengguna yang ekspresinya berubah sesuai status dominan, ditambah *speech bubble* reaksi.
  - **Kanan (Algorithm Control Panel):** Dark UI ala *dashboard* analitik cyberpunk/tech berisi `StatBars`, indikator jam & `RabbitHoleBadge`, serta 4 kartu di `AlgorithmDeck`.
- **Feedback Visual:**
  - Layar ponsel bergetar (*shake*) saat `rage > 75`.
  - Efek *vignette* gelap perlahan saat `sleepiness > 75`.
  - Animasi teks uang terbang (`+$45`) saat kartu iklan berhasil masuk ke beranda user.

---

## 7. Checklist Eksekusi
1. Inisialisasi proyek Next.js + Tailwind CSS + Framer Motion + Lucide Icons.
2. Buat `src/types/game.ts` dan `src/data/cards.ts` berisi minimal 25 kartu variatif (pastikan distribusi RNG selalu memberi peluang kartu `iklan` muncul di tangan pemain).
3. Implementasikan `src/hooks/useAlgorithmGame.ts` menggunakan `setInterval` (1000ms) yang bersih dari *memory leak* serta fungsi `playCard(cardId)`.
4. Bangun komponen UI (`VirtualPhone`, `StatBars`, `AlgorithmDeck`, `RabbitHoleBadge`) dengan animasi transisi kartu saat di-klik.
5. Tambahkan `GameOverModal` berisi statistik sesi (*Durasi Bertahan*, *Total Revenue*, *Penyebab User Keluar*) serta penyimpanan *High Score* di `localStorage`.