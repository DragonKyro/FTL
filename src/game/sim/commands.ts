import { SYSTEMS } from '../data';
import type { SystemId } from '../types';
import { orderTo } from './crew';
import { fx, igniteRoom, roomCenter } from './damage';
import { freeTile } from './path';
import { effective, effSide, enforcePower, hasTrait, otherSide, powerCap, reactorFree, setSystemPower, syncItemPower } from './power';
import type { Combat, CrewRt, Side } from './state';

// Player (and AI) commands. The UI changes a battle only through these.

export function addPower(c: Combat, side: Side, id: SystemId, delta: number): boolean {
  const ship = c.ships[side];
  const s = ship.systems[id];
  if (!s || SYSTEMS[id].kind !== 'main' || id === 'weapons' || id === 'drones') return false;
  const before = s.power;
  setSystemPower(c, ship, id, s.power + delta);
  return s.power !== before;
}

export function toggleWeapon(c: Combat, side: Side, slot: number, on?: boolean): boolean {
  const ship = c.ships[side];
  const w = ship.weapons.find((x) => x.slot === slot);
  const sys = ship.systems.weapons;
  if (!w || !sys) return false;
  const want = on ?? !w.powered;
  if (!want) {
    w.powered = false;
    syncItemPower(ship);
    return true;
  }
  if (w.powered) return false;
  const used = ship.weapons.filter((x) => x.powered).reduce((a, x) => a + x.def.power, 0);
  if (used + w.def.power > powerCap(ship, 'weapons')) return false;
  if (reactorFree(c, ship) < w.def.power) return false;
  w.powered = true;
  syncItemPower(ship);
  return true;
}

export function toggleDrone(c: Combat, side: Side, slot: number, on?: boolean): boolean {
  const ship = c.ships[side];
  const d = ship.drones.find((x) => x.slot === slot);
  if (!d || !ship.systems.drones || d.spent) return false;
  const want = on ?? !d.powered;
  if (!want) {
    d.powered = false;
    syncItemPower(ship);
    return true;
  }
  if (d.powered) return false;
  if (!d.deployed && ship.parts <= 0 && d.def.kind !== 'hullrepair') return false;
  const used = ship.drones.filter((x) => x.powered).reduce((a, x) => a + x.def.power, 0);
  if (used + d.def.power > powerCap(ship, 'drones')) return false;
  if (reactorFree(c, ship) < d.def.power) return false;
  d.powered = true;
  syncItemPower(ship);
  return true;
}

export function setTarget(c: Combat, side: Side, slot: number, room: number | null, beam?: { from: [number, number]; to: [number, number] }): void {
  const w = c.ships[side].weapons.find((x) => x.slot === slot);
  if (!w) return;
  w.target = room;
  w.beamFrom = beam?.from ?? null;
  w.beamTo = beam?.to ?? null;
}

export function setAuto(c: Combat, side: Side, slot: number, auto: boolean): void {
  const w = c.ships[side].weapons.find((x) => x.slot === slot);
  if (w) w.auto = auto;
}

export function moveCrew(c: Combat, ids: number[], room: number, shipSide?: Side): number {
  let n = 0;
  for (const id of ids) {
    const cr = c.crew.find((x) => x.id === id);
    if (!cr || cr.dead || cr.drone) continue;
    if (shipSide !== undefined && cr.on !== shipSide) continue;
    if (orderTo(c, cr, room)) n++;
  }
  return n;
}

export function toggleDoor(c: Combat, side: Side, idx: number, open?: boolean): void {
  const ship = c.ships[side];
  const d = ship.doors[idx];
  if (!d) return;
  if (ship.systems.doors && ship.systems.doors.hackT > 0) return;
  d.open = open ?? !d.open;
  c.events.push({ kind: 'sfx', id: 'door', side });
}

export function setAllDoors(c: Combat, side: Side, open: boolean, includeAirlocks = false): void {
  for (const d of c.ships[side].doors) if (d.b >= 0 || includeAirlocks || !open) toggleDoor(c, side, d.idx, open);
}

export function activateCloak(c: Combat, side: Side): boolean {
  const s = c.ships[side];
  const lvl = effective(s, 'cloaking');
  if (lvl <= 0 || s.cloakT > 0 || s.cloakCd > 0) return false;
  s.cloakT = [0, 5, 10, 15][Math.min(3, lvl)];
  c.events.push({ kind: 'sfx', id: 'cloak', side });
  return true;
}

