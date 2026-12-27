// What the finished pages of both sites say to search engines and link previews.
const safe = (text: string) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

type Head = {
  site: string; name: string; url: string; title: string; about: string; image: string; imageAlt: string; locale: string; otherLocales: string[];
  /** The same page in every language, its own included. */
  others: [lang: string, url: string][];
  data: object;
};
export const headOf = (h: Head) => {
  const meta = (key: string, name: string, value: string) => `<meta ${key}="${name}" content="${safe(value)}" />`;
  return [
    `<title>${safe(h.title)}</title>`,
    meta('name', 'description', h.about),
    `<link rel="canonical" href="${h.url}" />`,
    ...h.others.map(([lang, url]) => `<link rel="alternate" hreflang="${lang}" href="${url}" />`),
    meta('property', 'og:type', 'website'), meta('property', 'og:site_name', h.name), meta('property', 'og:url', h.url),
    meta('property', 'og:title', h.title), meta('property', 'og:description', h.about),
    meta('property', 'og:image', h.image), meta('property', 'og:image:width', '1200'), meta('property', 'og:image:height', '630'), meta('property', 'og:image:alt', h.imageAlt),
    meta('property', 'og:locale', h.locale), ...h.otherLocales.map(l => meta('property', 'og:locale:alternate', l)),
    meta('name', 'twitter:card', 'summary_large_image'),
    `<script type="application/ld+json">${JSON.stringify(h.data).replace(/</g, '\\u003c')}</script>`,
  ].join('\n    ');
};

export type Entry = { url: string; day: string; others: [string, string][]; extra?: string };
export const sitemapOf = (entries: Entry[]) => `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">
${entries.map(e => `  <url>
    <loc>${e.url}</loc>
    <lastmod>${e.day}</lastmod>
${e.others.map(([lang, url]) => `    <xhtml:link rel="alternate" hreflang="${lang}" href="${url}" />`).join('\n')}${e.extra ?? ''}
  </url>`).join('\n')}
</urlset>
`;
export { safe };
