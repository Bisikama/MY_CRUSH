'use client';

import { useI18n } from '../../../i18n';
import styles from '../game-hub.module.css';

export interface HubWelcomeHeroProps {
  nickname: string | null;
  motionEnabled: boolean;
  onToggleMotion: () => void;
  onEnterScenicPeek: () => void;
}

/**
 * Frosted welcome hero banner at the top of Game Hub (`/`).
 * Displays greeting copy, scene motion & scenic peek controls, and 3D clay mascot artwork.
 */
export function HubWelcomeHero({
  nickname,
  motionEnabled,
  onToggleMotion,
  onEnterScenicPeek,
}: HubWelcomeHeroProps) {
  const { t } = useI18n();

  return (
    <section className={styles.welcomeCard} aria-labelledby="hub-welcome-heading">
      <div className={`${styles.welcomeGlow} ${styles.welcomeGlowRight}`} aria-hidden="true" />
      <div className={`${styles.welcomeGlow} ${styles.welcomeGlowLeft}`} aria-hidden="true" />

      <div className={styles.welcomeTopBar}>
        <div className={styles.eyebrowPill}>
          <span aria-hidden="true">☀</span>
          <span>{t('hub.eyebrow')}</span>
        </div>

        <div className={styles.sceneControls}>
          <button
            type="button"
            className={styles.sceneControlBtn}
            aria-pressed={motionEnabled}
            onClick={onToggleMotion}
          >
            <span aria-hidden="true">{motionEnabled ? '🌾' : '☁'}</span>
            <span>{motionEnabled ? t('hub.sceneMotionOn') : t('hub.sceneMotionOff')}</span>
          </button>

          <button
            type="button"
            className={styles.sceneControlBtn}
            onClick={onEnterScenicPeek}
          >
            <span aria-hidden="true">🌿</span>
            <span>{t('hub.scenicPeekOn')}</span>
          </button>
        </div>
      </div>

      <div className={styles.welcomeContent}>
        <div className={styles.welcomeCopy}>
          <h1 id="hub-welcome-heading" className={styles.welcomeTitle}>
            {t('hub.welcomeTitle')}
          </h1>
          <p className={styles.welcomeSubtitle}>{t('hub.welcomeSubtitle')}</p>
        </div>

        <div className={styles.welcomeArtWrap}>
          <div className={styles.welcomeArtFrame}>
            <img
              src="/images/hub/hero-mascots.jpg"
              alt={t('hub.heroAlt')}
              className={styles.welcomeArtImg}
            />
          </div>
          <div className={styles.welcomeSticker}>
            <span className={styles.stickerStar} aria-hidden="true">
              ★
            </span>
            <span>
              {nickname ? t('hub.stickerWithName', { nickname }) : t('hub.stickerDefault')}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
