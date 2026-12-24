import type { Approach as ApproachContent } from '@/domain/approach/approach';

interface ApproachProps {
  readonly approach: ApproachContent;
  readonly repository?: string;
}

export function Approach(_props: ApproachProps) {
  return <h3>Quality</h3>;
}
