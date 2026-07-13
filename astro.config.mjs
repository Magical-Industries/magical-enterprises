// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://magical.enterprises',
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
});
