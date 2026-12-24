'use client';

import { Monitor, Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';
import { useId, useSyncExternalStore } from 'react';
import { Icon } from '@/shared/ui/icon';

const CHOICES = [
  { value: 'system', icon: Monitor },
  { value: 'light', icon: Sun },
  { value: 'dark', icon: Moon },
] as const;

interface ThemeToggleProps {
  readonly labels: Readonly<Record<'group' | (typeof CHOICES)[number]['value'], string>>;
}

const subscribeToNothing = () => () => undefined;

/** The saved choice exists only in the browser, so the server HTML must not claim one. */
function useIsHydrated(): boolean {
  return useSyncExternalStore(
    subscribeToNothing,
    () => true,
    () => false,
  );
}

export function ThemeToggle({ labels }: ThemeToggleProps) {
  const name = useId();
  const { theme, setTheme } = useTheme();
  const isHydrated = useIsHydrated();

  return (
    <fieldset className="noscript:hidden">
      <legend className="sr-only">{labels.group}</legend>
      <div className="flex">
        {CHOICES.map(({ value, icon }) => (
          <label key={value} className="relative grid size-11 place-items-center lg:size-9">
            <input
              type="radio"
              name={name}
              value={value}
              checked={isHydrated && theme === value}
              onChange={() => {
                setTheme(value);
              }}
              className="peer absolute inset-0 cursor-pointer appearance-none rounded-sm border border-transparent checked:border-control checked:bg-surface"
            />
            <Icon
              icon={icon}
              className="pointer-events-none relative peer-checked:text-accent peer-hover:text-accent"
            />
            <span className="sr-only">{labels[value]}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
