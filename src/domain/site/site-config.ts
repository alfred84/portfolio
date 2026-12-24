import { z } from 'zod';
import { availabilitySchema } from '../availability/availability';
import { orPlaceholder } from '../content/placeholder';
import { enabledLocalesSchema } from '../locale/active-locales';

const webAddress = z.url({ protocol: /^https$/ });
const githubRepositoryUrl = webAddress.refine((value) => {
  const address = new URL(value);
  const parts = address.pathname.split('/').filter(Boolean);
  return address.hostname === 'github.com' && parts.length === 2;
});
const localizedText = z.strictObject({
  en: orPlaceholder(z.string().min(1)),
  es: orPlaceholder(z.string().min(1)),
});
const pinnedRepositorySchema = z.strictObject({
  name: orPlaceholder(z.string().min(1)),
  url: orPlaceholder(githubRepositoryUrl),
  tech: z.array(orPlaceholder(z.string().min(1))).min(1),
  description: localizedText,
});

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
  pinnedRepositories: z.array(pinnedRepositorySchema).optional(),
});

export type SiteConfig = z.infer<typeof siteConfigSchema>;
