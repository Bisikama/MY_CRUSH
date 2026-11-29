'use client';

import Link from 'next/link';
import { useI18n } from '../../../i18n';
import styles from '../game-hub.module.css';
import type { PlayableHubGameConfig, UpcomingHubGameConfig } from '../hub-games.config';

export function HubPlayableGameCard({ game }: { game: PlayableHubGameConfig }) {
  const { t } = useI18n();

  return (
    <article className={`${styles.gameCard} ${styles.gameCardPlayable}`}>
      <div className={styles.cardMedia}>
        <img src={game.imageSrc} alt={t(game.imageAltKey)} className={styles.cardImg} />
        <div className={styles.cardTopLeft}>
          <span className={`${styles.mediaPill} ${styles.mediaPillPlayers}`}>
            {t(game.playersPillKey)}
          </span>
        </div>
        <div className={styles.cardTopRight}>
          <span className={`${styles.mediaPill} ${styles.mediaPillReady}`}>
            {t(game.readyPillKey)}
          </span>
        </div>
      </div>

      <div className={styles.cardBody}>
        <div>
          <div className={styles.cardTags}>
            <span className={styles.tagChip}>{t(game.modesTagKey)}</span>
            <span className={styles.tagChip}>{t(game.layoutTagKey)}</span>
          </div>
          <h3 className={styles.cardTitle}>{t(game.titleKey)}</h3>
          <p className={styles.cardDesc}>{t(game.descriptionKey)}</p>
        </div>

        <Link href={game.href} className={styles.playCta}>
          <span>{t(game.ctaKey)}</span>
          <span className={styles.playArrow} aria-hidden="true">
            →
          </span>
        </Link>
      </div>
    </article>
  );
}

export function HubUpcomingGameCard({ game }: { game: UpcomingHubGameConfig }) {
  const { t } = useI18n();

  return (
    <article
      className={`${styles.gameCard} ${styles.gameCardFuture}`}
      aria-label={t(game.ariaLabelKey)}
    >
      <div className={`${styles.cardMedia} ${styles.cardMediaMuted}`}>
        <img
          src={game.imageSrc}
          alt={t(game.imageAltKey)}
          className={`${styles.cardImg} ${styles.cardImgMuted}`}
        />
        <div className={styles.cardTopLeft}>
          <span className={`${styles.mediaPill} ${styles.mediaPillMuted}`}>
            {t(game.statusPillKey)}
          </span>
        </div>
        <div className={styles.mysteryCenterBadge} aria-hidden="true">
          {game.badgeSymbol}
        </div>
      </div>

      <div className={styles.cardBody}>
        <div>
          <div className={styles.cardTags}>
            <span className={`${styles.tagChip} ${styles.tagChipMuted}`}>
              {t(game.statusPillKey)}
            </span>
          </div>
          <h3 className={`${styles.cardTitle} ${styles.cardTitleMuted}`}>{t(game.titleKey)}</h3>
          <p className={`${styles.cardDesc} ${styles.cardDescMuted}`}>{t(game.descriptionKey)}</p>
        </div>

        <div className={styles.futureStatus} aria-disabled="true">
          <span>{t(game.statusPillKey)}</span>
        </div>
      </div>
    </article>
  );
}
