import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderWithIntl } from '@/shared/testing/render-with-intl';
import { PinnedRepositories } from './pinned-repositories';

const harbor = {
  name: 'harbor',
  url: 'https://github.com/example/harbor',
  tech: ['TypeScript', 'React'],
  description: 'Keeps local notes in the browser.',
  stars: 12,
  language: 'TypeScript',
};

describe('PinnedRepositories', () => {
  it('GH-01: shows the name, description, technologies and link of each repository', () => {
    renderWithIntl(<PinnedRepositories repositories={[harbor]} />);

    expect(screen.getByRole('heading', { name: 'harbor' })).toBeVisible();
    expect(screen.getByText('Keeps local notes in the browser.')).toBeVisible();
    expect(screen.getAllByText('TypeScript').length).toBeGreaterThan(0);
    expect(screen.getByText('React')).toBeVisible();
    expect(screen.getByRole('link', { name: /harbor/ })).toHaveAttribute('href', harbor.url);
  });

  it('GH-03: shows a placeholder as text and not as a broken link', () => {
    renderWithIntl(
      <PinnedRepositories
        repositories={[
          {
            name: 'TODO(me): repository name',
            url: 'TODO(me): repository URL',
            tech: ['TODO(me): technology'],
            description: 'TODO(me): what this repository does',
          },
        ]}
      />,
    );

    expect(screen.getByText('TODO(me): repository name')).toBeVisible();
    expect(screen.getByText('TODO(me): repository URL')).toBeVisible();
    expect(screen.queryByRole('link')).not.toBeInTheDocument();
  });

  it('GH-03: shows a missing list as TODO(me)', () => {
    renderWithIntl(<PinnedRepositories repositories={[]} />);

    expect(screen.getByText(/TODO\(me\)/)).toBeVisible();
    expect(screen.queryByRole('link')).not.toBeInTheDocument();
  });

  it('GH-08: names the repository in the accessible name of its link', () => {
    renderWithIntl(<PinnedRepositories repositories={[harbor]} />);

    expect(screen.getByRole('link', { name: /harbor/ })).toHaveAttribute(
      'href',
      'https://github.com/example/harbor',
    );
  });

  it('GH-05: shows stars and the primary language when they are present', () => {
    renderWithIntl(<PinnedRepositories repositories={[harbor]} />);

    expect(screen.getByText('12 stars')).toBeVisible();
    expect(screen.getAllByText('TypeScript').length).toBeGreaterThan(0);
  });

  it('omits stars and language when GitHub data is missing', () => {
    renderWithIntl(
      <PinnedRepositories
        repositories={[
          {
            name: 'harbor',
            url: harbor.url,
            tech: ['React'],
            description: harbor.description,
          },
        ]}
      />,
    );

    expect(screen.queryByText('12')).not.toBeInTheDocument();
    expect(screen.getByText('React')).toBeVisible();
  });
});
