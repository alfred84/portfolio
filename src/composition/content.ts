import 'server-only';
import { statSync } from 'node:fs';
import path from 'node:path';
import { loadApproach } from '@/application/approach/load-approach';
import { loadExperience } from '@/application/experience/load-experience';
import { loadPinnedRepositories } from '@/application/github/load-pinned-repositories';
import { listProjects } from '@/application/projects/list-projects';
import { loadProject } from '@/application/projects/load-project';
import { loadProfile } from '@/application/profile/load-profile';
import { selectResumeFile } from '@/application/resume/select-resume-file';
import { loadSkills } from '@/application/skill/load-skills';
import type { Locale } from '@/domain/locale/locale';
import { createFileContentRepository } from '@/infrastructure/content/file-content-repository';
import { createGitHubRepositoryStats } from '@/infrastructure/github/github-repository-stats';
import { serverEnv } from '@/shared/config/env.server';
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

export function projects(locale: Locale, featuredOnly: boolean) {
  return listProjects(repository, locale, {
    featuredOnly,
    isProduction: serverEnv.deployEnv === 'production',
  });
}

export function caseStudy(locale: Locale, slug: string) {
  return loadProject(repository, locale, slug, {
    isProduction: serverEnv.deployEnv === 'production',
  });
}

export function pinnedRepositories(locale: Locale) {
  return loadPinnedRepositories(
    siteConfig.pinnedRepositories,
    locale,
    createGitHubRepositoryStats({ token: serverEnv.githubToken }),
  );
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
