import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import type { Project } from '@/domain/project/project';
import { renderWithIntl } from '@/shared/testing/render-with-intl';
import { ProjectCard } from './project-card';

const harbor: Project = {
  slug: 'offline-notes',
  title: 'Offline notes',
  period: { start: '2023-04' },
  featured: true,
  order: 1,
  draft: false,
  overview: 'Keeps notes available when the network drops.',
  role: 'Lead engineer',
  techStack: [
    { category: 'Frontend', items: ['TypeScript', 'React', 'CSS'] },
    { category: 'Backend', items: ['Node.js', 'SQLite', 'IndexedDB'] },
  ],
  keyFeatures: ['Works offline'],
  results: [{ statement: 'Notes stay readable without a connection.', metric: '0 lost notes' }],
  confidentiality: 'public',
};

describe('ProjectCard', () => {
  it('FP-03: shows title, role, overview, up to five technologies and the first result', () => {
    renderWithIntl(<ProjectCard project={harbor} />);

    expect(screen.getByRole('heading', { name: 'Offline notes' })).toBeVisible();
    expect(screen.getByText('Lead engineer')).toBeVisible();
    expect(screen.getByText('Keeps notes available when the network drops.')).toBeVisible();
    expect(screen.getByText('TypeScript')).toBeVisible();
    expect(screen.getByText('React')).toBeVisible();
    expect(screen.getByText('CSS')).toBeVisible();
    expect(screen.getByText('Node.js')).toBeVisible();
    expect(screen.getByText('SQLite')).toBeVisible();
    expect(screen.queryByText('IndexedDB')).not.toBeInTheDocument();
    expect(screen.getByText('Notes stay readable without a connection.')).toBeVisible();
    expect(screen.getByRole('link', { name: 'Offline notes' })).toHaveAttribute(
      'href',
      '/en/projects/offline-notes',
    );
  });

  it('FP-04: exposes a single link, named after the project', () => {
    renderWithIntl(<ProjectCard project={harbor} />);

    expect(screen.getAllByRole('link')).toHaveLength(1);
    expect(screen.getByRole('link', { name: 'Offline notes' })).toBeVisible();
  });

  it('FP-12: shows a TODO(me) value instead of hiding it', () => {
    renderWithIntl(
      <ProjectCard
        project={{ ...harbor, title: 'TODO(me): project title', overview: 'TODO(me): overview' }}
      />,
    );

    expect(screen.getByText('TODO(me): project title')).toBeVisible();
    expect(screen.getByText('TODO(me): overview')).toBeVisible();
  });

  it('PB-03: labels a draft', () => {
    renderWithIntl(<ProjectCard project={{ ...harbor, draft: true }} />);

    expect(screen.getByText('Draft')).toBeVisible();
  });
});
