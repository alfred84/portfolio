import type { ReactNode } from 'react';
import { Container } from './container';
import { Heading } from './heading';

interface SectionProps {
  /** Anchor of the section, as used in the navigation. */
  readonly id: string;
  readonly title: string;
  readonly children: ReactNode;
}

export function Section({ id, title, children }: SectionProps) {
  const headingId = `${id}-heading`;

  return (
    <section id={id} aria-labelledby={headingId} className="scroll-mt-16 py-section">
      <Container>
        <Heading level={2} id={headingId}>
          {title}
        </Heading>
        <div className="mt-8">{children}</div>
      </Container>
    </section>
  );
}
