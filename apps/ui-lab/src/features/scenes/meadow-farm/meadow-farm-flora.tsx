import styles from './meadow-farm-scene.module.css';

/** Large storybook heritage oak tree with flared roots, bark grain, scalloped canopy, and drifting leaves. */
export function HeritageOakTree({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {/* Soft ambient ground shadow */}
      <ellipse cx="4" cy="14" rx="108" ry="20" fill="#2F6E2A" fillOpacity="0.32" />

      <g className={styles.treeSway}>
        {/* Flared organic trunk & major limbs */}
        <path
          d="M-38 14 C-24 -6 -18 -48 -16 -108 C-15 -140 -14 -165 -12 -184 L16 -184 C18 -162 20 -136 22 -104 C25 -46 32 -6 44 14 Q18 8 0 12 Q-18 8 -38 14 Z"
          fill="url(#oakTrunkGrad)"
        />
        {/* Left & Right upper limbs */}
        <path
          d="M-10 -116 C-34 -138 -64 -162 -86 -186 L-72 -198 C-48 -176 -22 -152 -2 -134 Z"
          fill="url(#oakTrunkGrad)"
        />
        <path
          d="M10 -126 C36 -148 64 -172 84 -194 L96 -180 C74 -158 46 -134 18 -110 Z"
          fill="url(#oakTrunkGrad)"
        />
        <path
          d="M-2 -154 C-16 -184 -28 -210 -36 -232 L-22 -238 C-14 -214 -2 -188 8 -160 Z"
          fill="#6B3F25"
        />

        {/* Bark grain lines & wood knot */}
        <path
          d="M-10 6 C-6 -38 -6 -88 -4 -146"
          stroke="#532E19"
          strokeWidth="2.4"
          strokeLinecap="round"
          fill="none"
          opacity="0.55"
        />
        <path
          d="M10 8 C8 -34 7 -80 6 -132"
          stroke="#8F5938"
          strokeWidth="2.2"
          strokeLinecap="round"
          fill="none"
          opacity="0.5"
        />
        <ellipse cx="2" cy="-64" rx="5.5" ry="8" fill="#532E19" opacity="0.65" />
        <ellipse cx="2" cy="-64" rx="2.5" ry="4.2" fill="#3D2010" opacity="0.65" />

        {/* Deep back shadow foliage layer */}
        <path
          d="M-136 -184 C-154 -216 -132 -256 -96 -258 C-92 -298 -48 -326 -6 -318 C36 -332 84 -306 94 -268 C134 -266 156 -226 134 -190 C142 -158 110 -136 74 -144 C42 -128 -36 -128 -72 -144 C-110 -136 -142 -156 -136 -184 Z"
          fill="#357A2E"
        />

        {/* Mid lush emerald scalloped canopy */}
        <g className={styles.canopyRustle}>
          <path
            d="M-124 -192 C-140 -224 -116 -258 -80 -256 C-72 -294 -30 -318 8 -308 C46 -320 88 -294 92 -256 C126 -252 144 -216 122 -186 C102 -162 66 -156 36 -166 C8 -152 -24 -154 -52 -166 C-84 -156 -114 -168 -124 -192 Z"
            fill="url(#oakCanopyMidGrad)"
          />

          {/* Sunlit upper-right crown clusters (facing sun on the right) */}
          <path
            d="M-76 -238 C-84 -268 -54 -296 -20 -290 C6 -316 54 -306 68 -274 C102 -274 124 -242 106 -212 C88 -192 54 -192 30 -204 C4 -190 -30 -196 -48 -212 C-66 -212 -74 -224 -76 -238 Z"
            fill="url(#oakCanopyLightGrad)"
          />

          {/* Golden-green sun-kissed leaf puffs */}
          <ellipse cx="32" cy="-276" rx="38" ry="22" fill="#9BE36B" fillOpacity="0.68" />
          <ellipse cx="78" cy="-234" rx="30" ry="18" fill="#9BE36B" fillOpacity="0.62" />
          <ellipse cx="-26" cy="-270" rx="28" ry="16" fill="#8CD962" fillOpacity="0.52" />

          {/* Crisp leaf detail accents */}
          {[
            [-92, -214, -22],
            [-42, -282, 14],
            [24, -296, 20],
            [88, -248, 32],
            [62, -188, -14],
            [-54, -184, 18],
          ].map(([lx, ly, rot], idx) => (
            <ellipse
              key={idx}
              cx={lx}
              cy={ly}
              rx="8"
              ry="4"
              transform={`rotate(${rot} ${lx} ${ly})`}
              fill="#B4F084"
              fillOpacity="0.78"
            />
          ))}
        </g>

        {/* Base root grass tuft */}
        <path
          d="M-44 15 Q-36 0 -28 12 Q-18 -4 -8 12 Q4 -2 14 12 Q26 -4 34 12 Q42 2 48 15 Z"
          fill="#4BA440"
        />
      </g>

      {/* Gently drifting autumn-green leaves */}
      <g className={styles.fallingLeafA}>
        <path d="M46 -170 Q54 -176 60 -168 Q52 -162 46 -170 Z" fill="#8CE063" />
      </g>
      <g className={styles.fallingLeafB}>
        <path d="M-24 -156 Q-16 -162 -10 -154 Q-18 -148 -24 -156 Z" fill="#76CC52" />
      </g>
    </g>
  );
}

