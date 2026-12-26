// What the build writes into the page of each language: the page itself, so that it can be
// read before any script runs, and all that search engines and link previews ask for.
import { renderToString } from 'react-dom/server';
import { SITE, pathOf } from './address';
import Boncuk from './Boncuk';
import { LANGUAGES, type Tongue, type Words } from './copy';
import { FILM } from './reel';
import { DATE, FILES, READY, VERSION } from './release';

const ALL = import.meta.glob<Record<string, Words>>('./words/*.ts', { eager: true });
const wordsOf = (lang: Tongue) => ALL[`./words/${lang}.ts`][lang];
const REGION: Record<Tongue, string> = { tr: 'tr_TR', en: 'en_US', de: 'de_DE', es: 'es_ES', fr: 'fr_FR', pt: 'pt_BR', ru: 'ru_RU', ar: 'ar_AR', hi: 'hi_IN', zh: 'zh_CN', ja: 'ja_JP', ko: 'ko_KR' };
/** Only what can be downloaded today is promised to somebody who searches. */
const SYSTEMS = READY.map(os => os === 'mac' ? 'Mac' : 'Windows').join(' & ');
const safe = (text: string) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

export const languages = LANGUAGES.map(([lang]) => lang);

export function page(lang: Tongue) {
  const t = wordsOf(lang), url = SITE + pathOf(lang);
  const title = t.seo.title.replace('{0}', SYSTEMS), about = t.seo.about.replace('{0}', SYSTEMS);
  const meta = (key: string, name: string, value: string) => `<meta ${key}="${name}" content="${safe(value)}" />`;
  const author = { '@type': 'Person', name: 'Ramazan Doğan', url: 'https://ramazandogna.com/' };
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebSite', '@id': `${SITE}/#site`, name: 'Boncuk', url: `${SITE}/`, inLanguage: languages, author },
      {
        '@type': 'SoftwareApplication', '@id': `${SITE}/#app`, name: 'Boncuk', url, description: about, inLanguage: lang,
        applicationCategory: 'MultimediaApplication', operatingSystem: READY.map(os => os === 'mac' ? 'macOS 14' : 'Windows 10, Windows 11').join(', '),
        softwareVersion: VERSION, datePublished: DATE, downloadUrl: READY.map(os => `${SITE}/${FILES[os].file}`),
        featureList: t.jobs.map(([name, what]) => `${name}: ${what}`), image: `${SITE}/og.png`,
        isAccessibleForFree: true, license: 'https://opensource.org/license/mit', sameAs: 'https://github.com/ramazandogna/boncuk',
        offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' }, author,
      },
      {
        '@type': 'VideoObject', name: `Boncuk: ${t.filmTitle.join(' ')}`, description: t.filmSub, inLanguage: 'en',
        thumbnailUrl: SITE + FILM.poster, uploadDate: `${FILM.day}T00:00:00+09:00`, duration: `PT${Math.floor(FILM.seconds / 60)}M${Math.round(FILM.seconds % 60)}S`,
        contentUrl: SITE + FILM.main, about: { '@id': `${SITE}/#app` },
      },
    ],
  };
  const head = [
    `<title>${safe(title)}</title>`,
    meta('name', 'description', about),
    `<link rel="canonical" href="${url}" />`,
    ...languages.map(l => `<link rel="alternate" hreflang="${l}" href="${SITE}${pathOf(l)}" />`),
    `<link rel="alternate" hreflang="x-default" href="${SITE}/" />`,
    meta('property', 'og:type', 'website'), meta('property', 'og:site_name', 'Boncuk'), meta('property', 'og:url', url),
    meta('property', 'og:title', title), meta('property', 'og:description', about),
    meta('property', 'og:image', `${SITE}/og.png`), meta('property', 'og:image:alt', 'Boncuk'),
    meta('property', 'og:locale', REGION[lang]), ...languages.filter(l => l !== lang).map(l => meta('property', 'og:locale:alternate', REGION[l])),
    meta('name', 'twitter:card', 'summary_large_image'),
    `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`,
  ].join('\n    ');
  return { head, body: renderToString(<Boncuk lang={lang} t={t} />) };
}

export function sitemap() {
  const others = [...languages.map(l => [l, pathOf(l)]), ['x-default', '/']].map(([l, path]) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${SITE}${path}" />`).join('\n');
  const pages = languages.map(lang => {
    const t = wordsOf(lang);
    return `  <url>
    <loc>${SITE}${pathOf(lang)}</loc>
    <lastmod>${DATE}</lastmod>
${others}
    <video:video>
      <video:thumbnail_loc>${SITE}${FILM.poster}</video:thumbnail_loc>
      <video:title>Boncuk: ${safe(t.filmTitle.join(' '))}</video:title>
      <video:description>${safe(t.filmSub)}</video:description>
      <video:content_loc>${SITE}${FILM.main}</video:content_loc>
      <video:duration>${Math.round(FILM.seconds)}</video:duration>
      <video:publication_date>${FILM.day}</video:publication_date>
    </video:video>
  </url>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">
${pages.join('\n')}
</urlset>
`;
}
