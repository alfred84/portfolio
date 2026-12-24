'use client';

import { useLocale } from 'next-intl';
import { useEffect, useState } from 'react';
import { Link } from '@/shared/ui/link';
import { usePathname } from '@/shared/i18n/navigation';
import { SECTION_IDS, type SectionId, type SectionLabels } from './section-ids';

interface SectionLinksProps {
  readonly className?: string;
  readonly labels: SectionLabels;
}

export function SectionLinks({ className, labels }: SectionLinksProps) {
  const locale = useLocale();
  const pathname = usePathname();
  const onHome = pathname === '/' || pathname === `/${locale}`;
  const [active, setActive] = useState<SectionId>();

  useEffect(() => {
    if (!onHome || typeof IntersectionObserver === 'undefined') return;

    const ratios = new Map<string, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          ratios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
        }

        let next: SectionId | undefined;
        let best = 0;
        for (const id of SECTION_IDS) {
          const ratio = ratios.get(id) ?? 0;
          if (ratio > best) {
            next = id;
            best = ratio;
          }
        }
        setActive(best > 0 ? next : undefined);
      },
      { threshold: [0, 0.25, 0.5, 0.75, 1] },
    );

    for (const id of SECTION_IDS) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }

    return () => {
      observer.disconnect();
    };
  }, [onHome]);

  return (
    <ul className={className}>
      {SECTION_IDS.map((id) => {
        const current = active === id;
        return (
          <li key={id}>
            <Link
              href={`/#${id}`}
              variant="plain"
              aria-current={current ? 'location' : undefined}
              className={current ? 'font-semibold text-accent underline' : undefined}
            >
              {labels[id]}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
