import { clsx } from 'clsx';

interface SkeletonProps {
  /** Size of the content it stands for. */
  readonly className?: string;
}

export function Skeleton({ className }: SkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={clsx('animate-pulse rounded-sm bg-border motion-reduce:animate-none', className)}
    />
  );
}
