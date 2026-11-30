import type { CharacterAction, CharacterExpression } from '../core/types';
import { CHARACTER_CATALOG, getCharacterDefinition } from './character-registry';

export interface CharacterActorProps {
  characterId: string;
  expression?: CharacterExpression;
  action?: CharacterAction;
  styleId?: string;
  motionEnabled?: boolean;
  size?: number;
}

export function CharacterActor({
  characterId,
  expression = 'neutral',
  action = 'idle',
  styleId,
  motionEnabled = true,
  size = 180,
}: CharacterActorProps) {
  const definition = getCharacterDefinition(characterId) ?? CHARACTER_CATALOG[0];
  if (!definition) return null;
  const Component = definition.Component;
  const resolvedStyle =
    styleId && definition.styles.some((style) => style.id === styleId)
      ? styleId
      : definition.defaultStyleId;

  return (
    <Component
      expression={expression}
      action={action}
      styleId={resolvedStyle}
      motionEnabled={motionEnabled}
      size={size}
    />
  );
}
