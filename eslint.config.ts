import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    '.next/**',
    'out/**',
    'build/**',
    'next-env.d.ts',
  ]),
]);

export default defineConfig([
  {
    name: 'Package Eslint Config',
    files: [`packages/**/*`],
  },
  {
    name: 'Playground Eslint Config',
    files: [`playground/**/*`],
  },
  {
    name: 'Docs Eslint Config',
    files: [`docs/**/*`],
    extends: [],
    rules: [],
  },
  {
    name: 'Test Eslint Config',
    files: [`*/**/*.test`],
    extends: [],
    rules: [],
  },
]);
