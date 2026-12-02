import { notFound } from 'next/navigation';
import { ADMIN_PLACEHOLDER_SECTIONS } from '../../../../features/admin/admin-nav';
import { AdminPlaceholder } from '../../../../features/admin/admin-placeholder';

export default async function AdminSectionPlaceholderPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  if (!ADMIN_PLACEHOLDER_SECTIONS.has(section)) {
    notFound();
  }
  return <AdminPlaceholder section={section} />;
}
