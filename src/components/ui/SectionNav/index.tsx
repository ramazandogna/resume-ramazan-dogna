import { useEffect, useRef, useState } from 'react';
import { useContent } from '../../../data/content';
import { useUi } from '../../../i18n/ui';

// Section ids in page order. #ai-product sits inside #projects, so the active
// item is the deepest section under the reading line (see pickActive).
const IDS = ['about', 'work', 'projects', 'ai-product', 'skills', 'education'] as const;
type Id = (typeof IDS)[number];

function pickActive(): Id {
  // At the very bottom the last short sections can never reach the reading
  // line, so the last section whose heading is on screen wins instead.
  const doc = document.documentElement;
  if (window.innerHeight + window.scrollY >= doc.scrollHeight - 4) {
    let last: Id = IDS[0];
    for (const id of IDS) {
      const top = document.getElementById(id)?.getBoundingClientRect().top;
      if (id !== 'ai-product' && top !== undefined && top < window.innerHeight * 0.85) last = id;
    }
    return last;
  }
  const line = window.innerHeight * 0.35;
  let passed: Id = IDS[0];
  let containing: Id | null = null;
  for (const id of IDS) {
    const rect = document.getElementById(id)?.getBoundingClientRect();
    if (!rect || rect.top > line) continue;
    passed = id;
    if (rect.bottom > line) containing = id;
  }
  return containing ?? passed;
}

/** Notion-style floating contents: quiet lines in the left gutter that open
 *  into labels on hover; the current section takes its own colour. */
export default function SectionNav() {
  const ui = useUi();
  const { education } = useContent();
  const [active, setActive] = useState<Id>('about');
  // Below the wide-screen breakpoint the same list opens from a small button.
  const [menuOpen, setMenuOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const lockRef = useRef(false);

  const jumpTo = (id: Id) => {
    setActive(id);
    lockRef.current = true;
    // The clicked section stays lit until the visitor scrolls on their own —
    // otherwise a short section near the end would hand over to its neighbour
    // as soon as the smooth scroll settles.
    const userEvents = ['wheel', 'touchstart', 'keydown', 'pointerdown'] as const;
    const release = () => {
      lockRef.current = false;
      userEvents.forEach((type) => window.removeEventListener(type, release));
    };
    // Registered after this click finishes, so the click itself doesn't count.
    window.setTimeout(() =>
      userEvents.forEach((type) => window.addEventListener(type, release, { passive: true }))
    );
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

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

  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        // While a menu jump is scrolling, keep the clicked section lit.
        if (!lockRef.current) setActive(pickActive());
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
  }, []);

  const labels: Record<Id, string> = {
    about: ui.about,
    work: ui.work,
    projects: ui.projects,
    'ai-product': ui.lab.nav,
    skills: ui.skills,
    education: education.title
  };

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
          <path d={menuOpen ? 'M6 6l12 12M18 6L6 18' : 'M4 7h16M4 12h10M4 17h13'} />
        </svg>
        <span className="toc-fab__label">{ui.sections}</span>
      </button>
      <nav id="toc" className={`toc${menuOpen ? ' is-open' : ''}`} aria-label={ui.sections}>
        <ul>
          {IDS.map((id) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className={`toc__item toc__item--${id}${id === 'ai-product' ? ' toc__item--sub' : ''}${
                  id === 'projects' && active === 'ai-product' ? ' is-parent' : ''
                }`}
                aria-current={active === id ? 'true' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  setMenuOpen(false);
                  jumpTo(id);
                }}
              >
                <span className="toc__line" aria-hidden="true" />
                <span className="toc__label">
                  {id === 'ai-product' && (
                    <svg className="toc__spark" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 2l1.9 6.1L20 10l-6.1 1.9L12 18l-1.9-6.1L4 10l6.1-1.9z" />
                      <path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z" />
                    </svg>
                  )}
                  {labels[id]}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
