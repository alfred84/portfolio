import { expect, test } from '@playwright/test';

test('SH-04: the skip link is first and moves focus into main', async ({ page }) => {
  await page.goto('/en');

  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeInViewport();

  await page.keyboard.press('Enter');
  await expect(page.getByRole('main')).toBeFocused();
});

test('SH-02: a section link works from any page', async ({ page }) => {
  await page.goto('/en/unknown');

  await page.getByRole('banner').getByRole('link', { name: 'Projects' }).click();

  await expect(page).toHaveURL(/\/en#projects$/);
  await expect(page.getByRole('region', { name: 'Projects' })).toBeInViewport();
});

test('SH-10: an unknown page keeps the shell, in the language of the address', async ({ page }) => {
  const response = await page.goto('/es/unknown');

  expect(response?.status()).toBe(404);
  await expect(page.getByRole('banner')).toBeVisible();
  await expect(page.getByRole('contentinfo')).toBeVisible();
  await expect(
    page.getByRole('main').getByRole('heading', { level: 1, name: 'Página no encontrada' }),
  ).toBeVisible();
});

test('SH-09: the sticky header does not cover the heading of a section', async ({ page }) => {
  await page.goto('/en#skills');

  const heading = page.getByRole('heading', { level: 2, name: 'Skills' });
  await expect(heading).toBeInViewport();

  const header = await page.getByRole('banner').boundingBox();
  const box = await heading.boundingBox();
  expect(header?.y).toBe(0);
  expect(box?.y ?? 0).toBeGreaterThanOrEqual(header?.height ?? Infinity);
});

for (const path of ['/en', '/es', '/en/unknown']) {
  test(`AX-07: ${path} does not scroll sideways at 320 px`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto(path);

    const { scrollWidth, clientWidth } = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
    }));
    expect(scrollWidth).toBeLessThanOrEqual(clientWidth);
  });
}
