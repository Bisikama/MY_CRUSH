import type { CharacterDefinition } from '../core/types';
import { lavenderBunnyCharacter } from './lavender-bunny';
import { skyBirdCharacter } from './sky-bird';

export const CHARACTER_CATALOG: readonly CharacterDefinition[] = [
  lavenderBunnyCharacter,
  skyBirdCharacter,
];

export function getCharacterDefinition(characterId: string): CharacterDefinition | undefined {
  return CHARACTER_CATALOG.find((character) => character.id === characterId);
}
