import 'server-only';
import { resolveDeployEnv } from './deploy-env';

/** Environment that only the server may read. Importing it from a client file fails the build. */
export const serverEnv = {
  deployEnv: resolveDeployEnv(process.env),
  /** Optional. Raises the GitHub API rate limit. The site builds without it. */
  githubToken: process.env.GITHUB_TOKEN === '' ? undefined : process.env.GITHUB_TOKEN,
} as const;
