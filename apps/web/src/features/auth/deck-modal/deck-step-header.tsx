'use client';

import { useI18n } from '../../../i18n';
import type { CardStepIndex } from '../hooks/use-card-deck-motion';
import styles from './auth-deck-modal.module.css';

export function DeckStepHeader({
  step,
  tone = 'register',
}: {
  step: CardStepIndex;
  tone?: 'register' | 'reset';
}) {
  const { t } = useI18n();
  const isReset = tone === 'reset';

  const stepLabel =
    step === 1
      ? t('auth.deck.stepEmailShort')
      : step === 2
        ? t('auth.deck.stepVerifyShort')
        : t('auth.deck.stepDetailsShort');

  return (
    <div className={styles.stepRow}>
      <span className={`${styles.stepBadge} ${isReset ? styles.stepBadgeReset : ''}`}>
        {t('auth.deck.cardStepBadge', { step, total: 3, label: stepLabel })}
      </span>

      <div className={styles.stepDots} aria-label={t('auth.shell.stepBadge', { step, total: 3 })}>
        {([1, 2, 3] as const).map((index) => {
          const isDone = index < step;
          const isCurrent = index === step;
          const dotClass = [
            styles.stepDot,
            isDone ? (isReset ? styles.stepDotDoneReset : styles.stepDotDone) : '',
            isCurrent ? (isReset ? styles.stepDotActiveReset : styles.stepDotActive) : '',
          ]
            .filter(Boolean)
            .join(' ');
          return (
            <span key={index} className={dotClass} aria-hidden="true">
              {isDone ? '✓' : ''}
            </span>
          );
        })}
      </div>
    </div>
  );
}
