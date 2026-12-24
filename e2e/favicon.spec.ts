import { expect, test } from '@playwright/test';

test('SE-09: /favicon.ico returns the site icon', async ({ request }) => {
  const response = await request.get('/favicon.ico');

  expect(response.status()).toBe(200);
  expect(response.headers()['content-type']).toMatch(/^image\//);
  expect((await response.body()).byteLength).toBeGreaterThan(0);
});
