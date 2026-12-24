interface ProjectMediaProps {
  readonly src: string;
  readonly alt: string;
  readonly width: number;
  readonly height: number;
  readonly available: boolean;
  readonly missingLabel: string;
  readonly caption?: string;
}

/** One case study screenshot, or a labeled frame when the file is missing. */
export function ProjectMedia(_props: ProjectMediaProps): null {
  throw new Error('not implemented');
}
