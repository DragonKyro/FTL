import { AUGMENTS, AUGMENT_LIST, CAMPAIGNS, CREW_NAMES, DRONES, DRONE_LIST, FACTIONS, PLAYABLE_SPECIES, SHIPS, SPECIES, SYSTEMS, WEAPONS, WEAPON_LIST } from '../data';
import type { Rng } from '../rng';
import type { ChoiceDef, Cond, Effects, EventDef, FactionId, Mods, Outcome, SpeciesId, SystemId } from '../types';
import { rollLoot } from './loot';
import type { CrewSave, RunState } from './state';

// Event runtime: conditions, text tokens, effects. Pure over RunState.

const arr = <T>(v: T | T[] | undefined): T[] => (v === undefined ? [] : Array.isArray(v) ? v : [v]);

export const MAX_CREW = 8;
export const MAX_CARGO = 4;

export function rep(run: RunState, f: FactionId): number {
  return run.rep[f] ?? 0;
}

export function hasWeaponFamily(run: RunState, fam: string): boolean {
  return [...run.weapons, ...run.cargo.filter((x) => x.startsWith('w:')).map((x) => x.slice(2))].some((id) => id && WEAPONS[id]?.family === fam);
}

export function checkCond(run: RunState, c: Cond | undefined, metaFlags: ReadonlySet<string> = new Set()): boolean {
  if (!c) return true;
  const flags = new Set(run.flags);
  const meta = new Set([...metaFlags, ...run.meta]);
  for (const f of arr(c.flag)) if (!flags.has(f)) return false;
  for (const f of arr(c.notFlag)) if (flags.has(f)) return false;
  if (c.meta && !meta.has(c.meta)) return false;
  if (c.notMeta && meta.has(c.notMeta)) return false;
  const species = new Set(run.crew.map((x) => x.species));
  if (c.species && !arr(c.species).some((s) => species.has(s))) return false;
  if (c.noSpecies && arr(c.noSpecies).some((s) => species.has(s))) return false;
  if (c.system && (run.systems[c.system] ?? 0) < (c.systemLevel ?? 1)) return false;
  if (c.weaponFamily && !hasWeaponFamily(run, c.weaponFamily)) return false;
  if (c.weapon && !run.weapons.includes(c.weapon) && !run.cargo.includes(`w:${c.weapon}`)) return false;
  if (c.droneKind && ![...run.drones, ...run.cargo.filter((x) => x.startsWith('d:')).map((x) => x.slice(2))].some((id) => id && DRONES[id]?.kind === c.droneKind)) return false;
  if (c.augment && !run.augments.includes(c.augment)) return false;
  for (const [f, v] of Object.entries(c.repMin ?? {})) if (rep(run, f as FactionId) < (v ?? 0)) return false;
  for (const [f, v] of Object.entries(c.repMax ?? {})) if (rep(run, f as FactionId) > (v ?? 0)) return false;
  if (c.scrap !== undefined && run.scrap < c.scrap) return false;
  if (c.fuel !== undefined && run.fuel < c.fuel) return false;
  if (c.missiles !== undefined && run.missiles < c.missiles) return false;
  if (c.droneParts !== undefined && run.droneParts < c.droneParts) return false;
  if (c.crew !== undefined && run.crew.length < c.crew) return false;
  if (c.hullBelow !== undefined && run.hull > c.hullBelow) return false;
  for (const [k, v] of Object.entries(c.counter ?? {})) if ((run.counters[k] ?? 0) < v) return false;
  for (const [k, v] of Object.entries(c.counterMax ?? {})) if ((run.counters[k] ?? 0) > v) return false;
  if (c.sectorMin !== undefined && run.sector < c.sectorMin) return false;
  if (c.sectorMax !== undefined && run.sector > c.sectorMax) return false;
  if (c.ship && run.shipId !== c.ship) return false;
  if (c.sectorType && !arr(c.sectorType).includes(run.sectorType)) return false;
  if (c.crewNamed && !run.crew.some((x) => x.name.includes(c.crewNamed!))) return false;
  if (c.any && !c.any.some((x) => checkCond(run, x, metaFlags))) return false;
  if (c.not && checkCond(run, c.not, metaFlags)) return false;
  return true;
}

