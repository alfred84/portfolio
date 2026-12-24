import { z } from 'zod';
import { orPlaceholder } from '../content/placeholder';

const title = orPlaceholder(z.string().min(1));
const valueProposition = orPlaceholder(z.string().min(1).max(140));

/** Facts of the author that appear in the hero. */
export const profileSchema = z.strictObject({
  title,
  valueProposition,
  needsReview: z.boolean().optional(),
});

export type Profile = z.infer<typeof profileSchema>;
