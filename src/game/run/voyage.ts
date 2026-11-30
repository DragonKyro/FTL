import { CAMPAIGNS, EVENTS, FACTIONS, POOL_EVENTS, SECTOR_TYPES, SHIPS, SPECIES } from '../data';
import { Rng } from '../rng';
import type { Combat, CombatResult } from '../sim/state';
import type { CampaignDef, EventDef, FactionId, Outcome } from '../types';
import { applyEffects, checkCond, effectiveMods, makeTokens, renderText } from './events';
import { salvage } from './loot';
import { advanceFront, generateSector } from './map';
import { enemySpec, type EnemyBuild } from './ships';
import { RUN_VERSION, type Beacon, type Pending, type RunState } from './state';
import { generateStore, storeRefuses } from './store';

// The voyage state machine. The UI calls these; each returns what to show.
// Every function is pure TS over RunState and a seeded RNG stored in it.

export interface StepResult {
  /** Narrative to show (already token-rendered). */
  text: string;
  /** Resource/crew/rep change lines. */
  changes: string[];
  /** If set, the next screen shows this event inline (no separate result page). */
  inline?: boolean;
}

export const rngFor = (run: RunState): Rng => new Rng(run.rngState);
const save = (run: RunState, rng: Rng) => {
  run.rngState = Math.floor(rng.next() * 4294967296) || 1;
};

export function campaignOf(run: RunState): CampaignDef | undefined {
  return CAMPAIGNS[run.campaignId];
}

export function newRun(shipId: string, seed: number, meta: ReadonlySet<string>): RunState {
  const ship = SHIPS[shipId];
  const camp = CAMPAIGNS[ship.campaign];
  const rng = new Rng(seed);
  const rep: Partial<Record<FactionId, number>> = {};
  for (const f of Object.values(FACTIONS)) if (f.startRep) rep[f.id] = f.startRep;
  rep[ship.faction] = (rep[ship.faction] ?? 0) + 2;
  for (const [f, v] of Object.entries(camp?.rules?.startRep ?? {})) rep[f as FactionId] = v;
  const run: RunState = {
    version: RUN_VERSION,
    seed,
    rngState: seed,
    shipId,
    campaignId: ship.campaign,
    shipName: ship.name,
    hull: ship.hull,
    maxHull: ship.hull,
    reactor: ship.reactor,
    systems: { ...ship.systems },
    roomSys: ship.layout.rooms.map((r) => (r.sys && (ship.systems[r.sys] ?? 0) > 0 ? r.sys : null)),
    weapons: [...ship.weapons, ...new Array(Math.max(0, ship.weaponSlots - ship.weapons.length)).fill(null)],
    drones: [...ship.drones, ...new Array(Math.max(0, ship.droneSlots - ship.drones.length)).fill(null)],
    augments: [...ship.augments],
    cargo: [],
    crew: ship.crew.map((c, i) => ({ id: i + 1, name: c.name, species: c.species, hp: SPECIES[c.species].hp, xp: { piloting: 0, engines: 0, shields: 0, weapons: 0, repair: 0, combat: 0 }, kills: 0, joined: 0 })),
    nextCrewId: ship.crew.length + 1,
    scrap: ship.scrap,
    fuel: ship.fuel,
    missiles: ship.missiles,
    droneParts: ship.droneParts,
    rep,
    flags: [],
    counters: {},
    mods: {},
    sector: 1,
    sectorType: '',
    sectorName: '',
    map: { beacons: [], start: 0, exit: 0, front: 0, frontStep: 0.1 },
    at: 0,
    pending: null,
    log: [],
    stats: { jumps: 0, kills: 0, fights: 0, scrap: 0, beacons: 0, crewLost: 0, started: 0 },
    seen: [],
    sysDamage: {},
    codex: [],
    meta: [],
    ended: null,
  };
  // Spliced crew roll their grafts.
  for (const c of run.crew) if (c.species === 'spliced') c.graft = rng.pick(['lifesteal', 'vacuumHeal', 'radiationFed', 'fireBorn', 'telepathic', 'healAura', 'lockdown'] as const);
  run.rngState = Math.floor(rng.next() * 4294967296) || 1;
  enterSector(run, camp?.sectors[0]?.types[0] ?? 'consilium_rim', meta);
  return run;
}

