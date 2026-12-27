// @ts-check
import { defineConfig, envField } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import react from '@astrojs/react';

// https://astro.build/config
export default defineConfig({
  vite: {
    plugins: [tailwindcss()],
  },
  env: {
    schema: {
      GITHUB_PERSONAL_ACCESS_TOKEN: envField.string({
        context: 'server',
        access: 'secret',
      }),
    },
  },
  integrations: [react()],
});
