import { expect, test } from '@playwright/test';

const CASE_STUDY = '/en/projects/offline-first-desktop-management-system';

test('FP-05: a case study shows its sections in order', async ({ page }) => {
  await page.goto(CASE_STUDY);

  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(page.getByRole('heading', { level: 2 })).toHaveText([
    'Overview',
    'Role',
    'Challenge',
    'Solution',
    'Architecture',
    'Tech Stack',
    'Key Features',
    'Results',
  ]);
  await expect(page.getByText('TODO(me): the problem this project solved')).toBeVisible();
});

test('FP-10: an anonymized case study shows a confidentiality note', async ({ page }) => {
  await page.goto(CASE_STUDY);

  await expect(
    page.getByText(
      'This project is anonymized. Names and details that could identify a client are omitted.',
    ),
  ).toBeVisible();
});

test('FP-13: a case study links to the next project and to Contact', async ({ page }) => {
  await page.goto(CASE_STUDY);

  const neighbors = page.getByRole('navigation', { name: 'Project navigation' });

  await expect(neighbors.getByRole('link', { name: /Next:/ })).toBeVisible();
  await expect(neighbors.getByRole('link', { name: 'Contact' })).toHaveAttribute(
    'href',
    '/en#contact',
  );
});

test('PB-03: a draft case study is labeled and marked noindex', async ({ page }) => {
  await page.goto(CASE_STUDY);

  await expect(page.getByText('Draft')).toBeVisible();
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
});

test('Unknown slug: a missing project returns 404', async ({ page }) => {
  const response = await page.goto('/en/projects/unknown');

  expect(response?.status()).toBe(404);
});
