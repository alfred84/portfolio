import { z } from 'zod';
import type { Locale } from './locale';

export const enabledLocalesSchema: z.ZodType<Locale[]> = z.custom<Locale[]>(() => {
  throw new Error('not implemented');
});

interface ActiveLocalesInput {
  readonly enabledLocales: readonly Locale[];
  readonly isProduction: boolean;
}

export function activeLocales(_input: ActiveLocalesInput): Locale[] {
  throw new Error('not implemented');
}
