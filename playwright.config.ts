import { defineConfig, devices } from '@playwright/test';

const PORT = '3100';
const baseURL = `http://localhost:${PORT}`;
const isCI = Boolean(process.env.CI);

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: isCI,
  retries: 0,
  reporter: isCI ? [['github'], ['html', { open: 'never' }]] : 'list',
  use: {
    baseURL,
    trace: 'retain-on-failure',
  },
  projects: [
    // The full Chromium build in headless mode, not the reduced headless shell.
    { name: 'chromium', use: { ...devices['Desktop Chrome'], channel: 'chromium' } },
  ],
  webServer: {
    // Tests always run against a production build, never the dev server.
    command: 'npm run build && npm run start',
    url: baseURL,
    env: { PORT, NEXT_PUBLIC_SITE_URL: baseURL },
    reuseExistingServer: false,
    timeout: 180_000,
  },
});
