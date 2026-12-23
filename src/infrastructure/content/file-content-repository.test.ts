// @vitest-environment node
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { createFileContentRepository } from './file-content-repository';

let root: string;

const write = (file: string, text: string) => {
  const target = path.join(root, file);
  mkdirSync(path.dirname(target), { recursive: true });
  writeFileSync(target, text);
};

beforeEach(() => {
  root = mkdtempSync(path.join(tmpdir(), 'content-'));
});

afterEach(() => {
  rmSync(root, { recursive: true, force: true });
});

describe('createFileContentRepository', () => {
  it('reads frontmatter and body of the MDX files of a language, sorted by slug', async () => {
    write('content/en/projects/zeta.mdx', '---\ntitle: Zeta\ndraft: true\n---\n\n## Challenge\n');
    write('content/en/projects/alpha.mdx', '---\r\ntitle: Alpha\r\n---\r\nText\r\n');
    write('content/es/projects/alpha.mdx', '---\ntitle: Alfa\n---\n');
    write('content/en/projects/notes.txt', 'ignored');

    const documents = await createFileContentRepository(root).list('projects', 'en');

    expect(documents.map(({ slug }) => slug)).toEqual(['alpha', 'zeta']);
    expect(documents[1]).toEqual({
      collection: 'projects',
      locale: 'en',
      slug: 'zeta',
      file: 'content/en/projects/zeta.mdx',
      data: { title: 'Zeta', draft: true },
      body: '## Challenge',
    });
  });

  it('keeps dates as text, so no time zone can move them', async () => {
    write('content/en/blog/post.mdx', '---\npublishedAt: 2026-12-23\nstart: 2023-04\n---\n');

    const [post] = await createFileContentRepository(root).list('blog', 'en');

    expect(post?.data).toEqual({ publishedAt: '2026-12-23', start: '2023-04' });
  });

  it('reads the JSON files of a language', async () => {
    write('content/en/profile.json', '{ "title": "Engineer" }');

    const documents = await createFileContentRepository(root).list('data', 'en');

    expect(documents).toEqual([
      {
        collection: 'data',
        locale: 'en',
        slug: 'profile',
        file: 'content/en/profile.json',
        data: { title: 'Engineer' },
        body: '',
      },
    ]);
  });

  it('returns nothing for a collection without files', async () => {
    expect(await createFileContentRepository(root).list('blog', 'es')).toEqual([]);
  });

  it.each([
    ['content/en/projects/broken.mdx', '---\ntitle: "open\n---\n'],
    ['content/en/projects/plain.mdx', '# No frontmatter\n'],
    ['content/en/broken.json', '{ "title": '],
  ])('names the file %s when it cannot be read', async (file, text) => {
    write(file, text);
    const collection = file.endsWith('.json') ? 'data' : 'projects';

    await expect(createFileContentRepository(root).list(collection, 'en')).rejects.toThrow(file);
  });
});
