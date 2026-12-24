import { describe, expect, it } from 'vitest';
import type { ContentRepository } from '@/application/content/content-repository';
import { loadExperience } from './load-experience';

const experience = {
  roles: [
    {
      title: 'Staff engineer',
      confidential: false,
      company: 'Public Co',
      start: '2024-03',
      end: null,
      remote: true,
      highlights: ['Led the rewrite.', 'Cut the release cycle.'],
    },
  ],
};

function repository(documents: Awaited<ReturnType<ContentRepository['list']>>): ContentRepository {
  return { list: () => Promise.resolve(documents) };
}

describe('loadExperience', () => {
  it('EX-02: returns the parsed roles of the requested locale', async () => {
    const loaded = await loadExperience(
      repository([
        {
          collection: 'data',
          locale: 'en',
          slug: 'experience',
          file: 'content/en/experience.json',
          data: experience,
          body: '',
        },
      ]),
      'en',
    );

    expect(loaded).toEqual(experience);
  });

  it('EX-02: names the file when experience is missing', async () => {
    await expect(loadExperience(repository([]), 'es')).rejects.toThrow(
      'content/es/experience.json',
    );
  });
});
