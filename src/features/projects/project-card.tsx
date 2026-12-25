import { useTranslations } from 'next-intl';
import { isPlaceholder } from '@/domain/content/placeholder';
import type { Project } from '@/domain/project/project';
import { Badge } from '@/shared/ui/badge';
import { Card } from '@/shared/ui/card';
import { Heading } from '@/shared/ui/heading';
import { Link } from '@/shared/ui/link';

interface ProjectCardProps {
  readonly project: Project;
  /** Home already has a section heading, so cards default to level 3. */
  readonly headingLevel?: 2 | 3;
}

function Fact({ value }: { readonly value: string }) {
  return isPlaceholder(value) ? <Badge>{value}</Badge> : value;
}

function technologiesOf(project: Project): string[] {
  return project.techStack.flatMap((group) => group.items).slice(0, 5);
}

/** Summary of one project. The whole card leads to the case study. */
export function ProjectCard({ project, headingLevel = 3 }: ProjectCardProps) {
  const t = useTranslations('projects');
  const result = project.results[0];

  return (
    <Card as="article" className="card-lift relative space-y-3">
      {project.draft ? <Badge tone="accent">{t('draft')}</Badge> : null}
      <Heading level={headingLevel}>
        <Link
          href={`/projects/${project.slug}`}
          variant="plain"
          className="after:absolute after:inset-0"
        >
          <Fact value={project.title} />
        </Link>
      </Heading>
      <p>
        <Fact value={project.role} />
      </p>
      <p>
        <Fact value={project.overview} />
      </p>
      <ul className="flex flex-wrap gap-2">
        {technologiesOf(project).map((item) => (
          <li key={item}>
            <Badge>{item}</Badge>
          </li>
        ))}
      </ul>
      {result ? (
        <p>
          <Fact value={result.statement} />
          {result.metric ? (
            <>
              {' '}
              <Fact value={result.metric} />
            </>
          ) : null}
        </p>
      ) : null}
    </Card>
  );
}
