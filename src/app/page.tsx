'use client';

import { useEffect } from 'react';
import {
  Activity,
  Clock,
  Cpu,
  DollarSign,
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
    startGame,
    playCard,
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

      if (state.status === 'playing') {
        const keyIndex = Number(event.key) - 1;
        if (keyIndex >= 0 && keyIndex < state.hand.length) {
          event.preventDefault();
          playCard(state.hand[keyIndex].id);
        }
      } else if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        startGame();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [state.status, state.hand, playCard, startGame]);

  const isLateNight = state.timeMinutes >= LATE_NIGHT_TIME_MINUTES;

  return (
    <main className="cyber-grid relative min-h-screen overflow-x-hidden bg-slate-950 text-slate-100">
      {/* Dekorasi glow latar belakang */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden"
      >
        <div className="absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 h-96 w-96 rounded-full bg-fuchsia-500/10 blur-3xl" />
      </div>

      <div className="relative mx-auto flex max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        {/* Header Dashboard Atas */}
        <header className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-800/90 bg-slate-900/85 px-5 py-4 shadow-xl backdrop-blur">
          <div className="flex items-center gap-3.5">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-500/40 bg-cyan-500/15 text-cyan-300 shadow-inner">
              <Cpu className="h-6 w-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-extrabold tracking-tight text-white sm:text-xl">
                  Jadilah Algoritma
                </h1>
                <span className="rounded-md border border-cyan-500/30 bg-cyan-500/10 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-cyan-300">
                  Be The Algorithm
                </span>
              </div>
              <p className="text-xs text-slate-400">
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
                <p className="mt-0.5 font-mono text-base font-extrabold text-emerald-300">
                  ${state.revenue}
                </p>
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
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700 bg-slate-950 text-slate-300 transition hover:border-cyan-500/50 hover:text-cyan-300"
            >
              {state.soundEnabled ? (
                <Volume2 className="h-4 w-4" />
              ) : (
                <VolumeX className="h-4 w-4 text-slate-500" />
              )}
            </button>

            {/* Tombol Start / Restart cepat */}
            {state.status === 'playing' && (
              <button
                type="button"
                onClick={resetGame}
                title="Reset sesi ke menu awal"
                className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-950 px-3 text-xs font-bold text-slate-300 transition hover:border-rose-500/50 hover:text-rose-300"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset</span>
              </button>
            )}
          </div>
        </header>

        {/* Split-Screen Utama: Kiri (User POV HP) | Kanan (Algorithm Control Panel) */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(340px,420px)_1fr]">
          {/* Kolom Kiri: HP Virtual User */}
          <section className="rounded-3xl border border-slate-800/80 bg-slate-900/50 p-5 shadow-xl backdrop-blur">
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
          <section className="flex flex-col gap-4 rounded-3xl border border-slate-800/90 bg-slate-900/75 p-5 shadow-2xl backdrop-blur">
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
                    state.status === 'playing'
                      ? 'animate-ping bg-emerald-400'
                      : 'bg-slate-600'
                  }`}
                />
                {state.status === 'playing'
                  ? 'Engine Aktif • Streaming Feed'
                  : state.status === 'gameover'
                    ? 'Sesi Terputus'
                    : 'Menunggu Aktivasi'}
              </span>
            </div>

            {/* 3 Bar Status */}
            <StatBars
              dopamine={state.dopamine}
              rage={state.rage}
              sleepiness={state.sleepiness}
              timeMinutes={state.timeMinutes}
            />

            {/* Indikator Kombo Rabbit Hole */}
            <RabbitHoleBadge
              streakCategory={state.streakCategory}
              streakCount={state.streakCount}
            />

            {/* Area Dek Kartu atau Layar Briefing Awal */}
            {state.status === 'idle' ? (
              <div className="flex flex-col justify-between gap-5 rounded-2xl border border-cyan-500/30 bg-linear-to-br from-slate-950 via-slate-900 to-cyan-950/30 p-6">
                <div className="space-y-3">
                  <span className="inline-block rounded-full border border-cyan-400/40 bg-cyan-500/10 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-cyan-300">
                    Briefing Shift Malam (21:00)
                  </span>
                  <h2 className="text-xl font-extrabold text-white">
                    Kendalikan Perhatian Pengguna, Cetak Ad Revenue Maksimal!
                  </h2>
                  <p className="text-sm leading-relaxed text-slate-300">
                    Setiap detik dopamin user terus turun dan rasa kantuk merangkak naik
                    (semakin cepat setelah lewat pukul <span className="font-mono font-bold text-indigo-300">01:00</span>).
                    Pilih 1 dari 4 kartu konten di tanganmu untuk menjaga keseimbangan psikologisnya.
                  </p>

                  <div className="grid grid-cols-1 gap-2.5 pt-1 text-xs sm:grid-cols-3">
                    <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3">
                      <p className="font-bold text-emerald-300">Jaga Dopamin &gt; 0</p>
                      <p className="mt-1 text-slate-400">
                        Jika nol, user bosan dan langsung menutup aplikasi.
                      </p>
                    </div>
                    <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3">
                      <p className="font-bold text-rose-300">Tahan Emosi &lt; 100</p>
                      <p className="mt-1 text-slate-400">
                        Drama dan iklan berlebih bikin user emosi &amp; uninstall.
                      </p>
                    </div>
                    <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3">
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
                  className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-linear-to-r from-cyan-400 to-emerald-400 px-6 py-4 text-sm font-extrabold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:brightness-110 active:scale-[0.99]"
                >
                  <Play className="h-4 w-4 fill-current" />
                  <span>Mulai Shift Algoritma (21:00)</span>
                </button>
              </div>
            ) : (
              <AlgorithmDeck
                hand={state.hand}
                disabled={state.status !== 'playing'}
                streakCategory={state.streakCategory}
                streakCount={state.streakCount}
                onPlayCard={playCard}
              />
            )}
          </section>
        </div>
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
  );
}
