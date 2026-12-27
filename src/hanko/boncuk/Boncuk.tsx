import { NAMES, paperOf } from './papers';
import { useEffect, useRef, useState } from 'react';
import { useHere, useReveal, useTheme } from '../page';
import logo from '../../assets/boncuk/logo.svg';
import Bead from './Bead';
import Desks from './Desks';
import Film from './Film';
import Icon from './Icon';
import { linkTo } from './address';
import { HELLO, LANGUAGES, type Tongue, type Words } from './copy';
import { DATE, FILES, NAME, SIZE, type System } from './release';
import { NUMBERS } from './Numbers';
import { TOPICS, TOPIC_IDS } from './topics';
import { isLoud, listen, play, setLoud } from './sound';

const SOURCE = 'https://github.com/ramazandogna/boncuk';
const HOME = 'https://ramazandogna.com/';
const NOTES = `${SOURCE}/blob/main/CHANGELOG.md`;
const SHOTS = import.meta.glob<string>('../../assets/boncuk/*-*-*.webp', { eager: true, query: '?url', import: 'default' });

const DOWN = 'M12 4v11M7.500 11 12 15.500 16.500 11M5 20h14';
const BELOW = 'M12 5v14M6 13l6 6 6-6', ABOVE = 'M12 19V5M6 11l6-6 6 6';
const JOBS = ['M5 5h14a1.500 1.500 0 0 1 1.500 1.500v8A1.500 1.500 0 0 1 19 16H5a1.500 1.500 0 0 1-1.500-1.500v-8A1.500 1.500 0 0 1 5 5zM9 20h6', 'M12 3.500a3 3 0 0 1 3 3V11a3 3 0 0 1-6 0V6.500a3 3 0 0 1 3-3zM5.500 11a6.500 6.500 0 0 0 13 0M12 17.500V21', 'M4 4l6 6M10 5v5H5M20 20l-6-6M14 19v-5h5', 'M8.500 5H7a1.500 1.500 0 0 0-1.500 1.500v12A1.500 1.500 0 0 0 7 20h10a1.500 1.500 0 0 0 1.500-1.500v-12A1.500 1.500 0 0 0 17 5h-1.500M9 3.500h6V7H9zM9 11.500h6M9 15h4'];
const LOUD = 'M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a7.800 7.800 0 0 1 0 11', MUTE = 'M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM16 9.500l5 5M21 9.500l-5 5';
const MAC = 'M5.500 5h13a1.500 1.500 0 0 1 1.500 1.500V16H4V6.500A1.500 1.500 0 0 1 5.500 5zM2.500 19h19M10 5v1.500h4V5';
const WIN = 'M4 6l7-1v6.500H4zM13 4.700 20 3.700v7.800h-7zM4 13.500h7V20l-7-1zM13 13.500h7v7.800l-7-1z';

/** A link where the page behind it exists in this language. */
const Lead = ({ to, children }: { to?: string; children: string }) => to ? <a href={to}>{children}</a> : <>{children}</>;
const Word = () => <span className="word">BONCUK</span>;

