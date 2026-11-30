import type { CharacterDefinition } from '../../core/types';
import { SkyBirdRig } from './sky-bird-rig';

export const skyBirdCharacter: CharacterDefinition = {
  id: 'sky-bird',
  nameVi: 'Chim Xanh',
  nameEn: 'Sky Bird',
  summaryVi: 'Bạn đồng hành năng động trên sảnh chờ và bục kết quả.',
  summaryEn: 'Energetic companion featured across hubs and result podiums.',
  accentColor: '#3BA3EC',
  expressions: ['neutral', 'happy', 'crying', 'surprised'],
  actions: ['idle', 'cheer', 'wave', 'droop'],
  styles: [
    { id: 'sky', labelVi: 'Xanh Da Trời', labelEn: 'Sky Blue' },
    { id: 'mint', labelVi: 'Xanh Bạc Hà', labelEn: 'Fresh Mint' },
  ],
  defaultStyleId: 'sky',
  Component: SkyBirdRig,
};

export { SkyBirdRig };
