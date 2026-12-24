import { clsx } from 'clsx';
import type { CSSProperties } from 'react';

const RATIOS = { video: 'aspect-video', square: 'aspect-square' } as const;

interface PlaceholderProps {
  /** What belongs here, in the language of the page. */
  readonly label: string;
  readonly ratio?: keyof typeof RATIOS;
  readonly style?: CSSProperties;
}

/** Neutral frame for a missing image. It keeps the space, so nothing moves later. */
export function Placeholder({ label, ratio = 'video', style }: PlaceholderProps) {
  return (
    <div
      className={clsx(
        'grid w-full place-items-center rounded-md border border-dashed border-control',
        'bg-surface p-4 text-center text-small text-fg-muted',
        RATIOS[ratio],
      )}
      style={style}
    >
      {label}
    </div>
  );
}
