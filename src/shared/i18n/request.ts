import * as rootParams from 'next/root-params';
import { hasLocale } from 'next-intl';
import { getRequestConfig } from 'next-intl/server';
import { DEFAULT_LOCALE, LOCALES } from '@/domain/locale/locale';
import type messages from '../../../messages/en.json';

/**
 * `next/root-params` gets its types from `next typegen`. CI lints before that,
 * and the package then declares the module with no exports.
 */
async function localeFromRoute(): Promise<unknown> {
  const getters = rootParams as { locale?: () => Promise<unknown> };
  return getters.locale ? getters.locale() : undefined;
}

/**
 * Locale and messages for Server Components. A page outside `[locale]` uses the
 * default locale. The layout decides which locales exist.
 */
export default getRequestConfig(async ({ locale: requested }) => {
  const candidate = requested ?? (await localeFromRoute());
  const locale = hasLocale(LOCALES, candidate) ? candidate : DEFAULT_LOCALE;
  const file = (await import(`../../../messages/${locale}.json`)) as { default: typeof messages };

  return { locale, messages: file.default };
});
