import { parseContent } from '@/domain/content/parse-content';
import { experienceSchema, type Experience } from '@/domain/experience/experience';
import type { Locale } from '@/domain/locale/locale';
import type { ContentRepository } from '../content/content-repository';

export async function loadExperience(
  repository: ContentRepository,
  locale: Locale,
): Promise<Experience> {
  const file = `content/${locale}/experience.json`;
  const document = (await repository.list('data', locale)).find(
    ({ slug }) => slug === 'experience',
  );
  if (!document) throw new Error(`Missing ${file}`);

  return parseContent(experienceSchema, document.data, document.file);
}
