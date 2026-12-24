import type { DeployEnv } from './deploy-env';

interface Header {
  readonly key: string;
  readonly value: string;
}

const TURNSTILE = 'https://challenges.cloudflare.com';

/**
 * One policy for all pages, because they are static. `'unsafe-inline'` for scripts
 * is a decision with a known cost: see docs/adr/002-content-security-policy.md.
 */
function contentSecurityPolicy(deployEnv: DeployEnv): string {
  // React and the bundler need eval in development only.
  const evalInDevelopment = deployEnv === 'development' ? ["'unsafe-eval'"] : [];

  const directives: Record<string, readonly string[]> = {
    'default-src': ["'self'"],
    'script-src': ["'self'", "'unsafe-inline'", TURNSTILE, ...evalInDevelopment],
    'style-src': ["'self'", "'unsafe-inline'"],
    'img-src': ["'self'", 'data:'],
    'font-src': ["'self'"],
    'connect-src': ["'self'"],
    'frame-src': [TURNSTILE],
    'object-src': ["'none'"],
    'base-uri': ["'self'"],
    'form-action': ["'self'"],
    'frame-ancestors': ["'none'"],
  };

  return Object.entries(directives)
    .map(([name, sources]) => [name, ...sources].join(' '))
    .join('; ');
}

/** Headers of every response. The values are documented in specs/features/security.md. */
export function securityHeaders(deployEnv: DeployEnv): Header[] {
  const headers: Header[] = [
    // Report-Only until the exit criteria of SC-09 are met.
    { key: 'Content-Security-Policy-Report-Only', value: contentSecurityPolicy(deployEnv) },
    { key: 'X-Content-Type-Options', value: 'nosniff' },
    { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
    { key: 'X-Frame-Options', value: 'DENY' },
    {
      key: 'Permissions-Policy',
      value: 'camera=(), microphone=(), geolocation=(), payment=()',
    },
  ];

  if (deployEnv === 'production') {
    headers.push({
      key: 'Strict-Transport-Security',
      value: 'max-age=63072000; includeSubDomains',
    });
  }
  return headers;
}
