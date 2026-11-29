export interface CosmicTwinkleStar {
  id: string;
  /** CSS percentage from top (e.g. '14%') */
  top: string;
  /** CSS percentage from left (e.g. '22%') */
  left: string;
  /** Diameter in px */
  size: number;
  /** Twinkle color */
  color: string;
  /** Animation duration in seconds */
  durationSec: number;
  /** Negative animation delay in seconds for natural staggered phase */
  delaySec: number;
  /** 4-point sparkle star or soft glowing dot */
  kind: 'sparkle' | 'dot';
}

export interface CosmicShootingStar {
  id: string;
  top: string;
  left: string;
  /** Streak length in px */
  length: number;
  /** Rotation angle in degrees (positive = top-left to bottom-right, negative = top-right to bottom-left) */
  angleDeg: number;
  /** Total cycle duration in seconds (includes quiet pause between passes) */
  durationSec: number;
  /** Initial delay in seconds */
  delaySec: number;
  color: string;
}

/**
 * Single source of truth for the Quiz Battle cosmic entry background.
 * Replace this path to swap the artwork without touching layout or animation code.
 */
export const COSMIC_ENTRY_BACKGROUND_SRC = '/images/quiz/cosmic-knowledge-entry-bg.jpg';

/**
 * Twinkling starfield overlay (opacity + scale only, GPU-composited).
 * Distributed across the sky while keeping the center subtle behind form controls.
 */
