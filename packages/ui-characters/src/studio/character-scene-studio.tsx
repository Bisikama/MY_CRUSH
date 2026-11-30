'use client';

import { useState } from 'react';
import type { StudioLocale } from '../core/types';
import { CharactersTab } from './characters-tab';
import { ScenesTab } from './scenes-tab';
import styles from './studio.module.css';

export type StudioTabId = 'characters' | 'scenes';

export interface CharacterSceneStudioProps {
  locale?: StudioLocale;
  initialTab?: StudioTabId;
}

export function CharacterSceneStudio({
  locale = 'vi',
  initialTab = 'characters',
}: CharacterSceneStudioProps) {
  const [activeTab, setActiveTab] = useState<StudioTabId>(initialTab);

  return (
    <section
      className={styles.studioRoot}
      aria-label={
        locale === 'vi' ? 'Xưởng Nhân vật và Hoạt cảnh 2.5D' : '2.5D Character & Scene Studio'
      }
    >
      <div className={styles.topBar}>
        <div className={styles.brandBlock}>
          <p className={styles.eyebrow}>DUOQUEST STUDIO · 2.5D</p>
          <h2 className={styles.studioTitle}>
            {locale === 'vi'
              ? 'Kho Nhân vật & Hoạt cảnh Dùng chung'
              : 'Shared Character & Scene Library'}
          </h2>
        </div>

        <div className={styles.tabList} role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'characters'}
            className={`${styles.tabButton ?? ''} ${activeTab === 'characters' ? (styles.tabButtonActive ?? '') : ''}`.trim()}
            onClick={() => setActiveTab('characters')}
          >
            {locale === 'vi' ? 'Nhân vật' : 'Characters'}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'scenes'}
            className={`${styles.tabButton ?? ''} ${activeTab === 'scenes' ? (styles.tabButtonActive ?? '') : ''}`.trim()}
            onClick={() => setActiveTab('scenes')}
          >
            {locale === 'vi' ? 'Hoạt cảnh' : 'Scenes'}
          </button>
        </div>
      </div>

      {activeTab === 'characters' ? (
        <CharactersTab locale={locale} />
      ) : (
        <ScenesTab locale={locale} />
      )}
    </section>
  );
}
