import type { CharacterDefinition } from '../../core/types';
import { LavenderBunnyRig } from './lavender-bunny-rig';

export const lavenderBunnyCharacter: CharacterDefinition = {
  id: 'lavender-bunny',
  nameVi: 'Thỏ Lavender',
  nameEn: 'Lavender Bunny',
  summaryVi: 'Linh vật chính của DuoQuest với khối 2.5D mềm và biểu cảm rõ nét.',
  summaryEn: 'Primary DuoQuest mascot with soft 2.5D shading and expressive states.',
  accentColor: '#9B7BF7',
  expressions: ['neutral', 'happy', 'crying', 'surprised'],
  actions: ['idle', 'cheer', 'wave', 'droop'],
  styles: [
    { id: 'pastel', labelVi: 'Tím Lavender', labelEn: 'Lavender Pastel' },
    { id: 'berry', labelVi: 'Hồng Dâu', labelEn: 'Berry Pink' },
  ],
  defaultStyleId: 'pastel',
  Component: LavenderBunnyRig,
};

export { LavenderBunnyRig };
