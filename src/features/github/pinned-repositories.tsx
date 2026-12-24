import { useLocale, useTranslations } from 'next-intl';
import { isPlaceholder } from '@/domain/content/placeholder';
import { formatNumber } from '@/shared/i18n/format';
import { Badge } from '@/shared/ui/badge';
import { Card } from '@/shared/ui/card';
import { Heading } from '@/shared/ui/heading';
import { Link } from '@/shared/ui/link';

export interface PinnedRepositoryView {
  readonly name: string;
  readonly url: string;
  readonly tech: readonly string[];
  readonly description: string;
  readonly stars?: number;
  readonly language?: string;
}

interface PinnedRepositoriesProps {
  readonly repositories: readonly PinnedRepositoryView[];
}

function Fact({ value }: { readonly value: string }) {
  return isPlaceholder(value) ? <Badge>{value}</Badge> : value;
}

function RepositoryCard({ repository }: { readonly repository: PinnedRepositoryView }) {
  const t = useTranslations('github');
  const locale = useLocale();
  const placeholder = isPlaceholder(repository.name) || isPlaceholder(repository.url);

  return (
    <Card as="li" className="space-y-3">
      <Heading level={3}>
        <Fact value={repository.name} />
      </Heading>
      <p>
        <Fact value={repository.description} />
      </p>
      <ul className="flex flex-wrap gap-2">
        {repository.tech.map((item) => (
          <li key={item}>
            <Badge>{item}</Badge>
          </li>
        ))}
      </ul>
      {repository.stars !== undefined || repository.language ? (
        <p className="text-small text-fg-muted">
          {repository.stars !== undefined ? (
            <span>
              {t('stars', {
                count: repository.stars,
                value: formatNumber(repository.stars, locale),
              })}
            </span>
          ) : null}
          {repository.stars !== undefined && repository.language ? ' · ' : null}
          {repository.language ? <span>{repository.language}</span> : null}
        </p>
      ) : null}
      {placeholder ? (
        <Fact value={repository.url} />
      ) : (
        <Link href={repository.url} variant="plain">
          {t('open', { name: repository.name })}
        </Link>
      )}
    </Card>
  );
}

/** Curated public repositories. Optional GitHub data is already resolved. */
export function PinnedRepositories({ repositories }: PinnedRepositoriesProps) {
  if (repositories.length === 0) return <Badge>TODO(me): pinned repositories</Badge>;

  return (
    <ul className="grid gap-4 md:grid-cols-2">
      {repositories.map((repository) => (
        <RepositoryCard key={`${repository.name}:${repository.url}`} repository={repository} />
      ))}
    </ul>
  );
}
