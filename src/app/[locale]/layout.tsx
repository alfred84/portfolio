import type { Metadata } from 'next';
import { getLocale, getTranslations } from 'next-intl/server';
import type { ReactNode } from 'react';
import { locales } from '@/composition/locales';
import { env } from '@/shared/config/env';
import { fontVariables } from '@/shared/ui/fonts';
import { ThemeProvider } from '@/shared/ui/theme-provider';
import '../globals.css';

// A locale that is not active has no page at all.
export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('meta');

  return {
    metadataBase: new URL(env.NEXT_PUBLIC_SITE_URL),
    title: t('title'),
    description: t('description'),
  };
}

export default async function LocaleLayout({ children }: Readonly<{ children: ReactNode }>) {
  const locale = await getLocale();

  return (
    <html lang={locale} className={fontVariables} suppressHydrationWarning>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
