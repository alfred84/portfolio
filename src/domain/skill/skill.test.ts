import { describe, expect, it } from 'vitest';
import { skillsSchema } from './skill';

const valid = {
  frontend: [{ name: 'TypeScript', context: 'Application code and tests' }],
};

const problemsOf = (value: unknown) =>
  skillsSchema.safeParse(value).error?.issues.map((issue) => issue.path.join('.')) ?? [];

describe('skillsSchema', () => {
  it('SK-02: accepts a skill with a name and a short context', () => {
    expect(problemsOf(valid)).toEqual([]);
  });

  it('SK-02: rejects a context longer than 100 characters', () => {
    expect(problemsOf({ frontend: [{ name: 'TypeScript', context: 'A'.repeat(101) }] })).toEqual([
      'frontend.0.context',
    ]);
  });

  it('SK-03: rejects a level field', () => {
    expect(problemsOf({ frontend: [{ name: 'TypeScript', level: 5 }] })).toEqual(['frontend.0']);
  });

  it('SK-02: accepts a marked placeholder as the skill name', () => {
    expect(problemsOf({ frontend: [{ name: 'TODO(me): frontend skill' }] })).toEqual([]);
  });

  it('SK-04: accepts project slugs on a skill', () => {
    expect(
      problemsOf({
        frontend: [{ name: 'TypeScript', projects: ['offline-notes'] }],
      }),
    ).toEqual([]);
  });
});
