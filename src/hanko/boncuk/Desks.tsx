import { useEffect, useRef, useState } from 'react';
import Glass from './Glass';
import type { Words } from './copy';
import { play } from './sound';

type System = 'mac' | 'win';
type Spot = 'left' | 'notch' | 'right' | 'hidden';
type Size = 'small' | 'normal' | 'large';

// The numbers of the app itself: `hang()` in stage.rs, `Hang::new` and `lip` in the bead.
const WIDTH = 760, HEIGHT = 475, SIDE = Math.max(WIDTH * .18, 120);
const HANG: Record<Size, [cord: number, scale: number]> = { small: [18, .42], normal: [24, .58], large: [32, .86] };
const PLACE: Record<Spot, number> = { left: SIDE, notch: WIDTH / 2, right: WIDTH - SIDE, hidden: WIDTH - SIDE };
const SPOTS: Record<System, Spot[]> = { mac: ['left', 'notch', 'right', 'hidden'], win: ['left', 'right', 'hidden'] };
/** The menu bar of a Mac with a notch. Windows has nothing at the top, so the cord starts at the edge. */
const BAR: Record<System, number> = { mac: 32, win: 0 };
const PANEL = { width: 402, scale: .68 };
const LIP = 'M-17 0C-10 0 -9.5 1.5 -8 4.2C-6.8 6.6 -5 7.4 0 7.4C5 7.4 6.8 6.6 8 4.2C9.5 1.5 10 0 17 0z';

/** A weight that is carried along by its cord. It draws only while something moves. */
function useSwing(x: number, away: boolean, size: Size) {
  const hang = useRef<SVGGElement>(null), cord = useRef<SVGGElement>(null), glass = useRef<SVGGElement>(null), lip = useRef<SVGPathElement>(null);
  const to = useRef({ x, up: 1, cord: 0, scale: 0 }), wake = useRef(() => {}), now = useRef({ x, up: 1, cord: HANG[size][0], scale: HANG[size][1], v: 0, turn: 0, spin: 0 });
  const [length, scale] = HANG[size];
  useEffect(() => {
    let frame = 0, last = 0;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const place = () => {
      const n = now.current, wide = 1 + (n.scale - .58) * .9;
      hang.current!.setAttribute('transform', `translate(${n.x} ${-n.up * (n.cord + 98 * n.scale + 14)}) rotate(${n.turn * 57.3})`);
      glass.current!.setAttribute('transform', `translate(${-50 * n.scale} ${n.cord}) scale(${n.scale})`);
      [...cord.current!.children].forEach((line, i) => { line.setAttribute('d', `M0 -60V${n.cord + 2}`); line.setAttribute('stroke-width', `${(i ? 4 : 6.6) * wide}`); });
      if (lip.current) {
        lip.current.setAttribute('transform', `translate(${WIDTH / 2} 31.500) scale(${.8 + n.scale * .35})`);
        lip.current.style.opacity = Math.abs(n.x - WIDTH / 2) < 6 && n.up < .5 ? '1' : '0';
      }
    };
    const step = (time: number) => {
      const dt = Math.min(.025, (time - last) / 1000), n = now.current, g = to.current, ease = 1 - Math.exp(-dt * 9);
      last = time;
      const pull = 42 * (g.x - n.x) - 13 * n.v;
      n.v += pull * dt; n.x += n.v * dt;
      n.spin += (-pull / 460 - 46 * n.turn - 2.3 * n.spin) * dt; n.turn = Math.max(-.9, Math.min(.9, n.turn + n.spin * dt));
      n.up += (g.up - n.up) * ease; n.cord += (g.cord - n.cord) * ease; n.scale += (g.scale - n.scale) * ease;
      place();
      const rest = Math.abs(g.x - n.x) + Math.abs(n.v) < .3 && Math.abs(n.turn) + Math.abs(n.spin) < .004 && Math.abs(g.up - n.up) + Math.abs(g.scale - n.scale) < .002;
      frame = rest ? 0 : requestAnimationFrame(step);
    };
    wake.current = () => {
      if (still) { Object.assign(now.current, to.current, { v: 0, turn: 0, spin: 0 }); place(); }
      else if (!frame) { last = performance.now(); frame = requestAnimationFrame(step); }
    };
    place();
    return () => { cancelAnimationFrame(frame); frame = 0; };
  }, []);
  useEffect(() => { to.current = { x, up: away ? 1 : 0, cord: length, scale }; wake.current(); }, [x, away, length, scale]);
  const nudge = (by: number) => { now.current.spin += by; wake.current(); };
  return { hang, cord, glass, lip, nudge };
}

