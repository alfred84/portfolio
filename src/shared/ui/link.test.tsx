import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Link } from './link';

describe('Link', () => {
  it('DS-04: an internal link has no external attributes', () => {
    render(<Link href="/projects">Projects</Link>);

    const link = screen.getByRole('link', { name: 'Projects' });
    expect(link).toHaveAttribute('href', '/projects');
    expect(link).not.toHaveAttribute('rel');
    expect(link).not.toHaveAttribute('download');
  });

  it.each(['https://github.com/alfred84', 'http://example.com', '//example.com/page'])(
    'DS-04: %s is external and shares nothing with the target',
    (href) => {
      render(<Link href={href}>Elsewhere</Link>);

      const link = screen.getByRole('link', { name: 'Elsewhere' });
      expect(link).toHaveAttribute('href', href);
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    },
  );

  it('DS-04: a download link saves the file', () => {
    render(
      <Link href="/resume.pdf" download>
        Resume
      </Link>,
    );

    expect(screen.getByRole('link', { name: 'Resume' })).toHaveAttribute('download');
  });

  it('DS-04: an email link is a plain link', () => {
    render(<Link href="mailto:someone@example.com">Email</Link>);

    const link = screen.getByRole('link', { name: 'Email' });
    expect(link).toHaveAttribute('href', 'mailto:someone@example.com');
    expect(link).not.toHaveAttribute('rel');
  });

  it('DS-05: a link that looks like a button has the height of a primary control', () => {
    render(
      <Link href="/projects" variant="primary">
        View projects
      </Link>,
    );

    expect(screen.getByRole('link', { name: 'View projects' })).toHaveClass('min-h-11');
  });
});
