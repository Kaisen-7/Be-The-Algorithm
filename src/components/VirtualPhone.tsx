'use client';

import { AnimatePresence, motion } from 'framer-motion';
import {
  BatteryCharging,
  Heart,
  MessageCircle,
  Moon,
  Share2,
  Signal,
  Smartphone,
  Wifi,
} from 'lucide-react';
import { CATEGORY_META } from '@/data/cards';
import { formatGameTime, LATE_NIGHT_TIME_MINUTES } from '@/hooks/useAlgorithmGame';
import type { ContentCard, GameState, RevenueGainEvent } from '@/types/game';

interface VirtualPhoneProps {
  status: GameState['status'];
  timeMinutes: number;
  dopamine: number;
  rage: number;
  sleepiness: number;
  streakCount: number;
  cardsPlayed: number;
  currentFeed: ContentCard | null;
  lastRevenueGain: RevenueGainEvent | null;
}

type AvatarMood = 'idle' | 'angry' | 'sleepy' | 'bored' | 'hypnotized' | 'engaged';

function getAvatarMood(
  status: GameState['status'],
  dopamine: number,
  rage: number,
  sleepiness: number,
  streakCount: number,
): AvatarMood {
  if (status === 'idle') return 'idle';
  if (rage > 75) return 'angry';
  if (sleepiness > 75) return 'sleepy';
  if (dopamine < 25) return 'bored';
  if (streakCount >= 3) return 'hypnotized';
  return 'engaged';
}