function enterSector(run: RunState, type: string, meta: ReadonlySet<string>): void {
  const rng = rngFor(run);
  const plan = campaignOf(run)?.sectors[run.sector - 1];
  run.sectorType = SECTOR_TYPES[type] ? type : 'consilium_rim';
  run.sectorName = plan?.name ?? SECTOR_TYPES[run.sectorType].name;
  run.map = generateSector(run, rng, run.sectorType, meta);
  run.at = run.map.start;
  run.pending = null;
  run.sysDamage = {};
  if (run.sector >= 3 && !run.meta.includes('reached.s3')) run.meta.push('reached.s3');
  if (run.sector >= 5 && !run.meta.includes('reached.s5')) run.meta.push('reached.s5');
  if (run.sector >= 7 && !run.meta.includes('reached.s7')) run.meta.push('reached.s7');
  run.log.push(`Sector ${run.sector}: ${run.sectorName}.`);
  save(run, rng);
}

export const beaconAt = (run: RunState, id = run.at): Beacon => run.map.beacons[id];

export function canJump(run: RunState, to: number): string | null {
  if (run.pending) return 'Resolve the current situation first.';
  const here = beaconAt(run);
  if (!here.links.includes(to)) return 'Out of range.';
  if (run.fuel <= 0) return 'No fuel.';
  return null;
}

/** Jump to a neighbouring beacon. Returns arrival messages (e.g. fabricator output). */
export function jump(run: RunState, to: number, meta: ReadonlySet<string>): string[] {
  const err = canJump(run, to);
  if (err) return [err];
  const rng = rngFor(run);
  const notes: string[] = [];
  run.fuel--;
  run.at = to;
  run.stats.jumps++;
  run.stats.beacons++;
  const mods = effectiveMods(run);
  if ((mods.fuelRegenJump ?? 0) > 0 && rng.chance(mods.fuelRegenJump ?? 0)) {
    run.fuel++;
    notes.push('+1 fuel (scoop)');
  }
  if ((mods.hullRegenJump ?? 0) > 0 && run.hull < run.maxHull) {
    run.hull = Math.min(run.maxHull, run.hull + (mods.hullRegenJump ?? 0));
    notes.push(`+${mods.hullRegenJump} hull (self-repair)`);
  }
  const fab = run.systems.fabricator ?? 0;
  if (fab > 0) {
    if (fab >= 3 || rng.chance(0.5)) {
      run.missiles++;
      notes.push('+1 missile (fabricator)');
    }
    if (fab >= 2 && rng.chance(0.5)) {
      run.droneParts++;
      notes.push('+1 drone part (fabricator)');
    }
  }
  const heal = (run.systems.medbay ?? 0) > 0 || (run.systems.clonebay ?? 0) > 0;
  for (const c of run.crew) c.hp = Math.min(SPECIES[c.species].hp, heal ? SPECIES[c.species].hp : c.hp + 20);
  const dark = advanceFront(run.map);
  if (dark.some((b) => b.id === to)) notes.push('The Collapse has reached this beacon.');
  const b = beaconAt(run);
  arrive(run, b, rng, meta);
  save(run, rng);
  return notes;
}

