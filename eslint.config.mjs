import vitest from '@vitest/eslint-plugin';
import nextVitals from 'eslint-config-next/core-web-vitals';
import prettier from 'eslint-config-prettier/flat';
import boundaries from 'eslint-plugin-boundaries';
import jsxA11y from 'eslint-plugin-jsx-a11y';
import testingLibrary from 'eslint-plugin-testing-library';
import { defineConfig, globalIgnores } from 'eslint/config';
import tseslint from 'typescript-eslint';

/** Allows one layer to import the listed layers. Everything else is an error. */
const layer = (type, allowed) => ({
  from: { element: { type } },
  allow: { to: { element: { type: allowed } } },
});

export default defineConfig([
  globalIgnores([
    '.next/',
    '.lighthouseci/',
    'coverage/',
    'playwright-report/',
    'test-results/',
    'next-env.d.ts',
  ]),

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
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
      '@typescript-eslint/restrict-template-expressions': ['error', { allowNumber: true }],
    },
  },

  {
    // Layer rules AR-01 to AR-06 of specs/architecture.md.
    name: 'portfolio/architecture',
    files: ['src/**/*.{ts,tsx}'],
    plugins: { boundaries },
    settings: {
      'import/resolver': { typescript: true },
      'boundaries/elements': [
        { type: 'domain', pattern: 'src/domain' },
        { type: 'application', pattern: 'src/application' },
        { type: 'infrastructure', pattern: 'src/infrastructure' },
        { type: 'composition', pattern: 'src/composition' },
        { type: 'shared', pattern: 'src/shared' },
        { type: 'feature', pattern: 'src/features/*', capture: ['name'] },
        { type: 'app', pattern: 'src/app' },
      ],
      'boundaries/files': [{ pattern: 'src/**/*.test.{ts,tsx}', category: 'test' }],
    },
    rules: {
      'boundaries/dependencies': [
        'error',
        {
          default: 'disallow',
          checkAllOrigins: true,
          policies: [
            layer('application', ['domain']),
            layer('infrastructure', ['application', 'domain', 'shared']),
            layer('composition', ['application', 'infrastructure', 'domain', 'shared']),
            layer('shared', ['domain']),
            layer('feature', ['composition', 'application', 'domain', 'shared']),
            layer('app', ['feature', 'composition', 'application', 'domain', 'shared']),
            {
              from: { element: { type: 'domain' } },
              allow: { to: { module: { origin: 'external', source: 'zod' } } },
            },
            {
              from: {
                element: {
                  type: ['infrastructure', 'composition', 'shared', 'feature', 'app'],
                },
              },
              allow: { to: { module: { origin: ['external', 'core'] } } },
            },
            {
              from: { file: { categories: 'test' } },
              allow: { to: { module: { origin: ['external', 'core'] } } },
            },
          ],
        },
      ],
    },
  },

  {
    name: 'portfolio/unit-tests',
    files: ['src/**/*.test.{ts,tsx}'],
    extends: [vitest.configs.recommended, testingLibrary.configs['flat/react']],
  },

  // Must stay last: turns off rules that conflict with Prettier.
  prettier,
]);
