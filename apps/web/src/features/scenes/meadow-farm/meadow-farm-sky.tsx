import styles from './meadow-farm-scene.module.css';

function VolumetricCloud({
  y,
  scale = 1,
  className,
  opacity = 1,
  variant = 'cumulusA',
}: {
  y: number;
  scale?: number;
  className?: string;
  opacity?: number;
  variant?: 'cumulusA' | 'cumulusB' | 'cumulusC';
}) {
  return (
    <g className={className} opacity={opacity}>
      <g transform={`translate(0 ${y}) scale(${scale})`}>
        {variant === 'cumulusA' && (
          <>
            <ellipse
              cx="168"
              cy="90"
              rx="136"
              ry="26"
              fill="#9BCBF0"
              fillOpacity="0.44"
              filter="url(#cloudSoftBlur)"
            />
            <circle cx="96" cy="64" r="40" fill="url(#cloudBackGrad)" />
            <circle cx="222" cy="60" r="44" fill="url(#cloudBackGrad)" />
            <circle cx="156" cy="48" r="54" fill="url(#cloudBackGrad)" />
            <ellipse cx="166" cy="84" rx="124" ry="26" fill="url(#cloudBaseGrad)" />
            <circle cx="72" cy="76" r="30" fill="url(#cloudBaseGrad)" />
            <circle cx="118" cy="58" r="42" fill="url(#cloudBodyGrad)" />
            <circle cx="174" cy="46" r="52" fill="url(#cloudBodyGrad)" />
            <circle cx="236" cy="64" r="38" fill="url(#cloudBodyGrad)" />
            <circle cx="272" cy="80" r="24" fill="url(#cloudBaseGrad)" />
            <ellipse
              cx="186"
              cy="24"
              rx="34"
              ry="18"
              fill="#FFFDF5"
              fillOpacity="0.88"
              filter="url(#cloudHighlightBlur)"
            />
            <ellipse
              cx="242"
              cy="48"
              rx="24"
              ry="13"
              fill="#FFFDF5"
              fillOpacity="0.82"
              filter="url(#cloudHighlightBlur)"
            />
            <ellipse
              cx="122"
              cy="40"
              rx="22"
              ry="12"
              fill="#FFFFFF"
              fillOpacity="0.72"
              filter="url(#cloudHighlightBlur)"
            />
            <path
              d="M54 88 Q112 72 168 82 T284 86 Q276 104 232 104 L98 104 Q60 104 54 88 Z"
              fill="url(#cloudShadowGrad)"
              fillOpacity="0.65"
            />
          </>
        )}

        {variant === 'cumulusB' && (
          <>
            <ellipse
              cx="144"
              cy="78"
              rx="112"
              ry="22"
              fill="#9BCBF0"
              fillOpacity="0.38"
              filter="url(#cloudSoftBlur)"
            />
            <circle cx="88" cy="54" r="34" fill="url(#cloudBackGrad)" />
            <circle cx="186" cy="52" r="38" fill="url(#cloudBackGrad)" />
            <ellipse cx="142" cy="72" rx="104" ry="22" fill="url(#cloudBaseGrad)" />
            <circle cx="62" cy="66" r="24" fill="url(#cloudBaseGrad)" />
            <circle cx="112" cy="48" r="38" fill="url(#cloudBodyGrad)" />
            <circle cx="164" cy="44" r="42" fill="url(#cloudBodyGrad)" />
            <circle cx="212" cy="62" r="28" fill="url(#cloudBaseGrad)" />
            <ellipse
              cx="174"
              cy="24"
              rx="28"
              ry="14"
              fill="#FFFDF5"
              fillOpacity="0.86"
              filter="url(#cloudHighlightBlur)"
            />
            <ellipse
              cx="118"
              cy="34"
              rx="20"
              ry="10"
              fill="#FFFFFF"
              fillOpacity="0.72"
              filter="url(#cloudHighlightBlur)"
            />
            <path
              d="M46 74 Q102 62 152 70 T234 74 Q224 88 188 88 L88 88 Q54 88 46 74 Z"
              fill="url(#cloudShadowGrad)"
              fillOpacity="0.6"
            />
          </>
        )}

        {variant === 'cumulusC' && (
          <>
            <ellipse
              cx="116"
              cy="64"
              rx="86"
              ry="16"
              fill="#A0CEF2"
              fillOpacity="0.32"
              filter="url(#cloudSoftBlur)"
            />
            <ellipse cx="114" cy="58" rx="82" ry="18" fill="url(#cloudBaseGrad)" />
            <circle cx="76" cy="48" r="26" fill="url(#cloudBodyGrad)" />
            <circle cx="122" cy="40" r="32" fill="url(#cloudBodyGrad)" />
            <circle cx="162" cy="52" r="22" fill="url(#cloudBaseGrad)" />
            <ellipse
              cx="130"
              cy="24"
              rx="20"
              ry="10"
              fill="#FFFDF5"
              fillOpacity="0.85"
              filter="url(#cloudHighlightBlur)"
            />
            <path
              d="M40 60 Q94 52 138 58 T188 60 Q180 72 150 72 L76 72 Q48 72 40 60 Z"
              fill="url(#cloudShadowGrad)"
              fillOpacity="0.54"
            />
          </>
        )}
      </g>
    </g>
  );
}

