/**
 * Motion layer, part 2 (Dec 2026). Runs before reveal.ts starts observing.
 *
 * - [data-split]: a heading whose words rise in one after another. Text nodes are
 *   wrapped word by word in <span class="sw" style="--i:n">; <br> and inner
 *   elements are kept, spaces stay plain text so lines wrap exactly as before.
 *   Inside a [data-reveal] group the words play when the group reveals
 *   (CSS: styles/motion.css). The element gets .is-split when done.
 * - [data-stagger="variant base step"]: gives each direct child data-r=variant
 *   (unless it has one) and --rd = base + index * step (ms).
 */
export function initSplit() {
  document.querySelectorAll<HTMLElement>('[data-split]').forEach((el) => {
    if (el.classList.contains('is-split')) return;
    let i = 0;
    const walk = (node: Node) => {
      [...node.childNodes].forEach((c) => {
        if (c.nodeType === Node.TEXT_NODE) {
          const parts = (c.textContent ?? '').split(/(\s+)/);
          if (parts.length < 2 && !parts[0]?.trim()) return;
          const frag = document.createDocumentFragment();
          for (const p of parts) {
            if (!p) continue;
            if (!p.trim()) {
              frag.append(p);
              continue;
            }
            const w = document.createElement('span');
            w.className = 'sw';
            w.style.setProperty('--i', String(i++));
            w.textContent = p;
            frag.append(w);
          }
          c.replaceWith(frag);
        } else if (c.nodeType === Node.ELEMENT_NODE && (c as Element).tagName !== 'BR') {
          walk(c);
        }
      });
    };
    walk(el);
    el.classList.add('is-split');
  });
}

export function initStagger() {
  document.querySelectorAll<HTMLElement>('[data-stagger]').forEach((box) => {
    const [variant = 'up', base = '0', step = '70'] = (box.dataset.stagger ?? '').trim().split(/\s+/);
    [...box.children].forEach((c, k) => {
      const el = c as HTMLElement;
      if (!el.hasAttribute('data-r')) el.setAttribute('data-r', variant);
      el.style.setProperty('--rd', `${Number(base) + k * Number(step)}ms`);
    });
  });
}
