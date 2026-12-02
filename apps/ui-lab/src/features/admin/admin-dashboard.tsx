'use client';

import Link from 'next/link';
import { useState } from 'react';
import { CHARACTER_CATALOG, CharacterActor, SCENE_CATALOG } from '@duoquest/ui-characters';
import { useI18n } from '../../i18n';
import styles from './admin.module.css';

type ResourceCategory = 'all' | 'pack' | 'scene' | 'item';

interface OverviewResourceRow {
  id: string;
  name: { vi: string; en: string };
  category: Exclude<ResourceCategory, 'all'>;
  categoryLabel: { vi: string; en: string };
  status: 'active' | 'ready' | 'draft';
  statusLabel: { vi: string; en: string };
  updatedAt: { vi: string; en: string };
  href: string;
}

const OVERVIEW_RESOURCES: readonly OverviewResourceRow[] = [
  {
    id: 'pack-basic',
    name: { vi: 'Quiz Battle — Cơ bản', en: 'Quiz Battle — Basics' },
    category: 'pack',
    categoryLabel: { vi: 'Bộ câu hỏi', en: 'Question Pack' },
    status: 'active',
    statusLabel: { vi: 'Hoạt động', en: 'Active' },
    updatedAt: { vi: 'Hôm nay', en: 'Today' },
    href: '/admin/packs',
  },
  {
    id: 'scene-podium',
    name: { vi: 'Victory Podium 2.5D', en: 'Victory Podium 2.5D' },
    category: 'scene',
    categoryLabel: { vi: 'Hoạt cảnh', en: 'Scene' },
    status: 'ready',
    statusLabel: { vi: 'Sẵn sàng', en: 'Ready' },
    updatedAt: { vi: '10 phút trước', en: '10m ago' },
    href: '/admin/studio',
  },
  {
    id: 'item-hint',
    name: { vi: 'Thẻ gợi ý 50/50', en: '50/50 Hint Card' },
    category: 'item',
    categoryLabel: { vi: 'Vật phẩm', en: 'Shop Item' },
    status: 'draft',
    statusLabel: { vi: 'Bản nháp', en: 'Draft' },
    updatedAt: { vi: 'Hôm qua', en: 'Yesterday' },
    href: '/admin/shop',
  },
];

const RECENT_ACTIVITIES = [
  {
    id: 'act-1',
    text: {
      vi: 'Cập nhật hoạt cảnh Victory Podium',
      en: 'Updated Victory Podium scene',
    },
    time: { vi: '10p', en: '10m' },
  },
  {
    id: 'act-2',
    text: {
      vi: 'Xác thực RBAC /api/admin/access',
      en: 'Verified RBAC /api/admin/access',
    },
    time: { vi: '1g', en: '1h' },
  },
  {
    id: 'act-3',
    text: {
      vi: 'Đồng bộ bộ câu hỏi Quiz Battle',
      en: 'Synced Quiz Battle question packs',
    },
    time: { vi: 'Hôm nay', en: 'Today' },
  },
  {
    id: 'act-4',
    text: {
      vi: 'Kiểm tra kết nối PostgreSQL',
      en: 'Checked PostgreSQL connectivity',
    },
    time: { vi: 'Hôm nay', en: 'Today' },
  },
] as const;

