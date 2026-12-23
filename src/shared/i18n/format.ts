import type { Locale } from '@/domain/locale/locale';

// Content dates have no time. UTC keeps the same day for every visitor and server.
const timeZone = 'UTC';

/** `2026-12-23` as a full date. Throws a `RangeError` when the date is invalid. */
export function formatDate(date: string, locale: Locale): string {
  return new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeZone }).format(new Date(date));
}

/** `2023-04` as a short month and year. Throws a `RangeError` when it is invalid. */
export function formatMonth(month: string, locale: Locale): string {
  return new Intl.DateTimeFormat(locale, { month: 'short', year: 'numeric', timeZone }).format(
    new Date(month),
  );
}

export function formatNumber(value: number, locale: Locale): string {
  return new Intl.NumberFormat(locale).format(value);
}
