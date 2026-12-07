// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Alle URL's blijven zoals op de Next.js-site: zonder slash aan het eind.
// build.format 'file' maakt /diensten/tuinaanleg.html, GitHub Pages serveert
// dat op /diensten/tuinaanleg.
export default defineConfig({
  site: 'https://slobtuinen.nl',
  build: { format: 'file' },
  trailingSlash: 'never',
  vite: { plugins: [tailwindcss()] },
});
