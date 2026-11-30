import { useId } from 'react';
import type { CharacterAction, CharacterExpression, CharacterRenderProps } from '../../core/types';
import motion from '../../core/motion.module.css';

const ACTION_CLASS: Record<CharacterAction, string | undefined> = {
  idle: motion.actionIdle,
  cheer: motion.actionCheer,
  wave: motion.actionWave,
  droop: motion.actionDroop,
};

const PALETTES: Record<string, { top: string; bottom: string; wing: string; beak: string }> = {
  sky: {
    top: '#9FE2FF',
    bottom: '#56B4F5',
    wing: '#3E9BE0',
    beak: '#FFC857',
  },
  mint: {
    top: '#A8F0D8',
    bottom: '#4CC9A6',
    wing: '#36AD8C',
    beak: '#FFB84D',
  },
};

function BirdFace({ expression, beak }: { expression: CharacterExpression; beak: string }) {
  return (
    <g>
      {expression === 'happy' ? (
        <>
          <path
            d="M83 106 Q90 98 97 106"
            fill="none"
            stroke="#1F3A52"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <path
            d="M123 106 Q130 98 137 106"
            fill="none"
            stroke="#1F3A52"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        </>
      ) : (
        <>
          <circle cx="90" cy="106" r={expression === 'surprised' ? 7 : 6} fill="#1F3A52" />
          <circle cx="130" cy="106" r={expression === 'surprised' ? 7 : 6} fill="#1F3A52" />
          <circle cx="88" cy="103.5" r="2.2" fill="#FFFFFF" />
          <circle cx="128" cy="103.5" r="2.2" fill="#FFFFFF" />
        </>
      )}

      <polygon points="110,111 100,121 120,121" fill={beak} stroke="#E09A2B" strokeWidth="1.5" />

      {expression === 'crying' && (
        <>
          <path d="M81 97 L96 101" stroke="#1F3A52" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M139 97 L124 101" stroke="#1F3A52" strokeWidth="2.8" strokeLinecap="round" />
          <path
            className={motion.tearLeft}
            d="M87 116 C83 123 83 128 87 130 C91 128 91 123 87 116 Z"
            fill="#4FC3F7"
          />
          <path
            className={motion.tearRight}
            d="M133 116 C129 123 129 128 133 130 C137 128 137 123 133 116 Z"
            fill="#4FC3F7"
          />
        </>
      )}
    </g>
  );
}

export function SkyBirdRig({
  expression = 'neutral',
  action = 'idle',
  styleId = 'sky',
  motionEnabled = true,
  size = 180,
}: CharacterRenderProps) {
  const uid = useId();
  const palette = PALETTES[styleId] ?? PALETTES.sky!;
  const bodyGradId = `${uid}-bird-body`;
  const paused = !motionEnabled ? motion.motionPaused : '';

  return (
    <span
      className={`${motion.actorWrap ?? ''} ${paused ?? ''}`.trim()}
      style={{ width: size, height: size }}
    >
      <svg viewBox="0 0 220 220" width={size} height={size} role="img" aria-label="Chim Xanh 2.5D">
        <defs>
          <linearGradient id={bodyGradId} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={palette.top} />
            <stop offset="100%" stopColor={palette.bottom} />
          </linearGradient>
        </defs>

        <ellipse cx="110" cy="194" rx="46" ry="10" fill="rgba(35, 86, 128, 0.16)" />

        <g className={`${motion.actorBody ?? ''} ${ACTION_CLASS[action] ?? ''}`.trim()}>
          <path
            d="M98 180 L94 192 M102 180 L102 192"
            stroke="#F4A236"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M118 180 L118 192 M122 180 L126 192"
            stroke="#F4A236"
            strokeWidth="4"
            strokeLinecap="round"
          />

          <path d="M104 54 Q110 38 118 52 Q126 42 122 58 Z" fill={palette.top} />

          <ellipse cx="110" cy="122" rx="52" ry="60" fill={`url(#${bodyGradId})`} />
          <ellipse cx="110" cy="142" rx="33" ry="34" fill="#F5FBFF" />

          <ellipse
            cx="60"
            cy="128"
            rx="13"
            ry="24"
            transform="rotate(18 60 128)"
            fill={palette.wing}
          />
          <g className={action === 'wave' ? motion.waveArm : undefined}>
            <ellipse
              cx="160"
              cy="126"
              rx="13"
              ry="24"
              transform={action === 'wave' ? 'rotate(-38 160 126)' : 'rotate(-18 160 126)'}
              fill={palette.wing}
            />
          </g>

          <ellipse cx="76" cy="116" rx="8" ry="5" fill="rgba(255, 150, 178, 0.45)" />
          <ellipse cx="144" cy="116" rx="8" ry="5" fill="rgba(255, 150, 178, 0.45)" />

          <BirdFace expression={expression} beak={palette.beak} />
        </g>
      </svg>
    </span>
  );
}
