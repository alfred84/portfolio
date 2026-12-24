import { useTranslations } from 'next-intl';
import { Link } from '@/shared/ui/link';

/** Anchors of the sections of Home, in page order. */
export const SECTION_IDS = [
  'about',
  'projects',
  'skills',
  'experience',
  'approach',
  'contact',
] as const;

export function SectionLinks({ className }: { readonly className?: string }) {
  const t = useTranslations('shell.sections');

  return (
    <ul className={className}>
      {SECTION_IDS.map((id) => (
        <li key={id}>
          <Link href={`/#${id}`} variant="plain">
            {t(id)}
          </Link>
        </li>
      ))}
    </ul>
  );
}
