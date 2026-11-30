import { AUGMENTS, AUGMENT_LIST, BUYABLE_SYSTEMS, CAMPAIGNS, DRONES, DRONE_LIST, FACTIONS, SHIPS, SPECIES, SYSTEMS, WEAPONS, WEAPON_LIST } from '../data';
import type { Rng } from '../rng';
import type { FactionId, SpeciesId, SystemId } from '../types';
import { addCrew, effectiveMods, freeRoomFor, giveItem, MAX_CREW, rep } from './events';
import type { RunState, StoreItem, StoreStock } from './state';

// Stores, upgrades and equipment management.

export function priceMult(run: RunState, faction: FactionId): number {
  const r = rep(run, faction);
  let m = 1 + 0.03 * (run.sector - 1);
  if (r >= 5) m *= 0.85;
  else if (r <= -3) m *= 1.2;
  if (run.shipId === 'shrike' && faction === 'blackvein') m *= 0.85;
  if (run.shipId === 'cinder_crown') m *= 1.1;
  m *= 1 - (effectiveMods(run).storeDiscount ?? 0) / 100;
  return m;
}

export function storeRefuses(run: RunState, faction: FactionId): string | null {
  const banned = CAMPAIGNS[run.campaignId]?.rules?.bannedStores ?? [];
  if (banned.includes(faction)) return `The ${FACTIONS[faction].short} merchants recognise your ship and refuse to trade.`;
  if (rep(run, faction) <= -5) return `The ${FACTIONS[faction].short} dockmaster takes one look at your transponder and closes the channel.`;
  return null;
}

export function generateStore(run: RunState, rng: Rng, faction: FactionId): StoreStock {
  const m = priceMult(run, faction);
  const items: StoreItem[] = [];
  const price = (n: number) => Math.max(1, Math.round(n * m));
  const fw = (x: { rarity: number; faction?: FactionId }) => x.rarity * (x.faction === faction ? 4 : x.faction ? 0.5 : 1);
  const pickN = <T extends { id: string; rarity: number; faction?: FactionId }>(list: T[], n: number) => {
    const pool = list.filter((x) => x.rarity > 0);
    const out: T[] = [];
    for (let i = 0; i < n && pool.length; i++) {
      const p = rng.weighted(pool, fw);
      if (!p) break;
      out.push(p);
      pool.splice(pool.indexOf(p), 1);
    }
    return out;
  };
  for (const w of pickN(WEAPON_LIST.filter((w) => w.cost <= 70 + run.sector * 20), 3)) items.push({ kind: 'weapon', id: w.id, price: price(w.cost) });
  for (const d of pickN(DRONE_LIST, 2)) items.push({ kind: 'drone', id: d.id, price: price(d.cost) });
  const tags = CAMPAIGNS[run.campaignId]?.rules?.bannedTags ?? [];
  for (const a of pickN(AUGMENT_LIST.filter((a) => !run.augments.includes(a.id) && !(a.tags ?? []).some((t) => tags.includes(t))), 2)) items.push({ kind: 'augment', id: a.id, price: price(a.cost) });
  const banned = CAMPAIGNS[run.campaignId]?.rules?.bannedSpecies ?? [];
  const crewW = Object.entries(FACTIONS[faction].crew).filter(([s]) => SPECIES[s as SpeciesId]?.playable && !banned.includes(s as SpeciesId)) as Array<[SpeciesId, number]>;
  for (let i = 0; i < 2 && crewW.length; i++) {
    const sp = rng.weighted(crewW, (x) => x[1])![0];
    items.push({ kind: 'crew', id: sp, price: price(SPECIES[sp].cost) });
  }
  const sysPool = BUYABLE_SYSTEMS.filter((s) => !(run.systems[s] ?? 0));
  rng.shuffle(sysPool);
  for (const s of sysPool.slice(0, rng.int(1, 2))) items.push({ kind: 'system', id: s, price: price(SYSTEMS[s].buyCost) });
  items.push({ kind: 'fuel', id: 'fuel', price: price(3), qty: 1 });
  items.push({ kind: 'missiles', id: 'missiles', price: price(6), qty: 1 });
  items.push({ kind: 'droneParts', id: 'droneParts', price: price(8), qty: 1 });
  items.push({ kind: 'repair', id: 'repair', price: Math.max(2, Math.round((2 + run.sector * 0.35) * m)), qty: 1 });
  return { faction, items };
}

export function itemName(it: StoreItem): string {
  switch (it.kind) {
    case 'weapon':
      return WEAPONS[it.id]?.name ?? it.id;
    case 'drone':
      return DRONES[it.id]?.name ?? it.id;
    case 'augment':
      return AUGMENTS[it.id]?.name ?? it.id;
    case 'crew':
      return SPECIES[it.id as SpeciesId]?.name ?? it.id;
    case 'system':
      return SYSTEMS[it.id as SystemId]?.name ?? it.id;
    case 'fuel':
      return 'Fuel';
    case 'missiles':
      return 'Missiles';
    case 'droneParts':
      return 'Drone parts';
    case 'repair':
      return 'Hull repair';
  }
}

