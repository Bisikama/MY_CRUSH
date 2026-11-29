import type { ReactNode } from 'react';
import styles from './meadow-farm-scene.module.css';

/** Distant green tractor chugging along the far hill with soft exhaust puffs. */
export function DistantGreenTractor() {
  return (
    <g transform="translate(625 538) scale(0.58)">
      <ellipse cx="14" cy="36" rx="48" ry="8" fill="#468A34" fillOpacity="0.3" />
      <circle
        className={styles.tractorSmokeA}
        cx="31"
        cy="-20"
        r="6.5"
        fill="#FFFFFF"
        fillOpacity="0.75"
      />
      <circle
        className={styles.tractorSmokeB}
        cx="29"
        cy="-24"
        r="5"
        fill="#F8FAFC"
        fillOpacity="0.65"
      />
      <g className={styles.tractorChug}>
        <circle cx="8" cy="-16" r="8" fill="#F2C094" />
        <ellipse cx="8" cy="-23" rx="14" ry="4" fill="#E3B24C" />
        <rect x="0" y="-8" width="16" height="18" rx="4" fill="#457B9D" />
        <rect x="-12" y="4" width="54" height="22" rx="6" fill="#3A8E3D" />
        <rect x="28" y="-12" width="6" height="18" rx="2" fill="#3D3D3D" />
        <circle cx="0" cy="24" r="15" fill="#2B303A" stroke="#596170" strokeWidth="3" />
        <circle cx="0" cy="24" r="6" fill="#E9C46A" />
        <circle cx="36" cy="28" r="10" fill="#2B303A" stroke="#596170" strokeWidth="2.5" />
        <circle cx="36" cy="28" r="4" fill="#E9C46A" />
      </g>
    </g>
  );
}

/** Wooden stone-base windmill with rotating 4-blade lattice sails. */
export function FarmWindmill() {
  return (
    <g transform="translate(1228 505)">
      <ellipse cx="0" cy="84" rx="76" ry="14" fill="#367E30" fillOpacity="0.3" />
      {/* Stone Foundation */}
      <path d="M-50 82 L-40 36 L40 36 L50 82 Z" fill="#6F6E73" stroke="#545358" strokeWidth="2" />
      <rect x="-32" y="52" width="16" height="10" rx="2" fill="#86858A" />
      <rect x="14" y="46" width="18" height="11" rx="2" fill="#86858A" />
      <rect x="22" y="64" width="16" height="10" rx="2" fill="#86858A" />
      {/* Wooden Tapered Tower */}
      <path
        d="M-38 38 L-24 -68 L24 -68 L38 38 Z"
        fill="#A6754B"
        stroke="#7A5230"
        strokeWidth="2.2"
      />
      {[-50, -30, -10, 10, 26].map((wy) => (
        <line
          key={wy}
          x1="-30"
          y1={wy}
          x2="30"
          y2={wy}
          stroke="#845A36"
          strokeWidth="1.5"
          strokeOpacity="0.45"
        />
      ))}
      {/* Roof Cap & Arched Door */}
      <path d="M-28 -66 C-28 -96 28 -96 28 -66 Z" fill="#7D4E2D" />
      <path d="M-11 82 L-11 54 C-11 45 11 45 11 54 L11 82 Z" fill="#59351E" />

      {/* Spinning 4 Lattice Wooden Blades */}
      <g transform="translate(0 -64)">
        <g className={styles.windmillBlades}>
          {[0, 90, 180, 270].map((angle) => (
            <g key={angle} transform={`rotate(${angle})`}>
              <rect x="-3.5" y="-116" width="7" height="116" rx="3" fill="#6E4427" />
              <rect
                x="-14"
                y="-112"
                width="28"
                height="78"
                rx="3"
                fill="#F8EED8"
                fillOpacity="0.74"
                stroke="#7D4F2D"
                strokeWidth="2.6"
              />
              <line x1="-14" y1="-92" x2="14" y2="-92" stroke="#7D4F2D" strokeWidth="2" />
              <line x1="-14" y1="-72" x2="14" y2="-72" stroke="#7D4F2D" strokeWidth="2" />
              <line x1="-14" y1="-52" x2="14" y2="-52" stroke="#7D4F2D" strokeWidth="2" />
              <line x1="0" y1="-112" x2="0" y2="-34" stroke="#7D4F2D" strokeWidth="2" />
            </g>
          ))}
          <circle cx="0" cy="0" r="13" fill="#8C5934" stroke="#5A361C" strokeWidth="3" />
          <circle cx="0" cy="0" r="5" fill="#E8C07D" />
        </g>
      </g>
    </g>
  );
}

