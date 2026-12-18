'use client';

import { useCallback, useEffect, useReducer, useRef, useState } from 'react';
import { CONTENT_CARDS } from '@/data/cards';
import {
  playCardPush,
  playDangerPulse,
  playGameOver,
  playRabbitHole,
  playRevenueChime,
} from '@/lib/sound';
import type {
  ContentCard,
  GameOverReason,
  GameState,
  HighScoreRecord,
} from '@/types/game';

export const START_TIME_MINUTES = 21 * 60; // 21:00 (1260 menit)
export const LATE_NIGHT_TIME_MINUTES = 25 * 60; // 01:00 dini hari (1500 menit)
export const HIGH_SCORE_STORAGE_KEY = 'be-the-algorithm-highscore-v1';

const INITIAL_HIGH_SCORE: HighScoreRecord = {
  bestRevenue: 0,
  bestDurationMinutes: 0,
  updatedAt: '',
};

export function clampStat(value: number): number {
  if (value <= 0) return 0;
  if (value >= 100) return 100;
  return Math.round(value * 10) / 10;
}

export function formatGameTime(timeMinutes: number): string {
  const normalized = ((Math.floor(timeMinutes) % 1440) + 1440) % 1440;
  const hours = Math.floor(normalized / 60);
  const minutes = normalized % 60;
  return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
}

export function formatSurvivalDuration(timeMinutes: number): string {
  const elapsed = Math.max(0, Math.floor(timeMinutes - START_TIME_MINUTES));
  const hours = Math.floor(elapsed / 60);
  const minutes = elapsed % 60;
  if (hours === 0) return `${minutes} menit`;
  if (minutes === 0) return `${hours} jam`;
  return `${hours}j ${minutes}m`;
}

function evaluateGameOver(
  dopamine: number,
  rage: number,
  sleepiness: number,
): GameOverReason | undefined {
  if (dopamine <= 0) return 'bored';
  if (rage >= 100) return 'rage_quit';
  if (sleepiness >= 100) return 'fell_asleep';
  return undefined;
}

function pickRandom<T>(items: T[], rng: () => number): T {
  const idx = Math.floor(rng() * items.length);
  return items[Math.min(idx, items.length - 1)];
}

export function drawInitialHand(
  deck: ContentCard[] = CONTENT_CARDS,
  rng: () => number = Math.random,
): ContentCard[] {
  const adCards = deck.filter((card) => card.category === 'iklan');
  const nonAdCards = deck.filter((card) => card.category !== 'iklan');

  const hand: ContentCard[] = [];
  if (adCards.length > 0) {
    hand.push(pickRandom(adCards, rng));
  }

  // Ambil kartu non-iklan dari kategori berbeda bila tersedia
  const pool = [...nonAdCards];
  while (hand.length < 4 && pool.length > 0) {
    const usedCategories = new Set(hand.map((c) => c.category));
    const distinctCatPool = pool.filter((c) => !usedCategories.has(c.category));
    const candidates = distinctCatPool.length > 0 ? distinctCatPool : pool;
    const chosen = pickRandom(candidates, rng);
    hand.push(chosen);
    const removeIdx = pool.findIndex((c) => c.id === chosen.id);
    if (removeIdx !== -1) pool.splice(removeIdx, 1);
  }

  // Fallback jika deck kecil
  while (hand.length < 4 && deck.length > 0) {
    const remaining = deck.filter((c) => !hand.some((h) => h.id === c.id));
    if (remaining.length === 0) break;
    hand.push(pickRandom(remaining, rng));
  }

  // Acak urutan posisi 4 kartu di tangan
  for (let i = hand.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [hand[i], hand[j]] = [hand[j], hand[i]];
  }

  return hand;
}

