import { z } from 'zod';
import { orPlaceholder } from '../content/placeholder';

const title = orPlaceholder(z.string().min(1));
const valueProposition = orPlaceholder(z.string().min(1).max(140));
const paragraph = orPlaceholder(z.string().min(1));
const year = z.union([
  z.number().int().gte(1950),
  z.string().refine((value) => value.startsWith('TODO(me)'), {
    error: 'must be a year or a TODO(me) placeholder',
  }),
]);
const webAddress = z.url({ protocol: /^https$/ });

const certificationSchema = z.strictObject({
  name: paragraph,
  issuer: paragraph,
  year,
  url: orPlaceholder(webAddress).optional(),
});

/** Facts of the author that appear in the hero and the about section. */
export const profileSchema = z.strictObject({
  title,
  valueProposition,
  about: z.array(paragraph).min(2).max(4),
  startYear: year,
  certifications: z.array(certificationSchema),
  needsReview: z.boolean().optional(),
});

export type Profile = z.infer<typeof profileSchema>;
export type Certification = z.infer<typeof certificationSchema>;
