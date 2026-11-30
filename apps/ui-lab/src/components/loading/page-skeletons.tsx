'use client';

import styles from './skeleton.module.css';

export function GameHubSkeleton() {
  return (
    <div className={styles.pageWrap} role="status" aria-label="Loading Game Hub">
      <div className={styles.card}>
        <div className={`${styles.shimmer} ${styles.pill}`} style={{ width: 210 }} />
        <div className={`${styles.shimmer} ${styles.heading}`} style={{ width: '52%' }} />
        <div className={`${styles.shimmer} ${styles.line}`} style={{ width: '68%' }} />
      </div>
      <div className={styles.gridThree}>
        {[0, 1, 2].map((item) => (
          <div key={item} className={styles.card}>
            <div className={`${styles.shimmer} ${styles.tile}`} style={{ height: 170 }} />
            <div
              className={`${styles.shimmer} ${styles.heading}`}
              style={{ width: '64%', height: 26 }}
            />
            <div className={`${styles.shimmer} ${styles.line}`} style={{ width: '90%' }} />
            <div className={`${styles.shimmer} ${styles.button}`} />
          </div>
        ))}
      </div>
    </div>
  );
}

export function QuizLobbySkeleton() {
  return (
    <div className={styles.pageWrap} role="status" aria-label="Loading Quiz Battle Lobby">
      <div className={styles.centerStack}>
        <div className={`${styles.shimmerSky} ${styles.pill}`} style={{ width: 260 }} />
        <div
          className={`${styles.shimmerSky} ${styles.tile}`}
          style={{ width: 'min(540px, 90%)', height: 84, borderRadius: 42 }}
        />
      </div>

      <div className={styles.gridModeCenter}>
        {[0, 1, 2].map((item) => (
          <div key={item} className={`${styles.shimmerSky} ${styles.modeSkeletonTile}`} />
        ))}
      </div>

      <div className={styles.gridLobbyMain}>
        <div className={styles.card}>
          <div className={styles.gridTwo}>
            <div className={`${styles.shimmerSky} ${styles.tile}`} style={{ height: 118 }} />
            <div className={`${styles.shimmerSky} ${styles.tile}`} style={{ height: 118 }} />
          </div>
          <div className={`${styles.shimmerSky} ${styles.tile}`} style={{ height: 148 }} />
          <div className={styles.rowBetween}>
            <div className={`${styles.shimmerSky} ${styles.button}`} style={{ flex: 1 }} />
            <div
              className={`${styles.shimmerSky} ${styles.pill}`}
              style={{ width: 140, height: 36 }}
            />
          </div>
        </div>

        <div className={styles.card}>
          <div className={styles.centerStack}>
            <div className={`${styles.shimmer} ${styles.pill}`} style={{ width: 130 }} />
            <div
              className={`${styles.shimmer} ${styles.heading}`}
              style={{ width: '75%', height: 28 }}
            />
          </div>
          <div className={styles.gridCodeTiles}>
            {[0, 1, 2, 3, 4, 5].map((item) => (
              <div key={item} className={`${styles.shimmer} ${styles.codeTile}`} />
            ))}
          </div>
          <div className={`${styles.shimmer} ${styles.button}`} />
        </div>
      </div>
    </div>
  );
}

export function QuizArenaSkeleton() {
  return (
    <div className={styles.pageWrap} role="status" aria-label="Loading Quiz Arena">
      <div className={styles.rowBetween}>
        <div className={`${styles.shimmer} ${styles.tile}`} style={{ width: 210, height: 68 }} />
        <div className={`${styles.shimmer} ${styles.tile}`} style={{ width: 210, height: 68 }} />
      </div>
      <div className={styles.card}>
        <div className={styles.rowBetween}>
          <div className={`${styles.shimmer} ${styles.pill}`} style={{ width: 120 }} />
          <div className={`${styles.shimmer} ${styles.pill}`} style={{ width: 72 }} />
        </div>
        <div
          className={`${styles.shimmer} ${styles.heading}`}
          style={{ width: '82%', height: 42 }}
        />
        <div className={styles.gridTwo}>
          {[0, 1, 2, 3].map((item) => (
            <div key={item} className={`${styles.shimmer} ${styles.tile}`} style={{ height: 66 }} />
          ))}
        </div>
      </div>
    </div>
  );
}

export function ShopSkeleton() {
  return (
    <div className={styles.pageWrap} role="status" aria-label="Loading Shop">
      <div className={styles.centerStack}>
        <div
          className={`${styles.shimmer} ${styles.tile}`}
          style={{ width: 'min(480px, 88%)', height: 92, borderRadius: 46 }}
        />
      </div>
      <div className={styles.card}>
        <div className={styles.rowBetween}>
          <div
            className={`${styles.shimmer} ${styles.pill}`}
            style={{ width: '48%', height: 38 }}
          />
          <div
            className={`${styles.shimmer} ${styles.pill}`}
            style={{ width: '32%', height: 38 }}
          />
        </div>
      </div>
      <div className={styles.gridThree}>
        {[0, 1, 2, 3, 4, 5].map((item) => (
          <div key={item} className={styles.card}>
            <div className={`${styles.shimmer} ${styles.tile}`} style={{ height: 150 }} />
            <div
              className={`${styles.shimmer} ${styles.heading}`}
              style={{ width: '65%', height: 24 }}
            />
            <div className={`${styles.shimmer} ${styles.line}`} style={{ width: '88%' }} />
            <div className={`${styles.shimmer} ${styles.button}`} style={{ height: 42 }} />
          </div>
        ))}
      </div>
    </div>
  );
}

export function ProfileSkeleton() {
  return (
    <div className={styles.pageWrap} role="status" aria-label="Loading Profile">
      <div className={styles.card}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <div className={`${styles.shimmer} ${styles.avatarCircle}`} />
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div
              className={`${styles.shimmer} ${styles.heading}`}
              style={{ width: '40%', height: 28 }}
            />
            <div className={`${styles.shimmer} ${styles.line}`} style={{ width: '56%' }} />
          </div>
        </div>
      </div>
      <div className={styles.gridTwo}>
        <div className={styles.card}>
          <div className={`${styles.shimmer} ${styles.line}`} style={{ width: 90 }} />
          <div className={`${styles.shimmer} ${styles.heading}`} style={{ width: 140 }} />
        </div>
        <div className={styles.card}>
          <div className={`${styles.shimmer} ${styles.line}`} style={{ width: 90 }} />
          <div className={`${styles.shimmer} ${styles.heading}`} style={{ width: 160 }} />
        </div>
      </div>
      <div className={styles.card}>
        <div className={`${styles.shimmer} ${styles.heading}`} style={{ width: 200, height: 26 }} />
        <div className={`${styles.shimmer} ${styles.tile}`} style={{ height: 64 }} />
        <div className={`${styles.shimmer} ${styles.tile}`} style={{ height: 64 }} />
      </div>
    </div>
  );
}
