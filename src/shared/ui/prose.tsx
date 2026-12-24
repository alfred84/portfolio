import type { ReactNode } from 'react';

/** Styles for long text whose HTML comes from Markdown. See `.prose` in `globals.css`. */
export function Prose({ children }: { readonly children: ReactNode }) {
  return <div className="prose">{children}</div>;
}
