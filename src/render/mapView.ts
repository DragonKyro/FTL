import { FACTIONS, SECTOR_TYPES } from '@/game/data';
import type { Beacon, RunState } from '@/game/run/state';
import { backdrop, drawBackdrop, drawGate } from './background';
import { blitGlow, rgba, seeded } from './kit';

// Sector map: beacons, routes, the ship, and the Collapse front creeping in
// from the left as a wall of failing light.

export class MapView {
  readonly cv: HTMLCanvasElement;
  private g: CanvasRenderingContext2D;
  w = 0;
  h = 0;
  private dpr = 1;
  /** Map area inside the canvas. */
  box = { x: 0, y: 0, w: 0, h: 0 };

  constructor(cv: HTMLCanvasElement) {
    this.cv = cv;
    this.g = cv.getContext('2d')!;
  }

  resize(w: number, h: number): void {
    this.dpr = Math.min(2, window.devicePixelRatio || 1);
    this.w = w;
    this.h = h;
    this.cv.width = Math.round(w * this.dpr);
    this.cv.height = Math.round(h * this.dpr);
    this.cv.style.width = `${w}px`;
    this.cv.style.height = `${h}px`;
    const mx = Math.max(40, w * 0.06);
    this.box = { x: mx, y: 110, w: w - mx * 2 - 300, h: h - 210 };
  }

  pos(b: Beacon): [number, number] {
    return [this.box.x + b.x * this.box.w, this.box.y + b.y * this.box.h];
  }

  beaconAt(run: RunState, x: number, y: number): Beacon | null {
    let best: Beacon | null = null;
    let bd = 26;
    for (const b of run.map.beacons) {
      const [bx, by] = this.pos(b);
      const d = Math.hypot(bx - x, by - y);
      if (d < bd) {
        bd = d;
        best = b;
      }
    }
    return best;
  }

  draw(run: RunState, hover: number | null, now: number, accent: string): void {
    const g = this.g;
    g.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    const st = SECTOR_TYPES[run.sectorType];
    const pal = st?.palette ?? ['#05070d', '#1a2140', '#8fb8ff'];
    drawBackdrop(g, backdrop(`map:${run.sectorType}:${run.sector}`, pal, this.w, this.h, { gate: true }), this.w, this.h, now, 2);
    const here = run.map.beacons[run.at];
    const reach = new Set(here.links);
    // routes
    for (const b of run.map.beacons) {
      for (const n of b.links) {
        if (n < b.id) continue;
        const o = run.map.beacons[n];
        const [x0, y0] = this.pos(b);
        const [x1, y1] = this.pos(o);
        const active = (b.id === run.at && reach.has(n)) || (n === run.at && reach.has(b.id));
        g.strokeStyle = active ? rgba(accent, 0.85) : b.dark || o.dark ? 'rgba(120,90,140,0.18)' : 'rgba(170,190,230,0.18)';
        g.lineWidth = active ? 2.2 : 1.2;
        if (active) {
          g.setLineDash([6, 5]);
          g.lineDashOffset = -now * 18;
        }
        g.beginPath();
        g.moveTo(x0, y0);
        g.lineTo(x1, y1);
        g.stroke();
        g.setLineDash([]);
      }
    }
    // Collapse front
    this.drawFront(run, now);
    // beacons
    for (const b of run.map.beacons) this.drawBeacon(b, b.id === hover, reach.has(b.id), now, accent);
    // ship marker
    const [sx, sy] = this.pos(here);
    g.save();
    g.translate(sx, sy - 22 - Math.sin(now * 2) * 2);
    g.fillStyle = accent;
    g.beginPath();
    g.moveTo(10, 0);
    g.lineTo(-7, -6);
    g.lineTo(-4, 0);
    g.lineTo(-7, 6);
    g.closePath();
    g.fill();
    g.restore();
    blitGlow(g, accent, sx, sy - 22, 16, 0.4);
  }

  private drawFront(run: RunState, now: number): void {
    const g = this.g;
    const fx = this.box.x + run.map.front * this.box.w;
    if (fx < this.box.x - 60) return;
    const rnd = seeded(run.sector * 977 + Math.floor(now * 4));
    const grad = g.createLinearGradient(fx - 160, 0, fx + 30, 0);
    grad.addColorStop(0, 'rgba(20,6,30,0.75)');
    grad.addColorStop(0.75, 'rgba(60,20,90,0.45)');
    grad.addColorStop(1, 'rgba(120,60,200,0)');
    g.fillStyle = grad;
    g.fillRect(0, 0, Math.max(0, fx + 30), this.h);
    // fractured edge of failing light
    g.strokeStyle = 'rgba(232,244,255,0.75)';
    g.lineWidth = 1.5;
    g.beginPath();
    let y = 60;
    g.moveTo(fx + Math.sin(now) * 6, y);
    while (y < this.h - 40) {
      y += 14 + rnd() * 18;
      g.lineTo(fx + Math.sin(y * 0.04 + now * 1.5) * 10 + (rnd() - 0.5) * 12, y);
    }
    g.stroke();
    g.strokeStyle = 'rgba(197,140,255,0.35)';
    g.lineWidth = 6;
    g.stroke();
    for (let i = 0; i < 8; i++) blitGlow(g, '#e8f4ff', fx + (rnd() - 0.5) * 20, 80 + rnd() * (this.h - 160), 10 + rnd() * 16, 0.35);
  }

