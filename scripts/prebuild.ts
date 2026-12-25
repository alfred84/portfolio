/**
 * A production build cannot skip the strict content check (PB-09).
 * Preview and development builds stay on the warning mode, so unfinished
 * copy does not block local work.
 */
import { spawnSync } from 'node:child_process';

// `next build` always sets NODE_ENV=production, so that value cannot decide this.
const host = process.env.DEPLOY_ENV ?? process.env.VERCEL_ENV;
const mode = process.env.CHECK_PLACEHOLDERS;
const strict = mode === 'strict' || (host === 'production' && mode !== 'default');

if (!strict) process.exit(0);

const result = spawnSync('npx', ['tsx', 'scripts/content-check.ts', '--strict'], {
  stdio: 'inherit',
  shell: true,
});

process.exit(result.status ?? 1);
