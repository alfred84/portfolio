import type { ComponentProps, ReactNode } from 'react';

interface ButtonProps extends ComponentProps<'button'> {
  readonly variant?: 'primary' | 'secondary';
}

export function Button(_props: ButtonProps): ReactNode {
  throw new Error('not implemented');
}
