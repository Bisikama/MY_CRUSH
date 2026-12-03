'use client';

import { useEffect, useRef, useState } from 'react';
import type { AuthModalTab } from '../auth-modal.store';
import type { EmailChallengeStep } from './use-email-challenge';

export const CARD_FLIP_DURATION_MS = 860;
export const CARD_PULL_DURATION_MS = 660;
export const CARD_COMPLETE_DURATION_MS = 520;
export const MODAL_EXIT_DURATION_MS = 320;

export type DeckState = 'single' | 'fanned';
export type CardStepIndex = 1 | 2 | 3;
export type CardTransitionDirection = 'forward' | 'backward' | 'none';

export interface DeckLayoutMetrics {
  deckState: DeckState;
  cardIndex: CardStepIndex;
  /** Number of visible fanned cards behind the active card (`0`, `1`, or `2`). */
  backCardCount: 0 | 1 | 2;
}

export interface LeavingCardSnapshot {
  id: number;
  tab: AuthModalTab;
  step: EmailChallengeStep;
  cardIndex: CardStepIndex;
  direction: Exclude<CardTransitionDirection, 'none'>;
}

export function stepToCardIndex(step: EmailChallengeStep): CardStepIndex {
  if (step === 'verify') return 2;
  if (step === 'details' || step === 'completed') return 3;
  return 1;
}

/**
 * Pure layout calculation for the 3D Stacked Quiz Card Deck.
 * - Login renders as a single crisp white card (`deckState: 'single'`, `backCardCount: 0`).
 * - Register & Reset fan out the remaining future step cards behind the active card:
 *   Step 1 -> 2 cards behind, Step 2 -> 1 card behind, Step 3 -> 0 cards behind.
 */
export function computeDeckLayout(tab: AuthModalTab, step: EmailChallengeStep): DeckLayoutMetrics {
  if (tab === 'login') {
    return { deckState: 'single', cardIndex: 1, backCardCount: 0 };
  }
  const cardIndex = stepToCardIndex(step);
  const backCardCount = (step === 'completed' ? 0 : Math.max(0, 3 - cardIndex)) as 0 | 1 | 2;
  return {
    deckState: 'fanned',
    cardIndex,
    backCardCount,
  };
}

/**
 * Resolves whether a state change within a multi-step tab should play
 * a forward 3D face-down flip (`1 -> 2`, `2 -> 3`) or a backward pull (`2/3 -> 1`).
 */
export function resolveStepTransition(
  prev: { tab: AuthModalTab; step: EmailChallengeStep },
  next: { tab: AuthModalTab; step: EmailChallengeStep },
): {
  direction: CardTransitionDirection;
  fromCardIndex: CardStepIndex;
  toCardIndex: CardStepIndex;
} {
  const fromCardIndex = stepToCardIndex(prev.step);
  const toCardIndex = stepToCardIndex(next.step);

  if (prev.tab !== next.tab || next.tab === 'login' || prev.step === next.step) {
    return { direction: 'none', fromCardIndex, toCardIndex };
  }
  if (next.step === 'completed') {
    return { direction: 'forward', fromCardIndex, toCardIndex: 3 };
  }
  if (toCardIndex > fromCardIndex) {
    return { direction: 'forward', fromCardIndex, toCardIndex };
  }
  if (toCardIndex < fromCardIndex) {
    return { direction: 'backward', fromCardIndex, toCardIndex };
  }
  return { direction: 'none', fromCardIndex, toCardIndex };
}

export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(() =>
    typeof window !== 'undefined' && typeof window.matchMedia === 'function'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false,
  );

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  return reduced;
}

export function useCardDeckMotion({
  tab,
  step,
  reducedMotion,
}: {
  tab: AuthModalTab;
  step: EmailChallengeStep;
  reducedMotion: boolean;
}) {
  const layout = computeDeckLayout(tab, step);
  const prevRef = useRef<{ tab: AuthModalTab; step: EmailChallengeStep }>({ tab, step });
  const seqRef = useRef(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const [leavingCard, setLeavingCard] = useState<LeavingCardSnapshot | null>(null);
  const [enterMotion, setEnterMotion] = useState<CardTransitionDirection>('none');
  const [enterKey, setEnterKey] = useState(0);

  useEffect(() => {
    const prev = prevRef.current;
    prevRef.current = { tab, step };

    if (prev.tab === tab && prev.step === step) return;

    clearTimeout(timerRef.current);
    timerRef.current = undefined;

    if (reducedMotion) {
      setLeavingCard(null);
      setEnterMotion('none');
      return;
    }

    // Switching tabs clears any in-flight step flip cleanly so fan/gather feels crisp.
    if (prev.tab !== tab) {
      setLeavingCard(null);
      setEnterMotion('none');
      return;
    }

    const transition = resolveStepTransition(prev, { tab, step });
    if (transition.direction === 'none') {
      setLeavingCard(null);
      setEnterMotion('none');
      return;
    }

    const id = ++seqRef.current;
    setLeavingCard({
      id,
      tab: prev.tab,
      step: prev.step,
      cardIndex: transition.fromCardIndex,
      direction: transition.direction,
    });
    setEnterMotion(transition.direction);
    setEnterKey((count) => count + 1);

    const duration =
      transition.direction === 'forward' ? CARD_FLIP_DURATION_MS : CARD_PULL_DURATION_MS;
    timerRef.current = setTimeout(() => {
      timerRef.current = undefined;
      setLeavingCard((current) => (current?.id === id ? null : current));
      setEnterMotion('none');
    }, duration);
  }, [reducedMotion, step, tab]);

  useEffect(() => {
    return () => {
      clearTimeout(timerRef.current);
      timerRef.current = undefined;
    };
  }, []);

  return {
    ...layout,
    leavingCard,
    enterMotion,
    enterKey,
  };
}
