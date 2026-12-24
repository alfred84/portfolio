import { screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { renderWithIntl } from '@/shared/testing/render-with-intl';
import HomePage from './page';

vi.mock('@/composition/site', () => ({
  siteConfig: {
    availability: {
      status: 'open',
      remote: true,
      timeZone: 'America/New_York',
      engagementTypes: ['full-time'],
    },
  },
}));

describe('HomePage', () => {
  it.each(['en', 'es'] as const)(
    'has a single level-one heading and every linked section in %s',
    (locale) => {
      renderWithIntl(<HomePage />, locale);

      expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
      expect(screen.getAllByRole('region').map(({ id }) => id)).toEqual([
        'about',
        'projects',
        'skills',
        'experience',
        'approach',
        'contact',
      ]);
      expect(
        within(screen.getByRole('region', { name: /contact|contacto/i })).getByText(
          locale === 'en' ? 'Open to work' : 'Disponible para trabajar',
        ),
      ).toBeVisible();
    },
  );
});
