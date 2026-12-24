import 'server-only';
import path from 'node:path';
import { loadApproach } from '@/application/approach/load-approach';
import { loadExperience } from '@/application/experience/load-experience';
import { loadProfile } from '@/application/profile/load-profile';
import { loadSkills } from '@/application/skill/load-skills';
import type { Locale } from '@/domain/locale/locale';
import { createFileContentRepository } from '@/infrastructure/content/file-content-repository';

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
