import type {
  RepositoryStats,
  RepositoryStatsSnapshot,
} from '@/application/github/repository-stats';

interface GitHubRepositoryStatsOptions {
  readonly token?: string;
  readonly fetch?: typeof fetch;
}

function snapshotOf(value: unknown): RepositoryStatsSnapshot | undefined {
  if (typeof value !== 'object' || value === null) return undefined;
  if (!('stargazers_count' in value) || typeof value.stargazers_count !== 'number')
    return undefined;

  const language =
    'language' in value && typeof value.language === 'string' ? value.language : null;
  return { stars: value.stargazers_count, language };
}

/** Reads stars and the primary language from the public GitHub API. */
export function createGitHubRepositoryStats({
  token,
  fetch: fetchImpl = fetch,
}: GitHubRepositoryStatsOptions = {}): RepositoryStats {
  return {
    async read(owner, repo) {
      const headers: Record<string, string> = {
        Accept: 'application/vnd.github+json',
        'User-Agent': 'portfolio',
      };
      if (token) headers.Authorization = `Bearer ${token}`;

      const response = await fetchImpl(`https://api.github.com/repos/${owner}/${repo}`, {
        headers,
      });
      if (!response.ok) return undefined;

      return snapshotOf(await response.json());
    },
  };
}
