import { z } from 'zod';

export const experienceSchema = z.never();

export interface Role {
  readonly title: string;
  readonly confidential: boolean;
  readonly company?: string;
  readonly description?: string;
  readonly start: string;
  readonly end?: string | null;
  readonly location?: string;
  readonly remote: boolean;
  readonly highlights: readonly string[];
}

export interface Experience {
  readonly roles: readonly Role[];
  readonly needsReview?: boolean;
}

/** Current roles first, then start date newest first. */
export function sortRoles(_roles: readonly Role[]): Role[] {
  return [];
}
