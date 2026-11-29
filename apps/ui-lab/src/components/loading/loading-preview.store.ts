import { create } from 'zustand';

interface LoadingPreviewState {
  /** UI Lab preview toggle: forces the current page to render its skeleton state. */
  previewSkeleton: boolean;
  /** Monotonic counter incremented to replay the basic scene transition curtain. */
  transitionId: number;
  transitionLabel: string;
  setPreviewSkeleton: (enabled: boolean) => void;
  togglePreviewSkeleton: () => void;
  triggerTransition: (label?: string) => void;
}

export const useLoadingPreviewStore = create<LoadingPreviewState>((set) => ({
  previewSkeleton: false,
  transitionId: 0,
  transitionLabel: '',
  setPreviewSkeleton: (previewSkeleton) => set({ previewSkeleton }),
  togglePreviewSkeleton: () => set((state) => ({ previewSkeleton: !state.previewSkeleton })),
  triggerTransition: (label = '') =>
    set((state) => ({
      transitionId: state.transitionId + 1,
      transitionLabel: label,
    })),
}));
