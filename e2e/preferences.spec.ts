import { expect, test } from '@playwright/test';

for (const landmark of ['banner', 'contentinfo'] as const) {
  test(`SH-07: a theme chosen in the ${landmark} survives a reload`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'light' });
    await page.goto('/en');

    await page.getByRole(landmark).getByRole('radio', { name: 'Dark' }).check();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');

    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await expect(page.getByRole(landmark).getByRole('radio', { name: 'Dark' })).toBeChecked();
  });

  test(`IN-04: the switcher in the ${landmark} keeps path, query and hash`, async ({ page }) => {
    await page.goto('/en?from=test#skills');

    await page.getByRole(landmark).getByRole('link', { name: 'Español' }).click();

    await expect(page).toHaveURL(/\/es\?from=test#skills$/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'es');
  });
}

test('IN-04: the chosen language is saved for the next visits', async ({ page, context }) => {
  await page.goto('/en');
  await page.getByRole('banner').getByRole('link', { name: 'Español' }).click();
  await expect(page).toHaveURL(/\/es$/);

  await page.goto('/');

  await expect(page).toHaveURL(/\/es$/);
  const cookie = (await context.cookies()).find(({ name }) => name === 'NEXT_LOCALE');
  // A session cookie has -1 and would be lost when the browser closes.
  expect(cookie?.expires).toBeGreaterThan(Date.now() / 1000);
});

test.describe('on a phone', () => {
  test.use({ viewport: { width: 360, height: 740 } });

  test('SH-05: the menu contains the toggle and the switcher', async ({ page }) => {
    await page.goto('/en');
    await page.getByRole('banner').getByRole('button', { name: 'Menu' }).click();
    const menu = page.getByRole('dialog', { name: 'Menu' });

    await menu.getByRole('radio', { name: 'Dark' }).check();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');

    await menu.getByRole('link', { name: 'Español' }).click();
    await expect(page).toHaveURL(/\/es$/);
  });
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('SH-07, IN-04: there is no dead toggle and the switcher works', async ({ page }) => {
    await page.goto('/en');

    await expect(page.getByRole('radio')).toHaveCount(0);
    await page.getByRole('banner').getByRole('link', { name: 'Español' }).click();
    await expect(page).toHaveURL(/\/es$/);
  });
});
