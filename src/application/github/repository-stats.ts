/** Optional stars and language for one public repository. */
export interface RepositoryStatsSnapshot {
  readonly stars: number;
  readonly language: string | null;
}

/** Reads public GitHub data. The none adapter returns nothing. */
export interface RepositoryStats {
  read(owner: string, repo: string): Promise<RepositoryStatsSnapshot | undefined>;
}
