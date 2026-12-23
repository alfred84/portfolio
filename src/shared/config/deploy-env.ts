export type DeployEnv = 'development' | 'preview' | 'production';

export function resolveDeployEnv(_source: Readonly<Record<string, string | undefined>>): DeployEnv {
  throw new Error('not implemented');
}
