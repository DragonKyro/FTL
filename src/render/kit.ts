// Art kit: colour maths, offscreen canvases, seeded noise, glow helpers.
// Everything visual is procedural Canvas 2D — there are no image files.

export const DPR = () => Math.min(2.5, Math.max(1, typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1));

export function canvas(w: number, h: number, scale = DPR()): { c: HTMLCanvasElement; g: CanvasRenderingContext2D; scale: number } {
  const c = document.createElement('canvas');
  c.width = Math.max(1, Math.ceil(w * scale));
  c.height = Math.max(1, Math.ceil(h * scale));
  const g = c.getContext('2d')!;
  g.scale(scale, scale);
  return { c, g, scale };
}

// ── colour ──

export function hex(c: string): [number, number, number] {
  const h = c.replace('#', '');
  const v = h.length === 3 ? h.split('').map((x) => x + x).join('') : h;
  return [parseInt(v.slice(0, 2), 16), parseInt(v.slice(2, 4), 16), parseInt(v.slice(4, 6), 16)];
}
const to2 = (n: number) => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, '0');
export const rgbHex = (r: number, g: number, b: number) => `#${to2(r)}${to2(g)}${to2(b)}`;
export function mix(a: string, b: string, t: number): string {
  const [r1, g1, b1] = hex(a);
  const [r2, g2, b2] = hex(b);
  return rgbHex(r1 + (r2 - r1) * t, g1 + (g2 - g1) * t, b1 + (b2 - b1) * t);
}
export const shade = (c: string, t: number) => (t >= 0 ? mix(c, '#ffffff', t) : mix(c, '#000000', -t));
export function rgba(c: string, a: number): string {
  const [r, g, b] = hex(c);
  return `rgba(${r},${g},${b},${a})`;
}

// ── seeded noise ──

export function seeded(seed: number) {
  let s = seed >>> 0 || 1;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const strHash = (s: string) => {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
};

// ── glow ──

export function glow(g: CanvasRenderingContext2D, x: number, y: number, r: number, color: string, a = 1): void {
  const grad = g.createRadialGradient(x, y, 0, x, y, r);
  grad.addColorStop(0, rgba(color, a));
  grad.addColorStop(0.35, rgba(color, a * 0.45));
  grad.addColorStop(1, rgba(color, 0));
  g.fillStyle = grad;
  g.beginPath();
  g.arc(x, y, r, 0, Math.PI * 2);
  g.fill();
}

/** Cached soft glow sprite (cheap to blit every frame). */
const glowCache = new Map<string, HTMLCanvasElement>();
export function glowSprite(color: string, r = 32): HTMLCanvasElement {
  const k = `${color}|${r}`;
  let s = glowCache.get(k);
  if (!s) {
    const { c, g } = canvas(r * 2, r * 2, 1);
    glow(g, r, r, r, color, 1);
    s = c;
    glowCache.set(k, s);
  }
  return s;
}

export function blitGlow(g: CanvasRenderingContext2D, color: string, x: number, y: number, r: number, a = 1): void {
  const s = glowSprite(color);
  g.globalAlpha = a;
  g.drawImage(s, x - r, y - r, r * 2, r * 2);
  g.globalAlpha = 1;
}

export function roundRect(g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number): void {
  const rr = Math.min(r, w / 2, h / 2);
  g.beginPath();
  g.moveTo(x + rr, y);
  g.arcTo(x + w, y, x + w, y + h, rr);
  g.arcTo(x + w, y + h, x, y + h, rr);
  g.arcTo(x, y + h, x, y, rr);
  g.arcTo(x, y, x + w, y, rr);
  g.closePath();
}

export const ease = {
  out: (t: number) => 1 - Math.pow(1 - t, 3),
  in: (t: number) => t * t * t,
  inOut: (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
};
