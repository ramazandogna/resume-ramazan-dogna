// The red thread.
//
// 1. route(): reads where things really are on the page ([data-r] hooks) and
//    lays one path through them, section by section: it passes the name,
//    rings achievements (front arc over the words, back arc behind them),
//    ties a small knot at each job change and snaps under the bow.
// 2. The path is sampled into points; scroll position maps to a length along
//    it, and the tip catches up with a critically damped spring.
// 3. Every frame only the visible, already-drawn part is written as SVG,
//    split into a layer under the content and a layer over it. Free spans
//    sway in a light left-to-right wind; pinned spans (rings, knots) stay put.

type Layer = 0 | 1; // 0 behind the content, 1 in front
interface Node { x: number; y: number; layer: Layer; pin: boolean; gap: boolean }
interface Sample { x: number; y: number; s: number; layer: Layer; gap: boolean; w: number }
interface Box { x: number; y: number; w: number; h: number; r: number; b: number; cx: number; cy: number }

const box = (el: Element): Box => {
  const r = el.getBoundingClientRect(), x = r.left + scrollX, y = r.top + scrollY;
  return { x, y, w: r.width, h: r.height, r: x + r.width, b: y + r.height, cx: x + r.width / 2, cy: y + r.height / 2 };
};
const one = (k: string) => document.querySelector(`[data-r="${k}"]`);
const all = (k: string, root: ParentNode = document) => [...root.querySelectorAll(`[data-r="${k}"]`)];

class Route {
  n: Node[] = [];
  marks: { el: Element; node: number }[] = [];
  private gapNext = false;
  add(x: number, y: number, o: { layer?: Layer; pin?: boolean } = {}) {
    this.n.push({ x, y, layer: o.layer ?? 1, pin: o.pin ?? false, gap: this.gapNext });
    this.gapNext = false;
    return this;
  }
  mark(el: Element | null) { if (el) this.marks.push({ el, node: this.n.length - 1 }); return this; }
  gap() { this.gapNext = true; return this; }
  get last() { return this.n[this.n.length - 1]; }

  // A tilted ring through the element: flatter than the text, so it crosses
  // the letters. It starts on the side nearest the thread, runs the lower arc
  // in front of the words first, then goes round behind them.
  ring(b: Box, o: { pad?: number; flat?: number; tilt?: number; turns?: number; across?: boolean; spread?: number } = {}) {
    const rx = b.w / 2 + (o.pad ?? 16), ry = Math.max(10, b.h * (o.flat ?? 0.42)), tilt = ((o.tilt ?? -5) * Math.PI) / 180;
    const turns = o.turns ?? (o.across ? 1.5 : 1.08), cos = Math.cos(tilt), sin = Math.sin(tilt);
    const from = this.last ? Math.atan2((this.last.y - b.cy) / ry, (this.last.x - b.cx) / rx) : Math.PI;
    const a0 = Math.cos(from) >= 0 ? 0 : Math.PI, dir = a0 === 0 ? 1 : -1;
    const steps = Math.ceil(56 * turns);
    for (let i = 0; i <= steps; i++) {
      // spread: each turn opens a little wider, so several turns read as a coil
      const grow = (o.spread ?? 0) * turns * (i / steps);
      const t = a0 + dir * 2 * Math.PI * turns * (i / steps), ex = (rx + grow) * Math.cos(t), ey = (ry + grow * 0.45) * Math.sin(t);
      this.add(b.cx + ex * cos - ey * sin, b.cy + ex * sin + ey * cos, { layer: Math.sin(t) > 0 ? 1 : 0, pin: true });
    }
    return this;
  }

  // A small overhand-looking loop: the knot at a job change.
  knot(x: number, y: number, r = 8) {
    for (let i = 0; i <= 28; i++) {
      const t = Math.PI + (2 * Math.PI * i) / 28;
      this.add(x + r + r * Math.cos(t), y + r * 0.9 * Math.sin(t) + (i / 28) * 6, { pin: true });
    }
    return this;
  }
}