/** Short label for a requirement (shown on blue / disabled options). */
export function condLabel(c: Cond | undefined): string {
  if (!c) return '';
  const parts: string[] = [];
  for (const s of arr(c.species)) parts.push(SPECIES[s]?.name ?? s);
  if (c.system) parts.push(`${SYSTEMS[c.system]?.name ?? c.system}${c.systemLevel && c.systemLevel > 1 ? ` ${c.systemLevel}` : ''}`);
  if (c.weaponFamily) parts.push(`${c.weaponFamily} weapon`);
  if (c.weapon) parts.push(WEAPONS[c.weapon]?.name ?? c.weapon);
  if (c.droneKind) parts.push(`${c.droneKind} drone`);
  if (c.augment) parts.push(AUGMENTS[c.augment]?.name ?? c.augment);
  if (c.scrap) parts.push(`${c.scrap} scrap`);
  if (c.fuel) parts.push(`${c.fuel} fuel`);
  if (c.missiles) parts.push(`${c.missiles} missiles`);
  if (c.droneParts) parts.push(`${c.droneParts} drone parts`);
  if (c.crew) parts.push(`${c.crew} crew`);
  for (const [f, v] of Object.entries(c.repMin ?? {})) parts.push(`${FACTIONS[f as FactionId]?.short ?? f} rep ${v}+`);
  return parts.join(' · ');
}

export const isBlue = (ch: ChoiceDef): boolean => !!ch.blue || !!(ch.req && (ch.req.species || ch.req.system || ch.req.weaponFamily || ch.req.weapon || ch.req.augment || ch.req.droneKind));

export interface ChoiceView {
  index: number;
  text: string;
  enabled: boolean;
  blue: boolean;
  req: string;
}

export function choiceViews(run: RunState, e: EventDef, tokens: Record<string, string>, meta: ReadonlySet<string>): ChoiceView[] {
  const list = e.choices ?? [];
  const out: ChoiceView[] = [];
  list.forEach((ch, index) => {
    const ok = checkCond(run, ch.req, meta);
    if (!ok && !ch.show) return;
    out.push({ index, text: renderText(ch.text, run, tokens), enabled: ok, blue: isBlue(ch) && ok, req: isBlue(ch) || !ok ? condLabel(ch.req) : '' });
  });
  return out;
}

// ── tokens ──

export function makeTokens(run: RunState, rng: Rng): Record<string, string> {
  const crew = run.crew.length ? rng.pick(run.crew).name : 'someone';
  return { ship: run.shipName, crew };
}

export function renderText(text: string, run: RunState, tokens: Record<string, string>): string {
  return text.replace(/\{([^}]+)\}/g, (_m, tok: string) => {
    if (tok === 'ship') return tokens.ship ?? run.shipName;
    if (tok === 'crew') return tokens.crew ?? run.crew[0]?.name ?? 'someone';
    if (tok.startsWith('sp:')) {
      const sp = tok.slice(3) as SpeciesId;
      const m = run.crew.find((x) => x.species === sp);
      return m ? m.name : `your ${SPECIES[sp]?.name ?? sp}`;
    }
    return tokens[tok] ?? `{${tok}}`;
  });
}

// ── effects ──

export function crewName(rng: Rng, species: SpeciesId, taken: string[]): string {
  const pool = [...(CREW_NAMES[species] ?? []), ...CREW_NAMES.any].filter((n) => !taken.includes(n));
  return pool.length ? rng.pick(pool) : `${SPECIES[species].name} ${rng.int(2, 99)}`;
}

export function addCrew(run: RunState, rng: Rng, species: SpeciesId, name?: string): CrewSave | null {
  if (run.crew.length >= MAX_CREW) return null;
  const c: CrewSave = {
    id: run.nextCrewId++,
    name: name ?? crewName(rng, species, run.crew.map((x) => x.name)),
    species,
    hp: SPECIES[species].hp,
    xp: { piloting: 0, engines: 0, shields: 0, weapons: 0, repair: 0, combat: 0 },
    kills: 0,
    joined: run.sector,
  };
  if (species === 'spliced') c.graft = rng.pick(['lifesteal', 'vacuumHeal', 'radiationFed', 'fireBorn', 'telepathic', 'healAura', 'lockdown'] as const);
  run.crew.push(c);
  return c;
}

export function giveItem(run: RunState, key: string): 'equipped' | 'cargo' | 'full' {
  const [kind, id] = key.split(':');
  const slots = kind === 'w' ? run.weapons : run.drones;
  const ship = SHIPS[run.shipId];
  const max = kind === 'w' ? ship.weaponSlots : ship.droneSlots;
  while (slots.length < max) slots.push(null);
  const free = slots.indexOf(null);
  if (free >= 0 && (kind === 'w' || (run.systems.drones ?? 0) > 0)) {
    slots[free] = id;
    return 'equipped';
  }
  if (run.cargo.length < MAX_CARGO) {
    run.cargo.push(key);
    return 'cargo';
  }
  return 'full';
}

export function freeRoomFor(run: RunState): number {
  return run.roomSys.findIndex((s) => s === null);
}

