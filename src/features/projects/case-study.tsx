import { useTranslations } from 'next-intl';
import type { ReactNode } from 'react';
import { isPlaceholder } from '@/domain/content/placeholder';
import type { ProjectBody } from '@/domain/project/parse-project-body';
import type { Project } from '@/domain/project/project';
import { Badge } from '@/shared/ui/badge';
import { Container } from '@/shared/ui/container';
import { Heading } from '@/shared/ui/heading';
import { Link } from '@/shared/ui/link';
import { Diagram } from './diagram';
import { ProjectMedia } from './project-media';
import { TableOfContents, type TocItem } from './table-of-contents';

interface CaseStudyProps {
  readonly project: Project;
  readonly body: ProjectBody;
  readonly previous?: Pick<Project, 'slug' | 'title'>;
  readonly next?: Pick<Project, 'slug' | 'title'>;
  readonly availableMedia?: readonly string[];
  readonly availableDiagram?: boolean;
}

function Fact({ value }: { readonly value: string }) {
  return isPlaceholder(value) ? <Badge>{value}</Badge> : value;
}

function Paragraphs({ text }: { readonly text: string }) {
  return text.split(/\n{2,}/).map((paragraph) => (
    <p key={paragraph}>
      <Fact value={paragraph} />
    </p>
  ));
}

function Section({
  id,
  title,
  children,
}: {
  readonly id: string;
  readonly title: string;
  readonly children: ReactNode;
}) {
  return (
    <section className="space-y-3">
      <Heading level={2} id={id}>
        {title}
      </Heading>
      {children}
    </section>
  );
}

/** Full write-up of one project. */
export function CaseStudy({
  project,
  body,
  previous,
  next,
  availableMedia,
  availableDiagram = true,
}: CaseStudyProps) {
  const t = useTranslations('projects');
  const screenshots = project.media ?? [];
  const contents: TocItem[] = [
    { id: 'overview', label: t('sections.overview') },
    { id: 'role', label: t('sections.role') },
    ...(body.challenge ? [{ id: 'challenge', label: t('sections.challenge') }] : []),
    ...(body.solution ? [{ id: 'solution', label: t('sections.solution') }] : []),
    ...(body.architecture ? [{ id: 'architecture', label: t('sections.architecture') }] : []),
    { id: 'tech-stack', label: t('sections.techStack') },
    { id: 'key-features', label: t('sections.keyFeatures') },
    { id: 'results', label: t('sections.results') },
    ...(screenshots.length > 0 ? [{ id: 'screenshots', label: t('sections.screenshots') }] : []),
  ];

  return (
    <Container className="py-section">
      <div className="lg:grid lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-10">
        <TableOfContents items={contents} label={t('contents')} />
        <article className="max-w-text space-y-8">
          {project.draft ? <Badge tone="accent">{t('draft')}</Badge> : null}
          <Heading level={1}>
            <Fact value={project.title} />
          </Heading>
          {project.confidentiality !== 'public' ? (
            <p>{t(`confidential.${project.confidentiality}`)}</p>
          ) : null}
          <Section id="overview" title={t('sections.overview')}>
            <p>
              <Fact value={project.overview} />
            </p>
          </Section>
          <Section id="role" title={t('sections.role')}>
            <p>
              <Fact value={project.role} />
            </p>
          </Section>
          {body.challenge ? (
            <Section id="challenge" title={t('sections.challenge')}>
              <Paragraphs text={body.challenge} />
            </Section>
          ) : null}
          {body.solution ? (
            <Section id="solution" title={t('sections.solution')}>
              <Paragraphs text={body.solution} />
            </Section>
          ) : null}
          {body.architecture || project.diagram ? (
            <Section id="architecture" title={t('sections.architecture')}>
              {body.architecture ? <Paragraphs text={body.architecture} /> : null}
              {project.diagram ? (
                <Diagram
                  diagram={project.diagram}
                  available={availableDiagram}
                  missingLabel={t('diagramPending')}
                />
              ) : null}
            </Section>
          ) : null}
          <Section id="tech-stack" title={t('sections.techStack')}>
            {project.techStack.map((group) => (
              <div key={group.category} className="space-y-2">
                <p>
                  <Fact value={group.category} />
                </p>
                <ul className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li key={item}>
                      <Badge>{item}</Badge>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </Section>
          <Section id="key-features" title={t('sections.keyFeatures')}>
            <ul className="list-disc space-y-2 pl-5">
              {project.keyFeatures.map((feature) => (
                <li key={feature}>
                  <Fact value={feature} />
                </li>
              ))}
            </ul>
          </Section>
          <Section id="results" title={t('sections.results')}>
            <ul className="space-y-3">
              {project.results.map((result) => (
                <li key={result.statement}>
                  <Fact value={result.statement} />
                  {result.metric ? (
                    <>
                      {' '}
                      <Fact value={result.metric} />
                    </>
                  ) : null}
                </li>
              ))}
            </ul>
          </Section>
          {screenshots.length > 0 ? (
            <Section id="screenshots" title={t('sections.screenshots')}>
              {screenshots.map((item) => (
                <ProjectMedia
                  key={item.src}
                  src={item.src}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  caption={item.caption}
                  missingLabel={t('screenshotPending')}
                  available={
                    availableMedia ? availableMedia.includes(item.src) : !isPlaceholder(item.src)
                  }
                />
              ))}
            </Section>
          ) : null}
          <nav aria-label={t('neighbors')} className="flex flex-wrap gap-4">
            {previous ? (
              <Link href={`/projects/${previous.slug}`}>
                {t('previous', { title: previous.title })}
              </Link>
            ) : null}
            {next ? (
              <Link href={`/projects/${next.slug}`}>{t('next', { title: next.title })}</Link>
            ) : null}
            <Link href="/#contact">{t('contact')}</Link>
          </nav>
        </article>
      </div>
    </Container>
  );
}
