import { z } from 'zod';

export const SKILL_CATEGORIES = [
  'frontend',
  'backend',
  'mobile-desktop',
  'cloud-devops',
  'data',
  'ai',
  'quality',
] as const;

export const skillsSchema = z.never();

export interface Skill {
  readonly name: string;
  readonly context?: string;
}

export type SkillCategory = (typeof SKILL_CATEGORIES)[number];

export type Skills = Partial<Record<SkillCategory, readonly Skill[]>>;
