'use client';

import { useEffect, useState } from 'react';
import { useLoadingPreviewStore } from '../../components/loading/loading-preview.store';
import { GameHubSkeleton } from '../../components/loading/page-skeletons';
import { useI18n } from '../../i18n';
import { usePlatform } from '../../providers/platform-provider';
import { MeadowFarmScene } from '../scenes/meadow-farm';
import { HubPlayableGameCard, HubUpcomingGameCard } from './components/hub-game-card';
import { HubWelcomeHero } from './components/hub-welcome-hero';
import styles from './game-hub.module.css';
import { PLAYABLE_HUB_GAME, UPCOMING_HUB_GAMES } from './hub-games.config';

/**
 * DuoQuest Home / Game Hub Orchestrator (`/`).
 * Layers the animated MeadowFarmScene backdrop beneath frosted game selection cards.
 */
export function GameHub() {
  const { t } = useI18n();
  const previewSkeleton = useLoadingPreviewStore((state) => state.previewSkeleton);
  const { identity } = usePlatform();

  const [motionEnabled, setMotionEnabled] = useState(true);
  const [scenicPeek, setScenicPeek] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setMotionEnabled(false);
    }
  }, []);

  const toggleMotion = () => setMotionEnabled((prev) => !prev);

  return (
    <>
      <MeadowFarmScene variant="backdrop" motionEnabled={motionEnabled} />

      {previewSkeleton ? (
        <div className={styles.skeletonLayer}>
          <GameHubSkeleton />
        </div>
      ) : scenicPeek ? (
        <div className={`${styles.hubStage} ${styles.scenicViewport}`} data-scenic-peek="true">
          <div className={styles.scenicDock}>
            <button
              type="button"
              className={styles.sceneControlBtn}
              onClick={() => setScenicPeek(false)}
            >
              <span aria-hidden="true">🌿</span>
              <span>{t('hub.scenicPeekOff')}</span>
            </button>

            <button
              type="button"
              className={styles.sceneControlBtn}
              aria-pressed={motionEnabled}
              onClick={toggleMotion}
            >
              <span aria-hidden="true">{motionEnabled ? '🌾' : '☁'}</span>
              <span>{motionEnabled ? t('hub.sceneMotionOn') : t('hub.sceneMotionOff')}</span>
            </button>
          </div>
        </div>
      ) : (
        <div className={styles.hubStage}>
          <HubWelcomeHero
            nickname={identity?.nickname ?? null}
            motionEnabled={motionEnabled}
            onToggleMotion={toggleMotion}
            onEnterScenicPeek={() => setScenicPeek(true)}
          />

          <section className={styles.gamesSection} aria-labelledby="hub-games-heading">
            <div className={styles.sectionHeaderBar}>
              <div className={styles.sectionTitleGroup}>
                <h2 id="hub-games-heading" className={styles.sectionTitle}>
                  {t('hub.sectionTitle')}
                </h2>
                <span className={styles.countBadge}>{t('hub.countBadge')}</span>
              </div>
              <span className={styles.sectionHint}>{t('hub.sectionHint')}</span>
            </div>

            <div className={styles.cardsGrid}>
              <HubPlayableGameCard game={PLAYABLE_HUB_GAME} />
              {UPCOMING_HUB_GAMES.map((upcomingGame) => (
                <HubUpcomingGameCard key={upcomingGame.id} game={upcomingGame} />
              ))}
            </div>
          </section>
        </div>
      )}
    </>
  );
}
