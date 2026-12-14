/**
 * Hero Part 2 — the arc is a slow conveyor (Figma "Direction C / Wabi arc").
 *
 * Tiles ride the static arc's curve (scripts/arc-geometry.ts, phone units) from the left edge,
 * pass behind the phone and come out grey on the right. Every 3rd tile is a real
 * zombie: when it crosses the phone's centre line (hidden behind the phone) it turns
 * grey and the notification banner shows that app. 110-unit spacing at ~1/16 of the
 * arc per second puts a trigger about every 3.3s (≥ 2.5s apart, as specified).
 *
 * Only transform / opacity change per frame. Paused off-screen and in hidden tabs.
 * Reduced motion (no html.fx): nothing starts; the static arc + Duolingo banner stay.
 */
type Zombie = { brand: string; app: string; days: number; price: string };
const ZOMBIES: Zombie[] = [
  { brand: 'duolingo', app: 'Duolingo Super', days: 62, price: '$6.99' },
  { brand: 'midjourney', app: 'Midjourney', days: 47, price: '$10.00' },
  { brand: 'headspace', app: 'Headspace', days: 91, price: '$12.99' },
  { brand: 'hbo-max', app: 'HBO Max', days: 74, price: '$16.99' },
  { brand: 'prime-video', app: 'Prime Video', days: 58, price: '$8.99' },
  { brand: 'youtube', app: 'YouTube Premium', days: 39, price: '$13.99' },
];
import { CX, arcY, arcRot } from './arc-geometry';
const GAP = 110; // same spacing as the static arc
const CROSS_S = 16; // seconds for one tile to cross the visible arc
const HOLD = 2200;
const MIN_GAP = 2500;

const mod = (a: number, n: number) => ((a % n) + n) % n;
const zombieAt = (p: number) => ZOMBIES[mod(p, ZOMBIES.length)];
/** The stream: zombie, app, app, zombie, … Every 3rd tile is a zombie: behind the phone it
 *  turns grey with ✕ and the banner shows it. The two between are any apps, kept as they
 *  are (in colour), picked so no two neighbouring tiles ever show the same app. */
const POOL = ['netflix', 'spotify', 'hbo-max', 'youtube', 'headspace', 'prime-video', 'midjourney', 'duolingo'];
const fillers = (p: number): [string, string] => {
  const ban = new Set([zombieAt(p).brand, zombieAt(p + 1).brand]);
  const out: string[] = [];
  for (let i = 0; out.length < 2; i++) {
    const b = POOL[mod(p * 3 + i, POOL.length)];
    if (!ban.has(b) && !out.includes(b)) out.push(b);
  }
  return out as [string, string];
};
const slotInfo = (s: number) => {
  const p = Math.floor(s / 3);
  const r = mod(s, 3);
  return r === 0 ? { brand: zombieAt(p).brand, zombie: zombieAt(p) } : { brand: fillers(p)[r - 1], zombie: null };
};

/* "What goes in comes out": the phone hides ±112 of the curve (150 half-width − 38 tile
   half). Tiles cross that hidden stretch almost instantly, so the tile that just
   disappeared on the left is the one that appears, grey, on the right. Tiles keep a
   virtual position u (even 110 spacing); the screen position x skips the hidden part. */
const HIDE = 112;
const SKIP = 8; // u-units spent behind the phone (≈0.1s)
const xOf = (u: number) => (Math.abs(u) >= SKIP ? u + Math.sign(u) * (HIDE - SKIP) : (u * HIDE) / SKIP);

