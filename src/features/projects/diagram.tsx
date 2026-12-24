import type { Project } from '@/domain/project/project';

interface DiagramProps {
  readonly diagram: NonNullable<Project['diagram']>;
  readonly available: boolean;
  readonly missingLabel: string;
}

/** Architecture diagram, either a static image or Mermaid source. */
export function Diagram(_props: DiagramProps): null {
  throw new Error('not implemented');
}
