import { DRONES, SPECIES, SYSTEMS, WEAPONS } from '../data';
import { Rng } from '../rng';
import type { BossDef, HazardId, Mods, ShipLayoutDef, SkillId, SpeciesId, SystemId, TraitId } from '../types';
import { buildDoors, tileOwners } from './layoutGeom';
import type { Combat, CrewRt, RoomRt, ShipRt, Side, SysRt } from './state';

// Builds combat ships from a neutral ShipSpec (made by run/ from the player's
// voyage or from an enemy template/boss) and creates the Combat.

export interface CrewSpec {
  id?: number;
  name: string;
  species: SpeciesId;
  hp?: number;
  xp?: Partial<Record<SkillId, number>>;
  graft?: TraitId;
  revived?: boolean;
}

export interface ShipSpec {
  name: string;
  faction: string;
  style: string;
  paint: { hull: string; panel: string; trim: string; glow: string };
  layout: ShipLayoutDef;
  /** System per room (overrides layout's sys), or use the layout's. */
  roomSys?: Array<SystemId | null>;
  hull: number;
  maxHull: number;
  reactor: number;
  systems: Partial<Record<SystemId, number>>;
  sysDamage?: Partial<Record<SystemId, number>>;
  weapons: Array<string | null>;
  drones: Array<string | null>;
  augments: string[];
  mods: Mods;
  crew: CrewSpec[];
  auto: boolean;
  boss?: { def: BossDef; phase: number };
  missiles?: number;
  parts?: number;
}

const MANNED: SystemId[] = ['piloting', 'engines', 'weapons', 'shields', 'sensors', 'doors'];
export const zeroXp = (): Record<SkillId, number> => ({ piloting: 0, engines: 0, shields: 0, weapons: 0, repair: 0, combat: 0 });

export function buildShip(spec: ShipSpec, side: Side): ShipRt {
  const layout = spec.layout;
  const roomSys = spec.roomSys ?? layout.rooms.map((r) => r.sys ?? null);
  const rooms: RoomRt[] = layout.rooms.map((r, idx) => {
    const sys = roomSys[idx] && (spec.systems[roomSys[idx]!] ?? 0) > 0 ? roomSys[idx]! : null;
    const n = r.w * r.h;
    // Station tile: the tile nearest the room's "front" edge (nose = +x).
    let station = -1;
    if (sys && MANNED.includes(sys) && SYSTEMS[sys].manned) station = r.w > 1 ? r.w - 1 : 0;
    return { idx, x: r.x, y: r.y, w: r.w, h: r.h, sys, o2: 100, fire: new Array(n).fill(0), breach: new Array(n).fill(0), radT: 0, radDps: 0, sporeT: 0, lockT: 0, reso: 0, resoT: 0, station };
  });
  const doors = buildDoors(layout).map((d, idx) => ({ ...d, idx, open: false, locked: false, hp: 1, anim: 0, passT: 0 }));
  const systems: Partial<Record<SystemId, SysRt>> = {};
  rooms.forEach((r) => {
    if (!r.sys) return;
    const level = spec.systems[r.sys] ?? 0;
    systems[r.sys] = { id: r.sys, room: r.idx, level, damage: Math.min(level, spec.sysDamage?.[r.sys] ?? 0), power: 0, ion: 0, ionT: 0, cryoT: 0, hackT: 0, repair: 0, burn: 0 };
  });
  const weapons = spec.weapons
    .map((id, slot) => (id && WEAPONS[id] ? { def: WEAPONS[id], slot, powered: false, charge: 0, stored: 0, chain: 0, target: null, beamFrom: null, beamTo: null, auto: false, lastRoom: -1, recoil: 0 } : null))
    .filter((w): w is NonNullable<typeof w> => !!w);
  const drones = spec.drones
    .map((id, slot) => (id && DRONES[id] ? { def: DRONES[id], slot, powered: false, deployed: false, angle: slot * 2.1, cd: 0, hp: 1, unit: null, spent: false } : null))
    .filter((d): d is NonNullable<typeof d> => !!d);
  const wardMax = (spec.systems.ward ?? 0) * 2;
  return {
    side,
    name: spec.name,
    faction: spec.faction,
    style: spec.style,
    paint: spec.paint,
    rooms,
    doors,
    owner: tileOwners(layout),
    hull: spec.hull,
    maxHull: spec.maxHull,
    reactor: spec.reactor + (spec.mods.reactor ?? 0),
    systems,
    weapons,
    drones,
    shields: { layers: 0, charge: 0 },
    ward: wardMax,
    wardMax,
    wardCharge: 0,
    bonusLayer: 0,
    mods: spec.mods,
    augments: spec.augments,
    auto: spec.auto,
    ftl: 0,
    fleeing: false,
    cloakT: 0,
    cloakCd: 0,
    batteryT: 0,
    batteryCd: 0,
    echoT: 0,
    echoCd: 0,
    siphonCd: 0,
    drained: [],
    siphoned: [],
    gravT: 0,
    gravPen: 0,
    teleCd: 0,
    mcCd: 0,
    hackCd: 0,
    spike: null,
    weaveDone: 0,
    weaveT: 0,
    artCharge: 0,
    artTarget: null,
    phaseLeft: spec.mods.phaseDodge ?? 0,
    shake: 0,
    boss: spec.boss ?? null,
    destroyed: false,
    dying: 0,
    surrendered: false,
    shieldFlash: 0,
    missiles: spec.missiles ?? 99,
    parts: spec.parts ?? 99,
    foreT: 0,
    specialT: 0,
    reinforced: 0,
  };
}

