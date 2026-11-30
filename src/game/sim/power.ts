import { SPECIES, SYSTEMS } from '../data';
import type { SkillId, SystemId, TraitId } from '../types';
import type { Combat, CrewRt, ShipRt, SysRt } from './state';

// Power, manning, skills, evasion. Pure helpers over a Combat.

export const ENGINE_EVASION = [0, 5, 10, 15, 20, 25, 28, 31, 35];

const SKILL_LEVELS: Record<SkillId, [number, number]> = {
  piloting: [15, 35],
  engines: [15, 35],
  shields: [20, 45],
  weapons: [20, 45],
  repair: [12, 28],
  combat: [8, 20],
};
export const skillLevel = (c: { xp: Record<SkillId, number> }, s: SkillId): 0 | 1 | 2 => {
  const [a, b] = SKILL_LEVELS[s];
  const x = c.xp[s] ?? 0;
  return x >= b ? 2 : x >= a ? 1 : 0;
};
export const skillProgress = (c: { xp: Record<SkillId, number> }, s: SkillId): number => {
  const [a, b] = SKILL_LEVELS[s];
  const x = c.xp[s] ?? 0;
  return x >= b ? 1 : x >= a ? (x - a) / (b - a) : x / a;
};

export function hasTrait(c: CrewRt, t: TraitId): boolean {
  return c.graft === t || SPECIES[c.species].traits.includes(t);
}

export const otherSide = (s: 0 | 1): 0 | 1 => (s === 0 ? 1 : 0);
export const effSide = (c: CrewRt): 0 | 1 => (c.mcT > 0 ? otherSide(c.side) : c.side);

/** Usable capacity: level minus damage. */
export const capacity = (s: SysRt | undefined): number => (s ? Math.max(0, s.level - s.damage) : 0);

/** Bars locked by ion. */
export const ionLock = (s: SysRt): number => Math.min(s.level, Math.ceil(s.ion));

/** Working bars for a system: powered & intact (main) or intact (sub). 0 if hacked. */
export function effective(ship: ShipRt, id: SystemId, combat?: Combat): number {
  const s = ship.systems[id];
  if (!s || s.level <= 0) return 0;
  if (s.hackT > 0) return 0;
  if (id === 'sensors' && combat?.hazard === 'nebula') return 0;
  const cap = Math.max(0, capacity(s) - ionLock(s));
  if (SYSTEMS[id].kind === 'sub') return cap;
  return Math.min(s.power, cap);
}

export function halenePower(combat: Combat, ship: ShipRt): number {
  let n = 0;
  for (const c of combat.crew) {
    if (c.dead || c.side !== ship.side || c.on !== ship.side || c.drone) continue;
    if (!hasTrait(c, 'powerGen')) continue;
    const room = ship.rooms[c.room];
    if (room && room.o2 > 5) n++;
  }
  return n;
}

/** Total reactor bars available right now. */
export function reactorTotal(combat: Combat, ship: ShipRt): number {
  let r = ship.reactor + halenePower(combat, ship);
  if (ship.batteryT > 0) r += 2 * capacity(ship.systems.battery);
  r += ship.siphoned.length;
  r -= ship.drained.length;
  if (combat.hazard === 'ionstorm') r = Math.ceil(r / 2);
  return Math.max(0, r);
}

export function reactorUsed(ship: ShipRt): number {
  let n = 0;
  for (const s of Object.values(ship.systems)) if (s && SYSTEMS[s.id].kind === 'main') n += s.power;
  return n;
}

export const reactorFree = (combat: Combat, ship: ShipRt) => reactorTotal(combat, ship) - reactorUsed(ship);

/** Max bars a main system can currently take. */
export function powerCap(ship: ShipRt, id: SystemId): number {
  const s = ship.systems[id];
  if (!s) return 0;
  return Math.max(0, capacity(s) - ionLock(s));
}

/** Weapons/drones systems are powered via their items. */
export const ITEM_POWERED: SystemId[] = ['weapons', 'drones'];

export function setSystemPower(combat: Combat, ship: ShipRt, id: SystemId, want: number): void {
  const s = ship.systems[id];
  if (!s || SYSTEMS[id].kind !== 'main') return;
  const cap = powerCap(ship, id);
  const free = reactorFree(combat, ship) + s.power;
  s.power = Math.max(0, Math.min(want, cap, free));
}

/** Weapons/drones: system power = sum of powered items. */
export function syncItemPower(ship: ShipRt): void {
  const w = ship.systems.weapons;
  if (w) w.power = ship.weapons.filter((x) => x.powered).reduce((a, x) => a + x.def.power, 0);
  const d = ship.systems.drones;
  if (d) d.power = ship.drones.filter((x) => x.powered).reduce((a, x) => a + x.def.power, 0);
}

