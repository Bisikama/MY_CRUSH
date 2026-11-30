import type { ComponentType } from 'react';

export type StudioLocale = 'vi' | 'en';
export type CharacterExpression = 'neutral' | 'happy' | 'crying' | 'surprised';
export type CharacterAction = 'idle' | 'cheer' | 'wave' | 'droop';
export type SceneOutcome = 'win' | 'lose' | 'draw';

export interface StyleOption {
  readonly id: string;
  readonly labelVi: string;
  readonly labelEn: string;
}

export interface CharacterRenderProps {
  expression?: CharacterExpression;
  action?: CharacterAction;
  styleId?: string;
  motionEnabled?: boolean;
  size?: number;
}

export interface CharacterDefinition {
  readonly id: string;
  readonly nameVi: string;
  readonly nameEn: string;
  readonly summaryVi: string;
  readonly summaryEn: string;
  readonly accentColor: string;
  readonly expressions: readonly CharacterExpression[];
  readonly actions: readonly CharacterAction[];
  readonly styles: readonly StyleOption[];
  readonly defaultStyleId: string;
  readonly Component: ComponentType<CharacterRenderProps>;
}

export interface SceneRenderProps {
  outcome?: SceneOutcome;
  motionEnabled?: boolean;
}

export interface SceneStyleVariant extends StyleOption {
  readonly Component: ComponentType<SceneRenderProps>;
}

export interface SceneDefinition {
  readonly id: string;
  readonly nameVi: string;
  readonly nameEn: string;
  readonly summaryVi: string;
  readonly summaryEn: string;
  readonly supportedOutcomes: readonly SceneOutcome[];
  readonly styles: readonly SceneStyleVariant[];
  readonly defaultStyleId: string;
}

export const EXPRESSION_LABELS: Record<CharacterExpression, { vi: string; en: string }> = {
  neutral: { vi: 'Bình thường', en: 'Neutral' },
  happy: { vi: 'Vui cười', en: 'Happy' },
  crying: { vi: 'Khóc rớt nước mắt', en: 'Crying' },
  surprised: { vi: 'Bất ngờ', en: 'Surprised' },
};

export const ACTION_LABELS: Record<CharacterAction, { vi: string; en: string }> = {
  idle: { vi: 'Đứng chờ', en: 'Idle' },
  cheer: { vi: 'Nhảy ăn mừng', en: 'Cheer' },
  wave: { vi: 'Vẫy tay', en: 'Wave' },
  droop: { vi: 'Rũ người', en: 'Droop' },
};

export const OUTCOME_LABELS: Record<SceneOutcome, { vi: string; en: string }> = {
  win: { vi: 'Thắng', en: 'Win' },
  lose: { vi: 'Thua', en: 'Lose' },
  draw: { vi: 'Hòa', en: 'Draw' },
};
