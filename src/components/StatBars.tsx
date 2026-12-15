'use client';

import { AlertTriangle, Flame, Moon, Sparkles } from 'lucide-react';
import { LATE_NIGHT_TIME_MINUTES } from '@/hooks/useAlgorithmGame';

interface StatBarsProps {
  dopamine: number;
  rage: number;
  sleepiness: number;
  timeMinutes: number;
}

interface BarConfig {
  id: string;
  label: string;
  value: number;
  danger: boolean;
  dangerLabel: string;
  rateLabel: string;
  fillClass: string;
  textClass: string;
  icon: React.ReactNode;
}

export function StatBars({ dopamine, rage, sleepiness, timeMinutes }: StatBarsProps) {
  const isLateNight = timeMinutes >= LATE_NIGHT_TIME_MINUTES;

  const bars: BarConfig[] = [
    {
      id: 'dopamine',
      label: 'Dopamin',
      value: dopamine,
      danger: dopamine < 25,
      dangerLabel: 'Hampir bosan! (≤ 0 kalah)',
      rateLabel: '-2 / dtk',
      fillClass:
        dopamine < 25
          ? 'bg-linear-to-r from-rose-500 to-amber-400'
          : 'bg-linear-to-r from-cyan-500 to-emerald-400',
      textClass: dopamine < 25 ? 'text-rose-400' : 'text-emerald-300',
      icon: <Sparkles className="h-4 w-4 text-emerald-400" />,
    },
    {
      id: 'rage',
      label: 'Emosi (Rage)',
      value: rage,
      danger: rage > 75,
      dangerLabel: 'Rawan uninstall! (≥ 100 kalah)',
      rateLabel: '-0.5 / dtk',
      fillClass:
        rage > 75
          ? 'bg-linear-to-r from-orange-500 to-rose-500'
          : 'bg-linear-to-r from-amber-500 to-rose-500',
      textClass: rage > 75 ? 'text-rose-400' : 'text-amber-300',
      icon: <Flame className="h-4 w-4 text-rose-400" />,
    },
    {
      id: 'sleepiness',
      label: 'Kantuk',
      value: sleepiness,
      danger: sleepiness > 75,
      dangerLabel: 'Hampir tertidur! (≥ 100 kalah)',
      rateLabel: isLateNight ? '+2 / dtk (Larut!)' : '+1 / dtk',
      fillClass:
        sleepiness > 75
          ? 'bg-linear-to-r from-indigo-500 to-fuchsia-500'
          : 'bg-linear-to-r from-sky-500 to-indigo-500',
      textClass: sleepiness > 75 ? 'text-fuchsia-300' : 'text-indigo-300',
      icon: <Moon className="h-4 w-4 text-indigo-400" />,
    },
  ];

  return (
    <div className="rounded-3xl border border-white/[0.08] bg-black/25 p-4 shadow-inner backdrop-blur">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400">
          Telemetri Psikologis Pengguna
        </h2>
        <span className="hidden font-mono text-[11px] text-slate-500 sm:inline">Tick: 1 detik = 2 mnt</span>
      </div>

      <div className="space-y-3.5">
        {bars.map((bar) => (
          <div key={bar.id} className="space-y-1.5">
            <div className="flex items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-2">
                {bar.icon}
                <span className="font-semibold text-slate-200">{bar.label}</span>
                {bar.danger && (
                  <span className="inline-flex animate-pulse items-center gap-1 rounded-full bg-rose-500/20 px-2 py-0.5 text-[10px] font-bold text-rose-300 border border-rose-500/40">
                    <AlertTriangle className="h-3 w-3" />
                    {bar.dangerLabel}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2.5 font-mono">
                <span className="hidden text-[11px] text-slate-500 min-[420px]:inline">{bar.rateLabel}</span>
                <span className={`text-sm font-bold ${bar.textClass}`}>
                  {Math.round(bar.value)}
                  <span className="text-xs text-slate-500">/100</span>
                </span>
              </div>
            </div>

            <div
              role="progressbar"
              aria-label={bar.label}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(bar.value)}
              className="h-3 w-full overflow-hidden rounded-full border border-slate-800 bg-slate-950 p-0.5"
            >
              <div
                className={`h-full rounded-full transition-all duration-300 ${bar.fillClass} ${
                  bar.danger ? 'animate-pulse' : ''
                }`}
                style={{ width: `${Math.max(0, Math.min(100, bar.value))}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
