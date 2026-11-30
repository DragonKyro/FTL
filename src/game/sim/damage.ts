import { SPECIES } from '../data';
import type { WeaponDef } from '../types';
import { capacity, effective, enforcePower, evasion, gainXp, hasTrait, otherSide } from './power';
import type { Combat, CrewRt, FxKind, RoomRt, ShipRt, Side } from './state';

// Hit resolution: evasion, ward, shields, then the room effects of every
// weapon family. One pipeline for projectiles, bombs, beams and lances.

export function fx(c: Combat, kind: FxKind, side: Side, x: number, y: number, life: number, extra: Partial<Combat['fx'][number]> = {}): void {
  if (c.fx.length > 360) c.fx.shift();
  c.fx.push({ kind, side, x, y, t: 0, life, ...extra });
}

export const roomCenter = (r: RoomRt): [number, number] => [r.x + r.w / 2 - 0.5, r.y + r.h / 2 - 0.5];

export function crewInRoom(c: Combat, ship: ShipRt, room: number): CrewRt[] {
  return c.crew.filter((x) => !x.dead && x.on === ship.side && x.room === room);
}

export function igniteRoom(c: Combat, ship: ShipRt, room: number, amount = 35): void {
  const r = ship.rooms[room];
  if (r.o2 < 8) return;
  const i = c.rng.int(0, r.fire.length - 1);
  r.fire[i] = Math.max(r.fire[i], amount);
}

export function breachRoom(c: Combat, ship: ShipRt, room: number): void {
  const r = ship.rooms[room];
  const i = c.rng.int(0, r.breach.length - 1);
  r.breach[i] = 100;
}

export function damageCrew(c: Combat, target: CrewRt, amount: number, cause: 'weapon' | 'fire' | 'melee' | 'air' | 'rad' | 'other', attacker?: CrewRt): void {
  if (target.dead || amount <= 0) return;
  let a = amount;
  const ship = c.ships[target.on];
  // Armory protects the owner's crew wherever they are.
  const arm = effective(c.ships[target.side], 'armory');
  if (arm > 0 && !target.drone) a *= 1 - 0.1 * arm;
  if (cause === 'fire') a *= SPECIES[target.species].fireRes;
  if (cause === 'air') a *= SPECIES[target.species].suffocation;
  if (a <= 0) return;
  target.hp -= a;
  target.hurtT = 0.25;
  if (attacker && cause === 'melee' && hasTrait(attacker, 'lifesteal')) attacker.hp = Math.min(attacker.maxHp, attacker.hp + a * 0.5);
  if (target.hp <= 0) killCrew(c, target, attacker);
  void ship;
}

export function killCrew(c: Combat, target: CrewRt, attacker?: CrewRt): void {
  if (target.dead) return;
  target.dead = true;
  target.hp = 0;
  target.path = [];
  if (attacker) {
    attacker.kills++;
    gainXp(attacker, 'combat', 2);
  }
  fx(c, 'boom', target.on, target.x, target.y, 0.6, { size: 0.5, color: '#ff8a8a' });
  if (!target.drone) c.events.push({ kind: 'crewDied', side: target.side, name: target.name, species: target.species });
  if (hasTrait(target, 'explodeOnDeath')) {
    for (const o of crewInRoom(c, c.ships[target.on], target.room)) damageCrew(c, o, 25, 'other');
  }
  // Clone vat / Loam regrowth.
  const home = c.ships[target.side];
  if (!target.drone) {
    if (effective(home, 'clonebay') > 0) target.cloneT = [0, 12, 9, 6][Math.min(3, effective(home, 'clonebay'))];
    else if (hasTrait(target, 'reviveOnce') && !target.revived && home.systems.medbay && capacity(home.systems.medbay) > 0) target.cloneT = 20;
  }
}

/** Evasion roll for something arriving at `ship`. */
export function evades(c: Combat, ship: ShipRt): boolean {
  return c.rng.next() * 100 < evasion(c, ship);
}

/**
 * Something reached the target ship. Returns 'miss' | 'shield' | 'ward' | 'phase' | 'hit'.
 * kind: projectile (shields apply), missile (ignores shields), bomb (ignores shields).
 */
