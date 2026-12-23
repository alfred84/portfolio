import type { ReactNode } from 'react';

interface PlaceholderProps {
  readonly label: string;
  readonly ratio?: 'video' | 'square';
}

export function Placeholder(_props: PlaceholderProps): ReactNode {
  throw new Error('not implemented');
}
