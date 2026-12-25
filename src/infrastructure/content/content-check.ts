import { z } from 'zod';
import { APPROACH_TOPICS } from '@/domain/approach/approach';
import type { ContentDocument } from '@/domain/content/content-document';
import { isPlaceholder } from '@/domain/content/placeholder';
import { DEFAULT_LOCALE, LOCALES, type Locale } from '@/domain/locale/locale';
import { publishableSchema } from '@/domain/publishing/visibility';

const REQUIRED_FEATURED_PROJECTS = 3;

export interface ContentCheckInput {
  readonly enabledLocales: readonly Locale[];
  readonly siteConfig: unknown;
  readonly messages: Readonly<Record<Locale, unknown>>;
  /** Keys of the Spanish messages that the author has not approved yet. */
  readonly unreviewedMessages: readonly string[];
  readonly documents: readonly ContentDocument[];
  /** Whether a repository path exists. Used to check approach evidence. */
  readonly pathExists?: (path: string) => boolean;
}

export interface Finding {
  readonly severity: 'error' | 'warning';
  readonly file: string;
  readonly field?: string;
  readonly message: string;
}

interface TextField {
  readonly field: string;
  readonly text: string;
}

const messagesFile = (locale: Locale) => `messages/${locale}.json`;
const severityIf = (blocks: boolean): Finding['severity'] => (blocks ? 'error' : 'warning');

/** Every text inside a JSON-like value, with its path such as `results.0.metric`. */
function textFields(value: unknown, path = ''): TextField[] {
  if (typeof value === 'string') return [{ field: path, text: value }];
  if (typeof value !== 'object' || value === null) return [];
  return Object.entries(value).flatMap(([key, child]) =>
    textFields(child, path === '' ? key : `${path}.${key}`),
  );
}

const messageKeys = (messages: unknown) => new Set(textFields(messages).map(({ field }) => field));

const draftOf = (document: ContentDocument) =>
  publishableSchema.safeParse(document.data).data?.draft;

const hasFlag = (document: ContentDocument, flag: string) =>
  z.looseObject({ [flag]: z.literal(true) }).safeParse(document.data).success;

function checkMessageParity({ enabledLocales, messages }: ContentCheckInput): Finding[] {
  const missingFrom = (target: Locale, source: Locale) => {
    const present = messageKeys(messages[target]);
    return [...messageKeys(messages[source])]
      .filter((key) => !present.has(key))
      .map((field) => ({ target, source, field }));
  };

  return LOCALES.filter((locale) => locale !== DEFAULT_LOCALE).flatMap((locale) =>
    [...missingFrom(locale, DEFAULT_LOCALE), ...missingFrom(DEFAULT_LOCALE, locale)].map(
      ({ target, source, field }) => ({
        severity: severityIf(enabledLocales.includes(locale)),
        file: messagesFile(target),
        field,
        message: `is missing, but ${messagesFile(source)} has it`,
      }),
    ),
  );
}

function checkDocumentParity({ enabledLocales, documents }: ContentCheckInput): Finding[] {
  const files = new Map(documents.map((document) => [document.file, document]));

  return documents.flatMap((document) =>
    LOCALES.filter((locale) => locale !== document.locale).flatMap((other): Finding[] => {
      const severity = severityIf(
        [document.locale, other].every((l) => enabledLocales.includes(l)),
      );
      const file = document.file.replace(`content/${document.locale}/`, `content/${other}/`);
      const translation = files.get(file);

      if (!translation) {
        return [{ severity, file, message: `is missing, but ${document.file} exists` }];
      }
      const drafts = [draftOf(document), draftOf(translation)];
      const differs = !drafts.includes(undefined) && drafts[0] !== drafts[1];
      // Reported once per pair, on the translation.
      return differs && document.locale === DEFAULT_LOCALE
        ? [{ severity, file, field: 'draft', message: `must equal the value in ${document.file}` }]
        : [];
    }),
  );
}

