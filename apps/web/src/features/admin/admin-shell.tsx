'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState, type ReactNode } from 'react';
import {
  configureLocaleStorage,
  createLocalStorageAdapter,
  hydrateLocale,
  useI18n,
} from '../../i18n';
import { usePlatform } from '../../providers/platform-provider';
import { AdminGuard } from './admin-guard';
import { ADMIN_NAV_ITEMS, findAdminNavItem, type AdminNavIcon } from './admin-nav';
import styles from './admin.module.css';

function NavIcon({ icon }: { icon: AdminNavIcon }) {
  switch (icon) {
    case 'overview':
      return (
        <svg className={styles.navIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path d="M3 10.5L12 3l9 7.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M5 9.5V20h14V9.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'studio':
      return (
        <svg className={styles.navIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <circle cx="12" cy="8" r="3.5" />
          <path d="M5.5 20a6.5 6.5 0 0 1 13 0" strokeLinecap="round" />
        </svg>
      );
    case 'packs':
      return (
        <svg className={styles.navIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <rect x="4" y="4" width="16" height="16" rx="3" />
          <path d="M9.5 9.5a2.5 2.5 0 0 1 5 .8c0 1.4-2.5 1.9-2.5 3.2" strokeLinecap="round" />
          <circle cx="12" cy="16.8" r="0.6" fill="currentColor" />
        </svg>
      );
    case 'users':
      return (
        <svg className={styles.navIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <circle cx="9" cy="8.5" r="3" />
          <path d="M3.5 19a5.5 5.5 0 0 1 11 0" strokeLinecap="round" />
          <circle cx="16.5" cy="9.5" r="2.2" />
          <path d="M16.5 14.5a4 4 0 0 1 4 4" strokeLinecap="round" />
        </svg>
      );
    case 'shop':
      return (
        <svg className={styles.navIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path d="M4 9h16l-1.2 10H5.2L4 9Z" strokeLinejoin="round" />
          <path d="M8 9V6.5a4 4 0 0 1 8 0V9" strokeLinecap="round" />
        </svg>
      );
    case 'system':
      return (
        <svg className={styles.navIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <rect x="5" y="3.5" width="14" height="17" rx="2.5" />
          <path d="M8.5 8.5h7M8.5 12.5h7M8.5 16.5h4.5" strokeLinecap="round" />
        </svg>
      );
  }
}

export function AdminShell({ children, fonts }: { children: ReactNode; fonts?: string }) {
  const pathname = usePathname() || '/admin';
  const { locale, setLocale } = useI18n();
  const { identity } = usePlatform();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    configureLocaleStorage(createLocalStorageAdapter());
    hydrateLocale();
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const activeItem = findAdminNavItem(pathname);
  const mainItems = ADMIN_NAV_ITEMS.filter((item) => item.group === 'main');
  const systemItems = ADMIN_NAV_ITEMS.filter((item) => item.group === 'system');
  const displayName = identity?.nickname ?? 'Admin';
  const avatarInitial = displayName.trim().charAt(0).toUpperCase() || 'A';

  return (
    <div className={fonts}>
      <AdminGuard>
        <div className={styles.shell}>
          {menuOpen && (
            <div
              className={styles.mobileBackdrop}
              onClick={() => setMenuOpen(false)}
              aria-hidden="true"
            />
          )}

          <aside
            className={`${styles.sidebar} ${menuOpen ? styles.sidebarOpen : ''}`}
            aria-label={locale === 'vi' ? 'Điều hướng quản trị' : 'Admin navigation'}
          >
            <div>
              <Link href="/admin" className={styles.brandLink}>
                <span className={styles.brandMark}>DQ</span>
                <span className={styles.brandText}>
                  <span className={styles.brandNameRow}>
                    <span className={styles.brandName}>DuoQuest</span>
                    <span className={styles.brandTag}>Admin</span>
                  </span>
                </span>
              </Link>

              <nav className={styles.navSections}>
                <div className={styles.navGroup}>
                  <p className={styles.navGroupLabel}>
                    {locale === 'vi' ? 'Quản trị' : 'Management'}
                  </p>
                  {mainItems.map((item) => {
                    const isActive = activeItem.id === item.id;
                    return (
                      <Link
                        key={item.id}
                        href={item.href}
                        className={`${styles.navLink} ${isActive ? styles.navLinkActive : ''}`}
                        aria-current={isActive ? 'page' : undefined}
                      >
                        <span className={styles.navLinkInner}>
                          <NavIcon icon={item.icon} />
                          <span>{item.label[locale]}</span>
                        </span>
                        {item.badge ? <span className={styles.navBadge}>{item.badge}</span> : null}
                      </Link>
                    );
                  })}
                </div>

                <div className={styles.navGroup}>
                  <p className={styles.navGroupLabel}>{locale === 'vi' ? 'Hệ thống' : 'System'}</p>
                  {systemItems.map((item) => {
                    const isActive = activeItem.id === item.id;
                    return (
                      <Link
                        key={item.id}
                        href={item.href}
                        className={`${styles.navLink} ${isActive ? styles.navLinkActive : ''}`}
                        aria-current={isActive ? 'page' : undefined}
                      >
                        <span className={styles.navLinkInner}>
                          <NavIcon icon={item.icon} />
                          <span>{item.label[locale]}</span>
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </nav>
            </div>

            <div className={styles.sidebarFooter}>
              <div className={styles.identityRow}>
                <span className={styles.identityInfo}>
                  <span className={styles.identityAvatar}>{avatarInitial}</span>
                  <span className={styles.identityName}>{displayName} · RBAC</span>
                </span>
                <span className={styles.statusDot} title="ADMIN Verified" />
              </div>

              <Link href="/" className={styles.exitLink}>
                <span>←</span>
                <span>{locale === 'vi' ? 'Trang người chơi' : 'Player Home'}</span>
              </Link>
            </div>
          </aside>

          <div className={styles.mainColumn}>
            <header className={styles.topbar}>
              <div className={styles.topbarLeft}>
                <button
                  type="button"
                  className={styles.mobileMenuBtn}
                  onClick={() => setMenuOpen((prev) => !prev)}
                  aria-label={locale === 'vi' ? 'Mở menu quản trị' : 'Toggle admin menu'}
                >
                  ☰
                </button>
                <h1 className={styles.topbarTitle}>{activeItem.pageTitle[locale]}</h1>
                <span className={styles.breadcrumb}>
                  {locale === 'vi' ? 'Quản trị' : 'Admin'} / {activeItem.label[locale]}
                </span>
              </div>

              <div className={styles.topbarRight}>
                <span className={styles.healthPill}>
                  <span className={styles.statusDot} />
                  {locale === 'vi' ? 'Hệ thống ổn định · LAN' : 'System Healthy · LAN'}
                </span>
                <button
                  type="button"
                  className={styles.localeBtn}
                  onClick={() => setLocale(locale === 'vi' ? 'en' : 'vi')}
                >
                  {locale === 'vi' ? 'VI' : 'EN'}
                </button>
              </div>
            </header>

            <main className={styles.contentArea}>{children}</main>
          </div>
        </div>
      </AdminGuard>
    </div>
  );
}