/** The panel under the bead, drawn after the real one. */
function Panel({ x, y }: { x: number; y: number }) {
  const wide = PANEL.width * PANEL.scale, left = Math.max(12, Math.min(WIDTH - wide - 12, x - wide / 2));
  return (
    <g transform={`translate(${left} ${y}) scale(${PANEL.scale})`}><g className="desk__panel">
      <rect className="desk__pane" width="342" height="50" rx="25" /><rect className="desk__on" x="5" y="5" width="62" height="40" rx="20" />
      {[[19, 34], [80, 36], [135, 47], [200, 48], [265, 58]].map(([at, w], i) => <rect key={at} className={i ? 'desk__soft' : 'desk__ink'} x={at} y="21" width={w} height="8" rx="4" />)}
      <circle className="desk__pane" cx="377" cy="25" r="25" /><path className="desk__line" d="M369 21h9M385 21h1M369 29h1M377 29h9" /><circle className="desk__ring" cx="381.500" cy="21" r="3" /><circle className="desk__ring" cx="373.500" cy="29" r="3" />
      <rect className="desk__pane" y="59" width="402" height="368" rx="28" />
      <circle cx="201" cy="140" r="54" fill="#1238b0" /><circle cx="201" cy="140" r="36.500" fill="#fff" /><circle cx="201" cy="140" r="25.500" fill="#4aa9e4" /><circle cx="201" cy="140" r="12.700" fill="#070a14" /><path d="M160 131C164 114 175 103 191 99" fill="none" stroke="#fff" strokeWidth="4.500" strokeLinecap="round" opacity=".8" />
      <rect className="desk__ink" x="138" y="213" width="126" height="10" rx="5" />
      {[64, 155, 247, 338].map((at, i) => <g key={at}><circle className={i < 2 ? 'desk__used' : 'desk__well'} cx={at} cy="282" r="24" /><rect className="desk__soft" x={at - 26} y="318" width="52" height="7" rx="3.500" /></g>)}
      <path d="M61 272.500a3 3 0 0 1 6 0v7a3 3 0 0 1-6 0zM56.500 280a7.500 7.500 0 0 0 15 0M64 287.500v4M146 279v6h4l5 4v-14l-5 4zM160 278a6 6 0 0 1 0 8" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path className="desk__line" d="M238 276h11v12h-11zM249 280l6-3v10l-6-3M329 274h18v16h-18zM330 288l6-6 5 5 3-3 3 3" />
      <path className="desk__rule" d="M12 375H390" />{[[22, 100], [164, 86], [292, 90]].map(([at, w]) => <rect key={at} className="desk__soft" x={at} y="397" width={w} height="7" rx="3.500" />)}
    </g></g>
  );
}

/** What stands on the desk behind the bead, so that it hangs over something. */
const Papers = ({ os }: { os: System }) => (
  <g className="desk__papers">
    <rect className="desk__pane" x="196" y={os === 'mac' ? 190 : 176} width="368" height="210" rx={os === 'mac' ? 13 : 8} />
    {os === 'mac' ? ['#ff6159', '#ffbd2e', '#28c941'].map((c, i) => <circle key={c} cx={214 + i * 16} cy="208" r="5" fill={c} />)
      : <path className="desk__line" d="M494 192h9M517 187.500h9v9h-9zM541 187.500l9 9M550 187.500l-9 9" />}
    {[[218, 150], [218, 300], [218, 262], [218, 286]].map(([at, w], i) => <rect key={w} className={i ? 'desk__soft' : 'desk__ink'} x={at} y={244 + i * 24 - (i ? 0 : 3)} width={w} height={i ? 8 : 13} rx="4" />)}
    <rect className="desk__well" x="218" y="342" width="98" height="36" rx="8" /><rect className="desk__well" x="326" y="342" width="98" height="36" rx="8" />
  </g>
);

