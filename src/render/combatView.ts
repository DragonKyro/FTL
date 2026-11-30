import { SECTOR_TYPES, SYSTEMS } from '@/game/data';
import { layoutBounds } from '@/game/sim/layoutGeom';
import { capacity, effective, effSide, ionLock } from '@/game/sim/power';
import type { Beam, Combat, CrewRt, Projectile, ShipRt, Side } from '@/game/sim/state';
import type { SystemId } from '@/game/types';
import { backdrop, drawBackdrop } from './background';
import { crewSprite, SPRITE, type Pose } from './crewArt';
import { drawSysIcon } from './icons';
import { blitGlow, canvas, rgba, roundRect, shade } from './kit';
import { shipArt, type ShipArt } from './shipArt';

// Battle renderer. Draws the backdrop, both ships (player left, nose right;
// enemy right, mirrored), every room state, crew, projectiles, beams, drones
// and effects. Also maps screen points back to tiles/rooms/crew for input.

export interface UiOverlay {
  hover: { side: Side; room: number } | null;
  /** What a click on the enemy will do. */
  aim: null | { kind: 'weapon' | 'beam' | 'teleport' | 'mind' | 'hack' | 'artillery'; slot?: number; color: string };
  beamStart: [number, number] | null;
  mouse: [number, number] | null;
  selected: ReadonlySet<number>;
  dragBox: [number, number, number, number] | null;
  sector: string;
  paused: boolean;
}

interface Place {
  art: ShipArt;
  x: number;
  y: number;
  mirror: boolean;
}

