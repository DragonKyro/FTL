import { layoutBounds } from '@/game/sim/layoutGeom';
import type { HullStyle, ShipLayoutDef, SystemId } from '@/game/types';
import { drawSysIcon } from './icons';
import { canvas, mix, rgba, seeded, shade, strHash } from './kit';

// Procedural hull painter. A ship's silhouette grows out of its room layout,
// then a hull style adds a nose, fins, nacelles and a plating pattern. Hull
// and interior floor are baked once per (ship, tile size) and blitted.

export interface ShipArtInput {
  key: string;
  layout: ShipLayoutDef;
  roomSys: Array<SystemId | null>;
  style: string;
  paint: { hull: string; panel: string; trim: string; glow: string };
}

export interface ShipArt {
  hull: HTMLCanvasElement;
  floor: HTMLCanvasElement;
  /** Logical size of the canvases. */
  w: number;
  h: number;
  /** Tile size (logical px). */
  T: number;
  /** Logical px of tile (0,0)'s top-left corner. */
  ox: number;
  oy: number;
  mounts: Array<{ x: number; y: number; up: boolean }>;
  engines: Array<{ x: number; y: number; r: number }>;
  lights: Array<{ x: number; y: number; c: string; p: number }>;
  /** Shield ellipse centre/radii (logical px). */
  cx: number;
  cy: number;
  rx: number;
  ry: number;
  eye?: { x: number; y: number; r: number };
}

type Nose = 'point' | 'blunt' | 'round' | 'beak' | 'spire' | 'fork' | 'pod' | 'eye' | 'ram';
type Fin = 'swept' | 'none' | 'crescent' | 'spikes' | 'blade' | 'leaf' | 'sails' | 'hex' | 'shards' | 'stub';
type Plate = 'panels' | 'ribs' | 'organic' | 'hex' | 'patch' | 'crystal' | 'scars' | 'smooth' | 'filigree' | 'containers' | 'rays' | 'plates';

interface StyleP {
  nose: Nose;
  noseLen: number;
  noseH: number;
  fin: Fin;
  fin2?: Fin;
  finSize: number;
  nacelles: number;
  nacLen: number;
  plate: Plate;
  round: number;
  spine?: boolean;
  rings?: number;
}

