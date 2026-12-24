import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderWithIntl } from '@/shared/testing/render-with-intl';
import { Resume } from './resume';

const summary = [
  'I build web products with a focus on maintainable architecture.',
  'I work closely with product and design to keep delivery predictable.',
];

const roles = [
  {
    title: 'Staff engineer',
    confidential: false,
    company: 'Public Co',
    start: '2024-03',
    end: null,
    remote: true,
    highlights: ['Led the rewrite.', 'Cut the release cycle.'],
  },
];

const skills = { frontend: [{ name: 'TypeScript', context: 'Application code and tests' }] };

const certifications = [
  {
    name: 'Example certification',
    issuer: 'Example issuer',
    year: 2024,
    url: 'https://example.com/verify',
  },
];

const englishPdf = {
  href: '/resume-en.pdf',
  fileName: 'Alfredo-Saltaren-Resume.pdf',
  language: 'en' as const,
  sizeBytes: 245760,
};

const spanishPdf = {
  href: '/resume-es.pdf',
  fileName: 'Alfredo-Saltaren-CV.pdf',
  language: 'es' as const,
  sizeBytes: 204800,
};

const props = {
  name: 'Ada Example',
  title: 'Senior software engineer',
  summary,
  roles,
  skills,
  certifications,
};

describe('Resume', () => {
  it('RS-01: shows the summary, experience, skills and certifications', () => {
    renderWithIntl(<Resume {...props} />);

    expect(screen.getByRole('heading', { level: 1, name: 'Ada Example' })).toBeVisible();
    expect(screen.getByText(summary[0] ?? '')).toBeVisible();
    expect(screen.getByRole('heading', { name: 'Staff engineer' })).toBeVisible();
    expect(screen.getByText('TypeScript')).toBeVisible();
    expect(screen.getByText('Example certification')).toBeVisible();
  });

  it('RS-02, RS-03, RS-04: the English download names format, language, size and file', () => {
    renderWithIntl(<Resume {...props} download={englishPdf} />);

    const link = screen.getByRole('link', { name: /PDF.*English.*240\s*KB/i });
    expect(link).toHaveAttribute('href', englishPdf.href);
    expect(link).toHaveAttribute('download', englishPdf.fileName);
  });

  it('RS-02: the Spanish page prefers the Spanish PDF', () => {
    renderWithIntl(<Resume {...props} download={spanishPdf} />, 'es');

    const link = screen.getByRole('link', { name: /PDF.*español.*200\s*KB/i });
    expect(link).toHaveAttribute('href', spanishPdf.href);
    expect(link).toHaveAttribute('download', spanishPdf.fileName);
  });

  it('RS-02: the Spanish page says when the file is in English', () => {
    renderWithIntl(<Resume {...props} download={englishPdf} />, 'es');

    expect(screen.getByRole('link', { name: /PDF.*inglés.*240\s*KB/i })).toHaveAttribute(
      'href',
      englishPdf.href,
    );
  });

  it('RS-05: hides the download link when no PDF is configured', () => {
    renderWithIntl(<Resume {...props} />);

    expect(screen.queryByRole('link', { name: /PDF/i })).not.toBeInTheDocument();
  });

  it('RS-01: shows placeholders, a past confidential role and a skill without context', () => {
    renderWithIntl(
      <Resume
        name="Ada Example"
        title="TODO(me): professional title"
        summary={['TODO(me): first about paragraph', 'TODO(me): second about paragraph']}
        roles={[
          {
            title: 'Senior engineer',
            confidential: true,
            description: 'A regulated payments platform',
            start: '2021-01',
            end: 'TODO(me): end month as YYYY-MM',
            remote: false,
            highlights: ['TODO(me): first impact of this role', 'Shipped the billing service.'],
          },
        ]}
        skills={{ backend: [{ name: 'Node.js' }] }}
        certifications={[{ name: 'Example certification', issuer: 'Example issuer', year: 2024 }]}
      />,
    );

    expect(screen.getByText('TODO(me): professional title')).toBeVisible();
    expect(screen.getByText('A regulated payments platform')).toBeVisible();
    expect(screen.getByText('TODO(me): end month as YYYY-MM')).toBeVisible();
    expect(screen.getByText('Node.js')).toBeVisible();
    expect(screen.getByText('Example certification')).toBeVisible();
    expect(screen.queryByRole('link', { name: /Verify/ })).not.toBeInTheDocument();
  });
});
