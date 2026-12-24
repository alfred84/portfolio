import { NextIntlClientProvider } from 'next-intl';
import type { ReactNode } from 'react';
import { fontVariables } from '@/shared/ui/fonts';
import en from '../../../messages/en.json';
import '../globals.css';

/** Outside the locale routes: the preview is English only. */
export default function DesignLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className={fontVariables}>
      <body>
        <NextIntlClientProvider locale="en" messages={en}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
