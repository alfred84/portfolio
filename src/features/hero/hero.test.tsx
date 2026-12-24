import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderWithIntl } from '@/shared/testing/render-with-intl';
import { Hero } from './hero';

const props = {
  name: 'Ada Example',
  title: 'Senior software engineer',
  valueProposition: 'I design and ship reliable web products.',
  status: 'open' as const,
  github: 'https://github.com/example',
  linkedin: 'https://www.linkedin.com/in/example',
};

describe('Hero', () => {
  it('HR-01: shows the name as the only level-one heading, the title and the value proposition', () => {
    renderWithIntl(<Hero {...props} />);

    expect(screen.getByRole('heading', { level: 1, name: 'Ada Example' })).toBeVisible();
    expect(screen.getByText('Senior software engineer')).toBeVisible();
    expect(screen.getByText('I design and ship reliable web products.')).toBeVisible();
  });

  it('HR-02: shows the availability badge in text', () => {
    renderWithIntl(<Hero {...props} />);

    expect(screen.getByText('Open to work')).toBeVisible();
  });

  it('HR-03: offers view projects, resume download and contact', () => {
    renderWithIntl(<Hero {...props} resumeHref="/resume.pdf" />);

    expect(screen.getByRole('link', { name: 'View projects' })).toHaveAttribute(
      'href',
      '/en/#projects',
    );
    expect(screen.getByRole('link', { name: 'Download resume' })).toHaveAttribute(
      'href',
      '/resume.pdf',
    );
    expect(screen.getByRole('link', { name: 'Contact' })).toHaveAttribute('href', '/en/#contact');
  });

  it('HR-03: hides the download action when no resume file is configured', () => {
    renderWithIntl(<Hero {...props} />);

    expect(screen.queryByRole('link', { name: 'Download resume' })).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'View projects' })).toBeVisible();
    expect(screen.getByRole('link', { name: 'Contact' })).toBeVisible();
  });

  it('HR-04: links to GitHub and LinkedIn with accessible names', () => {
    renderWithIntl(<Hero {...props} />);

    expect(screen.getByRole('link', { name: 'GitHub' })).toHaveAttribute('href', props.github);
    expect(screen.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute('href', props.linkedin);
  });

  it('HR-01: the hero follows the locale', () => {
    renderWithIntl(<Hero {...props} />, 'es');

    expect(screen.getByRole('link', { name: 'Ver proyectos' })).toHaveAttribute(
      'href',
      '/es/#projects',
    );
    expect(screen.getByRole('link', { name: 'Contacto' })).toBeVisible();
  });
});
