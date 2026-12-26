import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { existsSync } from 'node:fs';
import { sourceSignature } from './vite.config';
import { FILE } from './src/hanko/boncuk/release';

// boncuk.ramazandogna.com: a site of its own, so its page is at the root. In dev it is at
// /boncuk/ of the main site.
if (!existsSync(`boncuk/public/${FILE}`) && process.argv.includes('build'))
  throw new Error(`boncuk/public/${FILE} is missing. Make it with scripts/release.sh in the boncuk project and copy it there.`);

export default defineConfig({
  root: 'boncuk',
  plugins: [react(), sourceSignature()],
  build: { outDir: '../dist-boncuk', emptyOutDir: true }
});
