import type { RoomDef, ShipLayoutDef, SystemId } from './types';

// Ship interiors are authored as ASCII grids. Each letter or digit marks the
// tiles of one room (a filled rectangle, at most 3×3), '.' is open space. The
// legend maps a room's character to its starting system ('' = empty room, a
// free slot for a purchased system). Rows may be indented; leading/trailing
// blank lines are ignored. The nose of the ship points right (+x).
//
//   grid(`
//     ..aabb.
//     eeaaccp
//     eedd..p
//   `, { a: 'weapons', b: 'shields', c: '', d: 'oxygen', e: 'engines', p: 'piloting' })

export function grid(art: string, legend: Record<string, SystemId | ''>, opts: Pick<ShipLayoutDef, 'airlocks' | 'noDoor'> = {}): ShipLayoutDef {
  const lines = art.split('\n').filter((l) => l.trim().length > 0);
  const indent = Math.min(...lines.map((l) => l.length - l.trimStart().length));
  const rows = lines.map((l) => l.slice(indent).trimEnd());
  const seen = new Map<string, { x0: number; y0: number; x1: number; y1: number; n: number }>();
  rows.forEach((row, y) => {
    [...row].forEach((ch, x) => {
      if (ch === '.' || ch === ' ') return;
      const r = seen.get(ch);
      if (!r) seen.set(ch, { x0: x, y0: y, x1: x, y1: y, n: 1 });
      else {
        r.x0 = Math.min(r.x0, x);
        r.y0 = Math.min(r.y0, y);
        r.x1 = Math.max(r.x1, x);
        r.y1 = Math.max(r.y1, y);
        r.n++;
      }
    });
  });
  const rooms: RoomDef[] = [];
  for (const [ch, r] of seen) {
    const w = r.x1 - r.x0 + 1;
    const h = r.y1 - r.y0 + 1;
    if (w * h !== r.n) throw new Error(`layout: room '${ch}' is not a filled rectangle`);
    if (w > 3 || h > 3) throw new Error(`layout: room '${ch}' is larger than 3×3`);
    if (!(ch in legend)) throw new Error(`layout: room '${ch}' missing from legend`);
    const sys = legend[ch];
    rooms.push(sys ? { x: r.x0, y: r.y0, w, h, sys } : { x: r.x0, y: r.y0, w, h });
  }
  // Stable order: top-to-bottom, left-to-right, so room indices are predictable.
  rooms.sort((a, b) => a.y - b.y || a.x - b.x);
  return { rooms, ...opts };
}
