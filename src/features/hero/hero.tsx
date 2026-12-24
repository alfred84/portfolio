import { useTranslations } from 'next-intl';
import type { Availability } from '@/domain/availability/availability';
import { AvailabilityBadge } from '@/shared/ui/availability-badge';
import { Container } from '@/shared/ui/container';
import { Heading } from '@/shared/ui/heading';
import { Link } from '@/shared/ui/link';

interface HeroProps {
  readonly name: string;
  readonly title: string;
  readonly valueProposition: string;
  readonly status: Availability['status'];
  readonly github: string;
  readonly linkedin: string;
  readonly resumeHref?: string;
}

export function Hero({
  name,
  title,
  valueProposition,
  status,
  github,
  linkedin,
  resumeHref,
}: HeroProps) {
  const t = useTranslations('hero');

  return (
    <Container className="py-section">
      <AvailabilityBadge status={status} />
      <Heading level={1} className="mt-4">
        {name}
      </Heading>
      <p className="mt-3 text-h3">{title}</p>
      <p className="mt-3 max-w-prose text-fg-muted">{valueProposition}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/#projects" variant="primary">
          {t('viewProjects')}
        </Link>
        {resumeHref ? (
          <Link href={resumeHref} variant="secondary" download>
            {t('downloadResume')}
          </Link>
        ) : null}
        <Link href="/#contact" variant="secondary">
          {t('contact')}
        </Link>
      </div>
      <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
        <li>
          <Link href={github} variant="plain">
            GitHub
          </Link>
        </li>
        <li>
          <Link href={linkedin} variant="plain">
            LinkedIn
          </Link>
        </li>
      </ul>
    </Container>
  );
}
