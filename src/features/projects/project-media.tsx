import type { CSSProperties } from 'react';
import { isPlaceholder } from '@/domain/content/placeholder';
import { Badge } from '@/shared/ui/badge';
import { Placeholder } from '@/shared/ui/placeholder';

interface ProjectMediaProps {
  readonly src: string;
  readonly alt: string;
  readonly width: number;
  readonly height: number;
  readonly available: boolean;
  readonly missingLabel: string;
  readonly caption?: string;
}

function Fact({ value }: { readonly value: string }) {
  return isPlaceholder(value) ? <Badge>{value}</Badge> : value;
}

/** One case study screenshot, or a labeled frame when the file is missing. */
export function ProjectMedia({
  src,
  alt,
  width,
  height,
  available,
  missingLabel,
  caption,
}: ProjectMediaProps) {
  const ratio: CSSProperties = { aspectRatio: `${width} / ${height}` };
  const missing = !available || isPlaceholder(src);

  return (
    <figure className="space-y-2">
      {missing ? (
        <div className="space-y-2">
          <Placeholder label={missingLabel} style={ratio} />
          {isPlaceholder(src) ? <Badge>{src}</Badge> : null}
          {isPlaceholder(alt) ? <Badge>{alt}</Badge> : null}
        </div>
      ) : (
        // File images are local and already sized in content; next/image is not required here.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          className="h-auto w-full"
          style={ratio}
        />
      )}
      {caption ? (
        <figcaption>
          <Fact value={caption} />
        </figcaption>
      ) : null}
    </figure>
  );
}
