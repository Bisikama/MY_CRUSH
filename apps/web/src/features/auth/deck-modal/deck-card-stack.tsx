'use client';

import type { ReactNode } from 'react';
import { useI18n } from '../../../i18n';
import type { AuthModalTab } from '../auth-modal.store';
import type {
  CardTransitionDirection,
  DeckState,
  LeavingCardSnapshot,
} from '../hooks/use-card-deck-motion';
import styles from './auth-deck-modal.module.css';

function LeavingCardOverlay({ leaving }: { leaving: LeavingCardSnapshot }) {
  const { t } = useI18n();
  const label =
    leaving.cardIndex === 1
      ? t('auth.deck.stepEmailShort')
      : leaving.cardIndex === 2
        ? t('auth.deck.stepVerifyShort')
        : t('auth.deck.stepDetailsShort');

  const motionClass =
    leaving.direction === 'forward' ? styles.leavingCardForward : styles.leavingCardBackward;

  return (
    <div
      key={leaving.id}
      className={`${styles.leavingCardLayer} ${motionClass}`}
      data-leaving-direction={leaving.direction}
      aria-hidden="true"
    >
      <div className={styles.leavingFaceFront}>
        <div className={styles.leavingDoneCheck}>✓</div>
        <span className={styles.leavingDoneBadge}>
          {t('auth.deck.cardStepBadge', { step: leaving.cardIndex, total: 3, label })}
        </span>
        <p className={styles.leavingDoneTitle}>{t('auth.deck.cardCompletedLabel')}</p>
      </div>

      <div className={styles.leavingFaceBack}>
        <div className={styles.cardBackFrame} />
        <span className={styles.cardBackCornerTL}>✦</span>
        <div className={styles.cardBackEmblem}>DQ</div>
        <span className={styles.cardBackCornerBR}>✦</span>
      </div>
    </div>
  );
}

/**
 * 3D Stacked Quiz Card Deck stage:
 * - Renders 2 tilted background cards that fan out on Register/Reset and gather on Login.
 * - Renders the active interactive front white card with rise-to-front spring motion.
 * - Renders the 3D face-down flipping overlay card whenever a step finishes.
 */
export function DeckCardStack({
  tab,
  deckState,
  backCardCount,
  closing,
  completing,
  leavingCard,
  enterMotion,
  enterKey,
  titleId,
  children,
}: {
  tab: AuthModalTab;
  deckState: DeckState;
  backCardCount: 0 | 1 | 2;
  closing: boolean;
  completing: boolean;
  leavingCard: LeavingCardSnapshot | null;
  enterMotion: CardTransitionDirection;
  enterKey: number;
  titleId: string;
  children: ReactNode;
}) {
  const stageClass = [
    styles.deckStage,
    closing ? styles.deckStageClosing : '',
    completing ? styles.deckStageCompleting : '',
  ]
    .filter(Boolean)
    .join(' ');

  const frontMotionClass =
    enterMotion === 'forward'
      ? styles.frontCardEnterForward
      : enterMotion === 'backward'
        ? styles.frontCardEnterBackward
        : '';

  const ribbonAClass = tab === 'reset' ? styles.backCardRibbonLavender : styles.backCardRibbonMint;

  return (
    <div
      className={stageClass}
      data-deck-state={deckState}
      data-back-cards={backCardCount}
      data-auth-tab={tab}
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
    >
      <div className={`${styles.backCard} ${styles.backCardB}`} aria-hidden="true">
        <div className={`${styles.backCardRibbon} ${styles.backCardRibbonAmber}`} />
        <div className={styles.backCardPip} />
      </div>

      <div className={`${styles.backCard} ${styles.backCardA}`} aria-hidden="true">
        <div className={`${styles.backCardRibbon} ${ribbonAClass}`} />
        <div className={styles.backCardPip} />
      </div>

      <div className={`${styles.frontCard} ${frontMotionClass}`} data-enter-key={enterKey}>
        <div className={styles.cardInner}>{children}</div>
      </div>

      {leavingCard && <LeavingCardOverlay leaving={leavingCard} />}
    </div>
  );
}
