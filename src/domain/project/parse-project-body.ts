export interface ProjectBody {
  readonly challenge?: string;
  readonly solution?: string;
  readonly architecture?: string;
}

/** Splits the MDX body into Challenge, Solution and Architecture. */
export function parseProjectBody(_body: string): ProjectBody {
  throw new Error('not implemented');
}
