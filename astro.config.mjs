import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://lemmaresearch.github.io',
  output: 'static',
  build: {
    format: 'directory',
  },
});
