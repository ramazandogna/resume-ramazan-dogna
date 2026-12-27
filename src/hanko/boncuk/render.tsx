// What the build writes into the page of each language: the page itself, so that it can be
// read before any script runs, and all that search engines and link previews ask for.
import { renderToStaticMarkup, renderToString } from 'react-dom/server';
import { SITE, pathOf } from './address';
import Boncuk from './Boncuk';
import { LANGUAGES, type Tongue, type Words } from './copy';
import { FILM } from './reel';
import { DATE, FILES, VERSION } from './release';
import Legal from './Legal';
import { CHANGED, PAPERS, type Paper } from './papers';
import Numbers, { NUMBERS } from './Numbers';
import Topic from './Topic';
import { TOPICS, TOPIC_IDS, type TopicId } from './topics';
import { headOf, safe, sitemapOf } from '../seo';

const ALL = import.meta.glob<Record<string, Words>>('./words/*.ts', { eager: true });
const wordsOf = (lang: Tongue) => ALL[`./words/${lang}.ts`][lang];
const REGION: Record<Tongue, string> = { tr: 'tr_TR', en: 'en_US', de: 'de_DE', es: 'es_ES', fr: 'fr_FR', pt: 'pt_BR', ru: 'ru_RU', ar: 'ar_AR', hi: 'hi_IN', zh: 'zh_CN', ja: 'ja_JP', ko: 'ko_KR' };
const SYSTEMS = 'Mac & Windows';

const languages = LANGUAGES.map(([lang]) => lang);

const homes: [string, string][] = [...languages.map((l): [string, string] => [l, SITE + pathOf(l)]), ['x-default', `${SITE}/`]];
const author = { '@type': 'Person', name: 'Ramazan Doğan', url: 'https://ramazandogna.com/' };

function home(lang: Tongue) {
  const t = wordsOf(lang), url = SITE + pathOf(lang);
  const title = t.seo.title.replace('{0}', SYSTEMS), about = t.seo.about.replace('{0}', SYSTEMS);
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebSite', '@id': `${SITE}/#site`, name: 'Boncuk', url: `${SITE}/`, inLanguage: languages, author },
      {
        '@type': 'SoftwareApplication', '@id': `${SITE}/#app`, name: 'Boncuk', url, description: about, inLanguage: lang,
        applicationCategory: 'MultimediaApplication', operatingSystem: 'macOS 14, Windows 10, Windows 11',
        softwareVersion: VERSION, datePublished: DATE, downloadUrl: Object.values(FILES).map(({ file }) => `${SITE}/${file}`),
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
  const head = headOf({ site: SITE, name: 'Boncuk', url, title, about, image: `${SITE}/og.png`, imageAlt: 'Boncuk', locale: REGION[lang], otherLocales: languages.filter(l => l !== lang).map(l => REGION[l]), others: homes, data });
  return { path: pathOf(lang), lang, head, body: renderToString(<Boncuk lang={lang} t={t} />) };
}

const written = Object.keys(TOPICS) as Tongue[];
const same = (id: TopicId): [string, string][] => [...written.map((l): [string, string] => [l, SITE + TOPICS[l]![id].path]), ['x-default', SITE + TOPICS.en![id].path]];

function topic(lang: Tongue, id: TopicId) {
  const w = TOPICS[lang]![id], url = SITE + w.path;
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebPage', '@id': url, url, name: w.seo.title, description: w.seo.about, inLanguage: lang, isPartOf: { '@id': `${SITE}/#site` }, about: { '@id': `${SITE}/#app` }, author },
      { '@type': 'BreadcrumbList', itemListElement: [['Boncuk', SITE + pathOf(lang)], [w.name, url]].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) },
    ],
  };
  const head = headOf({ site: SITE, name: 'Boncuk', url, title: w.seo.title, about: w.seo.about, image: `${SITE}/og.png`, imageAlt: 'Boncuk', locale: REGION[lang], otherLocales: written.filter(l => l !== lang).map(l => REGION[l]), others: same(id), data });
  return { path: w.path, lang, head, still: true, body: renderToStaticMarkup(<Topic id={id} lang={lang} t={wordsOf(lang)} />) };
}

const counted = Object.keys(NUMBERS) as Tongue[];
const everywhere: [string, string][] = [...counted.map((l): [string, string] => [l, SITE + NUMBERS[l]!.path]), ['x-default', SITE + NUMBERS.en!.path]];

function numbers(lang: Tongue) {
  const w = NUMBERS[lang]!, url = SITE + w.path;
  const data = { '@context': 'https://schema.org', '@type': 'WebPage', '@id': url, url, name: w.title, description: w.about, inLanguage: lang, about: { '@id': `${SITE}/#app` } };
  const head = headOf({ site: SITE, name: 'Boncuk', url, title: w.title, about: w.about, image: `${SITE}/og.png`, imageAlt: 'Boncuk', locale: REGION[lang], otherLocales: counted.filter(l => l !== lang).map(l => REGION[l]), others: everywhere, data });
  return { path: w.path, lang, head, still: true, body: renderToStaticMarkup(<Numbers lang={lang} />) };
}

const PAPER_IDS: Paper[] = ['privacy', 'terms'], BOTH = ['en', 'tr'] as const;
const papers = (id: Paper): [string, string][] => [...BOTH.map((l): [string, string] => [l, SITE + PAPERS[l][id].path]), ['x-default', SITE + PAPERS.en[id].path]];

function legal(lang: 'tr' | 'en', id: Paper) {
  const p = PAPERS[lang][id], url = SITE + p.path;
  const data = { '@context': 'https://schema.org', '@type': 'WebPage', '@id': url, url, name: p.title, description: p.about, inLanguage: lang, dateModified: CHANGED, about: { '@id': `${SITE}/#app` }, author };
  const head = headOf({ site: SITE, name: 'Boncuk', url, title: p.title, about: p.about, image: `${SITE}/og.png`, imageAlt: 'Boncuk', locale: REGION[lang], otherLocales: BOTH.filter(l => l !== lang).map(l => REGION[l]), others: papers(id), data });
  return { path: p.path, lang, head, still: true, body: renderToStaticMarkup(<Legal lang={lang} paper={id} />) };
}

export const pages = () => [...languages.map(home), ...written.flatMap(l => TOPIC_IDS.map(id => topic(l, id))), ...counted.map(numbers), ...BOTH.flatMap(l => PAPER_IDS.map(id => legal(l, id)))];

export const sitemap = () => sitemapOf([
  ...languages.map(lang => {
    const t = wordsOf(lang);
    return { url: SITE + pathOf(lang), day: DATE, others: homes, extra: `
    <video:video>
      <video:thumbnail_loc>${SITE}${FILM.poster}</video:thumbnail_loc>
      <video:title>Boncuk: ${safe(t.filmTitle.join(' '))}</video:title>
      <video:description>${safe(t.filmSub)}</video:description>
      <video:content_loc>${SITE}${FILM.main}</video:content_loc>
      <video:duration>${Math.round(FILM.seconds)}</video:duration>
      <video:publication_date>${FILM.day}</video:publication_date>
    </video:video>` };
  }),
  ...written.flatMap(l => TOPIC_IDS.map(id => ({ url: SITE + TOPICS[l]![id].path, day: DATE, others: same(id) }))),
  ...counted.map(l => ({ url: SITE + NUMBERS[l]!.path, day: DATE, others: everywhere })),
  ...BOTH.flatMap(l => PAPER_IDS.map(id => ({ url: SITE + PAPERS[l][id].path, day: CHANGED, others: papers(id) }))),
]);
