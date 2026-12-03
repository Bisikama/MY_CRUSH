import { describe, expect, it } from 'vitest';
import { useAuthModalStore } from '../auth-modal.store';
import {
  computeDeckLayout,
  resolveStepTransition,
  stepToCardIndex,
} from '../hooks/use-card-deck-motion';

describe('use-card-deck-motion pure state helpers', () => {
  it('maps challenge steps to 1-based card indices', () => {
    expect(stepToCardIndex('email')).toBe(1);
    expect(stepToCardIndex('verify')).toBe(2);
    expect(stepToCardIndex('details')).toBe(3);
    expect(stepToCardIndex('completed')).toBe(3);
  });

  it('gathers deck into a single card on login and fans remaining cards on register/reset', () => {
    expect(computeDeckLayout('login', 'email')).toEqual({
      deckState: 'single',
      cardIndex: 1,
      backCardCount: 0,
    });
    expect(computeDeckLayout('login', 'verify')).toEqual({
      deckState: 'single',
      cardIndex: 1,
      backCardCount: 0,
    });

    expect(computeDeckLayout('register', 'email')).toEqual({
      deckState: 'fanned',
      cardIndex: 1,
      backCardCount: 2,
    });
    expect(computeDeckLayout('register', 'verify')).toEqual({
      deckState: 'fanned',
      cardIndex: 2,
      backCardCount: 1,
    });
    expect(computeDeckLayout('register', 'details')).toEqual({
      deckState: 'fanned',
      cardIndex: 3,
      backCardCount: 0,
    });
    expect(computeDeckLayout('reset', 'completed')).toEqual({
      deckState: 'fanned',
      cardIndex: 3,
      backCardCount: 0,
    });
  });

  it('resolves forward 3D flips, backward pulls, and neutral tab switches accurately', () => {
    expect(
      resolveStepTransition(
        { tab: 'register', step: 'email' },
        { tab: 'register', step: 'verify' },
      ),
    ).toEqual({ direction: 'forward', fromCardIndex: 1, toCardIndex: 2 });

    expect(
      resolveStepTransition(
        { tab: 'register', step: 'verify' },
        { tab: 'register', step: 'details' },
      ),
    ).toEqual({ direction: 'forward', fromCardIndex: 2, toCardIndex: 3 });

    expect(
      resolveStepTransition(
        { tab: 'register', step: 'verify' },
        { tab: 'register', step: 'email' },
      ),
    ).toEqual({ direction: 'backward', fromCardIndex: 2, toCardIndex: 1 });

    expect(
      resolveStepTransition(
        { tab: 'register', step: 'details' },
        { tab: 'register', step: 'email' },
      ),
    ).toEqual({ direction: 'backward', fromCardIndex: 3, toCardIndex: 1 });

    expect(
      resolveStepTransition({ tab: 'login', step: 'email' }, { tab: 'register', step: 'email' }),
    ).toEqual({ direction: 'none', fromCardIndex: 1, toCardIndex: 1 });

    expect(
      resolveStepTransition({ tab: 'reset', step: 'details' }, { tab: 'reset', step: 'completed' }),
    ).toEqual({ direction: 'forward', fromCardIndex: 3, toCardIndex: 3 });
  });
});

describe('useAuthModalStore', () => {
  it('opens, switches tabs, completes, and resets cleanly without locking state', () => {
    useAuthModalStore.getState().finishClose();

    useAuthModalStore.getState().openModal('login');
    expect(useAuthModalStore.getState()).toMatchObject({
      open: true,
      tab: 'login',
      closing: false,
      completing: false,
    });

    useAuthModalStore.getState().setTab('register');
    expect(useAuthModalStore.getState().tab).toBe('register');

    useAuthModalStore.getState().beginComplete();
    expect(useAuthModalStore.getState().completing).toBe(true);
    // Tab switch is ignored while final completion animation is in flight.
    useAuthModalStore.getState().setTab('login');
    expect(useAuthModalStore.getState().tab).toBe('register');

    useAuthModalStore.getState().finishClose();
    expect(useAuthModalStore.getState()).toMatchObject({
      open: false,
      closing: false,
      completing: false,
      redirectTo: undefined,
    });
  });
});
