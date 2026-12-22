import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import UnoCSS from 'unocss/vite';
import { signatureComment } from './src/signature';

// Writes the source signature right under <!DOCTYPE html> in every page, in
// dev and in the build, so "View Page Source" opens on it.
// Vite does not minify HTML, so the monogram keeps its line breaks.
function sourceSignature(): Plugin {
  return {
    name: 'source-signature',
    transformIndexHtml: {
      order: 'post',
      handler: (html: string) =>
        html.replace(/^<!doctype html>/i, (doctype: string) => `${doctype}\n${signatureComment()}\n`)
    }
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), UnoCSS(), sourceSignature()],
  build: {
    // One HTML file per route, so a static host can serve /freelance directly
    // instead of needing a rewrite rule. The router takes over from there.
    // Paths are relative to the project root; no node:path needed.
    rollupOptions: {
      input: {
        main: 'index.html',
        old: 'old/index.html',
        rirekisho: 'rirekisho/index.html',
        freelance: 'freelance/index.html'
      }
    }
  }
});
