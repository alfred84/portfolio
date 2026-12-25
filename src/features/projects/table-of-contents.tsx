'use client';

import { useEffect, useId, useState } from 'react';
import { Link } from '@/shared/ui/link';

export interface TocItem {
  readonly id: string;
  readonly label: string;
}

interface TableOfContentsProps {
  readonly items: readonly TocItem[];
  readonly label: string;
}

/** Sticky list of case study sections. */
export function TableOfContents({ items, label }: TableOfContentsProps) {
  const toggleId = useId();
  const [active, setActive] = useState<string>();

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;

    const ratios = new Map<string, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const heading = entry.target.querySelector('h2');
          const id = heading instanceof HTMLElement ? heading.id : entry.target.id;
          ratios.set(id, entry.isIntersecting ? entry.intersectionRatio : 0);
        }

        let next: string | undefined;
        let best = 0;
        for (const item of items) {
          const ratio = ratios.get(item.id) ?? 0;
          if (ratio > best) {
            next = item.id;
            best = ratio;
          }
        }
        setActive(best > 0 ? next : undefined);
      },
      { threshold: [0, 0.25, 0.5, 0.75, 1] },
    );

    for (const item of items) {
      const node = document.getElementById(item.id);
      const section = node?.closest('section') ?? node;
      if (section) observer.observe(section);
    }

    return () => {
      observer.disconnect();
    };
  }, [items]);

  return (
    <nav aria-label={label} className="lg:sticky lg:top-24 lg:self-start">
      <input id={toggleId} type="checkbox" className="peer sr-only lg:hidden" />
      <label htmlFor={toggleId} className="flex min-h-11 cursor-pointer items-center lg:hidden">
        {label}
      </label>
      <ol className="mt-3 hidden space-y-2 peer-checked:block lg:mt-0 lg:block">
        {items.map((item) => {
          const current = active === item.id;
          return (
            <li key={item.id}>
              <Link
                href={`#${item.id}`}
                variant="plain"
                aria-current={current ? 'location' : undefined}
                className={current ? 'font-semibold text-accent underline' : undefined}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
