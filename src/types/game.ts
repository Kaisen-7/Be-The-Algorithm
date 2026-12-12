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
  creatorHandle?: string;  // Nama akun kreator di feed HP
  durationLabel?: string;  // Label durasi singkat (misal 0:18 / 40:12)
  thumbnailEmoji?: string; // Ikon visual feed di HP
}

export type GameOverReason = 'bored' | 'rage_quit' | 'fell_asleep';

export interface RevenueGainEvent {
  id: number;
  amount: number;
  isRabbitHole: boolean;
}

export interface GameState {
  status: 'idle' | 'playing' | 'gameover';
  gameOverReason?: GameOverReason;
  timeMinutes: number;     // Mulai dari 21:00 (1260 menit)
  dopamine: number;        // 0 - 100 (Kalah jika <= 0)
  rage: number;            // 0 - 100 (Kalah jika >= 100)
  sleepiness: number;      // 0 - 100 (Kalah jika >= 100)
  revenue: number;         // Skor utama ($)
  streakCategory: CardCategory | null;
  streakCount: number;     // >= 3 memicu "Rabbit Hole" (2x Revenue & 1.5x efek)
  hand: ContentCard[];     // 4 kartu aktif yang bisa dipilih pemain
  currentFeed: ContentCard | null;
  cardsPlayed: number;
  rabbitHoleTriggers: number;
  lastRevenueGain: RevenueGainEvent | null;
  soundEnabled: boolean;
}

export interface HighScoreRecord {
  bestRevenue: number;
  bestDurationMinutes: number;
  updatedAt: string;
}
