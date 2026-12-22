import { useEffect, useRef, useState } from 'react';

// Prototype of the "hanko + red thread" concept.
// One red thread runs through every [data-knot] on the page. It draws itself
// as you scroll and a small seal rides its tip, catching up with a spring.
// Cards marked [data-stamp] get stamped once when they come into view.

const IMPACT = [
  { n: 510, suffix: '+', label: 'enterprise customers on the platform I worked on', more: 'Efilli is Turkey’s leading consent management platform, running on 3,000+ domains.' },
  { n: 3, suffix: '', label: 'customers bought my product while it was in closed beta', more: 'The Accessibility Platform: my prototype, my backend, my deployment.' },
  { n: 100, prefix: '~', suffix: '', label: 'consent banners built for corporate websites', more: 'Many of Turkey’s top 100 companies still use these designs.' },
  { n: 1000, suffix: '+', label: 'AI-verified cookie records in production', more: 'Crawled with Puppeteer and Redis, checked by AI APIs before being stored.' },
  { n: 2, suffix: 'M+', label: 'visitors on a blog I wrote as a hobby', more: '60 articles, top 5 on Google for most target keywords.' }
];

const LADDER = [
  { when: 'Jul 2023', role: 'Intern · Smartmole’s', win: 'Built the corporate website. Still in use.' },
  { when: 'Aug 2023', role: 'Intern · Efilli', win: 'A Chrome extension that collected cookies for 1.5 years in production.' },
  { when: 'Oct 2023', role: 'Frontend · Efilli', win: 'Offered a job. ~100 banner interfaces for big brands.' },
  { when: 'Feb 2024', role: 'Full-Stack · Efilli', win: 'Took a product from 0 to 1 and sold it in beta.' },
  { when: 'Mar 2026', role: 'Tokyo', win: 'Asked to stay. Moved to Japan to build my career here.' }
];

const APPS = ['Kakehashi', 'Hibi', 'Kakei', 'Rirekisho Maker'];

const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

function useCount(target: number, run: boolean) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!run) return;
    if (reduced()) return setV(target);
    let raf = 0;
    const t0 = performance.now();
    const step = (t: number) => {
      const k = Math.min(1, (t - t0) / 900);
      setV(Math.round(target * (1 - (1 - k) ** 3)));
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, run]);
  return v;
}

function Stat({ item }: { item: (typeof IMPACT)[number] }) {
  const ref = useRef<HTMLButtonElement>(null);
  const [seen, setSeen] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setSeen(true), { threshold: 0.6 });
    io.observe(ref.current!);
    return () => io.disconnect();
  }, []);
  const v = useCount(item.n, seen);
  return (
    <button ref={ref} className={`stat${seen ? ' is-stamped' : ''}${open ? ' is-open' : ''}`} onClick={() => setOpen(o => !o)} aria-expanded={open}>
      <span className="stat__mark" aria-hidden>済</span>
      <span className="stat__n">{item.prefix}{v.toLocaleString('en-US')}{item.suffix}</span>
      <span className="stat__label">{item.label}</span>
      <span className="stat__more">{item.more}</span>
    </button>
  );
}

