'use client';

import Link from 'next/link';
import { useEffect, useState, type ReactNode } from 'react';
import { useI18n } from '../../i18n';
import { api } from '../../lib/client';
import { usePlatform } from '../../providers/platform-provider';
import styles from './admin.module.css';

type VerifyState = 'checking' | 'verified' | 'denied';

export function AdminGuard({ children }: { children: ReactNode }) {
  const { locale } = useI18n();
  const { hydrated, identity } = usePlatform();
  const [status, setStatus] = useState<VerifyState>('checking');

  useEffect(() => {
    if (!hydrated) return;
    if (!identity || identity.role !== 'ADMIN') {
      setStatus('denied');
      return;
    }
    let active = true;
    setStatus('checking');
    void api<{ ok: true; role: 'ADMIN' }>('/admin/access')
      .then(() => {
        if (active) setStatus('verified');
      })
      .catch(() => {
        if (active) setStatus('denied');
      });
    return () => {
      active = false;
    };
  }, [hydrated, identity]);

  if (!hydrated || status === 'checking') {
    return (
      <div className={styles.guardWrap}>
        <div className={styles.guardBox} role="status">
          <p className={styles.guardDesc}>
            {locale === 'vi'
              ? 'Đang kiểm tra quyền Quản trị viên…'
              : 'Verifying Administrator access…'}
          </p>
        </div>
      </div>
    );
  }

  if (status !== 'verified' || identity?.role !== 'ADMIN') {
    return (
      <div className={styles.guardWrap}>
        <section className={styles.guardBox} aria-labelledby="admin-denied-title">
          <span className={styles.roleBadge}>403 · ADMIN ONLY</span>
          <h1 id="admin-denied-title" className={styles.cardTitle}>
            {locale === 'vi' ? 'Chỉ dành cho Quản trị viên' : 'Administrator Access Only'}
          </h1>
          <p className={styles.guardDesc}>
            {locale === 'vi'
              ? 'Trong UI Lab, bạn có thể nhấn Shift + F2 và bật "Bật thử quyền Admin" để mở khu vực Quản trị.'
              : 'In UI Lab, press Shift + F2 and click "Enable Demo Admin" to preview the Admin Console.'}
          </p>
          <Link href="/" className={styles.primaryBtn}>
            {locale === 'vi' ? 'Về trang người chơi' : 'Back to Player Home'}
          </Link>
        </section>
      </div>
    );
  }

  return <>{children}</>;
}