function route(): { r: Route; hold: number } {
  const r = new Route();
  // Hero: out of the seal, past the name, round the title, rest beside it.
  const start = one('seal-start'), name = one('hero-name'), title = one('hero-title'), rest = one('hero-end');
  if (!start || !name || !title || !rest) return { r, hold: 0 };
  const S = box(start), N = box(name), T = box(title), E = box(rest);
  r.add(S.cx, S.cy, { pin: true }).mark(start);
  r.add(N.x + N.w * 0.3, N.b + 10).add(N.x + N.w * 0.7, N.b + 2).add(Math.min(N.r + 28, innerWidth - 24), N.b + 8);
  r.add(T.r + 30, T.cy - T.h * 0.6);
  r.ring(T, { pad: 22, flat: 0.36, tilt: -4, turns: 1.06 }).mark(title);
  r.add(E.cx, E.cy, { pin: true }).mark(rest);
  const hold = r.n.length - 1;

  // Impact: weave through the numbers, behind one, in front of the next.
  const it = one('impact-title');
  if (it) { const I = box(it); r.add(I.r + 60, I.y - 50).ring(I, { pad: 18, flat: 0.34, across: true }).mark(it); }
  all('stat').forEach((el, i) => {
    const s = box(el), layer: Layer = i % 2 ? 1 : 0, y = s.cy + 2;
    r.add(s.x - 14, y, { layer, pin: true }).add(s.cx, y + (i % 2 ? -4 : 4), { layer, pin: true }).mark(el).add(s.r + 14, y, { pin: true });
  });

  // Story: down a rail; ring every win; knot at every job change.
  const st = one('story-title');
  if (st) { const m = st.querySelector('[data-r="mark"]') ?? st; const B = box(m); r.add(B.x - 30, B.y - 40).ring(B, { pad: 14 }).mark(m); }
  all('chapter').forEach(ch => {
    const dot = ch.querySelector('[data-r="rail"]');
    if (!dot) return;
    const D = box(dot), C = box(ch), k = ch.querySelector('[data-r="knot"]');
    if (k) { const K = box(k); r.add(D.cx, K.cy - 18).knot(D.cx - 8, K.cy).mark(k); }
    r.add(D.cx, D.cy, { pin: true }).mark(dot);
    all('mark', ch).forEach(m => {
      const M = box(m);
      r.add(D.cx, M.cy - 18).add(M.x - 18, M.cy + 2).ring(M, { pad: 12, flat: 0.5 }).mark(m).add(D.cx, M.b + 22);
    });
    r.add(D.cx, C.b - 10);
  });

  // The move: from İzmir to the bow, snap, tie, on to Tokyo.
  const from = one('move-from'), bow = one('bow'), to = one('move-to');
  if (from && bow && to) {
    const F = box(from), O = box(to), fig = box(bow), knot = box(bow.querySelector('svg') ?? bow);
    const W = { ...fig, cy: knot.cy };
    r.add(F.cx, F.cy - 60).add(F.cx, F.cy, { pin: true }).mark(from);
    r.add(W.cx - W.w * 0.9, W.cy + 18).add(W.cx - 12, W.cy, { pin: true });
    r.gap().add(W.cx + 12, W.cy, { pin: true }).mark(bow);
    r.add(W.cx + W.w * 0.9, W.cy - 18).add(O.cx, O.cy, { pin: true }).mark(to);
    const place = box(to.parentElement ?? to);
    r.add(O.cx + 40, place.b + 60).add(O.cx - 160, place.b + 180);
  }

  // Japan: round the big words.
  const jp = one('jp');
  if (jp) { const J = box(jp); r.add(J.x - 40, J.y - 50).ring(J, { pad: 26, flat: 0.32, tilt: -3 }).mark(jp); }

  // Products: ring the title, stitch the foundation, then snake through the
  // grid row by row, stitching a knot onto each card's corner.
  const pt = one('products-title');
  if (pt) { const m = pt.querySelector('[data-r="mark"]') ?? pt; const B = box(m); r.add(B.x - 30, B.y - 40).ring(B, { pad: 14 }).mark(m); }
  const cards = all('card').map(el => ({ el, b: box(el) }));
  const rows: (typeof cards)[] = [];
  cards.forEach(c => { const row = rows.find(rw => Math.abs(rw[0].b.y - c.b.y) < 12); if (row) row.push(c); else rows.push([c]); });
  rows.forEach((row, i) => {
    row.sort((a, b) => a.b.x - b.b.x);
    if (i % 2) row.reverse();
    row.forEach(c => { const x = i % 2 ? c.b.r - 34 : c.b.x + 26; r.add(x - 8, c.b.y - 20).knot(x - 8, c.b.y).mark(c.el); });
    const lastCard = row[row.length - 1].b, edge = i % 2 ? lastCard.x - 24 : lastCard.r + 24;
    r.add(edge, lastCard.y - 20).add(edge, lastCard.b + 22);
  });

  // Skills, then the last ring around "Get in touch", and rest.
  const sk = one('skills');
  if (sk) { const K = box(sk); r.add(K.x - 30, K.y).add(K.x - 30, K.b); }
  // Languages: a full turn round the native one, less as the level drops.
  for (const el of all('lang')) {
    const L = box(el), turns = Number((el as HTMLElement).dataset.turns) || 1;
    r.add(L.x - 34, L.y - 30).ring(L, { pad: 14, flat: 0.42, turns, spread: 5 }).mark(el);
    r.add(Math.max(14, L.x - 34), r.last.y + 40);
  }
  const ct = one('contact-title'), end = one('end');
  if (ct) { const m = ct.querySelector('[data-r="mark"]') ?? ct; const B = box(m); r.add(B.x - 40, B.y - 40).ring(B, { pad: 18, turns: 1.1 }).mark(m); }
  if (end) {
    // Rest beside the heading, then hang down the left margin to the foot of
    // the page, so the tip is still on screen when the page can't scroll on.
    const Z = box(end), docH = document.documentElement.scrollHeight, x = Math.max(14, box(ct ?? end).x - 26);
    r.add(Z.cx, Z.cy, { pin: true }).mark(end);
    const foot = docH - innerHeight * 0.45;
    if (foot > Z.cy + 80) r.add(Z.cx - 20, Z.cy + 60).add(x, Math.min(foot, Z.cy + 200)).add(x, foot);
  }
  return { r, hold };
}

