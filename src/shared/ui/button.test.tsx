import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Button } from './button';

describe('Button', () => {
  it('does not submit a form unless asked to', () => {
    render(<Button>Open</Button>);

    expect(screen.getByRole('button', { name: 'Open' })).toHaveAttribute('type', 'button');
  });

  it('runs its action from the keyboard', async () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Open</Button>);

    await userEvent.tab();
    await userEvent.keyboard('{Enter}');

    expect(onClick).toHaveBeenCalledOnce();
  });

  it('does nothing while disabled', async () => {
    const onClick = vi.fn();
    render(
      <Button onClick={onClick} disabled>
        Open
      </Button>,
    );

    await userEvent.click(screen.getByRole('button', { name: 'Open' }));

    expect(onClick).not.toHaveBeenCalled();
  });

  it.each(['primary', 'secondary'] as const)('DS-05: %s is at least 44 px high', (variant) => {
    render(<Button variant={variant}>Open</Button>);

    expect(screen.getByRole('button', { name: 'Open' })).toHaveClass('min-h-11');
  });
});
