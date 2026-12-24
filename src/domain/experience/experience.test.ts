import { describe, expect, it } from 'vitest';
import { experienceSchema, sortRoles, type Role } from './experience';

const current: Role = {
  title: 'Staff engineer',
  confidential: false,
  company: 'Public Co',
  start: '2024-03',
  end: null,
  location: 'Remote',
  remote: true,
  highlights: ['Led the rewrite.', 'Cut the release cycle.'],
};

const recent: Role = {
  title: 'Senior engineer',
  confidential: false,
  company: 'Older Co',
  start: '2021-01',
  end: '2024-02',
  location: 'Madrid',
  remote: false,
  highlights: ['Shipped the billing service.', 'Mentored two engineers.'],
};

const earlier: Role = {
  ...recent,
  title: 'Engineer',
  start: '2018-06',
  end: '2020-12',
};

const problemsOf = (value: unknown) =>
  experienceSchema.safeParse(value).error?.issues.map((issue) => issue.path.join('.')) ?? [];

describe('experienceSchema', () => {
  it('EX-03: accepts two or three impact bullets', () => {
    expect(problemsOf({ roles: [current] })).toEqual([]);
    expect(
      problemsOf({
        roles: [{ ...current, highlights: [...current.highlights, 'Hired juniors.'] }],
      }),
    ).toEqual([]);
  });

  it.each([1, 4])('EX-03: rejects %s impact bullets', (count) => {
    const highlights = Array.from({ length: count }, (_, index) => `Impact ${index + 1}.`);
    expect(problemsOf({ roles: [{ ...current, highlights }] })).toEqual(['roles.0.highlights']);
  });

  it('EX-04: rejects a company name on a confidential role', () => {
    expect(
      problemsOf({
        roles: [
          {
            ...current,
            confidential: true,
            company: 'Secret Client',
            description: 'A regulated payments platform',
          },
        ],
      }),
    ).toEqual(['roles.0.company']);
  });

  it('EX-04: accepts a confidential role with a neutral description and no company', () => {
    expect(
      problemsOf({
        roles: [
          {
            title: current.title,
            confidential: true,
            description: 'A regulated payments platform',
            start: current.start,
            end: current.end,
            location: current.location,
            remote: current.remote,
            highlights: current.highlights,
          },
        ],
      }),
    ).toEqual([]);
  });

  it('EX-04: a confidential role needs a neutral description', () => {
    expect(
      problemsOf({
        roles: [
          {
            title: current.title,
            confidential: true,
            start: current.start,
            end: current.end,
            remote: current.remote,
            highlights: current.highlights,
          },
        ],
      }),
    ).toEqual(['roles.0.description']);
  });

  it('EX-02: a public role needs a company name', () => {
    expect(
      problemsOf({
        roles: [
          {
            title: current.title,
            confidential: false,
            start: current.start,
            end: current.end,
            remote: current.remote,
            highlights: current.highlights,
          },
        ],
      }),
    ).toEqual(['roles.0.company']);
  });

  it('rejects an end date before the start date', () => {
    expect(problemsOf({ roles: [{ ...recent, start: '2024-02', end: '2021-01' }] })).toEqual([
      'roles.0.end',
    ]);
  });
});

describe('sortRoles', () => {
  it('EX-01: puts the current role first, then past roles newest first', () => {
    expect(sortRoles([earlier, recent, current]).map(({ title }) => title)).toEqual([
      'Staff engineer',
      'Senior engineer',
      'Engineer',
    ]);
  });
});
