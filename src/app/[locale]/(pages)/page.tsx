import { useTranslations } from 'next-intl';
import { SECTION_IDS } from '@/features/shell/section-links';
import { Container } from '@/shared/ui/container';
import { Heading } from '@/shared/ui/heading';
import { Section } from '@/shared/ui/section';

export default function HomePage() {
  const t = useTranslations('home');
  const sectionTitle = useTranslations('shell.sections');

  return (
    <>
      <Container className="py-section">
        <Heading level={1}>{t('title')}</Heading>
        <p className="mt-4 text-fg-muted">{t('status')}</p>
      </Container>
      {SECTION_IDS.map((id) => (
        <Section key={id} id={id} title={sectionTitle(id)}>
          <p className="text-fg-muted">{t('sectionPending')}</p>
        </Section>
      ))}
    </>
  );
}
