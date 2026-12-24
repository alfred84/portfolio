import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderWithIntl } from '@/shared/testing/render-with-intl';
import { About } from './about';

const paragraphs = [
  'I build web products with a focus on maintainable architecture.',
  'I work closely with product and design to keep delivery predictable.',
];

const certification = {
  name: 'Example certification',
  issuer: 'Example issuer',
  year: 2024,
  url: 'https://example.com/verify',
};

const now = new Date('2026-12-24T00:00:00Z');

describe('About', () => {
  it('AB-01: shows each about paragraph', () => {
    renderWithIntl(
      <About paragraphs={paragraphs} startYear={2018} certifications={[]} now={now} />,
    );

    for (const paragraph of paragraphs) {
      expect(screen.getByText(paragraph)).toBeVisible();
    }
  });

  it('AB-04: shows the full years of experience for a fixed clock', () => {
    renderWithIntl(
      <About paragraphs={paragraphs} startYear={2018} certifications={[]} now={now} />,
    );

    expect(screen.getByText('8 years of experience')).toBeVisible();
  });

  it('AB-02: shows a certification with name, issuer, year and a named verification link', () => {
    renderWithIntl(
      <About paragraphs={paragraphs} startYear={2018} certifications={[certification]} now={now} />,
    );

    expect(screen.getByRole('heading', { name: 'Certifications' })).toBeVisible();
    expect(screen.getByText('Example certification')).toBeVisible();
    expect(screen.getByText('Example issuer')).toBeVisible();
    expect(screen.getByText('2024')).toBeVisible();
    expect(screen.getByRole('link', { name: 'Verify Example certification' })).toHaveAttribute(
      'href',
      certification.url,
    );
  });

  it('AB-02: a certification without a URL is plain text', () => {
    renderWithIntl(
      <About
        paragraphs={paragraphs}
        startYear={2018}
        certifications={[{ name: 'Plain certification', issuer: 'Example issuer', year: 2023 }]}
        now={now}
      />,
    );

    expect(screen.getByText('Plain certification')).toBeVisible();
    expect(screen.queryByRole('link', { name: /Plain certification/ })).not.toBeInTheDocument();
  });

  it('AB-03: hides the certifications block when there are none', () => {
    renderWithIntl(
      <About paragraphs={paragraphs} startYear={2018} certifications={[]} now={now} />,
    );

    expect(screen.queryByRole('heading', { name: 'Certifications' })).not.toBeInTheDocument();
    expect(screen.queryByRole('list')).not.toBeInTheDocument();
  });

  it('AB-04: a missing start year stays a visible placeholder', () => {
    renderWithIntl(
      <About
        paragraphs={paragraphs}
        startYear="TODO(me): year professional experience started"
        certifications={[]}
        now={now}
      />,
    );

    expect(screen.getByText('TODO(me): year professional experience started')).toBeVisible();
    expect(screen.queryByText(/years of experience/)).not.toBeInTheDocument();
  });

  it('AB-01: the about section follows the locale', () => {
    renderWithIntl(
      <About paragraphs={paragraphs} startYear={2018} certifications={[certification]} now={now} />,
      'es',
    );

    expect(screen.getByText('8 años de experiencia')).toBeVisible();
    expect(screen.getByRole('heading', { name: 'Certificaciones' })).toBeVisible();
    expect(screen.getByRole('link', { name: 'Verificar Example certification' })).toBeVisible();
  });
});
