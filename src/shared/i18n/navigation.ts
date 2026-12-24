import { createNavigation } from 'next-intl/navigation';
import { LOCALES } from '@/domain/locale/locale';
import { routing } from './routing';

/** Links and router that keep the language of the current page. */
export const {
  Link: LocaleLink,
  usePathname,
  useRouter,
} = createNavigation({ ...routing, locales: LOCALES });
