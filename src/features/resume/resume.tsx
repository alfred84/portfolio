import { useLocale, useTranslations } from 'next-intl';
import { isPlaceholder } from '@/domain/content/placeholder';
import { sortRoles, type Role } from '@/domain/experience/experience';
import type { Certification } from '@/domain/profile/profile';
import { formatFileSize } from '@/domain/resume/file-size';
import type { LinkedSkills } from '@/application/skill/link-skill-projects';
import { SKILL_CATEGORIES } from '@/domain/skill/skill';
import { Badge } from '@/shared/ui/badge';
import { Container } from '@/shared/ui/container';
import { Heading } from '@/shared/ui/heading';
import { Link } from '@/shared/ui/link';

export interface ResumeDownload {
  readonly href: string;
  readonly fileName: string;
  readonly language: 'en' | 'es';
  readonly sizeBytes: number;
}

interface ResumeProps {
  readonly name: string;
  readonly title: string;
  readonly summary: readonly string[];
  readonly roles: readonly Role[];
  readonly skills: LinkedSkills;
  readonly certifications: readonly Certification[];
  readonly download?: ResumeDownload;
}

function Text({ value }: { readonly value: string }) {
  return isPlaceholder(value) ? <Badge>{value}</Badge> : value;
}

function formatMonth(value: string, locale: string): string {
  if (isPlaceholder(value)) return value;
  const [year, month] = value.split('-').map(Number);
  return new Intl.DateTimeFormat(locale, {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(Date.UTC(year ?? 0, (month ?? 1) - 1, 1)));
}

export function Resume({
  name,
  title,
  summary,
  roles,
  skills,
  certifications,
  download,
}: ResumeProps) {
  const t = useTranslations('resume');
  const experience = useTranslations('experience');
  const skillLabels = useTranslations('skills');
  const about = useTranslations('about');
  const locale = useLocale();

  return (
    <Container className="space-y-10 py-section">
      <div>
        <Heading level={1}>{name}</Heading>
        <p className="mt-3 text-h3">
          <Text value={title} />
        </p>
        {download ? (
          <p className="mt-6 print:hidden">
            <a href={download.href} download={download.fileName} className="text-accent underline">
              {t('download', {
                language: t(`language.${download.language}`),
                size: formatFileSize(download.sizeBytes),
              })}
            </a>
          </p>
        ) : null}
      </div>
      <section>
        <Heading level={2}>{t('summary')}</Heading>
        <div className="mt-4 space-y-4">
          {summary.map((paragraph) => (
            <p key={paragraph} className="max-w-prose text-fg-muted">
              <Text value={paragraph} />
            </p>
          ))}
        </div>
      </section>
      <section>
        <Heading level={2}>{t('experience')}</Heading>
        <ol aria-label={experience('timeline')} className="mt-4 space-y-6">
          {sortRoles(roles).map((role) => (
            <li key={`${role.title}-${role.start}`}>
              <Heading level={3}>{role.title}</Heading>
              <p className="mt-1">
                <Text value={role.confidential ? (role.description ?? '') : (role.company ?? '')} />
              </p>
              <p className="mt-1 text-small text-fg-muted">
                {isPlaceholder(role.start) ? (
                  <Badge>{role.start}</Badge>
                ) : (
                  <time dateTime={role.start}>{formatMonth(role.start, locale)}</time>
                )}
                {' – '}
                {role.end ? (
                  isPlaceholder(role.end) ? (
                    <Badge>{role.end}</Badge>
                  ) : (
                    <time dateTime={role.end}>{formatMonth(role.end, locale)}</time>
                  )
                ) : (
                  experience('present')
                )}
              </p>
              <ul className="mt-3 list-disc space-y-1 pl-5">
                {role.highlights.map((highlight) => (
                  <li key={highlight}>
                    <Text value={highlight} />
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>
      <section>
        <Heading level={2}>{t('skills')}</Heading>
        <div className="mt-4 space-y-6">
          {SKILL_CATEGORIES.flatMap((category) => {
            const items = skills[category] ?? [];
            if (items.length === 0) return [];
            return [
              <section key={category}>
                <Heading level={3}>{skillLabels(category)}</Heading>
                <ul className="mt-3 space-y-2">
                  {items.map((skill) => (
                    <li key={skill.name}>
                      <Text value={skill.name} />
                      {skill.context ? (
                        <p className="text-fg-muted">
                          <Text value={skill.context} />
                        </p>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </section>,
            ];
          })}
        </div>
      </section>
      {certifications.length > 0 ? (
        <section>
          <Heading level={2}>{about('certifications')}</Heading>
          <ul className="mt-4 space-y-3">
            {certifications.map((certification) => (
              <li key={`${certification.name}-${certification.year}`}>
                <p>
                  <Text value={certification.name} />
                </p>
                <p className="text-fg-muted">
                  <Text value={certification.issuer} />
                </p>
                <p className="text-fg-muted">{certification.year}</p>
                {certification.url ? (
                  <Link href={certification.url}>
                    {about('verify', { name: certification.name })}
                  </Link>
                ) : null}
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </Container>
  );
}