// Centripetal Catmull-Rom: smooth through every node without overshooting
// where dense ring points meet sparse free points.
function crPoint(p0: Node, p1: Node, p2: Node, p3: Node, t: number) {
  const d = (a: Node, b: Node) => Math.sqrt(Math.hypot(b.x - a.x, b.y - a.y)) || 1e-3;
  const t1 = d(p0, p1), t2 = t1 + d(p1, p2), t3 = t2 + d(p2, p3), tt = t1 + (t2 - t1) * t;
  const L = (a: { x: number; y: number }, b: { x: number; y: number }, ta: number, tb: number) => {
    const k = (tt - ta) / (tb - ta);
    return { x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k };
  };
  const A1 = L(p0, p1, 0, t1), A2 = L(p1, p2, t1, t2), A3 = L(p2, p3, t2, t3);
  return L(L(A1, A2, 0, t2), L(A2, A3, t1, t3), t1, t2);
}

// Every point is kept inside the page width (with a small margin): on a phone
// a ring or a gutter run would otherwise leave the screen.
function sample(n: Node[], W: number) {
  const out: Sample[] = [], segStart: number[] = [], cx = (x: number) => Math.min(W - 10, Math.max(10, x));
  let s = 0, px = n[0].x, py = n[0].y;
  out.push({ x: cx(px), y: py, s: 0, layer: n[0].layer, gap: false, w: 0 });
  const pinned: boolean[] = [n[0].pin];
  for (let i = 0; i < n.length - 1; i++) {
    segStart[i] = out.length - 1;
    const p0 = n[Math.max(0, i - 1)], p1 = n[i], p2 = n[i + 1], p3 = n[Math.min(n.length - 1, i + 2)];
    const steps = Math.max(1, Math.ceil(Math.hypot(p2.x - p1.x, p2.y - p1.y) / 3));
    for (let j = 1; j <= steps; j++) {
      const q = crPoint(p0, p1, p2, p3, j / steps);
      q.x = cx(q.x);
      s += Math.hypot(q.x - px, q.y - py); px = q.x; py = q.y;
      out.push({ x: q.x, y: q.y, s, layer: p1.layer, gap: p2.gap, w: 0 });
      pinned.push(p1.pin && p2.pin);
    }
  }
  segStart[n.length - 1] = out.length - 1;
  // Wind weight: 0 on pinned spans, easing to 1 within 140px of thread.
  const dist = new Float64Array(out.length).fill(1e9);
  for (let i = 0, last = -1e9; i < out.length; i++) { if (pinned[i]) last = out[i].s; dist[i] = out[i].s - last; }
  for (let i = out.length - 1, last = 1e9; i >= 0; i--) { if (pinned[i]) last = out[i].s; dist[i] = Math.min(dist[i], last - out[i].s); }
  for (let i = 0; i < out.length; i++) { const k = Math.min(1, dist[i] / 140); out[i].w = k * k * (3 - 2 * k); }
  return { pts: out, segStart, total: s };
}

