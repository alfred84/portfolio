import { describe, expect, it } from 'vitest';
import type { ContentRepository } from '@/application/content/content-repository';
import type { ContentDocument } from '@/domain/content/content-document';
import { loadProject } from './load-project';

function project(
  slug: string,
  data: Record<string, unknown> = {},
  body = '## Challenge\n\nA real problem.\n',
): ContentDocument {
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
    body,
  };
}

function repository(documents: ContentDocument[]): ContentRepository {
  return { list: () => Promise.resolve(documents) };
}

describe('loadProject', () => {
  it('returns the project, its body and the neighbors in order', async () => {
    const loaded = await loadProject(
      repository([
        project('second', { order: 2, title: 'Second' }),
        project('first', { order: 1, title: 'First' }),
        project('third', { order: 3, title: 'Third' }),
      ]),
      'en',
      'second',
      { isProduction: true },
    );

    expect(loaded?.project.slug).toBe('second');
    expect(loaded?.project.title).toBe('Second');
    expect(loaded?.body.challenge).toBe('A real problem.');
    expect(loaded?.previous).toEqual({ slug: 'first', title: 'First' });
    expect(loaded?.next).toEqual({ slug: 'third', title: 'Third' });
  });

  it('PB-02: hides a draft in production', async () => {
    await expect(
      loadProject(repository([project('wip', { draft: true })]), 'en', 'wip', {
        isProduction: true,
      }),
    ).resolves.toBeUndefined();
  });

  it('PB-03: keeps a draft outside production', async () => {
    const loaded = await loadProject(repository([project('wip', { draft: true })]), 'en', 'wip', {
      isProduction: false,
    });

    expect(loaded?.project.slug).toBe('wip');
  });

  it('returns nothing for an unknown slug', async () => {
    await expect(
      loadProject(repository([project('first')]), 'en', 'unknown', { isProduction: true }),
    ).resolves.toBeUndefined();
  });

  it('has no previous project on the first visible project', async () => {
    const loaded = await loadProject(
      repository([
        project('first', { order: 1, title: 'First' }),
        project('second', { order: 2, title: 'Second' }),
      ]),
      'en',
      'first',
      { isProduction: true },
    );

    expect(loaded?.previous).toBeUndefined();
    expect(loaded?.next).toEqual({ slug: 'second', title: 'Second' });
  });

  it('has no next project on the last visible project', async () => {
    const loaded = await loadProject(
      repository([
        project('first', { order: 1, title: 'First' }),
        project('second', { order: 2, title: 'Second' }),
      ]),
      'en',
      'second',
      { isProduction: true },
    );

    expect(loaded?.previous).toEqual({ slug: 'first', title: 'First' });
    expect(loaded?.next).toBeUndefined();
  });

  it('PB-02: skips a draft neighbor in production', async () => {
    const loaded = await loadProject(
      repository([
        project('first', { order: 1, title: 'First' }),
        project('draft', { order: 2, title: 'Draft', draft: true }),
        project('third', { order: 3, title: 'Third' }),
      ]),
      'en',
      'first',
      { isProduction: true },
    );

    expect(loaded?.next).toEqual({ slug: 'third', title: 'Third' });
  });
});