function checkDrafts({ documents }: ContentCheckInput): Finding[] {
  return documents
    .filter((document) => document.collection !== 'data' && draftOf(document) === undefined)
    .map(({ file }) => ({
      severity: 'error',
      file,
      field: 'draft',
      message: 'is required and must be true or false',
    }));
}

function checkMinimum({ enabledLocales, documents }: ContentCheckInput): Finding[] {
  return enabledLocales.flatMap((locale): Finding[] => {
    const count = documents.filter(
      (document) =>
        document.collection === 'projects' &&
        document.locale === locale &&
        draftOf(document) === false &&
        hasFlag(document, 'featured'),
    ).length;

    return count >= REQUIRED_FEATURED_PROJECTS
      ? []
      : [
          {
            severity: 'error',
            file: `content/${locale}/projects`,
            message: `has ${count} published featured projects, but ${REQUIRED_FEATURED_PROJECTS} are required`,
          },
        ];
  });
}

/** Names each unreviewed text when it blocks a release. Otherwise one line is enough. */
function checkMessageReview(
  { messages, unreviewedMessages }: ContentCheckInput,
  blocking: boolean,
): Finding[] {
  const existing = messageKeys(messages.es);
  const file = messagesFile('es');
  const unreviewed = unreviewedMessages.filter((key) => existing.has(key));

  const stale = unreviewedMessages
    .filter((key) => !existing.has(key))
    .map((field): Finding => {
      const message = `is listed, but ${file} does not have it`;
      return { severity: 'error', file: 'messages/es.needs-review.json', field, message };
    });

  if (blocking) {
    const message = 'is a translation that the author has not reviewed';
    const named = unreviewed.map((field): Finding => ({ severity: 'error', file, field, message }));
    return [...stale, ...named];
  }
  if (unreviewed.length === 0) return stale;

  const message = `has ${unreviewed.length} texts that the author has not reviewed`;
  return [...stale, { severity: 'warning', file, message }];
}

const approachData = z.record(z.string(), z.unknown());
const topicStatements = z.array(z.unknown());
const evidenceStatement = z.object({
  text: z.string(),
  evidence: z.string().min(1),
});

const resumeFiles = z.object({
  resume: z
    .object({
      en: z.object({ path: z.string() }).optional(),
      es: z.object({ path: z.string() }).optional(),
    })
    .optional(),
});

function publicResumePath(href: string): string {
  return href.startsWith('/') ? `public${href}` : `public/${href}`;
}

const pinnedDescriptions = z.object({
  pinnedRepositories: z
    .array(
      z.object({
        description: z.object({ es: z.string().optional() }).optional(),
      }),
    )
    .optional(),
});

function checkPinnedDescriptions({ siteConfig }: ContentCheckInput): Finding[] {
  const parsed = pinnedDescriptions.safeParse(siteConfig);
  if (!parsed.success || !parsed.data.pinnedRepositories) return [];

  return parsed.data.pinnedRepositories.flatMap((repository, index): Finding[] => {
    if (repository.description?.es) return [];

    return [
      {
        severity: 'error',
        file: 'content/site.config.ts',
        field: `pinnedRepositories.${index}.description.es`,
        message: 'is missing, but the English description exists',
      },
    ];
  });
}

function checkResumeFiles({ siteConfig, pathExists }: ContentCheckInput): Finding[] {
  if (!pathExists) return [];
  const parsed = resumeFiles.safeParse(siteConfig);
  if (!parsed.success || !parsed.data.resume) return [];

  return (['en', 'es'] as const).flatMap((locale): Finding[] => {
    const file = parsed.data.resume?.[locale];
    if (!file || pathExists(publicResumePath(file.path))) return [];

    return [
      {
        severity: 'error',
        file: 'content/site.config.ts',
        field: `resume.${locale}.path`,
        message: `names a missing file ${file.path}`,
      },
    ];
  });
}

