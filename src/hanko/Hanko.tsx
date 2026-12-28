import { Fragment, useCallback, useEffect, useRef, useState, type CSSProperties, type MouseEvent as ReactMouseEvent, type PointerEvent as ReactPointerEvent, type ReactNode } from 'react';
import cvPdf from '../assets/001_Ramazan_Dogan_Software_Engineer.pdf?url';
import { aiProjectsData, projectsData, type Project } from '../data/data';
import { COPY, EMAIL, SEAL, draftMail, type Copy, type Intent, type L, type MailLang, type Rich } from './copy';
import { useHere, useReveal, useTheme } from './page';
import reiLogo from '../assets/apps/rei-kit.svg';
import nihongoIcon from '../assets/apps/reinihongo-icon.svg';
import nihongoLogo from '../assets/apps/reinihongo.svg';
import boncukLogo from '../assets/boncuk/logo.svg';
import hibiLogo from '../assets/hibi/logo.svg';
import kakeiLogo from '../assets/kakei/logo.svg';
import vokalitLogo from '../assets/vokalit/logo.svg';
import Coins from './Coins';
import Days from './Days';
import Dots from './Dots';
import Rirekisho from './Rirekisho';
import Slices from './Slices';
import { startThread } from './thread';

const ALL = [...projectsData, ...aiProjectsData];
const byId = (id: string) => ALL.find(p => p.id === id)!;
const MAIN = ['rei-kit', 'boncuk', 'vokalit', 'hibi', 'nihongo-grammar', 'kakei', 'kakehashi', 'ethicall', 'lugu', 'rirekisho-maker', 'around-the-table', 'around-the-table-site'];
const MORE = ['interview-os', 'pixel-powerpoint', 'rakun-medya', 'sonic-sculpt', 'local-sales-system', 'scrape-and-compare', 'marketplace'];
const ON_REI = new Set(['nihongo-grammar', 'kakehashi', 'rirekisho-maker', 'around-the-table-site', 'hibi', 'kakei']);
const AI = new Set(aiProjectsData.map(p => p.id));

// en / tr show the site; ja shows the 履歴書 and 職務経歴書 inside the same
// page, with the same bar and footer. ?lang= wins, then the saved choice.
type PageLang = L | 'ja';
const PAGE_LANGS: PageLang[] = ['en', 'tr', 'ja'];
const browserLang = (): L => (navigator.language.toLowerCase().startsWith('tr') ? 'tr' : 'en');
export const askedLang = () => {
  const pick = (v: string | null) => (PAGE_LANGS.includes(v as PageLang) ? (v as PageLang) : null);
  return pick(new URLSearchParams(location.search).get('lang')) ?? pick(localStorage.getItem('lang')) ?? browserLang();
};
function useLang(start: PageLang): [PageLang, L, (l: PageLang) => void] {
  const [lang, setLang] = useState(start);
  // The language the site text falls back to while the Japanese CV is open.
  const [text, setText] = useState<L>(() => (start === 'ja' ? browserLang() : start));
  useEffect(() => {
    document.documentElement.lang = lang;
    const url = new URL(location.href);
    // The build has a page for Turkish. The dev server has one page only.
    if (import.meta.env.PROD) url.pathname = lang === 'tr' ? '/tr/' : '/';
    if (lang === 'ja' || (lang === 'tr' && import.meta.env.DEV)) url.searchParams.set('lang', lang); else url.searchParams.delete('lang');
    history.replaceState(null, '', url);
  }, [lang]);
  return [lang, text, l => { localStorage.setItem('lang', l); if (l !== 'ja') setText(l); setLang(l); }];
}
/** Boncuk has a page for each language, so a link goes straight to the right one. */
const boncukUrl = (lang: PageLang, theme: string) => `${byId('boncuk').linkUrl!.replace(/\/$/, '')}/${lang === 'en' ? '?lang=en&' : `${lang}/?`}theme=${theme}`;