const STYLES: Record<HullStyle, StyleP> = {
  courier: { nose: 'point', noseLen: 2.4, noseH: 0.55, fin: 'swept', finSize: 1.1, nacelles: 2, nacLen: 1.5, plate: 'panels', round: 0.5 },
  consilium: { nose: 'round', noseLen: 2.0, noseH: 0.7, fin: 'swept', finSize: 1.3, nacelles: 2, nacLen: 1.4, plate: 'panels', round: 0.7 },
  cathedral: { nose: 'spire', noseLen: 2.8, noseH: 0.4, fin: 'spikes', finSize: 1.7, nacelles: 2, nacLen: 1.2, plate: 'filigree', round: 0.4 },
  concordat: { nose: 'ram', noseLen: 2.4, noseH: 0.5, fin: 'blade', finSize: 1.4, nacelles: 3, nacLen: 1.6, plate: 'ribs', round: 0.15, spine: true },
  blade: { nose: 'point', noseLen: 2.6, noseH: 0.42, fin: 'blade', finSize: 1.5, nacelles: 2, nacLen: 1.6, plate: 'ribs', round: 0.2, spine: true },
  brute: { nose: 'blunt', noseLen: 1.4, noseH: 0.8, fin: 'spikes', finSize: 0.8, nacelles: 3, nacLen: 1.3, plate: 'plates', round: 0.2 },
  mhirsa: { nose: 'ram', noseLen: 1.8, noseH: 0.75, fin: 'stub', finSize: 1.0, nacelles: 3, nacLen: 1.4, plate: 'plates', round: 0.25 },
  garden: { nose: 'pod', noseLen: 2.0, noseH: 0.75, fin: 'leaf', finSize: 1.6, nacelles: 0, nacLen: 1, plate: 'organic', round: 1.0 },
  patchwork: { nose: 'fork', noseLen: 1.9, noseH: 0.6, fin: 'swept', fin2: 'spikes', finSize: 1.0, nacelles: 2, nacLen: 1.4, plate: 'patch', round: 0.3 },
  ark: { nose: 'round', noseLen: 1.6, noseH: 0.85, fin: 'stub', finSize: 0.7, nacelles: 4, nacLen: 1.5, plate: 'ribs', round: 0.8, rings: 3 },
  regal: { nose: 'point', noseLen: 2.8, noseH: 0.42, fin: 'crescent', finSize: 1.7, nacelles: 2, nacLen: 1.4, plate: 'filigree', round: 0.6 },
  lattice: { nose: 'point', noseLen: 2.0, noseH: 0.5, fin: 'hex', finSize: 1.2, nacelles: 2, nacLen: 1.0, plate: 'hex', round: 0.1 },
  warden: { nose: 'eye', noseLen: 2.2, noseH: 0.85, fin: 'crescent', finSize: 1.1, nacelles: 0, nacLen: 1, plate: 'smooth', round: 1.0 },
  shrike: { nose: 'beak', noseLen: 2.7, noseH: 0.5, fin: 'blade', finSize: 1.6, nacelles: 2, nacLen: 1.5, plate: 'panels', round: 0.3 },
  veil: { nose: 'round', noseLen: 1.8, noseH: 0.6, fin: 'sails', finSize: 1.9, nacelles: 2, nacLen: 1.2, plate: 'smooth', round: 0.8 },
  cinder: { nose: 'ram', noseLen: 2.1, noseH: 0.5, fin: 'spikes', finSize: 1.3, nacelles: 2, nacLen: 1.4, plate: 'scars', round: 0.2 },
  verge: { nose: 'blunt', noseLen: 1.6, noseH: 0.75, fin: 'none', finSize: 0.5, nacelles: 3, nacLen: 1.4, plate: 'containers', round: 0.3 },
  pirate: { nose: 'fork', noseLen: 2.1, noseH: 0.5, fin: 'spikes', finSize: 1.1, nacelles: 2, nacLen: 1.5, plate: 'patch', round: 0.25 },
  andrachen: { nose: 'round', noseLen: 2.4, noseH: 0.5, fin: 'crescent', finSize: 1.5, nacelles: 2, nacLen: 1.4, plate: 'filigree', round: 0.8 },
  outerlight: { nose: 'point', noseLen: 2.6, noseH: 0.35, fin: 'shards', finSize: 2.0, nacelles: 0, nacLen: 1, plate: 'rays', round: 0.9 },
};

const cache = new Map<string, ShipArt>();

export function shipArt(input: ShipArtInput, T: number): ShipArt {
  const k = `${input.key}|${input.style}|${input.roomSys.join(',')}|${T}`;
  let a = cache.get(k);
  if (!a) {
    a = paint(input, T);
    cache.set(k, a);
    if (cache.size > 60) cache.delete(cache.keys().next().value!);
  }
  return a;
}

