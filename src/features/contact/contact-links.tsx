import type { Availability } from '@/domain/availability/availability';
import type { SiteConfig } from '@/domain/site/site-config';

interface ContactLinksProps {
  readonly availability: Availability;
  readonly links: SiteConfig['links'];
  readonly now: Date;
}

export function ContactLinks(_props: ContactLinksProps) {
  return <p>Contact</p>;
}
