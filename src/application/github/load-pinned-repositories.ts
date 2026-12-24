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

/** Curated pins for one locale, with optional GitHub data when it is available. */
export function loadPinnedRepositories(
  _repositories: readonly PinnedRepositoryInput[] | undefined,
  _locale: Locale,
  _stats: RepositoryStats,
): Promise<readonly LoadedPinnedRepository[]> {
  throw new Error('not implemented');
}
