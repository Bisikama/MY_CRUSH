'use client';

import Link from 'next/link';
import { CHARACTER_CATALOG, SCENE_CATALOG } from '@duoquest/ui-characters';
import { useI18n } from '../../i18n';
import { usePlatform } from '../../providers/platform-provider';
import styles from './admin.module.css';

export function AdminDashboard() {
  const { locale } = useI18n();
  const { identity } = usePlatform();

  return (
    <div className={styles.adminContainer}>
      <header className={styles.headerCard}>
        <div>
          <p className={styles.eyebrow}>DUOQUEST ADMIN · UI LAB</p>
          <h1 className={styles.title}>
            {locale === 'vi' ? 'Bảng điều khiển Quản trị' : 'Administration Console'}
          </h1>
          <p className={styles.subtitle}>
            {locale === 'vi'
              ? `Phiên thử nghiệm: ${identity?.nickname ?? 'Admin'}${identity?.email ? ` (${identity.email})` : ''}`
              : `Demo session: ${identity?.nickname ?? 'Admin'}${identity?.email ? ` (${identity.email})` : ''}`}
          </p>
        </div>
        <span className={styles.roleBadge}>ROLE · ADMIN</span>
      </header>

      <div className={styles.grid}>
        <article className={styles.moduleCard}>
          <div>
            <p className={styles.eyebrow}>DESIGN STUDIO · 2.5D</p>
            <h2 className={styles.cardTitle}>
              {locale === 'vi' ? 'Xưởng Nhân vật & Hoạt cảnh' : 'Character & Scene Design Studio'}
            </h2>
            <p className={styles.cardDesc}>
              {locale === 'vi'
                ? 'Xem trước, kiểm tra biểu cảm/hành động của từng nhân vật 2.5D và đổi thử các phong cách hoạt cảnh dùng chung.'
                : 'Inspect 2.5D characters, test expressions/actions, and switch between shared scene style variants.'}
            </p>
          </div>

          <div className={styles.statRow}>
            <span className={styles.statChip}>
              {CHARACTER_CATALOG.length} {locale === 'vi' ? 'nhân vật' : 'characters'}
            </span>
            <span className={styles.statChip}>
              {SCENE_CATALOG.length} {locale === 'vi' ? 'hoạt cảnh' : 'scenes'}
            </span>
          </div>

          <Link href="/admin/studio" className={styles.primaryLink}>
            {locale === 'vi' ? 'Mở Xưởng thiết kế →' : 'Open Design Studio →'}
          </Link>
        </article>

        <article className={styles.moduleCard}>
          <div>
            <p className={styles.eyebrow}>SANDBOX UI LAB</p>
            <h2 className={styles.cardTitle}>
              {locale === 'vi' ? 'Chế độ Xem thử Nội bộ' : 'Local Preview Sandbox'}
            </h2>
            <p className={styles.cardDesc}>
              {locale === 'vi'
                ? 'Dùng chung 100% kho @duoquest/ui-characters với apps/web. Có thể tắt quyền Admin trong bảng Shift + F2 để kiểm tra màn hình chặn 403.'
                : 'Shares 100% of @duoquest/ui-characters with apps/web. Toggle Admin off in Shift + F2 to verify the 403 guard.'}
            </p>
          </div>

          <div className={styles.statRow}>
            <span className={styles.statChip}>@duoquest/ui-characters</span>
            <span className={styles.statChip}>Shift + F2</span>
          </div>
        </article>
      </div>
    </div>
  );
}
