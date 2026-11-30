import { CharacterActor } from '../../characters';
import type { SceneRenderProps } from '../../core/types';
import motion from '../../core/motion.module.css';

export function PodiumStageStyle({ outcome = 'win', motionEnabled = true }: SceneRenderProps) {
  const paused = !motionEnabled ? motion.motionPaused : '';
  const bunnyWon = outcome !== 'lose';

  return (
    <div
      className={paused}
      style={{
        width: '100%',
        maxWidth: 560,
        minHeight: 300,
        borderRadius: 24,
        padding: '24px 20px 18px',
        background: 'radial-gradient(circle at 50% 15%, #3B2D6E 0%, #1E183B 85%)',
        border: '1px solid rgba(255, 214, 102, 0.35)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
        position: 'relative',
        overflow: 'hidden',
        color: '#FFF9E6',
      }}
    >
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: 14,
          left: '50%',
          transform: 'translateX(-50%)',
          padding: '4px 14px',
          borderRadius: 999,
          background: 'rgba(255, 214, 102, 0.16)',
          border: '1px solid rgba(255, 214, 102, 0.4)',
          fontSize: 11,
          fontWeight: 700,
          letterSpacing: '0.08em',
        }}
      >
        CHAMPION STAGE · 2.5D
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 22,
          alignItems: 'end',
          padding: '26px 24px 0',
        }}
      >
        <div
          className={motion.podiumRiseFirst}
          style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}
        >
          <CharacterActor
            characterId="lavender-bunny"
            styleId="berry"
            expression={bunnyWon ? 'happy' : 'crying'}
            action={bunnyWon ? 'cheer' : 'droop'}
            motionEnabled={motionEnabled}
            size={128}
          />
          <div
            style={{
              width: '100%',
              height: outcome === 'lose' ? 74 : 112,
              borderRadius: '14px 14px 8px 8px',
              background: bunnyWon
                ? 'linear-gradient(180deg, #FFE07D 0%, #D99B26 100%)'
                : 'linear-gradient(180deg, #6E6599 0%, #4A4270 100%)',
              color: bunnyWon ? '#2B1E08' : '#EDE9FF',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 800,
            }}
          >
            <span style={{ fontSize: 20 }}>{bunnyWon ? '👑 Hạng 1' : 'Hạng 2'}</span>
            <span style={{ fontSize: 12 }}>Thỏ Lavender</span>
          </div>
        </div>

        <div
          className={motion.podiumRiseSecond}
          style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}
        >
          <CharacterActor
            characterId="sky-bird"
            styleId="mint"
            expression={outcome === 'win' ? 'crying' : 'happy'}
            action={outcome === 'win' ? 'droop' : 'cheer'}
            motionEnabled={motionEnabled}
            size={120}
          />
          <div
            style={{
              width: '100%',
              height: outcome === 'win' ? 74 : 112,
              borderRadius: '14px 14px 8px 8px',
              background:
                outcome !== 'win'
                  ? 'linear-gradient(180deg, #FFE07D 0%, #D99B26 100%)'
                  : 'linear-gradient(180deg, #6E6599 0%, #4A4270 100%)',
              color: outcome !== 'win' ? '#2B1E08' : '#EDE9FF',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 800,
            }}
          >
            <span style={{ fontSize: 20 }}>{outcome !== 'win' ? '👑 Hạng 1' : 'Hạng 2'}</span>
            <span style={{ fontSize: 12 }}>Chim Xanh</span>
          </div>
        </div>
      </div>
    </div>
  );
}
