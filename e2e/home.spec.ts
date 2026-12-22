import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const WCAG_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];

test('home page responds and shows its main heading', async ({ page }) => {
  const response = await page.goto('/');

  expect(response?.status()).toBe(200);
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
});

test('home page has no detectable WCAG A or AA violations', async ({ page }) => {
  await page.goto('/');

  const { violations } = await new AxeBuilder({ page }).withTags(WCAG_TAGS).analyze();

  expect(violations).toEqual([]);
});
