import { z } from 'zod';

const MARK = 'TODO(me)';

/** Whether a text still waits for a fact from the author. */
export function isPlaceholder(value: string): boolean {
  return value.includes(MARK);
}

/** A value of the schema, or a text that starts with `TODO(me)` until the fact is known. */
export function orPlaceholder(schema: z.ZodType<string>) {
  return z.string().superRefine((value, context) => {
    if (value.startsWith(MARK)) return;
    for (const { message } of schema.safeParse(value).error?.issues ?? []) {
      context.addIssue({ code: 'custom', message });
    }
  });
}
