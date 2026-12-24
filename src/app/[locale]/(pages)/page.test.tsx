import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderWithIntl } from '@/shared/testing/render-with-intl';
import HomePage from './page';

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
    },
  );
});
