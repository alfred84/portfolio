import type { ContentDocument, ContentCollection } from '@/domain/content/content-document';
import type { Locale } from '@/domain/locale/locale';

/** Source of the author's content. Values are raw: each use case parses them with its schema. */
export interface ContentRepository {
  /** Documents of one collection, sorted by slug. Empty when the collection has none. */
  list(collection: ContentCollection, locale: Locale): Promise<ContentDocument[]>;
}
