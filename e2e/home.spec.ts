import { expect, test } from '@playwright/test';

test('home page responds and shows its main heading', async ({ page }) => {
  const response = await page.goto('/');

  expect(response?.status()).toBe(200);
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
});

test('AV-03: the contact section states the availability status in text', async ({ page }) => {
  await page.goto('/');
  const contact = page.locator('#contact');

  await expect(contact.getByText('Open to work')).toBeVisible();
  await expect(contact.getByText('Remote')).toBeVisible();
  await expect(contact.getByText(/America\/New_York \(UTC[+-]\d{2}:\d{2}\)/)).toBeVisible();
});
