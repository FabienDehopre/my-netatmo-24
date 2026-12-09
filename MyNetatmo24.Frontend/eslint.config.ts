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
});
