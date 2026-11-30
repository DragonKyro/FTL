import { DRONES, WEAPONS } from '../data';
import type { WeaponDef } from '../types';
import { aiTick } from './ai';
import { makeCrew } from './build';
import { orderTo, tickCrew, tickRooms } from './crew';
import { addIon, applyHit, arrive, crewInRoom, fx, igniteRoom, roomCenter } from './damage';
import { capacity, effective, effSide, enforcePower, gainXp, hasTrait, manBonus, otherSide, pilotFactor, reactorTotal, syncItemPower } from './power';
import type { Beam, Combat, CrewRt, Projectile, ShipRt, Side, WeaponRt } from './state';

// One fixed step of a battle: hazards → systems → weapons → projectiles →
// beams → drones → crew → rooms → enemy AI → boss phases → end check.

export const DT = 1 / 60;

const TRAVEL: Record<string, number> = { projectile: 1.5, missile: 2.2, flak: 1.6, bomb: 0.7 };

export function step(c: Combat, dt = DT): void {
  if (c.result || c.surrenderPending) return;
  c.t += dt;
  hazards(c, dt);
  for (const ship of c.ships) systems(c, ship, dt);
  for (const ship of c.ships) weapons(c, ship, dt);
  projectiles(c, dt);
  beams(c, dt);
  for (const ship of c.ships) drones(c, ship, dt);
  tickCrew(c, dt);
  for (const ship of c.ships) tickRooms(c, ship, dt);
  aiTick(c, dt);
  foresight(c, dt);
  for (const f of c.fx) {
    f.t += dt;
    if (f.vx) f.x += f.vx * dt;
    if (f.vy) f.y += f.vy * dt;
  }
  c.fx = c.fx.filter((f) => f.t < f.life);
  for (const ship of c.ships) {
    ship.shake = Math.max(0, ship.shake - dt * 2.5);
    ship.shieldFlash = Math.max(0, ship.shieldFlash - dt * 2);
  }
  checkEnd(c, dt);
}

// ───────────────────────────── systems ─────────────────────────────

