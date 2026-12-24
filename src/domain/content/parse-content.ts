import type { z } from 'zod';

/**
 * Validates content written by the author.
 *
 * @throws Error naming the file and every invalid field, which stops the build.
 */
export function parseContent<T>(schema: z.ZodType<T>, value: unknown, file: string): T {
  const result = schema.safeParse(value);
  if (result.success) return result.data;

  const problems = result.error.issues.map(
    ({ path, message }) => `- ${path.join('.')}: ${message}`,
  );
  throw new Error([`Invalid content in ${file}`, ...problems].join('\n'));
}
