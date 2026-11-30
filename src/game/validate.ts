// Content linter. Checks every cross-reference in ships, factions, bosses,
// events and campaigns, and that ship layouts are sane. Run with
// `npm run validate`; the test suite also requires zero errors.

import { AUGMENTS, BOSSES, CAMPAIGN_LIST, DRONES, ENEMY_TEMPLATES, EVENT_FILES, EVENTS, FACTIONS, HAZARDS, SECTOR_TYPES, SHIPS, SPECIES, SYSTEMS, WEAPONS } from './data';
import { buildDoors } from './sim/layoutGeom';
import type { ChoiceDef, Cond, Effects, EnemySpec, EventDef, Outcome, ShipLayoutDef, SystemId } from './types';

export interface Report {
  errors: string[];
  warnings: string[];
  stats: Record<string, number>;
}

const WEAPON_FAMILIES = new Set(['pulse', 'heavy', 'ion', 'beam', 'missile', 'bomb', 'flak', 'kinetic', 'chain', 'charge', 'cryo', 'radiation', 'grav', 'spore', 'harmonic', 'siphon', 'phase', 'fire', 'lance', 'swarm']);
const DRONE_KINDS = new Set(['combat', 'defense', 'antiboard', 'boarder', 'repair', 'hullrepair', 'shield', 'decoy', 'firefighter']);
const TOKEN = /\{([^}]*)\}/g;

