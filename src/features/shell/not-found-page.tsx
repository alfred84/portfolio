import { useTranslations } from 'next-intl';
import { Container } from '@/shared/ui/container';
import { Heading } from '@/shared/ui/heading';
import { Link } from '@/shared/ui/link';

export function NotFoundPage() {
  const t = useTranslations('notFound');

  return (
    <Container className="py-section">
      <Heading level={1}>{t('title')}</Heading>
      <p className="mt-4 mb-8 text-fg-muted">{t('description')}</p>
      <Link href="/" variant="primary">
        {t('home')}
      </Link>
    </Container>
  );
}
