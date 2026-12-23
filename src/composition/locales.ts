import 'server-only';
import { activeLocales, enabledLocalesSchema } from '@/domain/locale/active-locales';
import { serverEnv } from '@/shared/config/env.server';
import { siteConfig } from '../../content/site.config';

/** Locales that have routes in this deployment, default first. */
export const locales = activeLocales({
  enabledLocales: enabledLocalesSchema.parse(siteConfig.enabledLocales),
  isProduction: serverEnv.deployEnv === 'production',
});