export function drawReplacementCard(
  deck: ContentCard[],
  remainingHand: ContentCard[],
  excludeId: string,
  rng: () => number = Math.random,
): ContentCard {
  const blockedIds = new Set(remainingHand.map((c) => c.id));
  blockedIds.add(excludeId);

  const candidates = deck.filter((card) => !blockedIds.has(card.id));
  const fallbackPool = candidates.length > 0 ? candidates : deck.filter((c) => c.id !== excludeId);
  const finalPool = fallbackPool.length > 0 ? fallbackPool : deck;

  const hasAdInHand = remainingHand.some((card) => card.category === 'iklan');
  const adCandidates = finalPool.filter((card) => card.category === 'iklan');

  // Pastikan kartu iklan selalu berpeluang sehat muncul di tangan pemain
  if (!hasAdInHand && adCandidates.length > 0 && rng() < 0.45) {
    return pickRandom(adCandidates, rng);
  }

  return pickRandom(finalPool, rng);
}

export function createInitialGameState(
  soundEnabled = false,
  status: GameState['status'] = 'idle',
  deck: ContentCard[] = CONTENT_CARDS,
  rng: () => number = Math.random,
): GameState {
  return {
    status,
    gameOverReason: undefined,
    timeMinutes: START_TIME_MINUTES,
    dopamine: 72,
    rage: 12,
    sleepiness: 18,
    revenue: 0,
    streakCategory: null,
    streakCount: 0,
    hand: status === 'playing' ? drawInitialHand(deck, rng) : [],
    currentFeed: null,
    cardsPlayed: 0,
    rabbitHoleTriggers: 0,
    lastRevenueGain: null,
    soundEnabled,
  };
}

export function applyTick(state: GameState): GameState {
  if (state.status !== 'playing') return state;

  const sleepinessRate = state.timeMinutes >= LATE_NIGHT_TIME_MINUTES ? 2 : 1;
  const nextDopamine = clampStat(state.dopamine - 2);
  const nextSleepiness = clampStat(state.sleepiness + sleepinessRate);
  const nextRage = clampStat(state.rage - 0.5);
  const nextTime = state.timeMinutes + 2;

  const reason = evaluateGameOver(nextDopamine, nextRage, nextSleepiness);

  return {
    ...state,
    timeMinutes: nextTime,
    dopamine: nextDopamine,
    rage: nextRage,
    sleepiness: nextSleepiness,
    status: reason ? 'gameover' : 'playing',
    gameOverReason: reason,
  };
}

export function applyPlayCard(
  state: GameState,
  cardId: string,
  deck: ContentCard[] = CONTENT_CARDS,
  rng: () => number = Math.random,
): GameState {
  if (state.status !== 'playing') return state;

  const cardIndex = state.hand.findIndex((c) => c.id === cardId);
  if (cardIndex === -1) return state;

  const card = state.hand[cardIndex];
  const nextStreakCount = state.streakCategory === card.category ? state.streakCount + 1 : 1;
  const isRabbitHole = nextStreakCount >= 3;

  const revMultiplier = isRabbitHole ? 2 : 1;
  const statMultiplier = isRabbitHole ? 1.5 : 1;

  const nextDopamine = clampStat(state.dopamine + card.dopamineDelta * statMultiplier);
  const nextRage = clampStat(state.rage + card.rageDelta * statMultiplier);
  const nextSleepiness = clampStat(state.sleepiness + card.sleepinessDelta * statMultiplier);
  const gainedRevenue = Math.round(card.revenue * revMultiplier);
  const nextRevenue = state.revenue + gainedRevenue;

  const remainingHand = state.hand.filter((c) => c.id !== cardId);
  const replacement = drawReplacementCard(deck, remainingHand, card.id, rng);
  const nextHand = [...state.hand];
  nextHand[cardIndex] = replacement;

  const reason = evaluateGameOver(nextDopamine, nextRage, nextSleepiness);
  const nextEventId = (state.lastRevenueGain?.id ?? 0) + 1;

  return {
    ...state,
    dopamine: nextDopamine,
    rage: nextRage,
    sleepiness: nextSleepiness,
    revenue: nextRevenue,
    streakCategory: card.category,
    streakCount: nextStreakCount,
    hand: nextHand,
    currentFeed: card,
    cardsPlayed: state.cardsPlayed + 1,
    rabbitHoleTriggers: isRabbitHole ? state.rabbitHoleTriggers + 1 : state.rabbitHoleTriggers,
    lastRevenueGain:
      gainedRevenue > 0
        ? { id: nextEventId, amount: gainedRevenue, isRabbitHole }
        : state.lastRevenueGain,
    status: reason ? 'gameover' : 'playing',
    gameOverReason: reason,
  };
}