export class CombatView {
  readonly cv: HTMLCanvasElement;
  private g: CanvasRenderingContext2D;
  private w = 0;
  private h = 0;
  private dpr = 1;
  private place: [Place | null, Place | null] = [null, null];
  private hex: HTMLCanvasElement | null = null;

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
    this.place = [null, null];
  }

  private placeShip(c: Combat, side: Side): Place {
    const p = this.place[side];
    const ship = c.ships[side];
    const layout = { rooms: ship.rooms.map((r) => ({ x: r.x, y: r.y, w: r.w, h: r.h, sys: r.sys ?? undefined })) };
    const b = layoutBounds(layout);
    const availW = side === 0 ? this.w * 0.58 : this.w * 0.36;
    const availH = this.h - 250;
    const tilesW = b.w + 7.4;
    const tilesH = b.h + 4.6;
    let T = Math.floor(Math.min(side === 0 ? 38 : 32, availW / tilesW, availH / tilesH));
    T = Math.max(16, T);
    const key = `${side}:${ship.name}`;
    if (p && p.art.T === T && p.art === shipArt({ key, layout, roomSys: ship.rooms.map((r) => r.sys), style: ship.style, paint: ship.paint }, T)) return p;
    const art = shipArt({ key, layout, roomSys: ship.rooms.map((r) => r.sys), style: ship.style, paint: ship.paint }, T);
    const cx = side === 0 ? this.w * 0.31 : this.w * 0.8;
    const cy = side === 0 ? this.h * 0.5 + 6 : this.h * 0.47;
    const np: Place = { art, x: Math.round(cx - art.w / 2), y: Math.round(cy - art.h / 2), mirror: side === 1 };
    this.place[side] = np;
    return np;
  }

  /** Screen px of tile (tx,ty)'s top-left corner (float tiles allowed). */
  tileXY(side: Side, tx: number, ty: number): [number, number] {
    const p = this.place[side];
    if (!p) return [0, 0];
    const { art } = p;
    const lx = art.ox + tx * art.T;
    const x = p.mirror ? p.x + art.w - lx - art.T : p.x + lx;
    return [x, p.y + art.oy + ty * art.T];
  }

  tileSize(side: Side): number {
    return this.place[side]?.art.T ?? 32;
  }

  tileAt(side: Side, x: number, y: number): [number, number] | null {
    const p = this.place[side];
    if (!p) return null;
    const { art } = p;
    const lx = p.mirror ? p.x + art.w - x : x - p.x;
    const tx = Math.floor((lx - art.ox) / art.T - (p.mirror ? 0 : 0));
    const ty = Math.floor((y - p.y - art.oy) / art.T);
    return [p.mirror ? Math.floor((lx - art.ox) / art.T) : tx, ty];
  }

  roomAt(c: Combat, x: number, y: number): { side: Side; room: number } | null {
    for (const side of [0, 1] as Side[]) {
      const t = this.tileAt(side, x, y);
      if (!t) continue;
      const r = c.ships[side].owner.get(`${t[0]},${t[1]}`);
      if (r !== undefined) return { side, room: r };
    }
    return null;
  }

  crewAt(c: Combat, x: number, y: number): CrewRt | null {
    let best: CrewRt | null = null;
    let bd = 1e9;
    for (const cr of c.crew) {
      if (cr.dead || cr.side !== 0 || cr.drone) continue;
      const T = this.tileSize(cr.on);
      const [sx, sy] = this.tileXY(cr.on, cr.x, cr.y);
      const d = Math.hypot(sx + T / 2 - x, sy + T / 2 - y);
      if (d < T * 0.55 && d < bd) {
        bd = d;
        best = cr;
      }
    }
    return best;
  }

  doorAt(c: Combat, x: number, y: number): number | null {
    const ship = c.ships[0];
    const T = this.tileSize(0);
    for (const d of ship.doors) {
      const [ax, ay, bx, by] = this.doorLine(0, d.x, d.y, d.dir);
      const mx = (ax + bx) / 2;
      const my = (ay + by) / 2;
      if (Math.hypot(mx - x, my - y) < T * 0.28) return d.idx;
    }
    return null;
  }

  roomCenter(side: Side, ship: ShipRt, room: number): [number, number] {
    const r = ship.rooms[room];
    const T = this.tileSize(side);
    const [x, y] = this.tileXY(side, r.x + (side === 1 ? r.w - 1 : 0), r.y);
    return [x + (r.w * T) / 2, y + (r.h * T) / 2];
  }

  /** Room rect on screen. */
  roomRect(side: Side, ship: ShipRt, room: number): [number, number, number, number] {
    const r = ship.rooms[room];
    const T = this.tileSize(side);
    const [x, y] = this.tileXY(side, side === 1 ? r.x + r.w - 1 : r.x, r.y);
    return [x, y, r.w * T, r.h * T];
  }

  private doorLine(side: Side, x: number, y: number, dir: string): [number, number, number, number] {
    const T = this.tileSize(side);
    const [tx, ty] = this.tileXY(side, x, y);
    const m = side === 1;
    let east = dir === 'e';
    let west = dir === 'w';
    if (m) [east, west] = [west, east];
    if (east) return [tx + T, ty + 4, tx + T, ty + T - 4];
    if (west) return [tx, ty + 4, tx, ty + T - 4];
    if (dir === 's') return [tx + 4, ty + T, tx + T - 4, ty + T];
    return [tx + 4, ty, tx + T - 4, ty];
  }

  // ───────────────────────────── draw ─────────────────────────────

  draw(c: Combat, ui: UiOverlay, now: number): void {
    const g = this.g;
    g.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    const pal = SECTOR_TYPES[ui.sector]?.palette ?? ['#05070d', '#1a2140', '#8fb8ff'];
    const bd = backdrop(`combat:${ui.sector}`, pal, this.w, this.h, { planet: true });
    drawBackdrop(g, bd, this.w, this.h, now, 4);
    // enemy window
    const pe = this.placeShip(c, 1);
    const pp = this.placeShip(c, 0);
    g.save();
    roundRect(g, this.w * 0.62, 78, this.w * 0.37, this.h - 245, 14);
    g.fillStyle = 'rgba(8,12,22,0.42)';
    g.fill();
    g.strokeStyle = rgba(c.ships[1].paint.trim, 0.35);
    g.lineWidth = 1.5;
    g.stroke();
    g.restore();
    for (const side of [0, 1] as Side[]) this.drawShip(c, side, side === 0 ? pp : pe, ui, now);
    this.drawDrones(c, now);
    for (const p of c.projectiles) this.drawProjectile(c, p, now);
    for (const b of c.beams) this.drawBeam(c, b);
    this.drawFx(c);
    this.drawAim(c, ui);
    if (ui.dragBox) {
      const [x0, y0, x1, y1] = ui.dragBox;
      g.strokeStyle = 'rgba(120,255,160,0.8)';
      g.setLineDash([4, 3]);
      g.strokeRect(Math.min(x0, x1), Math.min(y0, y1), Math.abs(x1 - x0), Math.abs(y1 - y0));
      g.setLineDash([]);
      g.fillStyle = 'rgba(120,255,160,0.08)';
      g.fillRect(Math.min(x0, x1), Math.min(y0, y1), Math.abs(x1 - x0), Math.abs(y1 - y0));
    }
    if (ui.paused) {
      g.fillStyle = 'rgba(0,0,0,0.18)';
      g.fillRect(0, 0, this.w, this.h);
    }
  }

  private drawShip(c: Combat, side: Side, p: Place, ui: UiOverlay, now: number): void {
    const g = this.g;
    const ship = c.ships[side];
    const { art } = p;
    const shake = ship.shake > 0 ? (Math.sin(now * 90) * ship.shake * 4) : 0;
    const alpha = ship.destroyed ? Math.max(0, 1 - ship.dying / 2.2) : ship.cloakT > 0 ? 0.38 : 1;
    if (alpha <= 0) return;
    g.save();
    g.globalAlpha = alpha;
    g.translate(shake, shake * 0.6);
    // engines (behind)
    const engineOn = effective(ship, 'engines') > 0;
    for (const e of art.engines) {
      const ex = p.mirror ? p.x + art.w - e.x : p.x + e.x;
      const flick = 0.75 + 0.25 * Math.sin(now * 30 + e.y);
      if (engineOn) {
        blitGlow(g, ship.paint.glow, ex + (p.mirror ? art.T * 0.6 : -art.T * 0.6), p.y + e.y, e.r * 1.6 * flick, 0.55);
        blitGlow(g, '#ffffff', ex + (p.mirror ? art.T * 0.2 : -art.T * 0.2), p.y + e.y, e.r * 0.5, 0.8);
      }
    }
    // hull
    if (p.mirror) {
      g.save();
      g.translate(p.x + art.w, p.y);
      g.scale(-1, 1);
      g.drawImage(art.hull, 0, 0, art.w, art.h);
      g.restore();
    } else g.drawImage(art.hull, p.x, p.y, art.w, art.h);
    // weapons
    this.drawWeapons(c, side, p, now);
    // interior
    if (p.mirror) {
      g.save();
      g.translate(p.x + art.w, p.y);
      g.scale(-1, 1);
      g.drawImage(art.floor, 0, 0, art.w, art.h);
      g.restore();
    } else g.drawImage(art.floor, p.x, p.y, art.w, art.h);
    const hidden = side === 1 && !c.seeEnemy;
    for (const r of ship.rooms) this.drawRoom(c, ship, side, r.idx, hidden, ui, now);
    this.drawDoors(ship, side);
    this.drawCrew(c, side, ui, now, hidden);
    // nav lights & eye
    for (const l of art.lights) {
      const lx = p.mirror ? p.x + art.w - l.x : p.x + l.x;
      const on = Math.sin(now * 3 + l.p * 3) > 0.6;
      if (on) blitGlow(g, l.c, lx, p.y + l.y, 7, 0.9);
    }
    if (art.eye) {
      const ex = p.mirror ? p.x + art.w - art.eye.x : p.x + art.eye.x;
      blitGlow(g, ship.paint.glow, ex, p.y + art.eye.y, art.eye.r * (2 + Math.sin(now * 2) * 0.3), 0.9);
    }
    g.restore();
    // shields
    if (!ship.destroyed) this.drawShields(ship, p, now);
    if (ship.cloakT > 0) {
      g.save();
      g.globalAlpha = 0.25;
      g.strokeStyle = '#9fd6ff';
      for (let i = 0; i < 6; i++) {
        const yy = p.y + art.cy - art.ry + ((now * 40 + i * 30) % (art.ry * 2));
        g.beginPath();
        g.moveTo(p.x + art.cx - art.rx, yy);
        g.lineTo(p.x + art.cx + art.rx, yy);
        g.stroke();
      }
      g.restore();
    }
  }

  private drawWeapons(c: Combat, side: Side, p: Place, now: number): void {
    const g = this.g;
    const ship = c.ships[side];
    const { art } = p;
    const dir = p.mirror ? -1 : 1;
    for (const w of ship.weapons) {
      const m = art.mounts[w.slot % art.mounts.length];
      const mx = p.mirror ? p.x + art.w - m.x : p.x + m.x;
      const my = p.y + m.y;
      const ext = w.powered ? 1 : 0.35;
      const len = art.T * (w.def.kind === 'missile' ? 0.7 : w.def.kind === 'beam' || w.def.kind === 'lance' ? 1.1 : 0.95) * ext;
      const rec = w.recoil * art.T * 0.25;
      g.fillStyle = shade(ship.paint.panel, -0.3);
      g.beginPath();
      g.arc(mx, my, art.T * 0.26, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = ship.paint.panel;
      g.beginPath();
      g.arc(mx, my, art.T * 0.18, 0, Math.PI * 2);
      g.fill();
      const bx0 = mx;
      const bx1 = mx + dir * (len - rec);
      g.strokeStyle = shade(ship.paint.hull, -0.25);
      g.lineWidth = w.def.kind === 'missile' ? art.T * 0.3 : art.T * 0.16;
      g.lineCap = 'round';
      g.beginPath();
      g.moveTo(bx0, my);
      g.lineTo(bx1, my);
      g.stroke();
      if (w.def.shots > 1 && w.def.kind !== 'missile') {
        g.lineWidth = art.T * 0.08;
        g.beginPath();
        g.moveTo(bx0, my + (m.up ? -1 : 1) * art.T * 0.12);
        g.lineTo(bx1 - dir * art.T * 0.1, my + (m.up ? -1 : 1) * art.T * 0.12);
        g.stroke();
      }
      const need = w.def.charge;
      const frac = w.def.charges ? Math.min(1, w.charge / (need * w.def.charges)) : Math.min(1, w.charge / need);
      if (w.powered && frac > 0.05) blitGlow(g, w.def.color, bx1, my, art.T * (0.25 + frac * 0.35), 0.35 + frac * 0.6);
      if (frac >= 1 && w.powered) blitGlow(g, '#ffffff', bx1, my, art.T * 0.18 * (1 + Math.sin(now * 12) * 0.2), 0.8);
    }
  }

  private drawShields(ship: ShipRt, p: Place, now: number): void {
    const g = this.g;
    const { art } = p;
    const cx = p.mirror ? p.x + art.w - art.cx : p.x + art.cx;
    const cy = p.y + art.cy;
    const layers = ship.shields.layers + ship.bonusLayer;
    if (ship.ward > 0) {
      g.strokeStyle = rgba('#e6c8ff', 0.5 + ship.shieldFlash * 0.5);
      g.lineWidth = 2;
      g.setLineDash([10, 6]);
      g.lineDashOffset = -now * 20;
      g.beginPath();
      g.ellipse(cx, cy, art.rx + 16, art.ry + 14, 0, 0, Math.PI * 2);
      g.stroke();
      g.setLineDash([]);
    }
    if (layers <= 0 && ship.shields.charge <= 0) return;
    if (!this.hex) this.hex = hexTexture();
    for (let i = 0; i < layers; i++) {
      const rx = art.rx + i * 6;
      const ry = art.ry + i * 5;
      g.save();
      g.beginPath();
      g.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
      g.clip();
      g.globalAlpha = 0.06 + ship.shieldFlash * 0.25;
      const pat = g.createPattern(this.hex, 'repeat');
      if (pat) {
        g.fillStyle = pat;
        g.translate((now * 6) % 30, 0);
        g.fillRect(cx - rx - 30, cy - ry, rx * 2 + 60, ry * 2);
      }
      g.restore();
      const grad = g.createRadialGradient(cx, cy, Math.min(rx, ry) * 0.7, cx, cy, Math.max(rx, ry));
      grad.addColorStop(0, 'rgba(80,170,255,0)');
      grad.addColorStop(1, rgba('#4fb8ff', 0.12 + ship.shieldFlash * 0.3));
      g.fillStyle = grad;
      g.beginPath();
      g.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
      g.fill();
      g.strokeStyle = rgba('#8fd0ff', 0.45 + ship.shieldFlash * 0.5);
      g.lineWidth = 1.6;
      g.stroke();
    }
    if (ship.shields.charge > 0) {
      const rx = art.rx + layers * 6;
      const ry = art.ry + layers * 5;
      g.strokeStyle = rgba('#8fd0ff', 0.35);
      g.lineWidth = 2;
      g.beginPath();
      g.ellipse(cx, cy, rx, ry, 0, -Math.PI / 2, -Math.PI / 2 + ship.shields.charge * Math.PI * 2);
      g.stroke();
    }
  }

  private drawRoom(c: Combat, ship: ShipRt, side: Side, idx: number, hidden: boolean, ui: UiOverlay, now: number): void {
    const g = this.g;
    const r = ship.rooms[idx];
    const T = this.tileSize(side);
    const [x, y, w, h] = this.roomRect(side, ship, idx);
    // air
    if (!hidden && r.o2 < 70) {
      g.fillStyle = r.o2 < 5 ? rgba('#a01020', 0.45 + Math.sin(now * 4) * 0.08) : rgba('#ff4a5a', ((70 - r.o2) / 70) * 0.42);
      g.fillRect(x, y, w, h);
    }
    if (hidden) {
      g.fillStyle = 'rgba(6,10,18,0.55)';
      g.fillRect(x + 1, y + 1, w - 2, h - 2);
    }
    if (r.radT > 0) {
      g.fillStyle = rgba('#c8ff3d', 0.12 + Math.sin(now * 6) * 0.05);
      g.fillRect(x, y, w, h);
    }
    if (r.lockT > 0) {
      g.strokeStyle = rgba('#9fe7ff', 0.7);
      g.lineWidth = 1;
      for (let i = 0; i < 6; i++) {
        g.beginPath();
        g.moveTo(x + (i / 6) * w, y);
        g.lineTo(x + w - (i / 6) * w * 0.5, y + h);
        g.stroke();
      }
    }
    // system
    if (r.sys) {
      const s = ship.systems[r.sys]!;
      const def = SYSTEMS[r.sys];
      const powered = def.kind === 'sub' ? capacity(s) > 0 : s.power > 0;
      const dmg = s.damage > 0;
      const col = s.hackT > 0 ? '#5ffff0' : s.ion > 0 ? '#4fb8ff' : dmg ? (capacity(s) === 0 ? '#ff4040' : '#ffa040') : powered ? def.color : '#6a7488';
      const size = Math.min(w, h) * 0.5;
      if (powered && !dmg && !hidden) blitGlow(g, def.color, x + w / 2, y + h / 2, size * 0.9, 0.22);
      drawSysIcon(g, r.sys, x + w / 2, y + h / 2, size, rgba(col, hidden ? 0.5 : 0.95), 2);
      if (!hidden || side === 0) this.levelPips(x + 4, y + h - 6, s.level, s.damage, ionLock(s), def.kind === 'main' ? s.power : capacity(s));
      if (s.ion > 0) {
        g.strokeStyle = rgba('#8fd8ff', 0.8);
        g.lineWidth = 1;
        g.beginPath();
        for (let i = 0; i < 5; i++) {
          const a = now * 9 + i * 1.3;
          g.moveTo(x + w / 2 + Math.cos(a) * size * 0.7, y + h / 2 + Math.sin(a * 1.3) * size * 0.6);
          g.lineTo(x + w / 2 + Math.cos(a + 0.4) * size * 0.4, y + h / 2 + Math.sin(a * 1.3 + 0.7) * size * 0.4);
        }
        g.stroke();
      }
      if (s.hackT > 0) {
        g.fillStyle = rgba('#5ffff0', 0.12 + (Math.floor(now * 12) % 2) * 0.06);
        g.fillRect(x, y, w, h);
      }
      if (dmg) {
        g.strokeStyle = rgba('#ff5040', 0.35);
        g.lineWidth = 2;
        g.beginPath();
        g.moveTo(x + 3, y + 3);
        g.lineTo(x + w - 3, y + h - 3);
        g.moveTo(x + w - 3, y + 3);
        g.lineTo(x + 3, y + h - 3);
        g.stroke();
      }
      // console at the station tile
      if (r.station >= 0) {
        const sx = r.x + (r.station % r.w);
        const sy = r.y + Math.floor(r.station / r.w);
        const [tx, ty] = this.tileXY(side, sx, sy);
        const right = side === 0;
        g.fillStyle = '#1a222e';
        g.fillRect(right ? tx + T - 6 : tx + 1, ty + T * 0.25, 5, T * 0.5);
        g.fillStyle = rgba(powered ? def.color : '#556', 0.9);
        g.fillRect(right ? tx + T - 5 : tx + 2, ty + T * 0.3, 3, T * 0.4);
      }
    }
    if (r.sporeT > 0) {
      for (let i = 0; i < 6; i++) {
        const px = x + ((i * 37 + now * 9) % w);
        const py = y + ((i * 23 + now * 5) % h);
        blitGlow(g, '#9fd65a', px, py, 5, 0.6);
      }
    }
    if (r.reso > 0 && r.resoT > 0) {
      g.strokeStyle = rgba('#fff3c4', 0.5);
      g.lineWidth = 1;
      for (let i = 0; i < r.reso; i++) {
        g.beginPath();
        g.arc(x + w / 2, y + h / 2, 6 + i * 5 + ((now * 10) % 5), 0, Math.PI * 2);
        g.stroke();
      }
    }
    // fire & breaches per tile
    for (let i = 0; i < r.fire.length; i++) {
      const lx = r.x + (i % r.w);
      const ly = r.y + Math.floor(i / r.w);
      const [tx, ty] = this.tileXY(side, lx, ly);
      if (r.breach[i] > 0 && !hidden) this.drawBreach(tx, ty, T, now);
      if (r.fire[i] > 0 && (!hidden || side === 0)) this.drawFire(tx, ty, T, r.fire[i], now, i);
    }
    // hover
    if (ui.hover && ui.hover.side === side && ui.hover.room === idx) {
      g.strokeStyle = ui.aim && side === 1 ? rgba(ui.aim.color, 0.95) : 'rgba(150,255,190,0.7)';
      g.lineWidth = 2;
      g.strokeRect(x + 2, y + 2, w - 4, h - 4);
    }
    void c;
  }

  private levelPips(x: number, y: number, level: number, damage: number, ion: number, power: number): void {
    const g = this.g;
    for (let i = 0; i < level; i++) {
      const broken = i >= level - damage;
      const locked = !broken && i >= level - damage - ion;
      g.fillStyle = broken ? '#ff4a3a' : locked ? '#4fb8ff' : i < power ? '#7fe3a1' : 'rgba(200,210,230,0.35)';
      g.fillRect(x + i * 4, y, 3, 3);
    }
  }

  private drawFire(x: number, y: number, T: number, intensity: number, now: number, seed: number): void {
    const g = this.g;
    const k = 0.5 + intensity / 200;
    blitGlow(g, '#ff7a1a', x + T / 2, y + T * 0.6, T * 0.75 * k, 0.55);
    for (let i = 0; i < 4; i++) {
      const fx = x + T * (0.18 + i * 0.21);
      const fh = T * (0.35 + 0.25 * Math.abs(Math.sin(now * 8 + i * 1.7 + seed))) * k;
      const base = y + T * 0.88;
      g.fillStyle = i % 2 ? 'rgba(255,200,80,0.9)' : 'rgba(255,110,30,0.9)';
      g.beginPath();
      g.moveTo(fx - T * 0.1, base);
      g.quadraticCurveTo(fx + Math.sin(now * 6 + i) * T * 0.08, base - fh * 1.4, fx + T * 0.1, base);
      g.fill();
    }
  }

  private drawBreach(x: number, y: number, T: number, now: number): void {
    const g = this.g;
    g.fillStyle = '#05070c';
    g.beginPath();
    const cx = x + T / 2;
    const cy = y + T / 2;
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * Math.PI * 2;
      const r = T * (0.22 + (i % 2) * 0.1);
      i ? g.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r) : g.moveTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
    }
    g.closePath();
    g.fill();
    g.strokeStyle = 'rgba(220,230,255,0.6)';
    g.lineWidth = 1;
    g.stroke();
    g.strokeStyle = 'rgba(200,220,255,0.35)';
    for (let i = 0; i < 4; i++) {
      const a = i * 1.57 + now * 2;
      const r0 = T * 0.6 - ((now * 30 + i * 7) % (T * 0.35));
      g.beginPath();
      g.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
      g.lineTo(cx + Math.cos(a) * (r0 - 4), cy + Math.sin(a) * (r0 - 4));
      g.stroke();
    }
  }

  private drawDoors(ship: ShipRt, side: Side): void {
    const g = this.g;
    for (const d of ship.doors) {
      const [ax, ay, bx, by] = this.doorLine(side, d.x, d.y, d.dir);
      const open = d.anim;
      const vertical = ax === bx;
      const len = vertical ? by - ay : bx - ax;
      const slab = (len / 2) * (1 - open);
      g.lineWidth = 4;
      g.strokeStyle = '#0c1016';
      g.beginPath();
      g.moveTo(ax, ay);
      g.lineTo(bx, by);
      g.stroke();
      g.lineWidth = 3;
      g.strokeStyle = d.b < 0 ? '#c86a3a' : d.open ? '#7fe3a1' : '#d9a441';
      g.beginPath();
      if (vertical) {
        g.moveTo(ax, ay);
        g.lineTo(ax, ay + slab);
        g.moveTo(bx, by);
        g.lineTo(bx, by - slab);
      } else {
        g.moveTo(ax, ay);
        g.lineTo(ax + slab, ay);
        g.moveTo(bx, by);
        g.lineTo(bx - slab, by);
      }
      g.stroke();
    }
  }

  private drawCrew(c: Combat, side: Side, ui: UiOverlay, now: number, onlyMine = false): void {
    const g = this.g;
    const T = this.tileSize(side);
    for (const cr of c.crew) {
      if (cr.dead || cr.on !== side) continue;
      if (onlyMine && cr.side !== 0) continue;
      const [sx, sy] = this.tileXY(side, cr.x, cr.y);
      const cx = sx + T / 2;
      const cy = sy + T / 2;
      const pose: Pose = cr.task === 'walk' ? 'walk' : cr.task === 'fight' ? 'fight' : cr.task === 'repair' || cr.task === 'fire' || cr.task === 'breach' || cr.task === 'man' ? 'work' : 'idle';
      let face = cr.face;
      if (side === 1) face = (face * -1) as 1 | -1;
      if (cr.task === 'man') face = side === 0 ? 1 : -1;
      const sel = ui.selected.has(cr.id);
      const hostile = effSide(cr) !== 0;
      if (sel) {
        g.strokeStyle = 'rgba(120,255,160,0.95)';
        g.lineWidth = 2;
        g.beginPath();
        g.ellipse(cx, cy + T * 0.32, T * 0.34, T * 0.12, 0, 0, Math.PI * 2);
        g.stroke();
      } else if (hostile && side === 0) {
        g.strokeStyle = 'rgba(255,90,90,0.85)';
        g.lineWidth = 1.5;
        g.beginPath();
        g.ellipse(cx, cy + T * 0.32, T * 0.3, T * 0.1, 0, 0, Math.PI * 2);
        g.stroke();
      }
      if (cr.mcT > 0) blitGlow(g, '#ff8bd8', cx, cy, T * 0.6, 0.5);
      const scale = (T / 34) * 1.05;
      const spr = crewSprite(cr.drone ? 'graven' : cr.species, pose, cr.anim, face, cr.drone ? '#8fa0b8' : cr.hurtT > 0 ? '#ff4040' : undefined);
      const s = SPRITE * scale;
      g.drawImage(spr, cx - s / 2, cy + T * 0.36 - s * 0.78, s, s);
      if (cr.stunT > 0) {
        g.fillStyle = '#ffe066';
        for (let i = 0; i < 3; i++) {
          const a = now * 5 + i * 2.1;
          g.fillRect(cx + Math.cos(a) * T * 0.25 - 1, cy - T * 0.45 + Math.sin(a) * 3, 2, 2);
        }
      }
      if (cr.hp < cr.maxHp || sel) {
        const bw = T * 0.6;
        g.fillStyle = 'rgba(0,0,0,0.6)';
        g.fillRect(cx - bw / 2, cy - T * 0.55, bw, 3);
        const f = Math.max(0, cr.hp / cr.maxHp);
        g.fillStyle = f > 0.5 ? '#6fe39a' : f > 0.25 ? '#ffcf5a' : '#ff5a5a';
        g.fillRect(cx - bw / 2, cy - T * 0.55, bw * f, 3);
      }
    }
  }

  private droneXY(side: Side, angle: number, own: boolean): [number, number] {
    const target: Side = own ? side : side === 0 ? 1 : 0;
    const p = this.place[target];
    if (!p) return [0, 0];
    const cx = p.mirror ? p.x + p.art.w - p.art.cx : p.x + p.art.cx;
    const cy = p.y + p.art.cy;
    return [cx + Math.cos(angle) * (p.art.rx + 26), cy + Math.sin(angle) * (p.art.ry + 22)];
  }

  private drawDrones(c: Combat, now: number): void {
    const g = this.g;
    for (const ship of c.ships) {
      for (const d of ship.drones) {
        if (!d.deployed) continue;
        const own = d.def.kind !== 'combat';
        if (d.def.kind !== 'combat' && d.def.kind !== 'defense' && d.def.kind !== 'shield' && d.def.kind !== 'decoy') continue;
        const [x, y] = this.droneXY(ship.side, d.angle, own);
        blitGlow(g, d.def.color, x, y, 12, 0.5);
        g.fillStyle = '#1a2230';
        g.beginPath();
        for (let i = 0; i < 6; i++) {
          const a = (i / 6) * Math.PI * 2 + now;
          i ? g.lineTo(x + Math.cos(a) * 6, y + Math.sin(a) * 6) : g.moveTo(x + Math.cos(a) * 6, y + Math.sin(a) * 6);
        }
        g.closePath();
        g.fill();
        g.strokeStyle = d.def.color;
        g.lineWidth = 1.5;
        g.stroke();
        g.fillStyle = d.def.color;
        g.fillRect(x - 1.5, y - 1.5, 3, 3);
      }
    }
  }

  private muzzle(c: Combat, side: Side, slot: number): [number, number] {
    const p = this.place[side];
    if (!p) return [0, 0];
    if (slot === -99) return [side === 0 ? this.w + 40 : -40, -40];
    if (slot < 0) {
      const ship = c.ships[side];
      const d = ship.drones.find((x) => x.slot === -1 - slot);
      if (d) return this.droneXY(side, d.angle, false);
    }
    const m = p.art.mounts[Math.max(0, slot) % p.art.mounts.length];
    const dir = p.mirror ? -1 : 1;
    const mx = p.mirror ? p.x + p.art.w - m.x : p.x + m.x;
    return [mx + dir * p.art.T, p.y + m.y];
  }

  private projXY(c: Combat, pr: Projectile, t: number): [number, number] {
    const ship = c.ships[pr.to];
    const [x0, y0] = pr.srcSlot === -99 ? [pr.to === 0 ? this.w * 0.05 : this.w * 0.95, -30] : this.muzzle(c, pr.from, pr.srcSlot);
    const T = this.tileSize(pr.to);
    let x1: number;
    let y1: number;
    if (pr.tx || pr.ty) {
      const [tx, ty] = this.tileXY(pr.to, pr.tx, pr.ty);
      x1 = tx + T / 2;
      y1 = ty + T / 2;
    } else [x1, y1] = this.roomCenter(pr.to, ship, pr.room);
    const k = Math.max(0, Math.min(1, t));
    const arc = Math.sin(k * Math.PI) * pr.lane * 40;
    return [x0 + (x1 - x0) * k, y0 + (y1 - y0) * k - arc];
  }

  private drawProjectile(c: Combat, pr: Projectile, now: number): void {
    if (pr.t < 0) return;
    const g = this.g;
    const w = pr.weapon;
    if (w.kind === 'bomb') {
      if (pr.t > 0.4) {
        const [x, y] = this.roomCenter(pr.to, c.ships[pr.to], pr.room);
        const k = (pr.t - 0.4) / 0.6;
        g.strokeStyle = rgba(w.color, 0.8 * k);
        g.lineWidth = 2;
        g.beginPath();
        g.arc(x, y, 18 * (1 - k) + 4, 0, Math.PI * 2);
        g.stroke();
        blitGlow(g, w.color, x, y, 20 * k, 0.6);
      }
      return;
    }
    const [x, y] = this.projXY(c, pr, pr.t);
    const [px, py] = this.projXY(c, pr, pr.t - 0.04);
    const ang = Math.atan2(y - py, x - px);
    if (w.id === 'asteroid') {
      g.save();
      g.translate(x, y);
      g.rotate(now * 3 + pr.id);
      g.fillStyle = '#7a6a5a';
      g.beginPath();
      for (let i = 0; i < 7; i++) {
        const a = (i / 7) * Math.PI * 2;
        const r = 7 + ((pr.id * 13 + i * 7) % 5);
        i ? g.lineTo(Math.cos(a) * r, Math.sin(a) * r) : g.moveTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      g.closePath();
      g.fill();
      g.restore();
      return;
    }
    if (w.kind === 'missile') {
      // smoke trail
      const [tx, ty] = this.projXY(c, pr, pr.t - 0.12);
      const grad = g.createLinearGradient(tx, ty, x, y);
      grad.addColorStop(0, 'rgba(200,200,210,0)');
      grad.addColorStop(1, 'rgba(220,220,230,0.5)');
      g.strokeStyle = grad;
      g.lineWidth = 4;
      g.beginPath();
      g.moveTo(tx, ty);
      g.lineTo(x, y);
      g.stroke();
      blitGlow(g, w.color, x - Math.cos(ang) * 6, y - Math.sin(ang) * 6, 10, 0.8);
      g.save();
      g.translate(x, y);
      g.rotate(ang);
      g.fillStyle = '#d8dde6';
      g.beginPath();
      g.moveTo(7, 0);
      g.lineTo(-5, -3);
      g.lineTo(-5, 3);
      g.closePath();
      g.fill();
      g.fillStyle = w.color;
      g.fillRect(-7, -4, 3, 8);
      g.restore();
      return;
    }
    if (w.family === 'ion' || (w.ion && !w.damage)) {
      blitGlow(g, w.color, x, y, 14, 0.9);
      g.strokeStyle = 'rgba(200,240,255,0.8)';
      g.lineWidth = 1;
      g.beginPath();
      g.arc(x, y, 5 + Math.sin(now * 30) * 1.5, 0, Math.PI * 2);
      g.stroke();
      return;
    }
    if (w.kind === 'flak') {
      g.save();
      g.translate(x, y);
      g.rotate(now * 10 + pr.id);
      g.fillStyle = w.color;
      g.beginPath();
      g.moveTo(0, -4);
      g.lineTo(3, 2);
      g.lineTo(-3, 2);
      g.closePath();
      g.fill();
      g.restore();
      blitGlow(g, w.color, x, y, 6, 0.5);
      return;
    }
    const len = w.family === 'kinetic' ? 26 : w.family === 'heavy' ? 16 : 12;
    const width = w.family === 'heavy' ? 4 : w.family === 'kinetic' ? 2 : 3;
    blitGlow(g, w.color, x, y, len * 0.9, 0.55);
    g.strokeStyle = w.color;
    g.lineWidth = width + 2;
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(x - Math.cos(ang) * len, y - Math.sin(ang) * len);
    g.lineTo(x, y);
    g.stroke();
    g.strokeStyle = '#ffffff';
    g.lineWidth = width * 0.6;
    g.beginPath();
    g.moveTo(x - Math.cos(ang) * len * 0.6, y - Math.sin(ang) * len * 0.6);
    g.lineTo(x, y);
    g.stroke();
  }

  private drawBeam(c: Combat, b: Beam): void {
    const g = this.g;
    const T = this.tileSize(b.to);
    const k = Math.min(1, b.t);
    const fade = b.t > 1 ? Math.max(0, 1 - (b.t - 1) * 4) : 1;
    const ex = b.x0 + (b.x1 - b.x0) * k;
    const ey = b.y0 + (b.y1 - b.y0) * k;
    const [sx0, sy0] = this.tileXY(b.to, b.x0, b.y0);
    const [sx1, sy1] = this.tileXY(b.to, ex, ey);
    const p0: [number, number] = [sx0 + T / 2, sy0 + T / 2];
    const p1: [number, number] = [sx1 + T / 2, sy1 + T / 2];
    const src = b.lance ? this.muzzle(c, b.from, 0) : this.muzzle(c, b.from, c.ships[b.from].weapons.find((w) => w.def === b.weapon)?.slot ?? 0);
    let end = p1;
    if (b.blocked) {
      const tp = this.place[b.to]!;
      const cx = tp.mirror ? tp.x + tp.art.w - tp.art.cx : tp.x + tp.art.cx;
      const cy = tp.y + tp.art.cy;
      const dx = p1[0] - src[0];
      const dy = p1[1] - src[1];
      // walk back from the target to the shield ellipse edge
      let f = 1;
      for (let i = 0; i < 30; i++) {
        const px = src[0] + dx * f;
        const py = src[1] + dy * f;
        if (((px - cx) / tp.art.rx) ** 2 + ((py - cy) / tp.art.ry) ** 2 > 1) break;
        f -= 0.03;
      }
      end = [src[0] + dx * f, src[1] + dy * f];
      blitGlow(g, '#8fd0ff', end[0], end[1], 22, 0.8 * fade);
    }
    g.save();
    g.globalAlpha = fade;
    g.lineCap = 'round';
    g.strokeStyle = rgba(b.weapon.color, 0.35);
    g.lineWidth = b.lance ? 14 : 10;
    g.beginPath();
    g.moveTo(src[0], src[1]);
    g.lineTo(end[0], end[1]);
    g.stroke();
    g.strokeStyle = b.weapon.color;
    g.lineWidth = b.lance ? 6 : 4;
    g.stroke();
    g.strokeStyle = '#ffffff';
    g.lineWidth = b.lance ? 2.5 : 1.5;
    g.stroke();
    if (!b.blocked) {
      g.strokeStyle = rgba(b.weapon.color, 0.6);
      g.lineWidth = 3;
      g.beginPath();
      g.moveTo(p0[0], p0[1]);
      g.lineTo(p1[0], p1[1]);
      g.stroke();
      blitGlow(g, b.weapon.color, p1[0], p1[1], 18, 0.9);
    }
    g.restore();
  }

  private drawFx(c: Combat): void {
    const g = this.g;
    for (const f of c.fx) {
      const k = f.t / f.life;
      if (f.kind === 'intercept') {
        // x = projectile progress, y = lane, size = from side
        const fake: Projectile = { id: 0, from: (f.size ?? 1) as Side, to: f.side, weapon: { id: 'x', kind: 'projectile' } as Projectile['weapon'], room: 0, tx: 0, ty: 0, t: f.x, speed: 0, lane: f.y, srcSlot: 0, miss: false, dead: true, volley: 0 };
        const ship = c.ships[f.side];
        if (!ship.rooms.length) continue;
        const [x, y] = this.projXY(c, { ...fake, room: Math.min(ship.rooms.length - 1, 0) }, f.x);
        blitGlow(g, f.color ?? '#fff', x, y, 18 * (1 - k) + 4, 1 - k);
        continue;
      }
      const T = this.tileSize(f.side);
      const [sx, sy] = this.tileXY(f.side, f.x, f.y);
      const x = sx + T / 2;
      const y = sy + T / 2;
      switch (f.kind) {
        case 'boom': {
          const r = T * (f.size ?? 1) * (0.4 + k * 1.1);
          blitGlow(g, f.color ?? '#ffb347', x, y, r * 1.4, 1 - k);
          blitGlow(g, '#fff4d0', x, y, r * 0.6 * (1 - k), 1 - k);
          g.strokeStyle = rgba('#ffd8a0', (1 - k) * 0.8);
          g.lineWidth = 2;
          g.beginPath();
          g.arc(x, y, r, 0, Math.PI * 2);
          g.stroke();
          break;
        }
        case 'debris':
          g.fillStyle = rgba(f.color ?? '#888', 1 - k);
          g.fillRect(x - 1.5, y - 1.5, 3, 3);
          break;
        case 'spark':
          blitGlow(g, f.color ?? '#ffe066', x, y, 10 * (1 - k), 1 - k);
          break;
        case 'text':
        case 'miss':
        case 'phase':
          g.font = `700 ${f.kind === 'text' ? 13 : 12}px "Rajdhani", "Segoe UI", sans-serif`;
          g.textAlign = 'center';
          g.lineWidth = 3;
          g.strokeStyle = 'rgba(0,0,0,0.7)';
          g.strokeText(f.text ?? '', x, y - k * 22);
          g.fillStyle = rgba(f.color ?? (f.kind === 'miss' ? '#cfe4ff' : f.kind === 'phase' ? '#e0d0ff' : '#ffffff'), 1 - k * 0.6);
          g.fillText(f.text ?? '', x, y - k * 22);
          break;
        case 'shieldHit': {
          blitGlow(g, f.color ?? '#8fd0ff', x - (f.side === 0 ? -T * 2 : T * 2), y, T * 1.4 * (1 - k * 0.5), 1 - k);
          break;
        }
        case 'teleport':
          g.fillStyle = rgba(f.color ?? '#ffd84d', (1 - k) * 0.6);
          g.fillRect(x - T * 0.25, y - T * (0.9 - k * 0.4), T * 0.5, T * 1.4);
          blitGlow(g, f.color ?? '#ffd84d', x, y, T * 0.7, 1 - k);
          break;
        case 'heal':
          g.fillStyle = rgba(f.color ?? '#5fffb0', 1 - k);
          g.fillRect(x - 1, y - 4 - k * 10, 2, 8);
          g.fillRect(x - 4, y - 1 - k * 10, 8, 2);
          break;
        case 'ion':
          g.strokeStyle = rgba(f.color ?? '#4fb8ff', 1 - k);
          g.lineWidth = 1.5;
          g.beginPath();
          for (let i = 0; i < 6; i++) {
            const a = i + f.t * 20;
            g.moveTo(x, y);
            g.lineTo(x + Math.cos(a) * T * 0.6, y + Math.sin(a) * T * 0.6);
          }
          g.stroke();
          break;
        case 'flash':
          blitGlow(g, f.color ?? '#ffffff', x, y, T * (f.size ?? 1.5), (1 - k) * 0.8);
          break;
        default:
          break;
      }
    }
  }

  private drawAim(c: Combat, ui: UiOverlay): void {
    const g = this.g;
    const e = c.ships[1];
    // player weapon targets
    c.ships[0].weapons.forEach((w) => {
      if (w.target === null || e.destroyed) return;
      const [x, y, rw, rh] = this.roomRect(1, e, w.target);
      g.strokeStyle = rgba(w.def.color, 0.9);
      g.lineWidth = 2;
      g.setLineDash([5, 3]);
      g.strokeRect(x + 3 + w.slot, y + 3 + w.slot, rw - 6 - w.slot * 2, rh - 6 - w.slot * 2);
      g.setLineDash([]);
      g.fillStyle = w.def.color;
      g.font = '700 11px "Rajdhani", sans-serif';
      g.textAlign = 'left';
      g.fillText(String(w.slot + 1), x + 5 + w.slot * 8, y + 13);
    });
    if (ui.aim?.kind === 'beam' && ui.beamStart && ui.mouse) {
      const T = this.tileSize(1);
      const [sx, sy] = this.tileXY(1, ui.beamStart[0], ui.beamStart[1]);
      g.strokeStyle = rgba(ui.aim.color, 0.8);
      g.lineWidth = 3;
      g.beginPath();
      g.moveTo(sx + T / 2, sy + T / 2);
      g.lineTo(ui.mouse[0], ui.mouse[1]);
      g.stroke();
    }
  }
}

function hexTexture(): HTMLCanvasElement {
  const { c, g } = canvas(30, 26, 1);
  g.strokeStyle = 'rgba(160,220,255,1)';
  g.lineWidth = 1;
  const r = 8.66;
  for (const [cx, cy] of [[7.5, 6.5], [22.5, 19.5], [22.5, -6.5], [7.5, 32.5], [-7.5, 19.5], [37.5, 6.5]]) {
    g.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      i ? g.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r) : g.moveTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
    }
    g.closePath();
    g.stroke();
  }
  return c;
}

export type { SystemId };
