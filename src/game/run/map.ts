import { CAMPAIGNS, SECTOR_TYPES } from '../data';
import type { Rng } from '../rng';
import type { BeaconKind, FactionId } from '../types';
import { checkCond, effectiveMods } from './events';
import type { Beacon, RunState, SectorMap } from './state';

// Sector maps: ~20 beacons from left (start) to right (exit), linked to
// near neighbours, with campaign story beacons placed by `place`.

export function generateSector(run: RunState, rng: Rng, sectorType: string, meta: ReadonlySet<string>): SectorMap {
  const st = SECTOR_TYPES[sectorType];
  const cols = 7;
  const beacons: Beacon[] = [];
  let id = 0;
  for (let cx = 0; cx < cols; cx++) {
    const rows = cx === 0 || cx === cols - 1 ? 1 : rng.int(2, 4);
    for (let ry = 0; ry < rows; ry++) {
      const x = 0.05 + (cx / (cols - 1)) * 0.9 + (cx === 0 || cx === cols - 1 ? 0 : rng.range(-0.045, 0.045));
      const y = rows === 1 ? 0.5 + rng.range(-0.08, 0.08) : 0.12 + ((ry + 0.5) / rows) * 0.76 + rng.range(-0.06, 0.06);
      beacons.push({ id: id++, x, y, kind: 'event', faction: 'independent', hostile: false, hazard: null, beat: null, links: [], visited: false, dark: false, known: true });
    }
  }
  // Links: nearest neighbours in the next/same columns.
  const d = (a: Beacon, b: Beacon) => Math.hypot((a.x - b.x) * 1.6, a.y - b.y);
  const link = (a: Beacon, b: Beacon) => {
    if (a === b || a.links.includes(b.id)) return;
    a.links.push(b.id);
    b.links.push(a.id);
  };
  for (const a of beacons) {
    const near = beacons
      .filter((b) => b !== a && b.x > a.x - 0.02)
      .sort((p, q) => d(a, p) - d(a, q))
      .slice(0, 2);
    for (const b of near) if (d(a, b) < 0.42) link(a, b);
  }
  // Connectivity.
  const comp = (): Set<number> => {
    const seen = new Set([0]);
    const q = [0];
    while (q.length) for (const n of beacons[q.pop()!].links) if (!seen.has(n)) (seen.add(n), q.push(n));
    return seen;
  };
  for (let guard = 0; guard < 50; guard++) {
    const seen = comp();
    if (seen.size === beacons.length) break;
    let best: [Beacon, Beacon] | null = null;
    for (const a of beacons) if (seen.has(a.id)) for (const b of beacons) if (!seen.has(b.id) && (!best || d(a, b) < d(best[0], best[1]))) best = [a, b];
    if (best) link(best[0], best[1]);
  }
  const start = 0;
  const exit = beacons.length - 1;
  // Kinds & factions.
  const facs = Object.entries(st.factions) as Array<[FactionId, number]>;
  for (const b of beacons) {
    b.faction = rng.weighted(facs, (f) => f[1])![0];
    if (b.id === start) continue;
    if (b.id === exit) {
      b.kind = run.sector >= 8 ? 'boss' : 'exit';
      continue;
    }
    const r = rng.next();
    let kind: BeaconKind = 'event';
    if (r < st.storeRate) kind = 'store';
    else if (r < st.storeRate + 0.12 && st.hazards.length) kind = 'hazard';
    else if (r < st.storeRate + 0.22) kind = 'distress';
    b.kind = kind;
    if (kind === 'hazard') b.hazard = rng.pick(st.hazards);
    else if (st.nebula && rng.chance(0.5)) b.hazard = 'nebula';
    b.hostile = kind === 'event' && rng.chance(st.danger);
    if (kind === 'store') b.faction = storeFaction(b.faction);
  }
  // Guarantee one store in the middle of the sector.
  if (!beacons.some((b) => b.kind === 'store')) {
    const mid = beacons.filter((b) => b.x > 0.35 && b.x < 0.7 && b.id !== start && b.id !== exit);
    if (mid.length) {
      const b = rng.pick(mid);
      b.kind = 'store';
      b.hostile = false;
      b.faction = storeFaction(b.faction);
    }
  }
  beacons[start].visited = true;
  // Campaign beats.
  const camp = CAMPAIGNS[run.campaignId];
  const plan = camp?.sectors[run.sector - 1];
  if (plan) {
    const used = new Set<number>([start]);
    for (const beat of plan.beats) {
      if (!checkCond(run, beat.req, meta)) continue;
      let target: Beacon | undefined;
      if (beat.place === 'exit' && run.sector < 8) target = beacons[exit];
      else {
        const [lo, hi] = beat.place === 'near' ? [0.08, 0.35] : beat.place === 'far' ? [0.62, 0.9] : beat.place === 'exit' ? [0.7, 0.9] : [0.35, 0.65];
        const cands = beacons.filter((b) => !used.has(b.id) && b.id !== exit && b.x >= lo && b.x <= hi && !b.beat);
        target = cands.length ? rng.pick(cands) : beacons.find((b) => !used.has(b.id) && b.id !== exit && !b.beat);
      }
      if (!target) continue;
      used.add(target.id);
      target.beat = beat.event;
      const ev = camp.events.find((e) => e.id === beat.event);
      target.beatTitle = ev?.title ?? 'Story';
      if (target.id !== exit) {
        target.kind = 'story';
        target.hostile = false;
        target.hazard = null;
      }
    }
  }
  const delay = effectiveMods(run).collapseDelay ?? 0;
  return { beacons, start, exit, front: -0.12 - delay * 0.1, frontStep: 0.095 };
}

function storeFaction(f: FactionId): FactionId {
  return f === 'wardens' || f === 'outerlight' || f === 'unmade' || f === 'andrachen' || f === 'vellis' || f === 'lirath' ? 'independent' : f;
}

/** Advance the Collapse front after a jump; returns beacons that went dark. */
export function advanceFront(map: SectorMap): Beacon[] {
  map.front += map.frontStep;
  const out: Beacon[] = [];
  for (const b of map.beacons) {
    if (!b.dark && b.x < map.front && b.id !== map.exit) {
      b.dark = true;
      out.push(b);
    }
  }
  return out;
}
