import type { Project } from '@/domain/project/project';
import {
  SKILL_CATEGORIES,
  type Skill,
  type SkillCategory,
  type Skills,
} from '@/domain/skill/skill';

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

const MAX_LINKS = 3;

/** Resolves skill project slugs to visible case studies. */
export function linkSkillProjects(
  skills: SkillsInput,
  projects: readonly Pick<Project, 'slug' | 'title'>[],
): LinkedSkills {
  const bySlug = new Map(projects.map((project) => [project.slug, project]));
  const linked: LinkedSkills = { needsReview: skills.needsReview };

  for (const category of SKILL_CATEGORIES) {
    const items = skills[category];
    if (!items) continue;

    linked[category] = items.map((skill) => ({
      name: skill.name,
      context: skill.context,
      projects: (skill.projects ?? [])
        .flatMap((slug) => {
          const project = bySlug.get(slug);
          return project ? [{ slug: project.slug, title: project.title }] : [];
        })
        .slice(0, MAX_LINKS),
    }));
  }

  return linked;
}
