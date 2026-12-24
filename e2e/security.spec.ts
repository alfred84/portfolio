import { expect, test } from '@playwright/test';

const EXPECTED = {
  'x-content-type-options': 'nosniff',
  'x-frame-options': 'DENY',
  'referrer-policy': 'strict-origin-when-cross-origin',
};

for (const path of ['/en', '/es', '/en/unknown', '/unknown', '/favicon.ico']) {
  test(`SC-01: ${path} carries the security headers`, async ({ request }) => {
    const headers = (await request.get(path)).headers();

    expect(headers).toMatchObject(EXPECTED);
    expect(headers['content-security-policy-report-only']).toContain("object-src 'none'");
    expect(headers).not.toHaveProperty('x-powered-by');
  });
}

for (const colorScheme of ['light', 'dark'] as const) {
  for (const path of ['/en', '/es', '/en/unknown', '/unknown']) {
    test(`SC-02: ${path} respects the policy in ${colorScheme}`, async ({ page }) => {
      await page.addInitScript(() => {
        const violations: string[] = [];
        Object.assign(window, { violations });
        document.addEventListener('securitypolicyviolation', (event) => {
          violations.push(`${event.violatedDirective}: ${event.blockedURI}`);
        });
      });
      await page.emulateMedia({ colorScheme });

      const response = await page.goto(path, { waitUntil: 'networkidle' });

      expect(response?.headers()).toHaveProperty('content-security-policy-report-only');
      expect(await page.evaluate(() => Reflect.get(window, 'violations') as unknown)).toEqual([]);
    });
  }
}
