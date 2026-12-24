import type { Locale } from '@/domain/locale/locale';

export interface ResumeFile {
  readonly path: string;
  readonly fileName: string;
}

export interface ResumeFiles {
  readonly en?: ResumeFile;
  readonly es?: ResumeFile;
}

export interface SelectedResumeFile extends ResumeFile {
  readonly language: Locale;
}

/** Spanish first on the Spanish page; otherwise the English file. */
export function selectResumeFile(
  locale: Locale,
  files: ResumeFiles | undefined,
): SelectedResumeFile | undefined {
  if (!files) return undefined;
  if (locale === 'es' && files.es) return { ...files.es, language: 'es' };
  if (files.en) return { ...files.en, language: 'en' };
  return undefined;
}
