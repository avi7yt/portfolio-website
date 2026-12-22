// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://akash7yt.vercel.app',
  integrations: [react()],
  vite: { plugins: [tailwindcss()] },
});