  private drawBeacon(b: Beacon, hover: boolean, reachable: boolean, now: number, accent: string): void {
    const g = this.g;
    const [x, y] = this.pos(b);
    const fac = FACTIONS[b.faction];
    const known = b.visited || b.known;
    let color = '#cfd8ea';
    let r = 7;
    if (b.dark) color = '#b07ae0';
    else if (b.kind === 'story' || (b.beat && !b.visited)) color = accent;
    else if (b.kind === 'exit') color = '#7fe3a1';
    else if (b.kind === 'boss') color = '#ff5a5a';
    else if (b.kind === 'store' && known) color = '#ffd84d';
    else if (b.kind === 'distress') color = '#ff9a5a';
    else if (b.kind === 'hazard') color = '#8fd0ff';
    if (b.visited) color = rgba(color, 0.55);
    if (b.kind === 'story' || b.kind === 'exit' || b.kind === 'boss') r = 9;
    if (reachable) blitGlow(g, color.startsWith('rgba') ? '#cfd8ea' : color, x, y, 26 + Math.sin(now * 3) * 3, 0.45);
    if (hover) blitGlow(g, '#ffffff', x, y, 30, 0.35);
    g.fillStyle = '#0b1020';
    g.beginPath();
    g.arc(x, y, r + 3, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = color;
    g.lineWidth = 2;
    if (b.kind === 'story' || (b.beat && !b.visited)) {
      g.save();
      g.translate(x, y);
      g.rotate(Math.PI / 4 + now * 0.4);
      g.strokeRect(-r, -r, r * 2, r * 2);
      g.restore();
      g.fillStyle = color;
      g.beginPath();
      g.arc(x, y, 3.5, 0, Math.PI * 2);
      g.fill();
    } else if (b.kind === 'exit' || b.kind === 'boss') {
      drawGate(g, x, y, r + 4, b.kind === 'boss' ? '#ff5a5a' : '#7fe3a1', now, Math.random, b.dark ? 0.5 : 0);
    } else {
      g.beginPath();
      g.arc(x, y, r, 0, Math.PI * 2);
      g.stroke();
      g.fillStyle = color;
      if (b.kind === 'store' && known) {
        g.font = '700 10px "Rajdhani", sans-serif';
        g.textAlign = 'center';
        g.fillText('$', x, y + 3.5);
      } else if (b.kind === 'distress') {
        g.fillRect(x - 1, y - 5, 2, 6);
        g.fillRect(x - 1, y + 2.5, 2, 2);
      } else if (b.kind === 'hazard') {
        g.beginPath();
        g.moveTo(x, y - 5);
        g.lineTo(x + 4.5, y + 4);
        g.lineTo(x - 4.5, y + 4);
        g.closePath();
        g.stroke();
      } else {
        g.beginPath();
        g.arc(x, y, b.visited ? 2 : 3, 0, Math.PI * 2);
        g.fill();
      }
    }
    if (b.dark) {
      g.strokeStyle = 'rgba(232,244,255,0.5)';
      g.lineWidth = 1;
      g.beginPath();
      g.arc(x, y, r + 7 + Math.sin(now * 4 + b.id) * 2, 0, Math.PI * 2);
      g.stroke();
    }
    // labels
    if (b.beatTitle && !b.visited) {
      g.font = '700 12px "Rajdhani", sans-serif';
      g.textAlign = 'center';
      g.lineWidth = 3;
      g.strokeStyle = 'rgba(0,0,0,0.75)';
      g.strokeText(b.beatTitle, x, y + r + 18);
      g.fillStyle = accent;
      g.fillText(b.beatTitle, x, y + r + 18);
    } else if (hover || reachable) {
      const label = b.kind === 'exit' ? 'EXIT' : b.kind === 'boss' ? 'FINAL BEACON' : b.dark ? 'DARK' : b.kind === 'store' && known ? 'STORE' : b.kind === 'distress' ? 'DISTRESS' : b.kind === 'hazard' ? 'HAZARD' : known ? fac.short.toUpperCase() : '';
      if (label) {
        g.font = '600 10px "Rajdhani", sans-serif';
        g.textAlign = 'center';
        g.fillStyle = 'rgba(220,230,250,0.75)';
        g.fillText(label, x, y + r + 15);
      }
    }
  }
}
