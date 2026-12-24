import type { ProjectBody } from '@/domain/project/parse-project-body';
import type { Project } from '@/domain/project/project';

interface CaseStudyProps {
  readonly project: Project;
  readonly body: ProjectBody;
  readonly previous?: Pick<Project, 'slug' | 'title'>;
  readonly next?: Pick<Project, 'slug' | 'title'>;
}

/** Full write-up of one project. */
export function CaseStudy(_props: CaseStudyProps): null {
  throw new Error('not implemented');
}
