import { describe, expect, it } from 'vitest';
import { CHARACTER_CATALOG, getCharacterDefinition } from '../characters';
import { getSceneDefinition, SCENE_CATALOG } from '../scenes';

describe('@duoquest/ui-characters registries', () => {
  it('registers unique characters with valid default styles and non-empty actions/expressions', () => {
    expect(CHARACTER_CATALOG.length).toBeGreaterThanOrEqual(2);
    const ids = new Set<string>();
    for (const character of CHARACTER_CATALOG) {
      expect(ids.has(character.id)).toBe(false);
      ids.add(character.id);
      expect(character.nameVi.length).toBeGreaterThan(0);
      expect(character.nameEn.length).toBeGreaterThan(0);
      expect(character.expressions.length).toBeGreaterThan(0);
      expect(character.actions.length).toBeGreaterThan(0);
      expect(character.styles.some((s) => s.id === character.defaultStyleId)).toBe(true);
      expect(getCharacterDefinition(character.id)).toBe(character);
    }
  });

  it('registers unique scenes with valid default style variants and outcomes', () => {
    expect(SCENE_CATALOG.length).toBeGreaterThanOrEqual(1);
    const ids = new Set<string>();
    for (const scene of SCENE_CATALOG) {
      expect(ids.has(scene.id)).toBe(false);
      ids.add(scene.id);
      expect(scene.styles.length).toBeGreaterThanOrEqual(2);
      expect(scene.supportedOutcomes.length).toBeGreaterThan(0);
      expect(scene.styles.some((s) => s.id === scene.defaultStyleId)).toBe(true);
      expect(getSceneDefinition(scene.id)).toBe(scene);
    }
  });
});
