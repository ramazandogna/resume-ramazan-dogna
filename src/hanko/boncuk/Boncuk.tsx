import { useEffect, useRef, useState } from 'react';
import type { L } from '../copy';
import { useReveal, useTheme } from '../page';
import Bead from './Bead';
import { COPY } from './copy';

const SOURCE = 'https://github.com/ramazandogna/boncuk';
const SHOTS = import.meta.glob<string>('../../assets/boncuk/*-*.webp', { eager: true, query: '?url', import: 'default' });

// Shares ?lang= and the saved choice with the home page. Japanese has no text here.
function useText(): [L, (l: L) => void] {
  const [lang, setLang] = useState<L>(() => {
    const chosen = new URLSearchParams(location.search).get('lang') ?? localStorage.getItem('lang');
    if (chosen === 'en' || chosen === 'tr') return chosen;
    return navigator.language.toLowerCase().startsWith('tr') ? 'tr' : 'en';
  });
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  return [lang, l => { localStorage.setItem('lang', l); setLang(l); }];
}

export default function Boncuk() {
  const [lang, setLang] = useText();
  const [theme, toggleTheme] = useTheme();
  const t = COPY[lang];
  const line = useRef<HTMLDivElement>(null);
  useReveal(lang);
  // The thread grows with the page and lights each dot it passes.
  useEffect(() => {
    const on = () => {
      const el = line.current!, r = el.getBoundingClientRect(), tip = innerHeight * 0.6;
      el.style.setProperty('--grown', `${Math.max(0, Math.min(1, (tip - r.top) / r.height))}`);
      el.parentElement!.querySelectorAll('.chapter__dot').forEach(d => d.classList.toggle('is-passed', d.getBoundingClientRect().top < tip));
    };
    on(); addEventListener('scroll', on, { passive: true }); addEventListener('resize', on);
    return () => { removeEventListener('scroll', on); removeEventListener('resize', on); };
  }, []);
  const themeName = theme === 'dark' ? t.theme.light : t.theme.dark;

  return (
    <div className="hk bk">
      <header className="bar">
        <nav className="strip strip--nav" aria-label="Sections">
          <a className="logo" href="/" aria-label={t.back}><img src="/seal.svg" alt="" width="26" height="26" /></a>
          <a href="#how">{t.nav.how}</a>
          <a href="#facts">{t.nav.facts}</a>
          <a href={SOURCE} className="accent" target="_blank" rel="noreferrer">GitHub ↗</a>
        </nav>
        <div className="strip">
          <div className="langs" role="group" aria-label="Language">
            {(['en', 'tr'] as L[]).map(l => <button key={l} aria-pressed={lang === l} onClick={() => setLang(l)} lang={l}>{l.toUpperCase()}</button>)}
          </div>
          <button className="theme" onClick={toggleTheme} aria-label={themeName} title={themeName}>{theme === 'dark' ? '☀' : '☾'}</button>
        </div>
      </header>

      <main id="top">
        <section className="scene hero bk-hero">
          <div className="beam beam--hero" aria-hidden />
          <Bead label="Boncuk" />
          <div className="bk-hero__text">
            <p className="kicker rv">{t.kicker}</p>
            <h1 className="rv">Boncuk</h1>
            <p className="hero__title rv">{t.title}</p>
            <p className="lead rv">{t.lead}</p>
            <div className="card__links rv">
              <a className="pill pill--shu" href={SOURCE} target="_blank" rel="noreferrer">{t.source} ↗</a>
            </div>
            <p className="hint rv">{t.status}<br />{t.hint}</p>
          </div>
        </section>

        <section className="scene" id="how">
          <h2 className="rv">{t.howTitle}</h2>
          <p className="sub rv">{t.howSub}</p>
          <div className="bk-scenes">
            <div ref={line} className="bk-line" aria-hidden />
            {t.scenes.map(s => (
              <article key={s.shot} className="bk-scene">
                <span className="chapter__dot" aria-hidden />
                <div className="bk-scene__text rv"><h3>{s.title}</h3><p>{s.body}</p></div>
                <div className="bk-shot rv"><img src={SHOTS[`../../assets/boncuk/${s.shot}-${lang}-${theme}.webp`]} alt={s.title} loading="lazy" decoding="async" /></div>
              </article>
            ))}
          </div>
        </section>

        <section className="scene skills" id="facts">
          <h2 className="rv">{t.whyTitle}</h2>
          <p className="sub rv">{t.whySub}</p>
          <dl className="rv">{t.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        </section>

        <section className="scene move">
          <div className="beam beam--night" aria-hidden />
          <h2 className="rv">{t.threadTitle}</h2>
          <p className="lead rv">{t.threadBody}</p>
          <p className="rv"><a className="pill pill--shu" href="/">{t.back} →</a></p>
        </section>
      </main>

      <footer className="foot">
        <span>Ramazan Doğan · Tokyo · 2026</span>
        <span>{t.footer}</span>
      </footer>
    </div>
  );
}
