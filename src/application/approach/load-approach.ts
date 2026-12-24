import { parseContent } from '@/domain/content/parse-content';
import { approachSchema, type Approach } from '@/domain/approach/approach';
import type { Locale } from '@/domain/locale/locale';
import type { ContentRepository } from '../content/content-repository';

export async function loadApproach(
  repository: ContentRepository,
  locale: Locale,
): Promise<Approach> {
  const file = `content/${locale}/approach.json`;
  const document = (await repository.list('data', locale)).find(({ slug }) => slug === 'approach');
  if (!document) throw new Error(`Missing ${file}`);

  return parseContent(approachSchema, document.data, document.file);
}
