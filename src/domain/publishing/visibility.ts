import { z } from 'zod';

/** Part of every project and post. Required, so nothing is published by omission. */
export const publishableSchema = z.object({ draft: z.boolean() });

type Publishable = Readonly<z.infer<typeof publishableSchema>>;

/** The only rule that decides whether pages, listings, sitemap and feeds include an item. */
export function isVisible(
  { draft }: Publishable,
  { isProduction }: { readonly isProduction: boolean },
): boolean {
  return !draft || !isProduction;
}
