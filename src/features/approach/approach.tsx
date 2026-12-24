import { useTranslations } from 'next-intl';
import { isPlaceholder } from '@/domain/content/placeholder';
import {
  APPROACH_TOPICS,
  type Approach as ApproachContent,
  type Statement,
} from '@/domain/approach/approach';
import { Badge } from '@/shared/ui/badge';
import { Heading } from '@/shared/ui/heading';
import { Link } from '@/shared/ui/link';

interface ApproachProps {
  readonly approach: ApproachContent;
  readonly repository?: string;
}

function evidenceHref(repository: string, path: string): string {
  return `${repository.replace(/\/$/, '')}/blob/main/${path}`;
}

function StatementText({
  statement,
  repository,
}: {
  readonly statement: Statement;
  readonly repository?: string;
}) {
  const body = isPlaceholder(statement.text) ? <Badge>{statement.text}</Badge> : statement.text;
  const evidence = statement.evidence;

  if (
    evidence === undefined ||
    repository === undefined ||
    repository === '' ||
    isPlaceholder(repository)
  ) {
    return body;
  }

  return <Link href={evidenceHref(repository, evidence)}>{body}</Link>;
}

export function Approach({ approach, repository }: ApproachProps) {
  const t = useTranslations('approach');

  return (
    <div className="space-y-8">
      {APPROACH_TOPICS.map((topic) => (
        <section key={topic}>
          <Heading level={3}>{t(topic)}</Heading>
          <ul className="mt-4 list-disc space-y-2 pl-5">
            {approach[topic].map((statement) => (
              <li key={statement.text}>
                <StatementText statement={statement} repository={repository} />
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
