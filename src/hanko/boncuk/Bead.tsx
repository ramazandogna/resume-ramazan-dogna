import { useEffect, useRef } from 'react';
import { play } from './sound';

const SIZE = 230; // the drawing, before it is scaled
const NAIL = 400; // the cord is held this far above the screen, so the bead can leave it
const HOLE = 20; // from its top to the hole that the cord goes through

type Spot = { x: number; length: number; size: number };
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const soft = (k: number) => { const t = Math.max(0, Math.min(1, k)); return t * t * (3 - 2 * t); };

/** Where the bead belongs now. It rests in a `[data-dock]` that is in sight. Between
 *  them it hangs in the right margin, on a cord that grows with every screen. */
function goal(): Spot {
  const w = document.documentElement.clientWidth, h = innerHeight, y = scrollY, end = document.documentElement.scrollHeight - h || 1;
  const wide = w >= 1180;
  let spot: Spot = wide ? { x: w - Math.max(58, (w - 1060) / 4), length: h * mix(.5, .78, y / end), size: 92 } : { x: w - 40, length: -170, size: 60 };
  document.querySelectorAll<HTMLElement>('[data-dock]').forEach(dock => {
    const r = dock.getBoundingClientRect(), size = r.width, first = dock.dataset.dock === 'first';
    const middle = r.top + r.height / 2 + (first && wide ? y * 1.35 : 0);
    const near = first ? 1 - y / (h * (wide ? .8 : .45)) : 1.4 - Math.abs(r.top + r.height / 2 - h * .5) / (h * .42);
    const k = soft(near);
    if (k > 0) spot = { x: mix(spot.x, r.left + size / 2, k), length: mix(spot.length, middle - size * .53, k), size: mix(spot.size, size, k) };
  });
  return spot;
}

/** The bead on its cord: a weight on a spring that follows the reader down the page. The
 *  eye looks at the pointer, wherever it is. It draws only while something moves. */
