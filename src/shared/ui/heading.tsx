import type { ReactNode } from 'react';

interface HeadingProps {
  readonly level: 1 | 2 | 3 | 4;
  readonly size?: 'display' | 'h2' | 'h3';
  readonly id?: string;
  readonly className?: string;
  readonly children: ReactNode;
}

export function Heading(_props: HeadingProps): ReactNode {
  throw new Error('not implemented');
}
