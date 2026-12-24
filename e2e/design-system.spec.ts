import { expect, test, type Locator, type Page } from '@playwright/test';

const ALLOWED_MOTION = new Set(['none', 'opacity', 'transform']);

function durationsMs(value: string): number[] {
  return value.split(',').map((part) => {
    const trimmed = part.trim();
    if (trimmed.endsWith('ms')) return Number.parseFloat(trimmed);
    if (trimmed.endsWith('s')) return Number.parseFloat(trimmed) * 1000;
    return 0;
  });
}

async function stylesOf(card: Locator) {
  return card.evaluate((element) => {
    const style = getComputedStyle(element);
    return {
      transform: style.transform,
      transitionProperty: style.transitionProperty,
      transitionDuration: style.transitionDuration,
    };
  });
}

function firstCard(page: Page) {
  return page.getByRole('article').first();
}

test('DS-13: /design does not exist outside development', async ({ page }) => {
  const response = await page.goto('/design');

  expect(response?.status()).toBe(404);
  await expect(page.getByRole('heading', { name: 'Design preview' })).toHaveCount(0);
});

test('DS-13: no page links to /design', async ({ page }) => {
  await page.goto('/en');

  await expect(page.locator('a[href="/design"], a[href$="/design"]')).toHaveCount(0);
});

test('DS-10: a project card lifts with transform in at most 300 ms', async ({ page }) => {
  await page.goto('/en/projects');
  const card = firstCard(page);
  const rest = await stylesOf(card);

  await card.hover();
  await expect.poll(async () => (await stylesOf(card)).transform).not.toBe(rest.transform);

  const hovered = await stylesOf(card);
  const properties = hovered.transitionProperty.split(',').map((part) => part.trim());

  expect(properties.every((property) => ALLOWED_MOTION.has(property))).toBe(true);
  expect(Math.max(...durationsMs(hovered.transitionDuration))).toBeLessThanOrEqual(300);
});

test('DS-10: keyboard focus lifts a project card with transform', async ({ page }) => {
  await page.goto('/en/projects');
  const card = firstCard(page);
  const rest = await stylesOf(card);

  await card.getByRole('link').focus();
  await expect.poll(async () => (await stylesOf(card)).transform).not.toBe(rest.transform);
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('DS-11: main content is fully opaque without JavaScript', async ({ page }) => {
    await page.goto('/en');

    const hidden = await page
      .locator('main :is(h1, h2, h3, p)')
      .evaluateAll(
        (nodes) => nodes.filter((node) => getComputedStyle(node).opacity !== '1').length,
      );

    expect(hidden).toBe(0);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  });
});

test('AX-11: reduced motion keeps the card still and skips smooth scrolling', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/en/projects');
  const card = firstCard(page);
  const rest = await stylesOf(card);

  await card.hover();
  await page.waitForTimeout(350);

  expect((await stylesOf(card)).transform).toBe(rest.transform);
  expect(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior)).toBe(
    'auto',
  );
});
