import { useTranslations } from 'next-intl';
import type { Availability } from '@/domain/availability/availability';
import { isPlaceholder } from '@/domain/content/placeholder';
import type { SiteConfig } from '@/domain/site/site-config';
import { Badge } from '@/shared/ui/badge';
import { Link } from '@/shared/ui/link';
import { AvailabilityDetail } from './availability-detail';

interface ContactLinksProps {
  readonly availability: Availability;
  readonly links: SiteConfig['links'];
  readonly now: Date;
}

interface ProfileLinkProps {
  readonly value: string;
  readonly href?: string;
  readonly children: string;
}

function ProfileLink({ value, href = value, children }: ProfileLinkProps) {
  if (isPlaceholder(value)) return <Badge>{value}</Badge>;
  return (
    <Link href={href} variant="plain">
      {children}
    </Link>
  );
}

export function ContactLinks({ availability, links, now }: ContactLinksProps) {
  const t = useTranslations('shell');

  return (
    <div className="space-y-6">
      <AvailabilityDetail availability={availability} now={now} />
      <ul className="flex flex-wrap items-start gap-x-5 gap-y-2">
        <li>
          <ProfileLink value={links.email} href={`mailto:${links.email}`}>
            {t('email')}
          </ProfileLink>
        </li>
        <li>
          <ProfileLink value={links.github}>GitHub</ProfileLink>
        </li>
        <li>
          <ProfileLink value={links.linkedin}>LinkedIn</ProfileLink>
        </li>
      </ul>
    </div>
  );
}
