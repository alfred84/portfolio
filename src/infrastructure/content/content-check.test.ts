import { describe, expect, it } from 'vitest';
import type { ContentDocument } from '@/domain/content/content-document';
import type { Locale } from '@/domain/locale/locale';
import { checkContent, type ContentCheckInput } from './content-check';

function project(
  locale: Locale,
  slug: string,
  data: Record<string, unknown> = {},
  body = 'Text',
): ContentDocument {
  return {
    collection: 'projects',
    locale,
    slug,
    file: `content/${locale}/projects/${slug}.mdx`,
    data: { title: 'Title', draft: false, featured: true, ...data },
    body,
  };
}

const slugs = ['one', 'two', 'three'];

/** Complete content in both languages, without a single finding in strict mode. */
const complete: ContentCheckInput = {
  enabledLocales: ['en', 'es'],
  siteConfig: { name: 'Ada', links: { email: 'ada@example.com' } },
  messages: { en: { nav: { home: 'Home' } }, es: { nav: { home: 'Inicio' } } },
  unreviewedMessages: [],
  documents: (['en', 'es'] as const).flatMap((locale) => slugs.map((s) => project(locale, s))),
};

const englishOnly: ContentCheckInput = { ...complete, enabledLocales: ['en'] };

const without = (input: ContentCheckInput, file: string) =>
  input.documents.filter((document) => document.file !== file);

const replace = (input: ContentCheckInput, document: ContentDocument) => [
  ...without(input, document.file),
  document,
];

const check = (input: ContentCheckInput) => checkContent(input, { strict: false });
const checkStrict = (input: ContentCheckInput) => checkContent(input, { strict: true });

