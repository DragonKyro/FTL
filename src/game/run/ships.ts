import { BOSSES, CREW_NAMES, DRONES, ENEMY_TEMPLATES, ENEMY_TEMPLATE_LIST, FACTIONS, SHIPS, WEAPONS } from '../data';
import type { Rng } from '../rng';
import type { CrewSpec, ShipSpec } from '../sim/build';
import type { EnemySpec, FactionId, SpeciesId, SystemId } from '../types';
import { effectiveMods } from './events';
import type { RunState } from './state';

// Builds combat ShipSpecs: the player's from the voyage, enemies from an
// EnemySpec + faction + sector depth, bosses from their phase tables.

export function playerSpec(run: RunState): ShipSpec {
  const def = SHIPS[run.shipId];
  return {
    name: run.shipName,
    faction: def.faction,
    style: def.style,
    paint: def.paint,
    layout: def.layout,
    roomSys: run.roomSys,
    hull: run.hull,
    maxHull: run.maxHull,
    reactor: run.reactor,
    systems: run.systems,
    sysDamage: run.sysDamage,
    weapons: run.weapons,
    drones: run.drones,
    augments: run.augments,
    mods: effectiveMods(run),
    crew: run.crew.map((c) => ({ id: c.id, name: c.name, species: c.species, hp: c.hp, xp: c.xp, graft: c.graft, revived: c.revived })),
    auto: false,
    missiles: run.missiles,
    parts: run.droneParts,
  };
}

const ROLE_W: Record<string, Partial<Record<string, number>>> = {
  default: { scout: 2, fighter: 4, gunship: 3, cruiser: 2, bomber: 2, boarder: 2, carrier: 1, auto: 1 },
  wardens: { auto: 6, gunship: 1 },
  outerlight: { fighter: 3, cruiser: 2, gunship: 2, boarder: 2 },
  independent: { freighter: 3, scout: 3, fighter: 3, gunship: 1 },
  drift: { freighter: 2, fighter: 3, carrier: 2, scout: 2 },
  verge: { gunship: 3, cruiser: 3, carrier: 2, fighter: 2 },
  blackvein: { fighter: 4, boarder: 3, bomber: 3, scout: 2 },
  mhirsa: { boarder: 5, fighter: 3, gunship: 2 },
  concordat: { gunship: 4, cruiser: 3, bomber: 2, fighter: 2 },
  lattice: { auto: 4, carrier: 3, cruiser: 1 },
};

function crewName(rng: Rng, sp: SpeciesId): string {
  const pool = CREW_NAMES[sp] ?? CREW_NAMES.any;
  return rng.pick(pool.length ? pool : CREW_NAMES.any);
}

export interface EnemyBuild {
  spec: ShipSpec;
  strength: number;
  faction: FactionId;
}

