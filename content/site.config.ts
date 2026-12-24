import type { SiteConfig } from '@/domain/site/site-config';

/** Facts about the author and the site. Checked by `siteConfigSchema` on every build. */
export const siteConfig: SiteConfig = {
  name: 'Alfredo Saltaren',

  // Languages of the public site. Add 'es' only after reviewing the Spanish text.
  enabledLocales: ['en'],

  links: {
    github: 'https://github.com/alfred84',
    linkedin: 'TODO(me): LinkedIn profile URL',
    email: 'TODO(me): public email address',
    repository: 'https://github.com/alfred84/portfolio',
  },

  availability: {
    // open, selective or unavailable
    status: 'open',
    remote: true,
    timeZone: 'TODO(me): IANA time zone, for example "Europe/Madrid"',
    engagementTypes: ['full-time', 'contract', 'collaboration'],
  },
};
