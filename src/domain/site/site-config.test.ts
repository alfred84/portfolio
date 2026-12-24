import { describe, expect, it } from 'vitest';
import { siteConfigSchema } from './site-config';

const valid = {
  name: 'Ada Example',
  enabledLocales: ['en'],
  links: {
    github: 'https://github.com/example',
    linkedin: 'https://www.linkedin.com/in/example',
    email: 'ada@example.com',
    repository: 'https://github.com/example/portfolio',
  },
  availability: {
    status: 'open',
    remote: true,
    timeZone: 'America/Bogota',
    engagementTypes: ['full-time', 'contract'],
  },
};

const problemsOf = (value: unknown) =>
  siteConfigSchema.safeParse(value).error?.issues.map((issue) => issue.path.join('.')) ?? [];

describe('siteConfigSchema', () => {
  it('AV-01: accepts one complete configuration', () => {
    expect(siteConfigSchema.parse(valid)).toEqual(valid);
  });

  it.each([
    ['links.github', { ...valid, links: { ...valid.links, github: 'github.com/example' } }],
    ['links.email', { ...valid, links: { ...valid.links, email: 'not an email' } }],
    ['links.linkedin', { ...valid, links: { ...valid.links, linkedin: 'javascript:alert(1)' } }],
    ['name', { ...valid, name: '' }],
  ])('names the invalid field %s', (field, value) => {
    expect(problemsOf(value)).toEqual([field]);
  });

  it('accepts a marked placeholder where a fact is still missing', () => {
    const links = {
      ...valid.links,
      linkedin: 'TODO(me): LinkedIn profile URL',
      email: 'TODO(me): public email',
    };

    expect(problemsOf({ ...valid, links })).toEqual([]);
  });

  it('IN-11: rejects a configuration without English', () => {
    expect(problemsOf({ ...valid, enabledLocales: ['es'] })).toEqual(['enabledLocales']);
  });

  it('rejects an unknown field, which is usually a misspelled one', () => {
    expect(siteConfigSchema.safeParse({ ...valid, avalability: {} }).success).toBe(false);
  });

  it('GH-04: rejects a pinned repository without a Spanish description', () => {
    const pinnedRepositories = [
      {
        name: 'harbor',
        url: 'https://github.com/example/harbor',
        tech: ['TypeScript'],
        description: { en: 'Keeps local notes in the browser.' },
      },
    ];

    expect(problemsOf({ ...valid, pinnedRepositories }).join(' ')).toMatch(
      /pinnedRepositories.*description.*es|description\.es/,
    );
  });

  it('GH-08: rejects a pinned repository URL that is not an https GitHub address', () => {
    const pinnedRepositories = [
      {
        name: 'harbor',
        url: 'http://github.com/example/harbor',
        tech: ['TypeScript'],
        description: {
          en: 'Keeps local notes in the browser.',
          es: 'Guarda notas locales en el navegador.',
        },
      },
    ];

    expect(problemsOf({ ...valid, pinnedRepositories }).join(' ')).toMatch(/pinnedRepositories/);
  });
});
