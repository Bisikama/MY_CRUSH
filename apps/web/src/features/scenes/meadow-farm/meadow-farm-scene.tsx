'use client';

import { useEffect, useState } from 'react';
import {
  FarmChickenFlock,
  FluffySheepdog,
  FlutteringButterfly,
  StorybookDairyCow,
  SwimmingDuckPair,
} from './meadow-farm-animals';
import { MeadowFarmDefs } from './meadow-farm-defs';
import {
  BotanicalFlower,
  GrassTuft,
  HeritageOakTree,
  LushBush,
  StorybookAppleTree,
  StorybookPineTree,
} from './meadow-farm-flora';
import {
  DistantGreenTractor,
  FarmWindmill,
  RedBarnHomestead,
  WhiteVineFence,
  WindingMeadowStream,
} from './meadow-farm-landmarks';
import { MeadowFarmSky } from './meadow-farm-sky';
import styles from './meadow-farm-scene.module.css';

export interface MeadowFarmSceneProps {
  /**
   * - `backdrop`: fixed full-screen decorative background behind page UI (`aria-hidden`, `pointer-events: none`).
   * - `standalone`: interactive full-viewport art preview (`/scenes/meadow-farm`).
   */
  variant?: 'backdrop' | 'standalone';
  /** Controlled motion state (used when embedded inside Home/Hub). Falls back to internal state when omitted. */
  motionEnabled?: boolean;
  /** Show floating preview toolbar when `variant="standalone"`. */
  showPreviewToolbar?: boolean;
}

const SCENE_ARIA_LABEL =
  'Khung cảnh nông trại đồng quê hoạt hình sinh động với bầu trời nắng, mây trôi, cây cổ thụ đung đưa lá rụng, nhà kho đỏ, đàn gà mổ thóc, hàng rào hoa, chó chạy nhảy, cối xay gió xoay, con suối có vịt bơi và đàn bò gặm cỏ';

/**
 * Meadow Farm Scene Composer.
 * Orchestrates sky, rolling meadow contours, landmarks, flora, and multi-joint farm animals.
 */
