'use client';

import { useEffect, useRef, useState } from 'react';
import { useI18n } from '../i18n';
import { useAuthModalStore } from '../features/auth/deck-modal';
import { demoCode, demoEmail, demoPassword, labData } from '../mock/data';
import { authChanged } from '../lib/client';
import { labScenes, type LabScene } from '../mock/match';
import { usePlatform } from '../providers/platform-provider';
import { useLoadingPreviewStore } from './loading/loading-preview.store';
import styles from './lab-controls.module.css';

export function LabControls() {
  const { t } = useI18n();
  const openAuthModal = useAuthModalStore((state) => state.openModal);
  const [scene, setScene] = useState<LabScene>('lobby');
  const previewSkeleton = useLoadingPreviewStore((state) => state.previewSkeleton);
  const togglePreviewSkeleton = useLoadingPreviewStore((state) => state.togglePreviewSkeleton);
  const triggerTransition = useLoadingPreviewStore((state) => state.triggerTransition);
  const {
    room,
    matchFocused,
    lastScene,
    connected,
    canSwitch,
    perspective,
    switchPlayer,
    toggleConnection,
    openScene,
    previewPending,
    identity,
  } = usePlatform();
  const isAdmin = identity?.role === 'ADMIN';

  function toggleDemoAdmin() {
    const nextRole = isAdmin ? 'PLAYER' : 'ADMIN';
    labData.account = { ...labData.account, role: nextRole };
    labData.identity = labData.account;
    authChanged();
  }
  const panel = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    function toggle(event: KeyboardEvent) {
      if (!event.shiftKey || event.key !== 'F2' || event.repeat || !panel.current) return;
      event.preventDefault();
      panel.current.open = !panel.current.open;
    }
    window.addEventListener('keydown', toggle);
    return () => window.removeEventListener('keydown', toggle);
  }, []);

  return (
    <details
      ref={panel}
      className={matchFocused ? `${styles.panel} ${styles.inMatch}` : styles.panel}
    >
      <summary>{t('lab.summary')}</summary>
      <div className={styles.controls}>
        <label htmlFor="lab-scene">{t('lab.sceneLabel')}</label>
        <select
          id="lab-scene"
          value={scene}
          onChange={(event) => setScene(event.target.value as LabScene)}
        >
          {Object.entries(labScenes).map(([id, { label }]) => (
            <option key={id} value={id}>
              {label}
            </option>
          ))}
        </select>
        <div className={styles.row}>
          <button type="button" onClick={() => openScene(scene)}>
            {t('lab.openScene')}
          </button>
          <button
            type="button"
            disabled={!lastScene}
            onClick={() => lastScene && openScene(lastScene)}
          >
            {t('lab.replay')}
          </button>
          <button type="button" onClick={() => window.location.replace('/')}>
            {t('lab.reset')}
          </button>
        </div>
        <div className={styles.row} role="group" aria-label={t('lab.previewGroupAria')}>
          <button type="button" aria-pressed={previewSkeleton} onClick={togglePreviewSkeleton}>
            {previewSkeleton ? t('lab.skeletonOn') : t('lab.skeletonOff')}
          </button>
          <button type="button" onClick={() => triggerTransition(t('lab.transitionSampleLabel'))}>
            {t('lab.triggerTransition')}
          </button>
          <button type="button" aria-pressed={isAdmin} onClick={toggleDemoAdmin}>
            {isAdmin ? t('lab.adminOn') : t('lab.adminOff')}
          </button>
        </div>
        {canSwitch && (
          <div className={styles.row} role="group" aria-label={t('lab.lanPerspectiveAria')}>
            <button
              type="button"
              aria-pressed={perspective === 0}
              disabled={previewPending}
              onClick={() => switchPlayer(0)}
            >
              P1
            </button>
            <button
              type="button"
              aria-pressed={perspective === 1}
              disabled={previewPending}
              onClick={() => switchPlayer(1)}
            >
              P2
            </button>
          </div>
        )}
        {room && (
          <button type="button" disabled={previewPending} onClick={toggleConnection}>
            {connected ? t('lab.disconnect') : t('lab.reconnect')}
          </button>
        )}
        <p>
          <button
            type="button"
            style={{
              border: 0,
              background: 'transparent',
              padding: 0,
              minHeight: 'auto',
              textDecoration: 'underline',
              cursor: 'pointer',
            }}
            onClick={() => openAuthModal('login')}
          >
            {t('lab.demoAccountLink')}
          </button>{' '}
          {demoEmail} · {demoPassword}
          <br />
          {t('lab.demoCodeNote', { code: demoCode })}
        </p>
      </div>
    </details>
  );
}
