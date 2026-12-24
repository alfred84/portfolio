import { describe, expect, it } from 'vitest';
import type { DeployEnv } from './deploy-env';
import { securityHeaders } from './security-headers';

const CSP = 'Content-Security-Policy-Report-Only';
const TURNSTILE = 'https://challenges.cloudflare.com';

function headersFor(deployEnv: DeployEnv) {
  return new Map(securityHeaders(deployEnv).map(({ key, value }) => [key, value]));
}

function policyFor(deployEnv: DeployEnv) {
  const directives = (headersFor(deployEnv).get(CSP) ?? '').split('; ');
  return new Map(
    directives.map((directive) => {
      const [name = '', ...sources] = directive.split(' ');
      return [name, sources] as const;
    }),
  );
}

describe('securityHeaders', () => {
  it('SC-01: sets the documented values', () => {
    const headers = headersFor('production');

    expect(headers.get('X-Content-Type-Options')).toBe('nosniff');
    expect(headers.get('Referrer-Policy')).toBe('strict-origin-when-cross-origin');
    expect(headers.get('X-Frame-Options')).toBe('DENY');
    expect(headers.get('Permissions-Policy')).toBe(
      'camera=(), microphone=(), geolocation=(), payment=()',
    );
  });

  it('SC-01: asks for HTTPS only in production', () => {
    expect(headersFor('production').get('Strict-Transport-Security')).toBe(
      'max-age=63072000; includeSubDomains',
    );
    expect(headersFor('preview').has('Strict-Transport-Security')).toBe(false);
    expect(headersFor('development').has('Strict-Transport-Security')).toBe(false);
  });

  it('SC-09: reports violations without blocking', () => {
    expect(headersFor('production').has(CSP)).toBe(true);
    expect(headersFor('production').has('Content-Security-Policy')).toBe(false);
  });

  it('SC-02: closes everything that the site does not use', () => {
    const policy = policyFor('production');

    expect(policy.get('default-src')).toEqual(["'self'"]);
    expect(policy.get('object-src')).toEqual(["'none'"]);
    expect(policy.get('base-uri')).toEqual(["'self'"]);
    expect(policy.get('form-action')).toEqual(["'self'"]);
    expect(policy.get('frame-ancestors')).toEqual(["'none'"]);
    expect(policy.get('connect-src')).toEqual(["'self'"]);
  });

  it('SC-02: allows Turnstile as the only other origin', () => {
    const policy = policyFor('production');
    const origins = [...policy.values()].flat().filter((source) => source.includes('//'));

    expect(new Set(origins)).toEqual(new Set([TURNSTILE]));
    expect(policy.get('script-src')).toContain(TURNSTILE);
    expect(policy.get('frame-src')).toEqual([TURNSTILE]);
  });

  it('SC-02: allows eval only in development', () => {
    expect(policyFor('development').get('script-src')).toContain("'unsafe-eval'");
    expect(policyFor('preview').get('script-src')).not.toContain("'unsafe-eval'");
    expect(policyFor('production').get('script-src')).not.toContain("'unsafe-eval'");
  });
});