export function MeadowFarmScene({
  variant = 'standalone',
  motionEnabled: controlledMotion,
  showPreviewToolbar = false,
}: MeadowFarmSceneProps) {
  const [internalMotion, setInternalMotion] = useState(true);
  const [toolbarHidden, setToolbarHidden] = useState(false);

  useEffect(() => {
    if (controlledMotion !== undefined || typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setInternalMotion(false);
    }
  }, [controlledMotion]);

  const isBackdrop = variant === 'backdrop';
  const activeMotion = controlledMotion ?? internalMotion;
  const rootClass = isBackdrop ? styles.sceneBackdrop : styles.sceneRoot;
  const stageClass = isBackdrop ? styles.sceneStageBackdrop : styles.sceneStageStandalone;

  return (
    <div
      className={`${rootClass ?? ''} ${activeMotion ? '' : (styles.motionPaused ?? '')}`}
      aria-hidden={isBackdrop ? 'true' : undefined}
    >
      {!isBackdrop && showPreviewToolbar && !toolbarHidden && (
        <div className={styles.previewToolbar}>
          <button
            type="button"
            className={styles.toolbarBtn}
            aria-pressed={activeMotion}
            onClick={() => setInternalMotion((prev) => !prev)}
          >
            {activeMotion ? '⏸ Tạm dừng chuyển động' : '▶ Bật chuyển động'}
          </button>
          <button
            type="button"
            className={styles.toolbarBtn}
            onClick={() => setToolbarHidden(true)}
          >
            Ẩn nút xem toàn cảnh
          </button>
        </div>
      )}

      <div className={stageClass}>
        <svg
          className={styles.sceneSvg}
          viewBox="0 0 1600 900"
          preserveAspectRatio="xMidYMid slice"
          role={isBackdrop ? undefined : 'img'}
          aria-label={isBackdrop ? undefined : SCENE_ARIA_LABEL}
        >
          <MeadowFarmDefs />

          {/* 1. Sky, Atmospheric Sun & Drifting Volumetric Clouds */}
          <MeadowFarmSky />

          {/* 2. Far Rolling Horizon, Pines, Tractor & Spinning Windmill */}
          <path d="M0 505 Q380 485 780 502 T1600 492 L1600 900 L0 900 Z" fill="url(#hillFarGrad)" />
          <path
            d="M640 499 Q1040 488 1600 492 L1600 536 Q1080 520 640 522 Z"
            fill="url(#meadowSunRibbonGrad)"
          />
          <StorybookPineTree x={96} y={548} scale={0.7} />
          <StorybookPineTree x={696} y={536} scale={0.74} />
          <StorybookPineTree x={752} y={546} scale={0.6} />
          <StorybookPineTree x={1435} y={534} scale={0.72} />
          <StorybookPineTree x={1498} y={526} scale={0.84} />
          <StorybookPineTree x={1555} y={538} scale={0.68} />
          <DistantGreenTractor />
          <LushBush x={1152} y={580} scale={0.7} tone="mid" />
          <LushBush x={1308} y={582} scale={0.76} tone="mid" />
          <FarmWindmill />

          {/* 3. Mid Meadow Contours, Heritage Oak, Red Barn Homestead & Orchard */}
          <path d="M0 580 Q440 545 860 595 T1600 572 L1600 900 L0 900 Z" fill="url(#hillMidGrad)" />
          <path
            d="M120 572 Q460 548 850 594 Q1220 622 1600 572 L1600 618 Q1190 650 820 622 Q450 582 120 598 Z"
            fill="url(#meadowSunRibbonGrad)"
          />
          <LushBush x={538} y={596} scale={0.92} tone="deep" />
          <LushBush x={1535} y={590} scale={0.95} tone="mid" />
          <HeritageOakTree x={135} y={588} scale={1.02} />
          <RedBarnHomestead />
          <StorybookAppleTree x={154} y={628} scale={0.78} withApples={false} />
          <StorybookAppleTree x={604} y={624} scale={0.74} delayed withApples={false} />
          <StorybookAppleTree x={1040} y={644} scale={0.96} withApples />
          <StorybookAppleTree x={1442} y={656} scale={1.12} delayed withApples />

          {/* 4. Foreground Pasture, White Vine Fence, Hedgerows & Grass Tufts */}
          <path
            d="M0 682 Q420 645 860 690 T1600 650 L1600 900 L0 900 Z"
            fill="url(#hillFrontGrad)"
          />
          <path
            d="M160 676 Q460 652 820 690 Q1140 722 1540 662 L1540 718 Q1120 762 790 726 Q440 692 160 714 Z"
            fill="url(#meadowSunRibbonGrad)"
          />
          <WhiteVineFence />
          <LushBush x={1272} y={734} scale={1.1} tone="mid" />
          <LushBush x={1420} y={708} scale={1.24} tone="deep" />
          <LushBush x={1548} y={688} scale={1.34} tone="deep" />
          <GrassTuft x={224} y={728} scale={0.95} />
          <GrassTuft x={488} y={736} scale={0.9} delayed />
          <GrassTuft x={645} y={748} scale={1.05} />
          <GrassTuft x={792} y={742} scale={0.95} delayed />
          <GrassTuft x={852} y={818} scale={1.1} />
          <GrassTuft x={368} y={838} scale={1.15} delayed />
          <GrassTuft x={672} y={828} scale={1.22} />
          <GrassTuft x={1354} y={850} scale={1.15} delayed />

          {/* 5. Animated Farm Animals & Winding Stream */}
          <FluffySheepdog x={998} y={686} scale={1.02} />
          <FarmChickenFlock x={296} y={708} />
          <WindingMeadowStream>
            <SwimmingDuckPair />
          </WindingMeadowStream>
          <StorybookDairyCow x={522} y={800} scale={1.18} facing="right" variant="hero" />
          <StorybookDairyCow x={928} y={776} scale={0.94} facing="right" variant="mid" />
          <StorybookDairyCow x={1252} y={830} scale={0.98} facing="left" variant="stream" />
          <FlutteringButterfly x={762} y={686} variant="A" />
          <FlutteringButterfly x={258} y={742} variant="B" />

          {/* 6. Botanical Foreground Flower Borders */}
          <g className={styles.flowerSway}>
            <path
              d="M0 772 Q118 734 232 818 Q296 864 352 900 L0 900 Z"
              fill="#2E7D34"
              fillOpacity="0.58"
            />
            <LushBush x={58} y={790} scale={1.12} tone="deep" />
            <LushBush x={164} y={824} scale={0.96} tone="mid" />
            <GrassTuft x={92} y={862} scale={1.35} />
            <GrassTuft x={208} y={878} scale={1.25} delayed />
            <BotanicalFlower x={44} y={776} variant="poppy" scale={1.18} />
            <BotanicalFlower x={112} y={756} variant="poppy" scale={1.38} />
            <BotanicalFlower x={168} y={782} variant="marigold" scale={1.08} />
            <BotanicalFlower x={68} y={844} variant="marigold" scale={1.26} />
            <BotanicalFlower x={140} y={848} variant="poppy" scale={1.12} />
            <BotanicalFlower x={226} y={832} variant="cornflower" scale={1.18} />
            <BotanicalFlower x={274} y={856} variant="cornflower" scale={1.05} />
            <BotanicalFlower x={312} y={846} variant="marigold" scale={0.98} />
          </g>

          <g className={styles.flowerSwayAlt}>
            <path
              d="M1600 758 Q1475 770 1404 842 Q1364 882 1332 900 L1600 900 Z"
              fill="#256B2E"
              fillOpacity="0.68"
            />
            <LushBush x={1534} y={806} scale={1.15} tone="deep" />
            <GrassTuft x={1452} y={882} scale={1.3} />
            <GrassTuft x={1554} y={886} scale={1.25} delayed />
            <BotanicalFlower x={1484} y={784} variant="poppy" scale={1.28} />
            <BotanicalFlower x={1548} y={768} variant="marigold" scale={1.2} />
            <BotanicalFlower x={1428} y={854} variant="poppy" scale={1.14} />
            <BotanicalFlower x={1508} y={860} variant="marigold" scale={1.22} />
            <BotanicalFlower x={1568} y={836} variant="daisy" scale={1.08} />
          </g>
        </svg>
      </div>
    </div>
  );
}