function arrive(run: RunState, b: Beacon, rng: Rng, meta: ReadonlySet<string>): void {
  const first = !b.visited;
  b.visited = true;
  const camp = campaignOf(run);
  // Finale.
  if (b.kind === 'boss' && run.sector >= 8) {
    startFinale(run, rng, meta);
    return;
  }
  // Story beat (once).
  if (b.beat && first) {
    const ev = EVENTS[b.beat];
    if (ev) {
      setEvent(run, ev, rng);
      return;
    }
  }
  if (b.dark) {
    setEvent(run, pickPool(run, rng, b, 'dark', meta) ?? DEFAULT_DARK, rng, b.hazard ?? 'gatebreach');
    return;
  }
  if (b.kind === 'store' && (first || b.store)) {
    const refuse = storeRefuses(run, b.faction);
    if (refuse) {
      setEvent(run, { id: 'sys.store_refuses', title: 'Closed Doors', text: refuse }, rng);
      return;
    }
    b.store = b.store ?? generateStore(run, rng, b.faction);
    run.pending = { kind: 'store' };
    return;
  }
  if (!first) {
    run.pending = null;
    return;
  }
  // Reputation and hunters override hostility.
  const rules = camp?.rules;
  let faction = b.faction;
  let hostile = b.hostile;
  if ((run.rep[faction] ?? 0) <= -5 || FACTIONS[faction].alwaysHostile) hostile = b.kind === 'event' ? true : hostile;
  if (rules?.hunters && b.kind === 'event' && rng.chance(hostile ? 0.4 : 0.15)) {
    faction = rules.hunters;
    hostile = true;
  }
  const kind = b.kind === 'distress' ? 'distress' : b.kind === 'hazard' ? 'hazard' : 'event';
  const ev = pickPool(run, rng, { ...b, faction, hostile }, kind, meta) ?? (hostile ? DEFAULT_HOSTILE : kind === 'hazard' ? DEFAULT_HAZARD : DEFAULT_QUIET);
  setEvent(run, ev, rng, b.hazard, faction);
}

function setEvent(run: RunState, ev: EventDef, rng: Rng, hazard?: Beacon['hazard'], faction?: FactionId): void {
  const tokens = makeTokens(run, rng);
  if (faction) tokens.faction = FACTIONS[faction].short;
  if (hazard) tokens.hazard = hazard;
  run.pending = { kind: 'event', event: ev, tokens };
}

function pickPool(run: RunState, rng: Rng, b: Pick<Beacon, 'faction' | 'hostile'>, kind: 'event' | 'distress' | 'hazard' | 'dark', meta: ReadonlySet<string>): EventDef | null {
  const seen = new Set(run.seen);
  const ok = (e: EventDef) => {
    const p = e.pool!;
    if ((p.kind ?? 'event') !== kind) return false;
    if (p.once && seen.has(e.id)) return false;
    if (p.factions && !p.factions.includes(b.faction)) return false;
    if (p.sectors && !p.sectors.includes(run.sectorType)) return false;
    if (p.minSector && run.sector < p.minSector) return false;
    if (p.maxSector && run.sector > p.maxSector) return false;
    if (!checkCond(run, p.req, meta)) return false;
    return true;
  };
  let pool = POOL_EVENTS.filter(ok);
  if (kind === 'event') {
    const want = pool.filter((e) => !!e.pool!.hostile === b.hostile);
    if (want.length) pool = want;
  }
  // Prefer faction-specific events at faction beacons.
  const specific = pool.filter((e) => e.pool!.factions?.includes(b.faction));
  const final = specific.length && rng.chance(0.75) ? specific : pool;
  const pick = rng.weighted(final, (e) => (e.pool!.weight ?? 1) * (seen.has(e.id) ? 0.25 : 1));
  if (pick) run.seen.push(pick.id);
  return pick ?? null;
}

function startFinale(run: RunState, rng: Rng, meta: ReadonlySet<string>): void {
  const camp = campaignOf(run);
  if (camp?.finale.preEvent && EVENTS[camp.finale.preEvent] && !run.flags.includes('run.finale_pre')) {
    run.flags.push('run.finale_pre');
    const tokens = makeTokens(run, rng);
    run.pending = { kind: 'event', event: EVENTS[camp.finale.preEvent], tokens, finale: true };
    return;
  }
  run.pending = bossPending(run, meta);
}

function bossPending(run: RunState, meta: ReadonlySet<string>): Pending {
  const camp = campaignOf(run);
  const pick = camp?.finale.bosses.find((b) => checkCond(run, b.req, meta)) ?? camp?.finale.bosses[camp.finale.bosses.length - 1];
  return { kind: 'combat', spec: { boss: pick?.boss ?? 'throne_of_ash' }, then: { tokens: { ship: run.shipName } }, finale: true };
}

export function finaleIntro(run: RunState, meta: ReadonlySet<string>): string {
  const camp = campaignOf(run);
  const pick = camp?.finale.bosses.find((b) => checkCond(run, b.req, meta));
  return pick?.intro ?? '';
}

