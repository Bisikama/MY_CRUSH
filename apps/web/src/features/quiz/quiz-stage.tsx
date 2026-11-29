'use client';

import dynamic from 'next/dynamic';
import { useEffect, useRef, type ReactNode } from 'react';
import { allowedQuizSkills, type QuizAction, type RoomView } from '@duoquest/shared-types';
import { useSceneTransitionStore } from '../../components/loading/scene-transition.store';
import { QuizArenaSkeleton } from '../../components/loading/page-skeletons';
import { useI18n } from '../../i18n';
import { Button } from '@duoquest/ui';
import { PreloadQuestionCover } from './question-cover';
import styles from './quiz-arena.module.css';
import { QuizLobby, QuizRoomOverview } from './quiz-lobby';
import { useActiveQuizTheme, useQuizPreferencesStore } from './themes/quiz-preferences.store';
import { useQuizAudio } from './themes/use-quiz-audio';

const QuizArena = dynamic(() => import('./quiz-arena').then((mod) => mod.QuizArena), {
  loading: () => <QuizArenaSkeleton />,
});

const QuizResult = dynamic(() => import('./quiz-result').then((mod) => mod.QuizResult), {
  loading: () => <QuizArenaSkeleton />,
});

interface Props {
  activeRoom: RoomView;
  connected: boolean;
  busy: boolean;
  now: number;
  clockOffset: number;
  identityPlayerId: string;
  accountPlayerId?: string;
  notice: ReactNode;
  onCopy: () => Promise<void>;
  onLeave: () => Promise<void>;
  onHome: () => void;
  onCommand: (event: 'room:ready' | 'match:start' | 'room:rematch' | 'room:sync') => Promise<void>;
  onAction: (playerId: string, payload: QuizAction) => Promise<void>;
}

/**
 * Coordinate Quiz Battle room stages with Phase-level code-splitting,
 * Smart Intent Preloading (Arena on READY, Result on last question), and scene transitions.
 */
export function QuizStage({
  activeRoom,
  connected,
  busy,
  now,
  clockOffset,
  identityPlayerId,
  accountPlayerId,
  notice,
  onCopy,
  onLeave,
  onHome,
  onCommand,
  onAction,
}: Props) {
  const { t } = useI18n();
  const triggerTransition = useSceneTransitionStore((state) => state.triggerTransition);
  const game = activeRoom.game;
  const playing = activeRoom.status === 'IN_PROGRESS' && Boolean(game);
  const activeSkills = allowedQuizSkills(activeRoom.mode, activeRoom.layout);
  const hasCover = activeSkills.includes('COVER');

  const stageKind =
    activeRoom.status === 'CANCELLED' || !game
      ? 'LOBBY'
      : game.phase === 'FINISHED'
        ? 'RESULT'
        : 'ARENA';
  const prevStageRef = useRef(stageKind);

  // Trigger a brief scene transition curtain when moving Lobby -> Arena or Arena -> Result.
  useEffect(() => {
    const prev = prevStageRef.current;
    prevStageRef.current = stageKind;
    if (prev === 'LOBBY' && stageKind === 'ARENA') {
      triggerTransition(t('nav.quizBattle'));
    } else if (prev === 'ARENA' && stageKind === 'RESULT') {
      triggerTransition(t('quiz.result.tag'));
    }
  }, [stageKind, t, triggerTransition]);

  // Smart Intent Preloading: warm the next phase chunk before the user transitions to it.
  useEffect(() => {
    if (activeRoom.status === 'READY' && stageKind === 'LOBBY') {
      void import('./quiz-arena');
    }
  }, [activeRoom.status, stageKind]);

  useEffect(() => {
    if (stageKind === 'ARENA' && game && game.questionNumber >= game.questionCount) {
      void import('./quiz-result');
    }
  }, [game, stageKind]);

  const theme = useActiveQuizTheme();
  const { lobbyBgmEnabled, matchBgmEnabled, skillSfxEnabled, setSkillSfxEnabled } =
    useQuizPreferencesStore();

  useQuizAudio({
    activeRoom,
    theme,
    lobbyBgmEnabled,
    matchBgmEnabled,
    skillSfxEnabled,
  });

  const coverSoundButton = hasCover && (
    <Button
      variant="outline"
      className={playing ? styles.coverSound : undefined}
      aria-pressed={skillSfxEnabled}
      onClick={() => setSkillSfxEnabled(!skillSfxEnabled)}
    >
      {t('quiz.arena.thunderSound')}
    </Button>
  );

  return (
    <>
      {hasCover && !game && <PreloadQuestionCover />}
      {!playing && (
        <QuizRoomOverview
          activeRoom={activeRoom}
          connected={connected}
          busy={busy}
          notice={notice}
          coverSoundButton={coverSoundButton}
          onCopy={onCopy}
          onLeave={onLeave}
        />
      )}
      {stageKind === 'LOBBY' ? (
        <QuizLobby
          activeRoom={activeRoom}
          connected={connected}
          busy={busy}
          identityPlayerId={identityPlayerId}
          activeSkills={activeSkills}
          theme={theme}
          onHome={onHome}
          onCommand={onCommand}
        />
      ) : stageKind === 'RESULT' && game ? (
        <QuizResult
          activeRoom={activeRoom}
          game={game}
          connected={connected}
          busy={busy}
          identityPlayerId={identityPlayerId}
          onRematch={() => onCommand('room:rematch')}
        />
      ) : game ? (
        <QuizArena
          activeRoom={activeRoom}
          game={game}
          connected={connected}
          busy={busy}
          serverTime={now + clockOffset}
          clockOffset={clockOffset}
          accountPlayerId={accountPlayerId}
          notice={notice}
          activeSkills={activeSkills}
          hasCover={hasCover}
          coverSound={skillSfxEnabled}
          coverSoundButton={coverSoundButton}
          theme={theme}
          onLeave={onLeave}
          onAction={onAction}
        />
      ) : null}
    </>
  );
}
