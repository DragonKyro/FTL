import { SPECIES } from '@/game/data';
import type { CrewArt, SpeciesId } from '@/game/types';
import { canvas, mix, rgba, shade } from './kit';

// Crew sprites. Each species' silhouette is drawn from a few parameters
// (shape, colours, eyes, glow, tattoos) in side view, animated in four poses.
// Frames are painted once into small canvases and blitted.

export type Pose = 'idle' | 'walk' | 'work' | 'fight';
const FRAMES = 8;
export const SPRITE = 44; // logical px box

const cache = new Map<string, HTMLCanvasElement>();

export function crewSprite(species: SpeciesId, pose: Pose, t: number, face: 1 | -1, tint?: string): HTMLCanvasElement {
  const frame = Math.floor((t * (pose === 'walk' ? 9 : pose === 'fight' ? 7 : pose === 'work' ? 6 : 2.2)) % FRAMES);
  const k = `${species}|${pose}|${frame}|${face}|${tint ?? ''}`;
  let c = cache.get(k);
  if (!c) {
    const art = SPECIES[species]?.art ?? SPECIES.sapien.art;
    const { c: cv, g } = canvas(SPRITE, SPRITE);
    g.translate(SPRITE / 2, SPRITE * 0.78);
    if (face < 0) g.scale(-1, 1);
    drawFigure(g, art, pose, frame / FRAMES, tint);
    c = cv;
    cache.set(k, c);
  }
  return c;
}

/** Large bust for dialogs (data URL). */
const portraitCache = new Map<string, string>();
export function portraitUrl(species: SpeciesId, size = 120, bg = '#0d1422'): string {
  const k = `${species}|${size}|${bg}`;
  let u = portraitCache.get(k);
  if (!u) {
    const art = SPECIES[species]?.art ?? SPECIES.sapien.art;
    const { c, g } = canvas(size, size, 2);
    const gr = g.createRadialGradient(size / 2, size * 0.45, 4, size / 2, size / 2, size * 0.7);
    gr.addColorStop(0, mix(bg, art.accent, 0.35));
    gr.addColorStop(1, bg);
    g.fillStyle = gr;
    g.fillRect(0, 0, size, size);
    // Head-and-shoulders framing (floating species sit lower, so lift them).
    const floating = art.shape === 'wisp' || art.shape === 'radiant';
    g.translate(size / 2, size * (floating ? 1.12 : 1.3));
    g.scale(size / 24, size / 24);
    drawFigure(g, art, 'idle', 0.2);
    u = c.toDataURL();
    portraitCache.set(k, u);
  }
  return u;
}

const TAU = Math.PI * 2;

function limb(g: CanvasRenderingContext2D, x0: number, y0: number, x1: number, y1: number, w: number, color: string) {
  g.strokeStyle = color;
  g.lineWidth = w;
  g.lineCap = 'round';
  g.beginPath();
  g.moveTo(x0, y0);
  g.lineTo(x1, y1);
  g.stroke();
}

function blob(g: CanvasRenderingContext2D, x: number, y: number, rx: number, ry: number, top: string, bottom: string) {
  const gr = g.createLinearGradient(0, y - ry, 0, y + ry);
  gr.addColorStop(0, top);
  gr.addColorStop(1, bottom);
  g.fillStyle = gr;
  g.beginPath();
  g.ellipse(x, y, rx, ry, 0, 0, TAU);
  g.fill();
}

function eyes(g: CanvasRenderingContext2D, x: number, y: number, art: CrewArt, size = 1) {
  const kind = art.eyes ?? 'normal';
  if (kind === 'none') return;
  if (kind === 'visor') {
    g.fillStyle = '#0a0e16';
    g.fillRect(x - 1.2 * size, y - 1.3 * size, 5 * size, 2.4 * size);
    g.fillStyle = art.accent;
    g.globalAlpha = 0.95;
    g.fillRect(x - 0.6 * size, y - 0.6 * size, 3.6 * size, 1.1 * size);
    g.globalAlpha = 1;
    return;
  }
  if (kind === 'many') {
    g.fillStyle = art.accent;
    for (const [dx, dy] of [[0, -1], [2, -1.6], [2.4, 0.4], [0.6, 1]]) {
      g.beginPath();
      g.arc(x + dx * size, y + dy * size, 0.65 * size, 0, TAU);
      g.fill();
    }
    return;
  }
  const col = kind === 'silver' ? '#e8eeff' : kind === 'glow' ? art.accent : '#10131a';
  if (kind === 'glow' || kind === 'silver') {
    g.fillStyle = rgba(col, 0.35);
    g.beginPath();
    g.arc(x + 1.6 * size, y, 2.2 * size, 0, TAU);
    g.fill();
  }
  g.fillStyle = kind === 'normal' ? '#f4f6fa' : col;
  g.beginPath();
  g.ellipse(x + 1.6 * size, y, 1.05 * size, 1.25 * size, 0, 0, TAU);
  g.fill();
  if (kind === 'normal') {
    g.fillStyle = '#10131a';
    g.beginPath();
    g.arc(x + 2 * size, y + 0.1 * size, 0.6 * size, 0, TAU);
    g.fill();
  }
}

