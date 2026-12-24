import { clsx } from 'clsx';
import type { ReactNode } from 'react';

interface CardProps {
  /** `article` for content that makes sense on its own, such as a project. */
  readonly as?: 'div' | 'article' | 'li';
  readonly className?: string;
  readonly children: ReactNode;
}

export function Card({ as: Tag = 'div', className, children }: CardProps) {
  return (
    <Tag className={clsx('rounded-md border border-border bg-surface p-6 shadow-rest', className)}>
      {children}
    </Tag>
  );
}
