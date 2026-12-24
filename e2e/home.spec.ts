import { expect, test } from '@playwright/test';

test('home page responds and shows its main heading', async ({ page }) => {
  const response = await page.goto('/');

  expect(response?.status()).toBe(200);
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
});

test('HR first screen: name, title, value proposition and the primary action are visible at 360 by 740', async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await page.goto('/');

  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(page.getByText('TODO(me): professional title')).toBeVisible();
  await expect(page.getByText('TODO(me): one-line value proposition')).toBeVisible();
  await expect(page.getByRole('link', { name: 'View projects' })).toBeVisible();
});

test('AV-03: the hero and the contact section state the availability status in text', async ({
  page,
}) => {
  await page.goto('/');
  await expect(page.getByText('Open to work').first()).toBeVisible();
  const contact = page.locator('#contact');

  await expect(contact.getByText('Open to work')).toBeVisible();
  await expect(contact.getByText('Remote')).toBeVisible();
  await expect(contact.getByText(/America\/New_York \(UTC[+-]\d{2}:\d{2}\)/)).toBeVisible();
});

test('CT-01: the contact section shows availability, email, GitHub and LinkedIn', async ({
  page,
}) => {
  await page.goto('/');
  const contact = page.locator('#contact');

  await expect(contact.getByText('Open to work')).toBeVisible();
  await expect(contact.getByRole('link', { name: 'Email' })).toHaveAttribute(
    'href',
    'mailto:alfredo840819@gmail.com',
  );
  await expect(contact.getByRole('link', { name: 'GitHub' })).toHaveAttribute(
    'href',
    'https://github.com/alfred84',
  );
  await expect(contact.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute(
    'href',
    'https://www.linkedin.com/in/alfredo-saltaren-412352197',
  );
  await expect(contact.getByRole('form')).toHaveCount(0);
});

test('SH-03: the Skills link is current when Skills fills the viewport', async ({ page }) => {
  await page.goto('/en');
  await page.locator('#skills').scrollIntoViewIfNeeded();

  await expect(
    page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Skills' }),
  ).toHaveAttribute('aria-current', 'location');
});

test('GH-03: Home shows TODO(me) until pinned repositories are supplied', async ({ page }) => {
  await page.goto('/en');
  const github = page.locator('#github');

  await expect(github.getByRole('heading', { name: 'Pinned repositories' })).toBeVisible();
  await expect(github.getByText('TODO(me): repository name')).toBeVisible();
  await expect(github.getByRole('link')).toHaveCount(0);
});

test('EA-01: the approach section shows the four topics', async ({ page }) => {
  await page.goto('/');
  const approach = page.locator('#approach');

  await expect(approach.getByRole('heading', { name: 'Architecture' })).toBeVisible();
  await expect(approach.getByRole('heading', { name: 'Quality' })).toBeVisible();
  await expect(approach.getByRole('heading', { name: 'Methodology' })).toBeVisible();
  await expect(approach.getByRole('heading', { name: 'Security and accessibility' })).toBeVisible();
});
