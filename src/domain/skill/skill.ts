import { z } from 'zod';
import { orPlaceholder } from '../content/placeholder';

export const SKILL_CATEGORIES = [
  'frontend',
  'backend',
  'mobile-desktop',
  'cloud-devops',
  'data',
  'ai',
  'quality',
] as const;

const skillSchema = z.strictObject({
  name: orPlaceholder(z.string().min(1)),
  context: orPlaceholder(z.string().min(1).max(100)).optional(),
  projects: z.array(orPlaceholder(z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/))).optional(),
});

const category = z.array(skillSchema);

/** Skills grouped by category. Unknown fields, including levels, fail. */
export const skillsSchema = z.strictObject({
  frontend: category.optional(),
  backend: category.optional(),
  'mobile-desktop': category.optional(),
  'cloud-devops': category.optional(),
  data: category.optional(),
  ai: category.optional(),
  quality: category.optional(),
  needsReview: z.boolean().optional(),
});

export type Skill = z.infer<typeof skillSchema>;
export type SkillCategory = (typeof SKILL_CATEGORIES)[number];
export type Skills = z.infer<typeof skillsSchema>;