export default function Bead({ label }: { label: string }) {
  const cord = useRef<SVGGElement>(null), glass = useRef<SVGSVGElement>(null), eye = useRef<SVGGElement>(null);
  useEffect(() => {
    const svg = glass.current!, lines = [...cord.current!.children] as SVGPathElement[];
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const now = goal();
    let x = now.x, y = still ? now.length : -140, vx = still ? 0 : 130, vy = 0, frame = 0, last = 0, held: { x: number; y: number } | null = null;
    let look = { x: innerWidth * .3, y: innerHeight * .5 }, before = scrollY;
    const place = () => {
      const angle = Math.atan2(now.x - x, y + NAIL) * 1.3, k = now.size / SIZE;
      svg.style.transform = `translate(${x}px, ${y}px) rotate(${angle}rad) scale(${k})`;
      const slack = Math.max(0, now.length + NAIL - Math.hypot(x - now.x, y + NAIL)) * .5;
      const path = `M${now.x + (x - now.x) * (NAIL - 40) / (NAIL + Math.max(y, 0))} -40 Q ${(x + now.x) / 2 + slack} ${y / 2} ${x} ${y + 3}`, w = 2.2 + k * 3.4;
      lines.forEach((line, i) => { line.setAttribute('d', path); line.style.strokeWidth = `${i ? w * .62 : w}`; });
      const dx = look.x - x, dy = look.y - y - now.size * .5, far = Math.hypot(dx, dy) || 1, reach = Math.min(svg.classList.contains('is-happy') ? 2.6 : 6.5, far / 16) / far;
      eye.current!.style.translate = `${dx * reach}px ${dy * reach}px`;
    };
    const step = (time: number) => {
      const dt = Math.min(.03, (time - last) / 1000), to = goal(), ease = 1 - Math.exp(-dt * 7); last = time;
      const went = now.x;
      now.x = mix(now.x, to.x, ease);
      // The hand that holds the cord takes most of the way, or a jump would throw the bead.
      if (!held) x += (now.x - went) * .75;
      now.length = mix(now.length, to.length, ease); now.size = mix(now.size, to.size, ease);
      if (held) { vx = (held.x - x) / dt * .25; vy = (held.y - y) / dt * .25; x = held.x; y = held.y; }
      else {
        const dx = x - now.x, down = y + NAIL, length = Math.hypot(dx, down) || 1, reach = now.length + NAIL, pull = Math.max(0, length - reach) * 190;
        vx += (-dx / length * pull - vx * 1.9) * dt;
        vy += (1500 - down / length * pull - vy * (length > reach ? 7 : 1)) * dt;
        x += vx * dt; y += vy * dt;
        // It knocks on the sides of the window, as it does on the sides of the screen.
        const side = now.size * .45, most = document.documentElement.clientWidth - side;
        if ((x < side && vx < 0) || (x > most && vx > 0 && now.x < most)) {
          if (Math.abs(vx) > 240) play('carp', Math.min(.7, Math.abs(vx) / 1900));
          x = Math.max(side, Math.min(most, x)); vx *= -.45;
        }
      }
      place();
      const there = Math.abs(to.x - now.x) + Math.abs(to.length - now.length) + Math.abs(to.size - now.size) < .4;
      frame = !held && there && Math.abs(vx) + Math.abs(vy) < 1.5 && Math.abs(x - now.x) < .6 ? 0 : requestAnimationFrame(step);
    };
    const wake = () => {
      if (still) { Object.assign(now, goal()); x = now.x; y = now.length; place(); return; }
      if (!frame) { last = performance.now(); frame = requestAnimationFrame(step); }
    };
    /** It is happy when the pointer comes near. The app does the same. */
    const cheer = () => {
      const happy = !held && Math.hypot(look.x - x, look.y - y - now.size * .5) < now.size * .85;
      if (svg.classList.contains('is-happy') === happy) return;
      svg.classList.toggle('is-happy', happy);
      if (happy) { vy -= 240; wake(); }
    };
    let grip = { x: 0, y: 0 };
    const down = (e: PointerEvent) => { from = { x: e.clientX, y: e.clientY }; grip = { x: e.clientX - x, y: e.clientY - y }; held = { x, y }; svg.setPointerCapture(e.pointerId); wake(); };
    const move = (e: PointerEvent) => {
      look = { x: e.clientX, y: e.clientY };
      cheer();
      document.documentElement.style.setProperty('--look', `${(e.clientX / innerWidth * 100).toFixed(1)}%`);
      if (held) {
        const px = e.clientX - grip.x - now.x, py = e.clientY - grip.y, k = Math.min(1, (now.length + 110) / (Math.hypot(px, py) || 1));
        held = { x: now.x + px * k, y: Math.max(10, py * k) };
      } else if (!frame) place();
    };
    let from = { x: 0, y: 0 };
    // A click without a pull opens the panel in the app, and sounds like it here.
    const up = (e: PointerEvent) => { if (held && e.type === 'pointerup' && Math.hypot(e.clientX - from.x, e.clientY - from.y) < 4) play('ac'); held = null; };
    const scroll = () => { vx += Math.max(-26, Math.min(26, (scrollY - before) * .25)); before = scrollY; wake(); };
    place(); wake();
    svg.addEventListener('pointerdown', down);
    svg.addEventListener('pointerup', up);
    svg.addEventListener('pointercancel', up);
    addEventListener('pointermove', move, { passive: true });
    addEventListener('scroll', scroll, { passive: true });
    addEventListener('resize', wake);
    // Pictures and words change the height of the page.
    const grown = new ResizeObserver(wake);
    grown.observe(document.body);
    return () => {
      cancelAnimationFrame(frame); grown.disconnect();
      svg.removeEventListener('pointerdown', down);
      svg.removeEventListener('pointerup', up);
      svg.removeEventListener('pointercancel', up);
      removeEventListener('pointermove', move);
      removeEventListener('scroll', scroll);
      removeEventListener('resize', wake);
    };
  }, []);
  return (
    <div className="hang">
      <svg className="hang__cord" aria-hidden><g ref={cord}><path /><path /></g></svg>
      <svg ref={glass} className="hang__bead" style={{ width: SIZE, left: -SIZE / 2, top: -HOLE, transformOrigin: `50% ${HOLE}px` }} viewBox="4 -8 92 106" role="img" aria-label={label}>
        <defs>
          <radialGradient id="bg" cx=".36" cy=".27" r=".86"><stop stopColor="#4a78f5" /><stop offset=".42" stopColor="#1238b8" /><stop offset="1" stopColor="#071c70" /></radialGradient>
          <radialGradient id="bw" cx=".4" cy=".3" r=".9"><stop offset=".5" stopColor="#fff" /><stop offset="1" stopColor="#cfdcf2" /></radialGradient>
        </defs>
        <path d="M49 8C71 6 92 24 93.500 50C95 76 76 95.500 51 96C25 96.500 6 78 6.500 53C7 28 26 10 49 8z" fill="url(#bg)" />
        <path d="M12 62C16 82 32 92.500 51 92.500C70 92 85 80 89.500 62C82 78 68 86 51 86.500C33 87 19 78 12 62z" fill="#5f90ff" opacity=".5" />
        <ellipse cx="49.500" cy="19" rx="6" ry="4.700" fill="#030b35" />
        <path d="M53 33C68 32.500 78 43 77.500 57C77 71 66 80.500 52 80C38 79.500 28 70 28.500 56C29 43 39 33.500 53 33z" fill="url(#bw)" />
        <g ref={eye} className="hang__eye">
          <g className="hang__calm">
            <path d="M54 42C63.500 42 69.500 49 69 57.500C68.500 66 62 72 53.500 71.500C45 71 39 65 39.500 56.500C40 48 46 42 54 42z" fill="#4aa9e4" />
            <path d="M54.500 49.500C59.500 49.500 62.500 53 62.200 57.500C62 62 58.500 65 54 64.800C49.500 64.500 46.500 61 46.800 56.800C47 52.500 50 49.500 54.500 49.500z" fill="#070a14" />
          </g>
          <g className="hang__happy">
            <circle cx="54.200" cy="57" r="21" fill="#58b8f0" /><circle cx="54.200" cy="57.500" r="14.500" fill="#070a14" />
            <circle cx="60" cy="51" r="5.200" fill="#fff" /><circle cx="48.500" cy="63.500" r="2.600" fill="#fff" opacity=".9" /><circle cx="59.500" cy="65" r="1.300" fill="#fff" opacity=".75" />
          </g>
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
