import { z } from 'zod';
import { DEFAULT_LOCALE, LOCALES, type Locale } from './locale';

/** Locales that production serves. English is the default, so it cannot be left out. */
export const enabledLocalesSchema = z
  .array(z.enum(LOCALES))
  .refine((locales) => locales.includes(DEFAULT_LOCALE), {
    error: `must contain "${DEFAULT_LOCALE}"`,
  });

interface ActiveLocalesInput {
  readonly enabledLocales: readonly Locale[];
  readonly isProduction: boolean;
}

/** Locales with routes, default first. Outside production all are active, for review. */
export function activeLocales({ enabledLocales, isProduction }: ActiveLocalesInput): Locale[] {
  return LOCALES.filter((locale) => !isProduction || enabledLocales.includes(locale));
}
