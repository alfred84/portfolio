import { DEFAULT_LOCALE } from '@/domain/locale/locale';

const ONE_YEAR_IN_SECONDS = 31_536_000;

/** Shared by the links and by the redirect of `/`, which must agree on the cookie. */
export const routing = {
  defaultLocale: DEFAULT_LOCALE,
  localePrefix: 'always',
  localeCookie: { name: 'NEXT_LOCALE', maxAge: ONE_YEAR_IN_SECONDS },
} as const;
