import styles from './quiz-guest-entry.module.css';

/**
 * Standout 3D golden-amber "DuoQuest" brand emblem with cosmic star-orbit ring
 * paired above luminous "Quiz Battle" game title.
 */
export function CosmicBrandLockup() {
  return (
    <header className={styles.brandLockup}>
      <div className={styles.duoquestBadge}>
        <svg className={styles.orbitRingSvg} viewBox="0 0 420 130" fill="none" aria-hidden="true">
          <defs>
            <linearGradient
              id="dqOrbitGoldGrad"
              x1="20"
              y1="95"
              x2="395"
              y2="25"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#ffe794" stopOpacity="0.2" />
              <stop offset="35%" stopColor="#ffd76a" stopOpacity="0.92" />
              <stop offset="72%" stopColor="#fff3b8" stopOpacity="0.96" />
              <stop offset="100%" stopColor="#ffb74d" stopOpacity="0.24" />
            </linearGradient>
          </defs>
          <ellipse
            cx="210"
            cy="68"
            rx="168"
            ry="44"
            transform="rotate(-11 210 68)"
            stroke="url(#dqOrbitGoldGrad)"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          {/* Orbit Star Accents */}
          <path
            d="M322 14L325.4 23.2L334.6 26.6L325.4 30L322 39.2L318.6 30L309.4 26.6L318.6 23.2L322 14Z"
            fill="#ffe580"
          />
          <path
            d="M46 40L48.4 46.6L55 49L48.4 51.4L46 58L43.6 51.4L37 49L43.6 46.6L46 40Z"
            fill="#fff3b0"
          />
          <path
            d="M386 68L388.2 74L394.2 76.2L388.2 78.4L386 84.4L383.8 78.4L377.8 76.2L383.8 74L386 68Z"
            fill="#ffe580"
          />
          <circle cx="174" cy="112" r="3.4" fill="#fff3b0" />
        </svg>

        <span className={styles.duoquestWordmark} data-text="DuoQuest">
          DuoQuest
        </span>
      </div>

      <div className={styles.quizTitleWrap}>
        <svg
          className={styles.titleSparkleLeft}
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 1.5L14.5 9.5L22.5 12L14.5 14.5L12 22.5L9.5 14.5L1.5 12L9.5 9.5L12 1.5Z" />
        </svg>
        <h1 className={styles.quizTitle}>Quiz Battle</h1>
        <svg
          className={styles.titleSparkleRight}
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 1.5L14.5 9.5L22.5 12L14.5 14.5L12 22.5L9.5 14.5L1.5 12L9.5 9.5L12 1.5Z" />
        </svg>
      </div>
    </header>
  );
}
