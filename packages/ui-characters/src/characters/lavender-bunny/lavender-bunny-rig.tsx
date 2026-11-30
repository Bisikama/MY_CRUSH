import { useId } from 'react';
import type { CharacterAction, CharacterExpression, CharacterRenderProps } from '../../core/types';
import motion from '../../core/motion.module.css';

const ACTION_CLASS: Record<CharacterAction, string | undefined> = {
  idle: motion.actionIdle,
  cheer: motion.actionCheer,
  wave: motion.actionWave,
  droop: motion.actionDroop,
};

const PALETTES: Record<
  string,
  { furTop: string; furBottom: string; earInner: string; scarf: string }
> = {
  pastel: {
    furTop: '#DFCFFE',
    furBottom: '#B59AF4',
    earInner: '#FFD6E7',
    scarf: '#9CE5D4',
  },
  berry: {
    furTop: '#FFD6EC',
    furBottom: '#F29CC8',
    earInner: '#FFF0F6',
    scarf: '#B9C8FF',
  },
};

function BunnyFace({ expression }: { expression: CharacterExpression }) {
  if (expression === 'happy') {
    return (
      <g>
        <path
          d="M78 104 Q85 96 92 104"
          fill="none"
          stroke="#3B2B58"
          strokeWidth="3.6"
          strokeLinecap="round"
        />
        <path
          d="M128 104 Q135 96 142 104"
          fill="none"
          stroke="#3B2B58"
          strokeWidth="3.6"
          strokeLinecap="round"
        />
        <path
          d="M100 116 Q110 126 120 116"
          fill="#FF94B2"
          stroke="#3B2B58"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </g>
    );
  }

  if (expression === 'crying') {
    return (
      <g>
        <path d="M76 96 L92 101" stroke="#3B2B58" strokeWidth="3" strokeLinecap="round" />
        <path d="M144 96 L128 101" stroke="#3B2B58" strokeWidth="3" strokeLinecap="round" />
        <ellipse cx="85" cy="106" rx="6.5" ry="7.5" fill="#3B2B58" />
        <ellipse cx="135" cy="106" rx="6.5" ry="7.5" fill="#3B2B58" />
        <circle cx="83" cy="103" r="2.4" fill="#FFFFFF" />
        <circle cx="133" cy="103" r="2.4" fill="#FFFFFF" />
        <path
          d="M101 122 Q110 114 119 122"
          fill="none"
          stroke="#3B2B58"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          className={motion.tearLeft}
          d="M83 115 C79 122 79 127 83 129 C87 127 87 122 83 115 Z"
          fill="#67C6FF"
        />
        <path
          className={motion.tearRight}
          d="M137 115 C133 122 133 127 137 129 C141 127 141 122 137 115 Z"
          fill="#67C6FF"
        />
      </g>
    );
  }

  if (expression === 'surprised') {
    return (
      <g>
        <circle cx="85" cy="103" r="7" fill="#3B2B58" />
        <circle cx="135" cy="103" r="7" fill="#3B2B58" />
        <circle cx="83" cy="100" r="2.4" fill="#FFFFFF" />
        <circle cx="133" cy="100" r="2.4" fill="#FFFFFF" />
        <ellipse
          cx="110"
          cy="120"
          rx="6"
          ry="7.5"
          fill="#FF94B2"
          stroke="#3B2B58"
          strokeWidth="3"
        />
      </g>
    );
  }

  return (
    <g>
      <circle cx="85" cy="104" r="6" fill="#3B2B58" />
      <circle cx="135" cy="104" r="6" fill="#3B2B58" />
      <circle cx="83" cy="101.5" r="2.2" fill="#FFFFFF" />
      <circle cx="133" cy="101.5" r="2.2" fill="#FFFFFF" />
      <path
        d="M103 117 Q110 122 117 117"
        fill="none"
        stroke="#3B2B58"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </g>
  );
}

export function LavenderBunnyRig({
  expression = 'neutral',
  action = 'idle',
  styleId = 'pastel',
  motionEnabled = true,
  size = 180,
}: CharacterRenderProps) {
  const uid = useId();
  const palette = PALETTES[styleId] ?? PALETTES.pastel!;
  const bodyGradId = `${uid}-bunny-body`;
  const bellyGradId = `${uid}-bunny-belly`;
  const paused = !motionEnabled ? motion.motionPaused : '';

  return (
    <span
      className={`${motion.actorWrap ?? ''} ${paused ?? ''}`.trim()}
      style={{ width: size, height: size }}
    >
      <svg
        viewBox="0 0 220 220"
        width={size}
        height={size}
        role="img"
        aria-label="Thỏ Lavender 2.5D"
      >
        <defs>
          <linearGradient id={bodyGradId} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={palette.furTop} />
            <stop offset="100%" stopColor={palette.furBottom} />
          </linearGradient>
          <linearGradient id={bellyGradId} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#F3ECFF" />
          </linearGradient>
        </defs>

        <ellipse cx="110" cy="196" rx="52" ry="11" fill="rgba(76, 56, 118, 0.16)" />

        <g className={`${motion.actorBody ?? ''} ${ACTION_CLASS[action] ?? ''}`.trim()}>
          <ellipse
            cx="78"
            cy="52"
            rx="17"
            ry="38"
            transform="rotate(-14 78 52)"
            fill={`url(#${bodyGradId})`}
          />
          <ellipse
            cx="78"
            cy="54"
            rx="9"
            ry="25"
            transform="rotate(-14 78 54)"
            fill={palette.earInner}
          />
          <ellipse
            cx="142"
            cy="52"
            rx="17"
            ry="38"
            transform="rotate(14 142 52)"
            fill={`url(#${bodyGradId})`}
          />
          <ellipse
            cx="142"
            cy="54"
            rx="9"
            ry="25"
            transform="rotate(14 142 54)"
            fill={palette.earInner}
          />

          <ellipse cx="90" cy="184" rx="15" ry="12" fill={palette.furBottom} />
          <ellipse cx="130" cy="184" rx="15" ry="12" fill={palette.furBottom} />

          <rect x="68" y="122" width="84" height="62" rx="38" fill={`url(#${bodyGradId})`} />
          <ellipse cx="110" cy="155" rx="26" ry="23" fill={`url(#${bellyGradId})`} />

          <ellipse
            cx="65"
            cy="146"
            rx="12"
            ry="20"
            transform="rotate(20 65 146)"
            fill={`url(#${bodyGradId})`}
          />
          <g className={action === 'wave' ? motion.waveArm : undefined}>
            <ellipse
              cx="155"
              cy="142"
              rx="12"
              ry="20"
              transform={action === 'wave' ? 'rotate(-36 155 142)' : 'rotate(-20 155 142)'}
              fill={`url(#${bodyGradId})`}
            />
          </g>

          <rect x="78" y="123" width="64" height="14" rx="7" fill={palette.scarf} />
          <circle cx="110" cy="130" r="5" fill="#FFE082" />

          <ellipse cx="110" cy="98" rx="50" ry="42" fill={`url(#${bodyGradId})`} />
          <ellipse cx="73" cy="112" rx="9" ry="5.5" fill="rgba(255, 142, 179, 0.45)" />
          <ellipse cx="147" cy="112" rx="9" ry="5.5" fill="rgba(255, 142, 179, 0.45)" />
          <ellipse cx="110" cy="109" rx="5" ry="3.6" fill="#EC8DAE" />

          <BunnyFace expression={expression} />
        </g>
      </svg>
    </span>
  );
}
