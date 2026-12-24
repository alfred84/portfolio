import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Section } from './section';

describe('Section', () => {
  it('is a landmark named by its heading, with an anchor', () => {
    render(
      <Section id="skills" title="Skills">
        <p>Content</p>
      </Section>,
    );

    const section = screen.getByRole('region', { name: 'Skills' });
    expect(section).toHaveAttribute('id', 'skills');
    expect(within(section).getByRole('heading', { level: 2 })).toHaveTextContent('Skills');
    expect(within(section).getByText('Content')).toBeInTheDocument();
  });
});
