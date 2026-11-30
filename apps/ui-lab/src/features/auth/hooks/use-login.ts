'use client';

import { useRouter } from 'next/navigation';
import { useCallback, useRef, useState } from 'react';
import { authChanged, type GameIdentity } from '../../../lib/client';
import { loginWithPassword } from '../auth-api';

export interface UseLoginOptions {
  /** Custom handler invoked after login succeeds (replaces default `router.replace('/')`). */
  onSuccess?: () => void;
}

export function useLogin(identity: GameIdentity | null, options?: UseLoginOptions) {
  const router = useRouter();
  const onSuccess = options?.onSuccess;
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [confirmSwitchOpen, setConfirmSwitchOpen] = useState(false);
  const busyRef = useRef(false);

  const performLogin = useCallback(
    async (targetEmail: string, targetPassword: string) => {
      if (busyRef.current) return;
      busyRef.current = true;
      setSubmitting(true);
      setError('');
      try {
        await loginWithPassword({ email: targetEmail, password: targetPassword });
        setPassword('');
        setConfirmSwitchOpen(false);
        authChanged();
        if (onSuccess) {
          onSuccess();
        } else {
          router.replace('/');
        }
      } catch (cause) {
        setConfirmSwitchOpen(false);
        setError(cause instanceof Error ? cause.message : 'Không thể hoàn thành yêu cầu.');
      } finally {
        busyRef.current = false;
        setSubmitting(false);
      }
    },
    [onSuccess, router],
  );

  const requestSubmit = useCallback(() => {
    if (busyRef.current) return;
    setError('');
    if (identity?.kind === 'guest') {
      setConfirmSwitchOpen(true);
      return;
    }
    void performLogin(email, password);
  }, [email, identity?.kind, password, performLogin]);

  const confirmGuestSwitch = useCallback(() => {
    void performLogin(email, password);
  }, [email, password, performLogin]);

  const cancelGuestSwitch = useCallback(() => {
    if (busyRef.current) return;
    setConfirmSwitchOpen(false);
  }, []);

  return {
    email,
    setEmail,
    password,
    setPassword,
    error,
    setError,
    submitting,
    confirmSwitchOpen,
    requestSubmit,
    confirmGuestSwitch,
    cancelGuestSwitch,
  };
}
