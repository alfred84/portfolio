import { createNavigation } from 'next-intl/navigation';
import { DEFAULT_LOCALE, LOCALES } from '@/domain/locale/locale';

/** Links and router that keep the language of the current page. */
export const {
  Link: LocaleLink,
  usePathname,
  useRouter,
} = createNavigation({ locales: LOCALES, defaultLocale: DEFAULT_LOCALE, localePrefix: 'always' });
