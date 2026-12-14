/**
 * Hero Part 2 — the arc is a slow conveyor (Figma "Direction C / Wabi arc").
 *
 * Tiles ride the static arc's curve (y = 225 + k·x², phone units) from the left edge,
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
// fillers between zombies (Netflix / Spotify are active elsewhere on the page: never a trigger)
const FILL = ['netflix', 'spotify', 'hbo-max', 'netflix', 'spotify', 'youtube', 'spotify', 'netflix', 'prime-video', 'spotify', 'netflix', 'headspace'];

const CX = 149.5;
const APEX = 225;
const K = 220 / 760 ** 2;
const GAP = 110; // same spacing as the static arc
const CROSS_S = 16; // seconds for one tile to cross the visible arc
const HOLD = 2200;
const MIN_GAP = 2500;

const mod = (a: number, n: number) => ((a % n) + n) % n;
const slotInfo = (s: number) =>
  s % 3 === 0
    ? { brand: ZOMBIES[mod(s / 3, ZOMBIES.length)].brand, zombie: ZOMBIES[mod(s / 3, ZOMBIES.length)] }
    : { brand: FILL[mod(s - Math.floor(s / 3) - 1, FILL.length)], zombie: null };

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

  type Tile = { el: HTMLElement; x: number; slot: number; off: boolean };
  let tiles: Tile[] = [];
  let xEnd = 800;
  let speed = (2 * xEnd) / CROSS_S;

  const make = (slot: number, x: number): Tile => {
    const info = slotInfo(slot);
    const el = proto.get(info.brand)!.cloneNode(true) as HTMLElement;
    arc.appendChild(el);
    const t = { el, x, slot, off: x >= 0 };
    el.classList.toggle('off', t.off);
    return t;
  };
  const draw = (t: Tile) => {
    const y = APEX + K * t.x * t.x;
    const rot = (Math.atan(2 * K * t.x) * 180 * 0.7) / Math.PI;
    t.el.style.transform = `translate3d(${(CX + t.x - 38).toFixed(2)}px,${(y - 38).toFixed(2)}px,0) rotate(${rot.toFixed(2)}deg)`;
  };

  // visible half-width of the card in phone units (+ a tile of margin)
  const measure = () => {
    const card = hero.querySelector<HTMLElement>('.hero-card') ?? hero;
    const scale = phone.getBoundingClientRect().width / 300 || 1;
    const half = card.getBoundingClientRect().width / 2 / scale;
    xEnd = Math.ceil(half + 60);
    // same calm pace on wide screens; a floor so small screens still get a zombie every ~5s
    speed = Math.max(70, (2 * Math.min(xEnd, 800)) / CROSS_S);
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
        t.off = true;
        t.el.classList.add('off');
        const z = slotInfo(t.slot).zombie;
        if (z) notify(z, now);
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
