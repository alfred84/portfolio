import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import type { Availability } from '@/domain/availability/availability';
import { renderWithIntl } from '@/shared/testing/render-with-intl';
import { ContactLinks } from './contact-links';

const availability: Availability = {
  status: 'open',
  remote: true,
  timeZone: 'America/New_York',
  engagementTypes: ['full-time', 'contract', 'collaboration'],
};

const links = {
  github: 'https://github.com/example',
  linkedin: 'https://www.linkedin.com/in/example',
  email: 'ada@example.com',
  repository: 'https://github.com/example/portfolio',
};

const winter = new Date('2026-01-15T17:00:00Z');

describe('ContactLinks', () => {
  it('CT-01: shows availability, email, GitHub and LinkedIn without a form', () => {
    renderWithIntl(<ContactLinks availability={availability} links={links} now={winter} />);

    expect(screen.getByText('Open to work')).toBeVisible();
    expect(screen.getByText('Remote')).toBeVisible();
    expect(screen.getByText('America/New_York (UTC-05:00)')).toBeVisible();
    expect(screen.getByRole('link', { name: 'Email' })).toHaveAttribute(
      'href',
      'mailto:ada@example.com',
    );
    expect(screen.getByRole('link', { name: 'GitHub' })).toHaveAttribute('href', links.github);
    expect(screen.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute('href', links.linkedin);
    expect(screen.queryByRole('form')).not.toBeInTheDocument();
    expect(screen.queryByText(/phone|tel[eé]fono|\+53/i)).not.toBeInTheDocument();
  });

  it('CT-01: a missing profile link stays a visible placeholder', () => {
    renderWithIntl(
      <ContactLinks
        availability={availability}
        links={{ ...links, linkedin: 'TODO(me): LinkedIn profile URL' }}
        now={winter}
      />,
    );

    expect(screen.queryByRole('link', { name: /linkedin/i })).not.toBeInTheDocument();
    expect(screen.getByText('TODO(me): LinkedIn profile URL')).toBeVisible();
  });

  it('CT-01: the links follow the locale', () => {
    renderWithIntl(<ContactLinks availability={availability} links={links} now={winter} />, 'es');

    expect(screen.getByText('Disponible para trabajar')).toBeVisible();
    expect(screen.getByRole('link', { name: 'Correo electrónico' })).toHaveAttribute(
      'href',
      'mailto:ada@example.com',
    );
    expect(screen.getByRole('link', { name: 'GitHub' })).toBeVisible();
    expect(screen.getByRole('link', { name: 'LinkedIn' })).toBeVisible();
  });
});
