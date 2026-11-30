import type { SceneOutcome } from '../core/types';
import { getSceneDefinition, SCENE_CATALOG } from './scene-registry';

export interface SceneStageProps {
  sceneId: string;
  styleId?: string;
  outcome?: SceneOutcome;
  motionEnabled?: boolean;
  replayKey?: number;
}

export function SceneStage({
  sceneId,
  styleId,
  outcome = 'win',
  motionEnabled = true,
  replayKey = 0,
}: SceneStageProps) {
  const definition = getSceneDefinition(sceneId) ?? SCENE_CATALOG[0];
  if (!definition) return null;
  const variant =
    definition.styles.find((item) => item.id === styleId) ??
    definition.styles.find((item) => item.id === definition.defaultStyleId) ??
    definition.styles[0];
  if (!variant) return null;
  const Component = variant.Component;

  return (
    <Component
      key={`${definition.id}:${variant.id}:${replayKey}`}
      outcome={outcome}
      motionEnabled={motionEnabled}
    />
  );
}
