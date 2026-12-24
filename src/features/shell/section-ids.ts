/** Anchors of the sections of Home, in page order. */
export const SECTION_IDS = [
  'about',
  'projects',
  'skills',
  'experience',
  'approach',
  'contact',
] as const;

export type SectionId = (typeof SECTION_IDS)[number];

export type SectionLabels = Readonly<Record<SectionId, string>>;
