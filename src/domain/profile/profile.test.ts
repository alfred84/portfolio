import { describe, expect, it } from 'vitest';
import { profileSchema } from './profile';

const valid = {
  title: 'Senior software engineer',
  valueProposition: 'I design and ship reliable web products.',
  about: [
    'I build web products with a focus on maintainable architecture.',
    'I work closely with product and design to keep delivery predictable.',
  ],
  startYear: 2018,
  certifications: [],
};

const problemsOf = (value: unknown) =>
  profileSchema.safeParse(value).error?.issues.map((issue) => issue.path.join('.')) ?? [];

describe('profileSchema', () => {
  it('HR-05: accepts a value proposition of 140 characters', () => {
    const valueProposition = 'A'.repeat(140);
    expect(problemsOf({ ...valid, valueProposition })).toEqual([]);
  });

  it('HR-05: rejects a value proposition longer than 140 characters', () => {
    const valueProposition = 'A'.repeat(141);
    expect(problemsOf({ ...valid, valueProposition })).toEqual(['valueProposition']);
  });

  it('HR-05: accepts a marked placeholder as the value proposition', () => {
    expect(
      problemsOf({ ...valid, valueProposition: 'TODO(me): one-line value proposition' }),
    ).toEqual([]);
  });

  it('HR-01: rejects a missing title', () => {
    expect(problemsOf({ valueProposition: valid.valueProposition })).toEqual(['title']);
  });

  it.each([2, 3, 4])('AB-01: accepts %s about paragraphs', (count) => {
    const about = Array.from({ length: count }, (_, index) => `Paragraph ${index + 1}.`);
    expect(problemsOf({ ...valid, about })).toEqual([]);
  });

  it.each([1, 5])('AB-01: rejects %s about paragraphs', (count) => {
    const about = Array.from({ length: count }, (_, index) => `Paragraph ${index + 1}.`);
    expect(problemsOf({ ...valid, about })).toEqual(['about']);
  });

  it('AB-04: accepts a marked placeholder as the start year', () => {
    expect(
      problemsOf({ ...valid, startYear: 'TODO(me): year professional experience started' }),
    ).toEqual([]);
  });

  it('AB-02: accepts a certification without a verification URL', () => {
    expect(
      problemsOf({
        ...valid,
        certifications: [{ name: 'Plain certification', issuer: 'Example issuer', year: 2023 }],
      }),
    ).toEqual([]);
  });
});