function UserAvatar({ mood }: { mood: AvatarMood }) {
  const bgMap: Record<AvatarMood, string> = {
    idle: 'bg-sky-100 border-sky-300',
    engaged: 'bg-emerald-100 border-emerald-300',
    hypnotized: 'bg-fuchsia-100 border-fuchsia-400',
    bored: 'bg-slate-200 border-slate-300',
    sleepy: 'bg-indigo-100 border-indigo-300',
    angry: 'bg-rose-100 border-rose-400',
  };

  const labelMap: Record<AvatarMood, string> = {
    idle: 'Siap Scroll',
    engaged: 'Asyik Scroll',
    hypnotized: 'Tersihir Feed',
    bored: 'Mulai Bosan',
    sleepy: 'Ngantuk Berat',
    angry: 'Emosi Memuncak',
  };

  return (
    <div className="flex flex-col items-center gap-1">
      <motion.div
        animate={
          mood === 'angry'
            ? { scale: [1, 1.06, 1] }
            : mood === 'hypnotized'
              ? { rotate: [0, -2, 2, 0] }
              : { y: [0, -2, 0] }
        }
        transition={{
          duration: mood === 'angry' ? 0.35 : 2.2,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className={`relative flex h-14 w-14 items-center justify-center rounded-full border-2 shadow-sm ${bgMap[mood]}`}
      >
        <svg viewBox="0 0 64 64" className="h-12 w-12" aria-label={labelMap[mood]}>
          {/* Kepala */}
          <circle
            cx="32"
            cy="32"
            r="22"
            fill={mood === 'angry' ? '#fecdd3' : '#fde68a'}
            stroke="#1e293b"
            strokeWidth="2.5"
          />

          {/* Mata sesuai mood */}
          {mood === 'angry' && (
            <>
              <path d="M19 23 L27 27" stroke="#991b1b" strokeWidth="3" strokeLinecap="round" />
              <path d="M45 23 L37 27" stroke="#991b1b" strokeWidth="3" strokeLinecap="round" />
              <circle cx="23" cy="29" r="2.8" fill="#1e293b" />
              <circle cx="41" cy="29" r="2.8" fill="#1e293b" />
              <path
                d="M23 44 Q32 37 41 44"
                fill="none"
                stroke="#991b1b"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </>
          )}

          {mood === 'sleepy' && (
            <>
              <path d="M19 29 Q23 32 27 29" fill="none" stroke="#1e293b" strokeWidth="2.8" strokeLinecap="round" />
              <path d="M37 29 Q41 32 45 29" fill="none" stroke="#1e293b" strokeWidth="2.8" strokeLinecap="round" />
              <ellipse cx="32" cy="43" rx="4" ry="5" fill="#1e293b" />
              <text x="45" y="18" fontSize="10" fontWeight="bold" fill="#4338ca">
                Z
              </text>
            </>
          )}

          {mood === 'bored' && (
            <>
              <line x1="19" y1="27" x2="27" y2="27" stroke="#475569" strokeWidth="2.2" strokeLinecap="round" />
              <line x1="37" y1="27" x2="45" y2="27" stroke="#475569" strokeWidth="2.2" strokeLinecap="round" />
              <circle cx="23" cy="30" r="2.2" fill="#475569" />
              <circle cx="41" cy="30" r="2.2" fill="#475569" />
              <line x1="25" y1="42" x2="39" y2="42" stroke="#475569" strokeWidth="2.8" strokeLinecap="round" />
            </>
          )}

          {mood === 'hypnotized' && (
            <>
              <circle cx="23" cy="28" r="5" fill="none" stroke="#a21caf" strokeWidth="2.2" />
              <circle cx="23" cy="28" r="1.8" fill="#a21caf" />
              <circle cx="41" cy="28" r="5" fill="none" stroke="#a21caf" strokeWidth="2.2" />
              <circle cx="41" cy="28" r="1.8" fill="#a21caf" />
              <path
                d="M25 40 Q32 46 39 40"
                fill="none"
                stroke="#701a75"
                strokeWidth="2.6"
                strokeLinecap="round"
              />
            </>
          )}

          {(mood === 'engaged' || mood === 'idle') && (
            <>
              <circle cx="23" cy="28" r="2.8" fill="#1e293b" />
              <circle cx="41" cy="28" r="2.8" fill="#1e293b" />
              <circle cx="24" cy="27" r="0.9" fill="#ffffff" />
              <circle cx="42" cy="27" r="0.9" fill="#ffffff" />
              <path
                d={mood === 'engaged' ? 'M23 39 Q32 47 41 39' : 'M25 40 Q32 43 39 40'}
                fill="none"
                stroke="#1e293b"
                strokeWidth="2.6"
                strokeLinecap="round"
              />
            </>
          )}
        </svg>
      </motion.div>
      <span className="text-[11px] font-semibold tracking-tight text-slate-600">
        {labelMap[mood]}
      </span>
    </div>
  );
}

export function VirtualPhone({
  status,
  timeMinutes,
  dopamine,
  rage,
  sleepiness,
  streakCount,
  cardsPlayed,
  currentFeed,
  lastRevenueGain,
}: VirtualPhoneProps) {
  const mood = getAvatarMood(status, dopamine, rage, sleepiness, streakCount);
  const isAngryShake = status === 'playing' && rage > 75;
  const isSleepyVignette = status === 'playing' && sleepiness > 75;
  const vignetteOpacity = isSleepyVignette
    ? Math.min(0.86, 0.25 + ((sleepiness - 75) / 25) * 0.61)
    : 0;
  const isLateNight = timeMinutes >= LATE_NIGHT_TIME_MINUTES;

  const speechText =
    status === 'idle'
      ? 'Bentar lagi tidur nih... cek HP sebentar deh sebelum merem.'
      : currentFeed
        ? currentFeed.userReaction
        : 'Hmm, ada tontonan seru nggak ya malam ini?';

  return (
    <div className="relative flex flex-col items-center justify-center">
      {/* Label sudut pandang User */}
      <div className="mb-3 flex items-center gap-2 rounded-full border border-slate-700/80 bg-slate-900/80 px-3.5 py-1 text-xs font-medium text-slate-300 shadow-sm">
        <Smartphone className="h-3.5 w-3.5 text-cyan-400" />
        <span>POV Pengguna • Layar HP Virtual</span>
      </div>

      {/* Animasi teks uang terbang saat iklan menghasilkan revenue */}
      <div className="pointer-events-none absolute top-14 right-4 z-30 h-20 w-36 overflow-visible">
        <AnimatePresence>
          {lastRevenueGain && status === 'playing' && (
            <motion.div
              key={lastRevenueGain.id}
              initial={{ opacity: 0, y: 18, scale: 0.8 }}
              animate={{
                opacity: [0, 1, 1, 0],
                y: [18, -8, -28, -48],
                scale: [0.85, 1.12, 1.05, 0.95],
              }}
              transition={{ duration: 1.15, ease: 'easeOut' }}
              className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 font-mono text-base font-extrabold shadow-lg ${
                lastRevenueGain.isRabbitHole
                  ? 'bg-fuchsia-500 text-white shadow-fuchsia-500/40 ring-2 ring-amber-300'
                  : 'bg-emerald-500 text-slate-950 shadow-emerald-500/40'
              }`}
            >
              <span>+${lastRevenueGain.amount}</span>
              {lastRevenueGain.isRabbitHole && (
                <span className="rounded bg-slate-950/30 px-1 text-[10px] uppercase">2x</span>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bingkai Ponsel (bergetar saat rage > 75) */}
      <motion.div
        animate={
          isAngryShake
            ? {
                x: [0, -5, 5, -4, 4, -2, 2, 0],
                rotate: [0, -1, 1, -0.8, 0.8, 0],
              }
            : { x: 0, rotate: 0 }
        }
        transition={
          isAngryShake
            ? { duration: 0.42, repeat: Infinity, ease: 'linear' }
            : { duration: 0.2 }
        }
        className={`relative w-full max-w-[min(22.5rem,100%)] rounded-[2.6rem] border-[7px] bg-slate-900 p-2 shadow-2xl transition-colors ${
          isAngryShake
            ? 'border-rose-500/90 shadow-rose-500/30'
            : 'border-slate-800 shadow-cyan-950/50'
        }`}
      >
        {/* Layar Ponsel Terang/Kasual */}
        <div className="relative flex min-h-128 flex-col overflow-hidden rounded-4xl sm:min-h-142.5 bg-linear-to-b from-slate-50 via-white to-slate-100 text-slate-900">
          {/* Status Bar Ponsel */}
          <div className="flex items-center justify-between border-b border-slate-200/80 bg-white/90 px-5 py-2.5 text-xs font-semibold text-slate-700 backdrop-blur">
            <div className="flex items-center gap-1.5">
              <span className="font-mono text-sm font-bold text-slate-900">
                {formatGameTime(timeMinutes)}
              </span>
              {isLateNight && (
                <span className="inline-flex items-center gap-0.5 rounded-full bg-indigo-100 px-1.5 py-0.5 text-[10px] font-bold text-indigo-700">
                  <Moon className="h-2.5 w-2.5" />
                  Larut
                </span>
              )}
            </div>
            {/* Notch */}
            <div className="hidden h-4 w-16 rounded-full bg-slate-900 min-[420px]:block sm:w-20" />
            <div className="flex items-center gap-1.5 text-slate-600">
              <Signal className="h-3.5 w-3.5" />
              <Wifi className="h-3.5 w-3.5" />
              <BatteryCharging className="h-4 w-4 text-emerald-600" />
            </div>
          </div>

          {/* Header Aplikasi Sosial Media */}
          <div className="flex items-center justify-between px-4 pt-3 pb-2">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-cyan-600">
                ScrollTok • For You
              </p>
              <p className="text-xs text-slate-500">Mode Pengawasan Algoritma</p>
            </div>
            {streakCount >= 3 && status === 'playing' && (
              <span className="animate-pulse rounded-full bg-fuchsia-600 px-2.5 py-0.5 text-[10px] font-bold text-white shadow-sm">
                ECHO CHAMBER
              </span>
            )}
          </div>

          {/* Avatar Ekspresif + Speech Bubble Reaksi */}
          <div className="mx-4 mt-1 flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50/90 p-3 shadow-xs">
            <div className="shrink-0">
              <UserAvatar mood={mood} />
            </div>
            <div className="relative flex-1 pt-0.5">
              <p className="mb-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Pikiran User
              </p>
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${cardsPlayed}-${speechText}`}
                  initial={{ opacity: 0, y: 6, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.22 }}
                  className="rounded-xl rounded-tl-sm border border-slate-200 bg-white px-3 py-2 text-sm font-medium leading-snug text-slate-800 shadow-xs"
                >
                  &ldquo;{speechText}&rdquo;
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Feed Konten Aktif di Layar HP */}
          <div className="flex flex-1 flex-col justify-between p-4">
            <AnimatePresence mode="wait">
              {currentFeed ? (
                <motion.div
                  key={`${currentFeed.id}-${cardsPlayed}`}
                  initial={{ opacity: 0, y: 26, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -24, scale: 0.96 }}
                  transition={{ duration: 0.25, ease: 'easeOut' }}
                  className="flex flex-1 flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-md"
                >
                  <div>
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide ${
                          CATEGORY_META[currentFeed.category].phonePillClass
                        }`}
                      >
                        {CATEGORY_META[currentFeed.category].label}
                      </span>
                      <span className="font-mono text-[11px] font-semibold text-slate-400">
                        {currentFeed.durationLabel ?? '0:30'}
                      </span>
                    </div>

                    {/* Visual Thumbnail Post */}
                    <div className="mb-3 flex h-36 flex-col items-center justify-center rounded-xl bg-linear-to-br from-slate-100 via-slate-50 to-cyan-50 border border-slate-200/80 px-4 text-center">
                      <span className="mb-2 text-5xl" role="img" aria-hidden="true">
                        {currentFeed.thumbnailEmoji ?? '📱'}
                      </span>
                      <h3 className="line-clamp-2 text-base font-extrabold leading-tight text-slate-900">
                        {currentFeed.title}
                      </h3>
                    </div>

                    <p className="text-xs font-semibold text-slate-500">
                      {currentFeed.creatorHandle ?? '@kreator.lokal'}
                    </p>
                  </div>

                  {/* Bar Interaksi Sosial Media */}
                  <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs font-semibold text-slate-500">
                    <span className="inline-flex items-center gap-1">
                      <Heart className="h-4 w-4 text-rose-500" />
                      {currentFeed.dopamineDelta > 15 ? '84.2K' : '12.4K'}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MessageCircle className="h-4 w-4 text-sky-500" />
                      {currentFeed.rageDelta > 15 ? '9.8K debat' : '642'}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Share2 className="h-4 w-4 text-emerald-600" />
                      Bagikan
                    </span>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="empty-feed"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex flex-1 flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-100/70 p-6 text-center"
                >
                  <span className="mb-2 text-4xl">📲</span>
                  <p className="text-sm font-bold text-slate-700">Beranda Masih Kosong</p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-500">
                    Pilih salah satu kartu di panel kontrol untuk menyuguhkan konten pertama ke pengguna.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Footer Indikator Bahaya di HP */}
            <div className="mt-3 flex items-center justify-between text-[11px] font-medium text-slate-400">
              <span>Target: Bertahan sampai pagi</span>
              {isAngryShake && (
                <span className="font-bold text-rose-600">User mulai marah!</span>
              )}
              {!isAngryShake && isSleepyVignette && (
                <span className="font-bold text-indigo-600">Mata mulai terpejam...</span>
              )}
            </div>
          </div>

          {/* Vignette Gelap Perlahan saat Sleepiness > 75 */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-500"
            style={{
              opacity: vignetteOpacity,
              background:
                'radial-gradient(circle at center, rgba(15,23,42,0.18) 20%, rgba(2,6,23,0.92) 85%, rgba(2,6,23,0.98) 100%)',
            }}
          />
        </div>
      </motion.div>
    </div>
  );
}
