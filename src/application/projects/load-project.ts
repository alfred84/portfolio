import type { Locale } from '@/domain/locale/locale';
import type { ProjectBody } from '@/domain/project/parse-project-body';
import type { Project } from '@/domain/project/project';
import type { ContentRepository } from '../content/content-repository';

export interface LoadedProject {
  readonly project: Project;
  readonly body: ProjectBody;
  readonly previous?: Pick<Project, 'slug' | 'title'>;
  readonly next?: Pick<Project, 'slug' | 'title'>;
}

/** One visible project, with neighbors from the same ordered list. */
export function loadProject(
  _repository: ContentRepository,
  _locale: Locale,
  _slug: string,
  _options: { readonly isProduction: boolean },
): Promise<LoadedProject | undefined> {
  throw new Error('not implemented');
}
