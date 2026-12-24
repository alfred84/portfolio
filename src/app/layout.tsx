import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { env } from '@/shared/config/env';
import { fontVariables } from '@/shared/ui/fonts';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(env.NEXT_PUBLIC_SITE_URL),
  title: 'Portfolio',
  description: 'Portfolio website, in development.',
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className={fontVariables}>
      <body>{children}</body>
    </html>
  );
}