export function activateBattery(c: Combat, side: Side): boolean {
  const s = c.ships[side];
  if (effective(s, 'battery') <= 0 || s.batteryT > 0 || s.batteryCd > 0) return false;
  s.batteryT = 30;
  c.events.push({ kind: 'sfx', id: 'battery', side });
  return true;
}

export function activateEcho(c: Combat, side: Side): boolean {
  const s = c.ships[side];
  const lvl = effective(s, 'echolens');
  if (lvl <= 0 || s.echoT > 0 || s.echoCd > 0) return false;
  s.echoT = [0, 4, 6, 8][Math.min(3, lvl)];
  s.echoCd = 25;
  c.events.push({ kind: 'sfx', id: 'echo', side });
  return true;
}

export function activateSiphon(c: Combat, side: Side): boolean {
  const s = c.ships[side];
  const o = c.ships[otherSide(side)];
  const lvl = effective(s, 'siphon');
  if (lvl <= 0 || s.siphonCd > 0 || o.destroyed) return false;
  const t = [0, 8, 10, 12][Math.min(3, lvl)];
  for (let i = 0; i < lvl; i++) {
    o.drained.push({ t });
    s.siphoned.push({ t });
  }
  s.siphonCd = 20;
  enforcePower(c, o);
  c.events.push({ kind: 'sfx', id: 'siphon', side });
  return true;
}

/** Hacking: first use launches the spike (1 drone part); later uses pulse it. */
export function activateHack(c: Combat, side: Side, room?: number): boolean {
  const s = c.ships[side];
  const o = c.ships[otherSide(side)];
  const lvl = effective(s, 'hacking');
  if (lvl <= 0 || o.destroyed) return false;
  if (!s.spike) {
    if (room === undefined || s.parts <= 0) return false;
    s.parts--;
    s.spike = { room, t: -1.5 };
    c.events.push({ kind: 'sfx', id: 'spike', side });
    return true;
  }
  if (s.spike.t < 0 || s.hackCd > 0) return false;
  const r = o.rooms[s.spike.room];
  const dur = [0, 4, 7, 10][Math.min(3, lvl)];
  if (r.sys) {
    const sys = o.systems[r.sys]!;
    sys.hackT = dur;
    enforcePower(c, o);
    for (const cr of c.crew) if (!cr.dead && cr.on === o.side && cr.room === r.idx && hasTrait(cr, 'hackable')) cr.stunT = Math.max(cr.stunT, dur);
  }
  s.hackCd = 15 + dur;
  fx(c, 'ion', o.side, roomCenter(r)[0], roomCenter(r)[1], 1, { color: '#5ffff0' });
  c.events.push({ kind: 'sfx', id: 'hack', side });
  return true;
}

export function activateMind(c: Combat, side: Side, onShip: Side, room: number): boolean {
  const s = c.ships[side];
  const lvl = effective(s, 'mindcontrol');
  if (lvl <= 0 || s.mcCd > 0) return false;
  const targets = c.crew.filter((x) => !x.dead && !x.drone && x.on === onShip && x.room === room && effSide(x) !== side && !hasTrait(x, 'mindShield') && x.mcT <= 0);
  if (!targets.length) return false;
  const t = targets[0];
  let dur = [0, 10, 16, 22][Math.min(3, lvl)];
  const telepath = c.crew.some((x) => !x.dead && x.side === t.side && hasTrait(x, 'telepathic'));
  if (telepath) dur *= 0.5;
  t.mcT = dur;
  t.path = [];
  if (lvl >= 3) t.hp = Math.min(t.maxHp * 1.5, t.hp * 1.5);
  s.mcCd = 20 + dur;
  fx(c, 'text', onShip, t.x, t.y - 0.5, 1.2, { text: 'MINDLOCKED', color: '#ff8bd8' });
  c.events.push({ kind: 'sfx', id: 'mind', side });
  return true;
}

const padCap = (lvl: number) => [0, 2, 3, 4][Math.min(3, lvl)];

