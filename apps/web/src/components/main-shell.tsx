'use client';

import { usePathname } from 'next/navigation';
import { useEffect, type CSSProperties, type ReactNode } from 'react';
import { configureLocaleStorage, createLocalStorageAdapter, hydrateLocale } from '../i18n';
import {
  hydrateQuizPreferences,
  useActiveQuizTheme,
} from '../features/quiz/themes/quiz-preferences.store';
import { usePlatform } from '../providers/platform-provider';
import { ActiveRoomBanner } from './active-room-banner';
import { LeaveMatchDialog } from './leave-match-dialog';
import { SceneTransitionOverlay } from './loading/scene-transition';
import { SiteHeader } from './site-header';
import { AuthDeckModal } from '../features/auth/deck-modal';
import styles from './main-shell.module.css';

export function MainShell({ children, fonts }: { children: ReactNode; fonts: string }) {
  const pathname = usePathname();
  const { matchFocused } = usePlatform();
  const theme = useActiveQuizTheme();
  const isScenicHome = pathname === '/';
  const isWideRoute =
    isScenicHome || pathname === '/shop' || pathname === '/packs' || pathname === '/profile';

  useEffect(() => {
    configureLocaleStorage(createLocalStorageAdapter());
    hydrateLocale();
    hydrateQuizPreferences();
  }, []);

  const shellStyle = matchFocused
    ? ({ '--quiz-shell-bg': theme.visuals.shellBgColor } as CSSProperties)
    : undefined;

  return (
    <div
      className={`${styles.shell ?? ''} ${matchFocused ? styles.focused : 'lavender-shell-bg'} ${isScenicHome && !matchFocused ? (styles.scenicHomeShell ?? '') : ''} ${fonts}`}
      style={shellStyle}
    >
      {!matchFocused && <SiteHeader />}
      <div
        className={
          matchFocused ? styles.match : isWideRoute ? 'app-shell app-shell-wide' : 'app-shell'
        }
      >
        {!matchFocused && (
          <div className={styles.bannerLayer}>
            <ActiveRoomBanner />
          </div>
        )}
        <main>{children}</main>
        {!matchFocused && (
          <footer className={isScenicHome ? styles.scenicFooter : undefined}>
            DuoQuest <span>Học một chút. Chơi một trận. Kết nối nhiều hơn.</span>
            <span>DUOQUEST HUB · V1</span>
          </footer>
        )}
      </div>
      <LeaveMatchDialog />
      <SceneTransitionOverlay />
      <AuthDeckModal />
    </div>
  );
}