/** After damage/ion/reactor loss, shed power so nothing exceeds capacity. */
export function enforcePower(combat: Combat, ship: ShipRt): void {
  // Items first: unpower weapons/drones from the last slot until they fit.
  for (const [id, items] of [
    ['weapons', ship.weapons],
    ['drones', ship.drones],
  ] as const) {
    const s = ship.systems[id];
    const cap = s ? powerCap(ship, id) : 0;
    let used = (items as Array<{ powered: boolean; def: { power: number } }>).filter((x) => x.powered).reduce((a, x) => a + x.def.power, 0);
    for (let i = items.length - 1; i >= 0 && used > cap; i--) {
      const it = items[i] as { powered: boolean; def: { power: number }; deployed?: boolean; charge?: number };
      if (it.powered) {
        it.powered = false;
        used -= it.def.power;
        if ('charge' in it && it.charge !== undefined) it.charge = 0;
      }
    }
  }
  syncItemPower(ship);
  for (const s of Object.values(ship.systems)) {
    if (!s || SYSTEMS[s.id].kind !== 'main' || ITEM_POWERED.includes(s.id)) continue;
    s.power = Math.min(s.power, powerCap(ship, s.id));
  }
  // Reactor shortfall: shed from the least important systems.
  const shedOrder: SystemId[] = ['fabricator', 'armory', 'gravanchor', 'siphon', 'echolens', 'hullweave', 'ward', 'mindcontrol', 'hacking', 'cloaking', 'teleporter', 'clonebay', 'medbay', 'drones', 'artillery', 'oxygen', 'weapons', 'engines', 'shields'];
  let over = reactorUsed(ship) - reactorTotal(combat, ship);
  for (const id of shedOrder) {
    if (over <= 0) break;
    const s = ship.systems[id];
    if (!s || s.power <= 0) continue;
    if (id === 'weapons' || id === 'drones') {
      const items = (id === 'weapons' ? ship.weapons : ship.drones) as Array<{ powered: boolean; def: { power: number } }>;
      for (let i = items.length - 1; i >= 0 && over > 0; i--)
        if (items[i].powered) {
          items[i].powered = false;
          over -= items[i].def.power;
        }
      syncItemPower(ship);
    } else {
      const cut = Math.min(s.power, over);
      s.power -= cut;
      over -= cut;
    }
  }
}

// ── manning ──

/** The crew member manning a system's station, if any. */
export function manner(combat: Combat, ship: ShipRt, id: SystemId): CrewRt | null {
  const s = ship.systems[id];
  if (!s) return null;
  const room = ship.rooms[s.room];
  if (room.station < 0) return null;
  const sx = room.x + (room.station % room.w);
  const sy = room.y + Math.floor(room.station / room.w);
  for (const c of combat.crew) {
    if (c.dead || c.on !== ship.side || effSide(c) !== ship.side || c.stunT > 0 || c.drone) continue;
    if (c.path.length) continue;
    if (Math.round(c.x) === sx && Math.round(c.y) === sy && Math.abs(c.x - sx) < 0.2 && Math.abs(c.y - sy) < 0.2) {
      if (id === 'piloting' && hasTrait(c, 'noManning')) continue;
      return c;
    }
  }
  return null;
}

/** Manning bonus multiplier for skill-based systems (0 if unmanned). */
export function manBonus(combat: Combat, ship: ShipRt, id: SystemId, base: [number, number, number]): number {
  const c = manner(combat, ship, id);
  if (!c) return 0;
  if (hasTrait(c, 'noManning')) return 0;
  const skill = SYSTEMS[id].manned;
  if (!skill) return 0;
  let b = base[skillLevel(c, skill)];
  const sp = SPECIES[c.species];
  b *= 1 + (sp.manning?.[skill] ?? 0);
  if (hasTrait(c, 'houseFeud') && feudActive(combat, ship)) b *= 0.5;
  if (combat.hazard === 'echostorm' && (c.species === 'choir' || c.species === 'whisperborn')) b *= 1.25;
  return b;
}

export function feudActive(combat: Combat, ship: ShipRt): boolean {
  let v = false,
    l = false;
  for (const c of combat.crew) {
    if (c.dead || c.side !== ship.side) continue;
    if (c.species === 'vellisian') v = true;
    if (c.species === 'lirathi' && !c.name.includes('Vellis-Lirath')) l = true;
  }
  return v && l;
}

/** Can the ship steer (needed for evasion and FTL)? Returns the evasion factor 0..1. */
export function pilotFactor(combat: Combat, ship: ShipRt): number {
  if (ship.auto) return effective(ship, 'piloting') > 0 || !ship.systems.piloting ? 1 : 0;
  const helm = ship.systems.piloting;
  if (!helm || capacity(helm) <= 0 || helm.hackT > 0) return 0;
  if (manner(combat, ship, 'piloting')) return 1;
  const lvl = capacity(helm);
  return lvl >= 3 ? 0.8 : lvl >= 2 ? 0.5 : 0;
}

export function evasion(combat: Combat, ship: ShipRt): number {
  const pf = pilotFactor(combat, ship);
  const eng = effective(ship, 'engines');
  if (pf <= 0 || eng <= 0) return ship.cloakT > 0 ? 60 : 0;
  let e = ENGINE_EVASION[Math.min(8, eng)];
  e += manBonus(combat, ship, 'piloting', [5, 7, 10]);
  e += manBonus(combat, ship, 'engines', [5, 7, 10]);
  e *= pf;
  e += ship.mods.evasion ?? 0;
  for (const d of ship.drones) if (d.deployed && d.def.kind === 'decoy') e += d.def.amount ?? 10;
  if (ship.echoT > 0) e += [0, 25, 30, 40][Math.min(3, effective(ship, 'echolens'))] || 25;
  if (ship.foreT > 0) e += 15;
  if (ship.cloakT > 0) e += 60 + (ship.mods.cloakEvasion ?? 0);
  if (ship.gravT > 0) e -= ship.gravPen;
  const other = combat.ships[otherSide(ship.side)];
  const anchor = effective(other, 'gravanchor');
  if (anchor > 0) e -= [0, 10, 20, 30][anchor];
  if (combat.hazard === 'gravwell') e *= 0.5;
  return Math.max(0, Math.min(95, e));
}

/** XP gain helper. */
export function gainXp(c: CrewRt, s: SkillId, amt: number, mult = 1): void {
  if (c.drone) return;
  c.xp[s] = (c.xp[s] ?? 0) + amt * SPECIES[c.species].learn * mult;
}
