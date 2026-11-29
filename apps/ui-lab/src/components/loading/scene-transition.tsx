'use client';

import { useEffect, useState } from 'react';
import { useLoadingPreviewStore } from './loading-preview.store';
import styles from './skeleton.module.css';

/**
 * Basic scene transition curtain (UI Lab preview foundation).
 * Plays briefly (~520ms) whenever `triggerTransition()` is called, and skips
 * automatically when `prefers-reduced-motion: reduce` is active.
 */
export function SceneTransitionOverlay() {
  const transitionId = useLoadingPreviewStore((state) => state.transitionId);
  const transitionLabel = useLoadingPreviewStore((state) => state.transitionLabel);
  const [activeId, setActiveId] = useState(0);

  useEffect(() => {
    if (!transitionId) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    setActiveId(transitionId);
    const timer = window.setTimeout(() => {
      setActiveId((current) => (current === transitionId ? 0 : current));
    }, 540);
    return () => window.clearTimeout(timer);
  }, [transitionId]);

  if (!activeId) return null;

  return (
    <div key={activeId} className={styles.transitionCurtain} aria-hidden="true">
      <div className={styles.transitionBadge}>
        <span className={styles.transitionSpinner} />
        {transitionLabel && <p className={styles.transitionLabel}>{transitionLabel}</p>}
      </div>
    </div>
  );
}
