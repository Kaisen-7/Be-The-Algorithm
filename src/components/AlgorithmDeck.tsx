'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { AlertTriangle, ArrowRight, DollarSign, Sparkles } from 'lucide-react';
import { CATEGORY_META } from '@/data/cards';
import type { CardCategory, ContentCard } from '@/types/game';

interface AlgorithmDeckProps {
  hand: ContentCard[];
  disabled: boolean;
  streakCategory: CardCategory | null;
  streakCount: number;
  dopamine: number;
  rage: number;
  sleepiness: number;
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
    <span className={`rounded-md border px-1 py-0.5 font-mono text-[10px] sm:px-1.5 sm:text-[11px] font-semibold ${colorClass}`}>
      {label} {formatted}
    </span>
  );
}

export function AlgorithmDeck({
  hand,
  disabled,
  streakCategory,
  streakCount,
  dopamine,
  rage,
  sleepiness,
  onPlayCard,
}: AlgorithmDeckProps) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-extrabold text-slate-200">
          Pilih 1 Kartu untuk Didorong ke Feed
        </h2>
        <span className="hidden font-mono text-[11px] text-slate-500 sm:inline">Shortcut: tombol [1]–[4] • [P] jeda</span>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:gap-3">
        <AnimatePresence mode="popLayout">
          {hand.map((card, index) => {
            const meta = CATEGORY_META[card.category];
            const willTriggerRabbitHole =
              streakCategory === card.category && streakCount >= 2;
            const projectedRevenue = willTriggerRabbitHole ? card.revenue * 2 : card.revenue;
            // Proyeksi status setelah kartu didorong (termasuk pengali Rabbit Hole)
            const statMultiplier = willTriggerRabbitHole ? 1.5 : 1;
            const nextDopamine = dopamine + card.dopamineDelta * statMultiplier;
            const nextRage = rage + card.rageDelta * statMultiplier;
            const nextSleepiness = sleepiness + card.sleepinessDelta * statMultiplier;
            const isFatal = nextDopamine <= 0 || nextRage >= 100 || nextSleepiness >= 100;
            const isRisky =
              !isFatal && (nextDopamine <= 15 || nextRage >= 85 || nextSleepiness >= 85);

            return (
              <motion.button
                key={`${index}-${card.id}`}
                type="button"
                disabled={disabled}
                aria-label={`Push kartu ${index + 1}: ${card.title}, kategori ${meta.label}, revenue $${projectedRevenue}, dopamin ${card.dopamineDelta >= 0 ? '+' : ''}${card.dopamineDelta}, emosi ${card.rageDelta >= 0 ? '+' : ''}${card.rageDelta}, kantuk ${card.sleepinessDelta >= 0 ? '+' : ''}${card.sleepinessDelta}${isFatal ? '. Peringatan: kartu ini akan mengakhiri sesi' : isRisky ? '. Peringatan: status masuk zona kritis' : ''}`}
                onClick={() => onPlayCard(card.id)}
                layout
                initial={{ opacity: 0, y: 14, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                whileHover={disabled ? undefined : { y: -3, scale: 1.01 }}
                whileTap={disabled ? undefined : { scale: 0.98 }}
                transition={{ duration: 0.18 }}
                className={`group relative flex min-h-40 flex-col justify-between overflow-hidden rounded-3xl border p-3 shadow-xl sm:min-h-48 sm:p-4 ${meta.cardBgClass} text-left shadow-lg transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/80 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 disabled:cursor-not-allowed disabled:opacity-50 ${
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
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.06] text-xl leading-none shadow-inner sm:h-12 sm:w-12 sm:text-2xl" role="img" aria-hidden="true">
                      {card.thumbnailEmoji ?? '🎬'}
                    </span>
                    <div>
                      <h3 className="text-[13px] font-bold leading-snug sm:text-sm text-slate-100 group-hover:text-cyan-200">
                        {card.title}
                      </h3>
                      <p className="mt-0.5 hidden text-[11px] text-slate-500 sm:block">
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
                    {isFatal ? (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-rose-300">
                        <AlertTriangle className="h-3.5 w-3.5" />
                        Berakhir sesi!
                      </span>
                    ) : isRisky ? (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-300">
                        <AlertTriangle className="h-3.5 w-3.5" />
                        Zona kritis
                      </span>
                    ) : willTriggerRabbitHole ? (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-fuchsia-300">
                        <Sparkles className="h-3.5 w-3.5" />
                        Echo Chamber 2x
                      </span>
                    ) : (
                      <><span className="hidden text-[11px] text-slate-500 sm:inline">Siap didorong ke feed</span><span className="text-[11px] font-semibold text-slate-400 sm:hidden">Aman</span></>
                    )}

                    <span className="inline-flex min-h-9 items-center gap-1 rounded-full bg-linear-to-r from-cyan-400 to-emerald-400 px-3.5 py-1 text-xs font-extrabold text-slate-950 shadow-[0_6px_18px_rgba(34,211,238,0.35)] transition group-hover:brightness-110">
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
