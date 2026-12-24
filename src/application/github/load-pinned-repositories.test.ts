import { describe, expect, it } from 'vitest';
import { loadPinnedRepositories, type PinnedRepositoryInput } from './load-pinned-repositories';
import type { RepositoryStats } from './repository-stats';

const harbor: PinnedRepositoryInput = {
  name: 'harbor',
  url: 'https://github.com/example/harbor',
  tech: ['TypeScript'],
  description: {
    en: 'Keeps local notes in the browser.',
    es: 'Guarda notas locales en el navegador.',
  },
};

const stats = (read: RepositoryStats['read']): RepositoryStats => ({ read });

describe('loadPinnedRepositories', () => {
  it('GH-05: adds stars and the primary language from GitHub data', async () => {
    const loaded = await loadPinnedRepositories(
      [harbor],
      'en',
      stats(() => Promise.resolve({ stars: 12, language: 'TypeScript' })),
    );

    expect(loaded).toEqual([
      {
        name: 'harbor',
        url: harbor.url,
        tech: ['TypeScript'],
        description: 'Keeps local notes in the browser.',
        stars: 12,
        language: 'TypeScript',
      },
    ]);
  });

  it('GH-05, GH-06: keeps the curated fields when GitHub data cannot be read', async () => {
    const loaded = await loadPinnedRepositories(
      [harbor],
      'en',
      stats(() => Promise.reject(new Error('offline'))),
    );

    expect(loaded).toEqual([
      {
        name: 'harbor',
        url: harbor.url,
        tech: ['TypeScript'],
        description: 'Keeps local notes in the browser.',
      },
    ]);
  });

  it('GH-06: works when the stats adapter returns nothing', async () => {
    const loaded = await loadPinnedRepositories(
      [harbor],
      'es',
      stats(() => Promise.resolve(undefined)),
    );

    expect(loaded).toEqual([
      {
        name: 'harbor',
        url: harbor.url,
        tech: ['TypeScript'],
        description: 'Guarda notas locales en el navegador.',
      },
    ]);
  });

  it('GH-03: does not ask GitHub for a placeholder repository', async () => {
    let calls = 0;
    const loaded = await loadPinnedRepositories(
      [
        {
          name: 'TODO(me): repository name',
          url: 'TODO(me): repository URL',
          tech: ['TODO(me): technology'],
          description: {
            en: 'TODO(me): what this repository does',
            es: 'TODO(me): qué hace este repositorio',
          },
        },
      ],
      'en',
      stats(() => {
        calls += 1;
        return Promise.resolve({ stars: 1, language: 'Go' });
      }),
    );

    expect(calls).toBe(0);
    expect(loaded[0]?.name).toBe('TODO(me): repository name');
    expect(loaded[0]?.stars).toBeUndefined();
  });

  it('GH-06: returns an empty list when no repositories are configured', async () => {
    await expect(
      loadPinnedRepositories(
        undefined,
        'en',
        stats(() => Promise.resolve({ stars: 1, language: 'Go' })),
      ),
    ).resolves.toEqual([]);
  });

  it('GH-06: skips GitHub data when the URL is not a repository address', async () => {
    let calls = 0;
    const loaded = await loadPinnedRepositories(
      [{ ...harbor, url: 'https://example.com/harbor' }],
      'en',
      stats(() => {
        calls += 1;
        return Promise.resolve({ stars: 1, language: 'Go' });
      }),
    );

    expect(calls).toBe(0);
    expect(loaded[0]?.stars).toBeUndefined();
  });

  it('GH-07: reads GitHub data only through the stats port', async () => {
    const seen: string[] = [];
    await loadPinnedRepositories(
      [harbor],
      'en',
      stats((owner, repo) => {
        seen.push(`${owner}/${repo}`);
        return Promise.resolve({ stars: 3, language: null });
      }),
    );

    expect(seen).toEqual(['example/harbor']);
  });
});