/** Hibi is in Turkish at its root and in English at /en. */
const hibiUrl = (lang: PageLang) => `${byId('hibi').linkUrl!.replace(/\/$/, '')}/${lang === 'tr' ? '' : 'en'}`;
/** Kakei too. */
const kakeiUrl = (lang: PageLang) => `${byId('kakei').linkUrl!.replace(/\/$/, '')}/${lang === 'tr' ? '' : 'en'}`;
/** The products whose pages lead back to this site. They open in its place, in the same language. */
type Own = Partial<Record<LiveId, string>>;

type SealLang = (typeof SEAL.lines)[number]['lang'];
const SEAL_TABS: Record<SealLang, string> = { TR: 'Türkçe', EN: 'English', JA: '日本語' };

const rich = (parts: Rich) =>
  parts.map((p, i) => (typeof p === 'string' ? <Fragment key={i}>{p}</Fragment> : <mark key={i} data-r="mark" className="ring">{p.m}</mark>));

function Stat({ item, lang }: { item: Copy['impact']['stats'][number] & { prefix?: string; suffix?: string }; lang: L }) {
  const ref = useRef<HTMLButtonElement>(null);
  const [v, setV] = useState(0);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const el = ref.current!;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return setV(item.n);
      const t0 = performance.now();
      const step = (t: number) => { const k = Math.min(1, (t - t0) / 1100); setV(Math.round(item.n * (1 - (1 - k) ** 3))); if (k < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    }, { threshold: 0.7 });
    io.observe(el);
    return () => io.disconnect();
  }, [item.n]);
  return (
    <button ref={ref} className={`stat${open ? ' is-open' : ''}`} onClick={() => setOpen(o => !o)} aria-expanded={open}>
      <span className="stat__n" data-r="stat">
        {item.prefix}{v.toLocaleString(lang === 'tr' ? 'tr-TR' : 'en-US')}{item.suffix}
        <span className="stamp" aria-hidden>済</span>
      </span>
      <span className="stat__label">{item.label}</span>
      <span className="stat__more"><span>{item.more}</span></span>
    </button>
  );
}

type LiveId = keyof Copy['products']['live'];
/** 6 by 5 tiles of frosted glass, as over the hero of rei-kit. They leave in a fixed scatter. */
const TILES = Array.from({ length: 30 }, (_, i) => ({ '--d': `${.75 + ((i * 7) % 30) * .04}s`, '--x': i % 6, '--y': Math.floor(i / 6) }) as CSSProperties);
const LAYERS: Record<LiveId, ReactNode> = {
  'rei-kit': <span className="pitch__mark"><img src={reiLogo} alt="" /></span>,
  boncuk: <span className="pitch__bead"><img src={boncukLogo} alt="" /></span>,
  vokalit: <Slices />,
  hibi: <Days />,
  'nihongo-grammar': <><Dots /><span className="pitch__mark"><img src={nihongoLogo} alt="" /></span></>,
  kakei: <Coins />
};
/** The products with a site of their own, as the menu shows them. */
const MENU: [LiveId, string][] = [['boncuk', boncukLogo], ['vokalit', vokalitLogo], ['hibi', hibiLogo], ['rei-kit', reiLogo], ['nihongo-grammar', nihongoIcon], ['kakei', kakeiLogo]];
const isLive = (id: string): id is LiveId => id in LAYERS;

/** A product with a site of its own, so its card behaves like one: when the red thread ties
 *  its knot, something of the product comes over the picture. The bead drops on its cord,
 *  the frosted tiles of rei-kit clear, the slices of Vokalit stand up, the days of Hibi fill, the coins of Kakei fall into their months, the picture of reinihongo turns into its dots. */