function paint(input: ShipArtInput, T: number): ShipArt {
  const st = STYLES[input.style as HullStyle] ?? STYLES.courier;
  const b = layoutBounds(input.layout);
  const ML = 3.4;
  const MR = st.noseLen + 1.4;
  const MV = Math.max(2.2, st.finSize + 1.1);
  const w = (b.w + ML + MR) * T;
  const h = (b.h + MV * 2) * T;
  const ox = (ML - b.x0) * T;
  const oy = (MV - b.y0) * T;
  const X = (tx: number) => ox + tx * T;
  const Y = (ty: number) => oy + ty * T;
  const rnd = seeded(strHash(input.key));
  const P = input.paint;
  const X0 = b.x0;
  const X1 = b.x1;
  const Y0 = b.y0;
  const Y1 = b.y1;
  const H = Y1 - Y0;
  const mid = (Y0 + Y1) / 2;
  const PAD = 0.42;
  /** Outer hull edge (tile units) over the column range [xa, xb). */
  const edgeY = (xa: number, xb: number, top: boolean): number => {
    const cov = input.layout.rooms.filter((r) => r.x < xb && r.x + r.w > xa);
    if (!cov.length) return top ? mid - H * 0.32 : mid + H * 0.32;
    return top ? Math.min(...cov.map((r) => r.y)) - PAD : Math.max(...cov.map((r) => r.y + r.h)) + PAD;
  };

  // ── silhouette ──
  const sil = new Path2D();
  const pad = 0.42;
  for (const r of input.layout.rooms) rr(sil, X(r.x - pad), Y(r.y - pad), (r.w + pad * 2) * T, (r.h + pad * 2) * T, T * (0.25 + st.round * 0.5));
  // keel band joining everything
  rr(sil, X(X0 - 0.2), Y(mid - H * 0.32), (b.w + 0.4) * T, H * 0.64 * T, T * 0.5);
  // nose
  const nH = H * st.noseH;
  const nx = X1 + pad - 0.1;
  switch (st.nose) {
    case 'point':
      poly(sil, [[X(nx - 0.6), Y(mid - nH / 2)], [X(nx + st.noseLen * 0.55), Y(mid - nH * 0.18)], [X(nx + st.noseLen), Y(mid)], [X(nx + st.noseLen * 0.55), Y(mid + nH * 0.18)], [X(nx - 0.6), Y(mid + nH / 2)]]);
      break;
    case 'round':
      sil.ellipse(X(nx - 0.2), Y(mid), st.noseLen * T, (nH / 2) * T, 0, 0, Math.PI * 2);
      break;
    case 'blunt':
      rr(sil, X(nx - 0.8), Y(mid - nH / 2), (st.noseLen + 0.8) * T, nH * T, T * 0.45);
      break;
    case 'ram':
      rr(sil, X(nx - 0.8), Y(mid - nH / 2), (st.noseLen * 0.55 + 0.8) * T, nH * T, T * 0.2);
      poly(sil, [[X(nx + st.noseLen * 0.5), Y(mid - nH * 0.22)], [X(nx + st.noseLen + 0.3), Y(mid)], [X(nx + st.noseLen * 0.5), Y(mid + nH * 0.22)]]);
      break;
    case 'beak': {
      const pth = new Path2D();
      pth.moveTo(X(nx - 0.8), Y(mid - nH / 2));
      pth.quadraticCurveTo(X(nx + st.noseLen * 0.8), Y(mid - nH * 0.55), X(nx + st.noseLen), Y(mid + nH * 0.2));
      pth.quadraticCurveTo(X(nx + st.noseLen * 0.4), Y(mid + nH * 0.2), X(nx - 0.8), Y(mid + nH / 2));
      pth.closePath();
      sil.addPath(pth);
      break;
    }
    case 'spire':
      poly(sil, [[X(nx - 0.6), Y(mid - nH / 2)], [X(nx + st.noseLen), Y(mid)], [X(nx - 0.6), Y(mid + nH / 2)]]);
      sil.ellipse(X(nx + 0.2), Y(mid), 0.55 * T, nH * 0.75 * T, 0, 0, Math.PI * 2);
      break;
    case 'fork':
      poly(sil, [[X(nx - 0.6), Y(mid - nH / 2)], [X(nx + st.noseLen), Y(mid - nH * 0.36)], [X(nx + st.noseLen * 0.4), Y(mid - nH * 0.05)], [X(nx - 0.4), Y(mid)]]);
      poly(sil, [[X(nx - 0.6), Y(mid + nH / 2)], [X(nx + st.noseLen * 0.9), Y(mid + nH * 0.36)], [X(nx + st.noseLen * 0.4), Y(mid + nH * 0.05)], [X(nx - 0.4), Y(mid)]]);
      break;
    case 'pod':
      sil.ellipse(X(nx + st.noseLen * 0.25), Y(mid), st.noseLen * 0.9 * T, (nH / 2) * T, 0, 0, Math.PI * 2);
      break;
    case 'eye':
      sil.ellipse(X(nx), Y(mid), st.noseLen * T, (nH / 2) * T, 0, 0, Math.PI * 2);
      break;
  }
  // rear engine block
  rr(sil, X(X0 - pad - 0.9), Y(mid - H * 0.38), 1.6 * T, H * 0.76 * T, T * 0.35);
  const engines: ShipArt['engines'] = [];
  const nacY: number[] = [];
  for (let i = 0; i < st.nacelles; i++) nacY.push(st.nacelles === 1 ? mid : Y0 + 0.4 + (i / (st.nacelles - 1)) * (H - 0.8));
  for (const ny of nacY) {
    rr(sil, X(X0 - pad - st.nacLen - 0.3), Y(ny - 0.32), (st.nacLen + 0.9) * T, 0.64 * T, T * 0.28);
    engines.push({ x: X(X0 - pad - st.nacLen - 0.35), y: Y(ny), r: T * 0.75 });
  }
  if (!st.nacelles) engines.push({ x: X(X0 - pad - 0.9), y: Y(mid), r: T * 1.1 });
  // fins
  const fins = (f: Fin, top: boolean) => {
    const s = top ? -1 : 1;
    const fs = st.finSize;
    // e(xa, xb)(ty): a y on the hull edge over [xa, xb), pushed ty tiles outward.
    const at = (xa: number, xb: number) => {
      const edge = Y(edgeY(xa, xb, top));
      return (ty: number) => edge + s * ty * T;
    };
    switch (f) {
      case 'swept': {
        const e = at(X0 + 0.3, X0 + 2.8);
        poly(sil, [[X(X0 + 0.3), e(-0.3)], [X(X0 - 1.0), e(fs)], [X(X0 + 0.8), e(fs * 0.85)], [X(X0 + 2.8), e(-0.3)]]);
        break;
      }
      case 'blade': {
        const e = at(X0 + 0.6, X0 + 3.4);
        poly(sil, [[X(X0 + 0.6), e(-0.3)], [X(X0 + 2.4), e(fs)], [X(X0 + 4.4), e(fs * 1.05)], [X(X0 + 3.4), e(-0.3)]]);
        break;
      }
      case 'crescent': {
        const e = at(X0 + 0.2, X0 + b.w * 0.55);
        const pth = new Path2D();
        pth.moveTo(X(X0 + 0.2), e(-0.3));
        pth.quadraticCurveTo(X(X0 + b.w * 0.25), e(fs * 1.5), X(X0 + b.w * 0.75), e(fs * 0.9));
        pth.quadraticCurveTo(X(X0 + b.w * 0.4), e(fs * 0.6), X(X0 + b.w * 0.55), e(-0.3));
        pth.closePath();
        sil.addPath(pth);
        break;
      }
      case 'spikes': {
        const n = Math.max(2, Math.round(b.w / 2.2));
        for (let i = 0; i < n; i++) {
          const cx = X0 + 0.8 + (i / Math.max(1, n - 1)) * (b.w - 1.6);
          const e = at(cx - 0.45, cx + 0.45);
          const hgt = fs * (0.6 + rnd() * 0.6) * (i === 0 || i === n - 1 ? 0.7 : 1);
          poly(sil, [[X(cx - 0.45), e(-0.3)], [X(cx + 0.1), e(hgt)], [X(cx + 0.45), e(-0.3)]]);
        }
        break;
      }
      case 'leaf': {
        const cx = X0 + b.w * 0.35;
        const e = at(cx - 1.4, cx + 0.4);
        const pth = new Path2D();
        pth.moveTo(X(cx - 1.4), e(-0.2));
        pth.bezierCurveTo(X(cx - 1.6), e(fs * 1.3), X(cx + 1.2), e(fs * 1.5), X(cx + 2.4), e(fs * 0.7));
        pth.bezierCurveTo(X(cx + 1.4), e(fs * 0.3), X(cx + 0.8), e(0), X(cx + 0.4), e(-0.2));
        pth.closePath();
        sil.addPath(pth);
        break;
      }
      case 'hex':
        for (let i = 0; i < 3; i++) {
          const cx = X0 + 1.2 + i * 1.6;
          const e = at(cx - 0.5, cx + 0.5);
          hexP(sil, X(cx), e(fs * 0.4 + (i % 2) * 0.25), T * 0.62);
        }
        break;
      case 'shards': {
        for (let i = 0; i < 5; i++) {
          const cx = X0 + 0.5 + i * (b.w / 4.5);
          const e = at(cx - 0.25, cx + 0.35);
          const hgt = fs * (0.5 + rnd());
          poly(sil, [[X(cx - 0.25), e(-0.3)], [X(cx + 0.35 + rnd() * 0.5), e(hgt)], [X(cx + 0.35), e(-0.3)]]);
        }
        break;
      }
      case 'stub': {
        const e = at(X0 + 0.3, X0 + 2.5);
        rr(sil, X(X0 + 0.3), top ? e(fs) : e(-0.3), 2.2 * T, (fs + 0.3) * T, T * 0.3);
        break;
      }
      case 'sails':
      case 'none':
        break;
    }
  };
  fins(st.fin, true);
  fins(st.fin, false);
  if (st.fin2) fins(st.fin2, true);
  if (st.spine) rr(sil, X(X0 - 0.4), Y(mid - 0.16), (b.w + st.noseLen + 1.6) * T, 0.32 * T, T * 0.12);

  // ── paint ──
  const { c: hc, g } = canvas(w, h);
  // sails behind the hull
  if (st.fin === 'sails') {
    for (const top of [true, false]) {
      const s = top ? -1 : 1;
      const edge = Y(edgeY(X0 + 0.2, X0 + b.w * 0.75, top));
      const grd = g.createLinearGradient(0, edge, 0, edge + s * st.finSize * T * 1.4);
      grd.addColorStop(0, rgba(P.glow, 0.45));
      grd.addColorStop(1, rgba(P.trim, 0.04));
      g.fillStyle = grd;
      g.beginPath();
      g.moveTo(X(X0 + 0.2), edge);
      g.quadraticCurveTo(X(X0 + b.w * 0.3), edge + s * st.finSize * T * 1.6, X(X0 + b.w * 0.9), edge + s * st.finSize * T * 0.9);
      g.lineTo(X(X0 + b.w * 0.75), edge);
      g.closePath();
      g.fill();
      g.strokeStyle = rgba(P.glow, 0.6);
      g.lineWidth = 1;
      g.stroke();
    }
  }
  // outline
  g.save();
  g.lineJoin = 'round';
  g.strokeStyle = shade(P.panel, -0.6);
  g.lineWidth = T * 0.18;
  g.stroke(sil);
  g.fillStyle = shade(P.panel, -0.6);
  g.fill(sil);
  g.restore();
  // body gradient
  const grad = g.createLinearGradient(0, Y(Y0 - MV), 0, Y(Y1 + MV));
  grad.addColorStop(0, shade(P.hull, 0.25));
  grad.addColorStop(0.45, P.hull);
  grad.addColorStop(1, shade(P.hull, -0.45));
  g.save();
  g.clip(sil);
  g.fillStyle = grad;
  g.fillRect(0, 0, w, h);
  plating(g, st.plate, P, w, h, T, rnd, { X, Y, b, mid });
  if (st.rings) {
    for (let i = 0; i < st.rings; i++) {
      const rx = X(X0 + ((i + 1) / (st.rings + 1)) * b.w);
      g.fillStyle = rgba(shade(P.panel, -0.3), 0.8);
      g.fillRect(rx - T * 0.18, 0, T * 0.36, h);
      g.fillStyle = rgba(P.trim, 0.6);
      g.fillRect(rx - T * 0.04, 0, T * 0.08, h);
    }
  }
  // light from the top-left, shadow bottom-right
  const lg = g.createLinearGradient(0, 0, w * 0.4, h);
  lg.addColorStop(0, 'rgba(255,255,255,0.22)');
  lg.addColorStop(0.5, 'rgba(255,255,255,0)');
  lg.addColorStop(1, 'rgba(0,0,0,0.35)');
  g.fillStyle = lg;
  g.fillRect(0, 0, w, h);
  g.restore();
  // rim highlight
  g.save();
  g.clip(sil);
  g.strokeStyle = rgba(shade(P.hull, 0.6), 0.55);
  g.lineWidth = T * 0.06;
  g.translate(0, T * 0.05);
  g.stroke(sil);
  g.restore();
  // trim stripe along the keel
  g.fillStyle = rgba(P.trim, 0.85);
  g.fillRect(X(X0 - 0.6), Y(mid) - T * 0.05, (b.w + st.noseLen * 0.6 + 0.6) * T, T * 0.1);
  // deck shadow under rooms
  g.fillStyle = 'rgba(0,0,0,0.45)';
  for (const r of input.layout.rooms) g.fillRect(X(r.x) - 3, Y(r.y) - 3, r.w * T + 6, r.h * T + 6);

  // windows and nav lights
  const lights: ShipArt['lights'] = [];
  for (let i = 0; i < Math.round(b.w * 1.2); i++) {
    const tx = X0 + 0.4 + rnd() * (b.w - 0.8);
    const top = rnd() < 0.5;
    const ty = edgeY(tx, tx + 0.2, top) + (top ? 0.17 : -0.17);
    g.fillStyle = rgba(P.glow, 0.85);
    g.fillRect(X(tx), Y(ty) - 1, T * 0.12, 2);
  }
  lights.push({ x: X(X1 + st.noseLen * 0.7), y: Y(mid - nH * 0.2), c: '#ff5a5a', p: 0 });
  lights.push({ x: X(X0 - 0.5), y: Y(Y0 - 0.1), c: '#5aff8a', p: 0.5 });
  lights.push({ x: X(X0 - 0.5), y: Y(Y1 + 0.1), c: '#5aff8a', p: 1.1 });
  // engine housings
  for (const e of engines) {
    g.fillStyle = shade(P.panel, -0.5);
    g.beginPath();
    g.ellipse(e.x + T * 0.1, e.y, T * 0.22, T * 0.3, 0, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = rgba(P.glow, 0.9);
    g.beginPath();
    g.ellipse(e.x, e.y, T * 0.1, T * 0.22, 0, 0, Math.PI * 2);
    g.fill();
  }
  let eye: ShipArt['eye'];
  if (st.nose === 'eye') eye = { x: X(nx + st.noseLen * 0.35), y: Y(mid), r: T * 0.55 };

  // ── floor ──
  const { c: fc, g: f } = canvas(w, h);
  input.layout.rooms.forEach((r, i) => {
    const x = X(r.x);
    const y = Y(r.y);
    const rw = r.w * T;
    const rh = r.h * T;
    const fg = f.createLinearGradient(x, y, x, y + rh);
    fg.addColorStop(0, '#3a4250');
    fg.addColorStop(1, '#262c36');
    f.fillStyle = fg;
    f.fillRect(x, y, rw, rh);
    f.strokeStyle = 'rgba(255,255,255,0.05)';
    f.lineWidth = 1;
    for (let tx = 0; tx < r.w; tx++)
      for (let ty = 0; ty < r.h; ty++) {
        f.strokeRect(x + tx * T + 2.5, y + ty * T + 2.5, T - 5, T - 5);
        f.fillStyle = 'rgba(0,0,0,0.12)';
        f.fillRect(x + tx * T + T * 0.45, y + ty * T + T * 0.45, T * 0.1, T * 0.1);
      }
    const sys = input.roomSys[i];
    if (sys) drawSysIcon(f, sys, x + rw / 2, y + rh / 2, Math.min(rw, rh) * 0.62, 'rgba(160,180,210,0.16)', 2);
    // walls
    f.strokeStyle = '#11151c';
    f.lineWidth = 3;
    f.strokeRect(x + 0.5, y + 0.5, rw - 1, rh - 1);
    f.strokeStyle = 'rgba(160,190,230,0.12)';
    f.lineWidth = 1;
    f.strokeRect(x + 2.5, y + 2.5, rw - 5, rh - 5);
  });

  // weapon mounts: along the top and bottom hull, front half first
  const mounts: ShipArt['mounts'] = [];
  for (let i = 0; i < 4; i++) {
    const up = i % 2 === 0;
    const tx = X1 - 1.0 - Math.floor(i / 2) * 1.9;
    mounts.push({ x: X(tx), y: Y(edgeY(tx - 0.5, tx + 0.5, up) + (up ? -0.1 : 0.1)), up });
  }
  const cx = X((X0 + X1) / 2 + (st.noseLen - 1.6) / 2);
  return {
    hull: hc,
    floor: fc,
    w,
    h,
    T,
    ox,
    oy,
    mounts,
    engines,
    lights,
    cx,
    cy: Y(mid),
    rx: ((b.w + st.noseLen + 2.4) * T) / 2,
    ry: ((H + 2.6) * T) / 2,
    eye,
  };
}

function rr(p: Path2D, x: number, y: number, w: number, h: number, r: number): void {
  const k = Math.min(r, w / 2, h / 2);
  p.moveTo(x + k, y);
  p.arcTo(x + w, y, x + w, y + h, k);
  p.arcTo(x + w, y + h, x, y + h, k);
  p.arcTo(x, y + h, x, y, k);
  p.arcTo(x, y, x + w, y, k);
  p.closePath();
}

function poly(p: Path2D, pts: number[][]): void {
  pts.forEach(([x, y], i) => (i ? p.lineTo(x, y) : p.moveTo(x, y)));
  p.closePath();
}

function hexP(p: Path2D, cx: number, cy: number, r: number): void {
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
    i ? p.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r) : p.moveTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
  }
  p.closePath();
}

