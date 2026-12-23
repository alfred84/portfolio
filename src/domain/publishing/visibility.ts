import { z } from 'zod';

export const publishableSchema = z.custom<{ draft: boolean }>(() => {
  throw new Error('not implemented');
});

export function isVisible(
  _item: { readonly draft: boolean },
  _site: { readonly isProduction: boolean },
): boolean {
  throw new Error('not implemented');
}
