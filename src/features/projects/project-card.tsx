import type { Project } from '@/domain/project/project';

interface ProjectCardProps {
  readonly project: Project;
}

/** Summary of one project. The whole card leads to the case study. */
export function ProjectCard(_props: ProjectCardProps): null {
  throw new Error('not implemented');
}
