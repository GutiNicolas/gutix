// Seeded frosted glass: every item gets a colour field of its own, the same on every machine and every load.
// paint() writes two CSS custom properties on the element; the CSS in references/patterns.md (Seeded frosted glass)
// draws them. No DOM access at import, so paint() also runs in Node against a stand-in element.
//
//   import { watch } from './glass.mjs';
//   const stop = watch(card, { seed: 'billing-api' });           // paints now, repaints on resize and theme change
//   const stop = watch(repoCard, { seed: 'web', group: 'shop' }); // a child keeps its parent's palette, hue shifted
//   stop();                                                       // React: return it from the effect

export const BLOB = 190;                  // px, fixed radius: a wider surface gets more blobs, never bigger ones
export const PITCH = 120;                 // px of width per blob
export const BLEED = 40;                  // px the blob layer overflows each side (its CSS inset is -40px)
export const ALPHAS = [0.75, 0.65, 0.6];  // cycled per blob

export const COLORS = {
  light: { blob: (h, a) => `hsl(${h} 90% 60% / ${a})`, base: (h) => `hsl(${h} 60% 90%)` },
  dark: { blob: (h, a) => `hsl(${h} 80% 48% / ${a})`, base: (h) => `hsl(${h} 30% 18%)` },
};

/** FNV-1a over the string's code points. */
export function seed(str) {
  let h = 0x811c9dc5;
  for (const c of String(str)) { h ^= c.codePointAt(0); h = Math.imul(h, 0x01000193) >>> 0; }
  return h;
}

/** Small seeded PRNG, uniform in [0, 1). */
export function rng(n) {
  return () => { n = (Math.imul(n ^ (n >>> 15), 0x2c1b3c6d) + 0x6d2b79f5) >>> 0; return n / 4294967296; };
}

/**
 * Three related hues, never a rainbow. The group (parent) owns the palette; a key inside it shifts the base hue by
 * (seed(key) mod 50) - 25 degrees, so the children of one parent read as family. Returns the PRNG so the caller keeps
 * drawing from the same sequence: the layout depends on that order.
 */
export function palette(key, group) {
  if (key == null || key === '') throw new Error('glass: a seed (the item name) is required');
  const r = rng(seed(group || key));
  let h1 = r() * 360;
  const spread = 35 + r() * 50, dir = r() < 0.5 ? -1 : 1;
  if (group && key && key !== group) h1 = (h1 + (seed(key) % 50) - 25 + 360) % 360;
  return { r, h1, hues: [h1, (h1 + dir * spread + 360) % 360, (h1 - dir * spread * 0.7 + 360) % 360] };
}

/** 'dark' or 'light': a forced <html data-theme> wins over the OS setting. */
export function currentTheme(doc = globalThis.document, matchMedia = globalThis.matchMedia) {
  const forced = doc?.documentElement?.dataset?.theme;
  if (forced === 'dark' || forced === 'light') return forced;
  return matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

/**
 * Static layout. Sets --glass-blobs (radial gradients) and --glass-base on el for one theme. Blob count follows
 * the width: n = max(3, round((width + 80) / 120)).
 */
export function paint(el, { seed: key = el.dataset?.seed, group = el.dataset?.group, theme = currentTheme() } = {}) {
  const { r, h1, hues } = palette(key, group);
  const w = el.offsetWidth + 2 * BLEED, h = el.offsetHeight + 2 * BLEED;
  const n = Math.max(3, Math.round(w / PITCH));
  const c = COLORS[theme === 'dark' ? 'dark' : 'light'];
  const blobs = [];
  for (let i = 0; i < n; i++) {
    const x = Math.round(r() * w), y = Math.round((0.1 + r() * 0.8) * h), hue = Math.round(hues[i % 3]);
    blobs.push(`radial-gradient(circle ${BLOB}px at ${x}px ${y}px, ${c.blob(hue, ALPHAS[i % 3])}, transparent)`);
  }
  el.style.setProperty('--glass-blobs', blobs.join(','));
  el.style.setProperty('--glass-base', c.base(Math.round(h1)));
}

/** Calls fn when the resolved theme may have changed (data-theme on <html>, or the OS look). Returns unsubscribe. */
export function onThemeChange(fn, doc = globalThis.document) {
  const win = doc.defaultView;
  const mq = win.matchMedia('(prefers-color-scheme: dark)');
  const mo = new win.MutationObserver(fn);
  mo.observe(doc.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  mq.addEventListener('change', fn);
  return () => { mo.disconnect(); mq.removeEventListener('change', fn); };
}

/** paint() now, and again on resize and on theme change. Returns stop(), which removes every observer. */
export function watch(el, opts = {}) {
  const doc = el.ownerDocument, win = doc.defaultView;
  const repaint = () => paint(el, { ...opts, theme: opts.theme || currentTheme(doc, win.matchMedia.bind(win)) });
  let w = -1, h = -1;
  const ro = new win.ResizeObserver(() => {
    if (el.offsetWidth === w && el.offsetHeight === h) return;
    w = el.offsetWidth; h = el.offsetHeight; repaint();
  });
  ro.observe(el);
  const unTheme = onThemeChange(repaint, doc);
  repaint();
  return () => { ro.disconnect(); unTheme(); };
}