/** A Mac with its notch, and Boncuk at work in it. */
function Tour({ t, lang, theme }: { t: Words; lang: Tongue; theme: string }) {
  const [at, setAt] = useState(0);
  const scene = t.scenes[at], tabs = useRef<HTMLDivElement>(null);
  const keys = (e: React.KeyboardEvent) => {
    const by = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!by) return;
    const next = (at + by + t.scenes.length) % t.scenes.length;
    setAt(next);
    tabs.current!.querySelectorAll('button')[next].focus();
  };
  return (
    <div className="tour rv">
      <div className="tabs" role="tablist" aria-label={t.nav.tour} ref={tabs} onKeyDown={keys} style={{ '--at': at, '--n': t.scenes.length } as React.CSSProperties}>
        {t.scenes.map((s, i) => <button key={s.shot} role="tab" id={`tab-${s.shot}`} aria-selected={i === at} aria-controls="scene" tabIndex={i === at ? 0 : -1} onClick={() => setAt(i)}>{s.tab}</button>)}
      </div>
      <div className="mac" id="scene" role="tabpanel" aria-labelledby={`tab-${scene.shot}`}>
        <div className="mac__bar" aria-hidden><b>Finder</b><i /><i /><i /><span /><img src={logo} alt="" /><em /><em /><time>09:41</time></div>
        <div className="mac__notch" aria-hidden />
        {scene.shot !== 'clips' && <svg className="mac__cord" viewBox="0 0 40 40" aria-hidden><path d="M2 0C11 0 11 9 20 9S29 0 38 0z" /><path d="M20 8V40" /></svg>}
        {scene.shot !== 'clips' && <img className="mac__bead" src={logo} alt="" />}
        <img key={scene.shot + lang + theme} className={`mac__shot mac__shot--${scene.shot}`} src={SHOTS[`../../assets/boncuk/${scene.shot}-${lang}-${theme}.webp`]} alt={`${scene.title}. ${scene.body}`} decoding="async" loading="lazy" />
      </div>
      <div aria-live="polite">{t.scenes.map((s, i) => <div className="tour__say" key={s.shot} hidden={i !== at}><h3>{s.title}</h3><p>{s.body}</p></div>)}</div>
    </div>
  );
}

/** The computer in front of the visitor. Its download comes first. */
const SYSTEM: System = /Windows/.test(navigator.userAgent) ? 'win' : 'mac';

/** Version, date and what is new, in one line. */
function Version({ t, lang }: { t: Words; lang: Tongue }) {
  const day = new Date(`${DATE}T00:00`).toLocaleDateString(lang === 'ar' ? 'ar-u-nu-latn' : lang === 'en' ? 'en-US' : lang, { day: 'numeric', month: 'long', year: 'numeric' });
  return <p className="ver"><b>{NAME} <small>Beta</small></b><span>{t.fresh} · {day}</span><a href={NOTES} target="_blank" rel="noreferrer">{t.notes} ↗</a></p>;
}

function Get({ os, mine, t, lang }: { os: System; mine: boolean; t: Words; lang: Tongue }) {
  const [name, needs] = t[os], { file, size } = FILES[os], first = os === 'mac' ? t.firstOpen : t.firstOpenWin;
  return (
    <article className={`get${mine ? ' is-mine' : ''}`}>
      <header><span className="get__os"><Icon d={os === 'mac' ? MAC : WIN} /></span><div><h3>{name}</h3><p>{needs}</p></div></header>
      <Version t={t} lang={lang} />
      <a className={`btn${mine ? ' btn--blue' : ''}`} href={`/${file}`} download><Icon d={DOWN} />{t.get.replace('{0}', NAME)}<small dir="ltr">{size}</small></a>
      <details className="first-open"><summary>{first[0]}<i aria-hidden /></summary><p>{first[1]}</p></details>
      {os === 'win' && <p className="get__note">{t.beta[0]} <a href={`${SOURCE}/issues/new/choose`} target="_blank" rel="noreferrer">{t.beta[1]} ↗</a></p>}
    </article>
  );
}

const WAVE = [10, 22, 34, 18, 40, 52, 30, 44, 60, 38, 26, 48, 66, 40, 54, 30, 20, 42, 58, 36, 24, 46, 62, 34, 50, 28, 16, 36, 48, 26, 14, 30, 20, 10];