export function validateContent(): Report {
  const errors: string[] = [];
  const warnings: string[] = [];
  const flagsSet = new Set<string>();
  const flagsUsed = new Map<string, string>();
  const countersSet = new Set<string>();
  const countersUsed = new Map<string, string>();
  const err = (where: string, msg: string) => errors.push(`${where}: ${msg}`);
  const warn = (where: string, msg: string) => warnings.push(`${where}: ${msg}`);

  const arr = <T>(v: T | T[] | undefined): T[] => (v === undefined ? [] : Array.isArray(v) ? v : [v]);
  const chkSpecies = (w: string, id: string) => !SPECIES[id as keyof typeof SPECIES] && err(w, `unknown species '${id}'`);
  const chkFaction = (w: string, id: string) => !FACTIONS[id as keyof typeof FACTIONS] && err(w, `unknown faction '${id}'`);
  const chkSystem = (w: string, id: string) => !SYSTEMS[id as SystemId] && err(w, `unknown system '${id}'`);
  const chkWeapon = (w: string, id: string) => !WEAPONS[id] && err(w, `unknown weapon '${id}'`);
  const chkDrone = (w: string, id: string) => !DRONES[id] && err(w, `unknown drone '${id}'`);
  const chkAug = (w: string, id: string) => !AUGMENTS[id] && err(w, `unknown augment '${id}'`);

  function layout(w: string, l: ShipLayoutDef, systems: Partial<Record<SystemId, number>> | null) {
    const occ = new Map<string, number>();
    l.rooms.forEach((r, i) => {
      for (let x = r.x; x < r.x + r.w; x++)
        for (let y = r.y; y < r.y + r.h; y++) {
          const k = `${x},${y}`;
          if (occ.has(k)) err(w, `rooms ${occ.get(k)} and ${i} overlap at ${k}`);
          occ.set(k, i);
        }
      if (r.sys) chkSystem(w, r.sys);
    });
    const sysRooms = l.rooms.filter((r) => r.sys).map((r) => r.sys!);
    const dupes = sysRooms.filter((s, i) => sysRooms.indexOf(s) !== i);
    if (dupes.length) err(w, `system in two rooms: ${dupes.join(', ')}`);
    if (systems) {
      for (const [s, lvl] of Object.entries(systems)) {
        if (!lvl) continue;
        if (!sysRooms.includes(s as SystemId)) err(w, `system '${s}' has no room`);
        const def = SYSTEMS[s as SystemId];
        if (def && lvl > def.maxLevel) err(w, `system '${s}' level ${lvl} > max ${def.maxLevel}`);
      }
    }
    // connectivity
    const doors = buildDoors(l);
    const adj = new Map<number, number[]>();
    for (const d of doors) {
      if (d.b < 0) continue;
      adj.set(d.a, [...(adj.get(d.a) ?? []), d.b]);
      adj.set(d.b, [...(adj.get(d.b) ?? []), d.a]);
    }
    const seen = new Set([0]);
    const q = [0];
    while (q.length) for (const n of adj.get(q.pop()!) ?? []) if (!seen.has(n)) (seen.add(n), q.push(n));
    if (seen.size !== l.rooms.length) err(w, `layout not connected (${seen.size}/${l.rooms.length} rooms reachable)`);
  }

  // ── ships ──
  for (const s of Object.values(SHIPS)) {
    const w = `ship ${s.id}`;
    chkFaction(w, s.faction);
    layout(w, s.layout, s.systems);
    s.weapons.forEach((x) => chkWeapon(w, x));
    s.drones.forEach((x) => chkDrone(w, x));
    s.augments.forEach((x) => chkAug(w, x));
    s.crew.forEach((c) => chkSpecies(w, c.species));
    if (s.weapons.length > s.weaponSlots) err(w, 'more weapons than slots');
    const wpow = s.weapons.reduce((a, id) => a + (WEAPONS[id]?.power ?? 0), 0);
    if (wpow > (s.systems.weapons ?? 0)) warn(w, `starting weapons need ${wpow} power but weapons system is ${s.systems.weapons}`);
    const main = Object.entries(s.systems).filter(([k]) => SYSTEMS[k as SystemId]?.kind === 'main');
    if (!CAMPAIGN_LIST.some((c) => c.id === s.campaign)) warn(w, `campaign '${s.campaign}' not written yet`);
    void main;
  }
  for (const t of Object.values(ENEMY_TEMPLATES)) layout(`template ${t.id}`, t.layout, t.systems);
  for (const f of Object.values(FACTIONS)) {
    const w = `faction ${f.id}`;
    f.weapons.forEach((x) => chkWeapon(w, x));
    f.drones.forEach((x) => chkDrone(w, x));
    Object.keys(f.crew).forEach((x) => chkSpecies(w, x));
    f.rivals.forEach((x) => chkFaction(w, x));
  }
  for (const b of Object.values(BOSSES)) {
    const w = `boss ${b.id}`;
    chkFaction(w, b.faction);
    b.crew.forEach((x) => chkSpecies(w, x));
    b.phases.forEach((p, i) => {
      layout(`${w} phase ${i + 1}`, b.layout, p.systems);
      p.weapons.forEach((x) => chkWeapon(w, x));
      p.drones?.forEach((x) => chkDrone(w, x));
    });
  }

  // ── events ──
  function cond(w: string, c: Cond | undefined) {
    if (!c) return;
    for (const f of arr(c.flag)) flagsUsed.set(f, w);
    for (const f of arr(c.notFlag)) flagsUsed.set(f, w);
    for (const s of [...arr(c.species), ...arr(c.noSpecies)]) chkSpecies(w, s);
    if (c.system) chkSystem(w, c.system);
    if (c.weapon) chkWeapon(w, c.weapon);
    if (c.weaponFamily && !WEAPON_FAMILIES.has(c.weaponFamily)) err(w, `unknown weapon family '${c.weaponFamily}'`);
    if (c.droneKind && !DRONE_KINDS.has(c.droneKind)) err(w, `unknown drone kind '${c.droneKind}'`);
    if (c.augment) chkAug(w, c.augment);
    for (const f of [...Object.keys(c.repMin ?? {}), ...Object.keys(c.repMax ?? {})]) chkFaction(w, f);
    for (const k of [...Object.keys(c.counter ?? {}), ...Object.keys(c.counterMax ?? {})]) countersUsed.set(k, w);
    if (c.ship && !SHIPS[c.ship]) err(w, `unknown ship '${c.ship}'`);
    for (const t of arr(c.sectorType)) if (!SECTOR_TYPES[t]) err(w, `unknown sector type '${t}'`);
    c.any?.forEach((x) => cond(w, x));
    cond(w, c.not);
    const known = new Set(['flag', 'notFlag', 'meta', 'notMeta', 'species', 'noSpecies', 'system', 'systemLevel', 'weaponFamily', 'weapon', 'droneKind', 'augment', 'repMin', 'repMax', 'scrap', 'fuel', 'missiles', 'droneParts', 'crew', 'hullBelow', 'counter', 'counterMax', 'sectorMin', 'sectorMax', 'any', 'not', 'ship', 'sectorType', 'crewNamed']);
    for (const k of Object.keys(c)) if (!known.has(k)) err(w, `unknown condition key '${k}'`);
  }
  function effects(w: string, e: Effects | undefined) {
    if (!e) return;
    const known = new Set(['scrap', 'fuel', 'missiles', 'droneParts', 'hull', 'crew', 'loseCrew', 'loseCrewNamed', 'loseAugment', 'hurtCrew', 'weapon', 'drone', 'augment', 'system', 'upgrade', 'reactor', 'damageSystem', 'rep', 'flag', 'unflag', 'meta', 'counter', 'loot', 'reveal', 'codex', 'log', 'mods']);
    for (const k of Object.keys(e)) if (!known.has(k)) err(w, `unknown effect key '${k}'`);
    if (typeof e.crew === 'string' && e.crew !== 'random') chkSpecies(w, e.crew);
    if (typeof e.crew === 'object') chkSpecies(w, e.crew.species);
    if (e.loseCrew && e.loseCrew !== 'random') chkSpecies(w, e.loseCrew);
    if (e.weapon && e.weapon !== 'random') chkWeapon(w, e.weapon);
    if (e.drone && e.drone !== 'random') chkDrone(w, e.drone);
    if (e.augment && e.augment !== 'random') chkAug(w, e.augment);
    if (e.loseAugment) chkAug(w, e.loseAugment);
    if (e.system) chkSystem(w, e.system);
    if (e.upgrade) chkSystem(w, e.upgrade);
    if (e.damageSystem && e.damageSystem !== 'random') chkSystem(w, e.damageSystem);
    Object.keys(e.rep ?? {}).forEach((f) => chkFaction(w, f));
    for (const f of arr(e.flag)) flagsSet.add(f);
    for (const k of Object.keys(e.counter ?? {})) countersSet.add(k);
  }
  function enemy(w: string, f: EnemySpec | undefined) {
    if (!f) return;
    if (f.faction) chkFaction(w, f.faction);
    if (f.template && !ENEMY_TEMPLATES[f.template]) err(w, `unknown template '${f.template}'`);
    if (f.boss && !BOSSES[f.boss]) err(w, `unknown boss '${f.boss}'`);
    f.crew?.forEach((x) => chkSpecies(w, x));
    f.weapons?.forEach((x) => chkWeapon(w, x));
    if (f.hazard && !HAZARDS[f.hazard]) err(w, `unknown hazard '${f.hazard}'`);
  }
  function text(w: string, t: string | undefined) {
    if (!t) return;
    for (const m of t.matchAll(TOKEN)) {
      const tok = m[1];
      if (tok === 'ship' || tok === 'crew') continue;
      if (tok.startsWith('sp:')) {
        chkSpecies(w, tok.slice(3));
        continue;
      }
      err(w, `unknown text token {${tok}}`);
    }
  }
  function outcome(w: string, o: Outcome | undefined, endings: Set<string> | null) {
    if (!o) return;
    text(w, o.text);
    effects(w, o.effects);
    enemy(w, o.fight);
    if (o.fight) {
      outcome(`${w}/win`, o.win, endings);
      outcome(`${w}/surrender`, o.surrender, endings);
      outcome(`${w}/fled`, o.fled, endings);
    } else if (o.win || o.surrender || o.fled) warn(w, 'win/surrender/fled without a fight');
    if (typeof o.next === 'string') {
      if (!EVENTS[o.next]) err(w, `next → unknown event '${o.next}'`);
    } else if (o.next) event(o.next, endings, `${w}/next`);
    o.choices?.forEach((c, i) => choice(`${w}/choice${i + 1}`, c, endings));
    if (o.store && typeof o.store === 'object' && o.store.faction) chkFaction(w, o.store.faction);
    if (o.end) {
      if (!endings) err(w, `end '${o.end}' used outside a campaign`);
      else if (!endings.has(o.end)) err(w, `end → unknown ending '${o.end}'`);
    }
  }
  function choice(w: string, c: ChoiceDef, endings: Set<string> | null) {
    text(w, c.text);
    cond(w, c.req);
    if (!c.then && !c.random) err(w, 'choice has neither then nor random');
    outcome(w, c.then, endings);
    c.random?.forEach((o, i) => outcome(`${w}/r${i + 1}`, o, endings));
  }
  function event(e: EventDef, endings: Set<string> | null, where?: string) {
    const w = where ?? `event ${e.id}`;
    if (!e.id) err(w, 'missing id');
    if (!e.text) err(w, 'missing text');
    text(w, e.text);
    if (e.speaker?.species) chkSpecies(w, e.speaker.species);
    if (e.speaker?.faction) chkFaction(w, e.speaker.faction);
    if (e.hazard && !HAZARDS[e.hazard]) err(w, `unknown hazard '${e.hazard}'`);
    if (e.pool) {
      e.pool.factions?.forEach((f) => chkFaction(w, f));
      e.pool.sectors?.forEach((s) => !SECTOR_TYPES[s] && err(w, `unknown sector type '${s}'`));
      cond(w, e.pool.req);
    }
    e.choices?.forEach((c, i) => choice(`${w}/choice${i + 1}`, c, endings));
    outcome(`${w}/then`, e.then, endings);
    if (e.choices?.length && e.then) warn(w, 'has both choices and then (then is ignored)');
  }

  const ids = new Map<string, string>();
  const noteId = (id: string, where: string) => {
    if (ids.has(id)) err(where, `duplicate event id '${id}' (also in ${ids.get(id)})`);
    ids.set(id, where);
  };
  let poolCount = 0;
  for (const [file, list] of Object.entries(EVENT_FILES)) {
    for (const e of list) {
      noteId(e.id, `events/${file}`);
      if (e.pool) poolCount++;
      event(e, null);
    }
  }
  let beats = 0;
  for (const c of CAMPAIGN_LIST) {
    const w = `campaign ${c.id}`;
    if (!SHIPS[c.ship]) err(w, `unknown ship '${c.ship}'`);
    else if (SHIPS[c.ship].campaign !== c.id) err(w, `ship '${c.ship}' points at campaign '${SHIPS[c.ship].campaign}'`);
    chkFaction(w, c.faction);
    if (c.sectors.length !== 8) err(w, `needs exactly 8 sectors (has ${c.sectors.length})`);
    const endings = new Set(c.endings.map((e) => e.id));
    if (endings.size !== c.endings.length) err(w, 'duplicate ending ids');
    if (!c.endings.some((e) => !e.req)) err(w, 'needs a fallback ending with no req');
    c.endings.forEach((e) => cond(`${w} ending ${e.id}`, e.req));
    c.events.forEach((e) => noteId(e.id, w));
    c.events.forEach((e) => event(e, endings));
    c.sectors.forEach((s, i) => {
      if (!s.types.length) err(`${w} sector ${i + 1}`, 'no sector types');
      s.types.forEach((t) => !SECTOR_TYPES[t] && err(`${w} sector ${i + 1}`, `unknown sector type '${t}'`));
      s.beats.forEach((b) => {
        beats++;
        if (!EVENTS[b.event]) err(`${w} sector ${i + 1}`, `beat → unknown event '${b.event}'`);
        cond(`${w} sector ${i + 1}`, b.req);
      });
    });
    c.finale.bosses.forEach((b) => {
      if (!BOSSES[b.boss]) err(`${w} finale`, `unknown boss '${b.boss}'`);
      cond(`${w} finale`, b.req);
    });
    if (!c.finale.bosses.some((b) => !b.req)) err(`${w} finale`, 'needs a fallback boss with no req');
    if (c.finale.preEvent && !EVENTS[c.finale.preEvent]) err(`${w} finale`, `unknown preEvent '${c.finale.preEvent}'`);
    c.rules?.bannedStores?.forEach((f) => chkFaction(w, f));
    c.rules?.bannedSpecies?.forEach((s) => chkSpecies(w, s));
    if (c.rules?.hunters) chkFaction(w, c.rules.hunters);
    Object.keys(c.rules?.startRep ?? {}).forEach((f) => chkFaction(w, f));
  }

  for (const [f, w] of flagsUsed) if (!flagsSet.has(f) && !f.startsWith('run.')) warn(w, `flag '${f}' is checked but never set`);
  for (const [k, w] of countersUsed) if (!countersSet.has(k)) warn(w, `counter '${k}' is checked but never changed`);

  return {
    errors,
    warnings,
    stats: { campaigns: CAMPAIGN_LIST.length, beats, poolEvents: poolCount, events: Object.keys(EVENTS).length, flags: flagsSet.size },
  };
}
