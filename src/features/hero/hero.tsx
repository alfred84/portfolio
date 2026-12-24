interface HeroProps {
  readonly name: string;
  readonly title: string;
  readonly valueProposition: string;
  readonly status: 'open' | 'selective' | 'unavailable';
  readonly github: string;
  readonly linkedin: string;
  readonly resumeHref?: string;
}

export function Hero(_props: HeroProps) {
  return null;
}
