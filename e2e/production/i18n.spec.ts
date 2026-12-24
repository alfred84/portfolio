import { expect, test } from '@playwright/test';

// Production starts in English only: `enabledLocales` in content/site.config.ts.

test('IN-12: a disabled locale does not exist', async ({ page }) => {
  const response = await page.goto('/es');

  expect(response?.status()).toBe(404);
});

test('IN-02: / ignores a disabled locale in the browser and in the saved choice', async ({
  request,
  baseURL,
}) => {
  const response = await request.get('/', {
    headers: { 'accept-language': 'es-CO,es', cookie: 'NEXT_LOCALE=es' },
    maxRedirects: 0,
  });

  expect(response.status()).toBe(307);
  expect(new URL(response.headers().location ?? '', baseURL).pathname).toBe('/en');
});

test('IN-12, IN-13: no page mentions the disabled locale', async ({ page }) => {
  const response = await page.goto('/en');

  expect(response?.status()).toBe(200);
  expect(response?.headers().link ?? '').not.toContain('hreflang');
  await expect(page.locator('link[hreflang]')).toHaveCount(0);
  await expect(page.locator('a[href^="/es"]')).toHaveCount(0);
  await expect(page.getByText('Español')).toHaveCount(0);
});
