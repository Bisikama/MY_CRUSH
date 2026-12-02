export type AdminNavGroup = 'main' | 'system';

export type AdminNavIcon = 'overview' | 'studio' | 'packs' | 'users' | 'shop' | 'system';

export interface AdminNavItem {
  id: 'overview' | 'studio' | 'packs' | 'users' | 'shop' | 'system';
  href: string;
  group: AdminNavGroup;
  icon: AdminNavIcon;
  label: { vi: string; en: string };
  pageTitle: { vi: string; en: string };
  badge?: string;
  ready: boolean;
}

export const ADMIN_NAV_ITEMS: readonly AdminNavItem[] = [
  {
    id: 'overview',
    href: '/admin',
    group: 'main',
    icon: 'overview',
    label: { vi: 'Tổng quan', en: 'Overview' },
    pageTitle: { vi: 'Tổng quan hệ thống', en: 'System Overview' },
    ready: true,
  },
  {
    id: 'studio',
    href: '/admin/studio',
    group: 'main',
    icon: 'studio',
    label: { vi: 'Nhân vật & Hoạt cảnh', en: 'Characters & Scenes' },
    pageTitle: { vi: 'Xưởng Nhân vật & Hoạt cảnh', en: 'Character & Scene Studio' },
    badge: '2.5D',
    ready: true,
  },
  {
    id: 'packs',
    href: '/admin/packs',
    group: 'main',
    icon: 'packs',
    label: { vi: 'Bộ câu hỏi', en: 'Question Packs' },
    pageTitle: { vi: 'Quản lý Bộ câu hỏi', en: 'Question Packs' },
    ready: false,
  },
  {
    id: 'users',
    href: '/admin/users',
    group: 'main',
    icon: 'users',
    label: { vi: 'Người dùng & Quyền', en: 'Users & Roles' },
    pageTitle: { vi: 'Người dùng & Phân quyền', en: 'Users & Roles' },
    ready: false,
  },
  {
    id: 'shop',
    href: '/admin/shop',
    group: 'main',
    icon: 'shop',
    label: { vi: 'Cửa hàng', en: 'Shop & Items' },
    pageTitle: { vi: 'Cửa hàng & Vật phẩm', en: 'Shop & Items' },
    ready: false,
  },
  {
    id: 'system',
    href: '/admin/system',
    group: 'system',
    icon: 'system',
    label: { vi: 'Nhật ký & Cấu hình', en: 'Logs & Settings' },
    pageTitle: { vi: 'Nhật ký & Cấu hình hệ thống', en: 'System Logs & Settings' },
    ready: false,
  },
];

export const ADMIN_PLACEHOLDER_SECTIONS = new Set(['packs', 'users', 'shop', 'system']);

export function findAdminNavItem(pathname: string): AdminNavItem {
  const normalized = pathname.replace(/\/+$/, '') || '/admin';
  const exact = ADMIN_NAV_ITEMS.find((item) => item.href === normalized);
  if (exact) return exact;
  return (
    ADMIN_NAV_ITEMS.find((item) => item.href !== '/admin' && normalized.startsWith(item.href)) ??
    ADMIN_NAV_ITEMS[0]!
  );
}
