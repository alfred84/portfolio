import type { Locale } from '@/domain/locale/locale';

/** `data` holds the JSON files directly under the language, such as the profile. */
export type ContentCollection = 'projects' | 'blog' | 'data';

export interface ContentDocument {
  readonly collection: ContentCollection;
  readonly locale: Locale;
  /** File name without its extension. */
  readonly slug: string;
  /** Path from the repository root, for error messages. */
  readonly file: string;
  /** Frontmatter or JSON, not validated yet. */
  readonly data: unknown;
  /** Markdown after the frontmatter. Empty for JSON files. */
  readonly body: string;
}
