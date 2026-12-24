import type { Locale } from '@/domain/locale/locale';
import { parseProject, type Project } from '@/domain/project/project';
import { isVisible } from '@/domain/publishing/visibility';
import type { ContentRepository } from '../content/content-repository';

export interface ListProjectsOptions {
  readonly featuredOnly: boolean;
  readonly isProduction: boolean;
}

/** Visible projects of one locale, sorted by `order`. */
export async function listProjects(
  repository: ContentRepository,
  locale: Locale,
  { featuredOnly, isProduction }: ListProjectsOptions,
): Promise<readonly Project[]> {
  const documents = await repository.list('projects', locale);
  const projects = documents.map((document) => parseProject(document.data, document.file));

  return projects
    .filter((project) => isVisible(project, { isProduction }))
    .filter((project) => !featuredOnly || project.featured)
    .sort((left, right) => left.order - right.order);
}
