import type { ReactNode } from 'react';
import type { Locale } from '@/domain/locale/locale';
import type { SiteConfig } from '@/domain/site/site-config';

interface FooterProps {
  readonly name: string;
  readonly links: SiteConfig['links'];
  readonly locales: readonly Locale[];
}

export function Footer(_props: FooterProps): ReactNode {
  throw new Error('not implemented');
}
