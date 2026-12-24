import { z } from 'zod';

export interface Project {
  readonly slug: string;
  readonly title: string;
  readonly draft: boolean;
  readonly confidentiality: 'public' | 'anonymized' | 'nda';
}

/** Frontmatter of one project file. */
export const projectSchema = z.never();

/** Parses a project and names the file when the content is invalid. */
export function parseProject(_data: unknown, _file: string): Project {
  throw new Error('not implemented');
}
