import { describe, expect, it } from 'vitest';
import { parseEnv } from './env';

describe('parseEnv', () => {
  it('returns the configured site URL', () => {
    const env = parseEnv({
      NODE_ENV: 'production',
      NEXT_PUBLIC_SITE_URL: 'https://example.com',
    });

    expect(env.NEXT_PUBLIC_SITE_URL).toBe('https://example.com');
  });

  it.each([undefined, ''])('falls back to localhost outside production when it is %j', (value) => {
    const env = parseEnv({ NODE_ENV: 'development', NEXT_PUBLIC_SITE_URL: value });

    expect(env.NEXT_PUBLIC_SITE_URL).toBe('http://localhost:3000');
  });

  it.each([undefined, ''])('names the missing variable in production when it is %j', (value) => {
    expect(() => parseEnv({ NODE_ENV: 'production', NEXT_PUBLIC_SITE_URL: value })).toThrow(
      /NEXT_PUBLIC_SITE_URL/,
    );
  });

  it.each(['not-a-url', 'ftp://example.com'])('rejects %s as a site URL', (value) => {
    expect(() => parseEnv({ NODE_ENV: 'development', NEXT_PUBLIC_SITE_URL: value })).toThrow(
      /NEXT_PUBLIC_SITE_URL/,
    );
  });

  it('never includes the received value in the error message', () => {
    const parse = () =>
      parseEnv({ NODE_ENV: 'production', NEXT_PUBLIC_SITE_URL: 'secret-looking-value' });

    expect(parse).toThrow(/^(?!.*secret-looking-value).*NEXT_PUBLIC_SITE_URL/s);
  });
});
