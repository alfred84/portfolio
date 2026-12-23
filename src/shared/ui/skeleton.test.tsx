import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Skeleton } from './skeleton';

describe('Skeleton', () => {
  it('is hidden from assistive technology, because the page announces the loading state', () => {
    render(
      <div data-testid="frame">
        <Skeleton className="h-6 w-40" />
      </div>,
    );

    expect(screen.getByTestId('frame')).toContainHTML('aria-hidden="true"');
    expect(screen.getByTestId('frame')).toContainHTML('h-6 w-40');
  });
});