export default function Hanko() {
  const pathRef = useRef<SVGPathElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const sealRef = useRef<HTMLButtonElement>(null);
  const [kana, setKana] = useState(false);

  useEffect(() => {
    const path = pathRef.current!, svg = svgRef.current!, seal = sealRef.current!;
    let pts: { x: number; y: number; s: number }[] = [];
    let total = 0, s = 0, vel = 0, raf = 0, last = 0;
    let knots: { el: Element; s: number }[] = [];

    // Build one smooth path through the knots' real positions.
    const build = () => {
      const els = [...document.querySelectorAll('[data-knot]')];
      const p = els.map(el => {
        const r = el.getBoundingClientRect();
        return { x: r.left + r.width / 2 + scrollX, y: r.top + r.height / 2 + scrollY };
      });
      svg.setAttribute('height', String(document.documentElement.scrollHeight));
      let d = `M${p[0].x},${p[0].y}`;
      for (let i = 1; i < p.length; i++) {
        const a = p[i - 1], b = p[i], my = (b.y - a.y) * 0.5;
        d += ` C${a.x},${a.y + my} ${b.x},${b.y - my} ${b.x},${b.y}`;
      }
      path.setAttribute('d', d);
      total = path.getTotalLength();
      pts = [];
      for (let l = 0; l <= total; l += 4) { const q = path.getPointAtLength(l); pts.push({ x: q.x, y: q.y, s: l }); }
      knots = els.map((el, i) => ({ el, s: i === 0 ? 0 : pts.reduce((best, q) => (Math.hypot(q.x - p[i].x, q.y - p[i].y) < Math.hypot(best.x - p[i].x, best.y - p[i].y) ? q : best)).s }));
      path.style.strokeDasharray = `${total} ${total}`;
    };

    // Scroll -> length: the first point (by running max of y) below the reading line.
    const target = () => {
      if (reduced()) return total;
      const line = scrollY + innerHeight * 0.55;
      let maxY = -Infinity;
      for (const q of pts) { maxY = Math.max(maxY, q.y); if (maxY >= line) return q.s; }
      return total;
    };

    const frame = (t: number) => {
      raf = 0;
      const dt = last ? Math.min(0.034, (t - last) / 1000) : 0.016; last = t;
      const goal = target(), w = 9;
      if (reduced()) { s = goal; vel = 0; }
      else { vel += (w * w * (goal - s) - 2 * w * vel) * dt; s += vel * dt; }
      const settled = Math.abs(goal - s) < 0.3 && Math.abs(vel) < 2;
      if (settled) { s = goal; vel = 0; }
      path.style.strokeDashoffset = String(total - s);
      const q = path.getPointAtLength(Math.max(0, s)), q2 = path.getPointAtLength(Math.min(total, s + 2));
      const tilt = Math.max(-18, Math.min(18, Math.atan2(q2.x - q.x, q2.y - q.y) * -20));
      seal.style.transform = `translate3d(${q.x}px, ${q.y}px, 0) translate(-50%, -50%) rotate(${tilt}deg)`;
      for (const k of knots) k.el.classList.toggle('is-passed', s >= k.s - 2);
      if (!settled) raf = requestAnimationFrame(frame); else last = 0;
    };
    const wake = () => { if (!raf) raf = requestAnimationFrame(frame); };

    build(); wake();
    const ro = new ResizeObserver(() => { build(); wake(); });
    ro.observe(document.body);
    addEventListener('scroll', wake, { passive: true });
    return () => { ro.disconnect(); removeEventListener('scroll', wake); cancelAnimationFrame(raf); };
  }, []);

  return (
    <div className="hk">
      <svg ref={svgRef} className="hk-thread" width="100%" aria-hidden>
        <path ref={pathRef} />
      </svg>
      <button ref={sealRef} className={`hk-seal${kana ? ' is-kana' : ''}`} onClick={() => setKana(k => !k)} aria-label="Seal: show my name in katakana">
        <span className="hk-seal__ink">{kana ? 'ラマザン' : 'R'}</span>
      </button>

      <section className="scene hero">
        <p className="eyebrow">Full-Stack Software Engineer · Tokyo</p>
        <h1>
          Ramazan Doğan<span className="hero__knot" data-knot />
        </h1>
        <p className="lead">I take products from a first idea to real users, and I like to count what happened after.</p>
        <p className="hint">Scroll. The seal follows the thread.</p>
      </section>

      <section className="scene impact">
        <h2 data-knot>What happened</h2>
        <div className="stats">{IMPACT.map(i => <Stat key={i.label} item={i} />)}</div>
        <p className="hint">Tap a number for the story behind it.</p>
      </section>

      <section className="scene ladder">
        <h2>Intern to owner, in under three years</h2>
        <ol>
          {LADDER.map((l, i) => (
            <li key={l.when} className={i % 2 ? 'r' : 'l'}>
              <span className="knot" data-knot />
              <time>{l.when}</time>
              <strong>{l.role}</strong>
              <p>{l.win}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="scene tree">
        <h2>One foundation, four products</h2>
        <div className="tree__apps">{APPS.map(a => <span key={a} className="leaf">{a}</span>)}</div>
        <div className="tree__root" data-knot>
          <strong>REI-KIT</strong>
          <span>my open-source Vue design system on npm</span>
        </div>
      </section>

      <section className="scene japan">
        <p className="jp" data-knot>日本で、つくる。</p>
        <p className="lead">Studying Japanese at ISI in Tokyo, building products for people who live here.</p>
      </section>
    </div>
  );
}
