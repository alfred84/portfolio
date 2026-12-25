import { expect, test } from '@playwright/test';

test('PB-02: a draft project URL returns 404 in production', async ({ page }) => {
  const response = await page.goto('/en/projects/offline-first-desktop-management-system');

  expect(response?.status()).toBe(404);
});
