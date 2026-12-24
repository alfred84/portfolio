'use client';

import { useTranslations } from 'next-intl';
import { Button } from '@/shared/ui/button';
import { Container } from '@/shared/ui/container';
import { Heading } from '@/shared/ui/heading';

interface ErrorPageProps {
  /** Never shown, because it can contain internal details. */
  readonly error: unknown;
  readonly retry: () => void;
}

/** Runs in the browser, so the layout sends it the messages under `error`. */
export function ErrorPage({ retry }: ErrorPageProps) {
  const t = useTranslations('error');

  return (
    <Container className="py-section">
      <Heading level={1}>{t('title')}</Heading>
      <p className="mt-4 mb-8 text-fg-muted">{t('description')}</p>
      <Button onClick={retry}>{t('retry')}</Button>
    </Container>
  );
}
