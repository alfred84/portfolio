import { screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { renderWithIntl } from '@/shared/testing/render-with-intl';
import { SECTION_IDS, type SectionLabels } from './section-ids';
import { SectionLinks } from './section-links';

const labels: SectionLabels = {
  about: 'About',
  projects: 'Projects',
  skills: 'Skills',
  experience: 'Experience',
  approach: 'Approach',
  contact: 'Contact',
};

const pathname = vi.hoisted(() => ({ current: '/' }));

vi.mock('next/navigation', async (importOriginal) => ({
  ...(await importOriginal<object>()),
  usePathname: () => pathname.current,
  useRouter: () => ({}),
}));

type ObserverCallback = (
  entries: readonly {
    readonly target: Element;
    readonly isIntersecting: boolean;
    readonly intersectionRatio: number;
  }[],
) => void;

let notify: ObserverCallback | undefined;

beforeEach(() => {
  pathname.current = '/';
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

function renderNav() {
  return renderWithIntl(
    <>
      <nav aria-label="Main">
        <SectionLinks labels={labels} />
      </nav>
      {SECTION_IDS.map((id) => (
        <section key={id} id={id} aria-label={id} />
      ))}
    </>,
  );
}

function show(id: string, ratio: number) {
  if (!notify) throw new Error('Missing observer');
  notify([
    {
      target: screen.getByRole('region', { name: id }),
      isIntersecting: ratio > 0,
      intersectionRatio: ratio,
    },
  ]);
}

describe('SectionLinks', () => {
  it('SH-03: marks the section that fills most of the viewport', async () => {
    renderNav();
    show('about', 0.2);
    show('skills', 0.8);

    await waitFor(() => {
      expect(screen.getByRole('link', { name: 'Skills' })).toHaveAttribute(
        'aria-current',
        'location',
      );
    });
    expect(screen.getByRole('link', { name: 'About' })).not.toHaveAttribute('aria-current');
    expect(screen.getByRole('link', { name: 'Skills' }).className).toMatch(/accent|underline|font/);
  });

  it('SH-03: does not mark a section link away from Home', () => {
    pathname.current = '/resume';
    renderNav();

    expect(screen.getByRole('link', { name: 'Skills' })).not.toHaveAttribute('aria-current');
    expect(notify).toBeUndefined();
  });
});
