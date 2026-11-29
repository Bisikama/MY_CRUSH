import type { TranslationKey } from '../../i18n';

export interface PlayableHubGameConfig {
  readonly id: string;
  readonly href: string;
  readonly imageSrc: string;
  readonly imageAltKey: TranslationKey;
  readonly playersPillKey: TranslationKey;
  readonly readyPillKey: TranslationKey;
  readonly modesTagKey: TranslationKey;
  readonly layoutTagKey: TranslationKey;
  readonly titleKey: TranslationKey;
  readonly descriptionKey: TranslationKey;
  readonly ctaKey: TranslationKey;
}

export interface UpcomingHubGameConfig {
  readonly id: string;
  readonly imageSrc: string;
  readonly imageAltKey: TranslationKey;
  readonly badgeSymbol: string;
  readonly ariaLabelKey: TranslationKey;
  readonly statusPillKey: TranslationKey;
  readonly titleKey: TranslationKey;
  readonly descriptionKey: TranslationKey;
}

export const PLAYABLE_HUB_GAME: PlayableHubGameConfig = {
  id: 'quiz-battle',
  href: '/play',
  imageSrc: '/images/hub/quiz-battle.jpg',
  imageAltKey: 'hub.quizCard.imageAlt',
  playersPillKey: 'hub.quizCard.playersPill',
  readyPillKey: 'hub.quizCard.readyPill',
  modesTagKey: 'hub.quizCard.modesTag',
  layoutTagKey: 'hub.quizCard.layoutTag',
  titleKey: 'hub.quizCard.title',
  descriptionKey: 'hub.quizCard.description',
  ctaKey: 'hub.quizCard.cta',
};

export const UPCOMING_HUB_GAMES: readonly UpcomingHubGameConfig[] = [
  {
    id: 'upcoming-slot-1',
    imageSrc: '/images/hub/mystery-chest.jpg',
    imageAltKey: 'hub.futureCard.chestAlt',
    badgeSymbol: '?',
    ariaLabelKey: 'hub.futureCard.ariaLabel',
    statusPillKey: 'hub.futureCard.statusPill',
    titleKey: 'hub.futureCard.title',
    descriptionKey: 'hub.futureCard.description',
  },
  {
    id: 'upcoming-slot-2',
    imageSrc: '/images/hub/mystery-gift.jpg',
    imageAltKey: 'hub.futureCard.giftAlt',
    badgeSymbol: '✦',
    ariaLabelKey: 'hub.futureCard.ariaLabel',
    statusPillKey: 'hub.futureCard.statusPill',
    titleKey: 'hub.futureCard.title',
    descriptionKey: 'hub.futureCard.description',
  },
];
