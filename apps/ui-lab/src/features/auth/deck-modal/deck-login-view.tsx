'use client';

import type { FormEvent } from 'react';
import { useI18n } from '../../../i18n';
import { AuthField, PasswordField } from '../components/auth-field';
import { IdentitySwitchDialog } from '../components/identity-switch-dialog';
import styles from './auth-deck-modal.module.css';

export function DeckLoginView({
  titleId,
  email,
  onEmailChange,
  password,
  onPasswordChange,
  submitting,
  error,
  guestNickname,
  confirmSwitchOpen,
  onSubmit,
  onConfirmSwitch,
  onCancelSwitch,
  onForgotPassword,
  onContinueGuest,
}: {
  titleId: string;
  email: string;
  onEmailChange: (value: string) => void;
  password: string;
  onPasswordChange: (value: string) => void;
  submitting: boolean;
  error: string;
  guestNickname?: string;
  confirmSwitchOpen: boolean;
  onSubmit: () => void;
  onConfirmSwitch: () => void;
  onCancelSwitch: () => void;
  onForgotPassword: () => void;
  onContinueGuest: () => void;
}) {
  const { t } = useI18n();

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    onSubmit();
  };

  return (
    <div className={`${styles.viewCrossFade} ${styles.deckFieldScope}`}>
      <div className={styles.headerBlock}>
        <h2 id={titleId} className={styles.title}>
          {t('auth.login.title')}
        </h2>
        <p className={styles.subtitle}>{t('auth.deck.loginSubtitle')}</p>
      </div>

      {error && (
        <div className={styles.errorBox} role="alert">
          {error}
        </div>
      )}

      <form className={styles.form} onSubmit={handleSubmit}>
        <AuthField
          id="deck-login-email"
          label={t('auth.login.emailLabel')}
          type="email"
          autoComplete="email"
          maxLength={254}
          placeholder={t('auth.login.emailPlaceholder')}
          value={email}
          onChange={(event) => onEmailChange(event.target.value)}
          required
        />

        <PasswordField
          id="deck-login-password"
          label={t('auth.login.passwordLabel')}
          labelExtra={
            <button
              type="button"
              className={styles.inlineActionBtn}
              disabled={submitting}
              onClick={onForgotPassword}
            >
              {t('auth.login.forgotLink')}
            </button>
          }
          autoComplete="current-password"
          maxLength={256}
          placeholder="••••••••••••"
          value={password}
          onChange={(event) => onPasswordChange(event.target.value)}
          required
        />

        <button type="submit" disabled={submitting} className={styles.ctaBtn}>
          {submitting ? t('auth.login.submitting') : t('auth.deck.loginCta')}
        </button>
      </form>

      <div className={styles.footerCenter}>
        <button
          type="button"
          className={styles.ghostLinkBtn}
          disabled={submitting}
          onClick={onContinueGuest}
        >
          {t('auth.deck.continueGuest')}
        </button>
      </div>

      <IdentitySwitchDialog
        open={confirmSwitchOpen}
        guestNickname={guestNickname}
        busy={submitting}
        onConfirm={onConfirmSwitch}
        onCancel={onCancelSwitch}
      />
    </div>
  );
}