/** Red hay barn, silver silo, wooden hay wagon, round hay bales, farmer, and parked red tractor. */
export function RedBarnHomestead() {
  return (
    <g>
      <g transform="translate(362 598)">
        <ellipse cx="14" cy="76" rx="182" ry="22" fill="#337B2E" fillOpacity="0.3" />
        <ellipse cx="-8" cy="84" rx="164" ry="24" fill="url(#dirtPathGrad)" />

        {/* Silver Silo */}
        <rect
          x="92"
          y="-124"
          width="68"
          height="196"
          rx="8"
          fill="#BFC7CF"
          stroke="#96A1AB"
          strokeWidth="2"
        />
        <path d="M90 -120 C90 -160 162 -160 162 -120 Z" fill="#9BA6B0" />
        {[-86, -50, -14, 22, 54].map((sy) => (
          <line key={sy} x1="92" y1={sy} x2="160" y2={sy} stroke="#98A3AD" strokeWidth="2.5" />
        ))}

        {/* Main Red Barn */}
        <path
          d="M-130 72 L-130 -46 L-86 -108 L0 -146 L86 -108 L130 -46 L130 72 Z"
          fill="url(#barnWallGrad)"
          stroke="#871B1E"
          strokeWidth="2.5"
        />
        {[-98, -66, -34, 34, 66, 98].map((lx) => (
          <line
            key={lx}
            x1={lx}
            y1="-44"
            x2={lx}
            y2="70"
            stroke="#8C1D20"
            strokeWidth="1.8"
            strokeOpacity="0.45"
          />
        ))}

        {/* Dark Red Gambrel Roof */}
        <path
          d="M-148 -40 L-94 -116 L0 -158 L94 -116 L148 -40 L132 -32 L84 -102 L0 -138 L-84 -102 L-132 -32 Z"
          fill="#8F2622"
        />

        {/* Hayloft Window with Golden Hay */}
        <rect
          x="-36"
          y="-96"
          width="72"
          height="44"
          rx="5"
          fill="#4A1F18"
          stroke="#F4ECE1"
          strokeWidth="4"
        />
        <path d="M-32 -54 Q-16 -84 0 -68 Q16 -88 32 -54 Z" fill="url(#hayGrad)" />
        <path
          d="M-22 -54 L-12 -76 M0 -54 L8 -74 M16 -54 L24 -70"
          stroke="#C48518"
          strokeWidth="2"
        />

        {/* Wooden Double X Barn Door */}
        <rect
          x="-52"
          y="-18"
          width="104"
          height="90"
          rx="4"
          fill="#B57B4C"
          stroke="#F5EDE0"
          strokeWidth="4.5"
        />
        <line x1="0" y1="-18" x2="0" y2="72" stroke="#F5EDE0" strokeWidth="4.5" />
        <line x1="-50" y1="-16" x2="0" y2="70" stroke="#F5EDE0" strokeWidth="4" />
        <line x1="0" y1="-16" x2="-50" y2="70" stroke="#F5EDE0" strokeWidth="4" />
        <line x1="0" y1="-16" x2="50" y2="70" stroke="#F5EDE0" strokeWidth="4" />
        <line x1="50" y1="-16" x2="0" y2="70" stroke="#F5EDE0" strokeWidth="4" />

        {/* Wooden Hay Wagon */}
        <g transform="translate(-248 52)">
          <ellipse cx="0" cy="40" rx="74" ry="10" fill="#357D30" fillOpacity="0.28" />
          <ellipse cx="-26" cy="-8" rx="22" ry="14" fill="url(#hayGrad)" />
          <ellipse cx="4" cy="-12" rx="24" ry="16" fill="url(#hayGrad)" />
          <ellipse cx="32" cy="-8" rx="20" ry="13" fill="url(#hayGrad)" />
          <rect
            x="-64"
            y="-4"
            width="126"
            height="32"
            rx="4"
            fill="#9E6538"
            stroke="#6E411F"
            strokeWidth="2"
          />
          <line x1="-64" y1="7" x2="62" y2="7" stroke="#7A4A24" strokeWidth="2" />
          <line x1="-64" y1="18" x2="62" y2="18" stroke="#7A4A24" strokeWidth="2" />
          <line
            x1="62"
            y1="22"
            x2="108"
            y2="42"
            stroke="#6E411F"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <circle cx="-36" cy="30" r="17" fill="none" stroke="#6E411F" strokeWidth="4.5" />
          <circle cx="-36" cy="30" r="5" fill="#6E411F" />
          <line x1="-51" y1="30" x2="-21" y2="30" stroke="#6E411F" strokeWidth="2" />
          <line x1="-36" y1="15" x2="-36" y2="45" stroke="#6E411F" strokeWidth="2" />
          <circle cx="34" cy="30" r="17" fill="none" stroke="#6E411F" strokeWidth="4.5" />
          <circle cx="34" cy="30" r="5" fill="#6E411F" />
          <line x1="19" y1="30" x2="49" y2="30" stroke="#6E411F" strokeWidth="2" />
          <line x1="34" y1="15" x2="34" y2="45" stroke="#6E411F" strokeWidth="2" />
        </g>

        {/* Round Golden Hay Bales */}
        <g transform="translate(-152 60)">
          <circle cx="0" cy="0" r="22" fill="url(#hayGrad)" stroke="#C98D1E" strokeWidth="2" />
          <path
            d="M-10 0 A10 10 0 1 1 10 0 A6 6 0 1 1 -5 2"
            fill="none"
            stroke="#C48216"
            strokeWidth="2"
          />
        </g>
        <g transform="translate(-118 62)">
          <circle cx="0" cy="0" r="20" fill="url(#hayGrad)" stroke="#C98D1E" strokeWidth="2" />
          <path
            d="M-9 0 A9 9 0 1 1 9 0 A5 5 0 1 1 -4 2"
            fill="none"
            stroke="#C48216"
            strokeWidth="2"
          />
        </g>
        <g transform="translate(154 62)">
          <circle cx="0" cy="0" r="23" fill="url(#hayGrad)" stroke="#C98D1E" strokeWidth="2" />
          <path
            d="M-11 0 A11 11 0 1 1 11 0 A6 6 0 1 1 -5 2"
            fill="none"
            stroke="#C48216"
            strokeWidth="2"
          />
        </g>
      </g>

      {/* Farmer & Parked Red Tractor */}
      <g transform="translate(560 618)">
        <ellipse cx="0" cy="48" rx="16" ry="5" fill="#357D30" fillOpacity="0.28" />
        <rect x="-8" y="20" width="7" height="26" rx="3" fill="#2A629A" />
        <rect x="2" y="20" width="7" height="26" rx="3" fill="#2A629A" />
        <rect x="-11" y="-4" width="22" height="28" rx="6" fill="#D9483B" />
        <rect x="-9" y="4" width="18" height="20" rx="3" fill="#3170B0" />
        <circle cx="0" cy="-16" r="10" fill="#F5C69A" />
        <ellipse cx="0" cy="-24" rx="18" ry="5" fill="#E8B94F" />
        <path d="M-10 -24 C-10 -34 10 -34 10 -24 Z" fill="#D9A33A" />
      </g>

      <g transform="translate(650 616) scale(0.86)">
        <ellipse cx="14" cy="42" rx="54" ry="9" fill="#357D30" fillOpacity="0.26" />
        <rect x="-16" y="4" width="64" height="26" rx="7" fill="#C93333" />
        <rect x="30" y="-14" width="7" height="20" rx="2" fill="#3D3D3D" />
        <circle cx="-2" cy="28" r="18" fill="#2B303A" stroke="#5A6270" strokeWidth="3.5" />
        <circle cx="-2" cy="28" r="7" fill="#E9C46A" />
        <circle cx="40" cy="34" r="11" fill="#2B303A" stroke="#5A6270" strokeWidth="2.5" />
        <circle cx="40" cy="34" r="4.5" fill="#E9C46A" />
      </g>
    </g>
  );
}

