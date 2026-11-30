// Procedural motion for a glass band: each blob drifts on two octaves of seeded 1D value noise. Noise never repeats,
// so the motion is endless rather than a loop. Only transform and opacity change per frame, so the compositor does
// the work and nothing repaints. CSS in references/patterns.md (Procedural motion).
//
//   import { start } from './motion.mjs';
//   const stop = start(header, { seed: 'billing-api' });
//   stop();   // cancels the frame loop, disconnects the observers, removes the nodes it created
//
// Same seed and palette as glass.mjs, but the PRNG is drawn in a different order (radius, position, three noise
// lattices, ranges per blob), so an item keeps its colours and its blob layout differs from the static one.

import { BLOB, PITCH, BLEED, ALPHAS, COLORS, palette, currentTheme, onThemeChange } from './glass.mjs';

/** Seeded smooth value noise: a 256-point lattice with smoothstep between points. */
function noise1(r) {
  const v = Float32Array.from({ length: 256 }, () => r());
  return (t) => {
    const i = Math.floor(t), f = t - i, a = v[i & 255], b = v[(i + 1) & 255], u = f * f * (3 - 2 * f);
    return a + (b - a) * u;
  };
}

/**
 * Starts the drift inside el (which needs the .glass-band CSS). Options: seed, group, theme (default: follows the
 * page), fps (default 30), speed (default 1). Skips frames while the document is hidden, the band is off screen or
 * Reduce Motion is on; under Reduce Motion the band is drawn once and stays still.
 */
export function start(el, { seed, group, theme, fps = 30, speed = 1 } = {}) {
  const doc = el.ownerDocument, win = doc.defaultView;
  const field = doc.createElement('div');
  field.className = 'glass-field';
  field.setAttribute('aria-hidden', 'true');
  el.prepend(field);

  const reduce = win.matchMedia('(prefers-reduced-motion: reduce)');
  const minGap = Math.floor(1000 / fps);
  let blobs = [], raf = 0, last = 0, visible = true, w = -1, h = -1;

  function build() {
    const { r, h1, hues } = palette(seed, group);
    const c = COLORS[(theme || currentTheme(doc, win.matchMedia.bind(win))) === 'dark' ? 'dark' : 'light'];
    field.style.background = c.base(h1 | 0);
    w = el.offsetWidth; h = el.offsetHeight;
    const n = Math.max(3, Math.round((w + 2 * BLEED) / PITCH));
    field.replaceChildren();
    blobs = [];
    for (let i = 0; i < n; i++) {
      const b = doc.createElement('div');
      b.className = 'glass-blob';
      const R = BLOB * (0.85 + r() * 0.4), hue = hues[i % 3] | 0;
      b.style.width = b.style.height = `${2 * R}px`;
      b.style.background = `radial-gradient(circle, ${c.blob(hue, ALPHAS[i % 3])}, transparent 70%)`;
      field.append(b);
      blobs.push({
        el: b, R, x0: r() * w, y0: (0.1 + r() * 0.8) * h, nx: noise1(r), ny: noise1(r), ns: noise1(r),
        ax: 90 + r() * 110, ay: 30 + r() * 40, f: 0.07 + r() * 0.06, off: r() * 100,
      });
    }
    draw(win.performance.now());
  }

  function draw(now) {
    const t = (now / 1000) * speed;
    for (const b of blobs) {
      const u = b.off + t * b.f;
      const x = b.x0 + (b.nx(u) + 0.5 * b.nx(u * 2.3 + 17) - 0.75) * 2 * b.ax;
      const y = b.y0 + (b.ny(u) + 0.5 * b.ny(u * 2.1 + 41) - 0.75) * 2 * b.ay;
      const s = 0.85 + 0.3 * b.ns(u * 0.7);
      b.el.style.transform = `translate3d(${(x - b.R).toFixed(1)}px, ${(y - b.R).toFixed(1)}px, 0) scale(${s.toFixed(3)})`;
      b.el.style.opacity = (0.75 + 0.25 * b.ns(u * 0.5 + 9)).toFixed(3);
    }
  }

  function tick(now) {
    raf = win.requestAnimationFrame(tick);
    if (reduce.matches || doc.hidden || !visible || now - last < minGap) return;
    last = now;
    draw(now);
  }

  const io = new win.IntersectionObserver(([e]) => { visible = e.isIntersecting; });
  io.observe(el);
  const ro = new win.ResizeObserver(() => { if (el.offsetWidth !== w || el.offsetHeight !== h) build(); });
  ro.observe(el);
  const unTheme = theme ? () => {} : onThemeChange(build, doc);

  build();
  raf = win.requestAnimationFrame(tick);

  return function stop() {
    win.cancelAnimationFrame(raf);
    io.disconnect();
    ro.disconnect();
    unTheme();
    field.remove();
  };
}
