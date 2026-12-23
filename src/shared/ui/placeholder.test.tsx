import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Placeholder } from './placeholder';

describe('Placeholder', () => {
  it('DS-08: shows what is missing', () => {
    render(<Placeholder label="Screenshot pending" />);

    expect(screen.getByText('Screenshot pending')).toBeVisible();
  });

  it.each([
    ['video', 'aspect-video'],
    ['square', 'aspect-square'],
  ] as const)('DS-08: reserves the %s aspect ratio', (ratio, className) => {
    render(<Placeholder label="Pending" ratio={ratio} />);

    expect(screen.getByText('Pending')).toHaveClass(className);
  });
});