/** White wooden pasture fence with twining leafy vines and pastel blossoms. */
export function WhiteVineFence() {
  return (
    <g transform="translate(545 636)">
      <ellipse cx="215" cy="54" rx="224" ry="7" fill="#31782D" fillOpacity="0.24" />
      <rect
        x="0"
        y="13"
        width="430"
        height="7"
        rx="3.5"
        fill="#FFFDF9"
        stroke="#DFD6C7"
        strokeWidth="1.2"
      />
      <rect
        x="0"
        y="33"
        width="430"
        height="7"
        rx="3.5"
        fill="#FFFDF9"
        stroke="#DFD6C7"
        strokeWidth="1.2"
      />
      {[0, 70, 140, 210, 280, 350, 420].map((fx) => (
        <g key={fx} transform={`translate(${fx} 0)`}>
          <path
            d="M0 6 L5 0 L10 6 L10 52 L0 52 Z"
            fill="#FFFFFF"
            stroke="#DFD6C7"
            strokeWidth="1.3"
          />
          <path d="M-6 53 Q-2 43 2 52 Q6 42 10 52 Q14 44 16 53 Z" fill="#439E40" />
          <circle cx="5" cy="49" r="2.6" fill={fx % 140 === 0 ? '#FF6B8B' : '#74C0FC'} />
        </g>
      ))}
      <path
        d="M4 22 Q44 6 88 26 T174 20 T260 28 T348 18 T428 24"
        fill="none"
        stroke="#469F3E"
        strokeWidth="3.6"
        strokeLinecap="round"
      />
      {[28, 62, 96, 132, 168, 206, 244, 282, 320, 358, 396].map((lx, idx) => (
        <ellipse
          key={lx}
          cx={lx}
          cy={idx % 2 === 0 ? 16 : 28}
          rx="5.5"
          ry="2.8"
          transform={`rotate(${idx % 2 === 0 ? -24 : 24} ${lx} ${idx % 2 === 0 ? 16 : 28})`}
          fill="#62C352"
        />
      ))}
      {[36, 94, 154, 218, 278, 340, 398].map((vx, i) => (
        <g key={vx} transform={`translate(${vx} ${i % 2 === 0 ? 18 : 28})`}>
          <circle cx="0" cy="0" r="4" fill={i % 2 === 0 ? '#FF85A1' : '#FFE066'} />
          <circle cx="0" cy="0" r="1.5" fill="#FFFDF5" />
        </g>
      ))}
    </g>
  );
}

