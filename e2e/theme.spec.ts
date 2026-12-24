import { expect, test, type Page } from '@playwright/test';

const LIGHT = 'rgb(255, 255, 255)';
const DARK = 'rgb(11, 17, 32)';

const background = (page: Page) =>
  page.evaluate(() => getComputedStyle(document.body).backgroundColor);

for (const [colorScheme, color] of [
  ['light', LIGHT],
  ['dark', DARK],
] as const) {
  test(`DS-09: follows a ${colorScheme} system by default`, async ({ page }) => {
    await page.emulateMedia({ colorScheme });
    await page.goto('/en');

    expect(await background(page)).toBe(color);
    await expect(page.locator('html')).toHaveAttribute('data-theme', colorScheme);
  });
}

test('DS-09: a saved choice wins over the system, before any content is drawn', async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.addInitScript(() => {
    localStorage.setItem('theme', 'dark');
    // Reads the theme at the moment the main content enters the document.
    new MutationObserver((_records, observer) => {
      if (!document.querySelector('main')) return;
      observer.disconnect();
      Object.assign(window, { themeAtFirstContent: document.documentElement.dataset.theme });
    }).observe(document, { childList: true, subtree: true });
  });

  await page.goto('/en');

  expect(await page.evaluate(() => Reflect.get(window, 'themeAtFirstContent') as unknown)).toBe(
    'dark',
  );
  expect(await background(page)).toBe(DARK);
});

test('DS-09: the theme causes no console errors', async ({ page }) => {
  const errors: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });

  await page.goto('/en');
  await expect(page.locator('html')).toHaveAttribute('data-theme', /light|dark/);

  expect(errors).toEqual([]);
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false, colorScheme: 'dark' });

  test('DS-09, DS-11: the page follows the system and is readable', async ({ page }) => {
    await page.goto('/en');

    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(page.locator('body')).toHaveCSS('background-color', DARK);
  });
});
