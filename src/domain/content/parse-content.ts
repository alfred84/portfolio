import type { z } from 'zod';

export function parseContent<T>(_schema: z.ZodType<T>, _value: unknown, _file: string): T {
  throw new Error('not implemented');
}
