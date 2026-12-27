import { build, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

/** A page as a render.tsx gives it. One that is `still` needs no script at all. */
type Page = { path: string; lang: string; head: string; body: string; still?: boolean };
type Made = { pages: () => Page[]; sitemap: () => string };

/** Writes a finished page for every address and the sitemap, after the build. The styles go
 *  into the page itself, so the first answer of the server is enough to show it. */
export function pages({ root, render, out }: { root: string; render: string; out: string }): Plugin {
  const words = new Map<string, string>();
  let inline: number | undefined;
  return {
    name: 'finished-pages',
    apply: 'build',
    configResolved(config) {
      // An asset must get the same address in the page and in the script.
      if (typeof config.build.assetsInlineLimit === 'number') inline = config.build.assetsInlineLimit;
    },
    writeBundle(_, bundle) {
      for (const file of Object.values(bundle))
        if (file.type === 'chunk') {
          const lang = file.facadeModuleId?.match(/words\/(\w+)\.ts$/)?.[1];
          if (lang) words.set(lang, file.fileName);
        }
    },
    async closeBundle() {
      const server = mkdtempSync(`${process.cwd()}/node_modules/.pages-`);
      try {
        await build({
          configFile: false, root, logLevel: 'warn', publicDir: false, plugins: [react()],
          build: { ssr: render, outDir: server, emptyOutDir: true, assetsInlineLimit: inline, rollupOptions: { output: { entryFileNames: 'render.mjs' } } },
        });
        const made: Made = await import(pathToFileURL(`${server}/render.mjs`).href);
        const shell = readFileSync(`${out}/index.html`, 'utf8')
          .replace(/<link rel="stylesheet"[^>]*href="([^"]+)">/g, (_, href: string) => `<style>${readFileSync(out + href, 'utf8').trim()}</style>`);
        if (shell.includes('rel="stylesheet"')) throw new Error('A style sheet is still outside the page.');
        for (const { path, lang, head, body, still } of made.pages()) {
          const own = words.get(lang), preload = own && !still ? `\n    <link rel="modulepreload" crossorigin href="/${own}" />` : '';
          let html = shell
            .replace('<html lang="en">', `<html lang="${lang}"${lang === 'ar' ? ' dir="rtl"' : ''}>`)
            .replace(/<!--seo-->[^]*<!--\/seo-->/, () => head + preload)
            .replace('<div id="root"></div>', () => `<div id="root">${body}</div>`);
          if (still) html = html.replace(/<!--choose-->[^]*<!--\/choose-->/, '').replace(/<script type="module"[^>]*><\/script>/g, '').replace(/<link rel="modulepreload"[^>]*>/g, '');
          if (!html.includes(head) || !html.includes(body)) throw new Error(`The page ${path} is not complete.`);
          mkdirSync(out + path, { recursive: true });
          writeFileSync(`${out + path}index.html`, html);
        }
        writeFileSync(`${out}/sitemap.xml`, made.sitemap());
      } finally {
        rmSync(server, { recursive: true, force: true });
      }
    },
  };
}
