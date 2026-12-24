import { describe, expect, it } from 'vitest';
import type { ContentRepository } from '@/application/content/content-repository';
import { loadSkills } from './load-skills';

const skills = {
  frontend: [{ name: 'TypeScript', context: 'Application code and tests' }],
};

function repository(documents: Awaited<ReturnType<ContentRepository['list']>>): ContentRepository {
  return {
    list: () => Promise.resolve(documents),
  };
}

describe('loadSkills', () => {
  it('SK-02: returns the parsed skills of the requested locale', async () => {
    const loaded = await loadSkills(
      repository([
        {
          collection: 'data',
          locale: 'en',
          slug: 'skills',
          file: 'content/en/skills.json',
          data: skills,
          body: '',
        },
      ]),
      'en',
    );

    expect(loaded).toEqual(skills);
  });

  it('SK-02: names the file when the skills document is missing', async () => {
    await expect(loadSkills(repository([]), 'es')).rejects.toThrow('content/es/skills.json');
  });

  it('SK-03: names the field when a skill has a level', async () => {
    await expect(
      loadSkills(
        repository([
          {
            collection: 'data',
            locale: 'en',
            slug: 'skills',
            file: 'content/en/skills.json',
            data: { frontend: [{ name: 'TypeScript', level: 5 }] },
            body: '',
          },
        ]),
        'en',
      ),
    ).rejects.toThrow('frontend.0');
  });
});