export function AdminDashboard() {
  const { locale } = useI18n();
  const [filter, setFilter] = useState<ResourceCategory>('all');

  const characterCount = CHARACTER_CATALOG.length;
  const sceneCount = SCENE_CATALOG.length;
  const filteredRows =
    filter === 'all'
      ? OVERVIEW_RESOURCES
      : OVERVIEW_RESOURCES.filter((row) => row.category === filter);

  const previewCharacters = CHARACTER_CATALOG.slice(0, 2);

  return (
    <>
      {/* Row 1: 4 balanced KPI cards */}
      <section
        className={styles.kpiGrid}
        aria-label={locale === 'vi' ? 'Chỉ số tổng quan' : 'KPIs'}
      >
        <article className={styles.kpiCard}>
          <div className={styles.kpiHeader}>
            <span className={styles.kpiLabel}>
              {locale === 'vi' ? 'Bộ câu hỏi' : 'Question Packs'}
            </span>
            <span className={styles.kpiIconBox} aria-hidden="true">
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <rect x="4" y="4" width="16" height="16" rx="3" />
                <path d="M8 14l3-3 2 2 3-4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </div>
          <p className={styles.kpiValue}>12</p>
          <p className={styles.kpiSub}>
            <span className={styles.deltaPill}>
              {locale === 'vi' ? '+2 tuần này' : '+2 this week'}
            </span>
          </p>
        </article>

        <article className={styles.kpiCard}>
          <div className={styles.kpiHeader}>
            <span className={styles.kpiLabel}>
              {locale === 'vi' ? 'Kho 2.5D Studio' : '2.5D Studio Catalog'}
            </span>
            <span className={styles.kpiIconBox} aria-hidden="true">
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <rect x="4" y="5" width="16" height="14" rx="2.5" />
                <path d="M4 10h16" />
              </svg>
            </span>
          </div>
          <p className={styles.kpiValue}>
            {characterCount} · {sceneCount}
          </p>
          <p className={styles.kpiSub}>
            {characterCount} {locale === 'vi' ? 'Nhân vật' : 'Characters'}, {sceneCount}{' '}
            {locale === 'vi' ? 'Hoạt cảnh' : 'Scene'}
          </p>
        </article>

        <article className={styles.kpiCard}>
          <div className={styles.kpiHeader}>
            <span className={styles.kpiLabel}>
              {locale === 'vi' ? 'Tài khoản & Quyền' : 'Accounts & Roles'}
            </span>
            <span className={styles.kpiIconBox} aria-hidden="true">
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <circle cx="9" cy="8.5" r="3" />
                <path d="M3.5 19a5.5 5.5 0 0 1 11 0" strokeLinecap="round" />
                <circle cx="16.5" cy="9.5" r="2.2" />
              </svg>
            </span>
          </div>
          <p className={styles.kpiValue}>48</p>
          <p className={styles.kpiSub}>
            {locale === 'vi' ? '2 Quản trị viên · RBAC' : '2 Administrators · RBAC'}
          </p>
        </article>

        <article className={styles.kpiCard}>
          <div className={styles.kpiHeader}>
            <span className={styles.kpiLabel}>
              {locale === 'vi' ? 'Phiên Realtime' : 'Realtime Engine'}
            </span>
            <span className={styles.kpiIconBox} aria-hidden="true">
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <path
                  d="M3 12h4l2.5-5 4 10 2.5-5H21"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </div>
          <p className={styles.kpiValue}>{locale === 'vi' ? 'Sẵn sàng' : 'Ready'}</p>
          <p className={styles.kpiSub}>
            <span className={styles.statusDot} />
            {locale === 'vi' ? 'Socket.IO · 0 lỗi' : 'Socket.IO · 0 errors'}
          </p>
        </article>
      </section>

      {/* Row 2: 8 / 4 Analytical Split */}
      <section className={styles.splitGrid}>
        <article className={styles.card}>
          <div className={styles.cardHeader}>
            <h2 className={styles.cardTitle}>
              {locale === 'vi'
                ? 'Tình trạng tài nguyên & Kho 2.5D'
                : 'Asset Readiness & 2.5D Studio'}
            </h2>
            <Link href="/admin/studio" className={styles.subtleLink}>
              {locale === 'vi' ? 'Mở Xưởng Studio →' : 'Open Studio →'}
            </Link>
          </div>

          <div className={styles.studioSplit}>
            <div className={styles.miniStage} aria-label="2.5D Studio Preview">
              <div className={styles.miniActors}>
                {previewCharacters.map((character) => (
                  <CharacterActor
                    key={character.id}
                    characterId={character.id}
                    expression="happy"
                    action="idle"
                    size={96}
                  />
                ))}
              </div>
              <div className={styles.miniPedestal} aria-hidden="true" />
            </div>

            <div className={styles.progressList}>
              <div className={styles.progressItem}>
                <div className={styles.progressMeta}>
                  <span>{locale === 'vi' ? 'Nhân vật sẵn sàng:' : 'Characters ready:'}</span>
                  <span className={styles.progressValue}>
                    {characterCount}/{characterCount}
                  </span>
                </div>
                <div className={styles.progressTrack}>
                  <div className={styles.progressFillSage} style={{ width: '100%' }} />
                </div>
              </div>

              <div className={styles.progressItem}>
                <div className={styles.progressMeta}>
                  <span>{locale === 'vi' ? 'Hoạt cảnh đã duyệt:' : 'Approved scenes:'}</span>
                  <span className={styles.progressValue}>
                    {sceneCount}/{sceneCount}
                  </span>
                </div>
                <div className={styles.progressTrack}>
                  <div className={styles.progressFillSky} style={{ width: '100%' }} />
                </div>
              </div>

              <div className={styles.progressItem}>
                <div className={styles.progressMeta}>
                  <span>
                    {locale === 'vi' ? 'Bộ câu hỏi kích hoạt: 10/12' : 'Active packs: 10/12'}
                  </span>
                  <span className={styles.progressValue}>83%</span>
                </div>
                <div className={styles.progressTrack}>
                  <div className={styles.progressFillMoss} style={{ width: '83%' }} />
                </div>
              </div>
            </div>
          </div>
        </article>

        <article className={styles.card}>
          <div className={styles.cardHeader}>
            <h2 className={styles.cardTitle}>
              {locale === 'vi' ? 'Hoạt động quản trị gần đây' : 'Recent Admin Activity'}
            </h2>
          </div>

          <ul className={styles.timeline}>
            {RECENT_ACTIVITIES.map((entry) => (
              <li key={entry.id} className={styles.timelineItem}>
                <span className={styles.timelineDot} aria-hidden="true" />
                <span className={styles.timelineText}>{entry.text[locale]}</span>
                <span className={styles.timelineTime}>{entry.time[locale]}</span>
              </li>
            ))}
          </ul>
        </article>
      </section>

      {/* Row 3: Resource Table */}
      <section className={styles.card} aria-labelledby="admin-resources-title">
        <div className={styles.cardHeader}>
          <h2 id="admin-resources-title" className={styles.cardTitle}>
            {locale === 'vi' ? 'Danh mục tài nguyên chính' : 'Primary Resources'}
          </h2>

          <div className={styles.tableControls}>
            <div className={styles.filterGroup} role="tablist" aria-label="Filter resources">
              {(
                [
                  { id: 'all', vi: 'Tất cả', en: 'All' },
                  { id: 'pack', vi: 'Bộ câu hỏi', en: 'Packs' },
                  { id: 'scene', vi: 'Hoạt cảnh', en: 'Scenes' },
                  { id: 'item', vi: 'Vật phẩm', en: 'Items' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={filter === tab.id}
                  className={`${styles.filterBtn} ${filter === tab.id ? styles.filterBtnActive : ''}`}
                  onClick={() => setFilter(tab.id)}
                >
                  {tab[locale]}
                </button>
              ))}
            </div>

            <Link href="/admin/studio" className={styles.primaryBtn}>
              <span>+</span>
              <span>{locale === 'vi' ? 'Mở Studio 2.5D' : 'Open 2.5D Studio'}</span>
            </Link>
          </div>
        </div>

        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>{locale === 'vi' ? 'Tài nguyên' : 'Resource'}</th>
                <th>{locale === 'vi' ? 'Phân loại' : 'Category'}</th>
                <th>{locale === 'vi' ? 'Trạng thái' : 'Status'}</th>
                <th>{locale === 'vi' ? 'Cập nhật' : 'Updated'}</th>
                <th>{locale === 'vi' ? 'Thao tác' : 'Action'}</th>
              </tr>
            </thead>
            <tbody>
              {filteredRows.map((row) => (
                <tr key={row.id}>
                  <td className={styles.resourceName}>{row.name[locale]}</td>
                  <td>{row.categoryLabel[locale]}</td>
                  <td>
                    <span
                      className={`${styles.statusPill} ${
                        row.status === 'active'
                          ? styles.statusActive
                          : row.status === 'ready'
                            ? styles.statusReady
                            : styles.statusDraft
                      }`}
                    >
                      {row.statusLabel[locale]}
                    </span>
                  </td>
                  <td>{row.updatedAt[locale]}</td>
                  <td>
                    <Link href={row.href} className={styles.tableActionLink}>
                      {locale === 'vi' ? 'Mở →' : 'Open →'}
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
