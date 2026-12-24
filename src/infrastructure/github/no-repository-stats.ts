import type { RepositoryStats } from '@/application/github/repository-stats';

/** Fallback adapter: the curated list renders without GitHub data. */
export const noRepositoryStats: RepositoryStats = {
  read: () => Promise.resolve(undefined),
};
