import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderWithIntl } from '@/shared/testing/render-with-intl';
import HomePage from './page';

describe('HomePage', () => {
  it.each(['en', 'es'] as const)(
    'exposes a main landmark with a single level-one heading in %s',
    (locale) => {
      renderWithIntl(<HomePage />, locale);

      expect(screen.getByRole('main')).toBeInTheDocument();
      expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    },
  );
});
