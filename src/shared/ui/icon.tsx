import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';

interface IconProps {
  readonly icon: LucideIcon;
  readonly label?: string;
  readonly className?: string;
}

export function Icon(_props: IconProps): ReactNode {
  throw new Error('not implemented');
}
