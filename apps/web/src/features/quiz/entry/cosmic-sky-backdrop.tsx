'use client';

import type { CSSProperties } from 'react';
import {
  COSMIC_ENTRY_BACKGROUND_SRC,
  COSMIC_SHOOTING_STARS,
  COSMIC_TWINKLE_STARS,
} from './cosmic-entry.config';
import styles from './cosmic-sky-backdrop.module.css';

export interface CosmicSkyBackdropProps {
  /** Override background artwork path (defaults to `COSMIC_ENTRY_BACKGROUND_SRC`). */
  backgroundSrc?: string;
  /** Pause star twinkle and shooting star animations when false. */
  motionEnabled?: boolean;
}

/**
 * Full-bleed Cosmic Universe of Knowledge backdrop with GPU-friendly
 * twinkling stars and staggered shooting stars only.
 */
export function CosmicSkyBackdrop({
  backgroundSrc = COSMIC_ENTRY_BACKGROUND_SRC,
  motionEnabled = true,
}: CosmicSkyBackdropProps) {
  return (
    <div
      className={`${styles.backdrop} ${motionEnabled ? '' : (styles.motionPaused ?? '')}`}
      aria-hidden="true"
    >
      <img
        src={backgroundSrc}
        alt=""
        className={styles.artwork}
        decoding="async"
        fetchPriority="high"
      />

      <div className={styles.centerVignette} />

      {/* Layer 1: Twinkling Stars */}
      <div className={styles.starLayer}>
        {COSMIC_TWINKLE_STARS.map((star) => {
          const starStyle = {
            top: star.top,
            left: star.left,
            width: `${star.size}px`,
            height: `${star.size}px`,
            color: star.color,
            '--star-duration': `${star.durationSec}s`,
            '--star-delay': `${star.delaySec}s`,
          } as CSSProperties;

          if (star.kind === 'sparkle') {
            return (
              <svg
                key={star.id}
                className={styles.twinkleSparkle}
                style={starStyle}
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 1.2L14.5 9.5L22.8 12L14.5 14.5L12 22.8L9.5 14.5L1.2 12L9.5 9.5L12 1.2Z" />
              </svg>
            );
          }

          return <span key={star.id} className={styles.twinkleDot} style={starStyle} />;
        })}
      </div>

      {/* Layer 2: Shooting Stars */}
      <div className={styles.meteorLayer}>
        {COSMIC_SHOOTING_STARS.map((meteor) => {
          const meteorStyle = {
            top: meteor.top,
            left: meteor.left,
            '--meteor-length': `${meteor.length}px`,
            '--meteor-angle': `${meteor.angleDeg}deg`,
            '--meteor-duration': `${meteor.durationSec}s`,
            '--meteor-delay': `${meteor.delaySec}s`,
            '--meteor-color': meteor.color,
          } as CSSProperties;

          return (
            <span key={meteor.id} className={styles.meteorTrack} style={meteorStyle}>
              <span className={styles.meteorBody} />
            </span>
          );
        })}
      </div>
    </div>
  );
}