export function arrive(c: Combat, from: Side, weapon: WeaponDef, room: number, volley: number, delivery: 'projectile' | 'missile' | 'bomb' | 'flak' | 'asteroid' | 'drone'): 'miss' | 'shield' | 'ward' | 'phase' | 'hit' {
  const ship = c.ships[otherSide(from)];
  if (ship.destroyed) return 'miss';
  const r = ship.rooms[room];
  const [cx, cy] = roomCenter(r);
  if (delivery !== 'asteroid' && evades(c, ship)) {
    fx(c, 'miss', ship.side, cx, cy, 0.9, { text: 'MISS' });
    c.events.push({ kind: 'sfx', id: 'miss', side: ship.side });
    return 'miss';
  }
  if (ship.phaseLeft > 0 && delivery !== 'bomb') {
    ship.phaseLeft--;
    fx(c, 'phase', ship.side, cx, cy, 1, { text: 'PHASED' });
    c.events.push({ kind: 'sfx', id: 'phase', side: ship.side });
    return 'phase';
  }
  // Ward soaks anything that would hurt (bombs teleport past it).
  if (ship.ward > 0 && delivery !== 'bomb' && (weapon.damage > 0 || (weapon.ion ?? 0) > 0)) {
    ship.ward = Math.max(0, ship.ward - Math.max(1, weapon.damage));
    ship.shieldFlash = 0.5;
    fx(c, 'shieldHit', ship.side, cx, cy, 0.6, { color: '#e6c8ff' });
    c.events.push({ kind: 'sfx', id: 'shield', side: ship.side });
    return 'ward';
  }
  const phased = (weapon.phase ?? 0) > 0 && c.rng.chance(weapon.phase ?? 0);
  if ((delivery === 'projectile' || delivery === 'flak' || delivery === 'asteroid' || delivery === 'drone') && !phased) {
    const layers = ship.shields.layers + ship.bonusLayer;
    if (layers > (weapon.pierce ?? 0)) {
      if (ship.bonusLayer > 0) ship.bonusLayer--;
      else ship.shields.layers = Math.max(0, ship.shields.layers - 1);
      ship.shields.charge = 0;
      // Ion hits on shields stick to the shield system.
      if ((weapon.ion ?? 0) > 0 && ship.systems.shields) addIon(c, ship, 'shields', weapon.ion ?? 0);
      ship.shieldFlash = 0.5;
      fx(c, 'shieldHit', ship.side, cx, cy, 0.6, { color: weapon.color });
      c.events.push({ kind: 'sfx', id: 'shield', side: ship.side });
      return 'shield';
    }
  }
  applyHit(c, from, weapon, room, volley, 1);
  return 'hit';
}

export function addIon(c: Combat, ship: ShipRt, id: keyof ShipRt['systems'], amount: number): void {
  const s = ship.systems[id];
  if (!s || amount <= 0) return;
  if (c.rng.chance(ship.mods.ionResist ?? 0)) return;
  s.ion = Math.min(s.level + 2, s.ion + amount);
  s.ionT = 5;
  const r = ship.rooms[s.room];
  fx(c, 'ion', ship.side, r.x + r.w / 2 - 0.5, r.y + r.h / 2 - 0.5, 0.8, { color: '#4fb8ff' });
  for (const cr of crewInRoom(c, ship, s.room)) if (hasTrait(cr, 'ionWeak')) cr.stunT = Math.max(cr.stunT, 3);
  enforcePower(c, ship);
}

const bonusVolleys = new WeakMap<Combat, Set<number>>();

