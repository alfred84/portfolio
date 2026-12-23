import { z } from 'zod';

export const availabilitySchema = z.custom<Record<string, unknown>>(() => {
  throw new Error('not implemented');
});
