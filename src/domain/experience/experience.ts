import { z } from 'zod';
import { isPlaceholder, orPlaceholder } from '../content/placeholder';

const text = orPlaceholder(z.string().min(1));
const month = orPlaceholder(
  z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, 'must be a month such as 2024-03'),
);

const roleSchema = z
  .strictObject({
    title: text,
    confidential: z.boolean(),
    company: text.optional(),
    description: text.optional(),
    start: month,
    end: month.nullable().optional(),
    location: text.optional(),
    remote: z.boolean(),
    highlights: z.array(text).min(2).max(3),
  })
  .superRefine((role, context) => {
    if (role.confidential) {
      if (role.company !== undefined) {
        context.addIssue({ code: 'custom', path: ['company'], message: 'must be omitted' });
      }
      if (role.description === undefined) {
        context.addIssue({ code: 'custom', path: ['description'], message: 'is required' });
      }
    } else if (role.company === undefined) {
      context.addIssue({ code: 'custom', path: ['company'], message: 'is required' });
    }
    if (
      role.end &&
      !isPlaceholder(role.start) &&
      !isPlaceholder(role.end) &&
      role.end < role.start
    ) {
      context.addIssue({
        code: 'custom',
        path: ['end'],
        message: 'must not be before the start date',
      });
    }
  });

export const experienceSchema = z.strictObject({
  roles: z.array(roleSchema).min(1),
  needsReview: z.boolean().optional(),
});

export type Role = z.infer<typeof roleSchema>;
export type Experience = z.infer<typeof experienceSchema>;

const isCurrent = (role: Role) => role.end == null;

/** Current roles first, then start date newest first. */
export function sortRoles(roles: readonly Role[]): Role[] {
  return [...roles].sort((left, right) => {
    if (isCurrent(left) !== isCurrent(right)) return isCurrent(left) ? -1 : 1;
    return right.start.localeCompare(left.start);
  });
}
