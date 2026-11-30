import { SPECIES } from '../data';
import type { SystemId } from '../types';
import { crewInRoom, damageCrew, fx, igniteRoom } from './damage';
import { tileKey } from './layoutGeom';
import { crewDest, doorAt, findPath, freeTile } from './path';
import { capacity, effective, effSide, enforcePower, gainXp, hasTrait, skillLevel } from './power';
import type { Combat, CrewRt, ShipRt } from './state';

// Crew: walking (through doors), tasks in their room, melee, environment
// damage (air, fire, radiation, spores) and species traits.

const BASE_SPEED = 2.1; // tiles/s
const HIT_EVERY = 1.0;
const BASE_MELEE = 10;

export function speedOf(c: Combat, cr: CrewRt): number {
  let s = BASE_SPEED * SPECIES[cr.species].speed;
  if (cr.drone) s = BASE_SPEED * 1.1;
  if (hasTrait(cr, 'slowStart') && (cr.mapped?.[cr.room] ?? 0) < 4) s *= 0.5;
  if (hasTrait(cr, 'echoPanic') && destroyedSystems(c.ships[cr.side]) >= 3) s *= 0.6;
  return s;
}

function destroyedSystems(ship: ShipRt): number {
  let n = 0;
  for (const s of Object.values(ship.systems)) if (s && s.level > 0 && capacity(s) === 0) n++;
  return n;
}

/** Order crew to a room (player or AI). */
export function orderTo(c: Combat, cr: CrewRt, room: number): boolean {
  const ship = c.ships[cr.on];
  if (cr.dead || room < 0 || room >= ship.rooms.length) return false;
  const want = !!ship.rooms[room].sys && ship.rooms[room].station >= 0;
  const tile = freeTile(ship, room, c.crew, cr, want);
  if (!tile) return false;
  const sx = Math.round(cr.x);
  const sy = Math.round(cr.y);
  const friendly = effSide(cr) === ship.side;
  const path = findPath(ship, sx, sy, tile[0], tile[1], { phase: hasTrait(cr, 'phaseWalk') && !cr.drone, canPass: () => true });
  if (!path) return false;
  cr.path = path;
  cr.goal = room;
  // Snap to tile centre first if mid-step.
  if (Math.abs(cr.x - sx) > 0.05 || Math.abs(cr.y - sy) > 0.05) cr.path.unshift([sx, sy]);
  void friendly;
  return true;
}

function stepMove(c: Combat, cr: CrewRt, dt: number): void {
  const ship = c.ships[cr.on];
  if (!cr.path.length) return;
  const [tx, ty] = cr.path[0];
  const fromRoom = ship.owner.get(tileKey(Math.round(cr.x), Math.round(cr.y)));
  const toRoom = ship.owner.get(tileKey(tx, ty));
  // Crossing a door?
  if (fromRoom !== undefined && toRoom !== undefined && fromRoom !== toRoom && !(hasTrait(cr, 'phaseWalk') && !cr.drone)) {
    const dx = Math.sign(tx - Math.round(cr.x));
    const dy = Math.sign(ty - Math.round(cr.y));
    const d = dx > 0 ? 'e' : dx < 0 ? 'w' : dy > 0 ? 's' : 'n';
    const di = doorAt(ship, Math.round(cr.x), Math.round(cr.y), d);
    if (di >= 0) {
      const door = ship.doors[di];
      const friendly = effSide(cr) === ship.side;
      const shut = !door.open && door.passT <= 0;
      if (friendly) door.passT = Math.max(door.passT, 0.7);
      else if (shut) {
        // Hostile: break the door down.
        cr.atkCd -= dt;
        cr.task = 'fight';
        if (cr.atkCd <= 0) {
          cr.atkCd = HIT_EVERY;
          door.hp -= BASE_MELEE * SPECIES[cr.species].melee;
          if (door.hp <= 0) {
            door.passT = 5;
            door.hp = doorMaxHp(ship);
            c.events.push({ kind: 'sfx', id: 'doorBreak', side: ship.side });
          }
        }
        return;
      }
    }
  }
  const sp = speedOf(c, cr) * dt;
  const ddx = tx - cr.x;
  const ddy = ty - cr.y;
  const dist = Math.hypot(ddx, ddy);
  if (ddx !== 0) cr.face = ddx > 0 ? 1 : -1;
  cr.task = 'walk';
  if (dist <= sp) {
    cr.x = tx;
    cr.y = ty;
    cr.path.shift();
    const r = ship.owner.get(tileKey(tx, ty));
    if (r !== undefined) cr.room = r;
    if (!cr.path.length) cr.task = 'idle';
  } else {
    cr.x += (ddx / dist) * sp;
    cr.y += (ddy / dist) * sp;
  }
}

