import type { SceneDefinition } from '../../core/types';
import { PodiumPastelStyle } from './podium-pastel-style';
import { PodiumStageStyle } from './podium-stage-style';

export const victoryPodiumScene: SceneDefinition = {
  id: 'victory-podium',
  nameVi: 'Bục nhận giải',
  nameEn: 'Victory Podium',
  summaryVi: 'Hoạt cảnh bục kết quả nhô lên cuối trận với phản ứng thắng/thua/hòa.',
  summaryEn: 'End-of-match rising podium scene with win/lose/draw mascot reactions.',
  supportedOutcomes: ['win', 'lose', 'draw'],
  styles: [
    {
      id: 'pastel',
      labelVi: 'Sân khấu Pastel',
      labelEn: 'Pastel Stage',
      Component: PodiumPastelStyle,
    },
    {
      id: 'champion',
      labelVi: 'Cúp Vàng Đêm',
      labelEn: 'Night Gold Cup',
      Component: PodiumStageStyle,
    },
  ],
  defaultStyleId: 'pastel',
};

export { PodiumPastelStyle, PodiumStageStyle };
