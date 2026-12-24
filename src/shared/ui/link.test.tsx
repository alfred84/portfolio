import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderWithIntl } from '@/shared/testing/render-with-intl';
import { Link } from './link';

describe('Link', () => {
  it.each(['en', 'es'] as const)('DS-04: an internal link stays in the language %s', (locale) => {
    renderWithIntl(
      <>
        <Link href="/projects">Projects</Link>
        <Link href="/#contact">Contact</Link>
      </>,
      locale,
    );

    const link = screen.getByRole('link', { name: 'Projects' });
    expect(link).toHaveAttribute('href', `/${locale}/projects`);
    expect(link).not.toHaveAttribute('rel');
    expect(link).not.toHaveAttribute('download');
    expect(screen.getByRole('link', { name: 'Contact' })).toHaveAttribute(
      'href',
      `/${locale}#contact`,
    );
  });

  it.each(['https://github.com/alfred84', 'http://example.com', '//example.com/page'])(
    'DS-04: %s is external and shares nothing with the target',
    (href) => {
      renderWithIntl(<Link href={href}>Elsewhere</Link>);

      const link = screen.getByRole('link', { name: 'Elsewhere' });
      expect(link).toHaveAttribute('href', href);
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    },
  );

  it('DS-04: a download link saves the file and has no language', () => {
    renderWithIntl(
      <Link href="/resume.pdf" download>
        Resume
      </Link>,
    );

    const link = screen.getByRole('link', { name: 'Resume' });
    expect(link).toHaveAttribute('href', '/resume.pdf');
    expect(link).toHaveAttribute('download');
  });

  it('DS-04: an email link is a plain link', () => {
    renderWithIntl(<Link href="mailto:someone@example.com">Email</Link>);

    const link = screen.getByRole('link', { name: 'Email' });
    expect(link).toHaveAttribute('href', 'mailto:someone@example.com');
    expect(link).not.toHaveAttribute('rel');
  });

  it('DS-05: a link that looks like a button has the height of a primary control', () => {
    renderWithIntl(
      <Link href="/projects" variant="primary">
        View projects
      </Link>,
    );

    expect(screen.getByRole('link', { name: 'View projects' })).toHaveClass('min-h-11');
  });
});