export function enemySpec(run: RunState, es: EnemySpec, rng: Rng, beaconFaction: FactionId): EnemyBuild {
  if (es.boss) return bossSpec(run, es, rng);
  const faction = es.faction ?? beaconFaction;
  const f = FACTIONS[faction] ?? FACTIONS.independent;
  const strength = Math.max(0, Math.min(11, run.sector - 1 + (es.strength ?? 0)));
  const roles = ROLE_W[faction] ?? ROLE_W.default;
  const templ =
    (es.template && ENEMY_TEMPLATES[es.template]) ||
    rng.weighted(
      ENEMY_TEMPLATE_LIST.filter((t) => (roles[t.role === 'civilian' ? 'freighter' : t.role] ?? 0) > 0 && t.role !== 'station'),
      (t) => (roles[t.role === 'civilian' ? 'freighter' : t.role] ?? 0) * (t.role === 'cruiser' && strength < 3 ? 0.3 : 1),
    ) ||
    ENEMY_TEMPLATES.fighter;
  const sys: Partial<Record<SystemId, number>> = { ...templ.systems };
  const up = (id: SystemId, n: number, max = 8) => {
    if (sys[id] !== undefined) sys[id] = Math.min(max, (sys[id] ?? 0) + n);
  };
  up('shields', strength >= 7 ? 4 : strength >= 3 ? 2 : 0, 8);
  up('engines', Math.floor(strength / 2), 8);
  up('weapons', Math.floor(strength * 0.6) - (strength <= 1 ? 1 : 0), 8);
  for (const id of ['oxygen', 'medbay', 'drones', 'teleporter', 'piloting', 'sensors', 'doors'] as SystemId[]) up(id, Math.floor(strength / 4), id === 'oxygen' || id === 'medbay' || id === 'teleporter' || id === 'piloting' || id === 'sensors' || id === 'doors' ? 3 : 8);
  // Optional system in the free slot for tougher ships.
  const slot = templ.layout.rooms.findIndex((r) => !r.sys);
  const roomSys = templ.layout.rooms.map((r) => r.sys ?? null);
  if (slot >= 0 && strength >= 4 && rng.chance(0.55)) {
    const extra = rng.pick<SystemId>(faction === 'lirath' || faction === 'lattice' ? ['hacking', 'cloaking'] : faction === 'mhirsa' || faction === 'blackvein' ? ['teleporter', 'cloaking'] : ['cloaking', 'hacking', 'mindcontrol', 'teleporter']);
    if (!sys[extra]) {
      roomSys[slot] = extra;
      sys[extra] = Math.min(3, 1 + Math.floor((strength - 4) / 3));
    }
  }
  // Weapons fit the weapon budget.
  const budget = sys.weapons ?? 0;
  let weapons: string[] = es.weapons ? [...es.weapons] : [];
  if (!weapons.length) {
    const pool = f.weapons.filter((id) => WEAPONS[id] && WEAPONS[id].power <= budget);
    let used = 0;
    for (let i = 0; i < templ.weaponSlots && pool.length; i++) {
      const left = budget - used;
      const fits = pool.filter((id) => WEAPONS[id].power <= left);
      if (!fits.length) break;
      const pick = rng.weighted(fits, (id) => 1 + (strength >= 4 ? WEAPONS[id].cost / 60 : 60 / WEAPONS[id].cost));
      if (!pick) break;
      weapons.push(pick);
      used += WEAPONS[pick].power;
    }
    if (!weapons.length) weapons = ['twin_needle'];
  }
  if ((sys.weapons ?? 0) < weapons.reduce((a, id) => a + (WEAPONS[id]?.power ?? 0), 0)) sys.weapons = Math.min(8, weapons.reduce((a, id) => a + (WEAPONS[id]?.power ?? 0), 0));
  const drones: string[] = [];
  if ((sys.drones ?? 0) > 0 && templ.droneSlots > 0) {
    let left = sys.drones ?? 0;
    for (let i = 0; i < templ.droneSlots; i++) {
      const fits = f.drones.filter((id) => DRONES[id] && DRONES[id].power <= left && DRONES[id].kind !== 'hullrepair');
      if (!fits.length) break;
      const d = rng.pick(fits);
      drones.push(d);
      left -= DRONES[d].power;
    }
  }
  // Crew.
  const crew: CrewSpec[] = [];
  if (!templ.auto) {
    const n = Math.min(templ.layout.rooms.reduce((a, r) => a + r.w * r.h, 0), templ.crewCount + Math.floor(strength / 3));
    const weights = Object.entries(f.crew) as Array<[SpeciesId, number]>;
    for (let i = 0; i < n; i++) {
      const sp: SpeciesId = es.crew?.[i % es.crew.length] ?? rng.weighted(weights, (w) => w[1])![0];
      crew.push({ name: crewName(rng, sp), species: sp, xp: { piloting: strength * 4, engines: strength * 4, shields: strength * 5, weapons: strength * 5, repair: strength * 3, combat: strength * 2 } });
    }
  }
  const power = (sys.shields ?? 0) + (sys.weapons ?? 0) + (sys.engines ?? 0) + (sys.oxygen ?? 0) + (sys.medbay ?? 0) + (sys.drones ?? 0) + (roomSys[slot] && slot >= 0 ? (sys[roomSys[slot]!] ?? 0) : 0);
  const hull = templ.hull + Math.floor(strength * 1.25);
  const name = es.name ?? rng.pick(f.shipNames);
  return {
    faction,
    strength,
    spec: {
      name,
      faction,
      style: f.style,
      paint: factionPaint(faction),
      layout: templ.layout,
      roomSys,
      hull,
      maxHull: hull,
      reactor: Math.max((sys.shields ?? 0) + (sys.weapons ?? 0) + Math.ceil((sys.engines ?? 0) * 0.6) + 1, Math.round(power * (0.8 + strength * 0.03))),
      systems: sys,
      weapons,
      drones,
      augments: [],
      mods: { evasion: 0, weaponCharge: strength * 1.5 },
      crew,
      auto: !!templ.auto,
    },
  };
}

