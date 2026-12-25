import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { sourceSignature } from './vite.config';

// boncuk.ramazandogna.com: a site of its own, so its page is at the root. In dev it is at
// /boncuk/ of the main site.
export default defineConfig({
  root: 'boncuk',
  plugins: [react(), sourceSignature()],
  build: { outDir: '../dist-boncuk', emptyOutDir: true }
});
