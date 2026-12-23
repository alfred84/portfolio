import type { DeployEnv } from './deploy-env';

interface Header {
  readonly key: string;
  readonly value: string;
}

export function securityHeaders(_deployEnv: DeployEnv): Header[] {
  throw new Error('not implemented');
}