/** Winding crystal stream with 4-layer banks, flowing ripples, sculpted boulders, cattails, and optional water fauna. */
export function WindingMeadowStream({ children }: { children?: ReactNode }) {
  return (
    <g>
      {/* Lush dark-green grassy outer rim */}
      <path
        d="M698 910 Q898 856 1068 780 T1615 700 L1615 792 Q1282 828 1088 880 T890 922 Z"
        fill="#3D8E38"
      />
      {/* Warm sandy-earth stream bank */}
      <path
        d="M715 910 Q910 860 1075 785 T1615 706 L1615 786 Q1280 822 1085 875 T895 920 Z"
        fill="#B5895A"
      />
      {/* Wet dark earth water's edge */}
      <path
        d="M738 910 Q920 862 1084 789 T1615 713 L1615 780 Q1284 816 1094 869 T900 919 Z"
        fill="#8C643B"
      />
      {/* Sparkling blue water surface */}
      <path
        d="M750 910 Q925 864 1090 792 T1615 718 L1615 776 Q1285 812 1100 864 T905 918 Z"
        fill="url(#streamWaterGrad)"
      />
      {/* Animated flowing water ripples */}
      <path
        className={styles.streamShimmer}
        d="M845 890 Q1010 842 1165 796 T1580 742"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="3.5"
        strokeOpacity="0.65"
        strokeDasharray="28 20"
        strokeLinecap="round"
      />
      <path
        className={styles.streamShimmer}
        d="M930 880 Q1100 834 1270 792 T1590 756"
        fill="none"
        stroke="#E0F7FF"
        strokeWidth="2.5"
        strokeOpacity="0.75"
        strokeDasharray="18 30"
        strokeLinecap="round"
      />

      {/* Sculpted River Boulders, Swaying Reeds & Cattails on Upper Bank */}
      <g transform="translate(1152 770)">
        <g className={styles.grassSwayDelayed}>
          <path d="M-16 -4 Q-26 -42 -36 -58 Q-14 -36 -6 -4 Z" fill="#2F7D38" />
          <path d="M-4 -4 Q-4 -52 2 -68 Q6 -40 4 -4 Z" fill="#439B47" />
          <path d="M8 -4 Q18 -46 28 -62 Q16 -34 14 -4 Z" fill="#52B052" />
          <path d="M18 -4 Q32 -36 44 -48 Q26 -26 22 -4 Z" fill="#388B3F" />
          <line x1="2" y1="-8" x2="10" y2="-62" stroke="#367E3A" strokeWidth="2.4" />
          <ellipse cx="9" cy="-50" rx="3.4" ry="9" transform="rotate(8 9 -50)" fill="#6E4427" />
        </g>
        <ellipse cx="6" cy="4" rx="48" ry="18" fill="#5A626A" fillOpacity="0.32" />
        <path
          d="M-38 6 C-40 -12 -18 -22 6 -20 C30 -20 48 -8 46 6 C44 16 22 20 -2 20 C-24 20 -36 14 -38 6 Z"
          fill="#8D929A"
          stroke="#6C7078"
          strokeWidth="2"
        />
        <path
          d="M-26 -4 C-16 -15 12 -16 28 -6 C16 2 -12 2 -26 -4 Z"
          fill="#B8BDC6"
          fillOpacity="0.72"
        />
      </g>

      <g transform="translate(1278 750)">
        <ellipse cx="2" cy="4" rx="36" ry="14" fill="#5A626A" fillOpacity="0.28" />
        <path
          d="M-30 4 C-32 -10 -12 -16 6 -15 C24 -14 34 -5 32 5 C30 13 12 15 -6 15 C-22 15 -28 10 -30 4 Z"
          fill="#838890"
          stroke="#666A72"
          strokeWidth="1.8"
        />
        <ellipse cx="-4" cy="-4" rx="18" ry="6" fill="#B2B7C0" fillOpacity="0.65" />
      </g>

      {children}
    </g>
  );
}
