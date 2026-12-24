import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import type { Approach as ApproachContent } from '@/domain/approach/approach';
import { renderWithIntl } from '@/shared/testing/render-with-intl';
import { Approach } from './approach';

const approach: ApproachContent = {
  architecture: [
    { text: 'Domain rules stay independent of the framework.', evidence: 'specs/architecture.md' },
    { text: 'Boundaries are enforced by lint.' },
  ],
  quality: [
    { text: 'Requirements have tests named after their IDs.', evidence: 'specs/constitution.md' },
    { text: 'Coverage gates fail the build.' },
  ],
  methodology: [
    {
      text: 'AI assists the work and a person reviews every change.',
      evidence: 'docs/ai-usage-log.md',
    },
    { text: 'Specs change before behavior changes.' },
  ],
  'security-accessibility': [
    { text: 'Pages meet WCAG 2.2 AA in both themes.' },
    { text: 'Secrets stay in server environment variables.' },
  ],
};

const repository = 'https://github.com/example/portfolio';

describe('Approach', () => {
  it('EA-01: shows the four topics in order', () => {
    renderWithIntl(<Approach approach={approach} repository={repository} />);

    expect(
      screen.getAllByRole('heading', { level: 3 }).map(({ textContent }) => textContent),
    ).toEqual(['Architecture', 'Quality', 'Methodology', 'Security and accessibility']);
  });

  it('EA-03: an evidence link opens the file on the default branch', () => {
    renderWithIntl(<Approach approach={approach} repository={repository} />);

    expect(
      screen.getByRole('link', { name: /Domain rules stay independent of the framework/ }),
    ).toHaveAttribute('href', `${repository}/blob/main/specs/architecture.md`);
  });

  it('EA-05: the methodology topic links to the AI usage log', () => {
    renderWithIntl(<Approach approach={approach} repository={repository} />);

    expect(
      screen.getByRole('link', { name: /AI assists the work and a person reviews every change/ }),
    ).toHaveAttribute('href', `${repository}/blob/main/docs/ai-usage-log.md`);
  });

  it('shows statements without links when the repository URL is missing', () => {
    renderWithIntl(<Approach approach={approach} />);

    expect(screen.getByText('Domain rules stay independent of the framework.')).toBeVisible();
    expect(screen.queryByRole('link')).not.toBeInTheDocument();
  });

  it('EA-01: topic names follow the locale', () => {
    renderWithIntl(<Approach approach={approach} repository={repository} />, 'es');

    expect(screen.getByRole('heading', { name: 'Arquitectura' })).toBeVisible();
    expect(screen.getByRole('heading', { name: 'Seguridad y accesibilidad' })).toBeVisible();
  });
});
