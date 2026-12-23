import { clsx } from 'clsx';
import type { ComponentProps } from 'react';
import { controlStyles, type ControlVariant } from './control-styles';

interface ButtonProps extends ComponentProps<'button'> {
  readonly variant?: ControlVariant;
}

export function Button({ variant = 'primary', type = 'button', className, ...props }: ButtonProps) {
  return <button {...props} type={type} className={clsx(controlStyles(variant), className)} />;
}
