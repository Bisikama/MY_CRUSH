import { create } from 'zustand';

interface SceneTransitionState {
  /** Monotonic counter incremented to trigger the brief scene transition curtain. */
  transitionId: number;
  transitionLabel: string;
  triggerTransition: (label?: string) => void;
}

export const useSceneTransitionStore = create<SceneTransitionState>((set) => ({
  transitionId: 0,
  transitionLabel: '',
  triggerTransition: (label = '') =>
    set((state) => ({
      transitionId: state.transitionId + 1,
      transitionLabel: label,
    })),
}));