export function teleportSend(c: Combat, side: Side, room: number, who?: CrewRt[]): boolean {
  const s = c.ships[side];
  const o = c.ships[otherSide(side)];
  const lvl = effective(s, 'teleporter');
  if (lvl <= 0 || s.teleCd > 0 || o.destroyed) return false;
  if (o.rooms[room].lockT > 0) return false;
  const pad = s.systems.teleporter!.room;
  const crew = (who ?? c.crew.filter((x) => !x.dead && !x.drone && x.side === side && x.on === side && x.room === pad && x.stunT <= 0 && !x.path.length && x.mcT <= 0)).slice(0, padCap(lvl));
  if (!crew.length) return false;
  for (const cr of crew) {
    fx(c, 'teleport', side, cr.x, cr.y, 0.8, { color: '#ffd84d' });
    cr.on = o.side;
    cr.room = room;
    const r = o.rooms[room];
    cr.x = r.x;
    cr.y = r.y;
    cr.path = [];
    const tile = freeTile(o, room, c.crew, cr, false);
    if (tile) [cr.x, cr.y] = tile;
    fx(c, 'teleport', o.side, cr.x, cr.y, 0.8, { color: '#ffd84d' });
    if (hasTrait(cr, 'fireBorn')) igniteRoom(c, o, room, 30);
  }
  s.teleCd = [0, 20, 15, 10][Math.min(3, lvl)];
  c.events.push({ kind: 'sfx', id: 'teleport', side });
  return true;
}

export function teleportReturn(c: Combat, side: Side): boolean {
  const s = c.ships[side];
  const lvl = effective(s, 'teleporter');
  if (lvl <= 0 || s.teleCd > 0) return false;
  const away = c.crew.filter((x) => !x.dead && !x.drone && x.side === side && x.on !== side && x.mcT <= 0);
  if (!away.length) return false;
  const pad = s.systems.teleporter!.room;
  const r = s.rooms[pad];
  for (const cr of away) {
    fx(c, 'teleport', cr.on, cr.x, cr.y, 0.8, { color: '#ffd84d' });
    cr.on = side;
    cr.room = pad;
    cr.x = r.x;
    cr.y = r.y;
    cr.path = [];
    const tile = freeTile(s, pad, c.crew, cr, false);
    if (tile) [cr.x, cr.y] = tile;
  }
  s.teleCd = [0, 20, 15, 10][Math.min(3, lvl)];
  c.events.push({ kind: 'sfx', id: 'teleport', side });
  return true;
}

export function setArtilleryTarget(c: Combat, side: Side, room: number | null): void {
  c.ships[side].artTarget = room;
}

/** Initial power: fill systems by priority (used for both ships at fight start). */
export function autoPower(c: Combat, side: Side): void {
  const ship = c.ships[side];
  const order: SystemId[] = ['shields', 'engines', 'oxygen', 'medbay', 'clonebay', 'hullweave', 'ward', 'echolens', 'gravanchor', 'artillery', 'armory', 'teleporter', 'cloaking', 'hacking', 'mindcontrol', 'siphon'];
  const fill = (id: SystemId, n?: number) => {
    const s = ship.systems[id];
    if (!s) return;
    setSystemPower(c, ship, id, n ?? s.level);
  };
  fill('shields');
  // Keep the ship steerable: one bar of engines before weapons.
  if (ship.systems.engines) setSystemPower(c, ship, 'engines', Math.max(ship.systems.engines.power, 1));
  for (const w of ship.weapons) toggleWeapon(c, side, w.slot, true);
  for (const id of order.slice(1)) {
    if (id === 'oxygen' || id === 'medbay' || id === 'clonebay') fill(id, 1);
    else fill(id);
  }
  for (const d of ship.drones) if (side === 1 || d.def.kind === 'defense') toggleDrone(c, side, d.slot, true);
  enforcePower(c, ship);
}

/** Start of battle: power both ships, apply pre-charge / shield-primer mods. */
export function beginBattle(c: Combat): void {
  autoPower(c, 0);
  autoPower(c, 1);
  for (const ship of c.ships) {
    const pre = ship.mods.preCharge ?? 0;
    if (pre > 0) for (const w of ship.weapons) if (w.powered) w.charge = w.def.charge * Math.min(1, pre);
    if (ship.mods.shieldStart) ship.shields.layers = Math.floor(effective(ship, 'shields') / 2);
  }
}
