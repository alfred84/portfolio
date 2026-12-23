import createMiddleware from 'next-intl/middleware';
import { locales } from '@/composition/locales';
import { DEFAULT_LOCALE } from '@/domain/locale/locale';

/** Redirects `/` to the saved language, then the browser language, then English. */
export default createMiddleware({
  locales,
  defaultLocale: DEFAULT_LOCALE,
  localePrefix: 'always',
  // Pages add their own `hreflang`, and only for languages that are active.
  alternateLinks: false,
});

// Every other page is static and never waits for this function.
export const config = { matcher: ['/'] };
