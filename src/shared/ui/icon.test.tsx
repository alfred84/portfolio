import { render, screen } from '@testing-library/react';
import { Mail } from 'lucide-react';
import { describe, expect, it } from 'vitest';
import { Icon } from './icon';

describe('Icon', () => {
  it('DS-07: is hidden from assistive technology by default', () => {
    render(
      <span data-testid="frame">
        <Icon icon={Mail} />
      </span>,
    );

    expect(screen.getByTestId('frame')).toContainHTML('aria-hidden="true"');
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
  });

  it('DS-07: is an image with a name when it gets a label', () => {
    render(<Icon icon={Mail} label="Email" />);

    expect(screen.getByRole('img', { name: 'Email' })).not.toHaveAttribute('aria-hidden', 'true');
  });
});
