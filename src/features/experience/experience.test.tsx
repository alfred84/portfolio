import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import type { Role } from '@/domain/experience/experience';
import { renderWithIntl } from '@/shared/testing/render-with-intl';
import { Experience } from './experience';

const current: Role = {
  title: 'Staff engineer',
  confidential: false,
  company: 'Public Co',
  start: '2024-03',
  end: null,
  location: 'Remote',
  remote: true,
  highlights: ['Led the rewrite.', 'Cut the release cycle.'],
};

const past: Role = {
  title: 'Senior engineer',
  confidential: true,
  description: 'A regulated payments platform',
  start: '2021-01',
  end: '2024-02',
  location: 'Madrid',
  remote: false,
  highlights: ['Shipped the billing service.', 'Mentored two engineers.'],
};

describe('Experience', () => {
  it('EX-02: shows title, company, period, location and remote', () => {
    renderWithIntl(<Experience roles={[current]} />);

    expect(screen.getByRole('heading', { name: 'Staff engineer' })).toBeVisible();
    expect(screen.getByText('Public Co')).toBeVisible();
    expect(screen.getByText('Remote')).toBeVisible();
    expect(screen.getByText('Led the rewrite.')).toBeVisible();
  });

  it('EX-04: a confidential role shows the neutral description and never a company name', () => {
    renderWithIntl(<Experience roles={[past]} />);

    expect(screen.getByText('A regulated payments platform')).toBeVisible();
    expect(screen.queryByText('Secret Client')).not.toBeInTheDocument();
  });

  it('EX-05: links to the resume page', () => {
    renderWithIntl(<Experience roles={[current]} />);

    expect(screen.getByRole('link', { name: 'View resume' })).toHaveAttribute('href', '/en/resume');
  });

  it('EX-06: dates use time elements and a current role says Present', () => {
    renderWithIntl(<Experience roles={[current, past]} />);

    expect(screen.getByText('Present')).toBeVisible();
    const times = screen.getAllByRole('time');
    expect(times.map((node) => node.getAttribute('datetime'))).toEqual(
      expect.arrayContaining(['2024-03', '2021-01', '2024-02']),
    );
  });

  it('EX-01: renders roles as an ordered list, current first', () => {
    renderWithIntl(<Experience roles={[past, current]} />);

    const items = screen.getAllByRole('listitem');
    expect(items[0]).toHaveTextContent('Staff engineer');
    expect(items[1]).toHaveTextContent('Senior engineer');
  });

  it('EX-06: months and Present follow the locale', () => {
    renderWithIntl(<Experience roles={[current, past]} />, 'es');

    expect(screen.getByText('Actualidad')).toBeVisible();
    expect(screen.getByRole('link', { name: 'Ver currículum' })).toHaveAttribute(
      'href',
      '/es/resume',
    );
    expect(screen.getByText(/marzo/i)).toBeVisible();
  });
});
