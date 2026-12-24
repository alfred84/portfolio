import type { DeployEnv } from '@/shared/config/deploy-env';

/** The page is a review tool. Preview and production must not serve it. */
export function isDesignPreviewEnabled(deployEnv: DeployEnv): boolean {
  return deployEnv === 'development';
}
