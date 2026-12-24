import { clsx } from 'clsx';
import type { LucideIcon } from 'lucide-react';

interface IconProps {
  readonly icon: LucideIcon;
  /** Only for an icon that carries meaning on its own. Otherwise it is decorative. */
  readonly label?: string;
  readonly className?: string;
}

export function Icon({ icon: Glyph, label, className }: IconProps) {
  const semantics = label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true };

  return <Glyph {...semantics} focusable={false} className={clsx('size-5 shrink-0', className)} />;
}
