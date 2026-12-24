import { describe, expect, it } from 'vitest';
import { isVisible, publishableSchema } from './visibility';

describe('publishableSchema', () => {
  it('PB-01: requires an explicit draft boolean', () => {
    expect(publishableSchema.safeParse({ draft: false }).success).toBe(true);
    expect(publishableSchema.safeParse({}).success).toBe(false);
    expect(publishableSchema.safeParse({ draft: 'false' }).success).toBe(false);
  });
});

describe('isVisible', () => {
  it('PB-02: hides a draft in production', () => {
    expect(isVisible({ draft: true }, { isProduction: true })).toBe(false);
    expect(isVisible({ draft: false }, { isProduction: true })).toBe(true);
  });

  it('PB-03: shows a draft everywhere else', () => {
    expect(isVisible({ draft: true }, { isProduction: false })).toBe(true);
  });
});
