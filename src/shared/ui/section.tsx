import type { ReactNode } from 'react';

interface SectionProps {
  readonly id: string;
  readonly title: string;
  readonly children: ReactNode;
}

export function Section(_props: SectionProps): ReactNode {
  throw new Error('not implemented');
}
