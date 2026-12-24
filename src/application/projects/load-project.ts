import type { Locale } from '@/domain/locale/locale';
import { parseProjectBody, type ProjectBody } from '@/domain/project/parse-project-body';
import { parseProject, type Project } from '@/domain/project/project';
import { isVisible } from '@/domain/publishing/visibility';
import type { ContentRepository } from '../content/content-repository';

export interface LoadedProject {
  readonly project: Project;
  readonly body: ProjectBody;
  readonly previous?: Pick<Project, 'slug' | 'title'>;
  readonly next?: Pick<Project, 'slug' | 'title'>;
}

function neighbor(project: Project | undefined): Pick<Project, 'slug' | 'title'> | undefined {
  return project ? { slug: project.slug, title: project.title } : undefined;
}

/** One visible project, with neighbors from the same ordered list. */
export async function loadProject(
  repository: ContentRepository,
  locale: Locale,
  slug: string,
  options: { readonly isProduction: boolean },
): Promise<LoadedProject | undefined> {
  const documents = await repository.list('projects', locale);
  const visible = documents
    .map((document) => ({
      project: parseProject(document.data, document.file),
      body: document.body,
    }))
    .filter(({ project }) => isVisible(project, options))
    .sort((left, right) => left.project.order - right.project.order);

  const current = visible.find(({ project }) => project.slug === slug);
  if (!current) return undefined;

  const index = visible.indexOf(current);

  return {
    project: current.project,
    body: parseProjectBody(current.body),
    previous: neighbor(visible[index - 1]?.project),
    next: neighbor(visible[index + 1]?.project),
  };
}
