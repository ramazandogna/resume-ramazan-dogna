// What the build writes into ramazandogna.com: the page in English and in Turkish, ready to
// be read before any script runs. The Japanese CV is opened by the script, as before.
import { renderToString } from 'react-dom/server';
import type { L } from './copy';
import Hanko from './Hanko';
import { headOf, sitemapOf } from './seo';

const SITE = 'https://ramazandogna.com', DAY = '2026-12-27';
const WORDS: Record<L, { path: string; title: string; about: string; image: string; locale: string; job: string }> = {
  en: {
    path: '/', locale: 'en_US', job: 'Full-Stack Software Engineer',
    title: 'Ramazan Doğan — Full-Stack Software Engineer, Tokyo',
    about: 'Ramazan Doğan, full-stack software engineer in Tokyo. TypeScript, React, Vue and Node.js; products taken from a first idea to real users.',
    image: 'Ramazan Doğan, Full-Stack Software Engineer, with a red thread and a seal'
  },
  tr: {
    path: '/tr/', locale: 'tr_TR', job: 'Full-Stack Yazılım Mühendisi',
    title: 'Ramazan Doğan — Full-Stack Yazılım Mühendisi, Tokyo',
    about: 'Ramazan Doğan, Tokyo’da yaşayan full-stack yazılım mühendisi. TypeScript, React, Vue ve Node.js; ilk fikirden gerçek kullanıcıya ulaşan ürünler.',
    image: 'Ramazan Doğan, Full-Stack Yazılım Mühendisi; kırmızı ip ve mühür'
  }
};
const LANGS = ['en', 'tr'] as const;
const others: [string, string][] = [...LANGS.map((l): [string, string] => [l, SITE + WORDS[l].path]), ['x-default', `${SITE}/`]];

export const pages = () => LANGS.map(lang => {
  const w = WORDS[lang];
  return {
    path: w.path, lang, body: renderToString(<Hanko start={lang} />),
    head: headOf({
      site: SITE, name: 'Ramazan Doğan', url: SITE + w.path, title: w.title, about: w.about, image: `${SITE}/og.png`, imageAlt: w.image,
      locale: w.locale, otherLocales: LANGS.filter(l => l !== lang).map(l => WORDS[l].locale), others,
      data: {
        '@context': 'https://schema.org', '@type': 'Person', '@id': `${SITE}/#me`, name: 'Ramazan Doğan', alternateName: 'ドガン・ラマザン', jobTitle: w.job,
        url: `${SITE}/`, image: `${SITE}/favicon-512.png`, address: { '@type': 'PostalAddress', addressLocality: 'Tokyo', addressCountry: 'JP' },
        sameAs: ['https://github.com/ramazandogna', 'https://boncuk.ramazandogna.com/']
      }
    })
  };
});

export const sitemap = () => sitemapOf(LANGS.map(l => ({ url: SITE + WORDS[l].path, day: DAY, others })));