type GameAction =
  | { type: 'START' }
  | { type: 'RESET' }
  | { type: 'TICK' }
  | { type: 'PLAY_CARD'; cardId: string }
  | { type: 'TOGGLE_SOUND' }
  | { type: 'SET_SOUND'; enabled: boolean };

function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'START':
      return createInitialGameState(state.soundEnabled, 'playing');
    case 'RESET':
      return createInitialGameState(state.soundEnabled, 'idle');
    case 'TICK':
      return applyTick(state);
    case 'PLAY_CARD':
      return applyPlayCard(state, action.cardId);
    case 'TOGGLE_SOUND':
      return { ...state, soundEnabled: !state.soundEnabled };
    case 'SET_SOUND':
      return { ...state, soundEnabled: action.enabled };
    default:
      return state;
  }
}

function readStoredHighScore(): HighScoreRecord {
  if (typeof window === 'undefined') return INITIAL_HIGH_SCORE;
  try {
    const raw = window.localStorage.getItem(HIGH_SCORE_STORAGE_KEY);
    if (!raw) return INITIAL_HIGH_SCORE;
    const parsed = JSON.parse(raw) as Partial<HighScoreRecord>;
    return {
      bestRevenue: typeof parsed.bestRevenue === 'number' ? parsed.bestRevenue : 0,
      bestDurationMinutes:
        typeof parsed.bestDurationMinutes === 'number' ? parsed.bestDurationMinutes : 0,
      updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : '',
    };
  } catch {
    return INITIAL_HIGH_SCORE;
  }
}

