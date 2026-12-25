import { defineConfig, devices } from '@playwright/test';

const PORT = '3100';
const baseURL = `http://localhost:${PORT}`;
const isCI = Boolean(process.env.CI);

/**
 * The same production build runs in two modes. Preview shows drafts and every
 * locale. Production shows only what is published.
 */
export function createConfig(deployEnv: 'preview' | 'production') {
  const isProduction = deployEnv === 'production';

  return defineConfig({
    testDir: isProduction ? './e2e/production' : './e2e',
    testIgnore: isProduction ? [] : 'production/**',
    outputDir: `./test-results/${deployEnv}`,
    fullyParallel: true,
    forbidOnly: isCI,
    retries: 0,
    reporter: isCI
      ? [['github'], ['html', { open: 'never', outputFolder: `playwright-report/${deployEnv}` }]]
      : 'list',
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
      env: {
        PORT,
        NEXT_PUBLIC_SITE_URL: baseURL,
        DEPLOY_ENV: deployEnv,
        // Production E2E still builds with draft fixtures, so it opts out of PB-09.
        ...(isProduction ? { CHECK_PLACEHOLDERS: 'default' } : {}),
      },
      reuseExistingServer: false,
      timeout: 180_000,
    },
  });
}