/** The player picked a choice in the pending event. */
export function choose(run: RunState, index: number, meta: ReadonlySet<string>, onMeta?: (f: string) => void): StepResult {
  const p = run.pending;
  if (!p || p.kind !== 'event') return { text: '', changes: [] };
  const rng = rngFor(run);
  const ev = p.event;
  let outcome: Outcome | undefined;
  if (!ev.choices?.length) outcome = ev.then;
  else {
    const ch = ev.choices[index];
    if (!ch || !checkCond(run, ch.req, meta)) return { text: '', changes: [] };
    outcome = ch.then ?? (ch.random?.length ? rng.weighted(ch.random, (o) => o.weight ?? 1) : undefined);
  }
  const res = runOutcome(run, outcome, p.tokens, rng, meta, { finale: !!p.finale, onMeta, hazard: ev.hazard ?? (p.tokens.hazard as Beacon['hazard']) ?? null });
  save(run, rng);
  return res;
}

function runOutcome(run: RunState, o: Outcome | undefined, tokens: Record<string, string>, rng: Rng, meta: ReadonlySet<string>, ctx: { finale?: boolean; onMeta?: (f: string) => void; hazard?: Beacon['hazard'] }): StepResult {
  const text = o?.text ? renderText(o.text, run, tokens) : '';
  const changes = applyEffects(run, o?.effects, rng, { onMeta: ctx.onMeta });
  run.pending = null;
  if (!o) {
    if (ctx.finale) run.pending = bossPending(run, meta);
    return { text, changes };
  }
  if (o.end) {
    finishRun(run, o.end, meta, ctx.onMeta);
    return { text, changes };
  }
  if (o.fight) {
    const spec = ctx.hazard && !o.fight.hazard ? { ...o.fight, hazard: ctx.hazard } : o.fight;
    const bossFight = !!ctx.finale && !!o.fight.boss;
    run.pending = { kind: 'combat', spec, then: { win: o.win, surrender: o.surrender, fled: o.fled, tokens, finale: !!ctx.finale && !bossFight }, finale: bossFight };
    return { text, changes };
  }
  if (o.next) {
    const ev = typeof o.next === 'string' ? EVENTS[o.next] : o.next;
    if (ev) run.pending = { kind: 'event', event: ctx.hazard && !ev.hazard ? { ...ev, hazard: ctx.hazard } : ev, tokens, finale: ctx.finale };
    return { text, changes };
  }
  if (o.choices?.length) {
    run.pending = { kind: 'event', event: { id: `inline.${rng.int(0, 1e9)}`, text: o.text ?? '', choices: o.choices, hazard: ctx.hazard ?? undefined }, tokens, finale: ctx.finale };
    return { text, changes, inline: true };
  }
  if (o.store) {
    const b = beaconAt(run);
    const fac = typeof o.store === 'object' && o.store.faction ? o.store.faction : b.faction;
    b.store = b.store ?? generateStore(run, rng, fac);
    run.pending = { kind: 'store' };
    return { text, changes };
  }
  if (ctx.finale) run.pending = bossPending(run, meta);
  return { text, changes };
}

// ── combat ──

export interface FightSetup {
  build: EnemyBuild;
  hazard: Beacon['hazard'];
  finale: boolean;
  seed: number;
}

export function fightSetup(run: RunState): FightSetup | null {
  const p = run.pending;
  if (!p || p.kind !== 'combat') return null;
  const rng = rngFor(run);
  const b = beaconAt(run);
  const build = enemySpec(run, p.spec, rng, b.faction);
  const seed = Math.floor(rng.next() * 1e9);
  // Don't advance the stored RNG: a reload mid-fight rebuilds the same fight.
  return { build, hazard: p.spec.hazard ?? b.hazard ?? null, finale: !!p.finale, seed };
}

