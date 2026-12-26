import { build, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

/** What src/hanko/boncuk/render.tsx offers. */
type Made = { languages: string[]; page: (lang: string) => { head: string; body: string }; sitemap: () => string };

/** Writes a finished page for every language and the sitemap, after the build. */
export function pages(out: string): Plugin {
  const chunks = new Map<string, string>();
  return {
    name: 'boncuk-pages',
    apply: 'build',
    writeBundle(_, bundle) {
      for (const file of Object.values(bundle))
        if (file.type === 'chunk') {
          const lang = file.facadeModuleId?.match(/words\/(\w+)\.ts$/)?.[1];
          if (lang) chunks.set(lang, file.fileName);
        }
    },
    async closeBundle() {
      const server = mkdtempSync(`${process.cwd()}/node_modules/.boncuk-`);
      try {
        await build({
          configFile: false, root: 'boncuk', logLevel: 'warn', publicDir: false, plugins: [react()],
          build: { ssr: '../src/hanko/boncuk/render.tsx', outDir: server, emptyOutDir: true, assetsInlineLimit: 0, rollupOptions: { output: { entryFileNames: 'render.mjs' } } },
        });
        const { languages, page, sitemap }: Made = await import(pathToFileURL(`${server}/render.mjs`).href);
        const shell = readFileSync(`${out}/index.html`, 'utf8');
        for (const lang of languages) {
          const { head, body } = page(lang), folder = lang === 'en' ? out : `${out}/${lang}`;
          const html = shell
            .replace('<html lang="en">', `<html lang="${lang}"${lang === 'ar' ? ' dir="rtl"' : ''}>`)
            .replace(/<!--seo-->[^]*<!--\/seo-->/, () => `${head}\n    <link rel="modulepreload" crossorigin href="/${chunks.get(lang)}" />`)
            // Only the first page sends people on to their own language.
            .replace(/<!--choose-->([^]*)<!--\/choose-->/, (_, script: string) => lang === 'en' ? script : '')
            .replace('<div id="root"></div>', () => `<div id="root">${body}</div>`);
          if (!html.includes(head) || !html.includes(body) || !chunks.has(lang)) throw new Error(`The page for ${lang} is not complete.`);
          mkdirSync(folder, { recursive: true });
          writeFileSync(`${folder}/index.html`, html);
        }
        writeFileSync(`${out}/sitemap.xml`, sitemap());
      } finally {
        rmSync(server, { recursive: true, force: true });
      }
    },
  };
}
