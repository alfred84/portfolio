import { describe, expect, it } from 'vitest';
import { utcOffset } from './utc-offset';

describe('utcOffset', () => {
  it('AV-04: uses standard time in winter', () => {
    expect(utcOffset('America/New_York', new Date('2026-01-15T17:00:00Z'))).toBe('UTC-05:00');
  });

  it('AV-04: follows daylight saving time in summer', () => {
    expect(utcOffset('America/New_York', new Date('2026-07-15T16:00:00Z'))).toBe('UTC-04:00');
  });

  it('AV-04: names a zero offset', () => {
    expect(utcOffset('UTC', new Date('2026-01-15T00:00:00Z'))).toBe('UTC+00:00');
  });
});
