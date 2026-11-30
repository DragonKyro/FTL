// The voyage: everything that persists between beacons. Serialisable (saved
// to localStorage and the cloud between jumps).

import type { AugmentId, BeaconKind, DroneId, EnemySpec, EventDef, FactionId, HazardId, Mods, Outcome, SkillId, SpeciesId, SystemId, TraitId, WeaponId } from '../types';

export interface CrewSave {
  id: number;
  name: string;
  species: SpeciesId;
  hp: number;
  xp: Record<SkillId, number>;
  graft?: TraitId;
  revived?: boolean;
  kills: number;
  /** Sector they joined in (0 = starting crew). */
  joined: number;
}

export interface Beacon {
  id: number;
  x: number; // 0..1 across the sector
  y: number; // 0..1
  kind: BeaconKind;
  faction: FactionId;
  /** Hostile roll result for event beacons. */
  hostile: boolean;
  hazard: HazardId | null;
  /** Campaign beat event id placed here. */
  beat: string | null;
  /** Title shown on the map for story beacons. */
  beatTitle?: string;
  /** Neighbour beacon ids. */
  links: number[];
  visited: boolean;
  /** Store inventory once generated. */
  store?: StoreStock;
  /** Swallowed by the Collapse. */
  dark: boolean;
  /** Revealed by scanners / reveal effects. */
  known: boolean;
}

export interface SectorMap {
  beacons: Beacon[];
  start: number;
  exit: number;
  /** Collapse front position 0..1 (beacons with x < front are dark). */
  front: number;
  /** Advance per jump. */
  frontStep: number;
}

export interface StoreItem {
  kind: 'weapon' | 'drone' | 'augment' | 'crew' | 'system' | 'fuel' | 'missiles' | 'droneParts' | 'repair';
  id: string;
  price: number;
  sold?: boolean;
  /** Bundles (fuel ×3 etc.). */
  qty?: number;
}

export interface StoreStock {
  faction: FactionId;
  items: StoreItem[];
}

/** What is happening at the current beacon (for resume after reload). */
export type Pending =
  | { kind: 'event'; event: EventDef; tokens: Record<string, string>; finale?: boolean }
  | { kind: 'combat'; spec: EnemySpec; then: PendingAfter; bossPhase?: number; finale?: boolean }
  | { kind: 'store' }
  | { kind: 'sectorChoice'; options: string[] }
  | { kind: 'ending'; ending: string }
  | { kind: 'gameOver'; reason: string }
  | null;

/** Outcomes waiting on a fight's result. */
export interface PendingAfter {
  win?: Outcome;
  surrender?: Outcome;
  fled?: Outcome;
  /** Token map of the event the fight came from. */
  tokens: Record<string, string>;
  /** The fight happened inside the finale: after it, go on to the boss. */
  finale?: boolean;
}

export interface RunStats {
  jumps: number;
  kills: number;
  fights: number;
  scrap: number;
  beacons: number;
  crewLost: number;
  started: number;
}

export interface RunState {
  version: number;
  seed: number;
  /** RNG state advanced at every beacon so reloads stay deterministic. */
  rngState: number;
  shipId: string;
  campaignId: string;
  shipName: string;
  hull: number;
  maxHull: number;
  reactor: number;
  /** Installed system levels. */
  systems: Partial<Record<SystemId, number>>;
  /** System per room index (layout rooms; null = empty slot). */
  roomSys: Array<SystemId | null>;
  weapons: Array<WeaponId | null>;
  drones: Array<DroneId | null>;
  augments: AugmentId[];
  /** Unequipped items: 'w:<id>' / 'd:<id>'. */
  cargo: string[];
  crew: CrewSave[];
  nextCrewId: number;
  scrap: number;
  fuel: number;
  missiles: number;
  droneParts: number;
  rep: Partial<Record<FactionId, number>>;
  flags: string[];
  counters: Record<string, number>;
  mods: Mods;
  sector: number; // 1..8
  sectorType: string;
  sectorName: string;
  map: SectorMap;
  at: number; // current beacon id
  pending: Pending;
  log: string[];
  stats: RunStats;
  /** Pool events already seen (once). */
  seen: string[];
  /** Persisting system damage (bars) after a fight. */
  sysDamage: Partial<Record<SystemId, number>>;
  /** Codex keys unlocked this run (merged into the save doc). */
  codex: string[];
  /** Meta flags earned this run (merged into the save doc). */
  meta: string[];
  ended: null | { ending: string; victory: boolean; title: string };
}

export const RUN_VERSION = 1;
