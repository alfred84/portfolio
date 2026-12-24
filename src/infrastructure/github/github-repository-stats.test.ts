import { describe, expect, it, vi } from 'vitest';
import { createGitHubRepositoryStats } from './github-repository-stats';
import { noRepositoryStats } from './no-repository-stats';

describe('createGitHubRepositoryStats', () => {
  it('GH-05: reads stars and language from the GitHub API', async () => {
    const fetchImpl = vi.fn<typeof fetch>(() =>
      Promise.resolve(
        new Response(JSON.stringify({ stargazers_count: 12, language: 'TypeScript' }), {
          status: 200,
        }),
      ),
    );
    const stats = createGitHubRepositoryStats({ token: 'secret', fetch: fetchImpl });

    await expect(stats.read('example', 'harbor')).resolves.toEqual({
      stars: 12,
      language: 'TypeScript',
    });
    const [url, init] = fetchImpl.mock.calls[0] ?? [];
    expect(url).toBe('https://api.github.com/repos/example/harbor');
    expect(init).toMatchObject({ headers: { Authorization: 'Bearer secret' } });
  });

  it('GH-06: returns nothing when GitHub responds with an error', async () => {
    const stats = createGitHubRepositoryStats({
      fetch: () => Promise.resolve(new Response('nope', { status: 503 })),
    });

    await expect(stats.read('example', 'harbor')).resolves.toBeUndefined();
  });

  it('GH-06: returns nothing when the payload is not repository data', async () => {
    const stats = createGitHubRepositoryStats({
      fetch: () =>
        Promise.resolve(new Response(JSON.stringify({ message: 'Not Found' }), { status: 200 })),
    });

    await expect(stats.read('example', 'harbor')).resolves.toBeUndefined();
  });

  it('GH-06: returns nothing when the payload is not an object', async () => {
    const stats = createGitHubRepositoryStats({
      fetch: () => Promise.resolve(new Response(JSON.stringify(null), { status: 200 })),
    });

    await expect(stats.read('example', 'harbor')).resolves.toBeUndefined();
  });

  it('GH-05: omits a missing primary language', async () => {
    const stats = createGitHubRepositoryStats({
      fetch: () =>
        Promise.resolve(
          new Response(JSON.stringify({ stargazers_count: 4, language: null }), { status: 200 }),
        ),
    });

    await expect(stats.read('example', 'harbor')).resolves.toEqual({ stars: 4, language: null });
  });
});

describe('noRepositoryStats', () => {
  it('GH-06: returns nothing', async () => {
    await expect(noRepositoryStats.read('example', 'harbor')).resolves.toBeUndefined();
  });
});
