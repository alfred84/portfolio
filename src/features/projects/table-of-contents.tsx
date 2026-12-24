export interface TocItem {
  readonly id: string;
  readonly label: string;
}

interface TableOfContentsProps {
  readonly items: readonly TocItem[];
}

/** Sticky list of case study sections. */
export function TableOfContents(_props: TableOfContentsProps): null {
  throw new Error('not implemented');
}
