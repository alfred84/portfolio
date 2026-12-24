import { useLocale, useTranslations } from 'next-intl';
import { isPlaceholder } from '@/domain/content/placeholder';
import { sortRoles, type Role } from '@/domain/experience/experience';
import { Badge } from '@/shared/ui/badge';
import { Heading } from '@/shared/ui/heading';
import { Link } from '@/shared/ui/link';

interface ExperienceProps {
  readonly roles: readonly Role[];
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

function Month({ value, locale }: { readonly value: string; readonly locale: string }) {
  if (isPlaceholder(value)) return <Badge>{value}</Badge>;
  return <time dateTime={value}>{formatMonth(value, locale)}</time>;
}

export function Experience({ roles }: ExperienceProps) {
  const t = useTranslations('experience');
  const locale = useLocale();

  return (
    <div className="space-y-8">
      <ol aria-label={t('timeline')} className="space-y-8 border-l border-border pl-6">
        {sortRoles(roles).map((role) => (
          <li key={`${role.title}-${role.start}`}>
            <Heading level={3}>{role.title}</Heading>
            <p className="mt-1">{role.confidential ? role.description : role.company}</p>
            <p className="mt-1 text-small text-fg-muted">
              <Month value={role.start} locale={locale} />
              {' – '}
              {role.end ? <Month value={role.end} locale={locale} /> : <span>{t('present')}</span>}
            </p>
            <p className="text-small text-fg-muted">
              {role.remote ? t('remote') : (role.location ?? t('onSite'))}
            </p>
            <ul className="mt-3 list-disc space-y-1 pl-5">
              {role.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
      <Link href="/resume">{t('viewResume')}</Link>
    </div>
  );
}