function checkSkillProjects({ documents }: ContentCheckInput): Finding[] {
  return documents.flatMap((document) => {
    if (document.collection !== 'data' || document.slug !== 'skills') return [];

    const slugs = new Set(
      documents
        .filter((item) => item.collection === 'projects' && item.locale === document.locale)
        .map((item) => item.slug),
    );
    const groups =
      typeof document.data === 'object' && document.data !== null
        ? Object.values(document.data as Record<string, unknown>)
        : [];

    return groups.flatMap((group, groupIndex) => {
      if (!Array.isArray(group)) return [];

      return group.flatMap((skill, skillIndex): Finding[] => {
        if (typeof skill !== 'object' || skill === null || !('projects' in skill)) return [];
        const projects = (skill as { projects?: unknown; name?: unknown }).projects;
        const name = (skill as { name?: unknown }).name;
        if (!Array.isArray(projects) || typeof name !== 'string') return [];

        return projects.flatMap((slug, projectIndex): Finding[] => {
          if (typeof slug !== 'string' || slugs.has(slug)) return [];

          return [
            {
              severity: 'error',
              file: document.file,
              field: `${groupIndex}.${skillIndex}.projects.${projectIndex}`,
              message: `${name} references an unknown project ${slug}`,
            },
          ];
        });
      });
    });
  });
}

function checkEvidence({ documents, pathExists }: ContentCheckInput): Finding[] {
  if (!pathExists) return [];

  return documents.flatMap((document) => {
    if (document.collection !== 'data' || document.slug !== 'approach') return [];
    const data = approachData.safeParse(document.data);
    if (!data.success) return [];

    return APPROACH_TOPICS.flatMap((topic) => {
      const statements = topicStatements.safeParse(data.data[topic]);
      if (!statements.success) return [];

      return statements.data.flatMap((item, index): Finding[] => {
        const statement = evidenceStatement.safeParse(item);
        if (!statement.success || pathExists(statement.data.evidence)) return [];

        return [
          {
            severity: 'error',
            file: document.file,
            field: `${topic}.${index}.evidence`,
            message: `${statement.data.text} names a missing evidence path`,
          },
        ];
      });
    });
  });
}

/**
 * Compares the languages and finds unfinished text.
 *
 * Strict mode is for production: unfinished text in published content is an error.
 * Text in a draft or in a language that is not enabled is only a warning.
 */
export function checkContent(
  input: ContentCheckInput,
  { strict }: { readonly strict: boolean },
): Finding[] {
  const { enabledLocales, siteConfig, messages, documents } = input;
  const blocks = (locale: Locale) => strict && enabledLocales.includes(locale);
  const documentBlocks = (document: ContentDocument) =>
    blocks(document.locale) && draftOf(document) !== true;

  const placeholders = (file: string, value: unknown, blocking: boolean): Finding[] =>
    textFields(value)
      .filter(({ text }) => isPlaceholder(text))
      .map(({ field, text }) => ({
        severity: severityIf(blocking),
        file,
        field,
        message: field === 'body' ? 'contains TODO(me)' : text,
      }));

  return [
    ...checkMessageParity(input),
    ...checkDocumentParity(input),
    ...checkDrafts(input),
    ...(strict ? checkMinimum(input) : []),

    ...placeholders('content/site.config.ts', siteConfig, strict),
    ...LOCALES.flatMap((l) => placeholders(messagesFile(l), messages[l], blocks(l))),
    ...documents.flatMap((document) => {
      const data = textFields(document.data).map(({ field, text }) => [field, text] as const);
      const texts = Object.fromEntries([...data, ['body', document.body]]);
      return placeholders(document.file, texts, documentBlocks(document));
    }),

    ...checkSkillProjects(input),
    ...checkEvidence(input),
    ...checkPinnedDescriptions(input),
    ...checkResumeFiles(input),
    ...checkMessageReview(input, blocks('es')),
    ...documents
      .filter((document) => hasFlag(document, 'needsReview'))
      .map((document) => ({
        severity: severityIf(documentBlocks(document)),
        file: document.file,
        field: 'needsReview',
        message: 'the author has not reviewed this text',
      })),
  ];
}