export function doorMaxHp(ship: ShipRt): number {
  const lvl = capacity(ship.systems.doors) + (ship.mods.doorHp ?? 0);
  return [12, 30, 60, 100, 140][Math.min(4, lvl)];
}

function tileIndex(ship: ShipRt, room: number, x: number, y: number): number {
  const r = ship.rooms[room];
  return (Math.round(y) - r.y) * r.w + (Math.round(x) - r.x);
}

/** Per-tick crew update. */
export function tickCrew(c: Combat, dt: number): void {
  for (const cr of c.crew) {
    if (cr.dead) {
      tickClone(c, cr, dt);
      continue;
    }
    cr.anim += dt;
    if (cr.hurtT > 0) cr.hurtT -= dt;
    if (cr.mcT > 0) cr.mcT = Math.max(0, cr.mcT - dt);
    if (cr.lockCd > 0) cr.lockCd -= dt;
    const ship = c.ships[cr.on];
    const room = ship.rooms[cr.room];
    if (cr.mapped) cr.mapped[cr.room] = (cr.mapped[cr.room] ?? 0) + dt;
    environment(c, cr, ship, dt);
    if (cr.dead) continue;
    if (cr.stunT > 0) {
      cr.stunT -= dt;
      cr.task = 'idle';
      continue;
    }
    // Fight anyone hostile in this room.
    const side = effSide(cr);
    const foes = c.crew.filter((o) => !o.dead && o.on === cr.on && o.room === cr.room && effSide(o) !== side);
    if (foes.length && !cr.path.length) {
      if (hasTrait(cr, 'pacifist')) {
        cr.task = 'idle';
      } else {
        melee(c, cr, foes, dt);
        continue;
      }
    }
    if (cr.path.length) {
      stepMove(c, cr, dt);
      continue;
    }
    // Room tasks.
    const friendlyShip = side === ship.side;
    if (cr.drone === 'boarder' || (!friendlyShip && !cr.drone)) {
      // Saboteur: wreck the system here.
      sabotage(c, cr, ship, dt);
      continue;
    }
    if (!friendlyShip) {
      cr.task = 'idle';
      continue;
    }
    if (cr.drone === 'antiboard') {
      cr.task = 'idle';
      continue;
    }
    const ti = tileIndex(ship, cr.room, cr.x, cr.y);
    const fireIdx = room.fire.findIndex((f) => f > 0);
    if (fireIdx >= 0 && cr.drone !== 'repair') {
      cr.task = 'fire';
      const rate = 34 * (cr.drone ? 1.4 : 1);
      room.fire[fireIdx] = Math.max(0, room.fire[fireIdx] - rate * dt);
      if (room.fire[fireIdx] === 0) gainXp(cr, 'repair', 0.5);
      continue;
    }
    const brIdx = room.breach.findIndex((b) => b > 0);
    if (brIdx >= 0 && cr.drone !== 'repair') {
      cr.task = 'breach';
      room.breach[brIdx] = Math.max(0, room.breach[brIdx] - 14 * repairMult(c, cr) * dt);
      if (room.breach[brIdx] === 0) gainXp(cr, 'repair', 1);
      continue;
    }
    if (cr.drone === 'firefighter') {
      cr.task = 'idle';
      continue;
    }
    const sys = room.sys ? ship.systems[room.sys] : undefined;
    if (sys && (sys.damage > 0 || sys.burn > 0.01)) {
      cr.task = 'repair';
      sys.repair += dt * 0.16 * repairMult(c, cr) * (sys.cryoT > 0 ? 0.6 : 1);
      if (sys.repair >= 1) {
        sys.repair = 0;
        sys.damage = Math.max(0, sys.damage - 1);
        sys.burn = 0;
        gainXp(cr, 'repair', 1.5);
        c.events.push({ kind: 'sfx', id: 'repaired', side: ship.side });
        fx(c, 'text', ship.side, room.x + room.w / 2 - 0.5, room.y - 0.1, 0.9, { text: 'REPAIRED', color: '#7fe3a1' });
      }
      continue;
    }
    if (cr.drone === 'repair') {
      cr.task = 'idle';
      continue;
    }
    // Manning.
    if (sys && room.station === ti && sys.level > 0) {
      cr.task = 'man';
      const skill = sysSkill(sys.id);
      if (skill && c.t % 4 < dt) gainXp(cr, skill, 1, 1 + (c.ships[cr.side].mods.crewXp ?? 0) / 100);
      continue;
    }
    // Medbay heal.
    if (room.sys === 'medbay' && cr.hp < cr.maxHp) {
      cr.task = 'heal';
      continue;
    }
    cr.task = 'idle';
  }
}

