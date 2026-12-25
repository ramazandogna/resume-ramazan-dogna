import { useEffect, useRef } from 'react';

const CORD = 230; // from the top of the page to the hole of the bead
const NEAR = 420; // the eye follows a pointer inside this distance

// The bead on its cord: a pendulum with a spring along the cord. The eye looks
// at the pointer. It draws only while something moves.
export default function Bead({ label }: { label: string }) {
  const root = useRef<HTMLDivElement>(null), cord = useRef<SVGPathElement>(null), glass = useRef<SVGSVGElement>(null), eye = useRef<SVGGElement>(null);
  useEffect(() => {
    const el = root.current!, svg = glass.current!;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let x = 0, y = CORD, vx = still ? 0 : 150, vy = 0, frame = 0, last = 0, held: { x: number; y: number } | null = null;
    const place = () => {
      const angle = Math.atan2(-x, y);
      svg.style.transform = `translate(${x}px, ${y}px) rotate(${angle}rad)`;
      // A slack cord bends, a tight one is straight.
      const slack = Math.max(0, CORD - Math.hypot(x, y)) * 0.6;
      cord.current!.setAttribute('d', `M0 -40 Q ${x / 2 + slack} ${y / 2} ${x} ${y + 4}`);
    };
    const step = (now: number) => {
      const dt = Math.min(0.03, (now - last) / 1000); last = now;
      if (held) { vx = (held.x - x) / dt * 0.25; vy = (held.y - y) / dt * 0.25; x = held.x; y = held.y; }
      else {
        const length = Math.hypot(x, y) || 1, pull = Math.max(0, length - CORD) * 160;
        vx += (-x / length * pull - vx * 0.9) * dt;
        vy += (1500 - y / length * pull - vy * (length > CORD ? 5 : 0.9)) * dt;
        x += vx * dt; y += vy * dt;
      }
      place();
      const rest = !held && Math.abs(vx) + Math.abs(vy) < 1.5 && Math.abs(x) < 0.6;
      frame = rest ? 0 : requestAnimationFrame(step);
    };
    const wake = () => { if (!frame) { last = performance.now(); frame = requestAnimationFrame(step); } };
    const local = (e: PointerEvent) => { const r = el.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
    const reach = (p: { x: number; y: number }) => { const l = Math.hypot(p.x, p.y), k = Math.min(1, (CORD + 90) / l); return { x: p.x * k, y: Math.max(20, p.y * k) }; };
    let grip = { x: 0, y: 0 };
    const down = (e: PointerEvent) => { const p = local(e); grip = { x: p.x - x, y: p.y - y }; held = { x, y }; svg.setPointerCapture(e.pointerId); wake(); };
    const move = (e: PointerEvent) => {
      const p = local(e);
      if (held) { held = reach({ x: p.x - grip.x, y: p.y - grip.y }); return; }
      const dx = p.x - x, dy = p.y - y - 50, far = Math.hypot(dx, dy), k = far < NEAR ? Math.min(6, far / 14) / (far || 1) : 0;
      eye.current!.style.translate = `${dx * k}px ${dy * k}px`;
    };
    const up = () => { held = null; };
    place();
    if (!still) wake();
    svg.addEventListener('pointerdown', down);
    addEventListener('pointermove', move, { passive: true });
    svg.addEventListener('pointerup', up);
    svg.addEventListener('pointercancel', up);
    return () => {
      cancelAnimationFrame(frame);
      svg.removeEventListener('pointerdown', down);
      removeEventListener('pointermove', move);
      svg.removeEventListener('pointerup', up);
      svg.removeEventListener('pointercancel', up);
    };
  }, []);
  return (
    <div ref={root} className="hang">
      <svg className="hang__cord" aria-hidden><path ref={cord} /></svg>
      <svg ref={glass} className="hang__bead" viewBox="4 -8 92 106" role="img" aria-label={label}>
        <defs>
          <radialGradient id="bg" cx=".36" cy=".27" r=".86"><stop stopColor="#3c69ea" /><stop offset=".42" stopColor="#1238b8" /><stop offset="1" stopColor="#071c70" /></radialGradient>
          <radialGradient id="bw" cx=".4" cy=".3" r=".9"><stop offset=".5" stopColor="#fff" /><stop offset="1" stopColor="#cfdcf2" /></radialGradient>
        </defs>
        <path d="M49 8C71 6 92 24 93.500 50C95 76 76 95.500 51 96C25 96.500 6 78 6.500 53C7 28 26 10 49 8z" fill="url(#bg)" />
        <path d="M12 62C16 82 32 92.500 51 92.500C70 92 85 80 89.500 62C82 78 68 86 51 86.500C33 87 19 78 12 62z" fill="#5f90ff" opacity=".5" />
        <ellipse cx="49.500" cy="19" rx="6" ry="4.700" fill="#030b35" />
        <path d="M53 33C68 32.500 78 43 77.500 57C77 71 66 80.500 52 80C38 79.500 28 70 28.500 56C29 43 39 33.500 53 33z" fill="url(#bw)" />
        <g ref={eye} className="hang__eye">
          <path d="M54 42C63.500 42 69.500 49 69 57.500C68.500 66 62 72 53.500 71.500C45 71 39 65 39.500 56.500C40 48 46 42 54 42z" fill="#4aa9e4" />
          <path d="M54.500 49.500C59.500 49.500 62.500 53 62.200 57.500C62 62 58.500 65 54 64.800C49.500 64.500 46.500 61 46.800 56.800C47 52.500 50 49.500 54.500 49.500z" fill="#070a14" />
        </g>
        <path d="M17 45C19 31 27 22 37 18" fill="none" stroke="#fff" strokeWidth="4.500" strokeLinecap="round" opacity=".82" />
        <circle cx="15.800" cy="54" r="2.200" fill="#fff" opacity=".7" />
        <path d="M50 1Q41 8 46.500 19M50 1Q58 8 52.500 19" fill="none" stroke="#8e1c13" strokeWidth="7" strokeLinecap="round" />
        <path d="M50 1Q41 8 46.500 19M50 1Q58 8 52.500 19" fill="none" stroke="#d8432f" strokeWidth="4" strokeDasharray="3.500 2" />
        <ellipse cx="50" cy="0" rx="7.500" ry="6" fill="#c8342a" />
      </svg>
    </div>
  );
}
