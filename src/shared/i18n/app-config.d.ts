import type { Locale as AppLocale } from '@/domain/locale/locale';
import type messages from '../../../messages/en.json';

// Gives next-intl the real locales and keys, so a wrong key fails typecheck.
declare module 'next-intl' {
  interface AppConfig {
    Locale: AppLocale;
    Messages: typeof messages;
  }
}
