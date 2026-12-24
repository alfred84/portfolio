import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { renderWithIntl } from '@/shared/testing/render-with-intl';
import { ErrorPage } from './error-page';
import { LoadingPage } from './loading-page';
import { NotFoundPage } from './not-found-page';

describe('NotFoundPage', () => {
  it.each([
    ['en', 'Page not found', 'Go to the home page'],
    ['es', 'Página no encontrada', 'Ir a la página de inicio'],
  ] as const)('SH-10: explains the problem and links to Home in %s', (locale, title, home) => {
    renderWithIntl(<NotFoundPage />, locale);

    expect(screen.getByRole('heading', { level: 1, name: title })).toBeVisible();
    expect(screen.getByRole('link', { name: home })).toHaveAttribute('href', `/${locale}`);
  });
});

describe('ErrorPage', () => {
  it.each([
    ['en', 'Something went wrong', 'Try again'],
    ['es', 'Algo salió mal', 'Reintentar'],
  ] as const)('SH-10: offers a retry in %s', async (locale, title, action) => {
    const retry = vi.fn();
    renderWithIntl(<ErrorPage error={new Error('boom')} retry={retry} />, locale);

    expect(screen.getByRole('heading', { level: 1, name: title })).toBeVisible();
    await userEvent.click(screen.getByRole('button', { name: action }));

    expect(retry).toHaveBeenCalledOnce();
  });

  it('SH-10: does not show the technical message to the visitor', () => {
    renderWithIntl(<ErrorPage error={new Error('secret at db.internal')} retry={vi.fn()} />);

    expect(screen.queryByText(/db\.internal/)).not.toBeInTheDocument();
  });
});

describe('LoadingPage', () => {
  it.each([
    ['en', 'Loading'],
    ['es', 'Cargando'],
  ] as const)('SH-10: announces that the page is loading in %s', (locale, text) => {
    renderWithIntl(<LoadingPage />, locale);

    expect(screen.getByRole('status')).toHaveTextContent(text);
  });
});
