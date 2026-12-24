import { screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { renderWithIntl } from '@/shared/testing/render-with-intl';
import { Diagram } from './diagram';

const renderDiagram = vi.fn();

vi.mock('mermaid', () => ({
  default: {
    initialize: vi.fn(),
    render: (...args: unknown[]) => renderDiagram(...args) as Promise<{ svg: string }>,
  },
}));

type ObserverCallback = (
  entries: readonly {
    readonly target: Element;
    readonly isIntersecting: boolean;
  }[],
) => void;

let notify: ObserverCallback | undefined;
let observed: Element | undefined;

beforeEach(() => {
  notify = undefined;
  observed = undefined;
  renderDiagram.mockReset();
  renderDiagram.mockResolvedValue({ svg: '<svg data-testid="mermaid-svg"></svg>' });
  vi.stubGlobal(
    'IntersectionObserver',
    class {
      constructor(callback: ObserverCallback) {
        notify = callback;
      }
      observe(target: Element) {
        observed = target;
      }
      disconnect() {
        return undefined;
      }
      unobserve() {
        return undefined;
      }
    },
  );
});

afterEach(() => {
  vi.unstubAllGlobals();
});

const imageDiagram = {
  src: '/projects/offline-notes/architecture.svg',
  alt: 'Sync architecture',
  description: 'The client writes locally and syncs later.',
} as const;

const mermaidDiagram = {
  mermaid: 'flowchart LR\n  Client --> Queue',
  alt: 'Sync architecture',
  description: 'The client writes locally and syncs later.',
} as const;

describe('Diagram', () => {
  it('FP-09: a static diagram shows alt text and a visible description', () => {
    renderWithIntl(<Diagram diagram={imageDiagram} available missingLabel="Diagram pending" />);

    expect(screen.getByRole('img', { name: 'Sync architecture' })).toHaveAttribute(
      'src',
      '/projects/offline-notes/architecture.svg',
    );
    expect(screen.getByText('The client writes locally and syncs later.')).toBeVisible();
  });

  it('FP-09: a missing static diagram shows a labeled Placeholder and keeps the description', () => {
    renderWithIntl(
      <Diagram diagram={imageDiagram} available={false} missingLabel="Diagram pending" />,
    );

    expect(screen.queryByRole('img')).not.toBeInTheDocument();
    expect(screen.getByText('Diagram pending')).toBeVisible();
    expect(screen.getByText('The client writes locally and syncs later.')).toBeVisible();
  });

  it('FP-09: a mermaid diagram keeps its description visible before the script loads', () => {
    renderWithIntl(<Diagram diagram={mermaidDiagram} available missingLabel="Diagram pending" />);

    expect(screen.getByText('The client writes locally and syncs later.')).toBeVisible();
    expect(screen.queryByTestId('mermaid-svg')).not.toBeInTheDocument();
  });

  it('PF-06: does not load Mermaid while the diagram is off screen', () => {
    renderWithIntl(<Diagram diagram={mermaidDiagram} available missingLabel="Diagram pending" />);

    expect(renderDiagram).not.toHaveBeenCalled();
  });

  it('FP-09: loads Mermaid when the diagram enters the viewport', async () => {
    renderWithIntl(<Diagram diagram={mermaidDiagram} available missingLabel="Diagram pending" />);

    if (!notify || !observed) throw new Error('Missing observer');
    notify([{ target: observed, isIntersecting: true }]);

    await waitFor(() => {
      expect(renderDiagram).toHaveBeenCalled();
    });
    expect(screen.getByText('The client writes locally and syncs later.')).toBeVisible();
  });

  it('FP-09: keeps a TODO(me) mermaid source and description visible', () => {
    renderWithIntl(
      <Diagram
        diagram={{
          mermaid: 'TODO(me): diagram source',
          alt: 'Sync architecture',
          description: 'TODO(me): diagram description',
        }}
        available
        missingLabel="Diagram pending"
      />,
    );

    expect(screen.getByText('TODO(me): diagram source')).toBeVisible();
    expect(screen.getByText('TODO(me): diagram description')).toBeVisible();
    expect(renderDiagram).not.toHaveBeenCalled();
  });

  it('FP-09: keeps a TODO(me) static source and alt text visible', () => {
    renderWithIntl(
      <Diagram
        diagram={{
          src: 'TODO(me): diagram path',
          alt: 'TODO(me): what the diagram shows',
          description: 'The client writes locally and syncs later.',
        }}
        available
        missingLabel="Diagram pending"
      />,
    );

    expect(screen.queryByRole('img')).not.toBeInTheDocument();
    expect(screen.getByText('Diagram pending')).toBeVisible();
    expect(screen.getByText('TODO(me): diagram path')).toBeVisible();
    expect(screen.getByText('TODO(me): what the diagram shows')).toBeVisible();
  });

  it('PF-06: ignores an intersection that is still off screen', () => {
    renderWithIntl(<Diagram diagram={mermaidDiagram} available missingLabel="Diagram pending" />);

    if (!notify || !observed) throw new Error('Missing observer');
    notify([{ target: observed, isIntersecting: false }]);

    expect(renderDiagram).not.toHaveBeenCalled();
  });
});