function Live({ id, t, own }: { id: LiveId; t: Copy; own: Own }) {
  const p = byId(id), b = t.products.live[id], [name, sub] = p.title.split(' — ');
  const home = own[id], to = home ? { href: home } : { href: p.linkUrl, target: '_blank', rel: 'noreferrer' };
  return (
    <article className={`card card--live card--${id} rv${id === 'rei-kit' ? ' card--root' : ''}`} data-r="card">
      <a className="card__shot" {...to} aria-label={`${name}. ${b.line} ${b.visit}`}>
        <img src={p.image} alt="" loading="lazy" decoding="async" />
        <span className="pitch" aria-hidden>
          {LAYERS[id]}
          <span className="pitch__say"><b>{b.line}</b><small>{b.facts.map(f => <i key={f}>{f}</i>)}</small></span>
          {id === 'rei-kit' && <span className="pitch__tiles">{TILES.map((d, i) => <i key={i} style={d} />)}</span>}
        </span>
      </a>
      <div className="card__body">
        <div className="card__tags"><span className="tag tag--product">{b.tag}</span>{ON_REI.has(id) && <span className="tag tag--rei">{t.products.onRei}</span>}<span className="tag tag--home">{b.home}</span></div>
        <h3>{name}</h3>
        <p className="card__sub">{sub}</p>
        <p>{t.products.blurbs[id]}</p>
        <div className="card__links">
          <a className="pill pill--ink" {...to}>{b.visit} {home ? '→' : '↗'}</a>
          {p.demoUrl && <a className="pill" href={p.demoUrl} target="_blank" rel="noreferrer">{t.products.source} ↗</a>}
        </div>
      </div>
    </article>
  );
}

function Card({ p, t }: { p: Project; t: Copy }) {
  const secondary = p.demoUrl ? (/github/i.test(p.demoUrl) ? t.products.source : t.products.beta) : null;
  return (
    <article className={"card rv"} data-r="card">
      <div className="card__shot" style={{ backgroundImage: p.imageBlur ? `url(${p.imageBlur})` : undefined }}>
        {p.image && <img src={p.image} alt="" loading="lazy" decoding="async" />}
      </div>
      <div className="card__body">
        <div className="card__tags">
          {ON_REI.has(p.id) && <span className="tag tag--rei">{t.products.onRei}</span>}
          {AI.has(p.id) && <span className="tag">{t.products.ai}</span>}
        </div>
        <h3>{p.title.split(' — ')[0]}</h3>
        <p className="card__sub">{p.title.split(' — ')[1]}</p>
        <p>{t.products.blurbs[p.id]}</p>
        <div className="card__links">
          {p.linkUrl && <a className="pill pill--ink" href={p.linkUrl} target="_blank" rel="noreferrer">{t.products.open} ↗</a>}
          {p.demoUrl && <a className="pill" href={p.demoUrl} target="_blank" rel="noreferrer">{secondary} ↗</a>}
        </div>
      </div>
    </article>
  );
}