/** Apply a weapon's payload to one room. `scale` reduces damage (beams through shields). */
export function applyHit(c: Combat, from: Side, w: WeaponDef, room: number, volley: number, scale: number, dmgOverride?: number): void {
  const ship = c.ships[otherSide(from)];
  const attacker = c.ships[from];
  const r = ship.rooms[room];
  const [cx, cy] = roomCenter(r);
  let dmg = dmgOverride ?? w.damage;
  // Harmonic resonance: consecutive volleys on the same room ring louder.
  if (w.resonance) {
    if (r.resoT > 0) r.reso = Math.min(3, r.reso + w.resonance);
    else r.reso = 0;
    r.resoT = w.charge + 4;
    dmg += r.reso;
  }
  dmg = Math.max(0, Math.round(dmg * scale));
  if (dmg > 0) {
    let hull = dmg;
    if (!r.sys && w.hullBonus) hull += w.hullBonus;
    const used = bonusVolleys.get(c) ?? new Set<number>();
    bonusVolleys.set(c, used);
    if ((attacker.mods.hullDamage ?? 0) > 0 && !used.has(volley)) {
      hull += attacker.mods.hullDamage ?? 0;
      used.add(volley); // once per volley
    }
    ship.hull = Math.max(0, ship.hull - hull);
    ship.shake = Math.min(1, ship.shake + 0.25 + hull * 0.08);
    fx(c, 'boom', ship.side, cx + c.rng.range(-0.3, 0.3), cy + c.rng.range(-0.3, 0.3), 0.8, { size: 0.6 + hull * 0.15, color: w.color });
    fx(c, 'text', ship.side, cx, cy - 0.3, 1.1, { text: `-${hull}`, color: '#ff6b5a' });
    for (let i = 0; i < 4 + hull * 2; i++) fx(c, 'debris', ship.side, cx, cy, 0.9, { vx: c.rng.range(-2.5, 2.5), vy: c.rng.range(-2.5, 2.5), color: ship.paint.panel });
    c.events.push({ kind: 'hit', side: ship.side, dmg: hull });
    c.events.push({ kind: 'sfx', id: hull >= 3 ? 'bigHit' : 'hit', side: ship.side });
  }
  // System damage.
  if (r.sys) {
    const s = ship.systems[r.sys];
    const sd = dmg + (w.sys ?? 0);
    if (s && sd > 0 && !c.rng.chance(ship.mods.systemResist ?? 0)) {
      s.damage = Math.min(s.level, s.damage + sd);
      enforcePower(c, ship);
    }
    if ((w.ion ?? 0) > 0) addIon(c, ship, r.sys, w.ion ?? 0);
    if (s && (w.cryo ?? 0) > 0) s.cryoT = Math.max(s.cryoT, w.cryo ?? 0);
  }
  // Crew.
  const crewDmg = dmg * 15 + (w.crew ?? 0) * scale;
  for (const cr of crewInRoom(c, ship, room)) {
    if (crewDmg > 0) damageCrew(c, cr, crewDmg, 'weapon');
    if ((w.stun ?? 0) > 0) cr.stunT = Math.max(cr.stunT, w.stun ?? 0);
  }
  if ((w.crew ?? 0) > 0 && dmg === 0) fx(c, 'flash', ship.side, cx, cy, 0.5, { color: w.color });
  // Fire / breach.
  const fireP = (w.fire ?? 0) + (dmg > 0 || (w.fire ?? 0) >= 1 ? (attacker.mods.fireChance ?? 0) : 0);
  if (fireP > 0 && c.rng.chance(fireP)) igniteRoom(c, ship, room);
  const breachP = (w.breach ?? 0) + (dmg > 0 ? (attacker.mods.breachChance ?? 0) : 0);
  if (breachP > 0 && (dmg > 0 || (w.breach ?? 0) >= 1) && c.rng.chance(breachP)) breachRoom(c, ship, room);
  // Radiation, spores.
  if ((w.rad ?? 0) > 0) {
    r.radT = 8;
    r.radDps = Math.max(r.radDps, w.rad ?? 0);
  }
  if ((w.spore ?? 0) > 0) r.sporeT = Math.max(r.sporeT, w.spore ?? 0);
  // Gravity: evasion penalty and FTL drag.
  if ((w.grav ?? 0) > 0) {
    ship.gravT = 10;
    ship.gravPen = Math.max(ship.gravT > 0 ? ship.gravPen : 0, w.grav ?? 0);
    ship.ftl = Math.max(0, ship.ftl - 0.25);
  }
  // Siphon: steal a bar.
  if ((w.siphon ?? 0) > 0) {
    ship.drained.push({ t: w.siphon ?? 0 });
    attacker.siphoned.push({ t: w.siphon ?? 0 });
    enforcePower(c, ship);
  }
}
