import { useTranslations } from 'next-intl';
import { yearsOfExperience } from '@/domain/profile/years-of-experience';
import { isPlaceholder } from '@/domain/content/placeholder';
import type { Certification } from '@/domain/profile/profile';
import { Badge } from '@/shared/ui/badge';
import { Heading } from '@/shared/ui/heading';
import { Link } from '@/shared/ui/link';

interface AboutProps {
  readonly paragraphs: readonly string[];
  readonly startYear: number | string;
  readonly certifications: readonly Certification[];
  readonly now: Date;
}

export function About({ paragraphs, startYear, certifications, now }: AboutProps) {
  const t = useTranslations('about');
  const years = typeof startYear === 'number' ? yearsOfExperience(startYear, now) : undefined;

  return (
    <div className="space-y-6">
      {typeof startYear === 'number' && years !== undefined ? (
        <p>{t('experience', { years })}</p>
      ) : (
        <Badge>{startYear}</Badge>
      )}
      <div className="space-y-4">
        {paragraphs.map((paragraph) => (
          <p key={paragraph} className="max-w-prose text-fg-muted">
            {isPlaceholder(paragraph) ? <Badge>{paragraph}</Badge> : paragraph}
          </p>
        ))}
      </div>
      {certifications.length > 0 ? (
        <div>
          <Heading level={3}>{t('certifications')}</Heading>
          <ul className="mt-4 space-y-3">
            {certifications.map((certification) => (
              <li key={`${certification.name}-${certification.year}`}>
                <p>{certification.name}</p>
                <p className="text-fg-muted">{certification.issuer}</p>
                <p className="text-fg-muted">{certification.year}</p>
                {certification.url ? (
                  <Link href={certification.url}>{t('verify', { name: certification.name })}</Link>
                ) : null}
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
