import { describe, expect, it } from 'vitest';
import type { ContentRepository } from '@/application/content/content-repository';
import type { ContentDocument } from '@/domain/content/content-document';
import { listProjects } from './list-projects';

function project(slug: string, data: Record<string, unknown> = {}): ContentDocument {
  return {
    collection: 'projects',
    locale: 'en',
    slug,
    file: `content/en/projects/${slug}.mdx`,
    data: {
      slug,
      title: slug,
      period: { start: '2023-04' },
      featured: true,
      order: 1,
      draft: false,
      overview: `Overview of ${slug}`,
      role: 'Lead engineer',
      techStack: [{ category: 'Frontend', items: ['TypeScript'] }],
      keyFeatures: ['Works offline'],
      results: [{ statement: `Result of ${slug}` }],
      confidentiality: 'public',
      ...data,
    },
    body: '## Challenge\n\nText',
  };
}

function repository(documents: ContentDocument[]): ContentRepository {
  return { list: () => Promise.resolve(documents) };
}

describe('listProjects', () => {
  it('FP-02: sorts featured projects by order on Home', async () => {
    const listed = await listProjects(
      repository([
        project('second', { order: 2 }),
        project('first', { order: 1 }),
        project('third', { order: 3 }),
      ]),
      'en',
      { featuredOnly: true, isProduction: true },
    );

    expect(listed.map(({ slug }) => slug)).toEqual(['first', 'second', 'third']);
  });

  it('FP-02: omits a project that is not featured when listing Home', async () => {
    const listed = await listProjects(
      repository([project('shown'), project('hidden', { featured: false, order: 2 })]),
      'en',
      { featuredOnly: true, isProduction: true },
    );

    expect(listed.map(({ slug }) => slug)).toEqual(['shown']);
  });

  it('FP-02: returns every visible project when listing all projects', async () => {
    const listed = await listProjects(
      repository([project('shown'), project('hidden', { featured: false, order: 2 })]),
      'en',
      { featuredOnly: false, isProduction: true },
    );

    expect(listed.map(({ slug }) => slug)).toEqual(['shown', 'hidden']);
  });

  it('PB-02: hides a draft in production', async () => {
    const listed = await listProjects(
      repository([project('live'), project('wip', { draft: true, order: 2 })]),
      'en',
      { featuredOnly: false, isProduction: true },
    );

    expect(listed.map(({ slug }) => slug)).toEqual(['live']);
  });

  it('PB-03: keeps a draft outside production', async () => {
    const listed = await listProjects(repository([project('wip', { draft: true })]), 'en', {
      featuredOnly: false,
      isProduction: false,
    });

    expect(listed.map(({ slug }) => slug)).toEqual(['wip']);
  });
});
