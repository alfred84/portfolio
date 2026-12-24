import type { Locale } from '@/domain/locale/locale';
import type { Profile } from '@/domain/profile/profile';
import type { ContentRepository } from '../content/content-repository';

export async function loadProfile(
  _repository: ContentRepository,
  _locale: Locale,
): Promise<Profile> {
  return Promise.resolve({ title: '', valueProposition: '' });
}
