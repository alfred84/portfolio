import type { Locale } from '@/domain/locale/locale';

interface SiteConfig {
  readonly enabledLocales: readonly Locale[];
}

export const siteConfig: SiteConfig = {
  // Languages of the public site. Add 'es' only after reviewing the Spanish text.
  enabledLocales: ['en'],
};