export function initHeroArc() {
  const arc = document.querySelector<HTMLElement>('[data-arc]');
  const tpl = arc?.querySelector<HTMLTemplateElement>('[data-arc-tpl]');
  const hero = document.querySelector<HTMLElement>('[data-hero]');
  const phone = arc?.parentElement;
  const banner = document.querySelector<HTMLElement>('[data-banner]');
  const title = banner?.querySelector<HTMLElement>('[data-banner-title]');
  const body = banner?.querySelector<HTMLElement>('[data-banner-body]');
  const dot = document.querySelector<HTMLElement>('[data-bell-dot]');
  if (!arc || !tpl || !hero || !phone || !banner || !title || !body) return;
  if (!document.documentElement.classList.contains('fx')) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const proto = new Map<string, HTMLElement>();
  tpl.content.querySelectorAll<HTMLElement>('[data-b]').forEach((n) => proto.set(n.dataset.b!, n));

  type Tile = { el: HTMLElement; x: number; slot: number; off: boolean }; // x here = virtual u
  let tiles: Tile[] = [];
  let xEnd = 800;
  let speed = (2 * xEnd) / CROSS_S;

  const make = (slot: number, x: number): Tile => {
    const info = slotInfo(slot);
    const el = proto.get(info.brand)!.cloneNode(true) as HTMLElement;
    arc.appendChild(el);
    const t = { el, x, slot, off: x >= 0 && !!info.zombie };
    el.classList.toggle('off', t.off);
    return t;
  };
  const draw = (t: Tile) => {
    const x = xOf(t.x);
    const y = arcY(x);
    const rot = arcRot(x);
    t.el.style.transform = `translate3d(${(CX + x - 38).toFixed(2)}px,${(y - 38).toFixed(2)}px,0) rotate(${rot.toFixed(2)}deg)`;
  };

  // visible half-width of the card in phone units (+ a tile of margin)
  const measure = () => {
    const card = hero.querySelector<HTMLElement>('.hero-card') ?? hero;
    const scale = phone.getBoundingClientRect().width / 300 || 1;
    const half = card.getBoundingClientRect().width / 2 / scale;
    xEnd = Math.ceil(half + 60) - (HIDE - SKIP); // in u
    // same calm pace on wide screens; a floor so small screens still get a zombie every ~5s
    speed = Math.max(70, (2 * Math.min(xEnd + HIDE - SKIP, 800)) / CROSS_S);
  };
  const build = () => {
    tiles.forEach((t) => t.el.remove());
    tiles = [];
    const n = Math.ceil((2 * xEnd) / GAP) + 1;
    // slot 0 (Duolingo) sits just left of the centre line: it crosses on the first frame,
    // so the banner that is already showing Duolingo simply carries on
    for (let s = -Math.floor(n / 2); s < n - Math.floor(n / 2); s++) tiles.push(make(s, -s * GAP - 0.01));
    tiles.forEach(draw);
  };

  // ---- banner ----
  let hideAt = 0;
  let lastShow = -Infinity;
  let visible = true;
  let current = 'Duolingo Super';
  const notify = (z: Zombie, now: number) => {
    if (now - lastShow < MIN_GAP && z.app !== current) return;
    lastShow = now;
    hideAt = now + HOLD + (visible ? 0 : 400);
    const set = () => {
      title.textContent = `Zombie: ${z.app}`;
      body.textContent = `Not opened in ${z.days} days · ${z.price}/mo`;
      current = z.app;
    };
    if (visible && z.app !== current) {
      banner.classList.add('is-swap');
      setTimeout(() => {
        set();
        banner.classList.remove('is-swap');
      }, 200);
    } else if (!visible) {
      set();
      banner.classList.remove('is-hidden');
    }
    visible = true;
    if (dot) {
      dot.classList.remove('bell-pulse');
      void dot.offsetWidth;
      dot.classList.add('bell-pulse');
    }
  };

  // ---- loop ----
  let raf = 0;
  let last = 0;
  let onScreen = true;
  const frame = (now: number) => {
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
    last = now;
    let maxSlot = -Infinity;
    for (const t of tiles) maxSlot = Math.max(maxSlot, t.slot);
    for (const t of tiles) {
      const prev = t.x;
      t.x += speed * dt;
      if (prev < 0 && t.x >= 0) {
        // behind the phone: zombies are cancelled (grey + ✕) and trigger the banner;
        // every other app passes through unchanged
        const z = slotInfo(t.slot).zombie;
        if (z) {
          t.off = true;
          t.el.classList.add('off');
          notify(z, now);
        }
      }
      if (t.x > xEnd) {
        // recycle at the left edge as the next slot in the stream
        const nx = t.x - tiles.length * GAP;
        t.el.remove();
        const fresh = make(++maxSlot, nx);
        Object.assign(t, fresh);
      }
      draw(t);
    }
    if (visible && now >= hideAt && hideAt) {
      visible = false;
      banner.classList.add('is-hidden');
    }
    raf = requestAnimationFrame(frame);
  };
  const run = () => {
    if (raf || !onScreen || document.hidden) return;
    last = 0;
    raf = requestAnimationFrame(frame);
  };
  const stop = () => {
    cancelAnimationFrame(raf);
    raf = 0;
  };

  measure();
  build();
  arc.classList.add('is-live');
  hideAt = performance.now() + HOLD;
  lastShow = performance.now();

  new IntersectionObserver(([e]) => {
    onScreen = e.isIntersecting;
    if (onScreen) run();
    else stop();
  }).observe(hero);
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : run()));
  let rz = 0;
  new ResizeObserver(() => {
    clearTimeout(rz);
    rz = window.setTimeout(() => {
      const before = xEnd;
      measure();
      if (Math.abs(before - xEnd) > GAP / 2) build();
    }, 150);
  }).observe(hero);
  run();
}
