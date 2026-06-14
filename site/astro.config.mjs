import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

// https://astro.build/config
export default defineConfig({
  integrations: [tailwind()],
  site: 'https://albontechrnd.com',
  base: '/',
  build: {
    format: 'file',
  },
  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: `@import "../brand/tokens/brand.css";`,
        },
      },
    },
  },
});