function Desk({ os, t, size }: { os: System; t: Words; size: Size }) {
  const [spot, setSpot] = useState<Spot>(os === 'mac' ? 'notch' : 'right');
  const [seen, setSeen] = useState(false), [open, setOpen] = useState(false), [happy, setHappy] = useState(false);
  const root = useRef<HTMLElement>(null), eye = useRef<SVGGElement>(null), mac = os === 'mac';
  // The bead goes up where it hangs, not on the way to another place.
  const last = useRef(PLACE[spot]);
  if (spot !== 'hidden') last.current = PLACE[spot];
  const x = last.current, hidden = spot === 'hidden', [cord, scale] = HANG[size], bar = BAR[os];
  const { hang, cord: line, glass, lip, nudge } = useSwing(x, hidden || !seen, size);
  useEffect(() => {
    // It is let down when the reader arrives.
    const watch = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { setSeen(true); watch.disconnect(); } }, { threshold: .45 });
    watch.observe(root.current!);
    const look = (e: PointerEvent) => {
      const at = glass.current?.getScreenCTM();
      if (!at || !eye.current) return;
      const dx = e.clientX - (at.a * 54 + at.c * 57 + at.e), dy = e.clientY - (at.b * 54 + at.d * 57 + at.f), far = Math.hypot(dx, dy) || 1, reach = Math.min(6.4, far / 14) / far;
      eye.current.style.translate = `${dx * reach}px ${dy * reach}px`;
    };
    addEventListener('pointermove', look, { passive: true });
    return () => { watch.disconnect(); removeEventListener('pointermove', look); };
  }, []);
  const press = () => { play(open ? 'kapa' : 'ac'); setOpen(!open); nudge(open ? -1.2 : 1.2); };
  const choose = (next: Spot) => { if (next === spot) return; play(next === 'hidden' ? 'kapa' : 'tik'); setOpen(false); setSpot(next); };
  const spots = SPOTS[os], id = `desk-${os}`;
  return (
    <figure className={`desk desk--${os}`} ref={root}>
      <svg viewBox="0 0 860 546" className="desk__art" role="group" aria-label={`${t[os][0]}: ${t.desk[spot]}`}>
        <defs>
          <clipPath id={`${id}-screen`}><rect width={WIDTH} height={HEIGHT} rx={mac ? 12 : 5} /></clipPath>
          <clipPath id={`${id}-below`}><rect y={bar} width={WIDTH} height={HEIGHT - bar} /></clipPath>
          <linearGradient id={`${id}-base`} x2="0" y2="1"><stop className="desk__metal" /><stop offset="1" className="desk__metal desk__metal--low" /></linearGradient>
        </defs>
        <rect className="desk__lid" x="36" y="6" width="788" height="506" rx={mac ? 25 : 15} /><rect className="desk__edge" x="37" y="7" width="786" height="504" rx={mac ? 24 : 14} />
        {!mac && <circle cx="430" cy="13" r="2.200" fill="#39425e" />}
        <path fill={`url(#${id}-base)`} d={mac ? 'M4 511H856V521C856 532 842 538 822 538H38C18 538 4 532 4 521z' : 'M0 511H860L850 531C848 535 844 537 838 537H22C16 537 12 535 10 531z'} />
        <path className="desk__grip" d={mac ? 'M368 511H492C492 518 486 521 478 521H382C374 521 368 518 368 511z' : 'M330 511H530L526 516H334z'} />
        <g transform="translate(50 21)" clipPath={`url(#${id}-screen)`}>
          <rect className="desk__wall" width={WIDTH} height={HEIGHT} />
          {mac ? <><path className="desk__hill" d="M0 300C150 210 260 360 420 280S650 150 760 220V475H0z" /><path className="desk__hill" d="M0 390C190 290 330 450 520 360S700 310 760 330V475H0z" /></>
            : <><path className="desk__hill" d="M760 40C560 70 470 190 500 300S650 440 760 420z" /><path className="desk__hill" d="M760 130C620 140 560 230 585 310S690 390 760 370z" /><path className="desk__hill" d="M0 475C40 330 170 280 300 340S470 440 500 475z" /></>}
          <Papers os={os} />
          <g clipPath={`url(#${id}-below)`}>
            {open && !hidden && <Panel x={x} y={bar + cord + 98 * scale + 8} />}
            <g transform={`translate(0 ${bar})`}><g ref={hang}>
              <g ref={line}><path className="desk__cord" /><path className="desk__cord" /></g>
              <g ref={glass} className={`desk__bead${happy ? ' is-happy' : ''}`} role="button" tabIndex={hidden ? -1 : 0} aria-hidden={hidden} aria-expanded={open} aria-label="Boncuk"
                onClick={press} onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); press(); } }}
                onPointerEnter={() => { setHappy(true); nudge(.9); }} onPointerLeave={() => setHappy(false)}><Glass eye={eye} /></g>
            </g></g>
          </g>
          {mac ? <>
            <rect className="desk__bar" width={WIDTH} height="32" /><text x="20" y="21" className="desk__text desk__text--bold">Finder</text>
            {[80, 122, 158].map((at, i) => <rect key={at} className="desk__mark" x={at} y="13" width={[30, 24, 34][i]} height="6" rx="3" />)}
            <g className={hidden ? 'desk__icon is-here' : 'desk__icon'} transform="translate(622 16)"><circle className="desk__halo" r="15" /><circle className="desk__mark" r="8" /><circle className="desk__hole" r="5.300" /><circle className="desk__mark" r="2.800" /></g>
            <rect className="desk__mark" x="648" y="11" width="20" height="10" rx="3" /><text x="740" y="21" textAnchor="end" className="desk__text">09:41</text>
            <path ref={lip} className="desk__notch" d={LIP} /><path className="desk__notch" d="M299 0H461C456 0 455 2 455 6V21C455 28 451 32 444 32H316C309 32 305 28 305 21V6C305 2 304 0 299 0z" />
          </> : <>
            <rect className="desk__task" y={HEIGHT - 48} width={WIDTH} height="48" /><path className="desk__rule" d={`M0 ${HEIGHT - 47.5}H${WIDTH}`} />
            <g transform={`translate(280 ${HEIGHT - 24})`}>{[[-10, -10], [1, -10], [-10, 1], [1, 1]].map(([a, b]) => <rect key={`${a}${b}`} x={a} y={b} width="9" height="9" rx="1.500" fill="#2f7ff0" />)}
              <circle className="desk__ring" cx="38" cy="-1.500" r="6.500" /><path className="desk__line" d="M43 4l5 5" /><path fill="#f3bd4e" d="M68-8h8l3 3h11v14H68z" /><rect x="108" y="-10" width="20" height="20" rx="5" fill="#4aa9e4" /><rect x="148" y="-10" width="20" height="20" rx="5" fill="#d8432f" /><circle cx="198" cy="0" r="10" fill="#2ea77a" /></g>
            <path className="desk__line" d={`M585 ${HEIGHT - 22}l4-4 4 4`} />
            <g className={hidden ? 'desk__icon is-here' : 'desk__icon'} transform={`translate(618 ${HEIGHT - 24})`}><circle className="desk__halo" r="17" /><circle r="9" fill="#1238b0" /><circle r="6" fill="#fff" /><circle r="4.200" fill="#4aa9e4" /><circle r="2" fill="#070a14" /></g>
            <path className="desk__line" d={`M641 ${HEIGHT - 26}a11 11 0 0 1 14 0M645 ${HEIGHT - 22}a5.500 5.500 0 0 1 6 0`} />
            <text x="742" y={HEIGHT - 27} textAnchor="end" className="desk__text">09:41</text><text x="742" y={HEIGHT - 12} textAnchor="end" className="desk__text">27.12.2026</text>
          </>}
        </g>
      </svg>
      <figcaption><b>{t[os][0]}</b>
        <div className="spots" dir="ltr" role="group" aria-label={`${t.desk.place}, ${t[os][0]}`} style={{ '--at': spots.indexOf(spot), '--n': spots.length } as React.CSSProperties}>
          {spots.map(s => <button key={s} data-quiet aria-pressed={s === spot} onClick={() => choose(s)}><bdi>{t.desk[s]}</bdi></button>)}
        </div></figcaption>
    </figure>
  );
}

/** Both computers with the bead on them. Its places, sizes and cords are those of the app. */
export default function Desks({ t }: { t: Words }) {
  const [size, setSize] = useState<Size>('normal'), sizes: Size[] = ['small', 'normal', 'large'];
  return (
    <div className="desks rv">
      <Desk os="mac" t={t} size={size} /><Desk os="win" t={t} size={size} />
      <div className="desks__size"><span id="desk-size">{t.desk.size}</span>
        <div className="spots" dir="ltr" role="group" aria-labelledby="desk-size" style={{ '--at': sizes.indexOf(size), '--n': 3 } as React.CSSProperties}>
          {sizes.map(s => <button key={s} aria-pressed={s === size} onClick={() => setSize(s)}><bdi>{t.desk[s]}</bdi></button>)}</div></div>
    </div>
  );
}