/** Sculpted orchard apple tree with bark texture, scalloped crown, glossy 3D apples, and base flowers. */
export function StorybookAppleTree({
  x,
  y,
  scale = 1,
  delayed = false,
  withApples = true,
}: {
  x: number;
  y: number;
  scale?: number;
  delayed?: boolean;
  withApples?: boolean;
}) {
  const apples: Array<[number, number]> = [
    [-22, -88],
    [18, -96],
    [4, -68],
    [-28, -62],
    [28, -68],
    [-4, -108],
  ];

  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <ellipse cx="2" cy="6" rx="38" ry="9" fill="#357E34" fillOpacity="0.3" />

      <g className={delayed ? styles.treeSwayDelayed : styles.treeSway}>
        {/* Sculpted trunk */}
        <path
          d="M-12 5 C-8 -16 -7 -40 -6 -68 L7 -68 C8 -40 9 -16 14 5 Z"
          fill="url(#oakTrunkGrad)"
        />
        <path d="M-3 -44 L-20 -62 L-15 -67 L0 -52 Z" fill="#78482B" />
        <path d="M3 -48 L20 -64 L24 -59 L6 -42 Z" fill="#78482B" />
        <path
          d="M-2 2 C-1 -22 -1 -42 0 -62"
          stroke="#56301A"
          strokeWidth="1.8"
          opacity="0.45"
          fill="none"
        />

        {/* Back shadow canopy */}
        <path
          d="M-46 -68 C-56 -90 -40 -114 -18 -114 C-8 -134 24 -132 32 -112 C54 -110 62 -84 48 -66 C38 -50 14 -48 0 -54 C-16 -48 -38 -52 -46 -68 Z"
          fill="#3A8836"
        />

        {/* Mid & sunlit scalloped crown */}
        <g className={delayed ? styles.canopyRustleDelayed : styles.canopyRustle}>
          <path
            d="M-42 -72 C-50 -92 -34 -114 -14 -112 C-4 -130 24 -128 30 -108 C50 -106 56 -82 42 -68 C30 -56 10 -54 -2 -60 C-16 -54 -34 -58 -42 -72 Z"
            fill="url(#oakCanopyMidGrad)"
          />
          <path
            d="M-22 -92 C-24 -110 -4 -124 14 -116 C32 -120 48 -102 38 -84 C26 -72 4 -74 -10 -80 C-18 -80 -22 -86 -22 -92 Z"
            fill="url(#oakCanopyLightGrad)"
          />

          {/* Glossy red apples with stems & tiny leaves */}
          {withApples &&
            apples.map(([ax, ay], idx) => (
              <g key={idx} transform={`translate(${ax} ${ay})`}>
                <circle cx="0" cy="1.2" r="5.6" fill="#2A6B28" fillOpacity="0.3" />
                <circle cx="0" cy="0" r="5.4" fill="url(#appleGlossGrad)" />
                <path d="M0 -5 L1.2 -8" stroke="#5C3419" strokeWidth="1.3" strokeLinecap="round" />
                <ellipse
                  cx="3"
                  cy="-7"
                  rx="2.6"
                  ry="1.3"
                  transform="rotate(-20 3 -7)"
                  fill="#8BE064"
                />
                <circle cx="-1.8" cy="-1.8" r="1.5" fill="#FFD6DA" fillOpacity="0.85" />
              </g>
            ))}
        </g>

        {/* Base grass & tiny red/yellow blooms around trunk (matching reference!) */}
        <path d="M-22 6 Q-16 -8 -10 4 Q-2 -12 4 4 Q12 -10 18 4 Q24 -4 28 6 Z" fill="#469D3E" />
        <circle cx="-14" cy="2" r="2.6" fill="#FF5964" />
        <circle cx="13" cy="1" r="2.5" fill="#FFE066" />
        <circle cx="3" cy="4" r="2.4" fill="#FF5964" />
      </g>
    </g>
  );
}

