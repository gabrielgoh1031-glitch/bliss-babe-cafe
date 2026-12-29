import { useCallback, useEffect, useState } from 'react';
import type { MoodMode, QuestState, StarId } from '../types/cafe';
import { soundEngine } from '../utils/soundEngine';

const STORAGE_KEY = 'bliss-babe-forest-glow-quest-v1';

const DEFAULT_STATE: QuestState = {
  collectedStars: [],
  mood: 'morning',
  muted: false,
  introCompleted: false,
  completedAt: null,
  voucherCopied: false,
  duckFeeds: 0,
};

function loadInitialState(): QuestState {
  if (typeof window === 'undefined') return DEFAULT_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<QuestState>;
    const validStars = Array.isArray(parsed.collectedStars)
      ? Array.from(new Set(parsed.collectedStars.filter((s): s is StarId => [1, 2, 3, 4, 5].includes(s))))
      : [];
    return {
      collectedStars: validStars,
      mood: parsed.mood === 'dusk' ? 'dusk' : 'morning',
      muted: Boolean(parsed.muted),
      introCompleted: Boolean(parsed.introCompleted),
      completedAt: typeof parsed.completedAt === 'string' ? parsed.completedAt : null,
      voucherCopied: Boolean(parsed.voucherCopied),
      duckFeeds: typeof parsed.duckFeeds === 'number' ? parsed.duckFeeds : 0,
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function useQuestState() {
  const [state, setState] = useState<QuestState>(loadInitialState);
  const [toast, setToast] = useState<{ id: number; title: string; subtitle: string; isStar?: boolean } | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      /* ignore quota errors */
    }
  }, [state]);

  useEffect(() => {
    document.documentElement.setAttribute('data-mood', state.mood);
  }, [state.mood]);

  useEffect(() => {
    soundEngine.setMuted(state.muted);
  }, [state.muted]);

  const showToast = useCallback((title: string, subtitle: string, isStar = false) => {
    const id = Date.now();
    setToast({ id, title, subtitle, isStar });
    window.setTimeout(() => {
      setToast((curr) => (curr && curr.id === id ? null : curr));
    }, 3400);
  }, []);

  const collectStar = useCallback(
    (starId: StarId, title: string, subtitle: string) => {
      let newlyAdded = false;
      setState((prev) => {
        if (prev.collectedStars.includes(starId)) return prev;
        newlyAdded = true;
        const nextStars = [...prev.collectedStars, starId].sort() as StarId[];
        const completedAt = nextStars.length === 5 && !prev.completedAt ? new Date().toISOString() : prev.completedAt;
        return { ...prev, collectedStars: nextStars, completedAt };
      });

      if (newlyAdded) {
        soundEngine.playStarCollect();
        showToast(title, subtitle, true);
      } else {
        soundEngine.playChime(740);
      }
      return newlyAdded;
    },
    [showToast]
  );

  const toggleMood = useCallback(() => {
    soundEngine.unlock();
    soundEngine.playChime(587.33);
    setState((prev) => ({
      ...prev,
      mood: (prev.mood === 'morning' ? 'dusk' : 'morning') as MoodMode,
    }));
  }, []);

  const toggleMute = useCallback(() => {
    soundEngine.unlock();
    setState((prev) => {
      const next = !prev.muted;
      soundEngine.setMuted(next);
      if (!next) {
        window.setTimeout(() => soundEngine.playChime(659.25), 40);
      }
      return { ...prev, muted: next };
    });
  }, []);

  const completeIntro = useCallback(() => {
    soundEngine.unlock();
    soundEngine.playChime(523.25);
    setState((prev) => ({ ...prev, introCompleted: true }));
  }, []);

  const replayIntro = useCallback(() => {
    soundEngine.unlock();
    soundEngine.playChime(440);
    setState((prev) => ({ ...prev, introCompleted: false }));
  }, []);

  const markVoucherCopied = useCallback(() => {
    soundEngine.playChime(880);
    setState((prev) => ({ ...prev, voucherCopied: true }));
    showToast('Voucher Copied!', 'Show this code at the terracotta counter.', false);
  }, [showToast]);

  const incrementDuckFeeds = useCallback(() => {
    setState((prev) => ({ ...prev, duckFeeds: prev.duckFeeds + 1 }));
  }, []);

  const resetQuest = useCallback(() => {
    soundEngine.playChime(493.88);
    setState((prev) => ({
      ...DEFAULT_STATE,
      mood: prev.mood,
      muted: prev.muted,
      introCompleted: true,
    }));
    showToast('Quest Reset', 'Explore the hills to collect all 5 stars again!', false);
  }, [showToast]);

  return {
    state,
    toast,
    dismissToast: () => setToast(null),
    collectStar,
    toggleMood,
    toggleMute,
    completeIntro,
    replayIntro,
    markVoucherCopied,
    incrementDuckFeeds,
    resetQuest,
    showToast,
    isQuestComplete: state.collectedStars.length === 5,
  };
}
