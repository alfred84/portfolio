import type { ReactNode } from 'react';
import type { Locale } from '@/domain/locale/locale';

interface HeaderProps {
  readonly name: string;
  readonly locales: readonly Locale[];
}

export function Header(_props: HeaderProps): ReactNode {
  throw new Error('not implemented');
}
