import type { ShipLayoutDef } from '../types';

// Geometry derived from a layout: tile ownership, doors between adjacent
// rooms, and airlocks to space. Shared by the sim, the renderer and the
// content linter.

export type Dir = 'n' | 's' | 'e' | 'w';

export interface DoorGeom {
  /** Room on one side. */
  a: number;
  /** Room on the other side, or −1 for an airlock to space. */
  b: number;
  /** Tile in room `a` the door sits beside. */
  x: number;
  y: number;
  /** Which edge of that tile the door occupies. */
  dir: Dir;
}

export const tileKey = (x: number, y: number) => `${x},${y}`;

export function tileOwners(l: ShipLayoutDef): Map<string, number> {
  const owner = new Map<string, number>();
  l.rooms.forEach((r, i) => {
    for (let x = r.x; x < r.x + r.w; x++) for (let y = r.y; y < r.y + r.h; y++) owner.set(tileKey(x, y), i);
  });
  return owner;
}

export function buildDoors(l: ShipLayoutDef): DoorGeom[] {
  const owner = tileOwners(l);
  const pairs = new Map<string, DoorGeom[]>();
  const blocked = new Set((l.noDoor ?? []).map(([a, b]) => `${Math.min(a, b)}-${Math.max(a, b)}`));
  l.rooms.forEach((r, i) => {
    for (let x = r.x; x < r.x + r.w; x++)
      for (let y = r.y; y < r.y + r.h; y++) {
        for (const [dx, dy, dir] of [
          [1, 0, 'e'],
          [0, 1, 's'],
        ] as const) {
          const j = owner.get(tileKey(x + dx, y + dy));
          if (j === undefined || j === i) continue;
          const key = `${Math.min(i, j)}-${Math.max(i, j)}`;
          if (blocked.has(key)) continue;
          const list = pairs.get(key) ?? [];
          list.push({ a: i, b: j, x, y, dir });
          pairs.set(key, list);
        }
      }
  });
  const doors: DoorGeom[] = [];
  for (const list of pairs.values()) doors.push(list[Math.floor((list.length - 1) / 2)]);

  // Airlocks: explicit, or one on the top and one on the bottom hull near the middle.
  const airlocks = l.airlocks ?? autoAirlocks(l, owner);
  for (const a of airlocks) {
    const i = owner.get(tileKey(a.x, a.y));
    if (i !== undefined) doors.push({ a: i, b: -1, x: a.x, y: a.y, dir: a.dir });
  }
  return doors;
}

function autoAirlocks(l: ShipLayoutDef, owner: Map<string, number>): Array<{ x: number; y: number; dir: Dir }> {
  const xs = l.rooms.flatMap((r) => [r.x, r.x + r.w]);
  const mid = (Math.min(...xs) + Math.max(...xs)) / 2 - 0.5;
  const out: Array<{ x: number; y: number; dir: Dir }> = [];
  for (const dir of ['n', 's'] as const) {
    let best: { x: number; y: number; d: number } | null = null;
    for (const [k, i] of owner) {
      const [x, y] = k.split(',').map(Number);
      const sys = l.rooms[i].sys;
      if (sys === 'piloting') continue;
      const ny = dir === 'n' ? y - 1 : y + 1;
      if (owner.has(tileKey(x, ny))) continue;
      const d = Math.abs(x - mid) + (dir === 'n' ? y : -y) * 0.01;
      if (!best || d < best.d) best = { x, y, d };
    }
    if (best) out.push({ x: best.x, y: best.y, dir });
  }
  return out;
}

/** Ship bounds in tiles. */
export function layoutBounds(l: ShipLayoutDef) {
  let x0 = Infinity,
    y0 = Infinity,
    x1 = -Infinity,
    y1 = -Infinity;
  for (const r of l.rooms) {
    x0 = Math.min(x0, r.x);
    y0 = Math.min(y0, r.y);
    x1 = Math.max(x1, r.x + r.w);
    y1 = Math.max(y1, r.y + r.h);
  }
  return { x0, y0, x1, y1, w: x1 - x0, h: y1 - y0 };
}
