import type { Project } from '@/domain/project/project';
import { Link } from '@/shared/ui/link';
import { ProjectCard } from './project-card';

interface ProjectListProps {
  readonly projects: readonly Project[];
  readonly empty: string;
  readonly allLabel: string;
  readonly showAllLink?: boolean;
  readonly headingLevel?: 2 | 3;
}

/** Cards of the given projects, or a short empty message. */
export function ProjectList({
  projects,
  empty,
  allLabel,
  showAllLink = false,
  headingLevel = 3,
}: ProjectListProps) {
  return (
    <div className="space-y-8">
      {projects.length === 0 ? (
        <p className="text-fg-muted">{empty}</p>
      ) : (
        <ul className="grid gap-4 md:grid-cols-2">
          {projects.map((project) => (
            <li key={project.slug}>
              <ProjectCard project={project} headingLevel={headingLevel} />
            </li>
          ))}
        </ul>
      )}
      {showAllLink || projects.length === 0 ? (
        <p>
          <Link href="/projects">{allLabel}</Link>
        </p>
      ) : null}
    </div>
  );
}