export function addMods(target: Mods, add: Mods): void {
  for (const [k, v] of Object.entries(add)) target[k as keyof Mods] = (target[k as keyof Mods] ?? 0) + (v ?? 0);
}

function bannedTag(run: RunState, id: string): boolean {
  const rules = CAMPAIGNS[run.campaignId]?.rules;
  const tags = AUGMENTS[id]?.tags ?? [];
  return !!rules?.bannedTags?.some((t) => tags.includes(t));
}

/** Pick a random item suitable for loot. */
export function randomItem(rng: Rng, kind: 'w' | 'd' | 'a', run: RunState, faction?: FactionId): string | null {
  const sector = run.sector;
  const pool =
    kind === 'w'
      ? WEAPON_LIST.filter((w) => w.rarity > 0 && w.cost <= 60 + sector * 18)
      : kind === 'd'
        ? DRONE_LIST.filter((d) => d.rarity > 0)
        : AUGMENT_LIST.filter((a) => a.rarity > 0 && !run.augments.includes(a.id) && !bannedTag(run, a.id));
  const pick = rng.weighted(pool as Array<{ rarity: number; faction?: FactionId; id: string }>, (x) => x.rarity * (faction && x.faction === faction ? 3 : 1));
  return pick ? pick.id : null;
}

export function applyEffects(run: RunState, e: Effects | undefined, rng: Rng, meta?: { onMeta?: (flag: string) => void }): string[] {
  const out: string[] = [];
  if (!e) return out;
  const scrapMult = 1 + (effectiveMods(run).scrapGain ?? 0) / 100;
  const res = (key: 'scrap' | 'fuel' | 'missiles' | 'droneParts', label: string, v: number | undefined) => {
    if (!v) return;
    let n = v;
    if (key === 'scrap' && n > 0) n = Math.round(n * scrapMult);
    const before = run[key];
    run[key] = Math.max(0, run[key] + n);
    const d = run[key] - before;
    if (d) out.push(`${d > 0 ? '+' : ''}${d} ${label}`);
    if (key === 'scrap' && d > 0) run.stats.scrap += d;
  };
  res('scrap', 'scrap', e.scrap);
  res('fuel', 'fuel', e.fuel);
  res('missiles', 'missiles', e.missiles);
  res('droneParts', 'drone parts', e.droneParts);
  if (e.hull) {
    const before = run.hull;
    run.hull = Math.max(e.hull < 0 ? 1 : 0, Math.min(run.maxHull, run.hull + e.hull));
    const d = run.hull - before;
    if (d) out.push(d > 0 ? `Hull repaired +${d}` : `Hull damage ${d}`);
  }
  if (e.crew) {
    const spec = typeof e.crew === 'object' ? e.crew : null;
    const species: SpeciesId = spec ? spec.species : e.crew === 'random' ? rng.pick(PLAYABLE_SPECIES.filter((s) => s.rarity > 0)).id : (e.crew as SpeciesId);
    const c = addCrew(run, rng, species, spec?.name);
    out.push(c ? `${c.name} (${SPECIES[species].name}) joins the crew` : 'No room aboard for another crew member');
  }
  if (e.loseCrew && run.crew.length) {
    const pool = e.loseCrew === 'random' ? run.crew : run.crew.filter((x) => x.species === e.loseCrew);
    if (pool.length && run.crew.length > 1) {
      const c = rng.pick(pool);
      run.crew = run.crew.filter((x) => x !== c);
      run.stats.crewLost++;
      out.push(`${c.name} (${SPECIES[c.species].name}) has left the ship`);
    }
  }
  if (e.loseCrewNamed) {
    const c = run.crew.find((x) => x.name.includes(e.loseCrewNamed!));
    if (c) {
      run.crew = run.crew.filter((x) => x !== c);
      run.stats.crewLost++;
      out.push(`${c.name} (${SPECIES[c.species].name}) has left the ship`);
    }
  }
  if (e.loseAugment && run.augments.includes(e.loseAugment)) {
    run.augments = run.augments.filter((a) => a !== e.loseAugment);
    out.push(`Augment removed: ${AUGMENTS[e.loseAugment]?.name ?? e.loseAugment}`);
  }
  if (e.hurtCrew) {
    for (const c of run.crew) c.hp = Math.max(1, c.hp - e.hurtCrew);
    out.push(`Crew injured (−${e.hurtCrew} HP)`);
  }
  const item = (kind: 'w' | 'd' | 'a', v: string | undefined) => {
    if (!v) return;
    const id = v === 'random' ? randomItem(rng, kind, run) : v;
    if (!id) return;
    if (kind === 'a') {
      if (run.augments.includes(id)) {
        out.push(`${AUGMENTS[id].name} (already installed) — sold for ${Math.round(AUGMENTS[id].cost / 2)} scrap`);
        run.scrap += Math.round(AUGMENTS[id].cost / 2);
      } else if (run.augments.length >= 3) {
        run.scrap += Math.round((AUGMENTS[id]?.cost ?? 40) / 2);
        out.push(`${AUGMENTS[id]?.name} — no augment slot; sold for scrap`);
      } else {
        run.augments.push(id);
        out.push(`Augment: ${AUGMENTS[id]?.name}`);
      }
      return;
    }
    const name = kind === 'w' ? WEAPONS[id]?.name : DRONES[id]?.name;
    const r = giveItem(run, `${kind}:${id}`);
    out.push(r === 'full' ? `${name} — no room, left behind` : `${kind === 'w' ? 'Weapon' : 'Drone'}: ${name}${r === 'cargo' ? ' (cargo)' : ''}`);
  };
  item('w', e.weapon);
  item('d', e.drone);
  item('a', e.augment);
  if (e.system) {
    if ((run.systems[e.system] ?? 0) > 0) {
      run.systems[e.system] = Math.min(SYSTEMS[e.system].maxLevel, (run.systems[e.system] ?? 0) + 1);
      out.push(`${SYSTEMS[e.system].name} upgraded`);
    } else {
      const room = freeRoomFor(run);
      if (room >= 0) {
        run.roomSys[room] = e.system;
        run.systems[e.system] = 1;
        out.push(`System installed: ${SYSTEMS[e.system].name}`);
      } else out.push(`No free room for ${SYSTEMS[e.system].name}`);
    }
  }
  if (e.upgrade && (run.systems[e.upgrade] ?? 0) > 0 && (run.systems[e.upgrade] ?? 0) < SYSTEMS[e.upgrade].maxLevel) {
    run.systems[e.upgrade] = (run.systems[e.upgrade] ?? 0) + 1;
    out.push(`${SYSTEMS[e.upgrade].name} upgraded to ${run.systems[e.upgrade]}`);
  }
  if (e.reactor) {
    run.reactor = Math.max(1, run.reactor + e.reactor);
    out.push(`Reactor ${e.reactor > 0 ? '+' : ''}${e.reactor}`);
  }
  if (e.damageSystem) {
    const installed = (Object.keys(run.systems) as SystemId[]).filter((s) => (run.systems[s] ?? 0) > 0);
    const s = e.damageSystem === 'random' ? (installed.length ? rng.pick(installed) : null) : e.damageSystem;
    if (s && (run.systems[s] ?? 0) > 0) {
      run.sysDamage[s] = Math.min(run.systems[s] ?? 0, (run.sysDamage[s] ?? 0) + 1);
      out.push(`${SYSTEMS[s].name} damaged`);
    }
  }
  for (const [f, v] of Object.entries(e.rep ?? {})) {
    if (!v) continue;
    const before = rep(run, f as FactionId);
    run.rep[f as FactionId] = Math.max(-10, Math.min(10, before + v));
    out.push(`${FACTIONS[f as FactionId].short} ${v > 0 ? '▲' : '▼'}${Math.abs(v)}`);
  }
  for (const f of arr(e.flag)) if (!run.flags.includes(f)) run.flags.push(f);
  for (const f of arr(e.unflag)) run.flags = run.flags.filter((x) => x !== f);
  if (e.meta) {
    if (!run.meta.includes(e.meta)) run.meta.push(e.meta);
    meta?.onMeta?.(e.meta);
  }
  for (const [k, v] of Object.entries(e.counter ?? {})) run.counters[k] = (run.counters[k] ?? 0) + v;
  if (e.loot) out.push(...rollLoot(run, rng, e.loot));
  if (e.reveal) {
    for (const b of run.map.beacons) if (e.reveal === 'map' || b.kind === 'store') b.known = true;
    out.push(e.reveal === 'map' ? 'Sector map revealed' : 'Store locations revealed');
  }
  if (e.codex && !run.codex.includes(e.codex)) {
    run.codex.push(e.codex);
    out.push(e.codex.startsWith('truth.') ? 'Codex: a fragment of the truth' : 'Codex entry unlocked');
  }
  if (e.log) run.log.push(e.log);
  if (e.mods) {
    addMods(run.mods, e.mods);
    out.push('Your ship has changed');
  }
  return out;
}

/** Ship def mods + augments + run mods. */
export function effectiveMods(run: RunState): Mods {
  const m: Mods = {};
  addMods(m, SHIPS[run.shipId]?.mods ?? {});
  for (const a of run.augments) addMods(m, AUGMENTS[a]?.mods ?? {});
  addMods(m, run.mods);
  return m;
}

export type { Outcome };
