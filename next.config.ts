import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';
import { resolveDeployEnv } from './src/shared/config/deploy-env';
import { securityHeaders } from './src/shared/config/security-headers';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  experimental: {
    // The root layout is inside `[locale]`, so other addresses need their own 404 page.
    globalNotFound: true,
  },
  headers: () => [{ source: '/:path*', headers: securityHeaders(resolveDeployEnv(process.env)) }],
};

const withNextIntl = createNextIntlPlugin('./src/shared/i18n/request.ts');

export default withNextIntl(nextConfig);
