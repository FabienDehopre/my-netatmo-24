import { defineConfig } from '@fabdeh/eslint-config';
import sheriff from '@sheriff-arch/eslint-plugin-sheriff';

export default defineConfig({
  ignores: ['libs/ui'],
  tailwindcss: {
    entryPoint: 'src/styles.css',
  },
}, {
  name: 'sheriff',
  files: ['src/**/*.ts'],
  ignores: ['libs'],
  extends: [sheriff.configs.all],
}, {
  // eslint-plugin-pnpm 1.9.1 does not read `catalog.entries` and autofixes placeholder entries into pnpm-workspace.yaml.
  // pnpm install already rejects a `catalog:` reference without an entry.
  name: 'pnpm/grouped-catalog',
  files: ['package.json'],
  rules: { 'pnpm/json-valid-catalog': 'off' },
});
