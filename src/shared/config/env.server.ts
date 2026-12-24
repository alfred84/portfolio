import 'server-only';
import { resolveDeployEnv } from './deploy-env';

/** Environment that only the server may read. Importing it from a client file fails the build. */
export const serverEnv = {
  deployEnv: resolveDeployEnv(process.env),
} as const;
