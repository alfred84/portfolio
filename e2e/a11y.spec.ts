import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

const WCAG_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];

const PAGES = [
  { path: '/en', lang: 'en' },
  { path: '/es', lang: 'es' },
  { path: '/en/resume', lang: 'en' },
  { path: '/es/resume', lang: 'es' },
  { path: '/en/projects', lang: 'en' },
  { path: '/es/projects', lang: 'es' },
  { path: '/en/projects/offline-first-desktop-management-system', lang: 'en' },
  { path: '/es/projects/offline-first-desktop-management-system', lang: 'es' },
  { path: '/en/unknown', lang: 'en' },
  { path: '/es/unknown', lang: 'es' },
] as const;

const THEMES = ['light', 'dark'] as const;

async function expectNoViolations(page: Page) {
  const { violations } = await new AxeBuilder({ page }).withTags(WCAG_TAGS).analyze();
  expect(violations).toEqual([]);
}

async function headingLevels(page: Page): Promise<number[]> {
  return page
    .getByRole('heading')
    .evaluateAll((headings) => headings.map((heading) => Number(heading.tagName.slice(1))));
}

for (const { path, lang } of PAGES) {
  for (const theme of THEMES) {
    test.describe(`${path} in ${theme}`, () => {
      test.use({ colorScheme: theme });

      test.beforeEach(async ({ page }) => {
        await page.goto(path);
        await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
      });

      test(`AX-05: no WCAG A or AA violations`, async ({ page }) => {
        await expectNoViolations(page);
      });
    });
  }

  test(`AX-01: ${path} has one header, one main, one footer, and a name on every nav`, async ({
    page,
  }) => {
    await page.goto(path);

    await expect(page.getByRole('banner')).toHaveCount(1);
    await expect(page.getByRole('main')).toHaveCount(1);
    await expect(page.getByRole('contentinfo')).toHaveCount(1);

    const navigations = page.getByRole('navigation');
    await expect(navigations.first()).toBeVisible();
    for (const navigation of await navigations.all()) {
      await expect(navigation).toHaveAccessibleName(/.+/);
    }
  });

  test(`AX-02: ${path} has one h1 and no skipped heading level`, async ({ page }) => {
    await page.goto(path);

    await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
    const levels = await headingLevels(page);
    expect(levels[0]).toBe(1);
    for (const [index, level] of levels.entries()) {
      expect(level - (levels[index - 1] ?? 1)).toBeLessThanOrEqual(1);
    }
  });

  test(`AX-09: ${path} declares its language and the other language on the switcher`, async ({
    page,
  }) => {
    await page.goto(path);

    await expect(page.locator('html')).toHaveAttribute('lang', lang);
    const other = lang === 'en' ? 'es' : 'en';
    const switcher = page.getByRole('banner').getByRole('link', { name: /English|Español/ });
    await expect(switcher).toHaveAttribute('lang', other);
  });

  test(`AX-10: ${path} gives every image an alternative text`, async ({ page }) => {
    await page.goto(path);

    for (const image of await page.locator('img').all()) {
      await expect(image).toHaveAttribute('alt');
    }
  });
}

test.describe('the open menu', () => {
  test.use({ viewport: { width: 360, height: 740 } });

  for (const theme of THEMES) {
    test.describe(theme, () => {
      test.use({ colorScheme: theme });

      test('AX-05: has no WCAG A or AA violations', async ({ page }) => {
        await page.goto('/en');
        await page.getByRole('banner').getByRole('button', { name: 'Menu' }).click();
        await expect(page.getByRole('dialog', { name: 'Menu' })).toBeVisible();
        await expect(page.locator('html')).toHaveAttribute('data-theme', theme);

        await expectNoViolations(page);
      });
    });
  }
});

test.describe('an address without a language', () => {
  test('AX-02, AX-05, AX-09: /fr has one h1, the English language and no violations', async ({
    page,
  }) => {
    await page.goto('/fr');

    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
    await expectNoViolations(page);
  });
});
