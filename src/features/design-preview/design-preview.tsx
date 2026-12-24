import { Sun } from 'lucide-react';
import { contrastRatio } from '@/shared/lib/contrast';
import { Badge } from '@/shared/ui/badge';
import { Button } from '@/shared/ui/button';
import { Card } from '@/shared/ui/card';
import { Heading } from '@/shared/ui/heading';
import { Icon } from '@/shared/ui/icon';
import { Link } from '@/shared/ui/link';
import { Placeholder } from '@/shared/ui/placeholder';
import { Prose } from '@/shared/ui/prose';
import { Skeleton } from '@/shared/ui/skeleton';
import { colorTokens, type ColorToken } from '@/shared/ui/tokens';

const THEMES = [
  { id: 'light', title: 'Light' },
  { id: 'dark', title: 'Dark' },
] as const;

function ratio(theme: 'light' | 'dark', token: ColorToken, background: ColorToken): string {
  return `${contrastRatio(colorTokens[token][theme], colorTokens[background][theme]).toFixed(2)}:1`;
}

function ThemePanel({
  theme,
  title,
}: {
  readonly theme: 'light' | 'dark';
  readonly title: string;
}) {
  return (
    <section data-theme={theme} aria-label={title} className="space-y-8 bg-bg p-6 text-fg">
      <Heading level={2}>{title}</Heading>
      <ul className="space-y-2">
        {(Object.keys(colorTokens) as ColorToken[]).map((name) => (
          <li key={name} className="flex flex-wrap items-baseline gap-x-3 text-small">
            <span
              className="inline-block size-4 rounded-sm border border-border"
              style={{ background: `var(--color-${name})` }}
            />
            <span className="font-medium">{name}</span>
            <span className="text-fg-muted">{colorTokens[name][theme]}</span>
            <span>{ratio(theme, name, 'bg')}</span>
            <span className="text-fg-muted">on bg</span>
            <span>{ratio(theme, name, 'surface')}</span>
            <span className="text-fg-muted">on surface</span>
          </li>
        ))}
      </ul>
      <Heading level={3}>Heading</Heading>
      <div className="flex flex-wrap gap-3">
        <Button>Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button disabled>Disabled</Button>
      </div>
      <p className="flex flex-wrap gap-4">
        <Link href="/">Text link</Link>
        <Link href="/" variant="plain">
          Plain link
        </Link>
        <Link href="/" variant="primary">
          Button link
        </Link>
      </p>
      <div className="flex flex-wrap gap-3">
        <Badge>Badge</Badge>
        <Badge tone="accent">Accent badge</Badge>
      </div>
      <Card>
        <p>Card</p>
      </Card>
      <p className="flex items-center gap-2">
        <Icon icon={Sun} />
        <Icon icon={Sun} label="Decorative icon with a label" />
      </p>
      <Placeholder label="Placeholder label" />
      <Skeleton className="h-8 w-40" />
      <Prose>
        <p>Prose sample</p>
      </Prose>
    </section>
  );
}

/** English only: this page is a tool for the author, not a page of the site. */
export function DesignPreview() {
  return (
    <main className="min-h-dvh bg-bg text-fg">
      <div className="mx-auto max-w-page px-6 py-10">
        <Heading level={1}>Design preview</Heading>
        <p className="mt-3 mb-8 text-fg-muted">
          Tokens and primitives, in light and dark, for review before the home sections.
        </p>
        <div className="grid gap-6 lg:grid-cols-2">
          {THEMES.map(({ id, title }) => (
            <ThemePanel key={id} theme={id} title={title} />
          ))}
        </div>
      </div>
    </main>
  );
}
