import { describe, expect, it } from 'vitest';
import { yearsOfExperience } from './years-of-experience';

describe('yearsOfExperience', () => {
  it('AB-04: counts full years from the start year', () => {
    expect(yearsOfExperience(2018, new Date('2026-12-24T00:00:00Z'))).toBe(8);
  });

  it('AB-04: stays at zero in the start year', () => {
    expect(yearsOfExperience(2026, new Date('2026-03-01T00:00:00Z'))).toBe(0);
  });
});
