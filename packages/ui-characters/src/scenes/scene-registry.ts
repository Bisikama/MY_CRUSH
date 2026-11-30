import type { SceneDefinition } from '../core/types';
import { victoryPodiumScene } from './victory-podium';

export const SCENE_CATALOG: readonly SceneDefinition[] = [victoryPodiumScene];

export function getSceneDefinition(sceneId: string): SceneDefinition | undefined {
  return SCENE_CATALOG.find((scene) => scene.id === sceneId);
}
