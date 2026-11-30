'use client';

import { create } from 'zustand';

export type AuthModalTab = 'login' | 'register' | 'reset';

export interface OpenAuthModalOptions {
  /** Optional route to navigate to after auth succeeds; omit to stay on current page (e.g. `/play`). */
  redirectTo?: string;
}

export interface AuthModalStoreState {
  open: boolean;
  tab: AuthModalTab;
  closing: boolean;
  completing: boolean;
  redirectTo?: string;
  openModal: (tab?: AuthModalTab, options?: OpenAuthModalOptions) => void;
  setTab: (tab: AuthModalTab) => void;
  beginComplete: () => void;
  requestClose: () => void;
  finishClose: () => void;
}

/**
 * In-memory Zustand store for the in-page Auth Card Deck modal.
 * Deliberately avoids localStorage/sessionStorage to respect UI Lab storage invariants.
 */
export const useAuthModalStore = create<AuthModalStoreState>((set) => ({
  open: false,
  tab: 'login',
  closing: false,
  completing: false,
  redirectTo: undefined,
  openModal: (tab = 'login', options) =>
    set({
      open: true,
      tab,
      closing: false,
      completing: false,
      redirectTo: options?.redirectTo,
    }),
  setTab: (tab) => set((state) => (state.completing ? state : { tab })),
  beginComplete: () => set((state) => (state.open ? { completing: true } : state)),
  requestClose: () => set((state) => (state.open && !state.closing ? { closing: true } : state)),
  finishClose: () =>
    set({
      open: false,
      closing: false,
      completing: false,
      redirectTo: undefined,
    }),
}));