/** Buy an item. Returns an error message or null. */
export function buy(run: RunState, rng: Rng, stock: StoreStock, idx: number): string | null {
  const it = stock.items[idx];
  if (!it || it.sold) return 'Sold out.';
  if (run.scrap < it.price) return 'Not enough scrap.';
  switch (it.kind) {
    case 'weapon':
    case 'drone': {
      const r = giveItem(run, `${it.kind === 'weapon' ? 'w' : 'd'}:${it.id}`);
      if (r === 'full') return 'No free slot or cargo space.';
      it.sold = true;
      break;
    }
    case 'augment':
      if (run.augments.length >= 3) return 'All three augment slots are full.';
      run.augments.push(it.id);
      it.sold = true;
      break;
    case 'crew': {
      if (run.crew.length >= MAX_CREW) return 'Your crew quarters are full.';
      addCrew(run, rng, it.id as SpeciesId);
      it.sold = true;
      break;
    }
    case 'system': {
      const room = freeRoomFor(run);
      if (room < 0) return 'No free room to install it.';
      run.roomSys[room] = it.id as SystemId;
      run.systems[it.id as SystemId] = 1;
      it.sold = true;
      break;
    }
    case 'fuel':
      run.fuel++;
      break;
    case 'missiles':
      run.missiles++;
      break;
    case 'droneParts':
      run.droneParts++;
      break;
    case 'repair':
      if (run.hull >= run.maxHull) return 'Hull is already intact.';
      run.hull++;
      break;
  }
  run.scrap -= it.price;
  return null;
}

export const sellValue = (key: string): number => {
  const [k, id] = key.split(':');
  const cost = k === 'w' ? WEAPONS[id]?.cost : k === 'd' ? DRONES[id]?.cost : AUGMENTS[id]?.cost;
  return Math.round((cost ?? 20) / 2);
};

/** Sell from cargo (index) or an equipped slot ('w3' / 'd1') or augment ('a0'). */
export function sell(run: RunState, where: string): string | null {
  let key: string | null = null;
  if (where.startsWith('c')) {
    const i = Number(where.slice(1));
    key = run.cargo[i] ?? null;
    if (key) run.cargo.splice(i, 1);
  } else if (where.startsWith('w')) {
    const i = Number(where.slice(1));
    const id = run.weapons[i];
    if (id) {
      key = `w:${id}`;
      run.weapons[i] = null;
    }
  } else if (where.startsWith('d')) {
    const i = Number(where.slice(1));
    const id = run.drones[i];
    if (id) {
      key = `d:${id}`;
      run.drones[i] = null;
    }
  } else if (where.startsWith('a')) {
    const i = Number(where.slice(1));
    const id = run.augments[i];
    if (id) {
      key = `a:${id}`;
      run.augments.splice(i, 1);
    }
  }
  if (!key) return 'Nothing to sell.';
  run.scrap += sellValue(key);
  return null;
}

// ── upgrades ──

export function upgradeCost(run: RunState, id: SystemId): number | null {
  const lvl = run.systems[id] ?? 0;
  if (lvl <= 0 || lvl >= SYSTEMS[id].maxLevel) return null;
  return SYSTEMS[id].upgradeCosts[lvl - 1] ?? null;
}

export function upgrade(run: RunState, id: SystemId): string | null {
  const cost = upgradeCost(run, id);
  if (cost === null) return 'Already at maximum.';
  if (run.scrap < cost) return 'Not enough scrap.';
  run.scrap -= cost;
  run.systems[id] = (run.systems[id] ?? 0) + 1;
  return null;
}

export const reactorCost = (run: RunState): number | null => (run.reactor >= 25 ? null : 20 + 3 * Math.max(0, run.reactor - 8));

export function upgradeReactor(run: RunState): string | null {
  const cost = reactorCost(run);
  if (cost === null) return 'The reactor is at maximum.';
  if (run.scrap < cost) return 'Not enough scrap.';
  run.scrap -= cost;
  run.reactor++;
  return null;
}

// ── equipment ──

/** Move between weapon/drone slots and cargo. from/to: 'w0', 'd1', 'c2'. */
export function moveItem(run: RunState, from: string, to: string): string | null {
  const get = (loc: string): string | null => {
    const i = Number(loc.slice(1));
    if (loc[0] === 'w') return run.weapons[i] ? `w:${run.weapons[i]}` : null;
    if (loc[0] === 'd') return run.drones[i] ? `d:${run.drones[i]}` : null;
    return run.cargo[i] ?? null;
  };
  const set = (loc: string, key: string | null) => {
    const i = Number(loc.slice(1));
    if (loc[0] === 'w') run.weapons[i] = key ? key.slice(2) : null;
    else if (loc[0] === 'd') run.drones[i] = key ? key.slice(2) : null;
    else if (key) run.cargo[i] = key;
    else run.cargo.splice(i, 1);
  };
  const a = get(from);
  if (!a) return 'Empty slot.';
  const ship = SHIPS[run.shipId];
  if (to[0] === 'w' && !a.startsWith('w:')) return 'Only weapons fit in weapon slots.';
  if (to[0] === 'd' && !a.startsWith('d:')) return 'Only drones fit in drone slots.';
  if (to[0] === 'd' && !(run.systems.drones ?? 0)) return 'Install Drone Control first.';
  while (run.weapons.length < ship.weaponSlots) run.weapons.push(null);
  while (run.drones.length < ship.droneSlots) run.drones.push(null);
  if (to === 'c') {
    if (run.cargo.length >= 4) return 'Cargo is full.';
    set(from, null);
    run.cargo.push(a);
    return null;
  }
  const b = get(to);
  if (b && from[0] === 'c' && to[0] !== 'c') {
    // swap equipped item into cargo
    run.cargo[Number(from.slice(1))] = b;
    set(to, a);
    return null;
  }
  set(to, a);
  if (from[0] === 'c' && !b) run.cargo.splice(Number(from.slice(1)), 1);
  else set(from, b);
  return null;
}

export function dismissCrew(run: RunState, id: number): string | null {
  if (run.crew.length <= 1) return 'You cannot fly alone.';
  run.crew = run.crew.filter((c) => c.id !== id);
  return null;
}
