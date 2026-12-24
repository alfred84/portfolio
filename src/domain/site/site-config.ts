import { z } from 'zod';
import { availabilitySchema } from '../availability/availability';
import { orPlaceholder } from '../content/placeholder';
import { enabledLocalesSchema } from '../locale/active-locales';

const webAddress = z.url({ protocol: /^https$/ });

/** Facts that do not depend on the language. Unknown fields fail, to catch misspelled ones. */
export const siteConfigSchema = z.strictObject({
  name: z.string().min(1),
  enabledLocales: enabledLocalesSchema,
  links: z.strictObject({
    github: orPlaceholder(webAddress),
    linkedin: orPlaceholder(webAddress),
    email: orPlaceholder(z.email()),
    repository: orPlaceholder(webAddress),
  }),
  availability: availabilitySchema,
  resume: z
    .strictObject({
      en: z
        .strictObject({
          path: z.string().regex(/^\/.+\.pdf$/),
          fileName: z.string().min(1),
        })
        .optional(),
      es: z
        .strictObject({
          path: z.string().regex(/^\/.+\.pdf$/),
          fileName: z.string().min(1),
        })
        .optional(),
    })
    .optional(),
});

export type SiteConfig = z.infer<typeof siteConfigSchema>;