let crewSeq = 1;
export function makeCrew(c: CrewSpec, side: Side, x: number, y: number, room: number): CrewRt {
  const sp = SPECIES[c.species];
  const xp = { ...zeroXp(), ...(c.xp ?? {}) };
  const maxHp = sp.hp;
  return {
    id: c.id ?? 100000 + crewSeq++,
    name: c.name,
    species: c.species,
    side,
    on: side,
    x,
    y,
    path: [],
    goal: null,
    room,
    hp: Math.min(maxHp, c.hp ?? maxHp),
    maxHp,
    xp,
    task: 'idle',
    anim: (crewSeq * 2.71) % 10,
    face: side === 0 ? 1 : -1,
    stunT: 0,
    mcT: 0,
    atkCd: 0,
    dead: false,
    cloneT: 0,
    graft: c.graft,
    revived: c.revived,
    mapped: {},
    feralT: 0,
    lockCd: 0,
    kills: 0,
    hurtT: 0,
  };
}

/** Place crew: first at stations of key systems, then spread across rooms. */
export function placeCrew(ship: ShipRt, specs: CrewSpec[], side: Side): CrewRt[] {
  const order: SystemId[] = ['piloting', 'engines', 'weapons', 'shields', 'sensors', 'doors', 'medbay', 'oxygen'];
  const used = new Set<string>();
  const out: CrewRt[] = [];
  const free = (room: number, station: boolean): [number, number] | null => {
    const r = ship.rooms[room];
    const tiles: Array<[number, number]> = [];
    for (let y = r.y; y < r.y + r.h; y++) for (let x = r.x; x < r.x + r.w; x++) tiles.push([x, y]);
    if (station && r.station >= 0) {
      const t = tiles[r.station];
      if (!used.has(`${t[0]},${t[1]}`)) return t;
    }
    return tiles.find((t) => !used.has(`${t[0]},${t[1]}`)) ?? null;
  };
  let si = 0;
  for (const c of specs) {
    let spot: [number, number] | null = null;
    let room = 0;
    while (si < order.length && !spot) {
      const sys = ship.systems[order[si]];
      si++;
      if (sys && sys.level > 0) {
        spot = free(sys.room, true);
        room = sys.room;
      }
    }
    if (!spot) {
      for (let r = 0; r < ship.rooms.length && !spot; r++) {
        spot = free(r, false);
        room = r;
      }
    }
    if (!spot) spot = [ship.rooms[0].x, ship.rooms[0].y];
    used.add(`${spot[0]},${spot[1]}`);
    out.push(makeCrew(c, side, spot[0], spot[1], room));
  }
  return out;
}

export function createCombat(player: ShipSpec, enemy: ShipSpec, opts: { seed: number; hazard?: HazardId | null; canSurrender?: boolean; canFlee?: boolean }): Combat {
  const s0 = buildShip(player, 0);
  const s1 = buildShip(enemy, 1);
  const crew = [...placeCrew(s0, player.crew, 0), ...(enemy.auto ? [] : placeCrew(s1, enemy.crew, 1))];
  const combat: Combat = {
    t: 0,
    rng: new Rng(opts.seed),
    ships: [s0, s1],
    crew,
    projectiles: [],
    beams: [],
    fx: [],
    events: [],
    hazard: opts.hazard ?? null,
    hazardT: 8,
    nextId: 1,
    volley: 1,
    result: null,
    canSurrender: !!opts.canSurrender,
    canFlee: !!opts.canFlee,
    surrenderPending: false,
    warnT: 0,
    seeEnemy: false,
    seeCharge: false,
    ai: { powerT: 0, boardT: 12, hackT: 6, mcT: 10, cloakT: 5, fleeT: 0, targetT: 0 },
  };
  return combat;
}
