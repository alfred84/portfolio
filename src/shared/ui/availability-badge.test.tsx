import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderWithIntl } from '@/shared/testing/render-with-intl';
import { AvailabilityBadge } from './availability-badge';

const labels = {
  en: {
    open: 'Open to work',
    selective: 'Open to selected work',
    unavailable: 'Not available for new work',
  },
  es: {
    open: 'Disponible para trabajar',
    selective: 'Disponible de forma selectiva',
    unavailable: 'No disponible por ahora',
  },
} as const;

describe('AvailabilityBadge', () => {
  it.each(['open', 'selective', 'unavailable'] as const)(
    'AV-03: states the status %s in text',
    (status) => {
      renderWithIntl(<AvailabilityBadge status={status} />);

      expect(screen.getByText(labels.en[status])).toBeVisible();
    },
  );

  it.each(['en', 'es'] as const)('AV-03: the status text follows the locale %s', (locale) => {
    renderWithIntl(<AvailabilityBadge status="open" />, locale);

    expect(screen.getByText(labels[locale].open)).toBeVisible();
  });
});
