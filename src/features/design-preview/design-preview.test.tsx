import { screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderWithIntl } from '@/shared/testing/render-with-intl';
import { colorTokens } from '@/shared/ui/tokens';
import { DesignPreview } from './design-preview';
import { isDesignPreviewEnabled } from './is-design-preview-enabled';

describe('isDesignPreviewEnabled', () => {
  it('DS-13: allows the page only in development', () => {
    expect(isDesignPreviewEnabled('development')).toBe(true);
    expect(isDesignPreviewEnabled('preview')).toBe(false);
    expect(isDesignPreviewEnabled('production')).toBe(false);
  });
});

describe('DesignPreview', () => {
  it('DS-12: shows every color token with its contrast ratio, in light and dark', () => {
    renderWithIntl(<DesignPreview />);

    for (const theme of ['Light', 'Dark'] as const) {
      const panel = screen.getByRole('region', { name: theme });
      for (const name of Object.keys(colorTokens)) {
        expect(within(panel).getByText(name)).toBeVisible();
      }
      expect(within(panel).getAllByText(/:1$/).length).toBeGreaterThan(0);
    }
  });

  it('DS-12: shows every primitive and the states of the controls', () => {
    renderWithIntl(<DesignPreview />);

    const light = screen.getByRole('region', { name: 'Light' });
    expect(within(light).getByRole('heading', { name: 'Heading' })).toBeVisible();
    expect(within(light).getByRole('button', { name: 'Primary' })).toBeEnabled();
    expect(within(light).getByRole('button', { name: 'Secondary' })).toBeEnabled();
    expect(within(light).getByRole('button', { name: 'Disabled' })).toBeDisabled();
    expect(within(light).getByRole('link', { name: 'Text link' })).toBeVisible();
    expect(within(light).getByText('Badge')).toBeVisible();
    expect(within(light).getByText('Card')).toBeVisible();
    expect(within(light).getByText('Placeholder label')).toBeVisible();
    expect(within(light).getByText('Prose sample')).toBeVisible();
  });
});
