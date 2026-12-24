import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { renderWithIntl } from '@/shared/testing/render-with-intl';
import { LanguageSwitcher } from './language-switcher';

const push = vi.hoisted(() => vi.fn());

vi.mock('next/navigation', async (importOriginal) => ({
  ...(await importOriginal<object>()),
  usePathname: () => window.location.pathname,
  useRouter: () => ({ push }),
}));

beforeEach(() => {
  push.mockClear();
  window.history.replaceState(null, '', '/en/projects/example');
});

describe('LanguageSwitcher', () => {
  it('IN-04: links to the same page in the other language, named in that language', () => {
    renderWithIntl(<LanguageSwitcher locales={['en', 'es']} />);

    const link = screen.getByRole('link', { name: 'Español' });
    expect(link).toHaveAttribute('href', '/es/projects/example');
    expect(link).toHaveAttribute('lang', 'es');
    expect(link).toHaveAttribute('hreflang', 'es');
    expect(screen.queryByRole('link', { name: 'English' })).not.toBeInTheDocument();
  });

  it('IN-04: keeps the query and the hash', async () => {
    window.history.replaceState(null, '', '/en/projects/example?from=home#result');
    renderWithIntl(<LanguageSwitcher locales={['en', 'es']} />);

    await userEvent.click(screen.getByRole('link', { name: 'Español' }));

    expect(push).toHaveBeenCalledOnce();
    expect(push.mock.calls[0]?.[0]).toBe('/es/projects/example?from=home#result');
  });

  it('leaves a click that opens a new tab to the browser', async () => {
    window.history.replaceState(null, '', '/en/projects/example?from=home');
    renderWithIntl(<LanguageSwitcher locales={['en', 'es']} />);
    const user = userEvent.setup();

    await user.keyboard('{Control>}');
    await user.click(screen.getByRole('link', { name: 'Español' }));

    expect(push).not.toHaveBeenCalled();
  });

  it('IN-13: does not exist with one active language', () => {
    const { container } = renderWithIntl(<LanguageSwitcher locales={['en']} />);

    expect(container).toBeEmptyDOMElement();
  });
});
