// @ts-check

import { defineConfig } from '@fabdeh/eslint-config';
import playwright from 'eslint-plugin-playwright';

export default defineConfig(
  { ignores: ['playwright-report', 'test-results', 'aspire-export'], typescript: { useRelaxedNamingConventionForCamelAndPascalCases: true } },
  playwright.configs['flat/recommended'],
  {
    // eslint-plugin-pnpm 1.9.1 does not read `catalog.entries` and autofixes placeholder entries into pnpm-workspace.yaml.
    // pnpm install already rejects a `catalog:` reference without an entry.
    name: 'pnpm/grouped-catalog',
    files: ['package.json'],
    rules: { 'pnpm/json-valid-catalog': 'off' },
  }
);