/** Layered organic pine tree with scalloped boughs and sunlit right-side rim. */
export function StorybookPineTree({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <ellipse cx="0" cy="4" rx="28" ry="6" fill="#2E7034" fillOpacity="0.26" />
      <g className={styles.treeSwayDelayed}>
        <rect x="-5.5" y="-24" width="11" height="28" rx="3" fill="#6D4127" />
        {/* Tier 1 (bottom) */}
        <path
          d="M0 -72 C-16 -52 -32 -30 -44 -14 Q-22 -8 0 -14 Q22 -8 44 -14 C32 -30 16 -52 0 -72 Z"
          fill="#3E8E46"
        />
        <path d="M0 -72 C12 -52 26 -30 38 -15 Q18 -11 0 -15 Z" fill="#5CB85C" fillOpacity="0.55" />
        {/* Tier 2 */}
        <path
          d="M0 -96 C-14 -76 -28 -56 -38 -38 Q-18 -32 0 -38 Q18 -32 38 -38 C28 -56 14 -76 0 -96 Z"
          fill="#479C4E"
        />
        <path d="M0 -96 C10 -76 22 -56 32 -39 Q16 -35 0 -39 Z" fill="#6CD96A" fillOpacity="0.5" />
        {/* Tier 3 (top crown) */}
        <path
          d="M0 -122 C-12 -102 -22 -82 -30 -64 Q-14 -58 0 -64 Q14 -58 30 -64 C22 -82 12 -102 0 -122 Z"
          fill="#52AD58"
        />
        <path d="M0 -122 C8 -102 18 -82 25 -65 Q12 -61 0 -65 Z" fill="#82E678" fillOpacity="0.55" />
      </g>
    </g>
  );
}

/** Scalloped multi-tone bush / hedgerow shrub for hills and stream banks. */
export function LushBush({
  x,
  y,
  scale = 1,
  tone = 'mid',
}: {
  x: number;
  y: number;
  scale?: number;
  tone?: 'deep' | 'mid' | 'bright';
}) {
  const palette =
    tone === 'deep'
      ? { back: '#286830', mid: '#36823B', light: '#52A849' }
      : tone === 'bright'
        ? { back: '#3D8C38', mid: '#54AD46', light: '#7CD15E' }
        : { back: '#327835', mid: '#459942', light: '#6BC256' };

  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <g className={styles.bushRustle}>
        <path
          d="M-54 6 C-58 -12 -42 -26 -24 -22 C-16 -40 14 -42 24 -24 C44 -26 58 -10 52 6 Z"
          fill={palette.back}
        />
        <path
          d="M-46 6 C-48 -8 -34 -20 -18 -18 C-10 -34 14 -34 22 -18 C38 -20 48 -6 44 6 Z"
          fill={palette.mid}
        />
        <path
          d="M-24 -6 C-18 -20 6 -24 16 -12 C28 -14 38 -4 34 4 L-26 4 Z"
          fill={palette.light}
          fillOpacity="0.72"
        />
      </g>
    </g>
  );
}

/** Rich multi-blade swaying grass tuft. */
export function GrassTuft({
  x,
  y,
  scale = 1,
  delayed = false,
}: {
  x: number;
  y: number;
  scale?: number;
  delayed?: boolean;
}) {
  return (
    <g
      transform={`translate(${x} ${y}) scale(${scale})`}
      className={delayed ? styles.grassSwayDelayed : styles.grassSway}
    >
      <path d="M-4 0 Q-10 -12 -18 -16 Q-8 -8 -6 0 Z" fill="#3E943B" />
      <path d="M-2 0 Q-4 -18 -8 -25 Q0 -14 1 0 Z" fill="#4EB047" />
      <path d="M1 0 Q3 -20 8 -26 Q6 -14 5 0 Z" fill="#64C755" />
      <path d="M4 0 Q12 -14 19 -17 Q10 -8 8 0 Z" fill="#48A442" />
    </g>
  );
}

/** Detailed wildflower (poppy, daisy, or cornflower) for foreground botanical borders. */
export function BotanicalFlower({
  x,
  y,
  variant = 'poppy',
  scale = 1,
}: {
  x: number;
  y: number;
  variant?: 'poppy' | 'daisy' | 'cornflower' | 'marigold';
  scale?: number;
}) {
  const petalColor =
    variant === 'poppy'
      ? '#E63946'
      : variant === 'daisy'
        ? '#FFFDF7'
        : variant === 'cornflower'
          ? '#4EA8DE'
          : '#FFB703';
  const innerColor =
    variant === 'poppy' ? '#3D1E24' : variant === 'cornflower' ? '#1D4E89' : '#FB8500';

  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {/* Curved stem & serrated leaves */}
      <path
        d="M0 0 Q-5 24 0 52"
        stroke="#2F7D36"
        strokeWidth="3.6"
        fill="none"
        strokeLinecap="round"
      />
      <path d="M-2 26 C-14 20 -20 26 -10 34 C-6 36 -2 32 -2 26 Z" fill="#439E46" />
      <path d="M0 34 C12 28 18 34 8 42 C4 44 0 40 0 34 Z" fill="#4EB04E" />

      {/* Layered petals */}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
        <ellipse
          key={angle}
          cx="0"
          cy="-10"
          rx={variant === 'poppy' ? 6.4 : 4.6}
          ry={variant === 'poppy' ? 9.5 : 10.5}
          fill={petalColor}
          transform={`rotate(${angle})`}
        />
      ))}
      <circle cx="0" cy="0" r="5.4" fill={innerColor} />
      <circle cx="-1.5" cy="-1.5" r="2" fill="#FFE66D" />
    </g>
  );
}
