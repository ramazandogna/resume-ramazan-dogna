import { useEffect, useMemo, useRef, useState } from 'react';
import { useContent } from '../../../data/content';
import { useUi } from '../../../i18n/ui';

type Item = { id: string; label: string; level: 1 | 2; parent?: string };

const SPARK = (
  <svg className="toc__spark" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 2l1.9 6.1L20 10l-6.1 1.9L12 18l-1.9-6.1L4 10l6.1-1.9z" />
    <path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z" />
  </svg>
);

// Sub-items sit inside their parent section, so the active item is the
// deepest one under the reading line.
function pickActive(items: Item[]): string {
  const doc = document.documentElement;
  // At the very bottom the last short sections never reach the reading line;
  // the last top-level section whose heading is on screen wins instead.
  if (window.innerHeight + window.scrollY >= doc.scrollHeight - 4) {
    let last = items[0].id;
    for (const item of items) {
      const top = document.getElementById(item.id)?.getBoundingClientRect().top;
      if (item.level === 1 && top !== undefined && top < window.innerHeight * 0.85) last = item.id;
    }
    return last;
  }
  const line = window.innerHeight * 0.35;
  let passed = items[0].id;
  let containing: string | null = null;
  for (const item of items) {
    const rect = document.getElementById(item.id)?.getBoundingClientRect();
    if (!rect || rect.top > line) continue;
    passed = item.id;
    if (rect.bottom > line) containing = item.id;
  }
  return containing ?? passed;
}

/** Notion-style contents: a rail of short lines beside the page that opens
 *  into a titled card on hover. On screens without room for the card, the
 *  same card opens from a small button instead, so it never covers the CV. */
export default function SectionNav() {
  const ui = useUi();
  const { education, experience } = useContent();
  const [active, setActive] = useState('about');
  const [menuOpen, setMenuOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const lockRef = useRef(false);

  const items = useMemo<Item[]>(
    () => [
      { id: 'about', label: ui.about, level: 1 },
      { id: 'work', label: ui.work, level: 1 },
      // Same order and ids as the timeline in sections/workExperiences.
      ...[...experience].reverse().map((e, i) => ({
        id: `work-${i}`,
        label: `${e.title.replace(/^Frontend Developer/, 'Frontend')} · ${e.company.split(' — ')[0]}`,
        level: 2 as const,
        parent: 'work'
      })),
      { id: 'projects', label: ui.projects, level: 1 },
      { id: 'ai-product', label: ui.lab.nav, level: 2, parent: 'projects' },
      { id: 'skills', label: ui.skills, level: 1 },
      { id: 'education', label: education.title, level: 1 }
    ],
    [ui, education.title, experience]
  );

  const parentOfActive = items.find((i) => i.id === active)?.parent;

  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        // While a menu jump is scrolling, keep the clicked item lit.
        if (!lockRef.current) setActive(pickActive(items));
      });
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [items]);

  useEffect(() => {
    if (!menuOpen) return;
    const onDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setMenuOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false);
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  const jumpTo = (id: string) => {
    setActive(id);
    lockRef.current = true;
    // The clicked item stays lit until the visitor scrolls on their own.
    const userEvents = ['wheel', 'touchstart', 'keydown', 'pointerdown'] as const;
    const release = () => {
      lockRef.current = false;
      userEvents.forEach((type) => window.removeEventListener(type, release));
    };
    window.setTimeout(() =>
      userEvents.forEach((type) => window.addEventListener(type, release, { passive: true }))
    );
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const state = (item: Item) =>
    item.id === active ? ' is-active' : item.id === parentOfActive ? ' is-parent' : '';

  return (
    <div ref={rootRef}>
      <button
        type="button"
        className="toc-fab"
        aria-expanded={menuOpen}
        aria-controls="toc"
        onClick={() => setMenuOpen((o) => !o)}
      >
        <svg className="toc-fab__icon" viewBox="0 0 24 24" aria-hidden="true">
          <path d={menuOpen ? 'M6 6l12 12M18 6L6 18' : 'M4 7h16M8 12h12M8 17h12'} />
        </svg>
        <span className="toc-fab__label">{ui.sections}</span>
      </button>

      <nav id="toc" className={`toc${menuOpen ? ' is-open' : ''}`} aria-label={ui.sections}>
        <div className="toc__rail" aria-hidden="true">
          {items.map((item) => (
            <span
              key={item.id}
              className={`toc__tick toc__tick--l${item.level} toc__tick--${item.id}${state(item)}`}
            />
          ))}
        </div>

        <div className="toc__card">
          <p className="toc__title">{ui.sections}</p>
          <ul>
            {items.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`toc__item toc__item--l${item.level} toc__item--${item.id}${state(item)}`}
                  aria-current={item.id === active ? 'true' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    setMenuOpen(false);
                    jumpTo(item.id);
                  }}
                >
                  {item.id === 'ai-product' && SPARK}
                  <span className="toc__label">{item.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </div>
  );
}
