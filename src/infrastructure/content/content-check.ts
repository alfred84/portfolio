import type { ContentDocument } from '@/domain/content/content-document';
import type { Locale } from '@/domain/locale/locale';

export interface ContentCheckInput {
  readonly enabledLocales: readonly Locale[];
  readonly siteConfig: unknown;
  readonly messages: Readonly<Record<Locale, unknown>>;
  /** Keys of the Spanish messages that the author has not approved yet. */
  readonly unreviewedMessages: readonly string[];
  readonly documents: readonly ContentDocument[];
}

export interface Finding {
  readonly severity: 'error' | 'warning';
  readonly file: string;
  readonly field?: string;
  readonly message: string;
}

export function checkContent(
  _input: ContentCheckInput,
  _options: { readonly strict: boolean },
): Finding[] {
  throw new Error('not implemented');
}