function systems(c: Combat, ship: ShipRt, dt: number): void {
  // Timers.
  for (const s of Object.values(ship.systems)) {
    if (!s) continue;
    if (s.ion > 0) {
      s.ionT -= dt;
      if (s.ionT <= 0) {
        s.ion = Math.max(0, s.ion - 1);
        s.ionT = 5;
      }
    }
    if (s.cryoT > 0) s.cryoT -= dt;
    if (s.hackT > 0) {
      s.hackT -= dt;
      if (s.hackT <= 0) enforcePower(c, ship);
    }
  }
  ship.drained = ship.drained.filter((d) => (d.t -= dt) > 0);
  ship.siphoned = ship.siphoned.filter((d) => (d.t -= dt) > 0);
  for (const k of ['cloakCd', 'batteryCd', 'echoCd', 'siphonCd', 'teleCd', 'mcCd', 'hackCd'] as const) if (ship[k] > 0) ship[k] = Math.max(0, ship[k] - dt);
  if (ship.cloakT > 0) {
    ship.cloakT -= dt;
    if (ship.cloakT <= 0) ship.cloakCd = 20;
  }
  if (ship.batteryT > 0) {
    ship.batteryT -= dt;
    if (ship.batteryT <= 0) {
      ship.batteryCd = 40;
      enforcePower(c, ship);
    }
  }
  if (ship.echoT > 0) ship.echoT -= dt;
  if (ship.foreT > 0) ship.foreT -= dt;
  if (ship.gravT > 0) ship.gravT -= dt;
  enforcePower(c, ship);

  // Shields.
  const sh = effective(ship, 'shields');
  const maxLayers = Math.floor(sh / 2);
  if (ship.shields.layers > maxLayers) ship.shields.layers = maxLayers;
  if (ship.shields.layers < maxLayers) {
    const cryo = ship.systems.shields!.cryoT > 0 ? 0.5 : 1;
    const rate = (1 + manBonus(c, ship, 'shields', [0.1, 0.15, 0.2]) + (ship.mods.shieldRecharge ?? 0) / 100 + (sh % 2) * 0.15) * cryo;
    ship.shields.charge += (dt / 2) * rate;
    if (ship.shields.charge >= 1) {
      ship.shields.charge = 0;
      ship.shields.layers++;
    }
  } else ship.shields.charge = 0;

  // Ward.
  const ward = effective(ship, 'ward');
  ship.wardMax = Math.max(ship.wardMax, ward * 2);
  if (ward > 0 && ship.ward < ward * 2) {
    ship.wardCharge += dt / 8;
    if (ship.wardCharge >= 1) {
      ship.wardCharge = 0;
      ship.ward++;
    }
  }

  // Hull weave.
  const weave = effective(ship, 'hullweave');
  if (weave > 0 && ship.hull < ship.maxHull && ship.weaveDone < [0, 3, 5, 7][Math.min(3, weave)]) {
    ship.weaveT += dt;
    if (ship.weaveT >= [99, 14, 10, 7][Math.min(3, weave)]) {
      ship.weaveT = 0;
      ship.weaveDone++;
      ship.hull++;
      const r = ship.rooms[ship.systems.hullweave!.room];
      fx(c, 'text', ship.side, r.x + r.w / 2 - 0.5, r.y - 0.2, 1, { text: '+1 HULL', color: '#a6ff7a' });
    }
  }

  // FTL drive.
  const other = c.ships[otherSide(ship.side)];
  const anchored = effective(other, 'gravanchor') > 0;
  const eng = effective(ship, 'engines');
  if (eng > 0 && pilotFactor(c, ship) > 0 && !anchored && (ship.side === 0 || ship.fleeing)) {
    const rate = ((1 + 0.12 * (eng - 1)) * (1 + (ship.mods.jumpCharge ?? 0) / 100)) / (ship.side === 1 ? 24 * (1 + (other.mods.stealthJump ?? 0) / 100) : 30);
    ship.ftl = Math.min(1, ship.ftl + dt * rate);
  }

  // Artillery (spinal mount).
  const art = effective(ship, 'artillery');
  if (art > 0) {
    const need = [99, 30, 25, 21, 17][Math.min(4, art)];
    ship.artCharge += dt * (ship.systems.artillery!.cryoT > 0 ? 0.5 : 1);
    if (ship.artCharge >= need && !other.destroyed && !(other.cloakT > 0)) {
      ship.artCharge = 0;
      const room = ship.artTarget ?? c.rng.int(0, other.rooms.length - 1);
      fireBeamLike(c, ship, SPINAL, room, null, true);
      c.events.push({ kind: 'sfx', id: 'spinal', side: ship.side });
    }
  }

  // Sensors visibility for the player.
  if (ship.side === 0) {
    const sens = effective(ship, 'sensors', c);
    const boarded = c.crew.some((x) => !x.dead && x.side === 0 && x.on === 1);
    const telepath = c.crew.some((x) => !x.dead && x.side === 0 && hasTrait(x, 'telepathic'));
    c.seeEnemy = sens >= 2 || boarded || telepath;
    c.seeCharge = sens >= 3 || effective(ship, 'echolens') > 0;
  }
}

const SPINAL: WeaponDef = { id: 'spinal', name: 'Spinal Mount', family: 'lance', kind: 'lance', blurb: '', power: 0, charge: 30, shots: 1, damage: 2, length: 3, pierce: 3, cost: 0, rarity: 0, color: '#ff9a3d' };

// ───────────────────────────── weapons ─────────────────────────────

function chargeTime(w: WeaponRt): number {
  const chain = w.def.chain ? 1 - Math.min(w.chain, w.def.chain.max) * w.def.chain.step : 1;
  return w.def.charge * chain;
}

function weapons(c: Combat, ship: ShipRt, dt: number): void {
  const other = c.ships[otherSide(ship.side)];
  const sys = ship.systems.weapons;
  const cryo = sys && sys.cryoT > 0 ? 0.5 : 1;
  const frozen = other.cloakT > 0 && ship.side === 1; // the player's veil freezes enemy weapons
  const bonus = 1 + manBonus(c, ship, 'weapons', [0.1, 0.15, 0.2]) + (ship.mods.weaponCharge ?? 0) / 100;
  for (const w of ship.weapons) {
    w.recoil = Math.max(0, w.recoil - dt * 3);
    if (!w.powered) {
      w.charge = Math.max(0, w.charge - dt * 6);
      w.chain = 0;
      continue;
    }
    const need = chargeTime(w);
    const cap = w.def.charges ? need * w.def.charges : need;
    if (!frozen) w.charge = Math.min(cap, w.charge + dt * bonus * cryo);
    const ready = w.def.charges ? Math.floor(w.charge / need) : w.charge >= need ? 1 : 0;
    if (ready <= 0 || w.target === null || other.destroyed) continue;
    if (other.cloakT > 0 && ship.side === 0) continue; // can't target a veiled ship
    if (w.def.missiles && ship.missiles < w.def.missiles) continue;
    // Charge weapons wait until full unless the player told them to fire.
    if (w.def.charges && ready < w.def.charges && ship.side === 1) continue;
    fire(c, ship, w, ready);
  }
}

