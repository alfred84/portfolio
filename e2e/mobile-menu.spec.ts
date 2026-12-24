import { expect, test, type Page } from '@playwright/test';

test.use({ viewport: { width: 360, height: 740 } });

const menuButton = (page: Page) => page.getByRole('banner').getByRole('button', { name: 'Menu' });
const menu = (page: Page) => page.getByRole('dialog', { name: 'Menu' });

test('SH-06: Escape closes the menu and returns focus to its button', async ({ page }) => {
  await page.goto('/en');
  await menuButton(page).click();
  await expect(menu(page)).toBeVisible();

  await page.keyboard.press('Escape');

  await expect(menu(page)).toBeHidden();
  await expect(menuButton(page)).toBeFocused();
  await expect(menuButton(page)).toHaveAttribute('aria-expanded', 'false');
});

test('SH-06: focus never reaches the page behind the open menu', async ({ page }) => {
  await page.goto('/en');
  await menuButton(page).click();

  for (let step = 0; step < 12; step += 1) {
    await page.keyboard.press('Tab');
    const isBehind = await page.evaluate(() => {
      const focused = document.activeElement;
      return focused !== document.body && !focused?.closest('dialog');
    });
    expect(isBehind).toBe(false);
  }
});

test('SH-06: a link closes the menu and shows its section', async ({ page }) => {
  await page.goto('/en');
  await menuButton(page).click();

  await menu(page).getByRole('link', { name: 'Approach' }).click();

  await expect(menu(page)).toBeHidden();
  await expect(page).toHaveURL(/\/en#approach$/);
  await expect(page.getByRole('heading', { level: 2, name: 'Approach' })).toBeInViewport();
});

test.describe('from 1024 px', () => {
  test.use({ viewport: { width: 1024, height: 740 } });

  test('SH-05: the links are in the header and there is no menu button', async ({ page }) => {
    await page.goto('/en');

    await expect(menuButton(page)).toBeHidden();
    await expect(page.getByRole('navigation', { name: 'Main' })).toBeVisible();
  });
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('SH-05: the links are visible and there is no broken button', async ({ page }) => {
    await page.goto('/en');

    await expect(menuButton(page)).toBeHidden();
    await expect(page.getByRole('navigation', { name: 'Main' })).toBeVisible();
  });
});
