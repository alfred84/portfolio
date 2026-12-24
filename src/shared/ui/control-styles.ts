import { clsx } from 'clsx';

const VARIANTS = {
  primary: 'border-transparent bg-accent text-on-accent hover:shadow-raised',
  secondary: 'border-control bg-bg text-fg hover:border-accent hover:text-accent',
} as const;

export type ControlVariant = keyof typeof VARIANTS;

/** Shared look of buttons and of links that look like buttons. 44 px high (DS-05). */
export function controlStyles(variant: ControlVariant): string {
  return clsx(
    'inline-flex min-h-11 items-center justify-center gap-2 rounded-sm border px-5 py-2 font-medium',
    'disabled:cursor-not-allowed disabled:opacity-60',
    VARIANTS[variant],
  );
}
