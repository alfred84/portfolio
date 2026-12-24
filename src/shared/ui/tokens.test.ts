// @vitest-environment node
import { globSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { contrastRatio } from '@/shared/lib/contrast';
import { colorTokens, type ColorToken } from './tokens';

const stylesheet = readFileSync('src/app/globals.css', 'utf8');

const TEXT: ColorToken[] = ['fg', 'fg-muted', 'accent', 'danger'];
const themes = ['light', 'dark'] as const;
const backgrounds = ['bg', 'surface'] as const;

const pairs = (tokens: readonly ColorToken[]) =>
  themes.flatMap((theme) =>
    backgrounds.flatMap((background) => tokens.map((token) => ({ theme, background, token }))),
  );

describe('color tokens', () => {
  it.each(pairs(TEXT))('DS-01: $token on $background is readable in $theme', (pair) => {
    const { theme, background, token } = pair;

    expect(
      contrastRatio(colorTokens[token][theme], colorTokens[background][theme]),
    ).toBeGreaterThanOrEqual(4.5);
  });

  it.each(themes)('DS-01: text on the accent color is readable in %s', (theme) => {
    expect(
      contrastRatio(colorTokens['on-accent'][theme], colorTokens.accent[theme]),
    ).toBeGreaterThanOrEqual(4.5);
  });

  it.each(pairs(['control', 'accent']))(
    'DS-01: $token is visible as an outline on $background in $theme',
    ({ theme, background, token }) => {
      expect(
        contrastRatio(colorTokens[token][theme], colorTokens[background][theme]),
      ).toBeGreaterThanOrEqual(3);
    },
  );

  it.each(Object.entries(colorTokens))(
    'DS-02: the stylesheet defines %s with the documented values',
    (name, { light, dark }) => {
      expect(stylesheet).toContain(`--${name}: light-dark(${light}, ${dark});`);
      expect(stylesheet).toContain(`--color-${name}: var(--${name});`);
    },
  );

  it('DS-02: components contain no raw colors', () => {
    const rawColor = /#[0-9a-f]{3,8}\b|\b(?:rgb|hsl|oklch)a?\(/i;
    const offenders = globSync('src/**/*.{tsx,css}')
      .map((file) => file.replaceAll('\\', '/'))
      .filter((file) => file !== 'src/app/globals.css' && !file.includes('.test.'))
      .filter((file) => rawColor.test(readFileSync(file, 'utf8')));

    expect(offenders).toEqual([]);
  });
});
