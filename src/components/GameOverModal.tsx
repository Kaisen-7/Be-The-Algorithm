'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { Award, Clock, DollarSign, Flame, Moon, PowerOff, RotateCcw, Trophy } from 'lucide-react';
import { formatGameTime, formatSurvivalDuration } from '@/hooks/useAlgorithmGame';
import type { GameOverReason, HighScoreRecord } from '@/types/game';

interface GameOverModalProps {
  open: boolean;
  reason?: GameOverReason;
  revenue: number;
  timeMinutes: number;
  cardsPlayed: number;
  rabbitHoleTriggers: number;
  highScore: HighScoreRecord;
  isNewHighScore: boolean;
  onRetry: () => void;
}

const REASON_COPY: Record<
  GameOverReason,
  { title: string; description: string; badge: string; icon: React.ReactNode }
> = {
  bored: {
    title: 'User Bosan & Menutup Aplikasi',
    description:
      'Dopamin menyentuh angka 0. Feed terasa hambar sehingga pengguna mengunci layar dan meninggalkan aplikasi.',
    badge: 'DOPAMIN HABIS',
    icon: <PowerOff className="h-7 w-7 text-amber-400" />,
  },
  rage_quit: {
    title: 'User Emosi & Langsung Uninstall!',
    description:
      'Emosi memuncak hingga 100. Pengguna murka melihat linimasa dan menghapus aplikasimu beserta bintang 1 di store.',
    badge: 'RAGE QUIT',
    icon: <Flame className="h-7 w-7 text-rose-400" />,
  },
  fell_asleep: {
    title: 'User Ketiduran Memegang HP',
    description:
      'Kantuk mencapai 100. Ponsel terjatuh ke bantal dan sesi iklan malam ini resmi berakhir.',
    badge: 'KETIDURAN',
    icon: <Moon className="h-7 w-7 text-indigo-400" />,
  },
};

export function GameOverModal({
  open,
  reason = 'bored',
  revenue,
  timeMinutes,
  cardsPlayed,
  rabbitHoleTriggers,
  highScore,
  isNewHighScore,
  onRetry,
}: GameOverModalProps) {
  const info = REASON_COPY[reason];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-end justify-center overflow-y-auto bg-slate-950/80 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-md sm:items-center sm:p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.22 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="gameover-title"
            className="max-h-[calc(100dvh-1.5rem)] w-full max-w-lg overflow-y-auto rounded-3xl border border-slate-700/80 bg-slate-900 p-5 shadow-2xl shadow-cyan-950/50 sm:p-6"
          >
            {/* Header Alasan Keluar */}
            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-slate-700 bg-slate-800/90">
                {info.icon}
              </div>
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-rose-500/40 bg-rose-500/15 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-rose-300">
                    {info.badge}
                  </span>
                  {isNewHighScore && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/50 bg-amber-500/20 px-2.5 py-0.5 text-[10px] font-bold uppercase text-amber-300">
                      <Trophy className="h-3 w-3" />
                      Rekor Baru!
                    </span>
                  )}
                </div>
                <h2 id="gameover-title" className="mt-1.5 text-lg font-extrabold text-white sm:text-xl">{info.title}</h2>
                <p className="mt-1 text-sm leading-relaxed text-slate-400">{info.description}</p>
              </div>
            </div>

            {/* Statistik Sesi */}
            <div className="mt-6 grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-3.5">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-300">
                  <DollarSign className="h-4 w-4" />
                  <span>Total Ad Revenue</span>
                </div>
                <p className="mt-1 font-mono text-2xl font-extrabold text-white">${revenue}</p>
              </div>

              <div className="rounded-2xl border border-cyan-500/30 bg-cyan-500/10 p-3.5">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-cyan-300">
                  <Clock className="h-4 w-4" />
                  <span>Durasi Bertahan</span>
                </div>
                <p className="mt-1 font-mono text-2xl font-extrabold text-white">
                  {formatSurvivalDuration(timeMinutes)}
                </p>
                <p className="text-[11px] text-cyan-200/70">
                  Berhenti pukul {formatGameTime(timeMinutes)}
                </p>
              </div>

              <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-3">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  Konten Dipush
                </p>
                <p className="mt-0.5 font-mono text-lg font-bold text-slate-200">
                  {cardsPlayed} kartu
                </p>
              </div>

              <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-3">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  Trigger Rabbit Hole
                </p>
                <p className="mt-0.5 font-mono text-lg font-bold text-fuchsia-300">
                  {rabbitHoleTriggers}x kombo
                </p>
              </div>
            </div>

            {/* Rekor Terbaik (localStorage) */}
            <div className="mt-4 flex items-center justify-between rounded-2xl border border-slate-800 bg-slate-950/90 px-4 py-3 text-xs">
              <div className="flex items-center gap-2 font-semibold text-amber-300">
                <Award className="h-4 w-4" />
                <span>Rekor Terbaik Tersimpan</span>
              </div>
              <div className="font-mono font-bold text-slate-200">
                ${highScore.bestRevenue} • {Math.floor(highScore.bestDurationMinutes / 60)}j{' '}
                {highScore.bestDurationMinutes % 60}m
              </div>
            </div>

            {/* Tombol Retry */}
            <button
              type="button"
              autoFocus
              onClick={onRetry}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-linear-to-r from-cyan-400 to-emerald-400 px-5 py-3.5 text-sm font-extrabold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:brightness-110 active:scale-[0.99]"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Main Lagi (Mulai Pukul 21:00)</span>
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
