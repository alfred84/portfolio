import type { ReactNode } from 'react';

interface LinkProps {
  readonly href: string;
  readonly variant?: 'text' | 'plain' | 'primary' | 'secondary';
  readonly download?: boolean;
  readonly className?: string;
  readonly children: ReactNode;
}

export function Link(_props: LinkProps): ReactNode {
  throw new Error('not implemented');
}
