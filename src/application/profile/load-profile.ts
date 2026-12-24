import { parseContent } from '@/domain/content/parse-content';
import type { Locale } from '@/domain/locale/locale';
import { profileSchema, type Profile } from '@/domain/profile/profile';
import type { ContentRepository } from '../content/content-repository';

export async function loadProfile(repository: ContentRepository, locale: Locale): Promise<Profile> {
  const file = `content/${locale}/profile.json`;
  const document = (await repository.list('data', locale)).find(({ slug }) => slug === 'profile');
  if (!document) throw new Error(`Missing ${file}`);

  return parseContent(profileSchema, document.data, document.file);
}
