import { useTranslations } from 'next-intl';
import { isPlaceholder } from '@/domain/content/placeholder';
import type { Locale } from '@/domain/locale/locale';
import type { SiteConfig } from '@/domain/site/site-config';
import { Badge } from '@/shared/ui/badge';
import { Container } from '@/shared/ui/container';
import { Link } from '@/shared/ui/link';
import { Preferences } from './preferences';
import type { SectionLabels } from './section-ids';
import { SectionLinks } from './section-links';

interface FooterProps {
  readonly name: string;
  readonly links: SiteConfig['links'];
  readonly locales: readonly Locale[];
}

interface ProfileLinkProps {
  readonly value: string;
  readonly href?: string;
  readonly children: string;
}

/** A missing address stays visible as text, because a link to it would be broken. */
function ProfileLink({ value, href = value, children }: ProfileLinkProps) {
  if (isPlaceholder(value)) return <Badge>{value}</Badge>;
  return (
    <Link href={href} variant="plain">
      {children}
    </Link>
  );
}

export function Footer({ name, links, locales }: FooterProps) {
  const t = useTranslations('shell');
  const sections = useTranslations('shell.sections');
  const labels: SectionLabels = {
    about: sections('about'),
    projects: sections('projects'),
    skills: sections('skills'),
    experience: sections('experience'),
    approach: sections('approach'),
    contact: sections('contact'),
  };

  return (
    <footer className="border-t border-border py-10 text-small text-fg-muted">
      <Container className="grid gap-8 md:grid-cols-[1fr_auto]">
        <div className="space-y-4">
          <p className="font-semibold text-fg">{name}</p>
          <nav aria-label={t('footerNavigation')}>
            <SectionLinks className="flex flex-wrap gap-x-5 gap-y-1" labels={labels} />
          </nav>
          <p>
            {t.rich('builtWith', {
              source: (text) => <Link href={links.repository}>{text}</Link>,
            })}
          </p>
        </div>
        <div className="space-y-4">
          <ul className="flex flex-wrap items-start gap-x-5 gap-y-2">
            <li>
              <ProfileLink value={links.github}>GitHub</ProfileLink>
            </li>
            <li>
              <ProfileLink value={links.linkedin}>LinkedIn</ProfileLink>
            </li>
            <li>
              <ProfileLink value={links.email} href={`mailto:${links.email}`}>
                {t('email')}
              </ProfileLink>
            </li>
          </ul>
          <Preferences locales={locales} />
        </div>
      </Container>
    </footer>
  );
}