function sysSkill(id: SystemId) {
  return id === 'piloting' ? 'piloting' : id === 'engines' ? 'engines' : id === 'weapons' ? 'weapons' : id === 'shields' ? 'shields' : null;
}

export function repairMult(c: Combat, cr: CrewRt): number {
  const sp = SPECIES[cr.species];
  let m = cr.drone ? 1 : sp.repair * (1 + 0.1 * skillLevel(cr, 'repair'));
  m *= 1 + (c.ships[cr.side].mods.repairSpeed ?? 0) / 100;
  if (hasTrait(cr, 'echoPanic') && destroyedSystems(c.ships[cr.side]) >= 3) m *= 0.5;
  return m;
}

function melee(c: Combat, cr: CrewRt, foes: CrewRt[], dt: number): void {
  cr.task = 'fight';
  cr.atkCd -= dt;
  const t = foes.reduce((a, b) => (Math.hypot(a.x - cr.x, a.y - cr.y) <= Math.hypot(b.x - cr.x, b.y - cr.y) ? a : b));
  if (t.x !== cr.x) cr.face = t.x > cr.x ? 1 : -1;
  if (cr.atkCd > 0) return;
  cr.atkCd = HIT_EVERY * (0.9 + c.rng.next() * 0.2);
  const sp = SPECIES[cr.species];
  let dmg = cr.drone ? 8 : BASE_MELEE * sp.melee * (1 + 0.1 * skillLevel(cr, 'combat'));
  const arm = effective(c.ships[cr.side], 'armory');
  if (arm > 0 && !cr.drone) dmg *= 1 + 0.15 * arm;
  if (cr.side === 0 && cr.on === 1) dmg *= 1 + (c.ships[0].mods.boardDamage ?? 0) / 100;
  if (hasTrait(cr, 'fireBorn') && cr.on !== cr.side && c.rng.chance(0.15)) igniteRoom(c, c.ships[cr.on], cr.room, 25);
  damageCrew(c, t, dmg, 'melee', cr);
  gainXp(cr, 'combat', 0.35);
  c.events.push({ kind: 'sfx', id: 'punch', side: cr.on });
}

function sabotage(c: Combat, cr: CrewRt, ship: ShipRt, dt: number): void {
  const room = ship.rooms[cr.room];
  const sys = room.sys ? ship.systems[room.sys] : undefined;
  if (!sys || capacity(sys) <= 0) {
    cr.task = 'idle';
    return;
  }
  cr.task = 'fight';
  const mult = cr.drone ? 0.9 : SPECIES[cr.species].melee * (cr.side === 0 ? 1 + (c.ships[0].mods.boardDamage ?? 0) / 100 : 1);
  sys.repair -= dt * 0.12 * mult;
  if (sys.repair <= -1) {
    sys.repair = 0;
    sys.damage = Math.min(sys.level, sys.damage + 1);
    enforcePower(c, ship);
    c.events.push({ kind: 'sfx', id: 'sabotage', side: ship.side });
    fx(c, 'spark', ship.side, room.x + room.w / 2 - 0.5, room.y + room.h / 2 - 0.5, 0.6, { color: '#ffb347' });
  }
}

