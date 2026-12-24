import { expect, test } from '@playwright/test';

test('RS-01: the resume page shows the summary from the home content', async ({ page }) => {
  const response = await page.goto('/en/resume');

  expect(response?.status()).toBe(200);
  await expect(page.getByRole('heading', { level: 1, name: 'Alfredo Saltaren' })).toBeVisible();
  await expect(page.getByText('TODO(me): first about paragraph')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Experience' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Skills' })).toBeVisible();
});

test('RS-05: hides the download link while no PDF is configured', async ({ page }) => {
  await page.goto('/en/resume');

  await expect(page.getByRole('link', { name: /PDF/i })).toHaveCount(0);
});

test('RS-06: print style hides the shell and keeps dark text on white', async ({ page }) => {
  await page.goto('/en/resume');
  await page.emulateMedia({ media: 'print' });

  await expect(page.getByRole('banner')).toBeHidden();
  await expect(page.getByRole('contentinfo')).toBeHidden();
  await expect(page.getByRole('heading', { level: 1, name: 'Alfredo Saltaren' })).toBeVisible();

  const colors = await page.evaluate(() => {
    const body = getComputedStyle(document.body);
    return { background: body.backgroundColor, color: body.color };
  });

  expect(colors.background).toBe('rgb(255, 255, 255)');
  expect(colors.color).toBe('rgb(15, 23, 42)');
});
