import type { CrewRt, ShipRt } from './state';
import { tileKey } from './layoutGeom';

// Tile navigation. Tiles inside a room connect 4-ways; doors connect tiles
// across room edges. Phase-walkers (Ombrel) cross any wall between rooms.

const DIRS: Array<[number, number, 'e' | 'w' | 's' | 'n']> = [
  [1, 0, 'e'],
  [-1, 0, 'w'],
  [0, 1, 's'],
  [0, -1, 'n'],
];

/** Door index between tile (x,y) and its neighbour in direction d, or −1. */
export function doorAt(ship: ShipRt, x: number, y: number, d: 'e' | 'w' | 's' | 'n'): number {
  for (const door of ship.doors) {
    if (door.b < 0) continue;
    if (door.x === x && door.y === y && door.dir === d) return door.idx;
    // the same door seen from the other side
    const ox = door.dir === 'e' ? door.x + 1 : door.x;
    const oy = door.dir === 's' ? door.y + 1 : door.y;
    if (ox === x && oy === y && ((door.dir === 'e' && d === 'w') || (door.dir === 's' && d === 'n'))) return door.idx;
  }
  return -1;
}

interface NavCache {
  edges: Map<string, Array<{ x: number; y: number; door: number; wall: boolean }>>;
}
const cache = new WeakMap<ShipRt, NavCache>();

function nav(ship: ShipRt): NavCache {
  let c = cache.get(ship);
  if (c) return c;
  const edges = new Map<string, Array<{ x: number; y: number; door: number; wall: boolean }>>();
  for (const [k, room] of ship.owner) {
    const [x, y] = k.split(',').map(Number);
    const list: Array<{ x: number; y: number; door: number; wall: boolean }> = [];
    for (const [dx, dy, d] of DIRS) {
      const nk = tileKey(x + dx, y + dy);
      const other = ship.owner.get(nk);
      if (other === undefined) continue;
      if (other === room) list.push({ x: x + dx, y: y + dy, door: -1, wall: false });
      else {
        const door = doorAt(ship, x, y, d);
        list.push({ x: x + dx, y: y + dy, door, wall: door < 0 });
      }
    }
    edges.set(k, list);
  }
  c = { edges };
  cache.set(ship, c);
  return c;
}

/**
 * Path (list of tiles, excluding the start) from (sx,sy) to (tx,ty).
 * `canPass(door)` decides whether a closed door blocks (boarders break doors
 * separately); phase-walkers pass walls.
 */
export function findPath(ship: ShipRt, sx: number, sy: number, tx: number, ty: number, opts: { phase?: boolean; canPass?: (door: number) => boolean } = {}): Array<[number, number]> | null {
  const { edges } = nav(ship);
  const start = tileKey(sx, sy);
  const goal = tileKey(tx, ty);
  if (start === goal) return [];
  const prev = new Map<string, string>([[start, '']]);
  const q = [start];
  for (let i = 0; i < q.length; i++) {
    const k = q[i];
    for (const e of edges.get(k) ?? []) {
      if (e.wall && !opts.phase) continue;
      if (e.door >= 0 && opts.canPass && !opts.canPass(e.door)) continue;
      const nk = tileKey(e.x, e.y);
      if (prev.has(nk)) continue;
      prev.set(nk, k);
      if (nk === goal) {
        const path: Array<[number, number]> = [];
        let cur = nk;
        while (cur !== start) {
          const [px, py] = cur.split(',').map(Number);
          path.push([px, py]);
          cur = prev.get(cur)!;
        }
        return path.reverse();
      }
      q.push(nk);
    }
  }
  return null;
}

/** Tiles of a room. */
export function roomTiles(ship: ShipRt, room: number): Array<[number, number]> {
  const r = ship.rooms[room];
  const out: Array<[number, number]> = [];
  for (let y = r.y; y < r.y + r.h; y++) for (let x = r.x; x < r.x + r.w; x++) out.push([x, y]);
  return out;
}

/** The tile a crew member is heading for (end of path) or standing on. */
export function crewDest(c: CrewRt): [number, number] {
  return c.path.length ? c.path[c.path.length - 1] : [Math.round(c.x), Math.round(c.y)];
}

/** Pick a free tile in `room` for crew `c` (station first if wanted). */
export function freeTile(ship: ShipRt, room: number, crew: CrewRt[], c: CrewRt, wantStation: boolean): [number, number] | null {
  const tiles = roomTiles(ship, room);
  const r = ship.rooms[room];
  const taken = new Set<string>();
  for (const o of crew) {
    if (o === c || o.dead || o.on !== ship.side || o.side !== c.side) continue;
    const [dx, dy] = crewDest(o);
    taken.add(tileKey(dx, dy));
  }
  if (wantStation && r.station >= 0) {
    const st = tiles[r.station];
    if (!taken.has(tileKey(st[0], st[1]))) return st;
  }
  // prefer the tile we're already on
  const cur = tileKey(Math.round(c.x), Math.round(c.y));
  if (ship.owner.get(cur) === room && !taken.has(cur)) return [Math.round(c.x), Math.round(c.y)];
  for (const t of tiles) if (!taken.has(tileKey(t[0], t[1]))) return t;
  return null;
}
