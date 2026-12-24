import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getLocale } from 'next-intl/server';
import { caseStudy, projects } from '@/composition/content';
import { locales } from '@/composition/site';
import { CaseStudy } from '@/features/projects/case-study';

export const dynamicParams = false;

export async function generateStaticParams() {
  const params = [];

  for (const locale of locales) {
    const listed = await projects(locale, false);
    for (const project of listed) {
      params.push({ locale, slug: project.slug });
    }
  }

  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const loaded = await caseStudy(await getLocale(), slug);
  if (!loaded) return {};

  return {
    title: loaded.project.title,
    robots: loaded.project.draft ? { index: false, follow: false } : undefined,
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const loaded = await caseStudy(await getLocale(), slug);
  if (!loaded) notFound();

  return (
    <CaseStudy
      project={loaded.project}
      body={loaded.body}
      previous={loaded.previous}
      next={loaded.next}
      availableMedia={loaded.availableMedia}
      availableDiagram={loaded.availableDiagram}
    />
  );
}
