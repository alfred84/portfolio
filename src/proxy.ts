import createMiddleware from 'next-intl/middleware';
import { locales } from '@/composition/site';
import { routing } from '@/shared/i18n/routing';

/** Redirects `/` to the saved language, then the browser language, then English. */
export default createMiddleware({
  ...routing,
  locales,
  // Pages add their own `hreflang`, and only for languages that are active.
  alternateLinks: false,
});

// Every other page is static and never waits for this function.
export const config = { matcher: ['/'] };
