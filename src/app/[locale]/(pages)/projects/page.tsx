import { getLocale, getTranslations } from 'next-intl/server';
import { projects } from '@/composition/content';
import { ProjectList } from '@/features/projects/project-list';
import { Container } from '@/shared/ui/container';
import { Heading } from '@/shared/ui/heading';

export default async function ProjectsPage() {
  const locale = await getLocale();
  const t = await getTranslations('projects');
  const listed = await projects(locale, false);

  return (
    <Container className="py-section">
      <Heading level={1}>{t('title')}</Heading>
      <div className="mt-8">
        <ProjectList projects={listed} empty={t('empty')} allLabel={t('all')} headingLevel={2} />
      </div>
    </Container>
  );
}
