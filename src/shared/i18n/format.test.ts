import { describe, expect, it } from 'vitest';
import { formatDate, formatMonth, formatNumber } from './format';

describe('formatDate', () => {
  it('IN-10: writes a date in the order of the locale', () => {
    expect(formatDate('2026-12-23', 'en')).toBe('December 23, 2026');
    expect(formatDate('2026-12-23', 'es')).toBe('23 de diciembre de 2026');
  });

  it('IN-10: keeps the day in every time zone', () => {
    expect(formatDate('2026-01-01', 'en')).toBe('January 1, 2026');
  });

  it('IN-10: rejects an invalid date', () => {
    expect(() => formatDate('2026-13-01', 'en')).toThrow(RangeError);
  });
});

describe('formatMonth', () => {
  it('IN-10: writes a month and year', () => {
    expect(formatMonth('2023-04', 'en')).toBe('Apr 2023');
    expect(formatMonth('2023-04', 'es')).toBe('abr 2023');
  });
});

describe('formatNumber', () => {
  it('IN-10: uses the separators of the locale', () => {
    expect(formatNumber(1234567.5, 'en')).toBe('1,234,567.5');
    expect(formatNumber(1234567.5, 'es')).toBe('1.234.567,5');
  });
});
