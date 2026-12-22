import nextVitals from 'eslint-config-next/core-web-vitals';
import prettier from 'eslint-config-prettier/flat';
import jsxA11y from 'eslint-plugin-jsx-a11y';
import { defineConfig, globalIgnores } from 'eslint/config';
import tseslint from 'typescript-eslint';

export default defineConfig([
  globalIgnores(['.next/', 'coverage/', 'playwright-report/', 'test-results/', 'next-env.d.ts']),

  // Next.js, React, React Hooks and import rules. Also registers the jsx-a11y plugin.
  ...nextVitals,

  {
    name: 'portfolio/a11y',
    files: ['**/*.tsx'],
    // Rules only: registering the plugin a second time is an error in flat config.
    rules: jsxA11y.flatConfigs.recommended.rules,
  },

  {
    name: 'portfolio/typescript',
    files: ['**/*.{ts,tsx,mts}'],
    extends: [tseslint.configs.strictTypeChecked, tseslint.configs.stylisticTypeChecked],
    languageOptions: {
      parserOptions: { projectService: true, tsconfigRootDir: import.meta.dirname },
    },
    rules: {
      '@typescript-eslint/consistent-type-imports': 'error',
      '@typescript-eslint/restrict-template-expressions': ['error', { allowNumber: true }],
    },
  },

  // Must stay last: turns off rules that conflict with Prettier.
  prettier,
]);
