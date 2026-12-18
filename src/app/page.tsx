'use client';

import { useEffect, useState } from 'react';
import { motion, MotionConfig } from 'framer-motion';
import {
  Activity,
  Clock,
  Cpu,
  DollarSign,
  Pause,
  Play,
  RotateCcw,
  Trophy,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { AlgorithmDeck } from '@/components/AlgorithmDeck';
import { GameOverModal } from '@/components/GameOverModal';
import { RabbitHoleBadge } from '@/components/RabbitHoleBadge';
import { StatBars } from '@/components/StatBars';
import { VirtualPhone } from '@/components/VirtualPhone';
import {
  formatGameTime,
  formatSurvivalDuration,
  LATE_NIGHT_TIME_MINUTES,
  useAlgorithmGame,
} from '@/hooks/useAlgorithmGame';

export default function HomePage() {
  const {
    state,
    highScore,
    isNewHighScore,
    isPaused,
    startGame,
    playCard,
    togglePause,
    resetGame,
    toggleSound,
  } = useAlgorithmGame();

  // Shortcut keyboard: 1-4 untuk push kartu saat bermain; Enter/Space untuk mulai atau ulangi
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.repeat) return;
      const target = event.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) {
        return;
      }

      if (state.status === 'playing' && (event.key === 'p' || event.key === 'P' || event.key === 'Escape')) {
        event.preventDefault();
        togglePause();
      } else if (state.status === 'playing' && !isPaused) {
        const keyIndex = Number(event.key) - 1;
        if (keyIndex >= 0 && keyIndex < state.hand.length) {
          event.preventDefault();
          playCard(state.hand[keyIndex].id);
        }
      } else if (state.status !== 'playing' && (event.key === 'Enter' || event.key === ' ')) {
        event.preventDefault();
        startGame();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [state.status, state.hand, isPaused, playCard, startGame, togglePause]);

  const [hintDismissed, setHintDismissed] = useState(false);
  const isLateNight = state.timeMinutes >= LATE_NIGHT_TIME_MINUTES;
  const criticalHint =
    state.status === 'playing' && !isPaused
      ? state.dopamine < 25
        ? 'Dopamin kritis — pengguna hampir bosan! Push kartu Hiburan atau Absurd sekarang.'
        : state.rage > 75
          ? 'Emosi pengguna tinggi — hampir uninstall! Hindari Drama/Iklan, push Edukasi atau Hiburan ringan.'
          : state.sleepiness > 75
            ? 'Pengguna hampir tertidur! Push konten yang menurunkan kantuk (pil Kantuk hijau).'
            : null
      : null;

  return (
    <MotionConfig reducedMotion="user">
    <main className="cyber-grid relative min-h-dvh overflow-x-hidden bg-slate-950 text-slate-100">
      {/* Dekorasi glow latar belakang */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden"
      >
        <div className="absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 h-96 w-96 rounded-full bg-fuchsia-500/10 blur-3xl" />
      </div>

      <div className="relative mx-auto flex max-w-7xl flex-col gap-4 px-3 pt-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:gap-6 sm:px-6 sm:py-6 lg:px-8 lg:py-8">
        {/* Header Dashboard Atas */}
        <header className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-white/[0.08] bg-white/[0.04] px-4 py-3.5 shadow-[0_18px_50px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:gap-4 sm:px-5 sm:py-4">
          <div className="flex items-center gap-3.5">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-500/40 bg-cyan-500/15 text-cyan-300 shadow-inner">
              <Cpu className="h-6 w-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="bg-linear-to-r from-white via-cyan-200 to-emerald-300 bg-clip-text text-lg font-extrabold tracking-tight text-transparent sm:text-2xl">
                  Jadilah Algoritma
                </h1>
                <span className="hidden rounded-md border border-cyan-500/30 bg-cyan-500/10 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-cyan-300 min-[420px]:inline">
                  Be The Algorithm
                </span>
              </div>
              <p className="hidden text-xs text-slate-400 sm:block">
                Jaga pengguna tetap scrolling dari pukul 21:00 sampai pagi demi Ad Revenue.
              </p>
            </div>
          </div>

          {/* Telemetri Jam, Revenue, High Score & Kontrol */}
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            {/* Jam Game */}
            <div
              className={`flex items-center gap-2 rounded-xl border px-3 py-2 ${
                isLateNight
                  ? 'border-indigo-500/50 bg-indigo-500/15 text-indigo-200'
                  : 'border-slate-800 bg-slate-950/90 text-slate-200'
              }`}
            >
              <Clock className="h-4 w-4 text-cyan-400" />
              <div className="leading-none">
                <p className="font-mono text-sm font-extrabold">
                  {formatGameTime(state.timeMinutes)}
                </p>
                <p className="mt-0.5 text-[10px] text-slate-400">
                  {state.status === 'idle'
                    ? 'Siap mulai'
                    : formatSurvivalDuration(state.timeMinutes)}
                </p>
              </div>
            </div>

            {/* Ad Revenue */}
            <div className="flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-3.5 py-2">
              <DollarSign className="h-4 w-4 text-emerald-400" />
              <div className="leading-none">
                <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-300/80">
                  Ad Revenue
                </p>
                <motion.p
                  key={state.revenue}
                  initial={{ scale: 1.18 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.25, ease: 'easeOut' }}
                  className="mt-0.5 origin-left font-mono text-base font-extrabold text-emerald-300"
                >
                  ${state.revenue}
                </motion.p>
              </div>
            </div>

            {/* High Score */}
            <div className="hidden items-center gap-2 rounded-xl border border-amber-500/30 bg-amber-500/10 px-3 py-2 sm:flex">
              <Trophy className="h-4 w-4 text-amber-400" />
              <div className="leading-none">
                <p className="text-[10px] font-bold uppercase tracking-wider text-amber-300/80">
                  Rekor
                </p>
                <p className="mt-0.5 font-mono text-sm font-bold text-amber-200">
                  ${highScore.bestRevenue}
                </p>
              </div>
            </div>

            {/* Toggle Audio */}
            <button
              type="button"
              onClick={toggleSound}
              aria-label={state.soundEnabled ? 'Matikan efek suara' : 'Nyalakan efek suara'}
              title={state.soundEnabled ? 'Suara Aktif' : 'Suara Nonaktif'}
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-700 bg-slate-950 text-slate-300 transition hover:border-cyan-500/50 hover:text-cyan-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/80"
            >
              {state.soundEnabled ? (
                <Volume2 className="h-4 w-4" />
              ) : (
                <VolumeX className="h-4 w-4 text-slate-400" />
              )}
            </button>

            {/* Tombol Jeda / Lanjut */}
            {state.status === 'playing' && (
              <button
                type="button"
                onClick={togglePause}
                aria-label={isPaused ? 'Lanjutkan permainan' : 'Jeda permainan'}
                title={isPaused ? 'Lanjut (P)' : 'Jeda (P)'}
                className={`inline-flex h-11 items-center gap-1.5 rounded-xl border px-3 text-xs font-bold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/80 ${
                  isPaused
                    ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-300'
                    : 'border-slate-700 bg-slate-950 text-slate-300 hover:border-cyan-500/50 hover:text-cyan-300'
                }`}
              >
                {isPaused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
                <span>{isPaused ? 'Lanjut' : 'Jeda'}</span>
              </button>
            )}

            {/* Tombol Start / Restart cepat */}
            {state.status === 'playing' && (
              <button
                type="button"
                onClick={resetGame}
                title="Reset sesi ke menu awal"
                className="inline-flex h-11 items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-950 px-3 text-xs font-bold text-slate-300 transition hover:border-rose-500/50 hover:text-rose-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/80"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset</span>
              </button>
            )}
          </div>
        </header>

        {/* HUD ringkas lengket: status kritis tetap terlihat saat memilih kartu di layar kecil */}
        {state.status === 'playing' && (
          <div className="sticky top-2 z-40 rounded-2xl border border-slate-700/80 bg-slate-900/95 px-3.5 py-2.5 shadow-xl backdrop-blur lg:hidden">
            <div className="flex items-center justify-between gap-3 font-mono text-xs font-bold">
              <span className="inline-flex items-center gap-1.5 text-slate-200">
                <Clock className="h-3.5 w-3.5 text-cyan-400" />
                {formatGameTime(state.timeMinutes)}
              </span>
              <span className="text-emerald-300">${state.revenue}</span>
              <span className={isPaused ? 'text-amber-300' : 'text-slate-400'}>
                {isPaused ? 'JEDA' : formatSurvivalDuration(state.timeMinutes)}
              </span>
            </div>
            <div className="mt-2 grid grid-cols-3 gap-2" aria-hidden="true">
              {[
                { label: 'Dop', value: state.dopamine, danger: state.dopamine < 25, fill: 'bg-emerald-400' },
                { label: 'Emosi', value: state.rage, danger: state.rage > 75, fill: 'bg-rose-400' },
                { label: 'Kantuk', value: state.sleepiness, danger: state.sleepiness > 75, fill: 'bg-indigo-400' },
              ].map((bar) => (
                <div key={bar.label}>
                  <div className="mb-1 flex items-center justify-between text-[10px] font-semibold text-slate-400">
                    <span>{bar.label}</span>
                    <span className={bar.danger ? 'font-bold text-rose-300' : ''}>
                      {Math.round(bar.value)}
                    </span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-slate-800">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${bar.danger ? 'animate-pulse bg-rose-500' : bar.fill}`}
                      style={{ width: `${Math.max(0, Math.min(100, bar.value))}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Split-Screen Utama: HP pengguna | Panel kontrol.
            Di layar kecil panel kontrol tampil lebih dulu agar kartu langsung
            bisa dimainkan tanpa menggulir melewati HP virtual. */}

        <div className="grid grid-cols-1 items-start gap-4 sm:gap-6 lg:grid-cols-[minmax(340px,420px)_1fr]">
          {/* Kolom Kiri: HP Virtual User */}
          <section aria-label="Ponsel virtual pengguna" className="order-2 rounded-[2rem] border border-white/[0.08] bg-white/[0.03] p-3 shadow-[0_18px_50px_rgba(0,0,0,0.4)] backdrop-blur-xl sm:p-5 lg:order-1">
            <VirtualPhone
              status={state.status}
              timeMinutes={state.timeMinutes}
              dopamine={state.dopamine}
              rage={state.rage}
              sleepiness={state.sleepiness}
              streakCount={state.streakCount}
              cardsPlayed={state.cardsPlayed}
              currentFeed={state.currentFeed}
              lastRevenueGain={state.lastRevenueGain}
            />
          </section>

          {/* Kolom Kanan: Algorithm Control Panel */}
          <section aria-label="Panel kontrol algoritma" className="order-1 flex flex-col gap-4 rounded-[2rem] border border-white/[0.08] bg-white/[0.04] p-3.5 shadow-[0_18px_50px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:p-5 lg:order-2">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <Activity className="h-4 w-4 text-cyan-400" />
                <span className="font-mono text-xs font-bold uppercase tracking-widest text-cyan-300">
                  Algorithm Control Panel v1.0
                </span>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
                <span
                  className={`h-2 w-2 rounded-full ${
                    state.status === 'playing' && !isPaused
                      ? 'animate-ping bg-emerald-400'
                      : state.status === 'playing'
                        ? 'bg-amber-400'
                        : 'bg-slate-600'
                  }`}
                />
                {state.status === 'playing'
                  ? isPaused
                    ? 'Engine Jeda'
                    : 'Engine Aktif • Streaming Feed'
                  : state.status === 'gameover'
                    ? 'Sesi Terputus'
                    : 'Menunggu Aktivasi'}
              </span>
            </div>

            {/* 3 Bar Status — di layar kecil digantikan HUD ringkas lengket
                agar kartu rekomendasi lebih cepat terjangkau */}
            <div className="hidden lg:block">
              <StatBars
                dopamine={state.dopamine}
                rage={state.rage}
                sleepiness={state.sleepiness}
                timeMinutes={state.timeMinutes}
              />
            </div>

            {/* Indikator Kombo Rabbit Hole */}
            <RabbitHoleBadge
              streakCategory={state.streakCategory}
              streakCount={state.streakCount}
            />

            {/* Area Dek Kartu atau Layar Briefing Awal */}
            {state.status === 'idle' ? (
              <div className="flex flex-col justify-between gap-5 rounded-3xl border border-cyan-400/25 bg-linear-to-br from-cyan-500/[0.1] via-slate-900/80 to-fuchsia-500/[0.08] p-4 shadow-inner sm:p-6">
                <div className="space-y-3">
                  <span className="inline-block rounded-full border border-cyan-400/40 bg-cyan-500/10 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-cyan-300">
                    Briefing Shift Malam (21:00)
                  </span>
                  <h2 className="text-xl font-extrabold leading-snug text-white sm:text-2xl">
                    Kendalikan Perhatian Pengguna, Cetak Ad Revenue Maksimal!
                  </h2>
                  <p className="text-sm leading-relaxed text-slate-300">
                    Setiap detik dopamin user terus turun dan rasa kantuk merangkak naik
                    (semakin cepat setelah lewat pukul <span className="font-mono font-bold text-indigo-300">01:00</span>).
                    Pilih 1 dari 4 kartu konten di tanganmu untuk menjaga keseimbangan psikologisnya.
                  </p>

                  <div className="grid grid-cols-1 gap-2.5 pt-1 text-xs sm:grid-cols-3">
                    <div className="rounded-2xl border border-white/[0.08] bg-black/30 p-3.5 backdrop-blur">
                      <p className="font-bold text-emerald-300">Jaga Dopamin &gt; 0</p>
                      <p className="mt-1 text-slate-400">
                        Jika nol, user bosan dan langsung menutup aplikasi.
                      </p>
                    </div>
                    <div className="rounded-2xl border border-white/[0.08] bg-black/30 p-3.5 backdrop-blur">
                      <p className="font-bold text-rose-300">Tahan Emosi &lt; 100</p>
                      <p className="mt-1 text-slate-400">
                        Drama dan iklan berlebih bikin user emosi &amp; uninstall.
                      </p>
                    </div>
                    <div className="rounded-2xl border border-white/[0.08] bg-black/30 p-3.5 backdrop-blur">
                      <p className="font-bold text-fuchsia-300">Kombo Rabbit Hole</p>
                      <p className="mt-1 text-slate-400">
                        3 konten sejenis beruntun = 2x Revenue &amp; 1.5x efek status!
                      </p>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={startGame}
                  className="inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-full bg-linear-to-r from-cyan-400 via-emerald-400 to-lime-300 px-6 py-4 text-base font-extrabold text-slate-950 shadow-[0_14px_40px_rgba(34,211,238,0.4)] transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200 active:scale-[0.99]"
                >
                  <Play className="h-4 w-4 fill-current" />
                  <span>Mulai Shift Algoritma (21:00)</span>
                </button>
              </div>
            ) : (
              <>
                {isPaused && state.status === 'playing' && (
                  <div
                    role="status"
                    className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-500/40 bg-amber-500/10 px-4 py-3"
                  >
                    <p className="text-sm font-semibold text-amber-200">
                      Permainan dijeda — waktu dan status pengguna berhenti.
                    </p>
                    <button
                      type="button"
                      onClick={togglePause}
                      className="inline-flex h-11 items-center gap-1.5 rounded-xl bg-amber-400 px-4 text-xs font-extrabold text-slate-950 transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-200"
                    >
                      <Play className="h-3.5 w-3.5 fill-current" />
                      Lanjutkan
                    </button>
                  </div>
                )}
                {!hintDismissed && state.status === 'playing' && state.cardsPlayed < 3 && (
                  <div
                    role="status"
                    className="flex items-center justify-between gap-3 rounded-2xl border border-cyan-500/40 bg-cyan-500/10 px-4 py-2.5"
                  >
                    <p className="text-xs leading-relaxed text-cyan-100 sm:text-sm">
                      <strong>Cara main:</strong> ketuk 1 kartu untuk mendorongnya ke feed
                      pengguna. Jaga Dopamin jangan sampai 0, Emosi dan Kantuk jangan
                      sampai 100 — bertahanlah sampai pagi!
                    </p>
                    <button
                      type="button"
                      onClick={() => setHintDismissed(true)}
                      aria-label="Tutup panduan"
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-cyan-200 hover:bg-cyan-500/20"
                    >
                      ✕
                    </button>
                  </div>
                )}
                {criticalHint && (
                  <p
                    role="alert"
                    className="animate-pulse rounded-2xl border border-rose-500/60 bg-rose-500/10 px-4 py-2.5 text-xs font-bold leading-relaxed text-rose-200 sm:text-sm"
                  >
                    ⚠️ {criticalHint}
                  </p>
                )}
                <AlgorithmDeck
                  hand={state.hand}
                  disabled={state.status !== 'playing' || isPaused}
                  streakCategory={state.streakCategory}
                  streakCount={state.streakCount}
                  dopamine={state.dopamine}
                  rage={state.rage}
                  sleepiness={state.sleepiness}
                  onPlayCard={playCard}
                />
                <p className="text-[11px] leading-relaxed text-slate-400">
                  Pil angka pada kartu menunjukkan perubahan status: hijau membantu, merah
                  merugikan. Kartu berlabel{' '}
                  <span className="font-bold text-amber-300">Zona kritis</span> mendorong status
                  ke ambang bahaya, dan{' '}
                  <span className="font-bold text-rose-300">Berakhir sesi!</span> langsung
                  mengakhiri permainan.
                </p>
              </>
            )}
          </section>
        </div>

        <footer className="pb-1 text-center text-[11px] text-slate-400">
          Jadilah Algoritma — satire interaktif tentang ekonomi perhatian. Rekor tersimpan
          lokal di peramban ini.
        </footer>
      </div>

      {/* Modal Game Over */}
      <GameOverModal
        open={state.status === 'gameover'}
        reason={state.gameOverReason}
        revenue={state.revenue}
        timeMinutes={state.timeMinutes}
        cardsPlayed={state.cardsPlayed}
        rabbitHoleTriggers={state.rabbitHoleTriggers}
        highScore={highScore}
        isNewHighScore={isNewHighScore}
        onRetry={startGame}
      />
    </main>
    </MotionConfig>
  );
}
