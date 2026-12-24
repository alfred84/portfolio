import { describe, expect, it } from 'vitest';
import { parseProject, projectSchema } from './project';

const file = 'content/en/projects/offline-notes.mdx';

const valid = {
  slug: 'offline-notes',
  title: 'Offline notes',
  period: { start: '2023-04', end: '2024-01' },
  featured: true,
  order: 1,
  draft: true,
  overview: 'Keeps notes available when the network drops.',
  role: 'Lead engineer',
  techStack: [{ category: 'Frontend', items: ['TypeScript', 'React'] }],
  keyFeatures: ['Works offline', 'Syncs when the network returns'],
  results: [{ statement: 'Notes stay readable without a connection.', metric: 'TODO(me): metric' }],
  media: [
    {
      src: '/projects/offline-notes/list.png',
      alt: 'Note list',
      width: 1280,
      height: 720,
    },
  ],
  diagram: {
    src: '/projects/offline-notes/architecture.svg',
    alt: 'Sync architecture',
    description: 'The client writes locally and syncs later.',
  },
  links: { repo: 'https://github.com/example/offline-notes' },
  confidentiality: 'public' as const,
};

const problemsOf = (value: unknown) =>
  projectSchema.safeParse(value).error?.issues.map((issue) => issue.path.join('.')) ?? [];

function without(...keys: readonly string[]) {
  return Object.fromEntries(Object.entries(valid).filter(([key]) => !keys.includes(key)));
}

describe('projectSchema', () => {
  it('FP-01: accepts a complete public project', () => {
    expect(projectSchema.parse(valid)).toEqual(valid);
  });

  it('FP-09: accepts a mermaid diagram that has alt text and a description', () => {
    const diagram = {
      mermaid: 'flowchart LR\n  Client --> Queue',
      alt: 'Sync architecture',
      description: 'The client writes locally and syncs later.',
    };

    expect(problemsOf({ ...valid, diagram })).toEqual([]);
  });

  it('FP-09: rejects a mermaid diagram without alt text and a description', () => {
    expect(
      problemsOf({ ...valid, diagram: { mermaid: 'flowchart LR\n  Client --> Queue' } }),
    ).toEqual(['diagram']);
  });

  it('FP-01: accepts TODO(me) placeholders in required text fields', () => {
    expect(
      problemsOf({
        ...valid,
        title: 'TODO(me): project title',
        overview: 'TODO(me): one-paragraph overview',
        role: 'TODO(me): role on this project',
        period: { start: 'TODO(me): start month as YYYY-MM' },
      }),
    ).toEqual([]);
  });

  it.each([
    ['title', { ...valid, title: '' }],
    ['title', { ...valid, title: 'A'.repeat(81) }],
    ['overview', { ...valid, overview: 'A'.repeat(241) }],
    ['slug', { ...valid, slug: 'Offline Notes' }],
    ['period.start', { ...valid, period: { start: '2023-13' } }],
    ['order', { ...valid, order: 0 }],
    ['draft', { ...valid, draft: undefined }],
    ['keyFeatures', { ...valid, keyFeatures: [] }],
    ['confidentiality', { ...valid, confidentiality: 'secret' }],
  ])('FP-01: names the invalid field %s', (field, value) => {
    expect(problemsOf(value)).toEqual([field]);
  });

  it('FP-01: rejects an unknown field, which is usually a misspelled one', () => {
    const result = projectSchema.safeParse({ ...valid, tecnologies: [] });
    expect(result.success).toBe(false);
    expect(result.error?.issues.map((issue) => issue.message).join(' ')).toMatch(/tecnologies/);
  });

  it('FP-11: rejects a repository link on an anonymized project', () => {
    expect(problemsOf({ ...valid, confidentiality: 'anonymized' })).toEqual(['links']);
  });

  it('FP-11: rejects a repository link on an nda project', () => {
    expect(
      problemsOf({ ...valid, confidentiality: 'nda', media: undefined, diagram: undefined }),
    ).toEqual(['links']);
  });

  it('FP-11: rejects media on an nda project', () => {
    expect(problemsOf({ ...without('links'), confidentiality: 'nda' })).toEqual(['media']);
  });

  it('FP-11: accepts an anonymized project that keeps media and has no links', () => {
    expect(problemsOf({ ...without('links'), confidentiality: 'anonymized' })).toEqual([]);
  });

  it('FP-11: accepts an nda project with neither links nor media', () => {
    expect(problemsOf({ ...without('links', 'media', 'diagram'), confidentiality: 'nda' })).toEqual(
      [],
    );
  });
});

describe('parseProject', () => {
  it('FP-01: names the file and the invalid field', () => {
    const parse = () => parseProject({ ...valid, title: '' }, file);

    expect(parse).toThrow(new RegExp(file));
    expect(parse).toThrow(/title: /);
  });

  it('FP-01: rejects a slug that does not match the file name', () => {
    expect(() => parseProject({ ...valid, slug: 'other-notes' }, file)).toThrow(/slug/);
  });

  it('FP-01: returns the project when the slug matches the file name', () => {
    expect(parseProject(valid, file).slug).toBe('offline-notes');
  });
});
