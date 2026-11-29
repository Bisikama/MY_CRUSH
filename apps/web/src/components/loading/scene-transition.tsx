'use client';

import { useEffect, useState } from 'react';
import { useSceneTransitionStore } from './scene-transition.store';
import styles from './skeleton.module.css';

/**
 * Brief scene transition curtain (~520ms) between major game phases.
 * Automatically skipped when `prefers-reduced-motion: reduce` is enabled.
 */
export function SceneTransitionOverlay() {
  const transitionId = useSceneTransitionStore((state) => state.transitionId);
  const transitionLabel = useSceneTransitionStore((state) => state.transitionLabel);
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
