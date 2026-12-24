import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import type { Availability } from '@/domain/availability/availability';
import { renderWithIntl } from '@/shared/testing/render-with-intl';
import { AvailabilityDetail } from './availability-detail';

const open: Availability = {
  status: 'open',
  remote: true,
  timeZone: 'America/New_York',
  engagementTypes: ['full-time', 'contract', 'collaboration'],
};

const winter = new Date('2026-01-15T17:00:00Z');
const summer = new Date('2026-07-15T16:00:00Z');

describe('AvailabilityDetail', () => {
  it('AV-04: shows remote work, the time zone with its current offset, and engagement types', () => {
    renderWithIntl(<AvailabilityDetail availability={open} now={winter} />);

    expect(screen.getByText('Open to work')).toBeVisible();
    expect(screen.getByText('Remote')).toBeVisible();
    expect(screen.getByText('America/New_York (UTC-05:00)')).toBeVisible();
    expect(screen.getByRole('list', { name: 'Engagement types' })).toHaveTextContent('Full-time');
    expect(screen.getByRole('list', { name: 'Engagement types' })).toHaveTextContent('Contract');
    expect(screen.getByRole('list', { name: 'Engagement types' })).toHaveTextContent(
      'Collaboration',
    );
  });

  it('AV-04: the offset follows daylight saving time', () => {
    renderWithIntl(<AvailabilityDetail availability={open} now={summer} />);

    expect(screen.getByText('America/New_York (UTC-04:00)')).toBeVisible();
  });

  it('AV-04: says when the work is not remote', () => {
    renderWithIntl(<AvailabilityDetail availability={{ ...open, remote: false }} now={winter} />);

    expect(screen.getByText('Not remote')).toBeVisible();
    expect(screen.queryByText('Remote')).not.toBeInTheDocument();
  });

  it('AV-05: hides engagement types when unavailable and still shows the rest', () => {
    renderWithIntl(
      <AvailabilityDetail
        availability={{ ...open, status: 'unavailable', engagementTypes: [] }}
        now={winter}
      />,
    );

    expect(screen.getByText('Not available for new work')).toBeVisible();
    expect(screen.getByText('Remote')).toBeVisible();
    expect(screen.getByText('America/New_York (UTC-05:00)')).toBeVisible();
    expect(screen.queryByRole('list', { name: 'Engagement types' })).not.toBeInTheDocument();
    expect(screen.queryByText('Full-time')).not.toBeInTheDocument();
  });

  it('AV-04: a missing time zone stays a visible placeholder', () => {
    renderWithIntl(
      <AvailabilityDetail
        availability={{ ...open, timeZone: 'TODO(me): IANA time zone' }}
        now={winter}
      />,
    );

    expect(screen.getByText('TODO(me): IANA time zone')).toBeVisible();
    expect(screen.queryByText(/UTC/)).not.toBeInTheDocument();
  });

  it('AV-04: the detail follows the locale', () => {
    renderWithIntl(<AvailabilityDetail availability={open} now={winter} />, 'es');

    expect(screen.getByText('Disponible para trabajar')).toBeVisible();
    expect(screen.getByText('En remoto')).toBeVisible();
    expect(screen.getByText('America/New_York (UTC-05:00)')).toBeVisible();
    expect(screen.getByRole('list', { name: 'Tipos de colaboración' })).toHaveTextContent(
      'Tiempo completo',
    );
  });
});