export function useAlgorithmGame() {
  const [state, dispatch] = useReducer(
    gameReducer,
    undefined,
    () => createInitialGameState(false, 'idle'),
  );
  const [highScore, setHighScore] = useState<HighScoreRecord>(INITIAL_HIGH_SCORE);
  const [isNewHighScore, setIsNewHighScore] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const prevStatusRef = useRef(state.status);
  const prevRevenueEventIdRef = useRef<number>(0);
  const prevStreakCountRef = useRef<number>(0);
  const lastDangerBeepRef = useRef<number>(0);

  // Muat High Score dari localStorage setelah mount (SSR-safe)
  useEffect(() => {
    const frameId = window.requestAnimationFrame(() => {
      setHighScore(readStoredHighScore());
      // Suara mati secara bawaan; nyalakan hanya bila pengguna pernah mengaktifkannya
      try {
        if (window.localStorage.getItem('bta-sound-enabled') === '1') {
          dispatch({ type: 'SET_SOUND', enabled: true });
        }
      } catch {
        // abaikan
      }
    });
    return () => window.cancelAnimationFrame(frameId);
  }, []);

  // Game loop: 1 detik dunia nyata = 2 menit waktu game + passive decay.
  // Berhenti saat jeda (pause) agar pemain bisa membaca kartu / berpindah tab.
  useEffect(() => {
    if (state.status !== 'playing' || isPaused) return undefined;

    const timer = window.setInterval(() => {
      dispatch({ type: 'TICK' });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [state.status, isPaused]);

  // Jeda otomatis saat tab disembunyikan supaya sesi tidak habis di latar belakang
  useEffect(() => {
    if (state.status !== 'playing') return undefined;
    const onVisibility = () => {
      if (document.hidden) setIsPaused(true);
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, [state.status]);

  // Simpan High Score otomatis saat Game Over dan mainkan SFX Game Over
  useEffect(() => {
    const prevStatus = prevStatusRef.current;
    prevStatusRef.current = state.status;

    if (state.status === 'playing' && prevStatus !== 'playing') {
      const frameId = window.requestAnimationFrame(() => {
        setIsNewHighScore(false);
      });
      return () => window.cancelAnimationFrame(frameId);
    }

    if (state.status === 'gameover' && prevStatus === 'playing') {
      if (state.soundEnabled) {
        playGameOver();
      }

      const sessionDuration = Math.max(0, state.timeMinutes - START_TIME_MINUTES);
      const stored = readStoredHighScore();
      const beatRevenue = state.revenue > stored.bestRevenue;
      const beatDuration =
        state.revenue === stored.bestRevenue && sessionDuration > stored.bestDurationMinutes;

      if (beatRevenue || beatDuration || sessionDuration > stored.bestDurationMinutes) {
        const updated: HighScoreRecord = {
          bestRevenue: Math.max(stored.bestRevenue, state.revenue),
          bestDurationMinutes: Math.max(stored.bestDurationMinutes, sessionDuration),
          updatedAt: new Date().toISOString(),
        };
        try {
          window.localStorage.setItem(HIGH_SCORE_STORAGE_KEY, JSON.stringify(updated));
        } catch {
          // Abaikan jika storage penuh / private browsing
        }
        const frameId = window.requestAnimationFrame(() => {
          setHighScore(updated);
          if (beatRevenue || beatDuration) {
            setIsNewHighScore(true);
          }
        });
        return () => window.cancelAnimationFrame(frameId);
      }
    }
    return undefined;
  }, [state.status, state.revenue, state.timeMinutes, state.soundEnabled]);

  // SFX ketika revenue bertambah, Rabbit Hole aktif, atau status masuk zona kritis
  useEffect(() => {
    if (!state.soundEnabled || state.status !== 'playing') return;

    const currentEventId = state.lastRevenueGain?.id ?? 0;
    if (state.lastRevenueGain && currentEventId !== prevRevenueEventIdRef.current) {
      prevRevenueEventIdRef.current = currentEventId;
      playRevenueChime(state.lastRevenueGain.isRabbitHole);
    }

    if (state.streakCount >= 3 && prevStreakCountRef.current < 3) {
      playRabbitHole();
    }
    prevStreakCountRef.current = state.streakCount;

    const inDanger = state.dopamine < 25 || state.rage > 75 || state.sleepiness > 75;
    const now = Date.now();
    if (inDanger && now - lastDangerBeepRef.current > 2400) {
      lastDangerBeepRef.current = now;
      playDangerPulse();
    }
  }, [
    state.soundEnabled,
    state.status,
    state.lastRevenueGain,
    state.streakCount,
    state.dopamine,
    state.rage,
    state.sleepiness,
  ]);

  const startGame = useCallback(() => {
    prevRevenueEventIdRef.current = 0;
    prevStreakCountRef.current = 0;
    if (state.soundEnabled) {
      playCardPush();
    }
    setIsPaused(false);
    dispatch({ type: 'START' });
  }, [state.soundEnabled]);

  const playCard = useCallback(
    (cardId: string) => {
      if (state.status !== 'playing' || isPaused) return;
      if (state.soundEnabled) {
        playCardPush();
      }
      dispatch({ type: 'PLAY_CARD', cardId });
    },
    [state.status, state.soundEnabled, isPaused],
  );

  const togglePause = useCallback(() => {
    if (state.status !== 'playing') return;
    setIsPaused((prev) => !prev);
  }, [state.status]);

  const resetGame = useCallback(() => {
    setIsPaused(false);
    dispatch({ type: 'RESET' });
  }, []);

  const toggleSound = useCallback(() => {
    const next = !state.soundEnabled;
    dispatch({ type: 'SET_SOUND', enabled: next });
    try {
      window.localStorage.setItem('bta-sound-enabled', next ? '1' : '0');
    } catch {
      // abaikan
    }
  }, [state.soundEnabled]);

  return {
    state,
    highScore,
    isNewHighScore,
    isPaused,
    startGame,
    playCard,
    togglePause,
    resetGame,
    toggleSound,
  };
}
