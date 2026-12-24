import { screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { renderWithIntl } from '@/shared/testing/render-with-intl';
import { Footer } from './footer';

vi.mock('next/navigation', async (importOriginal) => ({
  ...(await importOriginal<object>()),
  usePathname: () => '/en',
  useRouter: () => ({}),
}));

const links = {
  github: 'https://github.com/example',
  linkedin: 'https://www.linkedin.com/in/example',
  email: 'ada@example.com',
  repository: 'https://github.com/example/portfolio',
};

const linkIn = (name: RegExp | string) =>
  within(screen.getByRole('contentinfo')).getByRole('link', { name });

describe('Footer', () => {
  it('SH-08: has the theme toggle and the language switcher', () => {
    renderWithIntl(<Footer name="Ada Example" links={links} locales={['en', 'es']} />);

    const footer = screen.getByRole('contentinfo');
    expect(within(footer).getByRole('group', { name: 'Theme' })).toBeVisible();
    expect(linkIn('Español')).toBeVisible();
  });

  it('SH-08: links to the profiles, the email and the source code', () => {
    renderWithIntl(<Footer name="Ada Example" links={links} locales={['en']} />);

    expect(linkIn('GitHub')).toHaveAttribute('href', links.github);
    expect(linkIn('LinkedIn')).toHaveAttribute('href', links.linkedin);
    expect(linkIn('Email')).toHaveAttribute('href', 'mailto:ada@example.com');
    expect(linkIn(/source code/i)).toHaveAttribute('href', links.repository);
  });

  it('SH-08: repeats the main links in its own labeled navigation', () => {
    renderWithIntl(<Footer name="Ada Example" links={links} locales={['en']} />);

    const nav = screen.getByRole('navigation', { name: 'Footer' });
    expect(within(nav).getByRole('link', { name: 'Projects' })).toHaveAttribute(
      'href',
      '/en#projects',
    );
  });

  it('shows a missing fact as a visible placeholder and not as a broken link', () => {
    const pending = { ...links, linkedin: 'TODO(me): LinkedIn profile URL' };
    renderWithIntl(<Footer name="Ada Example" links={pending} locales={['en']} />);

    expect(screen.queryByRole('link', { name: /linkedin/i })).not.toBeInTheDocument();
    expect(screen.getByText('TODO(me): LinkedIn profile URL')).toBeVisible();
  });
});
