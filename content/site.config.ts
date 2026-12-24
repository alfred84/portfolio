import type { SiteConfig } from '@/domain/site/site-config';

/** Facts about the author and the site. Checked by `siteConfigSchema` on every build. */
export const siteConfig: SiteConfig = {
  name: 'Alfredo Saltaren',

  // Languages of the public site. Add 'es' only after reviewing the Spanish text.
  enabledLocales: ['en'],

  links: {
    github: 'https://github.com/alfred84',
    linkedin: 'https://www.linkedin.com/in/alfredo-saltaren-412352197',
    email: 'alfredo840819@gmail.com',
    repository: 'https://github.com/alfred84/portfolio',
  },

  availability: {
    // open, selective or unavailable
    status: 'open',
    remote: true,
    timeZone: 'America/New_York',
    engagementTypes: ['full-time', 'contract', 'collaboration'],
  },

  pinnedRepositories: [
    {
      name: 'TODO(me): repository name',
      url: 'TODO(me): repository URL',
      tech: ['TODO(me): technology'],
      description: {
        en: 'TODO(me): what this repository does',
        es: 'TODO(me): qué hace este repositorio',
      },
    },
  ],
};