// tow: the back-to-top button. While it carries data-tied (a start time), the
// thread runs from the seal to the button and winds once round it.
export function startThread(o: { back: SVGPathElement; front: SVGPathElement; svgs: SVGSVGElement[]; seal: HTMLElement; tow?: HTMLElement | null }) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let pts: Sample[] = [], total = 0, holdS = 0, map: (y: number) => number = () => 0;
  let marks: { el: Element; s: number; on: boolean }[] = [];
  let s = 0, vel = 0, raf = 0, last = 0, intro: number | null = null, built = false;

  const build = () => {
    // The thread layers must not hold the page open: collapse them before
    // measuring, or a page that got shorter keeps its old height (and the
    // empty space under the footer) forever.
    o.svgs.forEach(svg => svg.setAttribute('height', '0'));
    const { r, hold } = route();
    if (r.n.length < 2) return;
    const smp = sample(r.n, document.documentElement.clientWidth);
    pts = smp.pts; total = smp.total;
    holdS = pts[smp.segStart[hold]]?.s ?? 0;
    for (const m of marks) m.el.classList.remove('is-passed');
    marks = r.marks.map(m => ({ el: m.el, s: pts[smp.segStart[m.node]]?.s ?? total, on: false }));
    const docH = document.documentElement.scrollHeight, vh = innerHeight;
    o.svgs.forEach(svg => svg.setAttribute('height', String(docH)));

    // Scroll -> length: the first point whose running max y passes the
    // reading line, then smoothed twice so sideways runs spread over scroll.
    const B = 4, line = vh * 0.6, maxScroll = Math.max(0, docH - vh), count = Math.ceil(maxScroll / B) + 2;
    let h = new Float64Array(count), j = 0, runMax = -Infinity;
    const g = Math.min(200, Math.max(110, vh * 0.2));
    const runY = pts.map(p => (runMax = Math.max(runMax, p.y), p.s <= holdS + 0.01 ? -1e9 : Math.max(runMax, line + g)));
    for (let q = 0; q < count; q++) {
      const y = q * B + line;
      while (j < pts.length - 1 && runY[j] < y) j++;
      h[q] = q * B >= maxScroll - 2 ? total : pts[j].s;
    }
    const w = Math.max(1, Math.round((vh * 0.18) / B / 2));
    for (let pass = 0; pass < 2; pass++) {
      const out = new Float64Array(count);
      let sum = 0;
      for (let q = -w; q <= w; q++) sum += h[Math.min(count - 1, Math.max(0, q))];
      for (let q = 0; q < count; q++) {
        out[q] = sum / (2 * w + 1);
        sum += h[Math.min(count - 1, q + w + 1)] - h[Math.max(0, q - w)];
      }
      h = out;
    }
    h[count - 1] = total;
    map = y => {
      const q = Math.min(count - 1.001, Math.max(0, y / B)), i = q | 0;
      return Math.max(holdS, h[i] + (h[i + 1] - h[i]) * (q - i));
    };
    if (!built) {
      built = true;
      if (!reduced.matches && scrollY < 40) intro = performance.now() + 900;
      else s = map(scrollY);
    } else if (intro === null) s = Math.min(s, total);
  };

  const at = (len: number) => {
    let lo = 0, hi = pts.length - 1;
    while (lo < hi) { const mid = (lo + hi + 1) >> 1; if (pts[mid].s <= len) lo = mid; else hi = mid - 1; }
    const a = pts[lo], b = pts[Math.min(pts.length - 1, lo + 1)], k = b.s > a.s ? (len - a.s) / (b.s - a.s) : 0;
    return { i: lo, x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k, w: a.w + (b.w - a.w) * k, layer: b.layer };
  };

  const frame = (now: number) => {
    raf = 0;
    if (!pts.length) return;
    const dt = last ? Math.min(0.034, (now - last) / 1000) : 0.016;
    last = now;
    const still = reduced.matches, goal = map(scrollY);

    if (intro !== null) {
      const k = Math.min(1, Math.max(0, (now - intro) / 2200)), e = k < 0.5 ? 4 * k ** 3 : 1 - (-2 * k + 2) ** 3 / 2;
      s = holdS * e;
      if (k >= 1 || scrollY > 40) { intro = null; vel = 0; }
    } else if (still) { s = goal; vel = 0; }
    else {
      if (Math.abs(goal - s) > 2600) { s = goal - Math.sign(goal - s) * 900; vel = 0; }
      const w = 11;
      vel += (w * w * (goal - s) - 2 * w * vel) * dt;
      s += vel * dt;
      if (Math.abs(goal - s) < 0.2 && Math.abs(vel) < 2) { s = goal; vel = 0; }
    }

    // Wind: always a little, gusting right and easing back (~20 s cycle).
    // Wind moves only the seal on the tip (gusting right, easing back, ~20 s
    // cycle). The thread stays put; its last stretch bends to follow the seal.
    const t = now / 1000, A = still ? 0 : 12, gust = 0.5 + 0.5 * Math.sin(t * 0.3) * Math.sin(t * 0.11 + 1.3);
    const ox = A * gust * (0.6 + 0.4 * Math.sin(t * 0.9)), oy = A * 0.35 * Math.sin(t * 1.3);
    const reach = 110, pull = (s0: number) => { const k = Math.max(0, 1 - (s - s0) / reach); return k * k * (3 - 2 * k); };

    const tip = at(Math.max(0, s)), top = scrollY - 200, bot = scrollY + innerHeight + 200;
    let dB = '', dF = '', open: number = -1, prev = '';
    for (let i = 0; i <= tip.i + 1 && i < pts.length; i++) {
      const p = i <= tip.i ? pts[i] : null;
      const seg = p ?? { layer: tip.layer, gap: false, y: tip.y };
      const visible = seg.y > top && seg.y < bot;
      // Far down the page most of the thread is out of sight: nothing is worked out for it.
      if (!visible) { open = -1; prev = ''; continue; }
      const k = p ? pull(p.s) : 1, x = (p ? p.x : tip.x) + ox * k, y = (p ? p.y : tip.y) + oy * k;
      const pt = `${x.toFixed(1)},${y.toFixed(1)}`;
      if (i > 0 && !seg.gap && prev) {
        if (open !== seg.layer) { if (seg.layer) dF += `M${prev}`; else dB += `M${prev}`; open = seg.layer; }
        if (seg.layer) dF += `L${pt}`; else dB += `L${pt}`;
      } else open = -1;
      prev = pt;
    }
    o.back.setAttribute('d', dB);
    o.front.setAttribute('d', dF);

    const ahead = at(Math.min(total, s + 6)), tilt = Math.max(-16, Math.min(16, (ahead.x - tip.x) * 1.6));
    const W = document.documentElement.clientWidth;
    const sx = Math.min(W - 30, Math.max(30, tip.x + ox)), sy = tip.y + oy;
    const tied = o.tow?.dataset.tied;
    if (tied) {
      const k = Math.min(1, (now - Number(tied)) / 450), rb = o.tow!.getBoundingClientRect();
      const bx = rb.left + rb.width / 2 + scrollX, by = rb.top + rb.height / 2 + scrollY, R = rb.width / 2 + 7;
      const a0 = Math.atan2(sy - by, sx - bx), ex = bx + R * Math.cos(a0), ey = by + R * Math.sin(a0);
      const sag = Math.min(90, Math.hypot(ex - sx, ey - sy) * 0.15);
      dF += `M${sx.toFixed(1)},${sy.toFixed(1)}Q${((sx + ex) / 2 + sag).toFixed(1)},${((sy + ey) / 2 + sag).toFixed(1)} ${ex.toFixed(1)},${ey.toFixed(1)}`;
      for (let i = 1, n = Math.round(48 * 1.15 * k); i <= n; i++) {
        const a = a0 + (i / 48) * 2 * Math.PI;
        dF += `L${(bx + R * Math.cos(a)).toFixed(1)},${(by + R * Math.sin(a)).toFixed(1)}`;
      }
      o.front.setAttribute('d', dF);
    }
    o.seal.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0) translate(-50%, -8px) rotate(${tilt.toFixed(1)}deg)`;
    for (const m of marks) { const on = s >= m.s - 2; if (on !== m.on) { m.on = on; m.el.classList.toggle('is-passed', on); } }

    if (!document.hidden) raf = requestAnimationFrame(frame); // wind keeps it alive
  };

  const wake = () => { if (!raf && !document.hidden) { last = 0; raf = requestAnimationFrame(frame); } };
  let pending = 0;
  const rebuild = () => { cancelAnimationFrame(pending); pending = requestAnimationFrame(() => { build(); wake(); }); };

  build(); wake();
  const ro = new ResizeObserver(rebuild);
  ro.observe(document.body);
  document.fonts?.ready.then(rebuild);
  addEventListener('load', rebuild);
  addEventListener('scroll', wake, { passive: true });
  document.addEventListener('visibilitychange', wake);
  return () => {
    ro.disconnect(); cancelAnimationFrame(raf); cancelAnimationFrame(pending);
    o.svgs.forEach(svg => svg.setAttribute('height', '0'));
    removeEventListener('load', rebuild); removeEventListener('scroll', wake);
    document.removeEventListener('visibilitychange', wake);
  };
}