function environment(c: Combat, cr: CrewRt, ship: ShipRt, dt: number): void {
  const room = ship.rooms[cr.room];
  const sp = SPECIES[cr.species];
  if (cr.drone) {
    // Drones ignore air; fire hurts them a little.
    const ti = tileIndex(ship, cr.room, cr.x, cr.y);
    if ((room.fire[ti] ?? 0) > 0) damageCrew(c, cr, 2 * dt, 'other');
    return;
  }
  // Air.
  if (room.o2 < 5 && sp.suffocation > 0 && !hasTrait(cr, 'vacuumHeal')) damageCrew(c, cr, 6.5 * dt, 'air');
  if (hasTrait(cr, 'vacuumHeal') && room.o2 < 10) cr.hp = Math.min(cr.maxHp, cr.hp + 4 * dt);
  if (hasTrait(cr, 'drainO2')) room.o2 = Math.max(0, room.o2 - 1.1 * dt);
  // Fire on this tile.
  const ti = tileIndex(ship, cr.room, cr.x, cr.y);
  const fire = room.fire[ti] ?? 0;
  if (fire > 0) {
    if (hasTrait(cr, 'fireBorn')) cr.hp = Math.min(cr.maxHp, cr.hp + 3 * dt);
    else damageCrew(c, cr, 5 * dt, 'fire');
  }
  // Radiation.
  if (room.radT > 0 || c.hazard === 'radiation') {
    const dps = (room.radT > 0 ? room.radDps : 0) + (c.hazard === 'radiation' ? 0.6 : 0);
    if (hasTrait(cr, 'radiationFed')) cr.hp = Math.min(cr.maxHp, cr.hp + 2.5 * dt);
    else damageCrew(c, cr, dps * dt, 'rad');
  } else if (hasTrait(cr, 'radiationFed')) {
    if (room.sys === 'engines' || room.sys === 'artillery') cr.hp = Math.min(cr.maxHp, cr.hp + 1.5 * dt);
    else if (cr.hp > cr.maxHp * 0.35) cr.hp -= 0.25 * dt;
  }
  // Spores choke everything that breathes.
  if (room.sporeT > 0 && sp.suffocation > 0) damageCrew(c, cr, 4 * sp.suffocation * dt, 'other');
  // Healing.
  const home = c.ships[cr.side];
  if (cr.on === cr.side && room.sys === 'medbay' && !hasTrait(cr, 'medbayNoHeal')) {
    const lvl = effective(home, 'medbay');
    if (lvl > 0 && cr.hp < cr.maxHp) {
      let h = [0, 6.4, 9.6, 19.2][Math.min(3, lvl)] * (1 + (home.mods.crewHeal ?? 0) / 100);
      if (cr.species === 'loam') h *= 3;
      if (cr.species === 'sarn') h *= 0.5;
      cr.hp = Math.min(cr.maxHp, cr.hp + h * dt);
      if (c.t % 0.5 < dt) fx(c, 'heal', ship.side, cr.x, cr.y - 0.3, 0.6, { color: '#5fffb0' });
    }
  }
  if (hasTrait(cr, 'droneHeal') && cr.on === cr.side && room.sys === 'drones' && effective(home, 'drones') > 0) cr.hp = Math.min(cr.maxHp, cr.hp + 5 * dt);
  // Seren aura heals allies in the room.
  if (hasTrait(cr, 'healAura')) {
    for (const o of crewInRoom(c, ship, cr.room)) if (o !== cr && effSide(o) === effSide(cr) && !o.drone) o.hp = Math.min(o.maxHp, o.hp + 3 * dt);
  }
  // Hushed drain minds near them.
  if (hasTrait(cr, 'hush')) {
    for (const o of crewInRoom(c, ship, cr.room)) if (effSide(o) !== effSide(cr) && !o.drone) damageCrew(c, o, 1.5 * dt, 'other');
  }
  // Ferran lockdown when boarders arrive.
  if (hasTrait(cr, 'lockdown') && cr.lockCd <= 0 && cr.on === cr.side) {
    const foes = crewInRoom(c, ship, cr.room).some((o) => effSide(o) !== cr.side);
    if (foes) {
      room.lockT = 6;
      cr.lockCd = 30;
      fx(c, 'text', ship.side, cr.x, cr.y - 0.5, 1, { text: 'LOCKDOWN', color: '#9fe7ff' });
    }
  }
  // Unruly predators sometimes charge.
  if (hasTrait(cr, 'unruly') && cr.side === 0 && cr.on === 0 && cr.feralT <= 0 && c.rng.chance(0.015 * dt)) {
    const boarders = c.crew.filter((o) => !o.dead && o.on === 0 && effSide(o) === 1);
    if (boarders.length) {
      cr.feralT = 6;
      orderTo(c, cr, boarders[0].room);
      fx(c, 'text', 0, cr.x, cr.y - 0.5, 1, { text: 'HUNTING', color: '#e8d04a' });
    }
  }
  if (cr.feralT > 0) cr.feralT -= dt;
}