function fire(c: Combat, ship: ShipRt, w: WeaponRt, volleys: number): void {
  const other = c.ships[otherSide(ship.side)];
  const def = w.def;
  if (def.missiles) {
    if (!c.rng.chance(ship.mods.missileSave ?? 0)) ship.missiles -= def.missiles;
  }
  const room = w.target!;
  const need = chargeTime(w);
  w.charge = def.charges ? w.charge - need * volleys : 0;
  w.recoil = 1;
  if (def.chain) w.chain = Math.min(def.chain.max, w.chain + 1);
  const volley = ++c.volley;
  c.events.push({ kind: 'sfx', id: `fire_${def.kind}`, side: ship.side });
  if (def.kind === 'beam' || def.kind === 'lance') {
    fireBeamLike(c, ship, def, room, w, def.kind === 'lance');
  } else {
    const shots = def.shots * volleys;
    const travel = (TRAVEL[def.kind] ?? 1.5) / ((def.speed ?? 1) * (1 + (ship.mods.projectileSpeed ?? 0) / 100));
    for (let i = 0; i < shots; i++) {
      let tr = room;
      if (def.kind === 'flak') {
        const near = nearRooms(other, room);
        tr = c.rng.pick(near);
      }
      const [tx, ty] = roomCenter(other.rooms[tr]);
      c.projectiles.push({
        id: c.nextId++,
        from: ship.side,
        to: other.side,
        weapon: def,
        room: tr,
        tx: tx + c.rng.range(-0.3, 0.3),
        ty: ty + c.rng.range(-0.3, 0.3),
        t: -i * (def.kind === 'flak' ? 0.03 : 0.11),
        speed: 1 / travel,
        lane: c.rng.range(-1, 1),
        srcSlot: w.slot,
        miss: false,
        dead: false,
        volley,
      });
    }
  }
  w.lastRoom = room;
  // Manning XP.
  const m = c.crew.find((x) => x.side === ship.side && !x.dead && x.task === 'man' && x.room === ship.systems.weapons?.room);
  if (m) gainXp(m, 'weapons', 1);
  // Auto-fire off: forget the target.
  if (!w.auto && ship.side === 0) {
    w.target = null;
    w.beamFrom = null;
    w.beamTo = null;
  }
}

function nearRooms(ship: ShipRt, room: number): number[] {
  const [cx, cy] = roomCenter(ship.rooms[room]);
  return ship.rooms.filter((r) => Math.hypot(roomCenter(r)[0] - cx, roomCenter(r)[1] - cy) <= 1.7).map((r) => r.idx);
}

function fireBeamLike(c: Combat, ship: ShipRt, def: WeaponDef, room: number, w: WeaponRt | null, lance: boolean): void {
  const other = c.ships[otherSide(ship.side)];
  const r = other.rooms[room];
  const [cx, cy] = roomCenter(r);
  const len = def.length ?? 3;
  let x0: number, y0: number, x1: number, y1: number;
  if (w?.beamFrom && w.beamTo && !lance) {
    [x0, y0] = w.beamFrom;
    const dx = w.beamTo[0] - x0;
    const dy = w.beamTo[1] - y0;
    const d = Math.hypot(dx, dy) || 1;
    x1 = x0 + (dx / d) * len;
    y1 = y0 + (dy / d) * len;
  } else if (lance) {
    // Lances run along the keel through the target room.
    x0 = cx + len / 2;
    y0 = cy;
    x1 = cx - len / 2 - 0.5;
    y1 = cy;
  } else {
    const ang = c.rng.pick([0, Math.PI / 2, Math.PI / 4, -Math.PI / 4]);
    x0 = cx - (Math.cos(ang) * len) / 2;
    y0 = cy - (Math.sin(ang) * len) / 2;
    x1 = cx + (Math.cos(ang) * len) / 2;
    y1 = cy + (Math.sin(ang) * len) / 2;
  }
  const layers = other.shields.layers + other.bonusLayer;
  let dmg = def.damage + (lance ? 0 : (ship.mods.beamDamage ?? 0));
  if (!lance && other.ward > 0) {
    const soak = Math.min(other.ward, Math.max(1, dmg));
    other.ward -= 1;
    dmg -= soak;
  }
  const eff = lance ? dmg - Math.max(0, layers - (def.pierce ?? 0)) : def.damage === 0 ? (layers > 0 ? -1 : 0) : dmg - layers;
  const blocked = eff < 0 || (eff === 0 && def.damage > 0);
  c.beams.push({ id: c.nextId++, from: ship.side, to: other.side, weapon: def, x0, y0, x1, y1, t: 0, duration: lance ? 0.6 : 1.1, hitRooms: new Set(), blocked, dmg: Math.max(0, eff), volley: ++c.volley, lance });
  if (layers > 0) other.shieldFlash = 0.6;
}

