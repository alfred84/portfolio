'use client';

import { useEffect, useId, useRef } from 'react';

interface MermaidDiagramProps {
  readonly source: string;
  readonly alt: string;
}

/** Renders Mermaid only after the figure enters the viewport. */
export function MermaidDiagram({ source, alt }: MermaidDiagramProps) {
  const host = useRef<HTMLDivElement>(null);
  const reactId = useId();

  useEffect(() => {
    const node = host.current;
    if (!node || typeof IntersectionObserver === 'undefined') return;

    let cancelled = false;
    const observer = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      observer.disconnect();

      void import('mermaid').then(async ({ default: mermaid }) => {
        mermaid.initialize({ startOnLoad: false, securityLevel: 'strict' });
        const id = `diagram-${reactId.replaceAll(':', '')}`;
        const { svg } = await mermaid.render(id, source);
        if (cancelled || !host.current) return;
        const parsed = new DOMParser().parseFromString(svg, 'image/svg+xml');
        host.current.replaceChildren(parsed.documentElement);
      });
    });

    observer.observe(node);
    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, [reactId, source]);

  return <div ref={host} role="img" aria-label={alt} />;
}