describe('checkContent', () => {
  it('finds nothing in complete content', () => {
    expect(check(complete)).toEqual([]);
    expect(checkStrict(complete)).toEqual([]);
  });

  describe('parity', () => {
    it('IN-06: names a missing translation file', () => {
      const file = 'content/es/projects/two.mdx';

      expect(check({ ...complete, documents: without(complete, file) })).toEqual([
        expect.objectContaining({ severity: 'error', file }),
      ]);
    });

    it('IN-06, IN-09: names a slug that exists only in Spanish', () => {
      const documents = [...complete.documents, project('es', 'cuatro')];

      expect(check({ ...complete, documents })).toEqual([
        expect.objectContaining({ severity: 'error', file: 'content/en/projects/cuatro.mdx' }),
      ]);
    });

    it('IN-06: names message keys that exist in one language only', () => {
      const messages = {
        en: { nav: { home: 'Home', blog: 'Blog' } },
        es: { nav: { home: 'Inicio', extra: 'Extra' } },
      };

      expect(check({ ...complete, messages })).toEqual([
        expect.objectContaining({ severity: 'error', file: 'messages/es.json', field: 'nav.blog' }),
        expect.objectContaining({
          severity: 'error',
          file: 'messages/en.json',
          field: 'nav.extra',
        }),
      ]);
    });

    it('IN-06: only warns while the language is disabled', () => {
      const documents = without(englishOnly, 'content/es/projects/two.mdx');

      expect(checkStrict({ ...englishOnly, documents })).toEqual([
        expect.objectContaining({ severity: 'warning', file: 'content/es/projects/two.mdx' }),
      ]);
    });
  });

  describe('drafts', () => {
    it('PB-01: names a file whose draft value differs between languages', () => {
      const documents = replace(complete, project('es', 'one', { draft: true }));

      expect(check({ ...complete, documents })).toEqual([
        expect.objectContaining({
          severity: 'error',
          file: 'content/es/projects/one.mdx',
          field: 'draft',
        }),
      ]);
    });

    it('PB-01: a missing draft value is an error, also in a disabled language', () => {
      const documents = replace(englishOnly, project('es', 'one', { draft: undefined }));

      expect(check({ ...englishOnly, documents })).toContainEqual(
        expect.objectContaining({
          severity: 'error',
          file: 'content/es/projects/one.mdx',
          field: 'draft',
        }),
      );
    });
  });

  describe('placeholders', () => {
    const pending = project('en', 'one', { results: [{ metric: 'TODO(me): percent' }] });
    const documents = replace(complete, pending);
    const location = { file: pending.file, field: 'results.0.metric' };

    it('IN-07, PB-07: warns with file and field outside strict mode', () => {
      expect(check({ ...complete, documents })).toEqual([
        expect.objectContaining({ severity: 'warning', ...location }),
      ]);
    });

    it('PB-05: fails in strict mode when the item is published', () => {
      expect(checkStrict({ ...complete, documents })).toEqual([
        expect.objectContaining({ severity: 'error', ...location }),
      ]);
    });

    it('PB-07: a draft only warns in strict mode', () => {
      const drafts = [
        ...complete.documents,
        project('en', 'four', { draft: true }, 'TODO(me): the challenge'),
        project('es', 'four', { draft: true }),
      ];

      expect(checkStrict({ ...complete, documents: drafts })).toEqual([
        expect.objectContaining({
          severity: 'warning',
          file: 'content/en/projects/four.mdx',
          field: 'body',
        }),
      ]);
    });

    it('PB-07: a disabled language only warns in strict mode', () => {
      const spanish = replace(englishOnly, project('es', 'one', { title: 'TODO(me)' }));

      expect(checkStrict({ ...englishOnly, documents: spanish })).toEqual([
        expect.objectContaining({ severity: 'warning', field: 'title' }),
      ]);
    });

    it('PB-05: covers the site configuration and the messages', () => {
      const input = {
        ...complete,
        siteConfig: { links: { email: 'TODO(me): email' } },
        messages: { en: { nav: { home: 'TODO(me)' } }, es: { nav: { home: 'Inicio' } } },
      };

      expect(checkStrict(input)).toEqual([
        expect.objectContaining({
          severity: 'error',
          file: 'content/site.config.ts',
          field: 'links.email',
        }),
        expect.objectContaining({
          severity: 'error',
          file: 'messages/en.json',
          field: 'nav.home',
        }),
      ]);
    });
  });

  describe('minimum of published projects', () => {
    const drafts = (['en', 'es'] as const).map((l) => project(l, 'one', { draft: true }));
    const documents = [
      ...complete.documents.filter(({ slug }) => slug !== 'one'),
      ...drafts,
      project('en', 'plain', { featured: false }),
      project('es', 'plain', { featured: false }),
    ];

    it('PB-06: fails for each enabled language and says how many are required', () => {
      const findings = checkStrict({ ...complete, documents });

      expect(findings.map(({ severity, file }) => [severity, file])).toEqual([
        ['error', 'content/en/projects'],
        ['error', 'content/es/projects'],
      ]);
      expect(findings[0]?.message).toMatch(/2 .*3/);
    });

    it('PB-06: applies only to enabled languages and only in strict mode', () => {
      expect(checkStrict({ ...englishOnly, documents })).toHaveLength(1);
      expect(check({ ...complete, documents })).toEqual([]);
    });
  });

  describe('review of translations', () => {
    const unreviewed = {
      ...complete,
      unreviewedMessages: ['nav.home'],
      documents: replace(complete, project('es', 'one', { needsReview: true })),
    };

    it('IN-08, IN-15: strict mode names every unreviewed text of an enabled language', () => {
      expect(checkStrict(unreviewed)).toEqual([
        expect.objectContaining({
          severity: 'error',
          file: 'messages/es.json',
          field: 'nav.home',
        }),
        expect.objectContaining({
          severity: 'error',
          file: 'content/es/projects/one.mdx',
          field: 'needsReview',
        }),
      ]);
    });

    it('IN-08: warns otherwise', () => {
      const severities = (findings: ReturnType<typeof check>) =>
        findings.map(({ severity }) => severity);

      expect(severities(check(unreviewed))).toEqual(['warning', 'warning']);
      expect(severities(checkStrict({ ...unreviewed, enabledLocales: ['en'] }))).toEqual([
        'warning',
        'warning',
      ]);
    });

    it('EA-04: names a statement whose evidence path is missing', () => {
      const approach = {
        architecture: [
          { text: 'Domain rules stay independent.', evidence: 'specs/missing.md' },
          { text: 'Boundaries are enforced by lint.' },
        ],
      };
      const documents = [
        ...complete.documents,
        {
          collection: 'data' as const,
          locale: 'en' as const,
          slug: 'approach',
          file: 'content/en/approach.json',
          data: approach,
          body: '',
        },
        {
          collection: 'data' as const,
          locale: 'es' as const,
          slug: 'approach',
          file: 'content/es/approach.json',
          data: approach,
          body: '',
        },
      ];
      const findings = checkContent(
        {
          ...complete,
          documents,
          pathExists: (path) => path !== 'specs/missing.md',
        },
        { strict: false },
      );

      expect(findings).toEqual([
        expect.objectContaining({
          severity: 'error',
          file: 'content/en/approach.json',
        }),
        expect.objectContaining({
          severity: 'error',
          file: 'content/es/approach.json',
        }),
      ]);
      expect(findings.map(({ message }) => message).join(' ')).toContain(
        'Domain rules stay independent.',
      );
    });

    it('GH-04: names a pinned repository that has no Spanish description', () => {
      const findings = check({
        ...complete,
        siteConfig: {
          name: 'Ada',
          links: { email: 'ada@example.com' },
          pinnedRepositories: [
            {
              name: 'harbor',
              url: 'https://github.com/example/harbor',
              tech: ['TypeScript'],
              description: { en: 'Keeps local notes in the browser.' },
            },
          ],
        },
      });

      expect(findings).toEqual([
        expect.objectContaining({
          severity: 'error',
          file: 'content/site.config.ts',
          field: 'pinnedRepositories.0.description.es',
        }),
      ]);
    });

    it('RS-05: fails when a configured resume PDF is missing', () => {
      const findings = checkContent(
        {
          ...complete,
          siteConfig: {
            name: 'Ada',
            links: { email: 'ada@example.com' },
            resume: { en: { path: '/resume-en.pdf', fileName: 'Ada-Example-Resume.pdf' } },
          },
          pathExists: (path) => path !== 'public/resume-en.pdf',
        },
        { strict: false },
      );

      expect(findings).toEqual([
        expect.objectContaining({
          severity: 'error',
          file: 'content/site.config.ts',
          field: 'resume.en.path',
        }),
      ]);
    });

    it('SK-05: names a skill that references an unknown project', () => {
      const skills = (locale: Locale): ContentDocument => ({
        collection: 'data',
        locale,
        slug: 'skills',
        file: `content/${locale}/skills.json`,
        data: { frontend: [{ name: 'TypeScript', projects: ['unknown-notes'] }] },
        body: '',
      });

      const findings = check({
        ...complete,
        documents: [...complete.documents, skills('en'), skills('es')],
      });

      expect(
        findings.some(
          (finding) =>
            finding.severity === 'error' &&
            finding.file === 'content/en/skills.json' &&
            finding.message.includes('TypeScript'),
        ),
      ).toBe(true);
    });

    it('IN-15: reports a listed key that no longer exists', () => {
      expect(checkStrict({ ...complete, unreviewedMessages: ['nav.old'] })).toEqual([
        expect.objectContaining({
          severity: 'error',
          file: 'messages/es.needs-review.json',
          field: 'nav.old',
        }),
      ]);
    });
  });
});
