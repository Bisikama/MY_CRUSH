'use client';

import { useState } from 'react';
import { OUTCOME_LABELS, type SceneOutcome, type StudioLocale } from '../core/types';
import { SCENE_CATALOG, SceneStage } from '../scenes';
import styles from './studio.module.css';

export function ScenesTab({ locale = 'vi' }: { locale?: StudioLocale }) {
  const [sceneId, setSceneId] = useState<string>(SCENE_CATALOG[0]?.id ?? 'victory-podium');
  const [styleIndex, setStyleIndex] = useState(0);
  const [outcome, setOutcome] = useState<SceneOutcome>('win');
  const [motionEnabled, setMotionEnabled] = useState(true);
  const [replayKey, setReplayKey] = useState(0);

  const scene = SCENE_CATALOG.find((item) => item.id === sceneId) ?? SCENE_CATALOG[0];
  if (!scene) return null;

  const activeStyle = scene.styles[styleIndex % scene.styles.length] ?? scene.styles[0]!;
  const sceneName = locale === 'vi' ? scene.nameVi : scene.nameEn;
  const styleLabel = locale === 'vi' ? activeStyle.labelVi : activeStyle.labelEn;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div className={styles.sceneSelectorRow}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {SCENE_CATALOG.map((item) => {
            const active = item.id === scene.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                className={`${styles.optionPill ?? ''} ${active ? (styles.optionPillActive ?? '') : ''}`.trim()}
                onClick={() => {
                  setSceneId(item.id);
                  setStyleIndex(0);
                  setReplayKey((prev) => prev + 1);
                }}
              >
                {locale === 'vi' ? item.nameVi : item.nameEn}
              </button>
            );
          })}
        </div>

        <span className={styles.metaPill}>
          {sceneName} · {styleIndex + 1}/{scene.styles.length} ({styleLabel})
        </span>
      </div>

      <div className={styles.inspectorLayout}>
        <div className={styles.previewCanvas}>
          <SceneStage
            sceneId={scene.id}
            styleId={activeStyle.id}
            outcome={outcome}
            motionEnabled={motionEnabled}
            replayKey={replayKey}
          />
          <p className={styles.cardSummary}>
            {locale === 'vi' ? scene.summaryVi : scene.summaryEn}
          </p>
        </div>

        <div className={styles.controlPanel}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div className={styles.controlGroup}>
              <h3 className={styles.groupTitle}>
                {locale === 'vi' ? 'Trạng thái kết quả' : 'Result state'}
              </h3>
              <div className={styles.pillGrid}>
                {scene.supportedOutcomes.map((item) => {
                  const active = outcome === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      aria-pressed={active}
                      className={`${styles.optionPill ?? ''} ${active ? (styles.optionPillActive ?? '') : ''}`.trim()}
                      onClick={() => {
                        setOutcome(item);
                        setReplayKey((prev) => prev + 1);
                      }}
                    >
                      {OUTCOME_LABELS[item][locale]}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className={styles.controlGroup}>
              <h3 className={styles.groupTitle}>{locale === 'vi' ? 'Chuyển động' : 'Motion'}</h3>
              <button
                type="button"
                aria-pressed={motionEnabled}
                className={styles.secondaryBtn}
                onClick={() => setMotionEnabled((prev) => !prev)}
              >
                {motionEnabled
                  ? locale === 'vi'
                    ? 'Chuyển động: Đang bật'
                    : 'Motion: On'
                  : locale === 'vi'
                    ? 'Chuyển động: Đã tắt'
                    : 'Motion: Off'}
              </button>
            </div>
          </div>

          <div className={styles.actionBar}>
            <button
              type="button"
              className={styles.secondaryBtn}
              onClick={() => setReplayKey((prev) => prev + 1)}
            >
              {locale === 'vi' ? 'Phát lại (Replay)' : 'Replay'}
            </button>
            {scene.styles.length > 1 && (
              <button
                type="button"
                className={styles.styleCycleBtn}
                onClick={() => {
                  setStyleIndex((prev) => (prev + 1) % scene.styles.length);
                  setReplayKey((prev) => prev + 1);
                }}
              >
                {locale === 'vi'
                  ? `Đổi phong cách (${styleIndex + 1}/${scene.styles.length} · ${styleLabel}) ↻`
                  : `Switch style (${styleIndex + 1}/${scene.styles.length} · ${styleLabel}) ↻`}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
