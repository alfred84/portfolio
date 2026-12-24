import type { DeployEnv } from '@/shared/config/deploy-env';

export function isDesignPreviewEnabled(_deployEnv: DeployEnv): boolean {
  return false;
}
