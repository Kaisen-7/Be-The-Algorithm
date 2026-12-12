'use client';

import { Flame, Layers, Zap } from 'lucide-react';
import { CATEGORY_META } from '@/data/cards';
import type { CardCategory } from '@/types/game';

interface RabbitHoleBadgeProps {
  streakCategory: CardCategory | null;
  streakCount: number;
}

export function RabbitHoleBadge({ streakCategory, streakCount }: RabbitHoleBadgeProps) {
  const isActive = streakCount >= 3 && streakCategory !== null;
  const categoryMeta = streakCategory ? CATEGORY_META[streakCategory] : null;
  const filledSteps = Math.min(streakCount, 3);

  return (
    <div
      className={`flex flex-wrap items-center justify-between gap-3 rounded-2xl border px-4 py-3 transition-all ${
        isActive
          ? 'border-fuchsia-500/70 bg-linear-to-r from-fuchsia-950/70 via-slate-900 to-amber-950/40 shadow-lg shadow-fuchsia-500/20'
          : 'border-slate-800 bg-slate-900/90'
      }`}
    >
      <div className="flex items-center gap-3">
        <div
          className={`flex h-10 w-10 items-center justify-center rounded-xl border ${
            isActive
              ? 'border-fuchsia-400 bg-fuchsia-500/20 text-fuchsia-300 animate-pulse'
              : 'border-slate-700 bg-slate-800/80 text-slate-400'
          }`}
        >
          {isActive ? <Zap className="h-5 w-5" /> : <Layers className="h-5 w-5" />}
        </div>

        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-200">
              {isActive ? 'Rabbit Hole • Echo Chamber Aktif!' : 'Kombo Rabbit Hole'}
            </span>
            {categoryMeta && (
              <span
                className={`rounded-full border px-2 py-0.5 text-[10px] font-bold uppercase ${categoryMeta.badgeClass}`}
              >
                {categoryMeta.label} ({streakCount}x)
              </span>
            )}
          </div>
          <p className="mt-0.5 text-xs text-slate-400">
            {isActive
              ? 'Revenue 2x lipat & efek status 1.5x lebih ekstrem!'
              : 'Dorong 3 konten berkategori sama berturut-turut untuk memicu Echo Chamber.'}
          </p>
        </div>
      </div>

      {/* Indikator 3 langkah kombo */}
      <div className="flex items-center gap-1.5">
        {[1, 2, 3].map((step) => {
          const filled = filledSteps >= step;
          return (
            <div
              key={step}
              className={`flex h-7 w-7 items-center justify-center rounded-lg border font-mono text-xs font-bold transition-all ${
                filled
                  ? isActive
                    ? 'border-fuchsia-400 bg-fuchsia-500 text-white shadow-sm shadow-fuchsia-500/50'
                    : 'border-cyan-400/70 bg-cyan-500/20 text-cyan-300'
                  : 'border-slate-700 bg-slate-950 text-slate-600'
              }`}
            >
              {filled && isActive ? <Flame className="h-3.5 w-3.5" /> : step}
            </div>
          );
        })}
      </div>
    </div>
  );
}
