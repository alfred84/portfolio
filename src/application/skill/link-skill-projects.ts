import type { Project } from '@/domain/project/project';
import type { Skill, SkillCategory, Skills } from '@/domain/skill/skill';

type SkillInput = Skill & { readonly projects?: readonly string[] };

export type SkillsInput = Partial<Record<SkillCategory, readonly SkillInput[]>> &
  Pick<Skills, 'needsReview'>;

export interface LinkedProject {
  readonly slug: string;
  readonly title: string;
}

export interface LinkedSkill {
  readonly name: string;
  readonly context?: string;
  readonly projects?: readonly LinkedProject[];
}

export type LinkedSkills = Partial<Record<SkillCategory, readonly LinkedSkill[]>> &
  Pick<Skills, 'needsReview'>;

/** Resolves skill project slugs to visible case studies. */
export function linkSkillProjects(
  _skills: SkillsInput,
  _projects: readonly Pick<Project, 'slug' | 'title'>[],
): LinkedSkills {
  throw new Error('not implemented');
}
