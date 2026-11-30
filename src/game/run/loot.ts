import { AUGMENTS, DRONES, WEAPONS } from '../data';
import type { Rng } from '../rng';
import type { FactionId } from '../types';
import { effectiveMods, giveItem, randomItem } from './events';
import type { RunState } from './state';

// Standard rewards, scaled by sector depth.

export function rollLoot(run: RunState, rng: Rng, tier: 'low' | 'mid' | 'high', faction?: FactionId): string[] {
  const out: string[] = [];
  const k = tier === 'low' ? 0.6 : tier === 'mid' ? 1 : 1.6;
  const mult = 1 + (effectiveMods(run).scrapGain ?? 0) / 100;
  const scrap = Math.round((12 + run.sector * 6 + rng.int(0, 10)) * k * mult);
  run.scrap += scrap;
  run.stats.scrap += scrap;
  out.push(`+${scrap} scrap`);
  if (rng.chance(0.35 * k)) {
    const n = rng.int(1, tier === 'high' ? 4 : 2);
    run.fuel += n;
    out.push(`+${n} fuel`);
  }
  if (rng.chance(0.3 * k)) {
    const n = rng.int(1, tier === 'high' ? 4 : 2);
    run.missiles += n;
    out.push(`+${n} missiles`);
  }
  if (rng.chance(0.25 * k)) {
    const n = rng.int(1, 2);
    run.droneParts += n;
    out.push(`+${n} drone parts`);
  }
  const itemChance = tier === 'low' ? 0.05 : tier === 'mid' ? 0.12 : 0.35;
  if (rng.chance(itemChance)) {
    const kind = rng.weighted(['w', 'd', 'a'] as const, (x) => (x === 'w' ? 5 : x === 'd' ? 2 : 2))!;
    const id = randomItem(rng, kind, run, faction);
    if (id) {
      if (kind === 'a') {
        if (run.augments.length < 3 && !run.augments.includes(id)) {
          run.augments.push(id);
          out.push(`Augment: ${AUGMENTS[id].name}`);
        }
      } else {
        const r = giveItem(run, `${kind}:${id}`);
        const name = kind === 'w' ? WEAPONS[id].name : DRONES[id].name;
        if (r !== 'full') out.push(`${kind === 'w' ? 'Weapon' : 'Drone'}: ${name}${r === 'cargo' ? ' (cargo)' : ''}`);
      }
    }
  }
  return out;
}

/** Salvage after winning a fight. */
export function salvage(run: RunState, rng: Rng, opts: { crewKilled: boolean; strength: number; faction?: FactionId; boss?: boolean }): string[] {
  const tier = opts.boss ? 'high' : opts.strength >= 2 ? 'high' : opts.strength <= -1 ? 'low' : 'mid';
  const out = rollLoot(run, rng, tier, opts.faction);
  if (opts.crewKilled) {
    const bonus = Math.round(10 + run.sector * 4);
    run.scrap += bonus;
    run.stats.scrap += bonus;
    out.push(`+${bonus} scrap (intact hull)`);
    if (rng.chance(0.3)) {
      const id = randomItem(rng, 'w', run, opts.faction);
      if (id && giveItem(run, `w:${id}`) !== 'full') out.push(`Weapon: ${WEAPONS[id].name}`);
    }
  }
  const mods = effectiveMods(run);
  if ((mods.droneRecovery ?? 0) > 0 && rng.chance(mods.droneRecovery ?? 0)) {
    run.droneParts++;
    out.push('+1 drone part (recovered)');
  }
  return out;
}
