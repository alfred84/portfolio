import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderWithIntl } from '@/shared/testing/render-with-intl';
import { Skills } from './skills';

const skills = {
  quality: [{ name: 'Vitest', context: 'Unit tests of domain rules' }],
  frontend: [{ name: 'TypeScript', context: 'Application code and tests' }],
  backend: [],
};

describe('Skills', () => {
  it('SK-01: lists categories in the specified order', () => {
    renderWithIntl(<Skills skills={skills} />);

    expect(
      screen.getAllByRole('heading', { level: 3 }).map(({ textContent }) => textContent),
    ).toEqual(['Frontend', 'Quality']);
  });

  it('SK-02: shows the skill name and its context', () => {
    renderWithIntl(<Skills skills={skills} />);

    expect(screen.getByText('TypeScript')).toBeVisible();
    expect(screen.getByText('Application code and tests')).toBeVisible();
  });

  it('SK-03: shows no level, bar or percentage', () => {
    renderWithIntl(<Skills skills={skills} />);

    expect(screen.getByText('TypeScript')).toBeVisible();
    expect(screen.queryByRole('progressbar')).not.toBeInTheDocument();
    expect(screen.queryByText(/%|stars?|level/i)).not.toBeInTheDocument();
  });

  it('SK-06: omits an empty category', () => {
    renderWithIntl(<Skills skills={skills} />);

    expect(screen.queryByRole('heading', { name: 'Backend' })).not.toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Cloud/DevOps' })).not.toBeInTheDocument();
  });

  it('SK-04: links a skill to the referenced case study by title', () => {
    renderWithIntl(
      <Skills
        skills={{
          frontend: [
            {
              name: 'TypeScript',
              projects: [{ slug: 'offline-notes', title: 'Offline notes' }],
            },
          ],
        }}
      />,
    );

    expect(screen.getByRole('link', { name: 'Offline notes' })).toHaveAttribute(
      'href',
      '/en/projects/offline-notes',
    );
  });

  it('SK-04: shows at most three project links', () => {
    renderWithIntl(
      <Skills
        skills={{
          frontend: [
            {
              name: 'TypeScript',
              projects: [
                { slug: 'one', title: 'One' },
                { slug: 'two', title: 'Two' },
                { slug: 'three', title: 'Three' },
                { slug: 'four', title: 'Four' },
              ],
            },
          ],
        }}
      />,
    );

    expect(screen.getByRole('link', { name: 'One' })).toBeVisible();
    expect(screen.getByRole('link', { name: 'Three' })).toBeVisible();
    expect(screen.queryByRole('link', { name: 'Four' })).not.toBeInTheDocument();
  });

  it('SK-01: category names follow the locale', () => {
    renderWithIntl(<Skills skills={skills} />, 'es');

    expect(screen.getByRole('heading', { name: 'Frontend' })).toBeVisible();
    expect(screen.getByRole('heading', { name: 'Calidad' })).toBeVisible();
  });
});