// ───────────────────────────── projectiles & beams ─────────────────────────────

function projectiles(c: Combat, dt: number): void {
  for (const p of c.projectiles) {
    if (p.dead) continue;
    p.t += p.speed * dt;
    if (p.t < 1) continue;
    p.dead = true;
    const delivery = p.weapon.id === 'asteroid' ? 'asteroid' : p.weapon.id.startsWith('drone:') ? 'drone' : p.weapon.kind === 'missile' ? 'missile' : p.weapon.kind === 'bomb' ? 'bomb' : p.weapon.kind === 'flak' ? 'flak' : 'projectile';
    if (delivery === 'bomb') {
      const ship = c.ships[p.to];
      const r = ship.rooms[p.room];
      fx(c, 'teleport', p.to, roomCenter(r)[0], roomCenter(r)[1], 0.7, { color: p.weapon.color });
    }
    arrive(c, p.from, p.weapon, p.room, p.volley, delivery);
  }
  c.projectiles = c.projectiles.filter((p) => !p.dead);
}

function beams(c: Combat, dt: number): void {
  for (const b of c.beams) {
    b.t += dt / b.duration;
    if (b.blocked) continue;
    const ship = c.ships[b.to];
    const k = Math.min(1, b.t);
    // Sample along the swept part of the line.
    for (let s = 0; s <= k + 1e-6; s += 0.05) {
      const x = b.x0 + (b.x1 - b.x0) * s;
      const y = b.y0 + (b.y1 - b.y0) * s;
      const room = ship.owner.get(`${Math.round(x)},${Math.round(y)}`);
      if (room === undefined || b.hitRooms.has(room)) continue;
      b.hitRooms.add(room);
      applyHit(c, b.from, b.weapon, room, b.volley, 1, b.dmg);
    }
  }
  c.beams = c.beams.filter((b) => b.t < 1.25);
}

// ───────────────────────────── drones ─────────────────────────────

