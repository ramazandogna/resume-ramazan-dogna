import { useEffect, useRef } from 'react';

const GAP = 11, BIG = 3.1, SMALL = 1.1, INK = [100, 74, 201], LEVEL = .3;
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const soft = (k: number) => { const t = Math.max(0, Math.min(1, k)); return t * t * (3 - 2 * t); };

/** The halftone field from the tiles of reinihongo. When its card wakes up, the picture
 *  breaks into squares of its own colours, and they shrink into the dots. A pointer swells
 *  the dots near it. It draws only while something moves. */
export default function Dots() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current!, g = cv.getContext('2d')!, card = cv.closest('.card')!, img = card.querySelector('img')!;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0, h = 0, cols = 0, rows = 0, colours: Uint8ClampedArray | null = null;
    let raf = 0, last = 0, on = false, morph = 0, level = 0, pull = 0, at: { x: number; y: number } | null = null, spot = { x: 0, y: 0 };

    const measure = () => {
      const dpr = Math.min(2, devicePixelRatio || 1);
      w = cv.clientWidth; h = cv.clientHeight; cols = Math.ceil(w / GAP); rows = Math.ceil(h / GAP);
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      colours = null;
      if (on) wake();
    };
    /** One colour of the picture for every dot. */
    const read = () => {
      if (colours || !img.complete || !img.naturalWidth || !cols) return;
      const small = document.createElement('canvas');
      small.width = cols; small.height = rows;
      const s = small.getContext('2d')!;
      s.imageSmoothingQuality = 'high';
      s.drawImage(img, 0, 0, cols, rows);
      colours = s.getImageData(0, 0, cols, rows).data;
    };
    const draw = (now: number) => {
      read();
      g.clearRect(0, 0, w, h);
      for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
        const x = (i + .5) * GAP, y = (j + .5) * GAP;
        const edge = h * (1 - level) + Math.sin(x * .035 + now / 620 * pull) * (2.5 + 4 * pull);
        const near = pull > .01 ? Math.exp(-((x - spot.x) ** 2 + (y - spot.y) ** 2) / 6400) * pull : 0;
        // From the lower left to the upper right, as the ink rises in the app.
        const k = soft(morph * 2 - (x / w + 1 - y / h) / 2), inked = y > edge;
        const r = mix(GAP / 2 + .4, Math.min(GAP / 2, (inked ? BIG : SMALL) + 2.4 * near), k);
        g.globalAlpha = mix(1, Math.max(inked ? .62 : .22, .16 + .6 * near), k);
        const c = (j * cols + i) * 4, tint = k * k;
        g.fillStyle = colours ? `rgb(${INK.map((v, n) => Math.round(mix(colours![c + n], v, tint))).join(' ')})` : `rgb(${INK.join(' ')})`;
        g.beginPath(); g.roundRect(x - r, y - r, r * 2, r * 2, r * k); g.fill();
      }
      g.globalAlpha = 1;
    };
    const frame = (now: number) => {
      const dt = Math.min(.05, (now - last) / 1000 || .016); last = now;
      morph = still ? 1 : Math.max(0, Math.min(1, morph + (on ? dt / 1.5 : -dt / .7)));
      const goal = on ? LEVEL + (at ? .1 : 0) : 0;
      level = still ? goal : mix(level, goal, 1 - Math.exp(-dt * 3));
      pull = still ? 0 : mix(pull, at ? 1 : 0, 1 - Math.exp(-dt * 8));
      if (at) spot = at;
      draw(now);
      const calm = morph === (on ? 1 : 0) && Math.abs(goal - level) < .002 && !at && pull < .005;
      raf = calm || still ? 0 : requestAnimationFrame(frame);
    };
    const wake = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); } };
    const look = () => { const now = card.matches(':is(.is-passed, :hover, :focus-within)'); if (now !== on) { on = now; wake(); } };
    const move = (e: PointerEvent) => { if (e.pointerType !== 'mouse') return; const r = cv.getBoundingClientRect(); at = { x: e.clientX - r.left, y: e.clientY - r.top }; wake(); };
    const leave = () => { at = null; look(); };

    const shot = cv.closest<HTMLElement>('.card__shot')!, size = new ResizeObserver(measure), passed = new MutationObserver(look);
    const events = ['pointerenter', 'pointerleave', 'focusin', 'focusout'];
    size.observe(cv); passed.observe(card, { attributeFilter: ['class'] });
    events.forEach(e => card.addEventListener(e, look));
    shot.addEventListener('pointermove', move); shot.addEventListener('pointerleave', leave);
    return () => {
      cancelAnimationFrame(raf); size.disconnect(); passed.disconnect();
      events.forEach(e => card.removeEventListener(e, look));
      shot.removeEventListener('pointermove', move); shot.removeEventListener('pointerleave', leave);
    };
  }, []);
  return <canvas ref={ref} className="pitch__dots" />;
}
