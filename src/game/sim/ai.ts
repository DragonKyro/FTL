import { DRONES } from '../data';
import type { SystemId } from '../types';
import { activateBattery, activateCloak, activateEcho, activateHack, activateMind, activateSiphon, autoPower, teleportReturn, teleportSend, toggleDrone, toggleWeapon } from './commands';
import { orderTo } from './crew';
import { addIon, crewInRoom, damageCrew, fx } from './damage';
import { capacity, effective, effSide, setSystemPower } from './power';
import type { Combat, CrewRt, ShipRt } from './state';

// Enemy ship AI: power triage, targeting, crew jobs, boarding, abilities,
// surrender and flight, boss specials.

const TARGET_W: Partial<Record<SystemId, number>> = { shields: 5, weapons: 4, piloting: 2, engines: 2, oxygen: 1, medbay: 1, drones: 2, cloaking: 1, teleporter: 1 };

function pickTarget(c: Combat, p: ShipRt): number {
  const r = c.rng.weighted(p.rooms, (r) => (r.sys ? (TARGET_W[r.sys] ?? 1) : 0.6));
  return r ? r.idx : 0;
}

export function aiTick(c: Combat, dt: number): void {
  const e = c.ships[1];
  const p = c.ships[0];
  if (e.destroyed || p.destroyed) return;

  c.ai.powerT -= dt;
  if (c.ai.powerT <= 0) {
    c.ai.powerT = 1.5;
    aiPower(c, e);
  }
  // Targeting: each weapon keeps a target; pick a new one after every volley.
  for (const w of e.weapons) {
    w.auto = true;
    if (w.target === null || (w.charge === 0 && w.recoil > 0.9)) w.target = pickTarget(c, p);
  }
  e.artTarget = e.artTarget ?? pickTarget(c, p);

  c.ai.targetT -= dt;
  if (c.ai.targetT <= 0) {
    c.ai.targetT = 1;
    if (!e.auto) aiCrew(c, e);
    aiBoarders(c);
  }

  // Abilities.
  const incoming = c.projectiles.some((x) => x.to === 1 && !x.dead) || p.weapons.some((w) => w.powered && w.target !== null && w.charge > w.def.charge - 0.6);
  if (incoming) {
    activateCloak(c, 1);
    activateEcho(c, 1);
  }
  if (e.boss?.def.phases[e.boss.phase].special?.includes('cloakCycle') && c.t % 22 < dt) activateCloak(c, 1);
  activateSiphon(c, 1);
  if (effective(e, 'battery') > 0 && e.weapons.some((w) => !w.powered)) activateBattery(c, 1);

  // Boarding.
  c.ai.boardT -= dt;
  if (c.ai.boardT <= 0 && effective(e, 'teleporter') > 0 && e.teleCd <= 0) {
    c.ai.boardT = c.rng.range(22, 32);
    const mine = c.crew.filter((x) => !x.dead && !x.drone && x.side === 1 && x.on === 1 && x.mcT <= 0 && x.stunT <= 0 && x.task !== 'man');
    if (mine.length >= 2) {
      const sysRooms = p.rooms.filter((r) => r.sys && r.lockT <= 0);
      const room = sysRooms.length ? c.rng.pick(sysRooms).idx : 0;
      teleportSend(c, 1, room, mine.slice(0, 2));
    }
  }
  // Bring hurt boarders home.
  if (effective(e, 'teleporter') > 0 && e.teleCd <= 0 && c.crew.some((x) => !x.dead && x.side === 1 && x.on === 0 && x.hp < x.maxHp * 0.25)) teleportReturn(c, 1);

  // Hacking.
  c.ai.hackT -= dt;
  if (effective(e, 'hacking') > 0 && c.ai.hackT <= 0) {
    c.ai.hackT = 2;
    if (!e.spike) {
      const t = p.systems.shields ?? p.systems.weapons;
      if (t) activateHack(c, 1, t.room);
    } else activateHack(c, 1);
  }
  if (e.spike && e.spike.t < 0) e.spike.t += dt;
  if (p.spike && p.spike.t < 0) p.spike.t += dt;

  // Mind control.
  c.ai.mcT -= dt;
  if (effective(e, 'mindcontrol') > 0 && c.ai.mcT <= 0) {
    c.ai.mcT = 4;
    const busy = p.rooms.map((r) => ({ r, n: crewInRoom(c, p, r.idx).filter((x) => x.side === 0).length })).sort((a, b) => b.n - a.n)[0];
    if (busy && busy.n > 0) activateMind(c, 1, 0, busy.r.idx);
  }

  // Surrender / flee.
  if (c.canSurrender && !e.surrendered && !e.boss && e.hull <= e.maxHull * 0.35) {
    e.surrendered = true;
    c.surrenderPending = true;
    c.events.push({ kind: 'surrender' });
  }
  if (c.canFlee && !e.fleeing && !e.boss && e.hull <= e.maxHull * 0.3 && effective(e, 'engines') > 0) {
    e.fleeing = true;
    c.events.push({ kind: 'warn', text: `${e.name} is charging its FTL drive!` });
  }

  bossSpecials(c, e, dt);
}

