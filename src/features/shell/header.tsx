import { useTranslations } from 'next-intl';
import type { Locale } from '@/domain/locale/locale';
import { Container } from '@/shared/ui/container';
import { Link } from '@/shared/ui/link';
import { MobileMenu } from './mobile-menu';
import { SectionLinks } from './section-links';

interface HeaderProps {
  readonly name: string;
  /** Languages the visitor can choose. With one, there is no switcher. */
  readonly locales: readonly Locale[];
}

export function Header({ name }: HeaderProps) {
  const t = useTranslations('shell');

  return (
    <header className="sticky top-0 z-10 border-b border-border bg-bg">
      <Container className="flex min-h-16 items-center justify-between gap-4">
        <Link href="/" variant="plain" className="font-semibold">
          {name}
        </Link>
        <nav aria-label={t('mainNavigation')} className="hidden md:block noscript:block">
          <SectionLinks className="flex flex-wrap gap-x-5 text-small" />
        </nav>
        <div className="md:hidden noscript:hidden">
          <MobileMenu label={t('menu')} closeLabel={t('closeMenu')}>
            <nav aria-label={t('mainNavigation')}>
              <SectionLinks className="[&_a]:min-h-11 [&_a]:w-full" />
            </nav>
          </MobileMenu>
        </div>
      </Container>
    </header>
  );
}
