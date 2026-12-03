'use client';

import type { RefObject } from 'react';
import { useI18n } from '../../../i18n';
import type { AuthModalTab } from '../auth-modal.store';
import styles from './auth-deck-modal.module.css';

export function DeckModeTabs({
  tab,
  disabled,
  closeButtonRef,
  onSelectTab,
  onClose,
}: {
  tab: AuthModalTab;
  disabled?: boolean;
  closeButtonRef: RefObject<HTMLButtonElement | null>;
  onSelectTab: (next: AuthModalTab) => void;
  onClose: () => void;
}) {
  const { t } = useI18n();

  return (
    <div className={styles.topRow}>
      {tab === 'reset' ? (
        <button
          type="button"
          className={styles.resetBackBtn}
          disabled={disabled}
          onClick={() => onSelectTab('login')}
        >
          {t('auth.emailStep.backToLogin')}
        </button>
      ) : (
        <div className={styles.tabTrack} role="tablist" aria-label={t('auth.deck.modeTabsAria')}>
          <span
            aria-hidden="true"
            className={`${styles.tabThumb} ${tab === 'register' ? styles.tabThumbRegister : ''}`}
          />
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'login'}
            disabled={disabled}
            className={`${styles.tabBtn} ${tab === 'login' ? styles.tabBtnActive : ''}`}
            onClick={() => onSelectTab('login')}
          >
            {t('auth.login.kicker')}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'register'}
            disabled={disabled}
            className={`${styles.tabBtn} ${tab === 'register' ? styles.tabBtnActive : ''}`}
            onClick={() => onSelectTab('register')}
          >
            {t('auth.login.createAccount')}
          </button>
        </div>
      )}

      <button
        ref={closeButtonRef}
        type="button"
        className={styles.closeBtn}
        aria-label={t('auth.deck.closeAria')}
        disabled={disabled}
        onClick={onClose}
      >
        ×
      </button>
    </div>
  );
}
