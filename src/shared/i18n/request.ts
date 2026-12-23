import * as rootParams from 'next/root-params';
import { hasLocale } from 'next-intl';
import { getRequestConfig } from 'next-intl/server';
import { DEFAULT_LOCALE, LOCALES } from '@/domain/locale/locale';
import type messages from '../../../messages/en.json';

/**
 * Locale and messages for Server Components. A page outside `[locale]` uses the
 * default locale. The layout decides which locales exist.
 */
export default getRequestConfig(async ({ locale: requested }) => {
  const candidate = requested ?? (await rootParams.locale());
  const locale = hasLocale(LOCALES, candidate) ? candidate : DEFAULT_LOCALE;
  const file = (await import(`../../../messages/${locale}.json`)) as { default: typeof messages };

  return { locale, messages: file.default };
});
