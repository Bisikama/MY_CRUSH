'use client';

import dynamic from 'next/dynamic';
import { useI18n } from '../../../../i18n';

const CharacterSceneStudio = dynamic(
  () => import('@duoquest/ui-characters/studio').then((mod) => mod.CharacterSceneStudio),
  { ssr: false },
);

export default function AdminStudioPage() {
  const { locale } = useI18n();
  return <CharacterSceneStudio locale={locale} />;
}
