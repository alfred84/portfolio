import { describe, expect, it } from 'vitest';
import { resolveDeployEnv } from './deploy-env';

describe('resolveDeployEnv', () => {
  it.each(['development', 'preview', 'production'] as const)(
    'PB-04: uses DEPLOY_ENV=%s before anything else',
    (value) => {
      expect(
        resolveDeployEnv({ DEPLOY_ENV: value, VERCEL_ENV: 'production', NODE_ENV: 'development' }),
      ).toBe(value);
    },
  );

  it('PB-04: falls back to the host, then to NODE_ENV', () => {
    expect(resolveDeployEnv({ VERCEL_ENV: 'preview', NODE_ENV: 'production' })).toBe('preview');
    expect(resolveDeployEnv({ NODE_ENV: 'development' })).toBe('development');
    expect(resolveDeployEnv({ NODE_ENV: 'production' })).toBe('production');
  });

  it('PB-04: treats an empty value as unset', () => {
    expect(resolveDeployEnv({ DEPLOY_ENV: '', VERCEL_ENV: 'preview' })).toBe('preview');
  });

  it.each([
    ['a misspelled value', { DEPLOY_ENV: 'prewiew', NODE_ENV: 'development' }],
    ['an unknown host value', { VERCEL_ENV: 'staging', NODE_ENV: 'development' }],
    ['no value at all', {}],
  ])('PB-04: counts %s as production', (_case, source) => {
    expect(resolveDeployEnv(source)).toBe('production');
  });
});
