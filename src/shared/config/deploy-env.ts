const DEPLOY_ENVS = ['development', 'preview', 'production'] as const;

export type DeployEnv = (typeof DEPLOY_ENVS)[number];

/**
 * Where the site runs: `DEPLOY_ENV`, then the value of the host, then `NODE_ENV`.
 * An unknown value counts as production, so a typo never publishes drafts.
 */
export function resolveDeployEnv(source: Readonly<Record<string, string | undefined>>): DeployEnv {
  const value = [source.DEPLOY_ENV, source.VERCEL_ENV, source.NODE_ENV].find(Boolean);
  return DEPLOY_ENVS.find((deployEnv) => deployEnv === value) ?? 'production';
}
