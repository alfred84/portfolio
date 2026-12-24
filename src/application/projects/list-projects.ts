import type { Locale } from '@/domain/locale/locale';
import type { Project } from '@/domain/project/project';
import type { ContentRepository } from '../content/content-repository';

export interface ListProjectsOptions {
  readonly featuredOnly: boolean;
  readonly isProduction: boolean;
}

/** Visible projects of one locale, sorted by `order`. */
export function listProjects(
  _repository: ContentRepository,
  _locale: Locale,
  _options: ListProjectsOptions,
): Promise<readonly Project[]> {
  throw new Error('not implemented');
}