function Cards({ t }: { t: Words }) {
  const c = t.cards;
  const text = ([title, body]: string[]) => <div className="cell__text"><h3>{title}</h3><p>{body}</p></div>;
  return (
    <div className="cells">
      <article className="cell cell--fps rv"><div className="fps" aria-hidden><b>120</b><i /><i /><i /><i /></div>{text(c.fps)}</article>
      <article className="cell cell--voice rv"><svg className="wave" viewBox="0 0 340 90" aria-hidden><rect className="wave__pick" x="129" y="4" width="92" height="82" rx="12" />{WAVE.map((h, i) => <rect key={i} className={i > 12 && i < 22 ? 'is-new' : ''} style={{ '--i': i } as React.CSSProperties} x={i * 10 + 2} y={45 - h / 2} width="4.500" height={h} rx="2.250" />)}</svg>{text(c.voice)}</article>
      <article className="cell cell--clips rv"><div className="pile" aria-hidden><span /><span /><span><Icon d="M6 5h12v14H6zM9 9h6M9 13h4" /></span><i /></div>{text(c.clips)}</article>
      <article className="cell cell--caps rv"><div className="says" aria-hidden><p>{c.captionLine.split(' ').map((w, i) => <span key={i} style={{ '--i': i } as React.CSSProperties}>{w} </span>)}</p></div>{text(c.captions)}</article>
      <article className="cell cell--shrink rv"><ul className="bars" aria-hidden>{c.levels.map((l, i) => <li key={l} style={{ '--w': `${[74, 48, 24][i]}%` } as React.CSSProperties}><i /><span>{l}</span></li>)}</ul>{text(c.shrink)}</article>
      <article className="cell cell--cam rv"><div className="nine" aria-hidden>{Array.from({ length: 9 }, (_, i) => <i key={i} />)}<b><img src={logo} alt="" /></b></div>{text(c.camera)}</article>
    </div>
  );
}

/** Appears once the first screen is gone, and leads back to it. */
function Up({ name }: { name: string }) {
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const look = () => setShown(scrollY > innerHeight * .7);
    look();
    addEventListener('scroll', look, { passive: true });
    return () => removeEventListener('scroll', look);
  }, []);
  const go = () => scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  return <button className={`totop up${shown ? ' is-shown' : ''}`} onClick={go} aria-label={name} title={name} tabIndex={shown ? 0 : -1} aria-hidden={!shown}><Icon d={ABOVE} /></button>;
}

