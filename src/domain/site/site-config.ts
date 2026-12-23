import { z } from 'zod';

export const siteConfigSchema = z.custom<Record<string, unknown>>(() => {
  throw new Error('not implemented');
});
