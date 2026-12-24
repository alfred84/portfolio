import { expect, test } from '@playwright/test';

for (const locale of ['en', 'es']) {
  test(`IN-01, IN-03: /${locale} responds in its language`, async ({ page }) => {
    const response = await page.goto(`/${locale}`);

    expect(response?.status()).toBe(200);
    await expect(page.locator('html')).toHaveAttribute('lang', locale);
  });
}

for (const path of ['/fr', '/en-US', '/anything', '/en/anything', '/es/anything/deeper']) {
  test(`IN-01: ${path} does not exist`, async ({ page }) => {
    const response = await page.goto(path);

    expect(response?.status()).toBe(404);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  });
}

const redirects: { name: string; headers: Record<string, string>; to: string }[] = [
  { name: 'a Spanish browser', headers: { 'accept-language': 'es-CO,es;q=0.9' }, to: '/es' },
  { name: 'an English browser', headers: { 'accept-language': 'en-US,en;q=0.9' }, to: '/en' },
  { name: 'another language', headers: { 'accept-language': 'de-DE,de;q=0.9' }, to: '/en' },
  { name: 'a malformed header', headers: { 'accept-language': ';;q=,,*-' }, to: '/en' },
  {
    name: 'a saved choice over the browser',
    headers: { 'accept-language': 'en-US', cookie: 'NEXT_LOCALE=es' },
    to: '/es',
  },
  {
    name: 'an invalid saved choice',
    headers: { 'accept-language': 'es', cookie: 'NEXT_LOCALE=fr' },
    to: '/es',
  },
];

for (const { name, headers, to } of redirects) {
  test(`IN-02: / follows ${name}`, async ({ request, baseURL }) => {
    const response = await request.get('/', { headers, maxRedirects: 0 });

    expect(response.status()).toBe(307);
    const location = new URL(response.headers().location ?? '', baseURL);
    expect(location.pathname).toBe(to);
  });
}

test('IN-02: a direct visit to a locale is never redirected', async ({ request }) => {
  const response = await request.get('/es', {
    headers: { 'accept-language': 'en-US' },
    maxRedirects: 0,
  });

  expect(response.status()).toBe(200);
});
