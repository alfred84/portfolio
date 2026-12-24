import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderToString } from 'react-dom/server';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ThemeProvider } from '@/shared/ui/theme-provider';
import { ThemeToggle } from './theme-toggle';

const labels = { group: 'Theme', system: 'System', light: 'Light', dark: 'Dark' };

const toggle = (
  <ThemeProvider>
    <ThemeToggle labels={labels} />
  </ThemeProvider>
);

beforeEach(() => {
  localStorage.clear();
  // jsdom has no media queries.
  vi.stubGlobal('matchMedia', () => ({
    matches: false,
    addListener: vi.fn(),
    removeListener: vi.fn(),
  }));
});

describe('ThemeToggle', () => {
  it('SH-07: offers system, light and dark in a named group, with system chosen', () => {
    render(toggle);

    expect(screen.getByRole('group', { name: 'Theme' })).toBeVisible();
    expect(screen.getAllByRole('radio')).toHaveLength(3);
    expect(screen.getByRole('radio', { name: 'System' })).toBeChecked();
  });

  it('SH-07: applies, exposes and saves the choice', async () => {
    render(toggle);

    await userEvent.click(screen.getByRole('radio', { name: 'Dark' }));

    expect(screen.getByRole('radio', { name: 'Dark' })).toBeChecked();
    expect(document.documentElement).toHaveAttribute('data-theme', 'dark');
    expect(localStorage.getItem('theme')).toBe('dark');
  });

  it('SH-07: shows the same choice in every toggle of the page', async () => {
    render(
      <ThemeProvider>
        <ThemeToggle labels={{ ...labels, group: 'Header theme' }} />
        <ThemeToggle labels={{ ...labels, group: 'Footer theme' }} />
      </ThemeProvider>,
    );

    const lightIn = (name: string) =>
      within(screen.getByRole('group', { name })).getByRole('radio', { name: 'Light' });
    await userEvent.click(lightIn('Header theme'));

    expect(lightIn('Header theme')).toBeChecked();
    expect(lightIn('Footer theme')).toBeChecked();
  });

  it('SH-07: claims no choice in the server HTML, where it is not known', () => {
    localStorage.setItem('theme', 'dark');

    const view = renderToString(toggle);

    expect(view).toContain('type="radio"');
    expect(view).not.toContain('checked=""');
  });
});
