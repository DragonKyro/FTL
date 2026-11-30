// The save document: meta progression (unlocks, wins, endings, codex),
// settings, history and the voyage in progress. localStorage is the source of
// truth; src/net/cloud.ts mirrors it to Firestore when signed in.

import { create } from 'zustand';
import { SHIPS } from '@/game/data';
import type { RunState } from '@/game/run/state';
import type { ShipDef } from '@/game/types';
import { readJson, writeJson } from './storage';

export const SAVE_VERSION = 1;

export interface HistoryEntry {
  ship: string;
  campaign: string;
  ending: string;
  title: string;
  victory: boolean;
  sector: number;
  at: number;
}

export interface SaveDoc {
  version: number;
  updatedAt: number;
  meta: string[];
  codex: string[];
  wins: string[];
  stats: { voyages: number; victories: number; defeats: number; jumps: number; kills: number; scrap: number };
  history: HistoryEntry[];
  run: RunState | null;
  settings: { unlockAll: boolean; seenTutorial: boolean; speed: number };
}

const KEY = 'save';

export function emptyDoc(): SaveDoc {
  return {
    version: SAVE_VERSION,
    updatedAt: 0,
    meta: [],
    codex: [],
    wins: [],
    stats: { voyages: 0, victories: 0, defeats: 0, jumps: 0, kills: 0, scrap: 0 },
    history: [],
    run: null,
    settings: { unlockAll: false, seenTutorial: false, speed: 1 },
  };
}

export function normalize(raw: unknown): SaveDoc {
  const d = emptyDoc();
  if (!raw || typeof raw !== 'object') return d;
  const r = raw as Partial<SaveDoc>;
  return {
    version: SAVE_VERSION,
    updatedAt: typeof r.updatedAt === 'number' ? r.updatedAt : 0,
    meta: Array.isArray(r.meta) ? r.meta.filter((x) => typeof x === 'string') : [],
    codex: Array.isArray(r.codex) ? r.codex.filter((x) => typeof x === 'string') : [],
    wins: Array.isArray(r.wins) ? r.wins.filter((x) => typeof x === 'string') : [],
    stats: { ...d.stats, ...(r.stats ?? {}) },
    history: Array.isArray(r.history) ? r.history.slice(-60) : [],
    run: r.run && typeof r.run === 'object' && (r.run as RunState).version ? (r.run as RunState) : null,
    settings: { ...d.settings, ...(r.settings ?? {}) },
  };
}

type Listener = (doc: SaveDoc, touched: boolean) => void;
const listeners: Listener[] = [];
export const onSaveChange = (l: Listener) => {
  listeners.push(l);
};

interface SaveState {
  doc: SaveDoc;
}
export const useSave = create<SaveState>(() => ({ doc: normalize(readJson(KEY, null)) }));

export const getSaveDoc = () => useSave.getState().doc;

function commit(doc: SaveDoc, touched = true): void {
  if (touched) doc.updatedAt = Date.now();
  writeJson(KEY, doc);
  useSave.setState({ doc: { ...doc } });
  for (const l of listeners) l(doc, touched);
}

export function importSaveDoc(raw: unknown): void {
  commit(normalize(raw), false);
}

export function hasProgress(d: SaveDoc): boolean {
  return d.stats.voyages > 0 || !!d.run || d.meta.length > 0;
}

export function summarize(d: SaveDoc) {
  return { voyages: d.stats.voyages, victories: d.stats.victories, campaigns: d.wins.length, inProgress: d.run ? `${SHIPS[d.run.shipId]?.name ?? d.run.shipId}, sector ${d.run.sector}` : null, updatedAt: d.updatedAt };
}

/** Meta flags as a set, including derived ones (wins:2 etc). */
export function metaSet(d = getSaveDoc()): Set<string> {
  const s = new Set(d.meta);
  if (d.wins.length >= 2) s.add('wins:2');
  if (d.wins.length >= 1) s.add('won.any');
  return s;
}

export function shipUnlocked(ship: ShipDef, d = getSaveDoc()): boolean {
  if (!ship.unlock || d.settings.unlockAll) return true;
  return metaSet(d).has(ship.unlock.meta);
}

/** Persist the voyage (and merge any meta/codex it earned). */
export function saveRun(run: RunState | null): void {
  const d = getSaveDoc();
  if (run) {
    for (const m of run.meta) if (!d.meta.includes(m)) d.meta.push(m);
    for (const k of run.codex) if (!d.codex.includes(k)) d.codex.push(k);
    for (const c of run.crew) if (!d.codex.includes(c.species)) d.codex.push(c.species);
    for (const b of run.map.beacons) if (b.visited && !d.codex.includes(b.faction)) d.codex.push(b.faction);
  }
  d.run = run ? (JSON.parse(JSON.stringify(run)) as RunState) : null;
  commit(d);
}

export function startVoyage(run: RunState): void {
  const d = getSaveDoc();
  d.stats.voyages++;
  saveRun(run);
}

/** Close out a finished voyage. */
export function endVoyage(run: RunState): void {
  const d = getSaveDoc();
  for (const m of run.meta) if (!d.meta.includes(m)) d.meta.push(m);
  for (const k of run.codex) if (!d.codex.includes(k)) d.codex.push(k);
  const victory = !!run.ended?.victory;
  if (victory) {
    d.stats.victories++;
    if (!d.wins.includes(run.campaignId)) d.wins.push(run.campaignId);
  } else d.stats.defeats++;
  d.stats.jumps += run.stats.jumps;
  d.stats.kills += run.stats.kills;
  d.stats.scrap += run.stats.scrap;
  d.history.push({ ship: run.shipId, campaign: run.campaignId, ending: run.ended?.ending ?? 'abandoned', title: run.ended?.title ?? 'Abandoned', victory, sector: run.sector, at: Date.now() });
  d.run = null;
  commit(d);
}

export function setSetting<K extends keyof SaveDoc['settings']>(k: K, v: SaveDoc['settings'][K]): void {
  const d = getSaveDoc();
  d.settings[k] = v;
  commit(d);
}

export function resetProgress(): void {
  commit(emptyDoc());
}
