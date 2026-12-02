'use client';

import Link from 'next/link';
import { useI18n } from '../../i18n';
import { ADMIN_NAV_ITEMS } from './admin-nav';
import styles from './admin.module.css';

export function AdminPlaceholder({ section }: { section: string }) {
  const { locale } = useI18n();
  const item = ADMIN_NAV_ITEMS.find((entry) => entry.id === section);

  return (
    <section className={styles.placeholderCard} aria-labelledby="admin-placeholder-title">
      <span className={styles.placeholderTag}>
        {item ? item.label[locale] : section.toUpperCase()}
      </span>
      <h2 id="admin-placeholder-title" className={styles.placeholderTitle}>
        Page not ready
      </h2>
      <p className={styles.placeholderDesc}>
        {locale === 'vi'
          ? 'Mục quản trị này đang ở trạng thái chờ triển khai. Bạn có thể quay lại Tổng quan hoặc mở Xưởng Nhân vật & Hoạt cảnh 2.5D.'
          : 'This admin section is not ready yet. Return to Overview or open the 2.5D Character & Scene Studio.'}
      </p>
      <Link href="/admin" className={styles.primaryBtn}>
        {locale === 'vi' ? '← Quay lại Tổng quan' : '← Back to Overview'}
      </Link>
    </section>
  );
}
