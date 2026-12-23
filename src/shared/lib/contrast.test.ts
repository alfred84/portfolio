import { describe, expect, it } from 'vitest';
import { contrastRatio } from './contrast';

describe('contrastRatio', () => {
  it('DS-01: is 21 for black on white, in either order', () => {
    expect(contrastRatio('#000000', '#ffffff')).toBeCloseTo(21, 5);
    expect(contrastRatio('#ffffff', '#000000')).toBeCloseTo(21, 5);
  });

  it('DS-01: is 1 for equal colors', () => {
    expect(contrastRatio('#0f766e', '#0f766e')).toBe(1);
  });

  it('DS-01: matches the WCAG reference value for a mid gray', () => {
    expect(contrastRatio('#767676', '#ffffff')).toBeCloseTo(4.54, 2);
  });

  it('DS-01: rejects anything that is not a six-digit hex color', () => {
    expect(() => contrastRatio('red', '#ffffff')).toThrow(/six-digit hex/);
  });
});
