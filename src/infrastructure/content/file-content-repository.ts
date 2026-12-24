import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { parse as parseYaml } from 'yaml';
import type { ContentRepository } from '@/application/content/content-repository';
import type { ContentCollection } from '@/domain/content/content-document';

const FRONTMATTER = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/;

function parseMdx(text: string): { data: unknown; body: string } {
  const match = FRONTMATTER.exec(text);
  if (!match) throw new Error('the file must start with frontmatter between "---" lines');

  // Dates stay text, because YAML 1.2 has no date type.
  return { data: parseYaml(match[1] ?? ''), body: text.slice(match[0].length).trim() };
}

function parseJson(text: string): { data: unknown; body: string } {
  return { data: JSON.parse(text), body: '' };
}

async function listFiles(folder: string, extension: string): Promise<string[]> {
  try {
    const names = await readdir(folder);
    return names.filter((name) => name.endsWith(extension)).sort();
  } catch (error) {
    if (error instanceof Error && 'code' in error && error.code === 'ENOENT') return [];
    throw error;
  }
}

function locate(collection: ContentCollection) {
  return collection === 'data'
    ? { folder: '', extension: '.json', parse: parseJson }
    : { folder: `/${collection}`, extension: '.mdx', parse: parseMdx };
}

/** Reads `content/<locale>` below the given folder. */
export function createFileContentRepository(root: string): ContentRepository {
  return {
    async list(collection, locale) {
      const { folder, extension, parse } = locate(collection);
      const directory = `content/${locale}${folder}`;
      const names = await listFiles(path.join(root, directory), extension);

      return Promise.all(
        names.map(async (name) => {
          const file = `${directory}/${name}`;
          const text = await readFile(path.join(root, file), 'utf8');
          try {
            const slug = path.basename(name, extension);
            return { collection, locale, slug, file, ...parse(text) };
          } catch (cause) {
            const reason = cause instanceof Error ? cause.message : String(cause);
            throw new Error(`Cannot read ${file}: ${reason}`, { cause });
          }
        }),
      );
    },
  };
}
