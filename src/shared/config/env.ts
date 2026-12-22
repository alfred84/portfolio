export interface Env {
  readonly NEXT_PUBLIC_SITE_URL: string;
}

export function parseEnv(_source: Readonly<Record<string, string | undefined>>): Env {
  throw new Error('not implemented');
}
