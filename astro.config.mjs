import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://aviaozinho.fyi',
  trailingSlash: 'always',
  build: { format: 'directory' },
  compressHTML: true,
});
