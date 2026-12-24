interface ThemedColor {
  readonly light: string;
  readonly dark: string;
}

/**
 * Color values of specs/design-system.md, for code that needs the numbers: the
 * contrast test and the design preview. Styles use the CSS variables with the
 * same names, and a test keeps both in sync.
 */
export const colorTokens = {
  bg: { light: '#ffffff', dark: '#0b1120' },
  surface: { light: '#f8fafc', dark: '#131c2e' },
  fg: { light: '#0f172a', dark: '#e6edf6' },
  'fg-muted': { light: '#475569', dark: '#a3b1c6' },
  control: { light: '#64748b', dark: '#7486a3' },
  border: { light: '#e2e8f0', dark: '#25324a' },
  accent: { light: '#0f766e', dark: '#5eead4' },
  'on-accent': { light: '#ffffff', dark: '#0b1120' },
  danger: { light: '#b91c1c', dark: '#fca5a5' },
} as const satisfies Record<string, ThemedColor>;

export type ColorToken = keyof typeof colorTokens;
