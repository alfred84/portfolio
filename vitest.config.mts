import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  test: {
    environment: 'jsdom',
    include: ['src/**/*.test.{ts,tsx}'],
    setupFiles: ['./vitest.setup.ts'],
    restoreMocks: true,
    unstubEnvs: true,
    // next-intl imports `next/navigation` without an extension, which only Vite resolves.
    server: { deps: { inline: ['next-intl'] } },
    coverage: {
      provider: 'v8',
      include: ['src/**/*.{ts,tsx}'],
      exclude: [
        'src/**/*.test.{ts,tsx}',
        // Wiring that only runs inside Next.js. It holds no logic (AR-08) and E2E covers it.
        'src/app/**',
        'src/composition/**',
        'src/proxy.ts',
        'src/shared/config/env.server.ts',
        'src/shared/i18n/request.ts',
        'src/shared/ui/fonts.ts',
      ],
      reporter: ['text', 'html', 'lcov'],
      thresholds: {
        lines: 90,
        functions: 90,
        branches: 90,
        statements: 90,
        'src/domain/**': { 100: true },
        'src/application/**': { 100: true },
      },
    },
  },
});