export const COSMIC_TWINKLE_STARS: readonly CosmicTwinkleStar[] = [
  // Prominent 4-point sparkles around upper sky & corners
  {
    id: 'sp-1',
    top: '12%',
    left: '16%',
    size: 16,
    color: '#fff3b0',
    durationSec: 3.4,
    delaySec: -0.6,
    kind: 'sparkle',
  },
  {
    id: 'sp-2',
    top: '18%',
    left: '28%',
    size: 12,
    color: '#e6f6ff',
    durationSec: 4.2,
    delaySec: -2.1,
    kind: 'sparkle',
  },
  {
    id: 'sp-3',
    top: '14%',
    left: '72%',
    size: 15,
    color: '#fff2a6',
    durationSec: 3.8,
    delaySec: -1.4,
    kind: 'sparkle',
  },
  {
    id: 'sp-4',
    top: '22%',
    left: '84%',
    size: 13,
    color: '#dff5ff',
    durationSec: 4.6,
    delaySec: -3.2,
    kind: 'sparkle',
  },
  {
    id: 'sp-5',
    top: '34%',
    left: '19%',
    size: 14,
    color: '#ffe599',
    durationSec: 3.9,
    delaySec: -0.9,
    kind: 'sparkle',
  },
  {
    id: 'sp-6',
    top: '32%',
    left: '78%',
    size: 12,
    color: '#c8f7ff',
    durationSec: 4.4,
    delaySec: -2.6,
    kind: 'sparkle',
  },
  {
    id: 'sp-7',
    top: '54%',
    left: '14%',
    size: 15,
    color: '#fff0ad',
    durationSec: 3.6,
    delaySec: -1.8,
    kind: 'sparkle',
  },
  {
    id: 'sp-8',
    top: '58%',
    left: '86%',
    size: 14,
    color: '#ffe8a3',
    durationSec: 4.1,
    delaySec: -0.4,
    kind: 'sparkle',
  },
  {
    id: 'sp-9',
    top: '76%',
    left: '24%',
    size: 13,
    color: '#ffeaa7',
    durationSec: 3.7,
    delaySec: -2.9,
    kind: 'sparkle',
  },
  {
    id: 'sp-10',
    top: '78%',
    left: '74%',
    size: 15,
    color: '#d8f3ff',
    durationSec: 4.5,
    delaySec: -1.2,
    kind: 'sparkle',
  },
  {
    id: 'sp-11',
    top: '26%',
    left: '54%',
    size: 11,
    color: '#f3e8ff',
    durationSec: 5.0,
    delaySec: -3.5,
    kind: 'sparkle',
  },
  {
    id: 'sp-12',
    top: '86%',
    left: '46%',
    size: 12,
    color: '#fff3b8',
    durationSec: 4.3,
    delaySec: -2.0,
    kind: 'sparkle',
  },

  // Soft twinkling star dots for depth
  {
    id: 'dt-1',
    top: '9%',
    left: '8%',
    size: 4,
    color: '#ffffff',
    durationSec: 2.9,
    delaySec: -0.5,
    kind: 'dot',
  },
  {
    id: 'dt-2',
    top: '15%',
    left: '41%',
    size: 3.5,
    color: '#d9eeff',
    durationSec: 3.6,
    delaySec: -1.7,
    kind: 'dot',
  },
  {
    id: 'dt-3',
    top: '11%',
    left: '61%',
    size: 4,
    color: '#fff4c2',
    durationSec: 4.1,
    delaySec: -2.4,
    kind: 'dot',
  },
  {
    id: 'dt-4',
    top: '16%',
    left: '92%',
    size: 4.5,
    color: '#ffffff',
    durationSec: 3.2,
    delaySec: -0.9,
    kind: 'dot',
  },
  {
    id: 'dt-5',
    top: '27%',
    left: '10%',
    size: 3.5,
    color: '#e9d8fd',
    durationSec: 4.4,
    delaySec: -3.1,
    kind: 'dot',
  },
  {
    id: 'dt-6',
    top: '29%',
    left: '36%',
    size: 3,
    color: '#c7f0ff',
    durationSec: 3.8,
    delaySec: -1.1,
    kind: 'dot',
  },
  {
    id: 'dt-7',
    top: '24%',
    left: '66%',
    size: 3.5,
    color: '#ffffff',
    durationSec: 4.7,
    delaySec: -2.8,
    kind: 'dot',
  },
  {
    id: 'dt-8',
    top: '42%',
    left: '25%',
    size: 3,
    color: '#fff2b2',
    durationSec: 3.5,
    delaySec: -0.3,
    kind: 'dot',
  },
  {
    id: 'dt-9',
    top: '45%',
    left: '73%',
    size: 3.5,
    color: '#b8f2ff',
    durationSec: 4.0,
    delaySec: -2.2,
    kind: 'dot',
  },
  {
    id: 'dt-10',
    top: '48%',
    left: '94%',
    size: 4,
    color: '#ffffff',
    durationSec: 3.3,
    delaySec: -1.5,
    kind: 'dot',
  },
  {
    id: 'dt-11',
    top: '66%',
    left: '8%',
    size: 4,
    color: '#fff0b3',
    durationSec: 3.9,
    delaySec: -2.7,
    kind: 'dot',
  },
  {
    id: 'dt-12',
    top: '70%',
    left: '34%',
    size: 3,
    color: '#e2d9ff',
    durationSec: 4.8,
    delaySec: -0.8,
    kind: 'dot',
  },
  {
    id: 'dt-13',
    top: '69%',
    left: '65%',
    size: 3.5,
    color: '#d7f4ff',
    durationSec: 4.2,
    delaySec: -3.4,
    kind: 'dot',
  },
  {
    id: 'dt-14',
    top: '84%',
    left: '16%',
    size: 4,
    color: '#ffffff',
    durationSec: 3.4,
    delaySec: -1.9,
    kind: 'dot',
  },
  {
    id: 'dt-15',
    top: '88%',
    left: '61%',
    size: 3.5,
    color: '#ffeaa7',
    durationSec: 4.5,
    delaySec: -0.6,
    kind: 'dot',
  },
  {
    id: 'dt-16',
    top: '82%',
    left: '88%',
    size: 4,
    color: '#ffffff',
    durationSec: 3.1,
    delaySec: -2.3,
    kind: 'dot',
  },
];

/**
 * Staggered diagonal shooting stars sweeping gently across the cosmos.
 * Long cycle durations keep the motion atmospheric and never distracting.
 */
export const COSMIC_SHOOTING_STARS: readonly CosmicShootingStar[] = [
  {
    id: 'meteor-1',
    top: '14%',
    left: '78%',
    length: 130,
    angleDeg: 148,
    durationSec: 8.5,
    delaySec: 1.2,
    color: '#fff7cc',
  },
  {
    id: 'meteor-2',
    top: '24%',
    left: '26%',
    length: 110,
    angleDeg: 154,
    durationSec: 11.5,
    delaySec: 5.0,
    color: '#c8f4ff',
  },
  {
    id: 'meteor-3',
    top: '46%',
    left: '88%',
    length: 120,
    angleDeg: 146,
    durationSec: 13.0,
    delaySec: 8.8,
    color: '#ffe6a3',
  },
  {
    id: 'meteor-4',
    top: '18%',
    left: '56%',
    length: 95,
    angleDeg: 152,
    durationSec: 10.2,
    delaySec: 3.4,
    color: '#e9d8ff',
  },
];
