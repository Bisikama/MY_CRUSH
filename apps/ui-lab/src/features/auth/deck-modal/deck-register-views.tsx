'use client';

import type { FormEvent } from 'react';
import { useI18n } from '../../../i18n';
import type { ChallengePurpose } from '../auth-api';
import { AuthField, PasswordField } from '../components/auth-field';
import { OtpInput } from '../components/otp-input';
import type { EmailChallengeStep } from '../hooks/use-email-challenge';
import { DeckStepHeader } from './deck-step-header';
import styles from './auth-deck-modal.module.css';

export interface DeckChallengeProps {
  titleId: string;
  purpose: ChallengePurpose;
  step: EmailChallengeStep;
  loading: boolean;
  email: string;
  challengeEmail?: string;
  onEmailChange: (value: string) => void;
  code: string;
  onCodeChange: (value: string) => void;
  nickname: string;
  onNicknameChange: (value: string) => void;
  password: string;
  onPasswordChange: (value: string) => void;
  confirmation: string;
  onConfirmationChange: (value: string) => void;
  remainingSeconds: number;
  submitting: boolean;
  error: string;
  emailAlreadyRegistered: boolean;
  guestNickname?: string;
  onStart: () => void;
  onVerify: () => void;
  onResend: () => void;
  onChangeEmail: () => void;
  onComplete: () => void;
  onSwitchToLogin: () => void;
  onSwitchToReset: () => void;
}

