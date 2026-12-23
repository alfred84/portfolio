import { z } from 'zod';

const LOCAL_SITE_URL = 'http://localhost:3000';

const siteUrl = z.url({ protocol: /^https?$/ });

export interface Env {
  /** Public origin of the site, used for canonical URLs and social cards. */
  readonly NEXT_PUBLIC_SITE_URL: string;
}

/**
 * Validates environment variables. Empty strings count as missing, because
 * that is how unset entries copied from `.env.example` arrive.
 *
 * @throws Error naming every invalid variable. Received values are never
 * included, so secrets cannot leak into logs.
 */
export function parseEnv(source: Readonly<Record<string, string | undefined>>): Env {
  const isProduction = source.NODE_ENV === 'production';
  const schema = z.object({
    NEXT_PUBLIC_SITE_URL: isProduction ? siteUrl : siteUrl.default(LOCAL_SITE_URL),
  });

  const present = Object.fromEntries(Object.entries(source).filter(([, value]) => value !== ''));
  const result = schema.safeParse(present);

  if (!result.success) {
    const names = result.error.issues.map((issue) => issue.path.join('.'));
    throw new Error(
      `Missing or invalid environment variables: ${names.join(', ')}. See .env.example.`,
    );
  }

  return result.data;
}

export const env = parseEnv({
  NODE_ENV: process.env.NODE_ENV,
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
});
