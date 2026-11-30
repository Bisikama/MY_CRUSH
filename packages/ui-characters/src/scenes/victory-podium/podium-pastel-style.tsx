import { CharacterActor } from '../../characters';
import type { SceneRenderProps } from '../../core/types';
import motion from '../../core/motion.module.css';

export function PodiumPastelStyle({ outcome = 'win', motionEnabled = true }: SceneRenderProps) {
  const paused = !motionEnabled ? motion.motionPaused : '';
  const p1Mood =
    outcome === 'win'
      ? ({ expression: 'happy', action: 'cheer' } as const)
      : outcome === 'lose'
        ? ({ expression: 'crying', action: 'droop' } as const)
        : ({ expression: 'happy', action: 'wave' } as const);
  const p2Mood =
    outcome === 'win'
      ? ({ expression: 'crying', action: 'droop' } as const)
      : outcome === 'lose'
        ? ({ expression: 'happy', action: 'cheer' } as const)
        : ({ expression: 'happy', action: 'wave' } as const);

  return (
    <div
      className={paused}
      style={{
        width: '100%',
        maxWidth: 560,
        minHeight: 300,
        borderRadius: 24,
        padding: '24px 20px 18px',
        background: 'linear-gradient(180deg, #F6F1FF 0%, #FDF8EE 100%)',
        border: '1px solid rgba(139, 108, 224, 0.2)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {outcome !== 'lose' && (
        <div
          className={motion.confettiFloat}
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: 14,
            left: 24,
            right: 24,
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: 18,
            opacity: 0.75,
          }}
        >
          <span>✦</span>
          <span>★</span>
          <span>✦</span>
          <span>★</span>
        </div>
      )}

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 20,
          alignItems: 'end',
          padding: '0 24px',
        }}
      >
        <div
          className={motion.podiumRiseFirst}
          style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}
        >
          <CharacterActor
            characterId="lavender-bunny"
            expression={p1Mood.expression}
            action={p1Mood.action}
            motionEnabled={motionEnabled}
            size={128}
          />
          <div
            style={{
              width: '100%',
              height: outcome === 'lose' ? 76 : 108,
              borderRadius: '18px 18px 10px 10px',
              background: 'linear-gradient(180deg, #C7B2FF 0%, #9A7AF2 100%)',
              boxShadow: '0 10px 20px rgba(122, 92, 209, 0.22)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#FFFFFF',
              fontWeight: 800,
            }}
          >
            <span style={{ fontSize: 22 }}>{outcome === 'lose' ? '#2' : '#1'}</span>
            <span style={{ fontSize: 12, opacity: 0.92 }}>Thỏ Lavender</span>
          </div>
        </div>

        <div
          className={motion.podiumRiseSecond}
          style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}
        >
          <CharacterActor
            characterId="sky-bird"
            expression={p2Mood.expression}
            action={p2Mood.action}
            motionEnabled={motionEnabled}
            size={120}
          />
          <div
            style={{
              width: '100%',
              height: outcome === 'win' ? 76 : 108,
              borderRadius: '18px 18px 10px 10px',
              background: 'linear-gradient(180deg, #9AD8FF 0%, #56A8EC 100%)',
              boxShadow: '0 10px 20px rgba(62, 138, 204, 0.2)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#FFFFFF',
              fontWeight: 800,
            }}
          >
            <span style={{ fontSize: 22 }}>{outcome === 'win' ? '#2' : '#1'}</span>
            <span style={{ fontSize: 12, opacity: 0.92 }}>Chim Xanh</span>
          </div>
        </div>
      </div>
    </div>
  );
}