/**
 * Sky layer: gradient sky, realistic atmospheric sun + god-rays + lens flare,
 * 3-tier drifting volumetric clouds, horizon cloud bank, and flapping bird flock.
 */
export function MeadowFarmSky() {
  return (
    <g>
      {/* Sky Backdrop */}
      <rect x="0" y="0" width="1600" height="540" fill="url(#farmSkyGrad)" />

      {/* Atmospheric Sun + Volumetric God-Rays + Lens Flare */}
      <g>
        <g className={styles.sunShafts}>
          <polygon points="1348,172 950,560 1125,560" fill="url(#sunShaftGrad)" />
          <polygon points="1348,172 1175,560 1320,560" fill="url(#sunShaftGrad)" opacity="0.82" />
          <polygon points="1348,172 760,520 885,560" fill="url(#sunShaftGrad)" opacity="0.52" />
        </g>
        <g transform="translate(1348 172)">
          <circle
            className={styles.sunBloom}
            cx="0"
            cy="0"
            r="225"
            fill="url(#sunAtmosphereGrad)"
          />
          <circle
            cx="0"
            cy="0"
            r="64"
            fill="#FFF3B0"
            fillOpacity="0.65"
            filter="url(#sunCoreBlur)"
          />
          <circle cx="0" cy="0" r="46" fill="url(#farmSunCore)" />
        </g>
        <g className={styles.sunFlare}>
          <circle cx="1185" cy="265" r="20" fill="#FFF7C8" fillOpacity="0.22" />
          <circle cx="1075" cy="332" r="10" fill="#FFE6A3" fillOpacity="0.26" />
        </g>
      </g>

      {/* Multi-Layer Volumetric Clouds */}
      <g className={styles.cloudCirrus} opacity="0.42" filter="url(#cirrusBlur)">
        <path d="M40 72 Q180 56 340 68 Q220 78 60 82 Z" fill="#FFFFFF" />
        <path d="M520 96 Q700 80 900 92 Q740 104 550 106 Z" fill="#FFFFFF" />
      </g>

      <VolumetricCloud
        y={230}
        scale={0.76}
        className={styles.cloudFarA}
        opacity={0.78}
        variant="cumulusC"
      />
      <VolumetricCloud
        y={258}
        scale={0.7}
        className={styles.cloudFarB}
        opacity={0.72}
        variant="cumulusC"
      />
      <VolumetricCloud
        y={128}
        scale={0.98}
        className={styles.cloudMidA}
        opacity={0.94}
        variant="cumulusB"
      />
      <VolumetricCloud
        y={176}
        scale={0.86}
        className={styles.cloudMidB}
        opacity={0.88}
        variant="cumulusB"
      />
      <VolumetricCloud
        y={64}
        scale={1.14}
        className={styles.cloudNearA}
        opacity={0.97}
        variant="cumulusA"
      />

      {/* Soft Horizon Cumulus Cloud Bank */}
      <path
        d="M0 495 Q70 435 160 455 Q235 405 335 442 Q420 398 525 436 Q620 402 720 438 Q825 385 940 426 Q1040 368 1175 415 Q1285 365 1410 395 Q1510 340 1600 375 L1600 545 L0 545 Z"
        fill="#FFFDF5"
        fillOpacity="0.88"
      />

      {/* Distant Flock of Birds with Individual Wing Beats */}
      <g
        className={styles.birdsGroup}
        stroke="#475F70"
        strokeWidth="2.4"
        fill="none"
        strokeLinecap="round"
      >
        <path className={styles.birdWingFlap} d="M0 245 Q6 238 12 245 Q18 238 24 245" />
        <path className={styles.birdWingFlapDelayed} d="M40 228 Q45 222 50 228 Q55 222 60 228" />
        <path className={styles.birdWingFlapDelayed} d="M24 266 Q29 260 34 266 Q39 260 44 266" />
        <path className={styles.birdWingFlap} d="M76 254 Q82 247 88 254 Q94 247 100 254" />
        <path
          className={styles.birdWingFlapDelayed}
          d="M110 236 Q115 230 120 236 Q125 230 130 236"
        />
        <path className={styles.birdWingFlap} d="M142 258 Q147 252 152 258 Q157 252 162 258" />
      </g>
    </g>
  );
}