function Contact({ t, lang }: { t: Copy; lang: L }) {
  const [intent, setIntent] = useState<Intent>('hire');
  useEffect(() => { const asked = new URLSearchParams(location.search).get('intent'); if (asked) setIntent(asked as Intent); }, []);
  const [mailLang, setMailLang] = useState<MailLang>(lang);
  const [f, setF] = useState({ name: '', company: '', message: '' });
  const [copied, setCopied] = useState(false);
  useEffect(() => setMailLang(lang), [lang]);
  const field = (k: keyof typeof f) => ({ value: f[k], onChange: (e: { target: { value: string } }) => setF({ ...f, [k]: e.target.value }) });
  return (
    <div className="contact rv">
      <div className="intents" role="radiogroup">
        {(Object.keys(t.contact.intents) as Intent[]).map(k => (
          <button key={k} role="radio" aria-checked={intent === k} className={`intent${intent === k ? ' is-on' : ''}`} onClick={() => setIntent(k)}>
            <strong>{t.contact.intents[k][0]}</strong>
            <span>{t.contact.intents[k][1]}</span>
          </button>
        ))}
      </div>
      <form className="mailform" onSubmit={e => { e.preventDefault(); location.href = draftMail(intent, mailLang, f); }}>
        <label><span>{t.contact.name}</span><input {...field('name')} autoComplete="name" /></label>
        {intent !== 'hello' && <label><span>{t.contact.company}</span><input {...field('company')} autoComplete="organization" /></label>}
        <label className="wide"><span>{t.contact.message}</span><textarea rows={4} {...field('message')} /></label>
        <div className="mailform__foot wide">
          <div className="seg" role="radiogroup" aria-label={t.contact.mailLang}>
            <span>{t.contact.mailLang}</span>
            {(['en', 'tr', 'ja'] as MailLang[]).map(l => (
              <button type="button" key={l} role="radio" aria-checked={mailLang === l} className={mailLang === l ? 'is-on' : ''} onClick={() => setMailLang(l)}>
                {l === 'ja' ? '日本語' : l.toUpperCase()}
              </button>
            ))}
          </div>
          <button type="submit" className="pill pill--shu">{t.contact.send} →</button>
          <button type="button" className="pill" onClick={() => navigator.clipboard?.writeText(EMAIL).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1600); })}>
            {copied ? `✓ ${t.contact.copied}` : t.contact.copy}
          </button>
        </div>
      </form>
    </div>
  );
}

function Popover({ open, onClose, children, className }: { open: boolean; onClose: () => void; children: ReactNode; className: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    const click = (e: MouseEvent) => !ref.current?.parentElement?.contains(e.target as Node) && onClose();
    addEventListener('keydown', key); addEventListener('pointerdown', click);
    return () => { removeEventListener('keydown', key); removeEventListener('pointerdown', click); };
  }, [open, onClose]);
  return <div ref={ref} className={`${className}${open ? ' is-open' : ''}`} hidden={!open}>{children}</div>;
}

/** "Products" in the menu. A mouse over it opens a small panel with the apps, and a click
 *  goes to the section. A finger or a key opens the panel first. */
function Products({ t, own, here, toSection }: { t: Copy; own: Own; here: boolean; toSection: (e: ReactMouseEvent) => void }) {
  const [open, setOpen] = useState(false), wait = useRef(0), byMouse = useRef(false);
  const close = useCallback(() => setOpen(false), []);
  const hover = (on: boolean) => (e: ReactPointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    clearTimeout(wait.current);
    wait.current = window.setTimeout(() => setOpen(on), on ? 60 : 180);
  };
  useEffect(() => () => clearTimeout(wait.current), []);
  const go = (e: ReactMouseEvent) => { close(); toSection(e); };
  return (
    <div className="apps" onPointerEnter={hover(true)} onPointerLeave={hover(false)} onBlur={e => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) close(); }}>
      <a href="#products" aria-haspopup="true" aria-expanded={open} aria-current={here ? 'true' : undefined}
        onPointerDown={e => { byMouse.current = e.pointerType === 'mouse'; }}
        onClick={e => { if (byMouse.current) { byMouse.current = false; clearTimeout(wait.current); go(e); } else { e.preventDefault(); setOpen(o => !o); } }}>
        {t.nav.products}<svg className="apps__caret" viewBox="0 0 10 6" aria-hidden><path d="M1 1l4 4 4-4" /></svg>
      </a>
      <Popover open={open} onClose={close} className="apps__menu">
        {MENU.map(([id, icon], i) => {
          const p = byId(id), name = p.title.split(' — ')[0];
          const home = own[id], to = home ? { href: home } : { href: p.linkUrl, target: '_blank', rel: 'noreferrer' };
          return <a key={id} style={{ '--i': i } as CSSProperties} {...to} onClick={close}><img src={icon} alt="" /><strong>{name}</strong><span>{t.products.menu[id]}</span><i aria-hidden>{home ? '→' : '↗'}</i></a>;
        })}
        <a className="apps__all" style={{ '--i': MENU.length } as CSSProperties} href="#products" onClick={go}>{t.products.all} ↓</a>
      </Popover>
    </div>
  );
}

