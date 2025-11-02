const js = require('@eslint/js');
const playwright = require('eslint-plugin-playwright');
const tseslint = require('typescript-eslint');

module.exports = tseslint.config(
  {
    ignores: [
      'node_modules/*',
      'playwright-report/*',
      'test-results/*',
      'eslint.config.js',
    ],
  },
  js.configs.recommended,
  {
    files: ['**/*.ts'],
    extends: [
      tseslint.configs.recommendedTypeChecked,
      playwright.configs['flat/recommended'],
    ],
    languageOptions: {
      parserOptions: {
        project: './tsconfig.json',
        tsconfigRootDir: __dirname,
        sourceType: 'module',
      },
    },
  },
  {
    files: ['tests/**/*.ts'],
    rules: {
      ...playwright.configs.recommended.rules,
    },
  },
);