function aiPower(c: Combat, e: ShipRt): void {
  // Re-run the priority fill each time (damage changes capacities).
  for (const s of Object.values(e.systems)) if (s && s.id !== 'weapons' && s.id !== 'drones') setSystemPower(c, e, s.id, 0);
  for (const w of e.weapons) w.powered = w.powered && capacity(e.systems.weapons) > 0;
  autoPower(c, 1);
  for (const w of e.weapons) if (!w.powered) toggleWeapon(c, 1, w.slot, true);
  for (const d of e.drones) if (!d.powered && !d.spent) toggleDrone(c, 1, d.slot, true);
}

function aiCrew(c: Combat, e: ShipRt): void {
  const mine = c.crew.filter((x) => !x.dead && !x.drone && x.side === 1 && x.on === 1 && x.mcT <= 0 && x.stunT <= 0);
  if (!mine.length) return;
  const free = new Set(mine.filter((x) => !x.path.length));
  const send = (room: number, n: number) => {
    const pool = [...free].sort((a, b) => dist(c, e, a, room) - dist(c, e, b, room));
    for (const cr of pool.slice(0, n)) {
      if (cr.room === room) {
        free.delete(cr);
        continue;
      }
      if (orderTo(c, cr, room)) free.delete(cr);
    }
  };
  // 1. Boarders.
  const boarders = c.crew.filter((x) => !x.dead && x.on === 1 && effSide(x) === 0);
  const rooms = new Map<number, number>();
  for (const b of boarders) rooms.set(b.room, (rooms.get(b.room) ?? 0) + 1);
  for (const [room, n] of rooms) send(room, Math.min(free.size, n + 1));
  // 2. Hurt crew to medbay.
  const med = e.systems.medbay;
  if (med && effective(e, 'medbay') > 0) for (const cr of [...free]) if (cr.hp < cr.maxHp * 0.35 && cr.room !== med.room && orderTo(c, cr, med.room)) free.delete(cr);
  // 3. Fires, breaches, damage.
  for (const r of e.rooms) {
    if (!free.size) break;
    const bad = r.fire.some((f) => f > 0) || r.breach.some((b) => b > 0) || (r.sys && (e.systems[r.sys]?.damage ?? 0) > 0);
    if (!bad) continue;
    const already = mine.some((x) => x.room === r.idx || (x.goal === r.idx && x.path.length));
    if (!already) send(r.idx, 1);
  }
  // 4. Man stations.
  for (const id of ['piloting', 'weapons', 'shields', 'engines'] as SystemId[]) {
    const s = e.systems[id];
    if (!s || !free.size) continue;
    const manned = mine.some((x) => x.room === s.room && (x.task === 'man' || (x.goal === s.room && x.path.length)));
    if (!manned) send(s.room, 1);
  }
}

function dist(_c: Combat, ship: ShipRt, cr: CrewRt, room: number): number {
  const r = ship.rooms[room];
  return Math.abs(cr.x - r.x) + Math.abs(cr.y - r.y);
}

function aiBoarders(c: Combat): void {
  const p = c.ships[0];
  for (const cr of c.crew) {
    if (cr.dead || cr.drone || cr.on !== 0 || effSide(cr) !== 1 || cr.path.length || cr.stunT > 0) continue;
    if (crewInRoom(c, p, cr.room).some((o) => effSide(o) === 0)) continue;
    const here = p.rooms[cr.room];
    const alive = here.sys && capacity(p.systems[here.sys]) > 0;
    if (!alive) {
      const targets = p.rooms.filter((r) => r.sys && capacity(p.systems[r.sys]) > 0);
      if (targets.length) orderTo(c, cr, c.rng.pick(targets).idx);
    }
  }
  // Mind-controlled player crew on their own ship act like boarders too (handled above via effSide).
}

function bossSpecials(c: Combat, e: ShipRt, dt: number): void {
  const sp = e.boss?.def.phases[e.boss.phase].special ?? [];
  if (!sp.length) return;
  const p = c.ships[0];
  e.specialT += dt;
  if (sp.includes('outerlightPulse') && e.specialT % 18 < dt) {
    c.events.push({ kind: 'warn', text: 'The light bends wrong. Your systems flicker.' });
    for (const id of Object.keys(p.systems) as SystemId[]) if (c.rng.chance(0.35)) addIon(c, p, id, 1);
    fx(c, 'flash', 0, 5, 2, 0.8, { color: '#ffffff', size: 8 });
  }
  if (sp.includes('hushField') && e.specialT % 10 < dt) {
    const mine = c.crew.filter((x) => !x.dead && !x.drone && x.side === 0);
    if (mine.length) {
      const t = c.rng.pick(mine);
      damageCrew(c, t, 12, 'other');
      t.stunT = Math.max(t.stunT, 1.5);
      fx(c, 'text', t.on, t.x, t.y - 0.5, 1, { text: 'HUSH', color: '#e8f4ff' });
    }
  }
  if (sp.includes('reinforce') && e.specialT % 30 < dt && e.reinforced < 3) {
    e.reinforced++;
    const slot = e.drones.length;
    e.drones.push({ def: DRONES.sentry_1, slot, powered: true, deployed: false, angle: slot * 2, cd: 0, hp: 1, unit: null, spent: false });
    c.events.push({ kind: 'warn', text: `${e.name} launches reinforcements.` });
  }
}
