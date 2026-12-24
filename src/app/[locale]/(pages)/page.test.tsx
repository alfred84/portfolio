import { screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { renderWithIntl } from '@/shared/testing/render-with-intl';
import HomePage from './page';

vi.mock('next-intl/server', () => ({
  getLocale: () => Promise.resolve('en'),
  getTranslations: (namespace: string) =>
    Promise.resolve((key: string) => {
      if (namespace === 'home') return 'This section is in development.';
      return key;
    }),
}));

vi.mock('@/composition/site', () => ({
  siteConfig: {
    name: 'Ada Example',
    availability: {
      status: 'open',
      remote: true,
      timeZone: 'America/New_York',
      engagementTypes: ['full-time'],
    },
    links: {
      github: 'https://github.com/example',
      linkedin: 'https://www.linkedin.com/in/example',
      email: 'ada@example.com',
      repository: 'https://github.com/example/portfolio',
    },
  },
}));

vi.mock('@/composition/content', () => ({
  profile: () =>
    Promise.resolve({
      title: 'Senior software engineer',
      valueProposition: 'I design and ship reliable web products.',
      about: [
        'I build web products with a focus on maintainable architecture.',
        'I work closely with product and design to keep delivery predictable.',
      ],
      startYear: 2018,
      certifications: [],
    }),
  skills: () => Promise.resolve({ frontend: [{ name: 'TypeScript' }] }),
  experience: () =>
    Promise.resolve({
      roles: [
        {
          title: 'Staff engineer',
          confidential: false,
          company: 'Public Co',
          start: '2024-03',
          end: null,
          remote: true,
          highlights: ['Led the rewrite.', 'Cut the release cycle.'],
        },
      ],
    }),
  pinnedRepositories: () => Promise.resolve([]),
  projects: () => Promise.resolve([]),
  approach: () =>
    Promise.resolve({
      architecture: [
        { text: 'Domain rules stay independent of the framework.' },
        { text: 'Boundaries are enforced by lint.' },
      ],
      quality: [
        { text: 'Requirements have tests named after their IDs.' },
        { text: 'Coverage gates fail the build.' },
      ],
      methodology: [
        { text: 'AI assists the work and a person reviews every change.' },
        { text: 'Specs change before behavior changes.' },
      ],
      'security-accessibility': [
        { text: 'Pages meet WCAG 2.2 AA in both themes.' },
        { text: 'Secrets stay in server environment variables.' },
      ],
    }),
}));

describe('HomePage', () => {
  it.each(['en', 'es'] as const)(
    'has a single level-one heading and every linked section in %s',
    async (locale) => {
      renderWithIntl(await HomePage(), locale);

      expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
      expect(screen.getByRole('heading', { level: 1, name: 'Ada Example' })).toBeVisible();
      expect(screen.getAllByRole('region').map(({ id }) => id)).toEqual([
        'about',
        'projects',
        'skills',
        'experience',
        'approach',
        'github',
        'contact',
      ]);
      const contact = within(screen.getByRole('region', { name: /contact|contacto/i }));
      expect(
        contact.getByText(locale === 'en' ? 'Open to work' : 'Disponible para trabajar'),
      ).toBeVisible();
      expect(contact.getByRole('link', { name: 'GitHub' })).toHaveAttribute(
        'href',
        'https://github.com/example',
      );
    },
  );
});
