import { clsx } from 'clsx';
import type { ReactNode } from 'react';

const SIZES = {
  display: 'text-display font-semibold',
  h2: 'text-h2 font-semibold',
  h3: 'text-h3 font-semibold',
} as const;

const DEFAULT_SIZE = { 1: 'display', 2: 'h2', 3: 'h3', 4: 'h3' } as const;

interface HeadingProps {
  /** Position in the document outline. Never choose it for its looks. */
  readonly level: 1 | 2 | 3 | 4;
  /** Visual size, when it should differ from the usual size of the level. */
  readonly size?: keyof typeof SIZES;
  readonly id?: string;
  readonly className?: string;
  readonly children: ReactNode;
}

export function Heading({
  level,
  size = DEFAULT_SIZE[level],
  id,
  className,
  children,
}: HeadingProps) {
  const Tag = `h${level}` as const;

  return (
    <Tag id={id} className={clsx(SIZES[size], 'text-balance', className)}>
      {children}
    </Tag>
  );
}
