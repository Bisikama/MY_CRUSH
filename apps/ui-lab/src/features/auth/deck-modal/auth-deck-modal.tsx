'use client';

import { useCallback, useEffect, useId, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { usePlatform } from '../../../providers/platform-provider';
import { useAuthModalStore } from '../auth-modal.store';
import {
  CARD_COMPLETE_DURATION_MS,
  MODAL_EXIT_DURATION_MS,
  useCardDeckMotion,
  usePrefersReducedMotion,
} from '../hooks/use-card-deck-motion';
import { useEmailChallenge } from '../hooks/use-email-challenge';
import { useLogin } from '../hooks/use-login';
import { useResendCountdown } from '../hooks/use-resend-countdown';
import { DeckCardStack } from './deck-card-stack';
import { DeckLoginView } from './deck-login-view';
import { DeckModeTabs } from './deck-mode-tabs';
import { DeckRegisterViews } from './deck-register-views';
import styles from './auth-deck-modal.module.css';

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

function AuthDeckModalContent() {
  const router = useRouter();
  const titleId = useId();
  const backdropRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const { identity } = usePlatform();
  const tab = useAuthModalStore((state) => state.tab);
  const closing = useAuthModalStore((state) => state.closing);
  const completing = useAuthModalStore((state) => state.completing);
  const redirectTo = useAuthModalStore((state) => state.redirectTo);
  const setTab = useAuthModalStore((state) => state.setTab);
  const beginComplete = useAuthModalStore((state) => state.beginComplete);
  const requestClose = useAuthModalStore((state) => state.requestClose);
  const finishClose = useAuthModalStore((state) => state.finishClose);

  const reducedMotion = usePrefersReducedMotion();

  const triggerDismiss = useCallback(() => {
    if (closing || completing) return;
    requestClose();
    clearTimeout(closeTimerRef.current);
    if (reducedMotion) {
      finishClose();
      return;
    }
    closeTimerRef.current = setTimeout(() => {
      closeTimerRef.current = undefined;
      finishClose();
    }, MODAL_EXIT_DURATION_MS);
  }, [closing, completing, finishClose, reducedMotion, requestClose]);

  const handleAuthSuccess = useCallback(() => {
    beginComplete();
    clearTimeout(closeTimerRef.current);
    const finalize = () => {
      closeTimerRef.current = undefined;
      finishClose();
      if (redirectTo) {
        router.push(redirectTo);
      }
    };
    if (reducedMotion) {
      finalize();
      return;
    }
    closeTimerRef.current = setTimeout(finalize, CARD_COMPLETE_DURATION_MS);
  }, [beginComplete, finishClose, redirectTo, reducedMotion, router]);

  const guestNickname = identity?.kind === 'guest' ? identity.nickname : undefined;

  const login = useLogin(identity, { onSuccess: handleAuthSuccess });
  const registerFlow = useEmailChallenge('register', guestNickname ?? '', {
    onRegisterSuccess: handleAuthSuccess,
  });
  const resetFlow = useEmailChallenge('reset', '');

  const activeChallenge = tab === 'reset' ? resetFlow : registerFlow;
  const remainingSeconds = useResendCountdown(
    activeChallenge.challenge?.resendAt,
    Boolean(
      tab !== 'login' &&
      activeChallenge.challenge &&
      !activeChallenge.challenge.verified &&
      activeChallenge.step === 'verify',
    ),
  );

  const deck = useCardDeckMotion({
    tab,
    step: activeChallenge.step,
    reducedMotion,
  });

  const busy =
    closing || completing || (tab === 'login' ? login.submitting : activeChallenge.submitting);

  // Restore focus on close and lock background scroll while modal is open.
  useEffect(() => {
    const previousActive = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.requestAnimationFrame(() => {
      const firstInput = backdropRef.current?.querySelector<HTMLElement>('input:not([disabled])');
      (firstInput ?? closeButtonRef.current)?.focus();
    });

    return () => {
      window.cancelAnimationFrame(focusTimer);
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = undefined;
      document.body.style.overflow = prevOverflow;
      previousActive?.focus?.();
    };
  }, []);

  // Re-focus primary input smoothly when advancing steps inside the deck.
  useEffect(() => {
    if (tab === 'login' || closing || completing) return;
    const focusTimer = window.requestAnimationFrame(() => {
      const firstInput = backdropRef.current?.querySelector<HTMLElement>('input:not([disabled])');
      firstInput?.focus();
    });
    return () => window.cancelAnimationFrame(focusTimer);
  }, [activeChallenge.step, closing, completing, tab]);

  // Escape dismissal & keyboard focus trap.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (login.confirmSwitchOpen) return;
      if (event.key === 'Escape') {
        event.preventDefault();
        if (!busy) triggerDismiss();
        return;
      }
      if (event.key === 'Tab' && backdropRef.current) {
        const focusables = Array.from(
          backdropRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
        ).filter((el) => el.offsetParent !== null);
        if (focusables.length < 2) return;
        const first = focusables[0]!;
        const last = focusables[focusables.length - 1]!;
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [busy, login.confirmSwitchOpen, triggerDismiss]);

  return (
    <div
      ref={backdropRef}
      className={`${styles.backdrop} ${closing || completing ? styles.backdropClosing : ''}`}
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget && !busy) {
          triggerDismiss();
        }
      }}
    >
      <DeckCardStack
        tab={tab}
        deckState={deck.deckState}
        backCardCount={deck.backCardCount}
        closing={closing}
        completing={completing}
        leavingCard={deck.leavingCard}
        enterMotion={deck.enterMotion}
        enterKey={deck.enterKey}
        titleId={titleId}
      >
        <DeckModeTabs
          tab={tab}
          disabled={busy}
          closeButtonRef={closeButtonRef}
          onSelectTab={setTab}
          onClose={triggerDismiss}
        />

        {tab === 'login' ? (
          <DeckLoginView
            titleId={titleId}
            email={login.email}
            onEmailChange={login.setEmail}
            password={login.password}
            onPasswordChange={login.setPassword}
            submitting={login.submitting}
            error={login.error}
            guestNickname={guestNickname}
            confirmSwitchOpen={login.confirmSwitchOpen}
            onSubmit={login.requestSubmit}
            onConfirmSwitch={login.confirmGuestSwitch}
            onCancelSwitch={login.cancelGuestSwitch}
            onForgotPassword={() => setTab('reset')}
            onContinueGuest={triggerDismiss}
          />
        ) : (
          <DeckRegisterViews
            titleId={titleId}
            purpose={tab}
            step={activeChallenge.step}
            loading={activeChallenge.loading}
            email={activeChallenge.email}
            challengeEmail={activeChallenge.challenge?.email}
            onEmailChange={activeChallenge.setEmail}
            code={activeChallenge.code}
            onCodeChange={activeChallenge.setCode}
            nickname={activeChallenge.nickname}
            onNicknameChange={activeChallenge.setNickname}
            password={activeChallenge.password}
            onPasswordChange={activeChallenge.setPassword}
            confirmation={activeChallenge.confirmation}
            onConfirmationChange={activeChallenge.setConfirmation}
            remainingSeconds={remainingSeconds}
            submitting={activeChallenge.submitting}
            error={activeChallenge.error}
            emailAlreadyRegistered={activeChallenge.emailAlreadyRegistered}
            guestNickname={tab === 'register' ? guestNickname : undefined}
            onStart={activeChallenge.start}
            onVerify={activeChallenge.verify}
            onResend={activeChallenge.resend}
            onChangeEmail={activeChallenge.changeEmail}
            onComplete={activeChallenge.complete}
            onSwitchToLogin={() => setTab('login')}
            onSwitchToReset={() => setTab('reset')}
          />
        )}
      </DeckCardStack>
    </div>
  );
}

/**
 * Mounted once inside MainShell so the exit/completion card flip finishes smoothly
 * even while `/play` swaps from `QuizGuestEntry` straight to `QuizSetup` underneath.
 */
export function AuthDeckModal() {
  const open = useAuthModalStore((state) => state.open);
  if (!open) return null;
  return <AuthDeckModalContent />;
}
