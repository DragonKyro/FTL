import type { SystemId } from '@/game/types';
import { canvas } from './kit';

// Vector glyphs for systems (and a few UI symbols). Drawn centred at (x, y)
// in a box of `s` px. Used on room floors, the power panel and tooltips.

type Draw = (g: CanvasRenderingContext2D, s: number) => void;

const line = (g: CanvasRenderingContext2D, pts: number[][], close = false) => {
  g.beginPath();
  pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
  if (close) g.closePath();
};

const SYS: Record<SystemId, Draw> = {
  shields: (g, s) => {
    line(g, [[0, -s * 0.42], [s * 0.36, -s * 0.28], [s * 0.3, s * 0.12], [0, s * 0.44], [-s * 0.3, s * 0.12], [-s * 0.36, -s * 0.28]], true);
    g.stroke();
    line(g, [[0, -s * 0.22], [s * 0.16, -s * 0.14], [s * 0.13, s * 0.08], [0, s * 0.24], [-s * 0.13, s * 0.08], [-s * 0.16, -s * 0.14]], true);
    g.stroke();
  },
  engines: (g, s) => {
    for (const o of [-0.22, 0.08]) {
      line(g, [[-s * 0.32, (o - 0.12) * s], [0, (o + 0.12) * s], [s * 0.32, (o - 0.12) * s]]);
      g.stroke();
    }
    line(g, [[-s * 0.32, s * 0.28], [0, s * 0.44], [s * 0.32, s * 0.28]]);
    g.stroke();
  },
  oxygen: (g, s) => {
    for (const [x, y, r] of [[-0.12, 0.1, 0.22], [0.2, -0.18, 0.14], [0.22, 0.24, 0.09]]) {
      g.beginPath();
      g.arc(x * s, y * s, r * s, 0, Math.PI * 2);
      g.stroke();
    }
  },
  weapons: (g, s) => {
    g.beginPath();
    g.arc(0, 0, s * 0.3, 0, Math.PI * 2);
    g.stroke();
    for (const [a, b] of [[0, -0.46], [0, 0.46], [-0.46, 0], [0.46, 0]]) {
      line(g, [[a * s * 0.45, b * s * 0.45], [a * s, b * s]]);
      g.stroke();
    }
    g.beginPath();
    g.arc(0, 0, s * 0.06, 0, Math.PI * 2);
    g.fill();
  },
  drones: (g, s) => {
    g.strokeRect(-s * 0.12, -s * 0.12, s * 0.24, s * 0.24);
    for (const [x, y] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
      line(g, [[x * s * 0.12, y * s * 0.12], [x * s * 0.3, y * s * 0.3]]);
      g.stroke();
      g.beginPath();
      g.arc(x * s * 0.33, y * s * 0.33, s * 0.1, 0, Math.PI * 2);
      g.stroke();
    }
  },
  medbay: (g, s) => {
    const a = s * 0.13;
    const b = s * 0.4;
    line(g, [[-a, -b], [a, -b], [a, -a], [b, -a], [b, a], [a, a], [a, b], [-a, b], [-a, a], [-b, a], [-b, -a], [-a, -a]], true);
    g.stroke();
  },
  clonebay: (g, s) => {
    g.beginPath();
    for (let i = 0; i <= 20; i++) {
      const t = i / 20;
      const y = (t - 0.5) * s * 0.9;
      const x = Math.sin(t * Math.PI * 2) * s * 0.22;
      i ? g.lineTo(x, y) : g.moveTo(x, y);
    }
    g.stroke();
    g.beginPath();
    for (let i = 0; i <= 20; i++) {
      const t = i / 20;
      const y = (t - 0.5) * s * 0.9;
      const x = -Math.sin(t * Math.PI * 2) * s * 0.22;
      i ? g.lineTo(x, y) : g.moveTo(x, y);
    }
    g.stroke();
  },
  teleporter: (g, s) => {
    g.beginPath();
    g.ellipse(0, s * 0.3, s * 0.38, s * 0.1, 0, 0, Math.PI * 2);
    g.stroke();
    for (const x of [-0.2, 0, 0.2]) {
      line(g, [[x * s, s * 0.2], [x * s, -s * 0.38]]);
      g.stroke();
    }
  },
  cloaking: (g, s) => {
    g.beginPath();
    g.ellipse(0, 0, s * 0.42, s * 0.22, 0, 0, Math.PI * 2);
    g.stroke();
    g.beginPath();
    g.arc(0, 0, s * 0.1, 0, Math.PI * 2);
    g.fill();
    line(g, [[-s * 0.4, s * 0.38], [s * 0.4, -s * 0.38]]);
    g.stroke();
  },
  hacking: (g, s) => {
    line(g, [[s * 0.1, -s * 0.44], [-s * 0.18, s * 0.04], [s * 0.04, s * 0.04], [-s * 0.1, s * 0.44], [s * 0.2, -s * 0.08], [-s * 0.02, -s * 0.08]], true);
    g.stroke();
  },
  mindcontrol: (g, s) => {
    g.beginPath();
    for (let i = 0; i <= 40; i++) {
      const a = i * 0.45;
      const r = (i / 40) * s * 0.42;
      const x = Math.cos(a) * r;
      const y = Math.sin(a) * r;
      i ? g.lineTo(x, y) : g.moveTo(x, y);
    }
    g.stroke();
  },
  artillery: (g, s) => {
    g.strokeRect(-s * 0.42, -s * 0.12, s * 0.62, s * 0.24);
    g.strokeRect(s * 0.2, -s * 0.06, s * 0.24, s * 0.12);
    g.beginPath();
    g.arc(-s * 0.2, s * 0.24, s * 0.12, 0, Math.PI * 2);
    g.stroke();
  },
  echolens: (g, s) => {
    for (const r of [0.14, 0.28, 0.42]) {
      g.beginPath();
      g.arc(-s * 0.25, 0, r * s, -0.9, 0.9);
      g.stroke();
    }
    g.beginPath();
    g.arc(-s * 0.25, 0, s * 0.05, 0, Math.PI * 2);
    g.fill();
  },
  hullweave: (g, s) => {
    g.beginPath();
    g.moveTo(-s * 0.36, s * 0.36);
    g.quadraticCurveTo(-s * 0.36, -s * 0.36, s * 0.36, -s * 0.36);
    g.quadraticCurveTo(s * 0.36, s * 0.36, -s * 0.36, s * 0.36);
    g.stroke();
    line(g, [[-s * 0.3, s * 0.3], [s * 0.22, -s * 0.22]]);
    g.stroke();
  },
  ward: (g, s) => {
    line(g, [[0, -s * 0.44], [s * 0.36, 0], [0, s * 0.44], [-s * 0.36, 0]], true);
    g.stroke();
    line(g, [[0, -s * 0.22], [s * 0.18, 0], [0, s * 0.22], [-s * 0.18, 0]], true);
    g.stroke();
  },
  gravanchor: (g, s) => {
    line(g, [[0, -s * 0.36], [0, s * 0.36]]);
    g.stroke();
    g.beginPath();
    g.arc(0, -s * 0.36, s * 0.08, 0, Math.PI * 2);
    g.stroke();
    g.beginPath();
    g.arc(0, s * 0.06, s * 0.32, 0.3, Math.PI - 0.3);
    g.stroke();
    line(g, [[-s * 0.18, -s * 0.16], [s * 0.18, -s * 0.16]]);
    g.stroke();
  },
  siphon: (g, s) => {
    line(g, [[-s * 0.4, -s * 0.36], [s * 0.4, -s * 0.36], [s * 0.08, s * 0.04], [s * 0.08, s * 0.4], [-s * 0.08, s * 0.4], [-s * 0.08, s * 0.04]], true);
    g.stroke();
  },
  fabricator: (g, s) => {
    g.beginPath();
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      const r = i % 2 ? s * 0.3 : s * 0.42;
      const x = Math.cos(a) * r;
      const y = Math.sin(a) * r;
      i ? g.lineTo(x, y) : g.moveTo(x, y);
    }
    g.closePath();
    g.stroke();
    g.beginPath();
    g.arc(0, 0, s * 0.12, 0, Math.PI * 2);
    g.stroke();
  },
  armory: (g, s) => {
    line(g, [[-s * 0.38, s * 0.38], [s * 0.3, -s * 0.3]]);
    g.stroke();
    line(g, [[s * 0.38, s * 0.38], [-s * 0.3, -s * 0.3]]);
    g.stroke();
    line(g, [[-s * 0.3, s * 0.14], [-s * 0.14, s * 0.3]]);
    g.stroke();
    line(g, [[s * 0.3, s * 0.14], [s * 0.14, s * 0.3]]);
    g.stroke();
  },
  piloting: (g, s) => {
    g.beginPath();
    g.arc(0, 0, s * 0.32, 0, Math.PI * 2);
    g.stroke();
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      line(g, [[Math.cos(a) * s * 0.1, Math.sin(a) * s * 0.1], [Math.cos(a) * s * 0.44, Math.sin(a) * s * 0.44]]);
      g.stroke();
    }
  },
  sensors: (g, s) => {
    g.beginPath();
    g.arc(0, s * 0.1, s * 0.34, Math.PI * 1.1, Math.PI * 1.9);
    g.stroke();
    g.beginPath();
    g.arc(0, s * 0.1, s * 0.18, Math.PI * 1.1, Math.PI * 1.9);
    g.stroke();
    line(g, [[0, s * 0.1], [s * 0.24, -s * 0.2]]);
    g.stroke();
    g.beginPath();
    g.arc(0, s * 0.1, s * 0.05, 0, Math.PI * 2);
    g.fill();
  },
  doors: (g, s) => {
    g.strokeRect(-s * 0.26, -s * 0.4, s * 0.52, s * 0.8);
    line(g, [[0, -s * 0.4], [0, s * 0.4]]);
    g.stroke();
  },
  battery: (g, s) => {
    g.strokeRect(-s * 0.22, -s * 0.36, s * 0.44, s * 0.76);
    g.fillRect(-s * 0.1, -s * 0.44, s * 0.2, s * 0.08);
    line(g, [[s * 0.06, -s * 0.22], [-s * 0.08, s * 0.02], [s * 0.08, s * 0.02], [-s * 0.06, s * 0.26]]);
    g.stroke();
  },
};

export function drawSysIcon(g: CanvasRenderingContext2D, id: SystemId, x: number, y: number, s: number, color: string, width = Math.max(1, s / 14)): void {
  g.save();
  g.translate(x, y);
  g.strokeStyle = color;
  g.fillStyle = color;
  g.lineWidth = width;
  g.lineCap = 'round';
  g.lineJoin = 'round';
  SYS[id]?.(g, s);
  g.restore();
}

const urlCache = new Map<string, string>();
/** Data-URL of a system icon for React (cached). */
export function sysIconUrl(id: SystemId, color = '#dfe8f4', size = 40): string {
  const k = `${id}|${color}|${size}`;
  let u = urlCache.get(k);
  if (!u) {
    const { c, g } = canvas(size, size, 2);
    drawSysIcon(g, id, size / 2, size / 2, size * 0.86, color, size / 12);
    u = c.toDataURL();
    urlCache.set(k, u);
  }
  return u;
}
