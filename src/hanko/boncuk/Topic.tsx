import logo from '../../assets/boncuk/logo.svg';
import { pathOf } from './address';
import type { Tongue, Words } from './copy';
import Icon from './Icon';
import { FILES } from './release';
import { TOPICS, TOPIC_IDS, type TopicId } from './topics';

const SHOTS = import.meta.glob<string>('../../assets/boncuk/{voice,render}-{tr,en}-*.webp', { eager: true, query: '?url', import: 'default' });
const DOWN = 'M12 4v11M7.500 11 12 15.500 16.500 11M5 20h14';
const LANG_NAMES: Partial<Record<Tongue, string>> = { tr: 'Türkçe', en: 'English' };

/** One job of Boncuk on a page of its own. The build writes it, and it runs no script. */
export default function Topic({ id, lang, t }: { id: TopicId; lang: Tongue; t: Words }) {
  const all = TOPICS[lang]!, w = all[id], home = pathOf(lang), shot = id === 'voice' ? 'voice' : 'render';
  return (
    <div className="hk bk topic">
      <div className="air" aria-hidden />
      <header className="top">
        <a className="brand" href={home} aria-label="Boncuk"><img src={logo} alt="" width="26" height="30" /><span className="word">BONCUK</span></a>
        <div className="top__end">
          {(Object.keys(TOPICS) as Tongue[]).filter(l => l !== lang).map(l => <a key={l} className="btn btn--small topic__lang" href={TOPICS[l]![id].path} lang={l} hrefLang={l}>{LANG_NAMES[l]}</a>)}
          <a className="btn btn--blue btn--small" href={`${home}#install`}><Icon d={DOWN} /><span>{w.get}</span></a>
        </div>
      </header>
      <main>
        <section className="first">
          <div className="first__text">
            <p className="tag rv">{w.tag}</p>
            <h1 className="rv">{w.title[0]}<br /><span>{w.title[1]}</span></h1>
            <p className="say rv">{w.lead}</p>
            <div className="row rv">
              <a className="btn btn--blue btn--big" href={`/${FILES.mac.file}`} download><Icon d={DOWN} />Mac <small>{FILES.mac.size}</small></a>
              <a className="btn btn--big" href={`/${FILES.win.file}`} download><Icon d={DOWN} />Windows <small>Beta · {FILES.win.size}</small></a>
            </div>
          </div>
          <div className="hung">
            <img className="hung__bead" src={logo} alt="" width="92" height="106" />
            {['light', 'dark'].map(look => <img key={look} className={`hung__shot hung__shot--${look}`} src={SHOTS[`../../assets/boncuk/${shot}-${lang}-${look}.webp`]} alt={w.shot} width="808" height={shot === 'voice' ? 1084 : 844} loading="lazy" />)}
          </div>
        </section>
        <section className="sec topic__parts">
          <div className="safe">{w.parts.map(([name, what]) => <article className="cell" key={name}><h2>{name}</h2><p>{what}</p></article>)}</div>
        </section>
        <section className="sec sec--mid">
          <h2>{w.howTitle}</h2>
          <ol className="three">{w.how.map(([k, v], i) => <li key={k}><i>{i + 1}</i><b>{k}</b><span>{v}</span></li>)}</ol>
        </section>
        <section className="sec faq">
          <h2>{w.faqTitle}</h2>
          <div>{w.faq.map(([q, a]) => <details key={q} name="faq"><summary>{q}<i aria-hidden /></summary><p>{a}</p></details>)}</div>
        </section>
        <section className="sec">
          <div className="topic__more"><h2>{w.more}</h2>
            <p><a href={home}>{t.jobs[0][0]}</a>{TOPIC_IDS.filter(o => o !== id).map(o => <a key={o} href={all[o].path}>{all[o].name}</a>)}<a href={`${home}#features`}>{t.nav.features}</a></p></div>
        </section>
      </main>
      <footer className="low"><span className="word">BONCUK</span><span>{t.footer}</span><a href="https://github.com/ramazandogna/boncuk">{t.source} ↗</a></footer>
    </div>
  );
}