/** Write the battle back into the voyage and resolve what follows. */
export function finishCombat(run: RunState, c: Combat, setup: FightSetup, meta: ReadonlySet<string>, onMeta?: (f: string) => void): StepResult {
  const p = run.pending;
  if (!p || p.kind !== 'combat') return { text: '', changes: [] };
  const rng = rngFor(run);
  const result = c.result as CombatResult;
  const me = c.ships[0];
  run.stats.fights++;
  run.hull = Math.max(0, me.hull);
  run.missiles = Math.max(0, me.missiles);
  run.droneParts = Math.max(0, me.parts);
  // Crew.
  const lost: string[] = [];
  const alive = new Map(c.crew.filter((x) => x.side === 0 && !x.drone).map((x) => [x.id, x]));
  run.crew = run.crew.filter((cs) => {
    const cr = alive.get(cs.id);
    if (!cr) return true;
    const clone = (run.systems.clonebay ?? 0) > 0 && cr.dead;
    if (cr.dead && !clone) {
      lost.push(`${cs.name} (${SPECIES[cs.species].name}) was killed`);
      run.stats.crewLost++;
      if (!run.flags.includes('run.crew_died')) run.flags.push('run.crew_died');
      return false;
    }
    cs.hp = cr.dead ? SPECIES[cs.species].hp : Math.max(1, cr.hp);
    cs.xp = cr.xp;
    cs.kills += cr.kills;
    cs.revived = cr.revived;
    return true;
  });
  // Mind-controlled enemies don't follow you home. Systems are repaired between fights.
  run.sysDamage = {};
  if (result === 'lost' || run.crew.length === 0 || run.hull <= 0) {
    run.ended = { ending: 'destroyed', victory: false, title: run.hull <= 0 ? 'Destroyed' : 'Crew Lost' };
    run.pending = { kind: 'gameOver', reason: run.hull <= 0 ? `${run.shipName} was destroyed.` : 'Your crew is gone.' };
    save(run, rng);
    return { text: '', changes: lost };
  }
  const then = p.then;
  run.pending = null;
  let res: StepResult;
  if (result === 'destroyed' || result === 'crewKilled') {
    run.stats.kills++;
    if (setup.finale) {
      const changes = [...lost, ...applyEffects(run, then.win?.effects, rng, { onMeta })];
      if (then.win?.end) {
        finishRun(run, then.win.end, meta, onMeta);
        return { text: then.win.text ? renderText(then.win.text, run, then.tokens) : '', changes };
      }
      const ending = chooseEnding(run, meta);
      finishRun(run, ending, meta, onMeta);
      return { text: '', changes };
    }
    const loot = salvage(run, rng, { crewKilled: result === 'crewKilled', strength: p.spec.strength ?? 0, faction: setup.build.faction, boss: !!p.spec.boss });
    res = runOutcome(run, then.win, then.tokens, rng, meta, { onMeta, finale: then.finale });
    res.changes = [...lost, ...loot, ...res.changes];
    if (!res.text) res.text = result === 'crewKilled' ? 'The enemy crew is dead. You strip their silent ship for parts.' : 'The enemy ship breaks apart. You sweep the debris for salvage.';
  } else if (result === 'surrendered') {
    if (!run.flags.includes('run.surrendered')) run.flags.push('run.surrendered');
    if (then.surrender) res = runOutcome(run, then.surrender, then.tokens, rng, meta, { onMeta, finale: then.finale });
    else {
      res = { text: 'They power down their weapons and transfer what they can spare.', changes: salvage(run, rng, { crewKilled: false, strength: (p.spec.strength ?? 0) - 1, faction: setup.build.faction }) };
    }
    res.changes = [...lost, ...res.changes];
  } else {
    if (result === 'playerFled' && !run.flags.includes('run.fled')) run.flags.push('run.fled');
    res = runOutcome(run, then.fled, then.tokens, rng, meta, { onMeta, finale: then.finale });
    res.changes = [...lost, ...res.changes];
    if (!res.text) res.text = result === 'playerFled' ? 'You jump away before they can finish what they started.' : 'Their FTL flares and they are gone.';
  }
  if (then.finale && !run.pending && !run.ended) run.pending = bossPending(run, meta);
  save(run, rng);
  return res;
}

/** Surrender offer from the enemy: what are they offering? */
export function surrenderOffer(run: RunState): string {
  const p = run.pending;
  if (p?.kind === 'combat' && p.then.surrender?.text) return 'They offer terms.';
  return 'They offer scrap and supplies if you hold your fire.';
}