function tickClone(c: Combat, cr: CrewRt, dt: number): void {
  if (cr.cloneT <= 0) return;
  const home = c.ships[cr.side];
  const clone = effective(home, 'clonebay');
  const med = effective(home, 'medbay');
  const loam = hasTrait(cr, 'reviveOnce') && !cr.revived;
  if (clone <= 0 && !(loam && med > 0)) return;
  cr.cloneT -= dt;
  if (cr.cloneT > 0) return;
  const sysId = clone > 0 ? 'clonebay' : 'medbay';
  const room = home.rooms[home.systems[sysId]!.room];
  cr.dead = false;
  cr.on = cr.side;
  cr.room = room.idx;
  cr.x = room.x;
  cr.y = room.y;
  cr.path = [];
  cr.hp = cr.maxHp * (clone > 0 ? 1 : 0.6);
  cr.stunT = 1;
  cr.mcT = 0;
  if (clone > 0) {
    const keep = [0, 0.7, 0.8, 0.9][Math.min(3, clone)];
    for (const k of Object.keys(cr.xp) as Array<keyof typeof cr.xp>) cr.xp[k] *= keep;
  } else cr.revived = true;
  fx(c, 'teleport', cr.side, cr.x, cr.y, 1, { color: '#5fffd0' });
  c.events.push({ kind: 'log', text: `${cr.name} ${clone > 0 ? 'is reborn in the clone vat' : 'regrows from a fragment'}.` });
}

/** Room environment: oxygen, fire, breaches, timers. */
export function tickRooms(c: Combat, ship: ShipRt, dt: number): void {
  const o2 = effective(ship, 'oxygen');
  const refill = ([0, 1.2, 2.6, 4.2][Math.min(3, o2)] ?? 0) * (1 + (ship.mods.o2Regen ?? 0) / 100);
  for (const r of ship.rooms) {
    if (o2 > 0) r.o2 = Math.min(100, r.o2 + refill * dt);
    else if (!ship.auto && ship.systems.oxygen) r.o2 = Math.max(0, r.o2 - 0.55 * dt);
    const breaches = r.breach.filter((b) => b > 0).length;
    if (breaches) r.o2 = Math.max(0, r.o2 - (5 * breaches * dt) / (r.w * r.h) * 2);
    let fires = 0;
    for (let i = 0; i < r.fire.length; i++) {
      if (r.fire[i] <= 0) continue;
      fires++;
      if (r.o2 < 8) r.fire[i] = Math.max(0, r.fire[i] - 25 * dt);
      else r.fire[i] = Math.min(100, r.fire[i] + 9 * dt);
      // Spread within room / to neighbours.
      if (r.fire[i] > 60 && c.rng.chance(0.08 * dt)) {
        const j = c.rng.int(0, r.fire.length - 1);
        if (r.fire[j] <= 0) r.fire[j] = 20;
        else if (c.rng.chance(0.25)) spreadFire(c, ship, r.idx);
      }
    }
    if (fires) {
      r.o2 = Math.max(0, r.o2 - 0.9 * fires * dt);
      if (r.sys) {
        const s = ship.systems[r.sys];
        if (s && s.damage < s.level) {
          s.burn += dt * 0.06 * fires;
          if (s.burn >= 1) {
            s.burn = 0;
            s.damage++;
            enforcePower(c, ship);
          }
        }
      }
    }
    if (r.radT > 0) r.radT -= dt;
    if (r.sporeT > 0) r.sporeT -= dt;
    if (r.lockT > 0) r.lockT -= dt;
    if (r.resoT > 0) r.resoT -= dt;
  }
  // Air flows through open doors; airlocks vent.
  for (const d of ship.doors) {
    if (d.passT > 0) d.passT -= dt;
    const open = d.open || d.passT > 0;
    d.anim += (open ? 1 : -1) * dt * 6;
    d.anim = Math.max(0, Math.min(1, d.anim));
    if (!open) continue;
    const a = ship.rooms[d.a];
    if (d.b < 0) {
      a.o2 = Math.max(0, a.o2 - 18 * dt);
      continue;
    }
    const b = ship.rooms[d.b];
    const flow = (a.o2 - b.o2) * Math.min(1, 1.6 * dt);
    const aa = a.w * a.h;
    const ba = b.w * b.h;
    a.o2 -= (flow * ba) / (aa + ba);
    b.o2 += (flow * aa) / (aa + ba);
  }
}

function spreadFire(c: Combat, ship: ShipRt, room: number): void {
  const nbrs = ship.doors.filter((d) => d.b >= 0 && (d.a === room || d.b === room)).map((d) => (d.a === room ? d.b : d.a));
  if (!nbrs.length) return;
  igniteRoom(c, ship, c.rng.pick(nbrs), 15);
}

export { crewDest };
