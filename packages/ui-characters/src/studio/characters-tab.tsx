'use client';

import { useState } from 'react';
import { CHARACTER_CATALOG, CharacterActor } from '../characters';
import {
  ACTION_LABELS,
  EXPRESSION_LABELS,
  type CharacterAction,
  type CharacterDefinition,
  type CharacterExpression,
  type StudioLocale,
} from '../core/types';
import styles from './studio.module.css';

export function CharactersTab({ locale = 'vi' }: { locale?: StudioLocale }) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [expression, setExpression] = useState<CharacterExpression>('neutral');
  const [action, setAction] = useState<CharacterAction>('idle');
  const [styleIndex, setStyleIndex] = useState(0);
  const [motionEnabled, setMotionEnabled] = useState(true);
  const [replayKey, setReplayKey] = useState(0);

  const selected: CharacterDefinition | undefined = selectedId
    ? CHARACTER_CATALOG.find((item) => item.id === selectedId)
    : undefined;

  function openCharacter(character: CharacterDefinition) {
    setSelectedId(character.id);
    setExpression(character.expressions[0] ?? 'neutral');
    setAction(character.actions[0] ?? 'idle');
    setStyleIndex(0);
    setReplayKey((prev) => prev + 1);
  }

  if (!selected) {
    return (
      <div
        className={styles.cardGrid}
        role="list"
        aria-label={locale === 'vi' ? 'Danh sách nhân vật' : 'Character list'}
      >
        {CHARACTER_CATALOG.map((character) => {
          const name = locale === 'vi' ? character.nameVi : character.nameEn;
          const summary = locale === 'vi' ? character.summaryVi : character.summaryEn;
          return (
            <button
              key={character.id}
              type="button"
              role="listitem"
              className={styles.charCard}
              onClick={() => openCharacter(character)}
            >
              <div className={styles.cardStage}>
                <CharacterActor
                  characterId={character.id}
                  expression="happy"
                  action="idle"
                  size={132}
                />
              </div>
              <h3 className={styles.cardName}>{name}</h3>
              <p className={styles.cardSummary}>{summary}</p>
              <div className={styles.cardMetaRow}>
                <span className={styles.metaPill}>
                  {character.expressions.length} {locale === 'vi' ? 'biểu cảm' : 'expressions'}
                </span>
                <span className={styles.metaPill}>
                  {character.styles.length} {locale === 'vi' ? 'phong cách' : 'styles'}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    );
  }

  const activeStyle = selected.styles[styleIndex % selected.styles.length] ?? selected.styles[0]!;
  const charName = locale === 'vi' ? selected.nameVi : selected.nameEn;
  const styleLabel = locale === 'vi' ? activeStyle.labelVi : activeStyle.labelEn;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div className={styles.inspectorHeader}>
        <button type="button" className={styles.backBtn} onClick={() => setSelectedId(null)}>
          {locale === 'vi' ? '← Thu nhỏ về lưới' : '← Back to grid'}
        </button>
        <span className={styles.metaPill}>
          {charName} · 2.5D ({styleIndex + 1}/{selected.styles.length} {styleLabel})
        </span>
      </div>

      <div className={styles.inspectorLayout}>
        <div className={styles.previewCanvas}>
          <CharacterActor
            key={`${selected.id}:${activeStyle.id}:${replayKey}`}
            characterId={selected.id}
            expression={expression}
            action={action}
            styleId={activeStyle.id}
            motionEnabled={motionEnabled}
            size={236}
          />
          <p className={styles.cardSummary}>
            {locale === 'vi' ? selected.summaryVi : selected.summaryEn}
          </p>
        </div>

        <div className={styles.controlPanel}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div className={styles.controlGroup}>
              <h3 className={styles.groupTitle}>
                {locale === 'vi' ? 'Biểu cảm (Expressions)' : 'Expressions'}
              </h3>
              <div className={styles.pillGrid}>
                {selected.expressions.map((item) => {
                  const active = expression === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      aria-pressed={active}
                      className={`${styles.optionPill ?? ''} ${active ? (styles.optionPillActive ?? '') : ''}`.trim()}
                      onClick={() => setExpression(item)}
                    >
                      {EXPRESSION_LABELS[item][locale]}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className={styles.controlGroup}>
              <h3 className={styles.groupTitle}>
                {locale === 'vi' ? 'Hành động (Actions)' : 'Actions'}
              </h3>
              <div className={styles.pillGrid}>
                {selected.actions.map((item) => {
                  const active = action === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      aria-pressed={active}
                      className={`${styles.optionPill ?? ''} ${active ? (styles.optionPillActive ?? '') : ''}`.trim()}
                      onClick={() => setAction(item)}
                    >
                      {ACTION_LABELS[item][locale]}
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
            {selected.styles.length > 1 && (
              <button
                type="button"
                className={styles.styleCycleBtn}
                onClick={() => setStyleIndex((prev) => (prev + 1) % selected.styles.length)}
              >
                {locale === 'vi'
                  ? `Đổi phong cách (${styleIndex + 1}/${selected.styles.length} · ${styleLabel}) ↻`
                  : `Switch style (${styleIndex + 1}/${selected.styles.length} · ${styleLabel}) ↻`}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