export function DeckRegisterViews({
  titleId,
  purpose,
  step,
  loading,
  email,
  challengeEmail,
  onEmailChange,
  code,
  onCodeChange,
  nickname,
  onNicknameChange,
  password,
  onPasswordChange,
  confirmation,
  onConfirmationChange,
  remainingSeconds,
  submitting,
  error,
  emailAlreadyRegistered,
  guestNickname,
  onStart,
  onVerify,
  onResend,
  onChangeEmail,
  onComplete,
  onSwitchToLogin,
  onSwitchToReset,
}: DeckChallengeProps) {
  const { t } = useI18n();
  const isReset = purpose === 'reset';
  const activeEmail = challengeEmail ?? email;

  if (loading) {
    return (
      <div className={styles.viewCrossFade}>
        <h2 id={titleId} className={styles.title}>
          {isReset ? t('auth.emailStep.resetTitle') : t('auth.emailStep.registerTitle')}
        </h2>
        <p role="status" className={styles.statusText}>
          {t('auth.deck.loadingFlow')}
        </p>
      </div>
    );
  }

  if (step === 'completed') {
    return (
      <div className={styles.viewCrossFade}>
        <div className={styles.headerBlock}>
          <div className={styles.leavingDoneCheck} aria-hidden="true">
            ✓
          </div>
          <h2 id={titleId} className={styles.title} style={{ marginTop: 14 }}>
            {t('auth.resetSuccess.title')}
          </h2>
          <p className={styles.subtitle}>{t('auth.resetSuccess.description')}</p>
        </div>

        <button type="button" className={styles.ctaBtn} onClick={onSwitchToLogin}>
          {t('auth.resetSuccess.cta')}
        </button>
      </div>
    );
  }

  if (step === 'verify') {
    const handleVerify = (event: FormEvent) => {
      event.preventDefault();
      onVerify();
    };

    return (
      <div className={`${styles.viewCrossFade} ${styles.deckFieldScope}`}>
        <DeckStepHeader step={2} tone={purpose} />

        <div className={styles.headerBlock}>
          <h2 id={titleId} className={styles.title}>
            {t('auth.verification.title')}
          </h2>
          <p className={styles.subtitle}>
            {isReset ? t('auth.verification.resetNote') : t('auth.verification.registerNote')}
          </p>
        </div>

        <div className={styles.emailMetaRow}>
          <span className={styles.emailMetaValue} title={activeEmail}>
            {activeEmail}
          </span>
          <button
            type="button"
            disabled={submitting}
            className={styles.inlineActionBtn}
            onClick={onChangeEmail}
          >
            {t('auth.verification.changeEmail')}
          </button>
        </div>

        {error && (
          <div className={styles.errorBox} role="alert">
            {error}
          </div>
        )}

        <form className={styles.form} onSubmit={handleVerify}>
          <OtpInput
            id={`deck-${purpose}-otp`}
            label={t('auth.verification.otpLabel')}
            value={code}
            onChange={onCodeChange}
            disabled={submitting}
          />

          <button type="submit" disabled={submitting} className={styles.ctaBtn}>
            {submitting ? t('auth.verification.submitting') : t('auth.deck.verifyCta')}
          </button>
        </form>

        <div className={styles.footerSplit}>
          <button
            type="button"
            disabled={submitting}
            className={styles.ghostLinkBtn}
            onClick={onChangeEmail}
          >
            {t('auth.deck.pullPrevCard')}
          </button>
          <button
            type="button"
            disabled={submitting || remainingSeconds > 0}
            className={styles.ghostLinkBtn}
            onClick={onResend}
          >
            {remainingSeconds > 0
              ? t('auth.verification.resendCountdown', { seconds: remainingSeconds })
              : t('auth.verification.resendButton')}
          </button>
        </div>
        <p className={styles.validityHint}>{t('auth.verification.validityNote')}</p>
      </div>
    );
  }

  if (step === 'details') {
    const handleComplete = (event: FormEvent) => {
      event.preventDefault();
      onComplete();
    };

    return (
      <div className={`${styles.viewCrossFade} ${styles.deckFieldScope}`}>
        <DeckStepHeader step={3} tone={purpose} />

        <div className={styles.headerBlock}>
          <h2 id={titleId} className={styles.title}>
            {isReset ? t('auth.resetPassword.title') : t('auth.registration.title')}
          </h2>
          {isReset && <p className={styles.subtitle}>{t('auth.resetPassword.sessionsNote')}</p>}
        </div>

        <div className={styles.emailMetaRow}>
          <span className={styles.emailMetaValue} title={activeEmail}>
            ✓ {activeEmail}
          </span>
          <button
            type="button"
            disabled={submitting}
            className={styles.inlineActionBtn}
            onClick={onChangeEmail}
          >
            {t('auth.verification.changeEmail')}
          </button>
        </div>

        {error && (
          <div className={styles.errorBox} role="alert">
            {error}
          </div>
        )}

        <form className={styles.form} onSubmit={handleComplete}>
          {!isReset && (
            <AuthField
              id="deck-register-nickname"
              label={t('auth.registration.nicknameLabel')}
              autoComplete="nickname"
              minLength={2}
              maxLength={30}
              placeholder={t('auth.registration.nicknamePlaceholder')}
              value={nickname}
              onChange={(event) => onNicknameChange(event.target.value)}
              required
            />
          )}

          <PasswordField
            id={`deck-${purpose}-password`}
            label={t('auth.registration.passwordLabel')}
            autoComplete="new-password"
            maxLength={256}
            placeholder={t('auth.registration.passwordPlaceholder')}
            showQualityMeter
            value={password}
            onChange={(event) => onPasswordChange(event.target.value)}
            required
          />

          <PasswordField
            id={`deck-${purpose}-confirm`}
            label={t('auth.registration.confirmLabel')}
            autoComplete="new-password"
            maxLength={256}
            placeholder={t('auth.registration.confirmPlaceholder')}
            toggleAriaLabel={t('auth.registration.confirmToggleAria')}
            value={confirmation}
            onChange={(event) => onConfirmationChange(event.target.value)}
            required
          />

          <button type="submit" disabled={submitting} className={styles.ctaBtn}>
            {submitting
              ? isReset
                ? t('auth.resetPassword.submitting')
                : t('auth.registration.submitting')
              : isReset
                ? t('auth.resetPassword.submit')
                : t('auth.deck.finishRegisterCta')}
          </button>
        </form>
      </div>
    );
  }

  // Step 1: Email entry card
  const handleStart = (event: FormEvent) => {
    event.preventDefault();
    onStart();
  };

  return (
    <div className={`${styles.viewCrossFade} ${styles.deckFieldScope}`}>
      <DeckStepHeader step={1} tone={purpose} />

      <div className={styles.headerBlock}>
        <h2 id={titleId} className={styles.title}>
          {isReset ? t('auth.emailStep.resetTitle') : t('auth.emailStep.registerTitle')}
        </h2>
        <p className={styles.subtitle}>
          {isReset ? t('auth.emailStep.resetNote') : t('auth.deck.registerSubtitle')}
        </p>
      </div>

      {!isReset && guestNickname && (
        <div className={styles.infoBanner}>
          {t('auth.emailStep.guestUpgradePrefix')}
          <strong>{guestNickname}</strong>
          {t('auth.emailStep.guestUpgradeSuffix')}
        </div>
      )}

      {error && (
        <div className={styles.errorBox} role="alert">
          {error}
        </div>
      )}

      <form className={styles.form} onSubmit={handleStart}>
        <AuthField
          id={`deck-${purpose}-email`}
          label={t('auth.login.emailLabel')}
          type="email"
          autoComplete="email"
          maxLength={254}
          placeholder={t('auth.login.emailPlaceholder')}
          value={email}
          onChange={(event) => onEmailChange(event.target.value)}
          required
        />

        <button type="submit" disabled={submitting} className={styles.ctaBtn}>
          {submitting ? t('auth.emailStep.submitting') : t('auth.deck.sendCodeCta')}
        </button>
      </form>

      {emailAlreadyRegistered && (
        <div className={styles.footerCenter}>
          <button type="button" className={styles.inlineActionBtn} onClick={onSwitchToReset}>
            {t('auth.emailStep.forgotLink')}
          </button>
        </div>
      )}
    </div>
  );
}
