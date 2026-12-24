import { screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { renderWithIntl } from '@/shared/testing/render-with-intl';
import { Header } from './header';

vi.mock('next/navigation', async (importOriginal) => ({
  ...(await importOriginal<object>()),
  usePathname: () => '/en',
  useRouter: () => ({}),
}));

describe('Header', () => {
  it('SH-01: has the theme toggle and the language switcher', () => {
    renderWithIntl(<Header name="Ada Example" locales={['en', 'es']} />);

    const banner = screen.getByRole('banner');
    expect(within(banner).getByRole('group', { name: 'Theme' })).toBeVisible();
    expect(within(banner).getByRole('link', { name: 'Español' })).toBeVisible();
  });

  it('SH-01: shows the name as the link to Home', () => {
    renderWithIntl(<Header name="Ada Example" locales={['en']} />);

    const banner = screen.getByRole('banner');
    expect(within(banner).getByRole('link', { name: 'Ada Example' })).toHaveAttribute(
      'href',
      '/en',
    );
  });

  it.each([
    ['en', ['About', 'Projects', 'Skills', 'Experience', 'Approach', 'Contact']],
    ['es', ['Sobre mí', 'Proyectos', 'Habilidades', 'Experiencia', 'Enfoque', 'Contacto']],
  ] as const)('SH-01, SH-02: links to every section of Home in %s', (locale, names) => {
    renderWithIntl(<Header name="Ada Example" locales={['en', 'es']} />, locale);

    const nav = screen.getByRole('navigation', { name: locale === 'en' ? 'Main' : 'Principal' });
    const links = within(nav).getAllByRole('link');

    expect(links.map((link) => link.textContent)).toEqual(names);
    expect(links.map((link) => link.getAttribute('href'))).toEqual(
      ['about', 'projects', 'skills', 'experience', 'approach', 'contact'].map(
        (id) => `/${locale}#${id}`,
      ),
    );
  });
});
