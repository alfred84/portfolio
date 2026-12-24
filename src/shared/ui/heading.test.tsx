import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Heading } from './heading';

describe('Heading', () => {
  it.each([1, 2, 3, 4] as const)('DS-03: renders level %i as a real heading', (level) => {
    render(<Heading level={level}>Title</Heading>);

    expect(screen.getByRole('heading', { level, name: 'Title' })).toBeInTheDocument();
  });

  it('DS-03: changes the visual size without changing the level', () => {
    render(
      <>
        <Heading level={2}>Default</Heading>
        <Heading level={2} size="h3">
          Smaller
        </Heading>
      </>,
    );

    expect(screen.getByRole('heading', { level: 2, name: 'Default' })).toHaveClass('text-h2');
    expect(screen.getByRole('heading', { level: 2, name: 'Smaller' })).toHaveClass('text-h3');
  });
});
