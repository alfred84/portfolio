import { describe, expect, it } from 'vitest';
import { activeLocales, enabledLocalesSchema } from './active-locales';

describe('activeLocales', () => {
  it('IN-11: production uses only the enabled locales', () => {
    expect(activeLocales({ enabledLocales: ['en'], isProduction: true })).toEqual(['en']);
    expect(activeLocales({ enabledLocales: ['en', 'es'], isProduction: true })).toEqual([
      'en',
      'es',
    ]);
  });

  it('IN-14: every locale is active outside production', () => {
    expect(activeLocales({ enabledLocales: ['en'], isProduction: false })).toEqual(['en', 'es']);
  });

  it('IN-11: keeps the default locale first, whatever the order in the configuration', () => {
    expect(activeLocales({ enabledLocales: ['es', 'en'], isProduction: true })).toEqual([
      'en',
      'es',
    ]);
  });
});

describe('enabledLocalesSchema', () => {
  it('IN-11: accepts a list with English', () => {
    expect(enabledLocalesSchema.safeParse(['en']).success).toBe(true);
    expect(enabledLocalesSchema.safeParse(['en', 'es']).success).toBe(true);
  });

  it.each([
    ['English is missing', ['es']],
    ['the list is empty', []],
    ['a locale is unknown', ['en', 'fr']],
  ])('IN-11: rejects the list when %s', (_case, value) => {
    expect(enabledLocalesSchema.safeParse(value).success).toBe(false);
  });
});
