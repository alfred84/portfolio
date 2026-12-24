import { expect, test } from '@playwright/test';

test('DS-13: /design does not exist outside development', async ({ page }) => {
  const response = await page.goto('/design');

  expect(response?.status()).toBe(404);
  await expect(page.getByRole('heading', { name: 'Design preview' })).toHaveCount(0);
});

test('DS-13: no page links to /design', async ({ page }) => {
  await page.goto('/en');

  await expect(page.locator('a[href="/design"], a[href$="/design"]')).toHaveCount(0);
});
