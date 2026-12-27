import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { existsSync } from 'node:fs';
import { sourceSignature } from './vite.config';
import { pages } from './pages';
import { FILES } from './src/hanko/boncuk/release';

// boncuk.ramazandogna.com: a site of its own, so its page is at the root. In dev it is at
// /boncuk/ of the main site.
for (const { file } of Object.values(FILES))
  if (!existsSync(`boncuk/public/${file}`) && process.argv.includes('build'))
    throw new Error(`boncuk/public/${file} is missing. Make it with scripts/release.sh in the boncuk project and copy it there.`);

export default defineConfig({
  root: 'boncuk',
  plugins: [react(), sourceSignature(), pages({ root: 'boncuk', render: '../src/hanko/boncuk/render.tsx', out: 'dist-boncuk' })],
  build: { outDir: '../dist-boncuk', emptyOutDir: true, assetsInlineLimit: 0 }
});
