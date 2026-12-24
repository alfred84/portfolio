import { parseContent } from '@/domain/content/parse-content';
import type { Locale } from '@/domain/locale/locale';
import { skillsSchema, type Skills } from '@/domain/skill/skill';
import type { ContentRepository } from '../content/content-repository';

export async function loadSkills(repository: ContentRepository, locale: Locale): Promise<Skills> {
  const file = `content/${locale}/skills.json`;
  const document = (await repository.list('data', locale)).find(({ slug }) => slug === 'skills');
  if (!document) throw new Error(`Missing ${file}`);

  return parseContent(skillsSchema, document.data, document.file);
}
