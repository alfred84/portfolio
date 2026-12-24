/**
 * Fails when a content page is not static, or when its gzip JavaScript exceeds
 * the budget in specs/features/performance.md. Run after `npm run build`.
 */
import { readFile } from 'node:fs/promises';
import { gzipSync } from 'node:zlib';
import { activeLocales } from '@/domain/locale/active-locales';
import { parseContent } from '@/domain/content/parse-content';
import { siteConfigSchema } from '@/domain/site/site-config';
import { resolveDeployEnv } from '@/shared/config/deploy-env';
import { siteConfig as source } from '../content/site.config';

const BUDGET_BYTES = 200 * 1024;
const SCRIPT = /<script[^>]+src="([^"]+)"/g;

interface PrerenderManifest {
  readonly routes: Readonly<Record<string, { readonly compute?: string }>>;
}

const siteConfig = parseContent(siteConfigSchema, source, 'content/site.config.ts');
const locales = activeLocales({
  enabledLocales: siteConfig.enabledLocales,
  isProduction: resolveDeployEnv(process.env) === 'production',
});

const failures: string[] = [];

async function readJson<T>(file: string): Promise<T> {
  return JSON.parse(await readFile(file, 'utf8')) as T;
}

async function gzipScripts(htmlPath: string): Promise<number> {
  const html = await readFile(htmlPath, 'utf8');
  const sources = [...html.matchAll(SCRIPT)].map((match) => match[1] ?? '');
  let total = 0;
  for (const source of new Set(sources)) {
    if (!source.startsWith('/_next/')) continue;
    const file = `.next${source.slice('/_next'.length)}`;
    total += gzipSync(await readFile(file)).byteLength;
  }
  return total;
}

const manifest = await readJson<PrerenderManifest>('.next/prerender-manifest.json');

for (const locale of locales) {
  const route = `/${locale}`;
  const page = manifest.routes[route];
  if (page?.compute !== 'static') {
    failures.push(`${route} is not statically generated`);
    continue;
  }

  const bytes = await gzipScripts(`.next/server/app/${locale}.html`);
  const kib = (bytes / 1024).toFixed(1);
  console.log(`${route}: ${kib} KiB gzip JavaScript`);
  if (bytes > BUDGET_BYTES) {
    failures.push(`${route} ships ${kib} KiB of gzip JavaScript, over the 200 KiB budget`);
  }
}

if (failures.length > 0) {
  for (const failure of failures) console.error(failure);
  process.exit(1);
}