// ── sectors & endings ──

export function exitOptions(run: RunState): string[] {
  const camp = campaignOf(run);
  const next = camp?.sectors[run.sector];
  return next?.types ?? ['consilium_rim'];
}

export function canLeaveSector(run: RunState): boolean {
  return run.at === run.map.exit && !run.pending && run.sector < 8;
}

export function nextSector(run: RunState, type: string, meta: ReadonlySet<string>): void {
  run.sector++;
  enterSector(run, type, meta);
}

function chooseEnding(run: RunState, meta: ReadonlySet<string>): string {
  const camp = campaignOf(run);
  const e = camp?.endings.find((x) => checkCond(run, x.req, meta)) ?? camp?.endings[camp.endings.length - 1];
  return e?.id ?? 'victory';
}

function finishRun(run: RunState, ending: string, _meta: ReadonlySet<string>, onMeta?: (f: string) => void): void {
  const camp = campaignOf(run);
  const e = camp?.endings.find((x) => x.id === ending);
  run.ended = { ending, victory: true, title: e?.title ?? 'Voyage Complete' };
  const add = (m: string) => {
    if (!run.meta.includes(m)) run.meta.push(m);
    onMeta?.(m);
  };
  add('won.any');
  add(`won.${run.campaignId}`);
  add(`ending.${run.campaignId}.${ending}`);
  for (const m of e?.meta ?? []) add(m);
  run.pending = { kind: 'ending', ending };
}

/** Out of fuel: signal for help. */
export function distressSignal(run: RunState, meta: ReadonlySet<string>): void {
  if (run.pending || run.fuel > 0) return;
  const rng = rngFor(run);
  const b = beaconAt(run);
  setEvent(run, pickPool(run, rng, b, 'distress', meta) ?? DEFAULT_STRANDED, rng);
  save(run, rng);
}

// ── built-in fallbacks ──

const DEFAULT_QUIET: EventDef = {
  id: 'sys.quiet',
  title: 'Quiet Beacon',
  text: 'The beacon hums to itself. Nothing on sensors but the slow glitter of distant stars and, far behind you, the bruise-coloured shimmer of the Collapse.',
};

const DEFAULT_HOSTILE: EventDef = {
  id: 'sys.hostile',
  title: 'Contact',
  text: 'A {faction} warship drops out of FTL on an intercept vector. Their hail is short and not friendly.',
  choices: [{ text: 'Battle stations.', then: { fight: { surrender: true } } }],
};

const DEFAULT_HAZARD: EventDef = {
  id: 'sys.hazard',
  title: 'Hazardous Space',
  text: 'Sensors scream about the local conditions. It would be a terrible place for a fight.',
  choices: [
    { text: 'Move on carefully.', then: { text: 'You thread through without incident.' } },
    { text: 'Scavenge the area.', random: [{ weight: 2, text: 'You find drifting salvage.', effects: { loot: 'low' } }, { weight: 1, text: 'Something else was scavenging here too.', fight: { strength: 0, surrender: true } }] },
  ],
};

const DEFAULT_DARK: EventDef = {
  id: 'sys.dark',
  title: 'Dark Beacon',
  text: 'The Gate that fed this beacon has failed. Navigation buoys blink out one by one. Something on the edge of sensors is moving toward you, and its light is wrong.',
  hazard: 'gatebreach',
  choices: [{ text: 'Brace for contact.', then: { fight: { faction: 'outerlight', strength: 1 } } }],
};

const DEFAULT_STRANDED: EventDef = {
  id: 'sys.stranded',
  title: 'Stranded',
  text: 'Your fuel cells read empty. You broadcast a distress call and wait.',
  choices: [
    {
      text: 'Wait.',
      random: [
        { weight: 3, text: 'A trader answers and sells you fuel at a painful markup.', effects: { fuel: 3, scrap: -15 } },
        { weight: 2, text: 'Raiders answer instead.', fight: { strength: 0, surrender: true }, win: { effects: { fuel: 2 } } },
        { weight: 1, text: 'A Drift ark drifts past and shares what it can, asking nothing.', effects: { fuel: 4, rep: { drift: 1 } } },
      ],
    },
  ],
};
