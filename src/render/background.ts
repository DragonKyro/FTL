import { canvas, rgba, seeded, shade, strHash } from './kit';

// Space backdrops: a baked layer of nebula + dust + stars per palette, plus a
// small animated layer (twinkles, drifting near stars) drawn each frame.

export interface Backdrop {
  base: HTMLCanvasElement;
  w: number;
  h: number;
  stars: Array<{ x: number; y: number; r: number; tw: number; c: string; depth: number }>;
}

const cache = new Map<string, Backdrop>();

export function backdrop(key: string, palette: [string, string, string], w: number, h: number, opts: { planet?: boolean; gate?: boolean } = {}): Backdrop {
  const k = `${key}|${palette.join()}|${Math.round(w)}x${Math.round(h)}|${opts.planet}|${opts.gate}`;
  let b = cache.get(k);
  if (b) return b;
  const rnd = seeded(strHash(k));
  const { c, g } = canvas(w, h, 1);
  const [deep, mid, hi] = palette;
  g.fillStyle = deep;
  g.fillRect(0, 0, w, h);
  // nebula: many soft blobs along a couple of curved bands
  for (let band = 0; band < 3; band++) {
    const y0 = h * (0.2 + rnd() * 0.6);
    const amp = h * (0.1 + rnd() * 0.25);
    const ph = rnd() * 6;
    for (let i = 0; i < 60; i++) {
      const t = i / 60;
      const x = t * w * 1.2 - w * 0.1;
      const y = y0 + Math.sin(t * 4 + ph) * amp + (rnd() - 0.5) * h * 0.18;
      const r = (0.08 + rnd() * 0.22) * Math.max(w, h) * (band === 0 ? 1 : 0.7);
      const col = rnd() < 0.7 ? mid : hi;
      const gr = g.createRadialGradient(x, y, 0, x, y, r);
      gr.addColorStop(0, rgba(col, band === 0 ? 0.09 : 0.05));
      gr.addColorStop(1, rgba(col, 0));
      g.fillStyle = gr;
      g.fillRect(x - r, y - r, r * 2, r * 2);
    }
  }
  // dark dust lanes
  for (let i = 0; i < 26; i++) {
    const x = rnd() * w;
    const y = rnd() * h;
    const r = (0.05 + rnd() * 0.14) * w;
    const gr = g.createRadialGradient(x, y, 0, x, y, r);
    gr.addColorStop(0, rgba(shade(deep, -0.6), 0.35));
    gr.addColorStop(1, rgba(deep, 0));
    g.fillStyle = gr;
    g.fillRect(x - r, y - r, r * 2, r * 2);
  }
  // distant stars
  for (let i = 0; i < (w * h) / 900; i++) {
    const x = rnd() * w;
    const y = rnd() * h;
    const a = 0.25 + rnd() * 0.6;
    g.fillStyle = rnd() < 0.15 ? rgba(hi, a) : `rgba(235,240,255,${a})`;
    g.fillRect(x, y, rnd() < 0.08 ? 2 : 1, rnd() < 0.08 ? 2 : 1);
  }
  // a few bright stars with flares
  for (let i = 0; i < 9; i++) {
    const x = rnd() * w;
    const y = rnd() * h;
    const r = 1 + rnd() * 2;
    const gr = g.createRadialGradient(x, y, 0, x, y, r * 8);
    gr.addColorStop(0, 'rgba(255,255,255,0.9)');
    gr.addColorStop(0.15, rgba(hi, 0.4));
    gr.addColorStop(1, rgba(hi, 0));
    g.fillStyle = gr;
    g.fillRect(x - r * 8, y - r * 8, r * 16, r * 16);
    g.strokeStyle = 'rgba(255,255,255,0.35)';
    g.lineWidth = 0.7;
    g.beginPath();
    g.moveTo(x - r * 6, y);
    g.lineTo(x + r * 6, y);
    g.moveTo(x, y - r * 6);
    g.lineTo(x, y + r * 6);
    g.stroke();
  }
  if (opts.planet) {
    const px = w * (0.75 + rnd() * 0.2);
    const py = h * (0.75 + rnd() * 0.3);
    const pr = Math.min(w, h) * (0.25 + rnd() * 0.2);
    const pg = g.createRadialGradient(px - pr * 0.4, py - pr * 0.5, pr * 0.1, px, py, pr);
    pg.addColorStop(0, shade(mid, 0.35));
    pg.addColorStop(0.7, shade(mid, -0.3));
    pg.addColorStop(1, shade(deep, -0.2));
    g.fillStyle = pg;
    g.beginPath();
    g.arc(px, py, pr, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = rgba(hi, 0.35);
    g.lineWidth = 3;
    g.beginPath();
    g.arc(px, py, pr + 2, Math.PI * 1.05, Math.PI * 1.6);
    g.stroke();
  }
  if (opts.gate) drawGate(g, w * 0.58, h * 0.16, Math.min(w, h) * 0.12, hi, 0, 0.2);
  const stars: Backdrop['stars'] = [];
  for (let i = 0; i < 70; i++) stars.push({ x: rnd() * w, y: rnd() * h, r: 0.6 + rnd() * 1.4, tw: rnd() * 6, c: rnd() < 0.3 ? hi : '#ffffff', depth: 0.2 + rnd() * 0.8 });
  b = { base: c, w, h, stars };
  cache.set(k, b);
  if (cache.size > 12) cache.delete(cache.keys().next().value!);
  return b;
}

export function drawBackdrop(g: CanvasRenderingContext2D, b: Backdrop, w: number, h: number, t: number, drift = 6): void {
  g.drawImage(b.base, 0, 0, w, h);
  for (const s of b.stars) {
    const a = 0.55 + 0.45 * (0.5 + 0.5 * Math.sin(t * 0.6 + s.tw));
    const x = (((s.x - t * drift * s.depth) % w) + w) % w;
    g.fillStyle = rgba(s.c, a * 0.9);
    g.fillRect(x, s.y, s.r, s.r);
  }
}

/** A Helix Gate: two counter-rotating segmented rings with a glowing throat. */
/**
 * `failing` (0..1) makes segments slowly dim and brighten, each on its own
 * phase. Never random per frame: that strobes.
 */
export function drawGate(g: CanvasRenderingContext2D, x: number, y: number, r: number, color: string, t: number, failing = 0): void {
  const throat = g.createRadialGradient(x, y, 0, x, y, r * 0.9);
  throat.addColorStop(0, rgba('#ffffff', 0.5 * (1 - failing)));
  throat.addColorStop(0.3, rgba(color, 0.35 * (1 - failing * 0.5)));
  throat.addColorStop(1, rgba(color, 0));
  g.fillStyle = throat;
  g.beginPath();
  g.arc(x, y, r, 0, Math.PI * 2);
  g.fill();
  for (let ring = 0; ring < 2; ring++) {
    const rr = r * (ring ? 0.72 : 1);
    const segs = ring ? 9 : 14;
    const rot = t * (ring ? -0.25 : 0.15);
    g.lineWidth = r * (ring ? 0.05 : 0.08);
    for (let i = 0; i < segs; i++) {
      const a0 = rot + (i / segs) * Math.PI * 2;
      const a1 = a0 + (Math.PI * 2) / segs - 0.12;
      // Slow, smooth per-segment fade (period ~10-20 s), deeper when failing harder.
      const wave = 0.5 + 0.5 * Math.sin(t * (0.3 + (i % 3) * 0.1) + i * 2.3 + ring * 1.1);
      const dim = failing > 0 ? 1 - Math.min(0.85, failing * 1.6) * wave * wave : 1;
      g.strokeStyle = rgba(ring ? color : '#cfd8e8', (ring ? 0.8 : 0.65) * dim);
      g.beginPath();
      g.arc(x, y, rr, a0, a1);
      g.stroke();
    }
  }
  g.strokeStyle = rgba(color, 0.25);
  g.lineWidth = 1;
  g.beginPath();
  g.ellipse(x, y, r * 1.18, r * 0.36, 0.5, 0, Math.PI * 2);
  g.stroke();
}
