import type { ReactNode } from 'react';
import localFont from 'next/font/local';
import { AdminShell } from '../../features/admin/admin-shell';
import { PlatformProvider } from '../../providers/platform-provider';

const quicksand = localFont({
  src: [
    {
      path: '../../assets/fonts/quicksand-vietnamese.woff2',
      weight: '500 700',
      style: 'normal',
    },
    {
      path: '../../assets/fonts/quicksand-latin-ext.woff2',
      weight: '500 700',
      style: 'normal',
    },
    {
      path: '../../assets/fonts/quicksand-latin.woff2',
      weight: '500 700',
      style: 'normal',
    },
  ],
  variable: '--font-hub-heading',
  display: 'swap',
});

const nunitoSans = localFont({
  src: [
    {
      path: '../../assets/fonts/nunito-sans-vietnamese.woff2',
      weight: '400 800',
      style: 'normal',
    },
    {
      path: '../../assets/fonts/nunito-sans-latin-ext.woff2',
      weight: '400 800',
      style: 'normal',
    },
    {
      path: '../../assets/fonts/nunito-sans-latin.woff2',
      weight: '400 800',
      style: 'normal',
    },
  ],
  variable: '--font-hub-body',
  display: 'swap',
});

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <PlatformProvider>
      <AdminShell fonts={`${quicksand.variable} ${nunitoSans.variable}`}>{children}</AdminShell>
    </PlatformProvider>
  );
}
