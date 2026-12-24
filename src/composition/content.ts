import 'server-only';
import { statSync } from 'node:fs';
import path from 'node:path';
import { loadApproach } from '@/application/approach/load-approach';
import { loadExperience } from '@/application/experience/load-experience';
import { loadProfile } from '@/application/profile/load-profile';
import { selectResumeFile } from '@/application/resume/select-resume-file';
import { loadSkills } from '@/application/skill/load-skills';
import type { Locale } from '@/domain/locale/locale';
import { createFileContentRepository } from '@/infrastructure/content/file-content-repository';
import { siteConfig } from './site';

const repository = createFileContentRepository(path.resolve(process.cwd()));

export function profile(locale: Locale) {
  return loadProfile(repository, locale);
}

export function skills(locale: Locale) {
  return loadSkills(repository, locale);
}

export function experience(locale: Locale) {
  return loadExperience(repository, locale);
}

export function approach(locale: Locale) {
  return loadApproach(repository, locale);
}

export function resumeDownload(locale: Locale) {
  const selected = selectResumeFile(locale, siteConfig.resume);
  if (!selected) return undefined;

  const file = path.join(process.cwd(), 'public', selected.path.replace(/^\//, ''));
  return {
    href: selected.path,
    fileName: selected.fileName,
    language: selected.language,
    sizeBytes: statSync(file).size,
  };
}