function bossSpec(run: RunState, es: EnemySpec, rng: Rng): EnemyBuild {
  const b = BOSSES[es.boss!];
  const ph = b.phases[0];
  let layout = b.layout;
  let roomSys: Array<SystemId | null> | undefined;
  let crew: CrewSpec[] = b.crew.map((sp) => ({ name: crewName(rng, sp), species: sp, xp: { piloting: 40, engines: 40, shields: 50, weapons: 50, repair: 30, combat: 20 } }));
  const special = ph.special ?? [];
  if (special.includes('mirror')) {
    const mine = SHIPS[run.shipId];
    layout = mine.layout;
    roomSys = run.roomSys.map((s) => s);
    // Make sure the phase's systems have rooms (mirror keeps your layout).
    for (const id of Object.keys(ph.systems) as SystemId[]) if (!roomSys.includes(id)) {
      const free = roomSys.indexOf(null);
      if (free >= 0) roomSys[free] = id;
    }
    crew = run.crew.map((c) => ({ name: `Mirror ${c.name.split(' ')[0]}`, species: 'hollow' as SpeciesId, xp: c.xp }));
  }
  return {
    faction: b.faction,
    strength: 10,
    spec: {
      name: b.name,
      faction: b.faction,
      style: b.style,
      paint: b.paint,
      layout,
      roomSys,
      hull: ph.hull,
      maxHull: ph.hull,
      reactor: ph.reactor,
      systems: { ...ph.systems },
      weapons: ph.weapons,
      drones: ph.drones ?? [],
      augments: [],
      mods: { weaponCharge: 5 },
      crew,
      auto: false,
      boss: { def: b, phase: 0 },
    },
  };
}

/** Derive a hull paint from faction colours. */
export function factionPaint(f: FactionId): ShipSpec['paint'] {
  const fd = FACTIONS[f];
  const P: Partial<Record<FactionId, ShipSpec['paint']>> = {
    consilium: { hull: '#b8c4d4', panel: '#6a7a92', trim: '#3d7fd9', glow: '#8fd8ff' },
    concordat: { hull: '#5a4a44', panel: '#2e2420', trim: '#ff5a3d', glow: '#ffb38a' },
    verge: { hull: '#b89a5a', panel: '#6a5528', trim: '#ffe080', glow: '#fff0b0' },
    blackvein: { hull: '#3a2a30', panel: '#1e1418', trim: '#c43c5a', glow: '#ff8aa8' },
    choral: { hull: '#e6dcc0', panel: '#a8986e', trim: '#d9b23d', glow: '#fff3a8' },
    unmade: { hull: '#2e2a34', panel: '#16141a', trim: '#8a7aa8', glow: '#c8b8ff' },
    verdantis: { hull: '#5a7a42', panel: '#34481f', trim: '#a8e07a', glow: '#d8ff9a' },
    splice: { hull: '#9a9078', panel: '#5e5644', trim: '#b5ff5a', glow: '#e0ff9a' },
    lattice: { hull: '#d0dce4', panel: '#86969f', trim: '#3fd0ff', glow: '#9ff6ff' },
    mhirsa: { hull: '#8c6a54', panel: '#5a4232', trim: '#e0643a', glow: '#ffb38a' },
    andrachen: { hull: '#3a2e4a', panel: '#1e1628', trim: '#d8b46a', glow: '#ffe0a0' },
    drift: { hull: '#94a29e', panel: '#56645f', trim: '#5fd6c8', glow: '#a8fff0' },
    vellis: { hull: '#5a1a22', panel: '#2e0a10', trim: '#ffd88a', glow: '#ff8a8a' },
    lirath: { hull: '#1e2448', panel: '#0e1226', trim: '#e8ecff', glow: '#8a9aff' },
    wardens: { hull: '#d8d0b8', panel: '#8a8268', trim: '#3fffc8', glow: '#a8fff0' },
    outerlight: { hull: '#e8f0fa', panel: '#a8b8d0', trim: '#c58cff', glow: '#ffffff' },
    independent: { hull: '#9aa0a8', panel: '#5a6068', trim: '#d0a060', glow: '#ffd8a0' },
  };
  return P[f] ?? { hull: '#9aa0a8', panel: '#5a6068', trim: fd?.color ?? '#fff', glow: fd?.accent ?? '#fff' };
}
