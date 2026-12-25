import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import type { ProjectBody } from '@/domain/project/parse-project-body';
import type { Project } from '@/domain/project/project';
import { renderWithIntl } from '@/shared/testing/render-with-intl';
import { CaseStudy } from './case-study';

const harbor: Project = {
  slug: 'offline-notes',
  title: 'Offline notes',
  period: { start: '2023-04' },
  featured: true,
  order: 1,
  draft: false,
  overview: 'Keeps notes available when the network drops.',
  role: 'Lead engineer',
  techStack: [{ category: 'Frontend', items: ['TypeScript', 'React'] }],
  keyFeatures: ['Works offline'],
  results: [{ statement: 'Notes stay readable without a connection.', metric: 'TODO(me): metric' }],
  media: [
    {
      src: '/projects/offline-notes/list.png',
      alt: 'Note list',
      width: 1280,
      height: 720,
    },
  ],
  confidentiality: 'public',
};

const body: ProjectBody = {
  challenge: 'The notes disappeared offline.',
  solution: 'The client writes locally.',
  architecture: 'A queue syncs later.',
};

describe('CaseStudy', () => {
  it('FP-05: shows the case study sections in order', () => {
    renderWithIntl(
      <CaseStudy
        project={harbor}
        body={body}
        previous={{ slug: 'first', title: 'First project' }}
        next={{ slug: 'third', title: 'Third project' }}
      />,
    );

    expect(screen.getAllByRole('heading').map((heading) => heading.textContent)).toEqual([
      'Offline notes',
      'Overview',
      'Role',
      'Challenge',
      'Solution',
      'Architecture',
      'Tech Stack',
      'Key Features',
      'Results',
      'Screenshots',
    ]);
    expect(screen.getByText('Keeps notes available when the network drops.')).toBeVisible();
    expect(screen.getByText('Lead engineer')).toBeVisible();
    expect(screen.getByText('The notes disappeared offline.')).toBeVisible();
    expect(screen.getByText('TypeScript')).toBeVisible();
    expect(screen.getByText('Works offline')).toBeVisible();
    expect(screen.getByText('TODO(me): metric')).toBeVisible();
  });

  it('FP-07: omits a section that has no content', () => {
    renderWithIntl(
      <CaseStudy project={{ ...harbor, media: undefined }} body={{ solution: body.solution }} />,
    );

    expect(screen.queryByRole('heading', { name: 'Challenge' })).not.toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Architecture' })).not.toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Screenshots' })).not.toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Solution' })).toBeVisible();
  });

  it('FP-07: keeps a TODO(me) section visible', () => {
    renderWithIntl(
      <CaseStudy
        project={harbor}
        body={{ challenge: 'TODO(me): the problem this project solved' }}
      />,
    );

    expect(screen.getByText('TODO(me): the problem this project solved')).toBeVisible();
  });

  it('FP-10: shows a confidentiality note on an anonymized project', () => {
    renderWithIntl(
      <CaseStudy
        project={{ ...harbor, confidentiality: 'anonymized', media: undefined }}
        body={body}
      />,
    );

    expect(
      screen.getByText(
        'This project is anonymized. Names and details that could identify a client are omitted.',
      ),
    ).toBeVisible();
  });

  it('FP-10: shows a confidentiality note on an NDA project', () => {
    renderWithIntl(
      <CaseStudy project={{ ...harbor, confidentiality: 'nda', media: undefined }} body={body} />,
    );

    expect(
      screen.getByText(
        'This project is under NDA. Names and details that could identify a client are omitted.',
      ),
    ).toBeVisible();
  });

  it('FP-10: omits the confidentiality note on a public project', () => {
    renderWithIntl(<CaseStudy project={harbor} body={body} />);

    expect(
      screen.queryByText(
        'This project is anonymized. Names and details that could identify a client are omitted.',
      ),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByText(
        'This project is under NDA. Names and details that could identify a client are omitted.',
      ),
    ).not.toBeInTheDocument();
  });

  it('FP-13: links to the previous project, the next project and Contact', () => {
    renderWithIntl(
      <CaseStudy
        project={harbor}
        body={body}
        previous={{ slug: 'first', title: 'First project' }}
        next={{ slug: 'third', title: 'Third project' }}
      />,
    );

    expect(screen.getByRole('link', { name: /First project/ })).toHaveAttribute(
      'href',
      '/en/projects/first',
    );
    expect(screen.getByRole('link', { name: /Third project/ })).toHaveAttribute(
      'href',
      '/en/projects/third',
    );
    expect(screen.getByRole('link', { name: /Contact/ })).toHaveAttribute('href', '/en#contact');
  });

  it('FP-13: omits the previous link on the first project', () => {
    renderWithIntl(
      <CaseStudy project={harbor} body={body} next={{ slug: 'third', title: 'Third project' }} />,
    );

    expect(screen.queryByRole('link', { name: /Previous/ })).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Third project/ })).toBeVisible();
    expect(screen.getByRole('link', { name: /Contact/ })).toBeVisible();
  });

  it('FP-06: lists the rendered sections in the table of contents', () => {
    renderWithIntl(<CaseStudy project={harbor} body={body} />);

    const contents = screen.getByRole('navigation', { name: 'Contents' });
    expect(contents).toBeVisible();
    expect(screen.getByRole('link', { name: 'Overview' })).toHaveAttribute(
      'href',
      expect.stringContaining('#overview'),
    );
    expect(screen.getByRole('heading', { name: 'Overview' })).toHaveAttribute('id', 'overview');
    expect(screen.getByRole('heading', { name: 'Screenshots' })).toHaveAttribute(
      'id',
      'screenshots',
    );
  });

  it('FP-07: leaves an omitted section out of the table of contents', () => {
    renderWithIntl(
      <CaseStudy project={{ ...harbor, media: undefined }} body={{ solution: body.solution }} />,
    );

    const contents = screen.getByRole('navigation', { name: 'Contents' });
    expect(contents).toBeVisible();
    expect(screen.queryByRole('link', { name: 'Challenge' })).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Solution' })).toHaveAttribute(
      'href',
      expect.stringContaining('#solution'),
    );
  });

  it('FP-09: shows a diagram description in the architecture section', () => {
    renderWithIntl(
      <CaseStudy
        project={{
          ...harbor,
          diagram: {
            src: '/projects/offline-notes/architecture.svg',
            alt: 'Sync architecture',
            description: 'The client writes locally and syncs later.',
          },
        }}
        body={body}
      />,
    );

    expect(screen.getByRole('heading', { name: 'Architecture' })).toBeVisible();
    expect(screen.getByText('The client writes locally and syncs later.')).toBeVisible();
  });

  it('FP-07: keeps Architecture when only a diagram is present', () => {
    renderWithIntl(
      <CaseStudy
        project={{
          ...harbor,
          media: undefined,
          diagram: {
            mermaid: 'flowchart LR\n  Client --> Queue',
            alt: 'Sync architecture',
            description: 'The client writes locally and syncs later.',
          },
        }}
        body={{ solution: body.solution }}
      />,
    );

    expect(screen.getByRole('heading', { name: 'Architecture' })).toBeVisible();
    expect(screen.queryByText('A queue syncs later.')).not.toBeInTheDocument();
    expect(screen.getByText('The client writes locally and syncs later.')).toBeVisible();
  });

  it('PB-03: labels a draft', () => {
    renderWithIntl(<CaseStudy project={{ ...harbor, draft: true }} body={body} />);

    expect(screen.getByText('Draft')).toBeVisible();
  });
});
