import type { Role } from '@/domain/experience/experience';

interface ExperienceProps {
  readonly roles: readonly Role[];
}

export function Experience(_props: ExperienceProps) {
  return (
    <>
      <ol>
        <li>Past role</li>
      </ol>
      <p>Secret Client</p>
    </>
  );
}
