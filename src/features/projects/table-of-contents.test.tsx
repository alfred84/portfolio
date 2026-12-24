import { screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { renderWithIntl } from '@/shared/testing/render-with-intl';
import { TableOfContents } from './table-of-contents';

const ITEMS = [
  { id: 'overview', label: 'Overview' },
  { id: 'role', label: 'Role' },
  { id: 'solution', label: 'Solution' },
] as const;

type ObserverCallback = (
  entries: readonly {
    readonly target: Element;
    readonly isIntersecting: boolean;
    readonly intersectionRatio: number;
  }[],
) => void;

let notify: ObserverCallback | undefined;

beforeEach(() => {
  notify = undefined;
  vi.stubGlobal(
    'IntersectionObserver',
    class {
      constructor(callback: ObserverCallback) {
        notify = callback;
      }
      observe() {
        return undefined;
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

function renderToc() {
  return renderWithIntl(
    <>
      <TableOfContents items={ITEMS} label="Contents" />
      {ITEMS.map((item) => (
        <section key={item.id} id={item.id} aria-label={item.label} />
      ))}
    </>,
  );
}

function show(id: string, ratio: number) {
  if (!notify) throw new Error('Missing observer');
  notify([
    {
      target: screen.getByRole('region', {
        name: ITEMS.find((item) => item.id === id)?.label ?? id,
      }),
      isIntersecting: ratio > 0,
      intersectionRatio: ratio,
    },
  ]);
}

describe('TableOfContents', () => {
  it('FP-06: lists each given section as a link to its anchor', () => {
    renderToc();

    const contents = screen.getByRole('navigation', { name: 'Contents' });
    expect(contents).toBeVisible();
    expect(screen.getByRole('link', { name: 'Overview' })).toHaveAttribute(
      'href',
      expect.stringContaining('#overview'),
    );
    expect(screen.getByRole('link', { name: 'Role' })).toHaveAttribute(
      'href',
      expect.stringContaining('#role'),
    );
    expect(screen.getByRole('link', { name: 'Solution' })).toHaveAttribute(
      'href',
      expect.stringContaining('#solution'),
    );
  });

  it('FP-06: highlights the section that fills most of the viewport', async () => {
    renderToc();
    show('overview', 0.2);
    show('role', 0.8);

    await waitFor(() => {
      expect(screen.getByRole('link', { name: 'Role' })).toHaveAttribute(
        'aria-current',
        'location',
      );
    });
    expect(screen.getByRole('link', { name: 'Overview' })).not.toHaveAttribute('aria-current');
  });

  it('FP-06: collapses behind a disclosure for small screens', () => {
    renderToc();

    expect(screen.getByRole('checkbox', { name: 'Contents' })).toBeInTheDocument();
    expect(screen.getByText('Contents')).toBeVisible();
    expect(screen.getByRole('navigation', { name: 'Contents' }).className).toMatch(/sticky/);
  });

  it('FP-07: lists only the sections it receives', () => {
    renderToc();

    expect(screen.queryByRole('link', { name: 'Challenge' })).not.toBeInTheDocument();
  });
});
