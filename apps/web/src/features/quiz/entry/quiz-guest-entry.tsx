'use client';

import { useI18n } from '../../../i18n';
import { useAuthModalStore } from '../../auth/deck-modal';
import { CosmicBrandLockup } from './cosmic-brand-lockup';
import { CosmicSkyBackdrop } from './cosmic-sky-backdrop';
import styles from './quiz-guest-entry.module.css';

export interface QuizGuestEntryProps {
  /** Optional invited room code when entering via `/play/[code]`. */
  code?: string;
  nickname: string;
  onNicknameChange: (value: string) => void;
  onSubmit: () => void;
  busy: boolean;
  /** Account auth buttons are shown only on localhost / auth-enabled origins. */
  localHost: boolean;
  errorMessage?: string | null;
}

function SparklingBookIcon() {
  return (
    <svg className={styles.inputIcon} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path
        d="M4.5 9.5C4.5 8.4 5.4 7.5 6.5 7.5H12.2C14.1 7.5 15.6 8.6 16 10.2C16.4 8.6 17.9 7.5 19.8 7.5H25.5C26.6 7.5 27.5 8.4 27.5 9.5V22.5C27.5 23.6 26.6 24.5 25.5 24.5H19.4C17.8 24.5 16.5 25.3 16 26.5C15.5 25.3 14.2 24.5 12.6 24.5H6.5C5.4 24.5 4.5 23.6 4.5 22.5V9.5Z"
        fill="#f4f0ff"
        stroke="#4f3b8c"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M16 10.2V26.2" stroke="#6c52b8" strokeWidth="1.8" strokeLinecap="round" />
      <path
        d="M8.5 12.5H12.5M8.5 16.2H12.5M8.5 19.8H11.5M19.5 12.5H23.5M19.5 16.2H23.5M20.5 19.8H23.5"
        stroke="#8d76d4"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M25.5 2.5L26.4 5L28.9 5.9L26.4 6.8L25.5 9.3L24.6 6.8L22.1 5.9L24.6 5L25.5 2.5Z"
        fill="#f5b731"
      />
    </svg>
  );
}

/**
 * Minimalist centered Quiz Battle guest entry screen (`/play`) layered over
 * the Cosmic Universe of Knowledge animated starfield backdrop.
 */
export function QuizGuestEntry({
  code,
  nickname,
  onNicknameChange,
  onSubmit,
  busy,
  localHost,
  errorMessage,
}: QuizGuestEntryProps) {
  const { t } = useI18n();
  const openAuthModal = useAuthModalStore((state) => state.openModal);

  return (
    <>
      <CosmicSkyBackdrop />

      <section className={styles.stage} data-cosmic-entry="true" aria-label="Quiz Battle">
        <div className={styles.centerColumn}>
          <CosmicBrandLockup />

          {code && (
            <div className={styles.invitePill} role="status">
              <span aria-hidden="true">✦</span>
              <span>{t('quiz.welcome.inviteBadge', { code })}</span>
            </div>
          )}

          <form
            className={styles.entryForm}
            onSubmit={(event) => {
              event.preventDefault();
              onSubmit();
            }}
          >
            <label htmlFor="nickname" className="sr-only">
              {t('quiz.welcome.nicknameLabel')}
            </label>

            <div className={styles.inputShell}>
              <SparklingBookIcon />
              <input
                id="nickname"
                className={styles.nicknameInput}
                value={nickname}
                onChange={(event) => onNicknameChange(event.target.value)}
                minLength={2}
                maxLength={30}
                required
                autoComplete="nickname"
                spellCheck={false}
                placeholder={t('quiz.welcome.nicknamePlaceholder')}
              />
            </div>

            <div className={styles.actionsRow}>
              <button type="submit" disabled={busy} className={styles.primaryBtn}>
                {busy ? t('quiz.welcome.creating') : t('quiz.welcome.enterButton')}
              </button>

              {localHost && (
                <>
                  <button
                    type="button"
                    className={styles.secondaryBtn}
                    onClick={() => openAuthModal('login')}
                  >
                    {t('nav.login')}
                  </button>
                  <button
                    type="button"
                    className={styles.secondaryBtn}
                    onClick={() => openAuthModal('register')}
                  >
                    {t('quiz.welcome.registerButton')}
                  </button>
                </>
              )}
            </div>
          </form>

          {errorMessage && (
            <div className={styles.errorAlert} role="alert">
              {errorMessage}
            </div>
          )}

          <p className={styles.footnote}>{t('quiz.welcome.guestFootNote')}</p>
        </div>
      </section>
    </>
  );
}