export default function Boncuk({ lang, t }: { lang: Tongue; t: Words }) {
  const here = useHere(), [chosen, toggleTheme] = useTheme();
  const theme = here ? chosen : 'light', system = here ? SYSTEM : 'mac';
  const systems: System[] = system === 'win' ? ['win', 'mac'] : ['mac', 'win'];
  const size = FILES[system].size, topics = TOPICS[lang];
  const choose = (l: Tongue) => { localStorage.setItem('boncuk-lang', l); location.assign(linkTo(l)); };
  useReveal(lang);
  const [sounds, setSound] = useState(() => import.meta.env.SSR || isLoud()), loud = !here || sounds;
  const soundName = loud ? t.sound.off : t.sound.on;
  useEffect(listen, []);
  const themeName = theme === 'dark' ? t.theme.light : t.theme.dark;
  // The home page speaks Turkish, English and Japanese.
  const home = `${HOME}${lang === 'tr' ? 'tr/?' : lang === 'ja' ? '?lang=ja&' : '?lang=en&'}theme=${theme}`;
  const lines = ([a, b]: string[]) => <>{a}<br /><span>{b}</span></>;

  const papers = (['privacy', 'terms'] as const).map(p => <a key={p} href={paperOf(lang, p)}>{NAMES[lang][p]}</a>);
  return (
    <div className="hk bk">
      <div className="air" aria-hidden />
      <header className="top">
        <a className="from" href={home} title={t.back}><Icon d="M14.500 6 8.500 12l6 6" /><span>Ramazan Doğan</span></a>
        <a className="brand" href="#top" aria-label="Boncuk"><img src={logo} alt="" width="26" height="30" /><Word /><small>{NAME}</small></a>
        <nav aria-label="Boncuk"><a href="#tour">{t.nav.tour}</a><a href="#features">{t.nav.features}</a><a href="#safe">{t.nav.safe}</a><a href="#faq">{t.nav.faq}</a></nav>
        <div className="top__end">
          <label className="lang"><Icon d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3.500 9.500h17M3.500 14.500h17M12 3c-5 5.500-5 12.500 0 18M12 3c5 5.500 5 12.500 0 18" /><select value={lang} onChange={e => { play('sec'); choose(e.target.value as Tongue); }} aria-label="Language">{LANGUAGES.map(([l, name]) => <option key={l} value={l} lang={l}>{name}</option>)}</select></label>
          <button className="mode" data-quiet onClick={() => { setLoud(!loud); setSound(!loud); play('sec'); }} aria-label={soundName} title={soundName}><Icon d={loud ? LOUD : MUTE} /></button>
          <button className="mode" onClick={toggleTheme} aria-label={themeName} title={themeName}><Icon d={theme === 'dark' ? 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2.500v2M12 19.500v2M2.500 12h2M19.500 12h2M5.300 5.300l1.400 1.400M17.300 17.300l1.400 1.400M5.300 18.700l1.400-1.400M17.300 6.700l1.400-1.400' : 'M19.500 14.500A8 8 0 0 1 9.500 4.500a8 8 0 1 0 10 10z'} /></button>
          <a className="btn btn--blue btn--small" href="#install"><Icon d={BELOW} /><span>{t.download}</span></a>
        </div>
      </header>
      <Bead label="Boncuk" />

      <main id="top">
        <section className="first">
          <div className="first__text">
            <p className="tag rv">{NAME} · {t.kicker}</p>
            <h1 className="rv">{lines(t.title)}</h1>
            <p className="say rv">{t.lead}</p>
            <div className="row rv"><a className="btn btn--blue btn--big" href="#tour"><Icon d={BELOW} />{t.meet}</a><a className="btn btn--big" href={SOURCE} target="_blank" rel="noreferrer">GitHub ↗</a></div>
            <p className="facts rv"><span><b><bdi>{size}</bdi></b> {t.size}</span><i /><span>{t.hint}</span></p>
          </div>
          <div className="dock dock--first" data-dock="first" aria-hidden />
        </section>

        <ul className="jobs" aria-label="Boncuk">{t.jobs.map(([name, what], i) => <li key={name} className="rv" style={{ '--i': i } as React.CSSProperties}><i><Icon d={JOBS[i]} /></i><div><b>{i === 1 || i === 2 ? <Lead to={topics?.[TOPIC_IDS[i - 1]].path}>{name}</Lead> : name}</b><span>{what}</span></div></li>)}</ul>

        <section className="sec sec--mid sec--film" id="film">
          <h2 className="rv">{lines(t.filmTitle)}</h2><p className="say rv">{t.filmSub}</p>
          <Film t={t} />
        </section>

        <section className="sec sec--mid sec--desks" id="desks">
          <h2 className="rv">{lines(t.deskTitle)}</h2><p className="say rv">{t.deskSub}</p>
          <Desks t={t} />
        </section>

        <section className="sec sec--mid" id="tour">
          <h2 className="rv">{t.tourTitle}</h2><p className="say rv">{t.tourSub}</p>
          <Tour t={t} lang={lang} theme={theme} />
        </section>

        <section className="sec why">
          <div><h2 className="rv">{lines(t.whyTitle)}</h2><p className="say rv">{t.whySub}</p>
            <div className="why__end rv"><img src={logo} alt="" /><div><h3>{t.whyEnd[0]} <span>{t.whyEnd[1]}</span></h3><p>{t.whyNote}</p></div></div></div>
          <ol className="steps rv">{t.steps.map((s, i) => <li key={s} style={{ '--i': i } as React.CSSProperties}><i>{i + 1}</i><span>{s}</span></li>)}</ol>
        </section>

        <section className="sec" id="features">
          <h2 className="rv">{t.featuresTitle}</h2><p className="say rv">{t.featuresSub}</p>
          <Cards t={t} />
        </section>

        <section className="night" id="rust">
          <div className="night__in">
            <div className="night__part"><p className="made rv"><b>Rust</b>{t.rustTag}</p><h2 className="rv">{lines(t.rustTitle)}</h2><p className="say rv">{t.rustSub}</p>
              <ul className="nums">{[[SIZE.split(' ')[0], ' MB', t.appSize], ...t.nums].map(([n, unit, what]) => <li key={what} className="rv"><b><bdi>{n}<small>{unit}</small></bdi></b><span>{what}</span></li>)}</ul>
              <dl>{t.rust.map(([k, v]) => <div key={k} className="rv"><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
              <p className="fine rv">{t.rustNote}</p></div>
            <div className="night__part" id="watch"><h2 className="rv">{lines(t.watchTitle)}</h2><p className="say rv">{t.watchSub}</p>
              <dl>{t.watch.map(([k, v]) => <div key={k} className="rv"><dt>{k}</dt><dd>{v}</dd></div>)}</dl></div>
            <div className="dock dock--night" data-dock aria-hidden />
          </div>
        </section>

        <section className="sec" id="safe">
          <h2 className="rv">{t.safeTitle}</h2><p className="say rv">{t.safeSub}</p>
          <div className="safe">
            <article className="cell cell--open rv"><h3>{t.open[0]}</h3><p>{t.open[1]}</p><a className="btn" href={SOURCE} target="_blank" rel="noreferrer">{t.open[2]} ↗</a></article>
            <article className="cell cell--ask rv"><h3>{t.permitTitle}</h3><ul>{t.permits.map(([k, v]) => <li key={k}><b>{k}</b><span>{v}</span><i aria-hidden /></li>)}</ul></article>
            <article className="cell rv"><h3>{t.local[0]}</h3><p>{t.local[1]}</p><p className="cell__more"><a href={paperOf(lang, 'privacy')}>{NAMES[lang].privacy}</a></p></article>
            <article className="cell rv"><h3>{t.net[0]}</h3><p>{t.net[1]}</p></article>
          </div>
          <div className="hello rv"><div><h3>{t.langTitle}</h3><p>{t.langSub}</p></div>
            <ul>{HELLO.map(([code, word], i) => <li key={code} style={{ '--i': i } as React.CSSProperties}><a href={linkTo(code)} hrefLang={code} lang={code} dir={code === 'ar' ? 'rtl' : undefined} aria-current={code === lang ? 'page' : undefined} onClick={() => localStorage.setItem('boncuk-lang', code)}>{word}</a></li>)}</ul></div>
        </section>

        <section className="sec sec--mid" id="install">
          <h2 className="rv">{t.installTitle}</h2><p className="say rv">{t.installSub}</p>
          <ol className="three rv">{t.steps3.map(([k, v], i) => <li key={k}><i>{i + 1}</i><b>{k}</b><span>{v}</span></li>)}</ol>
          <div className="gets rv">{systems.map(os => <Get key={os} os={os} mine={os === system} t={t} lang={lang} />)}</div>
        </section>

        <section className="sec faq" id="faq">
          <h2 className="rv">{t.faqTitle}</h2>
          <div className="rv">{t.faq.map(([q, a]) => <details key={q} name="faq"><summary>{q}<i aria-hidden /></summary><p>{a}</p></details>)}</div>
        </section>

        <section className="last">
          <div className="dock dock--end" data-dock aria-hidden />
          <h2 className="rv">{lines(t.endTitle)}</h2>
          <div className="row rv"><a className="btn btn--blue btn--big" href="#install"><Icon d={ABOVE} />{t.toInstall}</a><a className="btn btn--big" href={SOURCE} target="_blank" rel="noreferrer">{t.source} ↗</a></div>
        </section>
      </main>
      <footer className="low"><Word />{topics ? <span className="low__more">{TOPIC_IDS.map(id => <a key={id} href={topics[id].path}>{topics[id].name}</a>)}<a href={NUMBERS[lang]!.path}>{NUMBERS[lang]!.name}</a>{papers}</span> : <span className="low__more">{papers}</span>}<a href={home}>{t.madeBy} Ramazan Doğan →</a></footer>
      <Up name={t.up} />
    </div>
  );
}
