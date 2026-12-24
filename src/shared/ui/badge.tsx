import { clsx } from 'clsx';
import type { ReactNode } from 'react';

const TONES = {
  neutral: 'border-border text-fg-muted',
  accent: 'border-accent text-accent',
} as const;

interface BadgeProps {
  /** Emphasis only. The text must carry the meaning. */
  readonly tone?: keyof typeof TONES;
  readonly children: ReactNode;
}

export function Badge({ tone = 'neutral', children }: BadgeProps) {
  return (
    <span
      className={clsx(
        'inline-flex items-center gap-1.5 rounded-sm border bg-bg px-2 py-0.5 text-small',
        TONES[tone],
      )}
    >
      {children}
    </span>
  );
}
