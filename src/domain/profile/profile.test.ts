import { describe, expect, it } from 'vitest';
import { profileSchema } from './profile';

const valid = {
  title: 'Senior software engineer',
  valueProposition: 'I design and ship reliable web products.',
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
});
