import { useTranslations } from 'next-intl';
import type { Locale } from '@/domain/locale/locale';
import { Container } from '@/shared/ui/container';
import { Link } from '@/shared/ui/link';
import { MobileMenu } from './mobile-menu';
import { Preferences } from './preferences';
import type { SectionLabels } from './section-ids';
import { SectionLinks } from './section-links';

interface HeaderProps {
  readonly name: string;
  readonly locales: readonly Locale[];
}

/** Without JavaScript the menu cannot open, so the full navigation is always visible. */
export function Header({ name, locales }: HeaderProps) {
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
    <header className="sticky top-0 z-10 border-b border-border bg-bg">
      <Container className="flex min-h-16 items-center justify-between gap-4">
        <Link href="/" variant="plain" className="font-semibold">
          {name}
        </Link>
        <div className="hidden items-center gap-5 lg:flex noscript:flex noscript:flex-wrap">
          <nav aria-label={t('mainNavigation')}>
            <SectionLinks className="flex flex-wrap gap-x-5 text-small" labels={labels} />
          </nav>
          <Preferences locales={locales} />
        </div>
        <div className="lg:hidden noscript:hidden">
          <MobileMenu label={t('menu')} closeLabel={t('closeMenu')}>
            <nav aria-label={t('mainNavigation')}>
              <SectionLinks className="[&_a]:min-h-11 [&_a]:w-full" labels={labels} />
            </nav>
            <Preferences
              locales={locales}
              className="mt-4 justify-between border-t border-border pt-4"
            />
          </MobileMenu>
        </div>
      </Container>
    </header>
  );
}
