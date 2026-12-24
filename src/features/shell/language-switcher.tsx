'use client';

import { useLocale } from 'next-intl';
import type { MouseEvent } from 'react';
import { LOCALE_NAMES, type Locale } from '@/domain/locale/locale';
import { LocaleLink, usePathname, useRouter } from '@/shared/i18n/navigation';

interface LanguageSwitcherProps {
  /** Languages the visitor can choose. With one, nothing is rendered. */
  readonly locales: readonly Locale[];
}

/** Links to the current page in the other languages. They also work without JavaScript. */
export function LanguageSwitcher({ locales }: LanguageSwitcherProps) {
  const current = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  // The server does not know the query and the hash, so they are added on click.
  function keepQueryAndHash(event: MouseEvent, locale: Locale) {
    const { search, hash } = window.location;
    const opensNewTab = event.ctrlKey || event.metaKey || event.shiftKey || event.altKey;
    if (opensNewTab || !(search || hash)) return;

    event.preventDefault();
    router.push(`${pathname}${search}${hash}`, { locale });
  }

  return locales
    .filter((locale) => locale !== current)
    .map((locale) => (
      <LocaleLink
        key={locale}
        href={pathname}
        locale={locale}
        lang={locale}
        onClick={(event) => {
          keepQueryAndHash(event, locale);
        }}
        className="inline-flex min-h-11 items-center hover:text-accent"
      >
        {LOCALE_NAMES[locale]}
      </LocaleLink>
    ));
}
