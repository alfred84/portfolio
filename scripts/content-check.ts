/**
 * Compares the languages and reports unfinished content.
 *
 *   npm run content:check                              development
 *   npm run content:check -- --strict                  CI and a production release
 */
import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { z } from 'zod';
import { parseContent } from '@/domain/content/parse-content';
import { LOCALES } from '@/domain/locale/locale';
import { siteConfigSchema } from '@/domain/site/site-config';
import { checkContent, type Finding } from '@/infrastructure/content/content-check';
import { createFileContentRepository } from '@/infrastructure/content/file-content-repository';
import { siteConfig as source } from '../content/site.config';

const COLLECTIONS = ['data', 'projects', 'blog'] as const;

async function readJson(file: string): Promise<unknown> {
  return JSON.parse(await readFile(file, 'utf8'));
}

const format = ({ severity, file, field, message }: Finding) =>
  `${severity.padEnd(7)} ${file}${field ? ` > ${field}` : ''}: ${message}`;

const strict = process.env.CHECK_PLACEHOLDERS === 'strict' || process.argv.includes('--strict');
const repository = createFileContentRepository(process.cwd());
const siteConfig = parseContent(siteConfigSchema, source, 'content/site.config.ts');

const documents = await Promise.all(
  LOCALES.flatMap((locale) => COLLECTIONS.map((collection) => repository.list(collection, locale))),
);

const reviewFile = 'messages/es.needs-review.json';
const findings = checkContent(
  {
    enabledLocales: siteConfig.enabledLocales,
    siteConfig,
    messages: { en: await readJson('messages/en.json'), es: await readJson('messages/es.json') },
    unreviewedMessages: parseContent(z.array(z.string()), await readJson(reviewFile), reviewFile),
    documents: documents.flat(),
    pathExists: (relative) => existsSync(path.join(process.cwd(), relative)),
  },
  { strict },
);

const errors = findings.filter(({ severity }) => severity === 'error').length;
for (const finding of findings) console.log(format(finding));
console.log(
  `Content check (${strict ? 'strict' : 'default'}): ${errors} errors, ${findings.length - errors} warnings`,
);
process.exitCode = errors > 0 ? 1 : 0;
