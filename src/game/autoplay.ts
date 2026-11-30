// Headless voyage player for smoke tests: walks a whole campaign from the
// first beacon to an ending, picking choices with a seeded RNG, fighting with
// the bot (optionally with a cheat that wins every fight), routing to each
// sector's exit and resolving the finale.

import { botFight } from './bot';
import { Rng } from './rng';
import { choiceViews } from './run/events';
import { playerSpec } from './run/ships';
import type { RunState } from './run/state';
import { canLeaveSector, exitOptions, fightSetup, finishCombat, jump, newRun, nextSector, choose } from './run/voyage';
import { createCombat } from './sim/build';
import { step } from './sim/combat';
import { beginBattle } from './sim/commands';

export interface PlayReport {
  campaign: string;
  ship: string;
  ending: string | null;
  victory: boolean;
  sector: number;
  events: string[];
  fights: number;
  steps: number;
  error?: string;
}

function shortestNext(run: RunState, target: number): number | null {
  const from = run.at;
  const prev = new Map<number, number>([[from, -1]]);
  const q = [from];
  while (q.length) {
    const n = q.shift()!;
    if (n === target) break;
    for (const m of run.map.beacons[n].links)
      if (!prev.has(m)) {
        prev.set(m, n);
        q.push(m);
      }
  }
  if (!prev.has(target)) return null;
  let cur = target;
  while (prev.get(cur) !== from && prev.get(cur) !== -1) cur = prev.get(cur)!;
  return cur === from ? null : cur;
}

export function autoplay(shipId: string, seed: number, opts: { cheat?: boolean; maxSteps?: number; visitBeats?: boolean } = {}): PlayReport {
  const meta = new Set<string>();
  const run = newRun(shipId, seed, meta);
  const rng = new Rng(seed ^ 0x5bd1e995);
  const rep: PlayReport = { campaign: run.campaignId, ship: shipId, ending: null, victory: false, sector: 1, events: [], fights: 0, steps: 0 };
  const max = opts.maxSteps ?? 2000;
  try {
    for (; rep.steps < max; rep.steps++) {
      if (run.ended) break;
      // keep the bot supplied so routing never stalls
      if (opts.cheat) {
        run.fuel = Math.max(run.fuel, 3);
        run.hull = Math.max(run.hull, Math.ceil(run.maxHull * 0.5));
      }
      const p = run.pending;
      if (p?.kind === 'event') {
        rep.events.push(p.event.id);
        const views = choiceViews(run, p.event, p.tokens, meta).filter((v) => v.enabled);
        const pick = views.length ? rng.pick(views).index : 0;
        choose(run, pick, meta);
        continue;
      }
      if (p?.kind === 'combat') {
        const setup = fightSetup(run)!;
        const c = createCombat(playerSpec(run), setup.build.spec, { seed: setup.seed, hazard: setup.hazard, canSurrender: !!p.spec.surrender, canFlee: !!p.spec.flee });
        beginBattle(c);
        if (opts.cheat) {
          for (let i = 0; i < 60 * 120 && !c.result; i++) {
            if (i % 90 === 45 && c.ships[1].hull > 0) c.ships[1].hull = 0;
            c.surrenderPending = false;
            step(c);
          }
        } else botFight(c, 300);
        if (!c.result) c.result = 'enemyFled';
        rep.fights++;
        finishCombat(run, c, setup, meta);
        continue;
      }
      if (p?.kind === 'store') {
        run.pending = null;
        continue;
      }
      if (p?.kind === 'sectorChoice') {
        run.pending = null;
        nextSector(run, rng.pick(p.options), meta);
        rep.sector = run.sector;
        continue;
      }
      if (p?.kind === 'ending' || p?.kind === 'gameOver') break;
      // On the map: go to exit (optionally detouring to unvisited story beacons).
      if (canLeaveSector(run)) {
        const opts2 = exitOptions(run);
        nextSector(run, rng.pick(opts2), meta);
        rep.sector = run.sector;
        continue;
      }
      let target = run.map.exit;
      if (opts.visitBeats !== false) {
        const beat = run.map.beacons.find((b) => b.beat && !b.visited && b.id !== run.map.exit && !b.dark);
        if (beat) target = beat.id;
      }
      const next = shortestNext(run, target);
      if (next === null) {
        rep.error = `no route to ${target} in sector ${run.sector}`;
        break;
      }
      if (run.fuel <= 0) run.fuel = 1;
      jump(run, next, meta);
    }
  } catch (e) {
    rep.error = e instanceof Error ? `${e.message}\n${e.stack?.split('\n').slice(1, 4).join('\n')}` : String(e);
  }
  rep.ending = run.ended?.ending ?? null;
  rep.victory = !!run.ended?.victory;
  rep.sector = run.sector;
  return rep;
}
