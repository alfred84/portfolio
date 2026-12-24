import { describe, expect, it } from 'vitest';
import type { ContentRepository } from '@/application/content/content-repository';
import { loadApproach } from './load-approach';

const statement = { text: 'Domain rules stay independent of the framework.' };

const approach = {
  architecture: [statement, statement],
  quality: [statement, statement],
  methodology: [statement, statement],
  'security-accessibility': [statement, statement],
};

function repository(documents: Awaited<ReturnType<ContentRepository['list']>>): ContentRepository {
  return { list: () => Promise.resolve(documents) };
}

describe('loadApproach', () => {
  it('EA-02: returns the parsed approach of the requested locale', async () => {
    const loaded = await loadApproach(
      repository([
        {
          collection: 'data',
          locale: 'en',
          slug: 'approach',
          file: 'content/en/approach.json',
          data: approach,
          body: '',
        },
      ]),
      'en',
    );

    expect(loaded).toEqual(approach);
  });

  it('EA-01: names the file when the approach document is missing', async () => {
    await expect(loadApproach(repository([]), 'es')).rejects.toThrow('content/es/approach.json');
  });
});
