interface PinnedRepositoriesProps {
  readonly repositories: readonly {
    readonly name: string;
    readonly url: string;
    readonly tech: readonly string[];
    readonly description: string;
    readonly stars?: number;
    readonly language?: string;
  }[];
}

/** Curated public repositories. Optional GitHub data is already resolved. */
export function PinnedRepositories(_props: PinnedRepositoriesProps): null {
  throw new Error('not implemented');
}