function plating(g: CanvasRenderingContext2D, plate: Plate, P: ShipArtInput['paint'], w: number, h: number, T: number, rnd: () => number, ctx: { X: (n: number) => number; Y: (n: number) => number; b: ReturnType<typeof layoutBounds>; mid: number }): void {
  const dark = rgba(shade(P.panel, -0.35), 0.55);
  switch (plate) {
    case 'panels':
    case 'plates': {
      const step = plate === 'plates' ? T * 0.9 : T * 0.6;
      for (let y = 0; y < h; y += step)
        for (let x = (Math.floor(y / step) % 2) * step * 0.5; x < w; x += step * 1.6) {
          g.fillStyle = rgba(rnd() < 0.5 ? shade(P.hull, 0.08) : shade(P.panel, 0.05), plate === 'plates' ? 0.55 : 0.25);
          g.fillRect(x + 1, y + 1, step * 1.6 - 2, step - 2);
        }
      g.strokeStyle = dark;
      g.lineWidth = plate === 'plates' ? 2 : 1;
      for (let y = 0; y < h; y += step) {
        g.beginPath();
        g.moveTo(0, y);
        g.lineTo(w, y);
        g.stroke();
      }
      if (plate === 'plates') {
        g.fillStyle = rgba(shade(P.panel, -0.5), 0.8);
        for (let i = 0; i < 90; i++) g.fillRect(rnd() * w, rnd() * h, 2, 2);
      }
      break;
    }
    case 'ribs':
      for (let x = 0; x < w; x += T * 0.7) {
        g.fillStyle = dark;
        g.fillRect(x, 0, T * 0.12, h);
        g.fillStyle = rgba(shade(P.hull, 0.3), 0.25);
        g.fillRect(x + T * 0.12, 0, T * 0.05, h);
      }
      break;
    case 'organic':
      for (let i = 0; i < 70; i++) {
        const x = rnd() * w;
        const y = rnd() * h;
        const r = T * (0.3 + rnd() * 0.9);
        const gr = g.createRadialGradient(x, y, 0, x, y, r);
        gr.addColorStop(0, rgba(rnd() < 0.5 ? shade(P.hull, 0.2) : P.panel, 0.5));
        gr.addColorStop(1, rgba(P.hull, 0));
        g.fillStyle = gr;
        g.fillRect(x - r, y - r, r * 2, r * 2);
      }
      g.strokeStyle = rgba(P.trim, 0.45);
      g.lineWidth = 1.5;
      for (let i = 0; i < 14; i++) {
        let x = rnd() * w;
        let y = rnd() * h;
        g.beginPath();
        g.moveTo(x, y);
        for (let j = 0; j < 6; j++) {
          x += (rnd() - 0.3) * T;
          y += (rnd() - 0.5) * T;
          g.quadraticCurveTo(x - T * 0.3, y + T * 0.2, x, y);
        }
        g.stroke();
      }
      for (let i = 0; i < 24; i++) {
        g.fillStyle = rgba(P.glow, 0.7);
        g.beginPath();
        g.arc(rnd() * w, rnd() * h, T * 0.07, 0, Math.PI * 2);
        g.fill();
      }
      break;
    case 'hex': {
      const r = T * 0.42;
      g.strokeStyle = rgba(P.trim, 0.35);
      g.lineWidth = 1;
      for (let y = 0, row = 0; y < h + r; y += r * 1.5, row++)
        for (let x = (row % 2) * r * 0.87; x < w + r; x += r * 1.74) {
          g.beginPath();
          for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
            i ? g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r) : g.moveTo(x + Math.cos(a) * r, y + Math.sin(a) * r);
          }
          g.closePath();
          if (rnd() < 0.12) {
            g.fillStyle = rgba(P.glow, 0.25);
            g.fill();
          }
          g.stroke();
        }
      break;
    }
    case 'patch': {
      const cols = [P.hull, P.panel, shade(P.hull, -0.2), mix(P.hull, P.trim, 0.3), mix(P.panel, '#8a7a5a', 0.4), mix(P.hull, '#5a6a8a', 0.4)];
      for (let i = 0; i < 40; i++) {
        const pw = T * (0.8 + rnd() * 2.2);
        const ph = T * (0.6 + rnd() * 1.4);
        const x = rnd() * w;
        const y = rnd() * h;
        g.fillStyle = rgba(cols[Math.floor(rnd() * cols.length)], 0.85);
        g.fillRect(x, y, pw, ph);
        g.strokeStyle = rgba(shade(P.panel, -0.5), 0.8);
        g.lineWidth = 1.5;
        g.setLineDash([2, 2]);
        g.strokeRect(x, y, pw, ph);
        g.setLineDash([]);
      }
      break;
    }
    case 'crystal':
      for (let i = 0; i < 60; i++) {
        const x = rnd() * w;
        const y = rnd() * h;
        g.fillStyle = rgba(rnd() < 0.5 ? shade(P.hull, 0.3) : shade(P.hull, -0.2), 0.4);
        g.beginPath();
        g.moveTo(x, y);
        g.lineTo(x + (rnd() - 0.5) * T * 2, y + (rnd() - 0.5) * T * 2);
        g.lineTo(x + (rnd() - 0.5) * T * 2, y + (rnd() - 0.5) * T * 2);
        g.closePath();
        g.fill();
      }
      break;
    case 'scars':
      g.fillStyle = 'rgba(0,0,0,0.25)';
      g.fillRect(0, 0, w, h);
      g.strokeStyle = rgba(P.trim, 0.9);
      g.lineWidth = 2;
      for (let i = 0; i < 9; i++) {
        let x = rnd() * w;
        let y = rnd() * h;
        g.beginPath();
        g.moveTo(x, y);
        for (let j = 0; j < 7; j++) {
          x += (rnd() - 0.4) * T * 0.9;
          y += (rnd() - 0.5) * T * 0.9;
          g.lineTo(x, y);
        }
        g.stroke();
      }
      g.strokeStyle = rgba(P.glow, 0.35);
      g.lineWidth = 5;
      g.globalCompositeOperation = 'lighter';
      g.stroke();
      g.globalCompositeOperation = 'source-over';
      break;
    case 'smooth': {
      for (let i = 0; i < 6; i++) {
        const y = ctx.Y(ctx.b.y0) + (i / 6) * (ctx.b.h * T);
        const gr = g.createLinearGradient(0, y - T, 0, y + T);
        gr.addColorStop(0, 'rgba(255,255,255,0)');
        gr.addColorStop(0.5, rgba(P.glow, 0.12));
        gr.addColorStop(1, 'rgba(255,255,255,0)');
        g.fillStyle = gr;
        g.fillRect(0, y - T, w, T * 2);
      }
      break;
    }
    case 'filigree':
      g.strokeStyle = rgba(P.trim, 0.55);
      g.lineWidth = 1.2;
      for (let i = 0; i < 22; i++) {
        const x = rnd() * w;
        const y = rnd() * h;
        const r = T * (0.3 + rnd() * 0.6);
        g.beginPath();
        g.arc(x, y, r, rnd() * 6, rnd() * 6 + 3.5);
        g.stroke();
        g.beginPath();
        g.arc(x + r * 1.2, y, r * 0.5, 0, Math.PI * 1.5);
        g.stroke();
      }
      break;
    case 'containers': {
      const cols = ['#c8503a', '#3a7ac8', '#c8a03a', '#4a9a5a', '#8a5ac8'];
      for (let i = 0; i < 18; i++) {
        const x = rnd() * w;
        const y = rnd() < 0.5 ? ctx.Y(ctx.b.y0) - T * (0.9 + rnd() * 0.8) : ctx.Y(ctx.b.y1) + T * (0.1 + rnd() * 0.6);
        g.fillStyle = cols[Math.floor(rnd() * cols.length)];
        g.fillRect(x, y, T * 1.1, T * 0.55);
        g.fillStyle = 'rgba(0,0,0,0.25)';
        for (let k = 0; k < 5; k++) g.fillRect(x + k * T * 0.22, y, 2, T * 0.55);
      }
      break;
    }
    case 'rays': {
      const cx = w * 0.55;
      const cy = ctx.Y(ctx.mid);
      for (let i = 0; i < 40; i++) {
        const a = rnd() * Math.PI * 2;
        g.strokeStyle = rgba(rnd() < 0.5 ? P.glow : P.trim, 0.25);
        g.lineWidth = 1 + rnd() * 3;
        g.beginPath();
        g.moveTo(cx, cy);
        g.lineTo(cx + Math.cos(a) * w, cy + Math.sin(a) * w);
        g.stroke();
      }
      break;
    }
  }
}
