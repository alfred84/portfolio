import { clsx } from 'clsx';
import type { ReactNode } from 'react';

interface ContainerProps {
  readonly className?: string;
  readonly children: ReactNode;
}

/** Page width and side padding. */
export function Container({ className, children }: ContainerProps) {
  return (
    <div className={clsx('mx-auto w-full max-w-page px-4 sm:px-6 lg:px-8', className)}>
      {children}
    </div>
  );
}
