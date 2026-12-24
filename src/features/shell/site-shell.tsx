import { useTranslations } from 'next-intl';
import type { ReactNode } from 'react';
import type { Locale } from '@/domain/locale/locale';
import type { SiteConfig } from '@/domain/site/site-config';
import { Footer } from './footer';
import { Header } from './header';

const MAIN_ID = 'content';

interface SiteShellProps {
  readonly site: Pick<SiteConfig, 'name' | 'links'>;
  readonly locales: readonly Locale[];
  readonly children: ReactNode;
}

/** Everything around a page. Pages render only the content of `main`. */
export function SiteShell({ site, locales, children }: SiteShellProps) {
  const t = useTranslations('shell');

  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href={`#${MAIN_ID}`}
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-20 focus:rounded-sm focus:bg-accent focus:px-4 focus:py-2 focus:text-on-accent"
      >
        {t('skipToContent')}
      </a>
      <Header name={site.name} locales={locales} />
      <main id={MAIN_ID} tabIndex={-1} className="flex-1">
        {children}
      </main>
      <Footer name={site.name} links={site.links} locales={locales} />
    </div>
  );
}