/**
 * Draw a figure with feet at (0,0), facing +x, ~28 px tall. `p` is the
 * animation phase 0..1 within the pose cycle.
 */
export function drawFigure(g: CanvasRenderingContext2D, art: CrewArt, pose: Pose, p: number, tint?: string): void {
  const body = tint ? mix(art.body, tint, 0.55) : art.body;
  const dark = tint ? mix(art.shade, tint, 0.4) : art.shade;
  const acc = art.accent;
  const sw = Math.sin(p * TAU);
  const cw = Math.cos(p * TAU);
  const bob = pose === 'walk' ? Math.abs(sw) * 1.2 : pose === 'idle' ? sw * 0.5 : 0;
  // shadow
  g.fillStyle = 'rgba(0,0,0,0.35)';
  g.beginPath();
  g.ellipse(0, 0.5, 7.5, 2, 0, 0, TAU);
  g.fill();
  const legSwing = pose === 'walk' ? sw * 4 : 0;
  const armA = pose === 'walk' ? -sw * 4 : pose === 'work' ? (p < 0.5 ? 5 : 2) : pose === 'fight' ? (p < 0.35 ? 9 : 1) : sw * 0.6;
  const armB = pose === 'walk' ? sw * 4 : pose === 'work' ? (p < 0.5 ? 2 : 5) : pose === 'fight' ? (p < 0.35 ? -1 : 4) : -sw * 0.6;
  const workY = pose === 'work' ? (p < 0.5 ? -2 : 0) : 0;
  const s = art.shape;

  if (s === 'wisp' || s === 'radiant') {
    // floating beings
    const fy = -10 - Math.sin(p * TAU) * 1.4;
    if (s === 'radiant') {
      g.fillStyle = rgba(acc, 0.18);
      g.fillRect(-4, fy, 8, -fy);
      for (let i = 0; i < 5; i++) {
        const x = -5 + i * 2.5;
        g.strokeStyle = rgba(body, 0.85);
        g.lineWidth = 1.2;
        g.beginPath();
        g.moveTo(x, fy + 2);
        g.quadraticCurveTo(x + Math.sin(p * TAU + i) * 2.5, fy + 7, x + Math.sin(p * TAU + i + 1) * 1.5, fy + 11);
        g.stroke();
      }
      g.fillStyle = rgba(acc, 0.3);
      g.beginPath();
      g.arc(0, fy - 4, 10, 0, TAU);
      g.fill();
      blob(g, 0, fy - 3, 8, 6.5, shade(body, 0.25), dark);
      g.fillStyle = rgba('#ffffff', 0.5);
      g.beginPath();
      g.ellipse(-2, fy - 6, 3, 1.5, -0.4, 0, TAU);
      g.fill();
      eyes(g, 1, fy - 3, art, 0.9);
      return;
    }
    // wisp: tapering tail
    g.fillStyle = rgba(acc, 0.25);
    g.beginPath();
    g.arc(0, fy - 8, 10, 0, TAU);
    g.fill();
    const tail = g.createLinearGradient(0, fy, 0, -1);
    tail.addColorStop(0, rgba(body, 0.95));
    tail.addColorStop(1, rgba(body, 0));
    g.fillStyle = tail;
    g.beginPath();
    g.moveTo(-5, fy - 2);
    g.quadraticCurveTo(-3 + Math.sin(p * TAU) * 2, fy + 6, Math.sin(p * TAU + 1) * 2, -1);
    g.quadraticCurveTo(3 + Math.sin(p * TAU) * 2, fy + 6, 5, fy - 2);
    g.fill();
    blob(g, 0, fy - 5, 5.2, 6.5, shade(body, 0.2), dark);
    limb(g, -1, fy - 6, -4 + armB * 0.5, fy - 1, 2, body);
    limb(g, 2, fy - 6, 5 + armA * 0.4, fy - 1 + workY, 2, body);
    blob(g, 0.5, fy - 13, 4.2, 4.2, shade(body, 0.3), body);
    eyes(g, 0.4, fy - 13, art);
    return;
  }

  if (s === 'hexapod') {
    const by = -7 - bob * 0.5;
    for (let i = 0; i < 3; i++) {
      const ph = Math.sin(p * TAU + i * 2.1) * (pose === 'walk' ? 3 : 0.5);
      const lx = -5 + i * 4;
      limb(g, lx, by + 1, lx - 2 + ph, 0, 1.6, dark);
      limb(g, lx + 1, by + 1, lx + 3 - ph, 0, 1.6, shade(dark, -0.2));
    }
    blob(g, -1, by, 9, 4, shade(body, 0.15), dark);
    g.fillStyle = rgba(acc, 0.6);
    for (let i = 0; i < 4; i++) g.fillRect(-7 + i * 3.5, by - 3.5, 1.4, 1);
    // raised front with scythe arms
    blob(g, 6, by - 6, 3.6, 5, shade(body, 0.2), body);
    limb(g, 7, by - 8, 11 + armA * 0.5, by - 12 + (pose === 'fight' && p < 0.35 ? 6 : 0), 1.8, shade(body, -0.1));
    limb(g, 11 + armA * 0.5, by - 12 + (pose === 'fight' && p < 0.35 ? 6 : 0), 13, by - 7, 1.4, acc);
    blob(g, 8, by - 13, 3.4, 3, shade(body, 0.3), body);
    eyes(g, 7.4, by - 13.4, art, 0.8);
    return;
  }

  // legged bipeds
  const tall = s === 'tall' ? 1.15 : s === 'stout' || s === 'construct' ? 0.85 : s === 'fungal' ? 0.85 : 1;
  const wide = s === 'stout' || s === 'construct' ? 1.3 : s === 'ape' ? 1.25 : s === 'tall' ? 0.85 : s === 'crystal' ? 1.15 : 1;
  const hip = -9 * tall - bob;
  const legW = s === 'construct' || s === 'stout' ? 3 : 2.4;
  limb(g, -1.6 * wide, hip, -1.6 * wide - legSwing, -0.6, legW, shade(dark, -0.15));
  limb(g, 1.6 * wide, hip, 1.6 * wide + legSwing, -0.6, legW, dark);
  // back arm
  const shoulderY = hip - 7.5 * tall;
  const armLen = s === 'ape' ? 9.5 : 7;
  limb(g, -1.5 * wide, shoulderY, -1.5 * wide + armB * 0.6, shoulderY + armLen + workY * 0.5, 2.1, shade(dark, -0.1));
  // torso
  if (s === 'crystal') {
    g.fillStyle = body;
    g.beginPath();
    g.moveTo(-4.5 * wide, hip + 1);
    g.lineTo(-5.2 * wide, shoulderY + 1);
    g.lineTo(0, shoulderY - 2.5);
    g.lineTo(5.2 * wide, shoulderY + 1);
    g.lineTo(4.5 * wide, hip + 1);
    g.closePath();
    g.fill();
    g.fillStyle = rgba('#ffffff', 0.35);
    g.beginPath();
    g.moveTo(-3, hip);
    g.lineTo(0, shoulderY - 1.5);
    g.lineTo(1, hip);
    g.closePath();
    g.fill();
    g.fillStyle = rgba(dark, 0.6);
    g.beginPath();
    g.moveTo(1, hip);
    g.lineTo(0, shoulderY - 1.5);
    g.lineTo(4.5 * wide, hip + 1);
    g.closePath();
    g.fill();
  } else if (s === 'construct') {
    g.fillStyle = dark;
    g.fillRect(-5 * wide, shoulderY - 1, 10 * wide, hip - shoulderY + 2);
    g.fillStyle = body;
    g.fillRect(-4.5 * wide, shoulderY - 0.5, 9 * wide, hip - shoulderY);
    g.fillStyle = rgba(acc, 0.8);
    g.fillRect(-1.2, shoulderY + 2.5, 2.4, 2.4);
    g.strokeStyle = rgba('#000', 0.3);
    g.lineWidth = 0.8;
    g.strokeRect(-4.5 * wide, shoulderY - 0.5, 9 * wide, (hip - shoulderY) / 2);
  } else if (s === 'synthetic') {
    blob(g, 0, (hip + shoulderY) / 2, 4.2 * wide, (hip - shoulderY) / 2 + 1, shade(body, 0.2), dark);
    g.strokeStyle = rgba(acc, 0.9);
    g.lineWidth = 0.8;
    g.beginPath();
    g.moveTo(-3, shoulderY + 2);
    g.lineTo(0, (hip + shoulderY) / 2);
    g.lineTo(3, shoulderY + 2);
    g.stroke();
  } else if (s === 'symbiote') {
    blob(g, 0, (hip + shoulderY) / 2, 5 * wide, (hip - shoulderY) / 2 + 1.5, shade(body, 0.15), dark);
    g.strokeStyle = shade(body, -0.35);
    g.lineWidth = 0.9;
    for (let i = 0; i < 3; i++) {
      g.beginPath();
      g.arc(0, shoulderY + 1 + i * 2.6, 4.6, 0.2, Math.PI - 0.2);
      g.stroke();
    }
    g.strokeStyle = acc;
    g.lineWidth = 1.1;
    g.beginPath();
    g.moveTo(3, shoulderY + 3);
    g.quadraticCurveTo(7 + sw, shoulderY + 1, 6 + cw * 1.5, shoulderY - 3);
    g.stroke();
  } else if (s === 'flame') {
    blob(g, 0, (hip + shoulderY) / 2, 4.6 * wide, (hip - shoulderY) / 2 + 1, shade(body, 0.1), dark);
    g.strokeStyle = acc;
    g.lineWidth = 1;
    g.beginPath();
    g.moveTo(-3, hip - 1);
    g.lineTo(-1, shoulderY + 4);
    g.lineTo(1.5, shoulderY + 6);
    g.lineTo(3, shoulderY + 1);
    g.stroke();
    g.fillStyle = rgba(acc, 0.35);
    g.beginPath();
    g.arc(0, (hip + shoulderY) / 2, 5.5, 0, TAU);
    g.fill();
  } else if (s === 'shade') {
    g.globalAlpha = 0.82;
    blob(g, 0, (hip + shoulderY) / 2, 4.2 * wide, (hip - shoulderY) / 2 + 1.5, shade(body, 0.2), rgba(dark, 0.4));
    g.globalAlpha = 1;
  } else if (s === 'fungal') {
    blob(g, 0, (hip + shoulderY) / 2, 4.8 * wide, (hip - shoulderY) / 2 + 1, shade(body, 0.15), dark);
    g.fillStyle = rgba(acc, 0.7);
    for (const [x, y] of [[-2, 1], [2, 3], [0, -1]]) {
      g.beginPath();
      g.arc(x, shoulderY + 3 + y, 0.8, 0, TAU);
      g.fill();
    }
  } else if (s === 'amphibian') {
    blob(g, 0, (hip + shoulderY) / 2, 4.4 * wide, (hip - shoulderY) / 2 + 1, shade(body, 0.2), dark);
    g.fillStyle = rgba(acc, 0.85);
    for (let i = 0; i < 3; i++) {
      g.beginPath();
      g.arc(-1.5 + i * 1.5, shoulderY + 2 + i * 2, 0.7, 0, TAU);
      g.fill();
    }
  } else {
    // humanoid / tall / stout / ape / triarm / insectoid
    blob(g, 0, (hip + shoulderY) / 2, 4.3 * wide, (hip - shoulderY) / 2 + 1, shade(body, 0.15), dark);
    // uniform band
    g.fillStyle = rgba(acc, 0.85);
    g.fillRect(-4 * wide, hip - 2.3, 8 * wide, 1.6);
    if (s === 'humanoid' || s === 'tall' || s === 'triarm') {
      g.fillStyle = rgba(mix(acc, '#1a2030', 0.5), 0.9);
      g.beginPath();
      g.ellipse(0, (hip + shoulderY) / 2 - 0.5, 3.6 * wide, (hip - shoulderY) / 2 - 0.5, 0, 0, TAU);
      g.fill();
      g.fillStyle = rgba(acc, 0.9);
      g.fillRect(1, shoulderY + 1.5, 1.6, 1.6);
    }
  }
  if (art.tattoo) {
    g.strokeStyle = art.tattoo === 'vellis' ? '#ffd166' : '#e8ecff';
    g.lineWidth = 0.7;
    g.beginPath();
    g.moveTo(-2.5, shoulderY + 1.5);
    g.lineTo(-0.5, shoulderY + 4.5);
    g.lineTo(1.5, shoulderY + 1.5);
    g.stroke();
  }
  // front arm (+ third arm for triarm)
  const handX = 1.6 * wide + armA * 0.7;
  const handY = shoulderY + armLen + workY - (pose === 'fight' && p < 0.35 ? 3 : 0);
  limb(g, 1.6 * wide, shoulderY, handX, handY, 2.3, body);
  if (s === 'triarm') limb(g, 0.5, shoulderY + 3, 4 + armB * 0.5, shoulderY + 7 + workY, 1.8, shade(body, -0.05));
  if (pose === 'work') {
    g.fillStyle = '#d8dde6';
    g.fillRect(handX - 0.5, handY - 2, 1.4, 3.6);
    g.fillStyle = '#ffb347';
    g.fillRect(handX - 0.5, handY - 2.4, 1.4, 0.8);
  }
  if (s === 'ape') {
    g.fillStyle = body;
    g.beginPath();
    g.arc(handX, handY, 1.8, 0, TAU);
    g.fill();
  }
  // head
  const headR = s === 'construct' ? 3.6 : s === 'amphibian' ? 4.4 : s === 'ape' ? 3.4 : s === 'tall' ? 3.5 : 3.9;
  const hy = shoulderY - headR - (s === 'tall' ? 1.6 : 0.4);
  const hx = s === 'ape' ? 1.5 : 0.4;
  if (s === 'construct') {
    g.fillStyle = dark;
    g.fillRect(hx - 4, hy - 3.6, 8, 7);
    g.fillStyle = body;
    g.fillRect(hx - 3.5, hy - 3.1, 7, 6);
    eyes(g, hx - 1.5, hy, art, 0.9);
  } else if (s === 'crystal') {
    g.fillStyle = shade(body, 0.1);
    g.beginPath();
    g.moveTo(hx - 3.5, hy + 2.5);
    g.lineTo(hx - 3, hy - 2.5);
    g.lineTo(hx + 0.5, hy - 4.5);
    g.lineTo(hx + 3.5, hy - 1.5);
    g.lineTo(hx + 3, hy + 3);
    g.closePath();
    g.fill();
    g.fillStyle = rgba('#ffffff', 0.4);
    g.beginPath();
    g.moveTo(hx - 3, hy - 2.5);
    g.lineTo(hx + 0.5, hy - 4.5);
    g.lineTo(hx, hy);
    g.closePath();
    g.fill();
    eyes(g, hx - 0.6, hy, art, 0.8);
  } else {
    blob(g, hx, hy, headR * (s === 'amphibian' ? 1.15 : 1), headR, shade(body, 0.25), body);
    if (s === 'amphibian') {
      g.fillStyle = rgba(acc, 0.7);
      g.beginPath();
      g.moveTo(hx - 3, hy - 3);
      g.quadraticCurveTo(hx - 7, hy - 6, hx - 6, hy + 1);
      g.closePath();
      g.fill();
    }
    if (s === 'fungal') {
      g.fillStyle = shade(acc, -0.25);
      g.beginPath();
      g.ellipse(hx, hy - 2.6, 6, 3.2, 0, Math.PI, TAU);
      g.fill();
      g.fillStyle = rgba('#ffffff', 0.7);
      for (const [x, y] of [[-3, -3.5], [0, -4.6], [3, -3.4]]) {
        g.beginPath();
        g.arc(hx + x, hy + y, 0.8, 0, TAU);
        g.fill();
      }
    }
    if (s === 'flame') {
      for (let i = 0; i < 3; i++) {
        const fx = hx - 2 + i * 2;
        const fh = 3 + Math.sin(p * TAU * 2 + i) * 1.4;
        g.fillStyle = rgba(i === 1 ? '#ffd27a' : acc, 0.9);
        g.beginPath();
        g.moveTo(fx - 1.3, hy - 2.5);
        g.quadraticCurveTo(fx, hy - 2.5 - fh * 1.6, fx + 1.3, hy - 2.5);
        g.fill();
      }
    }
    if (s === 'ape') {
      g.fillStyle = dark;
      g.fillRect(hx - 1, hy - 2.2, 4.5, 1.3);
    }
    if (s === 'triarm') {
      g.fillStyle = '#161a22';
      g.fillRect(hx - 1, hy - 1.6, 5, 2.2);
      g.fillStyle = acc;
      g.fillRect(hx + 0.2, hy - 1, 3.4, 0.8);
    } else eyes(g, hx - 0.3, hy - 0.3, art);
    if (s === 'symbiote') {
      g.fillStyle = shade(body, -0.3);
      g.beginPath();
      g.ellipse(hx - 0.5, hy - 1.6, 4.6, 2.4, 0, Math.PI, TAU);
      g.fill();
    }
    if (art.tattoo) {
      g.strokeStyle = art.tattoo === 'vellis' ? '#c8323c' : '#4d5fd1';
      g.lineWidth = 0.8;
      g.beginPath();
      g.moveTo(hx + 1, hy + 2);
      g.lineTo(hx + 2.5, hy - 2.5);
      g.stroke();
    }
  }
  if (art.glow) {
    g.fillStyle = rgba(acc, 0.12);
    g.beginPath();
    g.arc(0, (hip + hy) / 2, 11, 0, TAU);
    g.fill();
  }
}
