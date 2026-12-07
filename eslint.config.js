import js from '@eslint/js'
import jsxA11y from 'eslint-plugin-jsx-a11y'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import globals from 'globals'

export default [
  { ignores: ['dist', 'coverage', 'playwright-report', 'test-results'] },
  {
    files: ['**/*.{js,jsx,mjs}'],
    ...js.configs.recommended,
    languageOptions: {
      ecmaVersion: 2023,
      sourceType: 'module',
      globals: globals.browser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    plugins: {
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
      'jsx-a11y': jsxA11y,
    },
    rules: {
      ...js.configs.recommended.rules,
      ...reactHooks.configs.recommended.rules,
      ...jsxA11y.flatConfigs.recommended.rules,
      'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],
      // Core ESLint can't see JSX usage; components are PascalCase, and `m` is motion's <m.div> namespace.
      'no-unused-vars': [
        'error',
        { varsIgnorePattern: '^([A-Z_]|m$)', argsIgnorePattern: '^[A-Z_]' },
      ],
    },
  },
  {
    // Route table: lazy() page bindings are intentionally not components.
    files: ['src/app/router.jsx'],
    rules: { 'react-refresh/only-export-components': 'off' },
  },
  {
    files: ['tests/unit/**/*', 'tests/setup.js'],
    languageOptions: { globals: { ...globals.browser, ...globals.vitest } },
  },
  {
    files: ['api/**/*.js', 'scripts/**/*', 'tests/e2e/**/*', '*.config.js'],
    languageOptions: { globals: globals.node },
  },
]