export default function Hanko({ start }: { start: PageLang }) {
  const [lang, text, setLang] = useLang(start);
  const here = useHere(), [chosen, toggleTheme] = useTheme(), theme = here ? chosen : 'light';
  const ja = lang === 'ja', t = COPY[text], own: Own = { boncuk: boncukUrl(lang, theme), hibi: hibiUrl(lang), kakei: kakeiUrl(lang) };
  // From the Japanese CV, a section link returns to the site and scrolls there.
  const toSection = (k: string) => (e: ReactMouseEvent) => {
    if (!ja) return;
    e.preventDefault(); setLang(text);
    setTimeout(() => document.getElementById(k)?.scrollIntoView(), 80);
  };
  const openJa = () => { setCvOpen(false); setLang('ja'); scrollTo({ top: 0 }); };
  const tow = useRef<HTMLButtonElement>(null);
  const [sealLang, setSealLang] = useState<SealLang>('EN');
  // Click: the outer ring snaps onto the seal, the seal shakes, then the card opens.
  const openSeal = () => {
    if (sealOpen) return setSealOpen(false);
    setSealLang(text === 'tr' ? 'TR' : 'EN');
    const b = seal.current!;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return setSealOpen(true);
    b.classList.remove('is-hit'); void b.offsetWidth; b.classList.add('is-hit');
    setTimeout(() => setSealOpen(true), 300);
    setTimeout(() => b.classList.remove('is-hit'), 760);
  };
  const back = useRef<SVGPathElement>(null), front = useRef<SVGPathElement>(null);
  const svgB = useRef<SVGSVGElement>(null), svgF = useRef<SVGSVGElement>(null), seal = useRef<HTMLButtonElement>(null);
  const [sealOpen, setSealOpen] = useState(false);
  const [cvOpen, setCvOpen] = useState(false);
  const [setOpen, setSetOpen] = useState(false);
  const setRef = useRef<HTMLDivElement>(null);
  // Phone settings: a tap anywhere else folds the items back in.
  useEffect(() => {
    if (!setOpen) return;
    const away = (e: PointerEvent) => { if (!setRef.current?.contains(e.target as Node) && !(e.target as Element).closest?.('.cv__menu')) setSetOpen(false); };
    addEventListener('pointerdown', away);
    return () => removeEventListener('pointerdown', away);
  }, [setOpen]);
  const [active, setActive] = useState('');

  useReveal(lang);
  useEffect(() => (ja ? undefined : startThread({ back: back.current!, front: front.current!, svgs: [svgB.current!, svgF.current!], seal: seal.current!, tow: tow.current })), [ja, text]);
  useEffect(() => {
    const ids = ['story', 'japan', 'products', 'contact']; // page order: the last one passed wins
    const on = () => { let cur = ''; for (const id of ids) { const el = document.getElementById(id); if (el && el.getBoundingClientRect().top < innerHeight * 0.4) cur = id; } setActive(cur); };
    on(); addEventListener('scroll', on, { passive: true });
    return () => removeEventListener('scroll', on);
  }, []);
  useEffect(() => {
    if (!sealOpen) return;
    const key = (e: KeyboardEvent) => e.key === 'Escape' && setSealOpen(false);
    addEventListener('keydown', key);
    return () => removeEventListener('keydown', key);
  }, [sealOpen]);

  // Back to top: shows once the hero is gone. On click the thread winds round
  // the button, then the page is pulled up and the thread reels in with it.
  useEffect(() => {
    const b = tow.current!;
    const on = () => b.classList.toggle('is-shown', scrollY > innerHeight * 0.9);
    on(); addEventListener('scroll', on, { passive: true });
    return () => removeEventListener('scroll', on);
  }, []);
  const toTop = () => {
    const b = tow.current!;
    if (b.dataset.tied) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return scrollTo({ top: 0 });
    b.dataset.tied = String(performance.now());
    let done = 0;
    const untie = () => { if (scrollY > 4) return; clearTimeout(done); removeEventListener('scroll', untie); delete b.dataset.tied; };
    setTimeout(() => {
      addEventListener('scroll', untie, { passive: true });
      done = window.setTimeout(() => { removeEventListener('scroll', untie); delete b.dataset.tied; }, 4000);
      scrollTo({ top: 0, behavior: 'smooth' });
    }, 520);
  };

  const fullStack = t.story.chapters;

  return (
    <div className={`hk${ja ? ' hk--ja' : ''}`}>
      <svg ref={svgB} className="thread thread--back" aria-hidden><path ref={back} /></svg>

      <header className="bar">
        <nav className="strip strip--nav" aria-label="Sections">
          <a className="logo" href="#top" onClick={toSection('top')} aria-label="Ramazan Doğan, top"><img src="/seal.svg" alt="" width="26" height="26" /></a>
          {(['story', 'japan'] as const).map(k => (
            <a key={k} href={`#${k}`} onClick={toSection(k)} aria-current={active === k ? 'true' : undefined}>{t.nav[k]}</a>
          ))}
          <Products t={t} own={own} here={active === 'products'} toSection={toSection('products')} />
          <a href="#contact" onClick={toSection('contact')} className="accent" aria-current={active === 'contact' ? 'true' : undefined}>{t.nav.contact}</a>
        </nav>
        {/* On phones this strip folds into one button; its items open round it in an arc. */}
        <div ref={setRef} className={`strip strip--set${setOpen ? ' is-open' : ''}`}>
          <button className="set-toggle" aria-expanded={setOpen} aria-label={t.settings} onClick={() => setSetOpen(o => !o)}>
            <svg viewBox="0 0 24 24" aria-hidden><path d="M4 7h10M18 7h2M4 17h4M12 17h8" /><circle cx="16" cy="7" r="2" /><circle cx="10" cy="17" r="2" /></svg>
          </button>
          <div className="langs" role="group" aria-label="Language">
            {(['en', 'tr', 'ja'] as PageLang[]).map((l, i) => (
              <button key={l} className="orb" style={{ '--i': i } as CSSProperties} aria-pressed={lang === l} onClick={() => { setSetOpen(false); if (l === 'ja') openJa(); else setLang(l); }} lang={l}>{l === 'ja' ? '日本語' : l.toUpperCase()}</button>
            ))}
          </div>
          <button className="theme orb" style={{ '--i': 3 } as CSSProperties} onClick={toggleTheme} aria-label={theme === 'dark' ? t.theme.light : t.theme.dark} title={theme === 'dark' ? t.theme.light : t.theme.dark}>
            {theme === 'dark' ? '☀' : '☾'}
          </button>
          <div className="cv orb" style={{ '--i': 4 } as CSSProperties}>
            <button className="pill pill--ink" aria-expanded={cvOpen} onClick={() => setCvOpen(o => !o)}>{t.cv.button}<span className="caret" aria-hidden> ▾</span></button>
            <Popover open={cvOpen} onClose={() => setCvOpen(false)} className="cv__menu">
              <a href={cvPdf} download="Ramazan_Dogan_Software_Engineer.pdf" onClick={() => setCvOpen(false)}>
                <strong>{t.cv.en} ↓</strong><span>{t.cv.enNote}</span>
              </a>
              <a href="?lang=ja" lang="ja" onClick={e => { e.preventDefault(); openJa(); }}>
                <strong>{t.cv.ja} →</strong><span>{t.cv.jaNote}</span>
              </a>
            </Popover>
          </div>
        </div>
      </header>

      <button ref={seal} className="seal" onClick={openSeal} aria-label="The seal: what the red thread means" aria-expanded={sealOpen}>
        <img src="/seal.svg" alt="" />
      </button>

      <main id="top">
        {ja ? <Rirekisho /> : (<>
        <section className="scene hero">
          <div className="beam beam--hero" aria-hidden />
          <p className="kicker rv">{t.hero.kicker}</p>
          <h1 className="rv">
            <span className="seal-start" data-r="seal-start" aria-hidden />
            <span data-r="hero-name">Ramazan Doğan</span>
          </h1>
          <p className="hero__title rv">
            <span data-r="hero-title">{t.hero.title}</span>
            <span className="hero__end" data-r="hero-end" aria-hidden />
          </p>
          <p className="lead rv">{t.hero.lead}</p>
          <p className="hint rv">{t.hero.hint}</p>
          <p className="scribble rv">
            {t.hero.scribble.struck.map((w, i) => (
              <Fragment key={w}>
                <s className="struck" style={{ '--d': `${1.1 + i * 0.7}s` } as CSSProperties}>
                  {w}
                  <svg viewBox="0 0 100 20" preserveAspectRatio="none" aria-hidden>
                    <path pathLength={1} d="M1 12 C 14 6, 26 15, 40 9 S 66 6, 78 12 S 92 8, 99 10 M 97 6 C 80 13, 60 5, 42 13 S 14 8, 3 14" />
                  </svg>
                </s>
                {', '}
              </Fragment>
            ))}
            <span className="scribble__rest">{t.hero.scribble.rest.replace(/\s*:\)$/, ' ')}<span className="smile">:)</span></span>
          </p>
        </section>

        <section className="scene impact">
          <h2 className="rv" data-r="impact-title">{t.impact.title}</h2>
          <p className="sub rv">{t.impact.sub}</p>
          <div className="stats">{t.impact.stats.map(s => <Stat key={s.label} item={s} lang={lang} />)}</div>
        </section>

        <section className="scene story" id="story">
          <h2 className="rv" data-r="story-title">{rich(t.story.title)}</h2>
          <p className="sub rv">{t.story.sub}</p>
          <div className="chapters">
            {fullStack.map(c => (
              <article key={c.when} className="chapter rv" data-r="chapter">
                {c.knot && <span className="knot-label" data-r="knot">{c.knot}</span>}
                <div className="chapter__meta"><time>{c.when}</time><span>{c.where}</span></div>
                <span className="chapter__dot" data-r="rail" />
                <div className="chapter__body">
                  <h3>{c.role}</h3>
                  <p>{c.body}</p>
                  {c.win && <p className="win">{rich(c.win)}</p>}
                  {c.items?.map(it => (
                    <div key={it.title} className={`item${it.beam ? ' item--beam' : ''}`}>
                      {it.beam && <div className="beam beam--spot" aria-hidden />}
                      <h4>{it.title}</h4>
                      <p>{it.body}</p>
                      <p className="win">{rich(it.win)}</p>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="scene move">
          <div className="beam beam--night" aria-hidden />
          <h2 className="rv">{t.move.title}</h2>
          <div className="move__row">
            <div className="place rv">
              <span className="place__dot" data-r="move-from" />
              <time>{t.move.from.when}</time>
              <strong>{t.move.from.where}</strong>
              <p>{t.move.from.text}</p>
            </div>
            <figure className="bow" data-r="bow">
              <svg viewBox="0 0 120 70" aria-hidden>
                <path d="M60 35 C40 8 12 10 14 30 C16 48 42 44 60 35 Z" />
                <path d="M60 35 C80 8 108 10 106 30 C104 48 78 44 60 35 Z" />
                <path className="tail" d="M58 37 L44 64 M62 37 L78 62" />
                <circle cx="60" cy="35" r="5.5" />
              </svg>
              <figcaption>{t.move.bow}</figcaption>
            </figure>
            <div className="place rv">
              <span className="place__dot" data-r="move-to" />
              <time>{t.move.to.when}</time>
              <strong>{t.move.to.where}</strong>
              <p>{t.move.to.text}</p>
            </div>
          </div>
        </section>

        <section className="scene japan" id="japan">
          <div className="beam beam--sun" aria-hidden />
          <p className="jp rv" lang="ja"><span data-r="jp">日本で、つくる。</span></p>
          <p className="gloss rv">{t.japan.gloss}</p>
          <p className="lead rv">{t.japan.body}</p>
        </section>

        <section className="scene products" id="products">
          <h2 className="rv" data-r="products-title">{rich(t.products.title)}</h2>
          <p className="sub rv">{t.products.sub}</p>
          <div className="grid">{MAIN.map(id => isLive(id) ? <Live key={id} id={id} t={t} own={own} /> : <Card key={id} p={byId(id)} t={t} />)}</div>
          <h3 className="more__title rv">{t.products.moreTitle}</h3>
          <ul className="more rv">
            {MORE.map(id => {
              const p = byId(id), name = p.title.split(' — ')[0];
              return (
                <li key={id}>
                  {p.linkUrl ? <a href={p.linkUrl} target="_blank" rel="noreferrer">{name} ↗</a> : <span>{name}</span>}
                  <em>{t.products.more[id]}</em>
                </li>
              );
            })}
          </ul>
        </section>

        <section className="scene skills">
          <h2 className="rv">{t.skills.title}</h2>
          <dl className="rv" data-r="skills">
            {t.skills.groups.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
          </dl>
        </section>

        <section className="scene langs-scene">
          <h2 className="rv">{t.langs.title}</h2>
          <p className="sub rv">{t.langs.sub}</p>
          <ul className="langlist">
            {t.langs.items.map(l => (
              <li key={l.name} className="rv">
                <span className="langlist__name ring" data-r="lang" data-turns={l.turns} lang={l.name === '日本語' ? 'ja' : l.name === 'Türkçe' ? 'tr' : 'en'}>{l.name}</span>
                <span className="langlist__level">{l.level}</span>
                <span className="langlist__note">{l.note}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="scene contact-scene" id="contact">
          <h2 className="rv big" data-r="contact-title">{rich(t.contact.title)}<span className="end" data-r="end" aria-hidden /></h2>
          <p className="sub rv">{t.contact.sub}</p>
          <Contact t={t} lang={lang} />
        </section>
        </>)}
      </main>

      <footer className="foot">
        <span>Ramazan Doğan · Tokyo · 2026</span>
        <span>{t.footer}</span>
      </footer>

      <svg ref={svgF} className="thread thread--front" aria-hidden><path ref={front} /></svg>

      {sealOpen && (
        <div className="sealcard" role="dialog" aria-label={SEAL.title}>
          <button className="sealcard__x" onClick={() => setSealOpen(false)} aria-label={t.close}>×</button>
          <p className="sealcard__kana" lang="ja">{SEAL.kana}</p>
          <p className="sealcard__latin">{SEAL.latin}</p>
          <p className="sealcard__title">{SEAL.title}</p>
          <div className="sealcard__tabs" role="group" aria-label="Language">
            {SEAL.lines.map(l => (
              <button key={l.lang} aria-pressed={sealLang === l.lang} onClick={() => setSealLang(l.lang)} lang={l.lang.toLowerCase()}>{SEAL_TABS[l.lang]}</button>
            ))}
          </div>
          {SEAL.lines.filter(l => l.lang === sealLang).map(l => (
            <p key={l.lang} className="sealcard__line" lang={l.lang.toLowerCase()}>{l.text}</p>
          ))}
        </div>
      )}

      <button ref={tow} className="totop" onClick={toTop} aria-label={t.top} title={t.top}>
        <svg className="wind" viewBox="0 0 60 60" aria-hidden><circle cx="30" cy="30" r="29" pathLength={1} /></svg>
        <svg className="arrow" viewBox="0 0 24 24" aria-hidden><path d="M12 19V5M5 12l7-7 7 7" /></svg>
      </button>
    </div>
  );
}
