import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Badge } from './badge';
import { Card } from './card';
import { Prose } from './prose';

describe('Card', () => {
  it('uses the element that fits its content', () => {
    render(<Card as="article">Project</Card>);
    expect(screen.getByRole('article')).toHaveTextContent('Project');
  });

  it('has no role of its own by default', () => {
    render(<Card>Text</Card>);
    expect(screen.queryByRole('article')).not.toBeInTheDocument();
    expect(screen.getByText('Text')).toHaveClass('bg-surface');
  });
});

describe('Badge', () => {
  it.each(['neutral', 'accent'] as const)('carries its meaning in text as %s', (tone) => {
    render(<Badge tone={tone}>Draft</Badge>);
    expect(screen.getByText('Draft')).toBeVisible();
  });
});

describe('Prose', () => {
  it('keeps the elements of the Markdown', () => {
    render(
      <Prose>
        <h2>Challenge</h2>
      </Prose>,
    );
    expect(screen.getByRole('heading', { level: 2, name: 'Challenge' })).toBeInTheDocument();
  });
});
