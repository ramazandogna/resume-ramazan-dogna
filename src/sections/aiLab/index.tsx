import { useEffect, useRef, useState } from 'react';
import Project from '../../components/layouts/Project';
import { useContent } from '../../data/content';
import { useUi } from '../../i18n/ui';

// Must match the closing animations in global.css (.ai-modal.is-closing).
const CLOSE_MS = 820;

type Phase = 'closed' | 'open' | 'closing';

// The CV stays a CV: the AI product work sits behind one dark card. Opening it
// "turns the lights off" — the page fades to black, then the room opens in a
// native modal <dialog> (focus trap and inert background come for free).
// Closing plays it backwards: the room fades first, then the lights come back.
export default function AiLab() {
  const ui = useUi();
  const { aiProjects } = useContent();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [phase, setPhase] = useState<Phase>('closed');
  const open = phase !== 'closed';

  const requestClose = () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setPhase((p) => (p === 'open' ? (reduced ? 'closed' : 'closing') : p));
  };

  useEffect(() => {
    if (phase !== 'closing') return;
    const timer = window.setTimeout(() => setPhase('closed'), CLOSE_MS);
    return () => window.clearTimeout(timer);
  }, [phase]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      dialog.scrollTop = 0;
    }
    if (!open && dialog.open) dialog.close();
    document.documentElement.classList.toggle('lights-off', open);
    return () => document.documentElement.classList.remove('lights-off');
  }, [open]);

  return (
    <section id="ai-product" className="ai-lab" data-reveal>
      <button
        type="button"
        className="ai-lab__toggle"
        aria-haspopup="dialog"
        onClick={() => setPhase('open')}
      >
        <span className="ai-lab__eyebrow">
          <span className="ai-lab__moon" aria-hidden="true" />
          {ui.lab.eyebrow}
          <span className="ai-lab__count">{aiProjects.length}</span>
        </span>
        <span className="ai-lab__title">{ui.lab.title}</span>
        <span className="ai-lab__teaser">{ui.lab.teaser}</span>
        <span className="ai-lab__cta">
          <span className="ai-lab__cta-dot" aria-hidden="true" />
          {ui.lab.open}
          <span className="ai-lab__arrow" aria-hidden="true">
            →
          </span>
        </span>
      </button>

      <dialog
        ref={dialogRef}
        className={`ai-modal${phase === 'closing' ? ' is-closing' : ''}`}
        aria-labelledby="ai-modal-title"
        onCancel={(e) => {
          e.preventDefault(); // Esc: animate out instead of vanishing
          requestClose();
        }}
        onClose={() => setPhase('closed')}
        onClick={(e) => e.target === e.currentTarget && requestClose()}
      >
        {open && (
          <div className="ai-modal__inner">
            <header className="ai-modal__head">
              <span className="ai-lab__eyebrow">
                <span className="ai-lab__moon" aria-hidden="true" />
                {ui.lab.eyebrow}
              </span>
              <h2 id="ai-modal-title" className="ai-lab__title">
                {ui.lab.title}
              </h2>
              <button type="button" className="ai-modal__close" onClick={requestClose}>
                {ui.lab.close}
              </button>
            </header>
            <p className="ai-lab__intro">{ui.lab.intro}</p>
            <div className="ai-lab__panel hover-container flex flex-col gap-8">
              {aiProjects.map((project, i) => (
                <div
                  key={project.id}
                  className="ai-modal__item hover-wrapper text-justify"
                  style={{ '--i': i } as React.CSSProperties}
                >
                  <Project project={project} />
                </div>
              ))}
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
