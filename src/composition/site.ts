import 'server-only';
import { parseContent } from '@/domain/content/parse-content';
import { activeLocales } from '@/domain/locale/active-locales';
import { siteConfigSchema } from '@/domain/site/site-config';
import { serverEnv } from '@/shared/config/env.server';
import { siteConfig as source } from '../../content/site.config';

export const siteConfig = parseContent(siteConfigSchema, source, 'content/site.config.ts');

/** Locales that have routes in this deployment, default first. */
export const locales = activeLocales({
  enabledLocales: siteConfig.enabledLocales,
  isProduction: serverEnv.deployEnv === 'production',
});