function drones(c: Combat, ship: ShipRt, dt: number): void {
  const other = c.ships[otherSide(ship.side)];
  const ctrl = effective(ship, 'drones');
  for (const d of ship.drones) {
    if (!d.powered || ctrl <= 0) {
      if (d.deployed) recallDrone(c, ship, d);
      continue;
    }
    if (!d.deployed) {
      if (d.spent) continue;
      if (ship.parts <= 0 && d.def.kind !== 'hullrepair') continue;
      if (ship.parts > 0) ship.parts--;
      deployDrone(c, ship, d);
      continue;
    }
    d.cd -= dt;
    d.angle += dt * 0.6;
    const k = d.def.kind;
    if (k === 'combat' && !other.destroyed && other.cloakT <= 0) {
      if (d.cd <= 0) {
        d.cd = d.def.rate ?? 3;
        const room = c.rng.int(0, other.rooms.length - 1);
        const def: WeaponDef = { id: `drone:${d.def.id}`, name: d.def.name, family: d.def.beam ? 'beam' : d.def.ion ? 'ion' : 'pulse', kind: d.def.beam ? 'beam' : 'projectile', blurb: '', power: 0, charge: 0, shots: 1, damage: d.def.damage ?? 0, ion: d.def.ion, length: d.def.beam, cost: 0, rarity: 0, color: d.def.color };
        if (d.def.id === 'lattice_thread') def.siphon = 5;
        if (d.def.beam) fireBeamLike(c, ship, def, room, null, false);
        else c.projectiles.push({ id: c.nextId++, from: ship.side, to: other.side, weapon: def, room, tx: 0, ty: 0, t: 0.45, speed: 1 / 0.9, lane: c.rng.range(-1, 1), srcSlot: -1 - d.slot, miss: false, dead: false, volley: ++c.volley });
        c.events.push({ kind: 'sfx', id: 'droneShot', side: ship.side });
      }
    } else if (k === 'defense') {
      if (d.cd <= 0) {
        const incoming = c.projectiles.filter((p) => !p.dead && p.to === ship.side && p.t > 0.4 && p.t < 0.93 && p.weapon.kind !== 'bomb' && (d.def.targets === 'all' || p.weapon.kind === 'missile') && p.weapon.id !== 'asteroid');
        if (incoming.length) {
          const p = incoming.reduce((a, b) => (a.t > b.t ? a : b));
          p.dead = true;
          p.shot = true;
          d.cd = d.def.rate ?? 2.2;
          fx(c, 'intercept', ship.side, p.t, p.lane, 0.5, { color: d.def.color, size: p.from });
          c.events.push({ kind: 'sfx', id: 'intercept', side: ship.side });
        }
      }
    } else if (k === 'shield') {
      if (d.cd <= 0 && ship.bonusLayer < 1) {
        ship.bonusLayer = 1;
        d.cd = d.def.rate ?? 12;
      }
    } else if (k === 'boarder' || k === 'antiboard' || k === 'repair' || k === 'firefighter') {
      const u = c.crew.find((x) => x.id === d.unit);
      if (!u || u.dead) {
        d.deployed = false;
        d.spent = true;
        d.powered = false;
        syncItemPower(ship);
        continue;
      }
      droneUnitAi(c, ship, u);
      if (k === 'boarder') {
        d.hp -= dt / 45;
        if (d.hp <= 0) u.dead = true;
      }
    }
  }
}

function deployDrone(c: Combat, ship: ShipRt, d: ShipRt['drones'][number]): void {
  const other = c.ships[otherSide(ship.side)];
  d.deployed = true;
  d.cd = 1.2;
  d.hp = 1;
  c.events.push({ kind: 'sfx', id: 'droneLaunch', side: ship.side });
  const k = d.def.kind;
  if (k === 'hullrepair') {
    ship.hull = Math.min(ship.maxHull, ship.hull + (d.def.amount ?? 4));
    d.spent = true;
    d.deployed = false;
    d.powered = false;
    syncItemPower(ship);
    fx(c, 'text', ship.side, 3, 0, 1.2, { text: `+${d.def.amount ?? 4} HULL`, color: '#a6ff7a' });
    return;
  }
  if (k === 'boarder' || k === 'antiboard' || k === 'repair' || k === 'firefighter') {
    const onShip = k === 'boarder' ? other : ship;
    if (k === 'boarder' && other.destroyed) return;
    const roomIdx = k === 'boarder' ? pickSystemRoom(c, other) : ship.systems.drones!.room;
    const r = onShip.rooms[roomIdx];
    const u: CrewRt = makeCrew({ name: d.def.name, species: 'graven' }, ship.side, r.x, r.y, roomIdx);
    u.on = onShip.side;
    u.drone = k;
    u.maxHp = u.hp = k === 'boarder' ? 150 : 60;
    c.crew.push(u);
    d.unit = u.id;
    if (k === 'boarder') {
      onShip.hull = Math.max(0, onShip.hull - 1);
      fx(c, 'boom', onShip.side, r.x, r.y, 0.6, { size: 0.5 });
    }
  }
}

function recallDrone(c: Combat, ship: ShipRt, d: ShipRt['drones'][number]): void {
  d.deployed = false;
  if (d.unit !== null) {
    const u = c.crew.find((x) => x.id === d.unit);
    if (u) u.dead = true;
    c.crew = c.crew.filter((x) => x.id !== d.unit);
    d.unit = null;
  }
  if (d.def.kind === 'shield') ship.bonusLayer = 0;
}

function pickSystemRoom(c: Combat, ship: ShipRt): number {
  const rooms = ship.rooms.filter((r) => r.sys && ['weapons', 'shields', 'engines', 'piloting', 'medbay', 'oxygen'].includes(r.sys));
  return rooms.length ? c.rng.pick(rooms).idx : c.rng.int(0, ship.rooms.length - 1);
}

