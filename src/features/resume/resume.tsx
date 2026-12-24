import type { Certification } from '@/domain/profile/profile';
import type { Role } from '@/domain/experience/experience';
import type { Skills } from '@/domain/skill/skill';

export interface ResumeDownload {
  readonly href: string;
  readonly fileName: string;
  readonly language: 'en' | 'es';
  readonly sizeBytes: number;
}

interface ResumeProps {
  readonly name: string;
  readonly title: string;
  readonly summary: readonly string[];
  readonly roles: readonly Role[];
  readonly skills: Skills;
  readonly certifications: readonly Certification[];
  readonly download?: ResumeDownload;
}

export function Resume(_props: ResumeProps) {
  return (
    <>
      <h1>Resume</h1>
      <a href="/resume.pdf">PDF</a>
    </>
  );
}
