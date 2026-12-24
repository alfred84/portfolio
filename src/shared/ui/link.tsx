import { clsx } from 'clsx';
import type { ReactNode } from 'react';
import { LocaleLink } from '@/shared/i18n/navigation';
import { controlStyles, type ControlVariant } from './control-styles';

const EXTERNAL = /^(?:https?:)?\/\//i;
const OTHER_SCHEME = /^[a-z][a-z\d+.-]*:/i;

interface LinkProps {
  readonly href: string;
  /** `text` for links inside text, `plain` for navigation, the others look like buttons. */
  readonly variant?: 'text' | 'plain' | ControlVariant;
  readonly download?: boolean;
  readonly className?: string;
  readonly 'aria-current'?: 'location';
  readonly children: ReactNode;
}

function linkStyles(variant: NonNullable<LinkProps['variant']>): string {
  switch (variant) {
    case 'text':
      return 'text-accent underline underline-offset-4 hover:decoration-2';
    case 'plain':
      return 'inline-flex min-h-6 items-center hover:text-accent';
    default:
      return controlStyles(variant);
  }
}

/**
 * Internal addresses have no language prefix: `/projects`, `/#contact`. Opens in the
 * same tab in every case, so the back button always works.
 */
export function Link({
  href,
  variant = 'text',
  download,
  className,
  children,
  'aria-current': ariaCurrent,
}: LinkProps) {
  const styles = clsx(linkStyles(variant), className);

  if (EXTERNAL.test(href)) {
    return (
      <a href={href} rel="noopener noreferrer" aria-current={ariaCurrent} className={styles}>
        {children}
      </a>
    );
  }
  if (download || OTHER_SCHEME.test(href)) {
    return (
      <a href={href} download={download} aria-current={ariaCurrent} className={styles}>
        {children}
      </a>
    );
  }
  return (
    <LocaleLink href={href} aria-current={ariaCurrent} className={styles}>
      {children}
    </LocaleLink>
  );
}