function droneUnitAi(c: Combat, ship: ShipRt, u: CrewRt): void {
  if (u.path.length) return;
  const host = c.ships[u.on];
  const k = u.drone;
  let target = -1;
  if (k === 'antiboard') {
    const foe = c.crew.find((x) => !x.dead && x.on === host.side && effSide(x) !== u.side);
    if (foe) target = foe.room;
  } else if (k === 'repair') {
    const s = Object.values(host.systems).find((s) => s && s.damage > 0 && !c.crew.some((x) => x !== u && !x.dead && x.on === host.side && x.room === s.room && x.task === 'repair'));
    if (s) target = s.room;
  } else if (k === 'firefighter') {
    const r = host.rooms.find((r) => r.fire.some((f) => f > 0) || r.breach.some((b) => b > 0));
    if (r) target = r.idx;
  } else if (k === 'boarder') {
    const here = host.rooms[u.room];
    if (!here.sys || capacity(host.systems[here.sys]) <= 0) target = pickSystemRoom(c, host);
  }
  if (target >= 0 && target !== u.room) orderTo(c, u, target);
  void ship;
}

// ───────────────────────────── hazards & foresight ─────────────────────────────

const ROCK: WeaponDef = { id: 'asteroid', name: 'Asteroid', family: 'kinetic', kind: 'projectile', blurb: '', power: 0, charge: 0, shots: 1, damage: 1, cost: 0, rarity: 0, color: '#b89a7a' };

function hazards(c: Combat, dt: number): void {
  if (!c.hazard) return;
  c.hazardT -= dt;
  if (c.hazardT > 0) return;
  const h = c.hazard;
  if (h === 'asteroids') {
    c.hazardT = c.rng.range(5, 9);
    const to = c.rng.pick([0, 1] as const);
    const ship = c.ships[to];
    const room = c.rng.int(0, ship.rooms.length - 1);
    c.projectiles.push({ id: c.nextId++, from: otherSide(to), to, weapon: ROCK, room, tx: 0, ty: 0, t: 0, speed: 1 / 2.4, lane: c.rng.range(-1, 1), srcSlot: -99, miss: false, dead: false, volley: ++c.volley });
  } else if (h === 'flare') {
    c.hazardT = 25;
    c.events.push({ kind: 'warn', text: 'Stellar flare!' });
    c.events.push({ kind: 'sfx', id: 'flare' });
    for (const ship of c.ships) for (let i = 0; i < 2; i++) igniteRoom(c, ship, c.rng.int(0, ship.rooms.length - 1), 40);
  } else if (h === 'gatebreach') {
    c.hazardT = 12;
    for (const ship of c.ships) {
      const ids = Object.keys(ship.systems) as Array<keyof typeof ship.systems>;
      if (ids.length) addIon(c, ship, c.rng.pick(ids), 1);
    }
  } else if (h === 'echostorm') {
    c.hazardT = 15;
    for (const cr of c.crew) if (!cr.dead && !cr.drone && cr.species !== 'choir' && cr.species !== 'whisperborn' && c.rng.chance(0.3)) cr.stunT = Math.max(cr.stunT, 1.5);
  } else c.hazardT = 999;
}

function foresight(c: Combat, dt: number): void {
  const p = c.ships[0];
  const e = c.ships[1];
  if (c.warnT > 0) c.warnT -= dt;
  const seer = c.crew.some((x) => !x.dead && x.side === 0 && x.on === 0 && x.stunT <= 0 && hasTrait(x, 'foresight'));
  if (!seer || c.warnT > 0) return;
  const soon = e.weapons.some((w) => w.powered && w.target !== null && chargeTime(w) - w.charge < 1.2 && chargeTime(w) - w.charge > 0.9);
  if (soon) {
    c.warnT = 2.5;
    p.foreT = 2;
    c.events.push({ kind: 'warn', text: 'Foresight: enemy volley incoming' });
  }
}

// ───────────────────────────── boss phases & end ─────────────────────────────

