import { clsx } from 'clsx';
import { useTranslations } from 'next-intl';
import type { Locale } from '@/domain/locale/locale';
import { LanguageSwitcher } from './language-switcher';
import { ThemeToggle } from './theme-toggle';

interface PreferencesProps {
  readonly locales: readonly Locale[];
  readonly className?: string;
}

/** Language and theme. Used in the header, the menu and the footer. */
export function Preferences({ locales, className }: PreferencesProps) {
  const t = useTranslations('shell.theme');

  return (
    <div className={clsx('flex items-center gap-4 text-small', className)}>
      <LanguageSwitcher locales={locales} />
      <ThemeToggle
        labels={{
          group: t('label'),
          system: t('system'),
          light: t('light'),
          dark: t('dark'),
        }}
      />
    </div>
  );
}
