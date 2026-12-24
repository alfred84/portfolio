import { describe, expect, it } from 'vitest';
import type { ContentRepository } from '@/application/content/content-repository';
import { loadProfile } from './load-profile';

const profile = {
  title: 'Senior software engineer',
  valueProposition: 'I design and ship reliable web products.',
  about: [
    'I build web products with a focus on maintainable architecture.',
    'I work closely with product and design to keep delivery predictable.',
  ],
  startYear: 2018,
  certifications: [],
};

function repository(documents: Awaited<ReturnType<ContentRepository['list']>>): ContentRepository {
  return {
    list: () => Promise.resolve(documents),
  };
}

describe('loadProfile', () => {
  it('HR-01: returns the parsed profile of the requested locale', async () => {
    const loaded = await loadProfile(
      repository([
        {
          collection: 'data',
          locale: 'en',
          slug: 'profile',
          file: 'content/en/profile.json',
          data: profile,
          body: '',
        },
      ]),
      'en',
    );

    expect(loaded).toEqual(profile);
  });

  it('HR-01: names the file when the profile is missing', async () => {
    await expect(loadProfile(repository([]), 'es')).rejects.toThrow('content/es/profile.json');
  });

  it('HR-05: names the field when the profile is invalid', async () => {
    await expect(
      loadProfile(
        repository([
          {
            collection: 'data',
            locale: 'en',
            slug: 'profile',
            file: 'content/en/profile.json',
            data: { ...profile, valueProposition: 'A'.repeat(141) },
            body: '',
          },
        ]),
        'en',
      ),
    ).rejects.toThrow('valueProposition');
  });
});