function nextBossPhase(c: Combat, ship: ShipRt): void {
  const b = ship.boss!;
  b.phase++;
  const ph = b.def.phases[b.phase];
  ship.hull = ship.maxHull = ph.hull;
  ship.reactor = ph.reactor;
  for (const s of Object.values(ship.systems)) {
    if (!s) continue;
    s.level = ph.systems[s.id] ?? 0;
    s.damage = 0;
    s.ion = 0;
    s.power = 0;
  }
  for (const r of ship.rooms) {
    r.fire.fill(0);
    r.breach.fill(0);
    r.o2 = 100;
  }
  ship.weapons = ph.weapons.map((id, slot) => ({ def: WEAPONS[id], slot, powered: false, charge: 0, stored: 0, chain: 0, target: null, beamFrom: null, beamTo: null, auto: true, lastRoom: -1, recoil: 0 }));
  ship.drones = (ph.drones ?? []).map((id, slot) => ({ def: DRONES[id], slot, powered: false, deployed: false, angle: slot * 2, cd: 0, hp: 1, unit: null, spent: false }));
  c.projectiles = c.projectiles.filter((p) => p.from === 1);
  c.ai.powerT = 0;
  c.events.push({ kind: 'phase', banner: ph.banner, taunt: ph.taunt });
  c.events.push({ kind: 'sfx', id: 'phase' });
}

function endCombat(c: Combat, result: Combat['result']): void {
  if (c.result) return;
  c.result = result;
  // Bring boarders home.
  for (const cr of c.crew) {
    if (cr.dead || cr.on === cr.side) continue;
    const home = c.ships[cr.side];
    const pad = home.systems.teleporter?.room ?? 0;
    const r = home.rooms[pad];
    cr.on = cr.side;
    cr.room = pad;
    cr.x = r.x;
    cr.y = r.y;
    cr.path = [];
    cr.mcT = 0;
  }
  c.events.push({ kind: 'end', result: result! });
}

function checkEnd(c: Combat, dt: number): void {
  const [p, e] = c.ships;
  if (e.hull <= 0 && !e.destroyed) {
    if (e.boss && e.boss.phase < e.boss.def.phases.length - 1) nextBossPhase(c, e);
    else {
      e.destroyed = true;
      c.projectiles = c.projectiles.filter((x) => x.to !== 1);
      c.events.push({ kind: 'sfx', id: 'explode' });
    }
  }
  if (p.hull <= 0 && !p.destroyed) {
    p.destroyed = true;
    c.events.push({ kind: 'sfx', id: 'explode' });
  }
  if (e.destroyed) {
    e.dying += dt;
    if (c.t % 0.15 < dt) fx(c, 'boom', 1, c.rng.range(0, 10), c.rng.range(0, 4), 0.9, { size: c.rng.range(0.6, 1.4), color: '#ffb347' });
    if (e.dying > 2.4) endCombat(c, 'destroyed');
    return;
  }
  if (p.destroyed) {
    p.dying += dt;
    if (c.t % 0.15 < dt) fx(c, 'boom', 0, c.rng.range(0, 10), c.rng.range(0, 4), 0.9, { size: c.rng.range(0.6, 1.4), color: '#ffb347' });
    if (p.dying > 2.4) endCombat(c, 'lost');
    return;
  }
  const alive = (side: Side) => c.crew.some((x) => !x.dead && !x.drone && x.side === side);
  const cloning = (side: Side) => c.crew.some((x) => x.dead && !x.drone && x.side === side && x.cloneT > 0);
  if (!alive(0) && !cloning(0)) {
    endCombat(c, 'lost');
    return;
  }
  if (!e.auto && !alive(1) && !cloning(1)) {
    if (e.boss) {
      e.auto = true; // the flagship's automated core takes over
      c.events.push({ kind: 'warn', text: 'The flagship\'s automated core takes over.' });
    } else {
      endCombat(c, 'crewKilled');
      return;
    }
  }
  if (e.fleeing && e.ftl >= 1) {
    c.events.push({ kind: 'log', text: `${e.name} jumped away.` });
    endCombat(c, 'enemyFled');
  }
}

/** Player jumps away (FTL charged). */
export function playerJump(c: Combat): boolean {
  const p = c.ships[0];
  if (p.ftl < 1 || c.result) return false;
  // Crew left aboard the enemy are lost.
  for (const cr of c.crew) if (!cr.dead && cr.side === 0 && cr.on === 1 && !cr.drone) cr.dead = true;
  endCombat(c, 'playerFled');
  return true;
}

export function acceptSurrender(c: Combat, accept: boolean): void {
  c.surrenderPending = false;
  if (accept) endCombat(c, 'surrendered');
}

export { reactorTotal, crewInRoom };
export type { Projectile, Beam };
