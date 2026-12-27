import logo from '../../assets/boncuk/logo.svg';
import { pathOf } from './address';
import { CHANGED, PAPERS, type Paper } from './papers';
import { NUMBERS } from './Numbers';

const WORDS = {
  tr: { get: 'Boncuk’u görün', other: 'English', day: 'Son değişiklik', ask: 'Sorunuz mu var?', write: 'Bize yazın', code: 'Kodu inceleyin', licence: 'MIT lisansı' },
  en: { get: 'See Boncuk', other: 'Türkçe', day: 'Last changed', ask: 'Do you have a question?', write: 'Write to us', code: 'Read the code', licence: 'The MIT licence' },
};
const REPO = 'https://github.com/ramazandogna/boncuk';

/** Privacy and the terms. The build writes them, and they run no script. */
export default function Legal({ lang, paper }: { lang: 'tr' | 'en'; paper: Paper }) {
  const p = PAPERS[lang][paper], w = WORDS[lang], home = pathOf(lang), other = lang === 'tr' ? 'en' : 'tr', next: Paper = paper === 'privacy' ? 'terms' : 'privacy';
  const site = lang === 'tr' ? 'https://ramazandogna.com/tr/' : 'https://ramazandogna.com/';
  return (
    <div className="hk bk topic">
      <div className="air" aria-hidden />
      <header className="top">
        <a className="brand" href={home} aria-label="Boncuk"><img src={logo} alt="" width="26" height="30" /><span className="word">BONCUK</span></a>
        <div className="top__end">
          <a className="btn btn--small topic__lang" href={PAPERS[other][paper].path} lang={other} hrefLang={other}>{w.other}</a>
          <a className="btn btn--blue btn--small" href={home}>{w.get}</a>
        </div>
      </header>
      <main className="law">
        <section className="census__first">
          <div className="hung"><img className="hung__bead" src={logo} alt="" width="112" height="129" /></div>
          <h1>{p.head[0]}<br /><span>{p.head[1]}</span></h1>
          <p className="say">{p.lead}</p>
          <p className="law__day">{p.name} · {w.day}: <time dateTime={CHANGED}>{new Date(CHANGED).toLocaleDateString(lang, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })}</time></p>
        </section>
        <ul className="law__short">{p.short.map(([k, v]) => <li key={k}><b>{k}</b><span>{v}</span></li>)}</ul>
        {p.table && <section className="law__table">
          <h2>{p.table.title}</h2>
          <table><thead><tr>{p.table.heads.map(h => <th key={h} scope="col">{h}</th>)}</tr></thead>
            <tbody>{p.table.rows.map(([a, b, c]) => <tr key={a}><th scope="row">{a}</th><td data-head={p.table!.heads[1]}>{b}</td><td data-head={p.table!.heads[2]}>{c}</td></tr>)}</tbody></table>
          <p>{p.table.after}</p>
        </section>}
        <div className="law__parts">{p.parts.map(([k, all]) => <section key={k}><h2>{k}</h2><div>{all.map(one => <p key={one}>{one}</p>)}</div></section>)}</div>
        <section className="topic__more law__ask"><h2>{w.ask}</h2>
          <p><a href={site}>{w.write}</a><a href={paper === 'terms' ? `${REPO}/blob/main/LICENSE` : REPO}>{paper === 'terms' ? w.licence : w.code} ↗</a><a href={PAPERS[lang][next].path}>{PAPERS[lang][next].name}</a><a href={NUMBERS[lang]!.path}>{NUMBERS[lang]!.name}</a></p></section>
      </main>
      <footer className="low"><span className="word">BONCUK</span><span>© 2026 Ramazan Doğan</span><a href={REPO}>GitHub ↗</a></footer>
    </div>
  );
}
