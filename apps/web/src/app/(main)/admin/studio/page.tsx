'use client';

import dynamic from 'next/dynamic';
import Link from 'next/link';
import { AdminGuard } from '../../../../features/admin/admin-guard';
import styles from '../../../../features/admin/admin.module.css';
import { useI18n } from '../../../../i18n';

const CharacterSceneStudio = dynamic(
  () => import('@duoquest/ui-characters/studio').then((mod) => mod.CharacterSceneStudio),
  { ssr: false },
);

export default function AdminStudioPage() {
  const { locale } = useI18n();

  return (
    <AdminGuard>
      <div className={styles.adminContainer}>
        <Link href="/admin" className={styles.breadcrumbLink}>
          {locale === 'vi' ? '← Quay lại Bảng Quản trị' : '← Back to Admin Console'}
        </Link>
        <CharacterSceneStudio locale={locale} />
      </div>
    </AdminGuard>
  );
}
