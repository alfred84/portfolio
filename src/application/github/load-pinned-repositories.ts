import { isPlaceholder } from '@/domain/content/placeholder';
import type { Locale } from '@/domain/locale/locale';
import type { RepositoryStats } from './repository-stats';

export interface PinnedRepositoryInput {
  readonly name: string;
  readonly url: string;
  readonly tech: readonly string[];
  readonly description: Readonly<Record<Locale, string>>;
}

export interface LoadedPinnedRepository {
  readonly name: string;
  readonly url: string;
  readonly tech: readonly string[];
  readonly description: string;
  readonly stars?: number;
  readonly language?: string;
}

const GITHUB_REPOSITORY = /^https:\/\/github\.com\/([^/]+)\/([^/]+?)\/?$/;

function repositoryPath(url: string): { owner: string; repo: string } | undefined {
  const match = GITHUB_REPOSITORY.exec(url);
  const owner = match?.[1];
  const repo = match?.[2];
  if (!owner || !repo) return undefined;
  return { owner, repo };
}

async function enrich(
  curated: LoadedPinnedRepository,
  stats: RepositoryStats,
): Promise<LoadedPinnedRepository> {
  if (isPlaceholder(curated.url) || isPlaceholder(curated.name)) return curated;

  const path = repositoryPath(curated.url);
  if (!path) return curated;

  try {
    const snapshot = await stats.read(path.owner, path.repo);
    if (!snapshot) return curated;

    return {
      ...curated,
      stars: snapshot.stars,
      ...(snapshot.language ? { language: snapshot.language } : {}),
    };
  } catch {
    return curated;
  }
}

/** Curated pins for one locale, with optional GitHub data when it is available. */
export async function loadPinnedRepositories(
  repositories: readonly PinnedRepositoryInput[] | undefined,
  locale: Locale,
  stats: RepositoryStats,
): Promise<readonly LoadedPinnedRepository[]> {
  if (!repositories) return [];

  return Promise.all(
    repositories.map((repository) =>
      enrich(
        {
          name: repository.name,
          url: repository.url,
          tech: repository.tech,
          description: repository.description[locale],
        },
        stats,
      ),
    ),
  );
}
