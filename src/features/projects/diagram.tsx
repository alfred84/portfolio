import { isPlaceholder } from '@/domain/content/placeholder';
import type { Project } from '@/domain/project/project';
import { Badge } from '@/shared/ui/badge';
import { Placeholder } from '@/shared/ui/placeholder';
import { MermaidDiagram } from './mermaid-diagram';

interface DiagramProps {
  readonly diagram: NonNullable<Project['diagram']>;
  readonly available: boolean;
  readonly missingLabel: string;
}

function Fact({ value }: { readonly value: string }) {
  return isPlaceholder(value) ? <Badge>{value}</Badge> : value;
}

function isMermaid(
  diagram: NonNullable<Project['diagram']>,
): diagram is Extract<NonNullable<Project['diagram']>, { mermaid: string }> {
  return 'mermaid' in diagram;
}

/** Architecture diagram, either a static image or Mermaid source. */
export function Diagram({ diagram, available, missingLabel }: DiagramProps) {
  return (
    <figure className="space-y-2">
      {isMermaid(diagram) ? (
        isPlaceholder(diagram.mermaid) ? (
          <Badge>{diagram.mermaid}</Badge>
        ) : (
          <MermaidDiagram source={diagram.mermaid} alt={diagram.alt} />
        )
      ) : available && !isPlaceholder(diagram.src) ? (
        // Diagram files are local content images; next/image is not required here.
        // eslint-disable-next-line @next/next/no-img-element
        <img src={diagram.src} alt={diagram.alt} className="h-auto w-full" />
      ) : (
        <div className="space-y-2">
          <Placeholder label={missingLabel} />
          {isPlaceholder(diagram.src) ? <Badge>{diagram.src}</Badge> : null}
          {isPlaceholder(diagram.alt) ? <Badge>{diagram.alt}</Badge> : null}
        </div>
      )}
      <figcaption>
        <Fact value={diagram.description} />
      </figcaption>
    </figure>
  );
}
