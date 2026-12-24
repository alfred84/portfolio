import { describe, expect, it } from 'vitest';
import { approachSchema } from './approach';

const statement = { text: 'Domain rules stay independent of the framework.' };

const valid = {
  architecture: [statement, statement],
  quality: [statement, statement],
  methodology: [statement, statement],
  'security-accessibility': [statement, statement],
};

const problemsOf = (value: unknown) =>
  approachSchema.safeParse(value).error?.issues.map((issue) => issue.path.join('.')) ?? [];

describe('approachSchema', () => {
  it.each([2, 3, 4])('EA-02: accepts %s statements in a topic', (count) => {
    const architecture = Array.from({ length: count }, () => statement);
    expect(problemsOf({ ...valid, architecture })).toEqual([]);
  });

  it.each([1, 5])('EA-02: rejects %s statements in a topic', (count) => {
    const architecture = Array.from({ length: count }, () => statement);
    expect(problemsOf({ ...valid, architecture })).toEqual(['architecture']);
  });

  it('EA-02: rejects a statement longer than 160 characters', () => {
    expect(problemsOf({ ...valid, architecture: [{ text: 'A'.repeat(161) }, statement] })).toEqual([
      'architecture.0.text',
    ]);
  });

  it('EA-01: rejects a missing topic', () => {
    expect(
      problemsOf({
        architecture: valid.architecture,
        methodology: valid.methodology,
        'security-accessibility': valid['security-accessibility'],
      }),
    ).toEqual(['quality']);
  });
});
