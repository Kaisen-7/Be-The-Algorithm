'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, DollarSign, Sparkles } from 'lucide-react';
import { CATEGORY_META } from '@/data/cards';
import type { CardCategory, ContentCard } from '@/types/game';

interface AlgorithmDeckProps {
  hand: ContentCard[];
  disabled: boolean;
  streakCategory: CardCategory | null;
  streakCount: number;
  onPlayCard: (cardId: string) => void;
}

function DeltaPill({
  label,
  value,
  positiveIsGood,
}: {
  label: string;
  value: number;
  positiveIsGood: boolean;
}) {
  const isGood = positiveIsGood ? value > 0 : value < 0;
  const isNeutral = value === 0;
  const colorClass = isNeutral
    ? 'border-slate-700 bg-slate-800/70 text-slate-400'
    : isGood
      ? 'border-emerald-500/35 bg-emerald-500/10 text-emerald-300'
      : 'border-rose-500/35 bg-rose-500/10 text-rose-300';

  const formatted = value > 0 ? `+${value}` : `${value}`;

  return (
    <span className={`rounded-md border px-1.5 py-0.5 font-mono text-[11px] font-semibold ${colorClass}`}>
      {label} {formatted}
    </span>
  );
}

export function AlgorithmDeck({
  hand,
  disabled,
  streakCategory,
  streakCount,
  onPlayCard,
}: AlgorithmDeckProps) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400">
          Antrean Rekomendasi (4 Kartu Aktif)
        </h2>
        <span className="font-mono text-[11px] text-slate-500">Shortcut: tombol [1]–[4]</span>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {hand.map((card, index) => {
            const meta = CATEGORY_META[card.category];
            const willTriggerRabbitHole =
              streakCategory === card.category && streakCount >= 2;
            const projectedRevenue = willTriggerRabbitHole ? card.revenue * 2 : card.revenue;

            return (
              <motion.button
                key={`${index}-${card.id}`}
                type="button"
                disabled={disabled}
                onClick={() => onPlayCard(card.id)}
                layout
                initial={{ opacity: 0, y: 14, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                whileHover={disabled ? undefined : { y: -3, scale: 1.01 }}
                whileTap={disabled ? undefined : { scale: 0.98 }}
                transition={{ duration: 0.18 }}
                className={`group relative flex flex-col justify-between rounded-2xl border bg-slate-900/95 p-4 text-left shadow-lg transition-colors focus:outline-none focus:ring-2 focus:ring-cyan-400/60 disabled:cursor-not-allowed disabled:opacity-50 ${
                  willTriggerRabbitHole
                    ? 'border-fuchsia-500/70 ring-1 ring-fuchsia-500/30'
                    : meta.cardBorderClass
                } ${meta.glowClass}`}
              >
                {/* Header Kartu: Kategori + Revenue */}
                <div>
                  <div className="mb-2.5 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-slate-800 font-mono text-[11px] font-bold text-slate-400">
                        {index + 1}
                      </span>
                      <span
                        className={`rounded-full border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${meta.badgeClass}`}
                      >
                        {meta.label}
                      </span>
                    </div>

                    <div
                      className={`inline-flex items-center gap-0.5 rounded-lg px-2 py-0.5 font-mono text-xs font-extrabold ${
                        projectedRevenue > 0
                          ? willTriggerRabbitHole
                            ? 'bg-fuchsia-500/20 text-fuchsia-200 border border-fuchsia-400/50'
                            : 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/35'
                          : 'bg-slate-800 text-slate-500'
                      }`}
                    >
                      <DollarSign className="h-3 w-3" />
                      <span>{projectedRevenue}</span>
                      {willTriggerRabbitHole && card.revenue > 0 && (
                        <span className="ml-0.5 text-[10px] text-amber-300">2x</span>
                      )}
                    </div>
                  </div>

                  {/* Judul Konten */}
                  <div className="mb-3 flex items-start gap-2.5">
                    <span className="text-2xl leading-none" role="img" aria-hidden="true">
                      {card.thumbnailEmoji ?? '🎬'}
                    </span>
                    <div>
                      <h3 className="text-sm font-bold leading-snug text-slate-100 group-hover:text-cyan-200">
                        {card.title}
                      </h3>
                      <p className="mt-0.5 text-[11px] text-slate-500">
                        {card.creatorHandle ?? '@kreator'}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Efek Status + Tombol Push */}
                <div className="space-y-3">
                  <div className="flex flex-wrap gap-1.5">
                    <DeltaPill label="Dop" value={card.dopamineDelta} positiveIsGood={true} />
                    <DeltaPill label="Emosi" value={card.rageDelta} positiveIsGood={false} />
                    <DeltaPill label="Kantuk" value={card.sleepinessDelta} positiveIsGood={false} />
                  </div>

                  <div className="flex items-center justify-between border-t border-slate-800/90 pt-2.5">
                    {willTriggerRabbitHole ? (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-fuchsia-300">
                        <Sparkles className="h-3.5 w-3.5" />
                        Echo Chamber 2x $ / 1.5x
                      </span>
                    ) : (
                      <span className="text-[11px] text-slate-500">Siap didorong ke feed</span>
                    )}

                    <span className="inline-flex items-center gap-1 rounded-lg bg-cyan-500/15 px-2.5 py-1 text-xs font-bold text-cyan-300 transition-colors group-hover:bg-cyan-400 group-hover:text-slate-950">
                      Push
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}
