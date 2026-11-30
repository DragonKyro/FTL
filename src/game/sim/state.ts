// Runtime shapes for one battle. A Combat holds two ships (side 0 = player,
// side 1 = enemy), every crew member, projectile, beam and drone in flight,
// plus visual effects and an event queue the UI/audio drain each frame.

import type { Rng } from '../rng';
import type { BossDef, HazardId, Mods, SkillId, SpeciesId, SystemId, TraitId, WeaponDef, DroneDef } from '../types';
import type { DoorGeom } from './layoutGeom';

export type Side = 0 | 1;

export interface RoomRt {
  idx: number;
  x: number;
  y: number;
  w: number;
  h: number;
  sys: SystemId | null;
  /** Oxygen 0..100. */
  o2: number;
  /** Per-tile fire intensity 0..100 (index = (ty - y) * w + (tx - x)). */
  fire: number[];
  /** Per-tile breach patch remaining 0..100 (0 = no breach). */
  breach: number[];
  /** Radiation: seconds remaining and crew dps. */
  radT: number;
  radDps: number;
  /** Spore cloud seconds remaining. */
  sporeT: number;
  /** Ferran lockdown seconds remaining. */
  lockT: number;
  /** Resonance stacks from harmonic weapons (by attacker), and decay timer. */
  reso: number;
  resoT: number;
  /** Station tile for manning (local tile index) or −1. */
  station: number;
}

export interface DoorRt extends DoorGeom {
  idx: number;
  open: boolean;
  /** Player-forced state: true = held closed. */
  locked: boolean;
  hp: number;
  /** Animation 0 (closed) .. 1 (open). */
  anim: number;
  /** Seconds a door stays open after someone walks through. */
  passT: number;
}

export interface SysRt {
  id: SystemId;
  room: number;
  level: number;
  /** Broken bars. */
  damage: number;
  /** Bars allocated (main systems). */
  power: number;
  /** Ion points; each locks a bar and decays over time. */
  ion: number;
  ionT: number;
  /** Cryo: seconds of half speed. */
  cryoT: number;
  /** Hacking pulse: seconds disabled. */
  hackT: number;
  /** Repair progress toward the next bar (0..1). */
  repair: number;
  /** Fire damage accumulator. */
  burn: number;
}

export interface WeaponRt {
  def: WeaponDef;
  slot: number;
  powered: boolean;
  charge: number; // seconds charged
  /** Stored charges (charge weapons). */
  stored: number;
  /** Chain stacks. */
  chain: number;
  target: number | null; // room idx on the other ship
  /** Beam aim: start/end tile on the target ship. */
  beamFrom: [number, number] | null;
  beamTo: [number, number] | null;
  auto: boolean;
  /** Last target room (for harmonic/resonance). */
  lastRoom: number;
  /** Recoil anim 0..1. */
  recoil: number;
}

export interface DroneRt {
  def: DroneDef;
  slot: number;
  powered: boolean;
  deployed: boolean;
  /** Combat drones: orbit angle; defense: cooldown. */
  angle: number;
  cd: number;
  hp: number;
  /** For crew-like drones: the crew id they walk as. */
  unit: number | null;
  /** One-shot used (hull repair). */
  spent: boolean;
}

export type CrewTask = 'idle' | 'walk' | 'man' | 'repair' | 'fire' | 'breach' | 'fight' | 'heal';

export interface CrewRt {
  id: number;
  name: string;
  species: SpeciesId;
  /** Owner side (whose crew). */
  side: Side;
  /** Ship they are standing on. */
  on: Side;
  x: number;
  y: number;
  path: Array<[number, number]>;
  /** Destination room the player ordered. */
  goal: number | null;
  room: number;
  hp: number;
  maxHp: number;
  xp: Record<SkillId, number>;
  task: CrewTask;
  /** Animation clock and facing. */
  anim: number;
  face: 1 | -1;
  stunT: number;
  /** Mind-controlled for this long (fights for the other side). */
  mcT: number;
  atkCd: number;
  dead: boolean;
  /** Seconds until cloned (clone vat). */
  cloneT: number;
  /** Trait borrowed by Spliced. */
  graft?: TraitId;
  /** Drone units are crew-like walkers. */
  drone?: 'antiboard' | 'repair' | 'boarder' | 'firefighter';
  /** Loam regrowth used. */
  revived?: boolean;
  /** Rooms this crew has mapped (Drevant slowStart): room idx → seconds spent. */
  mapped?: Record<number, number>;
  /** Unruly: seconds of ignoring orders. */
  feralT: number;
  /** Lockdown cooldown (Ferran). */
  lockCd: number;
  kills: number;
  selected?: boolean;
  /** Recently hit flash. */
  hurtT: number;
}

export interface ShipRt {
  side: Side;
  name: string;
  faction: string;
  style: string;
  paint: { hull: string; panel: string; trim: string; glow: string };
  rooms: RoomRt[];
  doors: DoorRt[];
  /** tile key → room idx */
  owner: Map<string, number>;
  hull: number;
  maxHull: number;
  reactor: number;
  systems: Partial<Record<SystemId, SysRt>>;
  weapons: WeaponRt[];
  drones: DroneRt[];
  shields: { layers: number; charge: number };
  ward: number;
  wardMax: number;
  wardCharge: number;
  /** Bulwark drone layer (extra shield bubble). */
  bonusLayer: number;
  mods: Mods;
  augments: string[];
  auto: boolean;
  /** FTL drive 0..1. */
  ftl: number;
  fleeing: boolean;
  /** Timers for activated systems. */
  cloakT: number;
  cloakCd: number;
  batteryT: number;
  batteryCd: number;
  echoT: number;
  echoCd: number;
  siphonCd: number;
  /** Bars this ship has lost to siphons, with seconds remaining. */
  drained: Array<{ t: number }>;
  /** Bars this ship gained from siphoning. */
  siphoned: Array<{ t: number }>;
  gravT: number;
  gravPen: number;
  teleCd: number;
  mcCd: number;
  hackCd: number;
  /** Spike attached to the other ship's room (hacking). */
  spike: { room: number; t: number } | null;
  /** Hull weave repairs done this fight. */
  weaveDone: number;
  weaveT: number;
  /** Artillery charge (s). */
  artCharge: number;
  artTarget: number | null;
  /** Phase dodges remaining this fight. */
  phaseLeft: number;
  /** Damage flash. */
  shake: number;
  /** Boss info. */
  boss: { def: BossDef; phase: number } | null;
  destroyed: boolean;
  /** Explosion sequence timer after destruction. */
  dying: number;
  /** Surrender offered already. */
  surrendered: boolean;
  /** Visual: shield hit flash and ward flash. */
  shieldFlash: number;
  /** Ammunition carried into this fight. */
  missiles: number;
  parts: number;
  /** Foresight evasion burst (Whisperborn). */
  foreT: number;
  /** Boss special timers. */
  specialT: number;
  reinforced: number;
}

export type ProjKind = 'laser' | 'ion' | 'missile' | 'bomb' | 'flak' | 'kinetic' | 'drone' | 'asteroid';

export interface Projectile {
  id: number;
  from: Side;
  to: Side;
  weapon: WeaponDef;
  room: number;
  /** Target tile for flak/asteroid spread. */
  tx: number;
  ty: number;
  t: number;
  /** Progress per second. */
  speed: number;
  /** Visual lane offset. */
  lane: number;
  /** Source position hint for the renderer (weapon slot or drone). */
  srcSlot: number;
  /** Already resolved evasion: will miss. */
  miss: boolean;
  dead: boolean;
  /** Volley id (hull bonus applies once per volley). */
  volley: number;
  /** Set when intercepted by a defense drone. */
  shot?: boolean;
}

export interface Beam {
  id: number;
  from: Side;
  to: Side;
  weapon: WeaponDef;
  x0: number;
  y0: number;
  x1: number;
  y1: number;
  t: number; // 0..1 sweep progress
  duration: number;
  hitRooms: Set<number>;
  /** Blocked fully by shields (draw stopping at the bubble). */
  blocked: boolean;
  dmg: number;
  volley: number;
  lance: boolean;
}

export type FxKind = 'boom' | 'spark' | 'shieldHit' | 'miss' | 'text' | 'smoke' | 'debris' | 'teleport' | 'heal' | 'ion' | 'flash' | 'warn' | 'phase' | 'intercept';

export interface Fx {
  kind: FxKind;
  side: Side;
  /** Tile coords on that ship (x, y), or for 'shieldHit' an angle. */
  x: number;
  y: number;
  t: number;
  life: number;
  text?: string;
  color?: string;
  size?: number;
  vx?: number;
  vy?: number;
}

export type CombatEvent =
  | { kind: 'sfx'; id: string; side?: Side }
  | { kind: 'hit'; side: Side; dmg: number }
  | { kind: 'crewDied'; side: Side; name: string; species: SpeciesId }
  | { kind: 'surrender'; }
  | { kind: 'phase'; banner: string; taunt?: string }
  | { kind: 'warn'; text: string }
  | { kind: 'log'; text: string }
  | { kind: 'end'; result: CombatResult };

export type CombatResult = 'destroyed' | 'crewKilled' | 'enemyFled' | 'playerFled' | 'surrendered' | 'lost';

export interface Combat {
  t: number;
  rng: Rng;
  ships: [ShipRt, ShipRt];
  crew: CrewRt[];
  projectiles: Projectile[];
  beams: Beam[];
  fx: Fx[];
  events: CombatEvent[];
  hazard: HazardId | null;
  hazardT: number;
  nextId: number;
  volley: number;
  result: CombatResult | null;
  /** Enemy may offer surrender / flee. */
  canSurrender: boolean;
  canFlee: boolean;
  /** Surrender offer pending player decision (sim pauses). */
  surrenderPending: boolean;
  /** Foresight warnings: seconds until next enemy volley lands, for UI. */
  warnT: number;
  /** Visibility: can the player see inside the enemy ship / its weapon charge? */
  seeEnemy: boolean;
  seeCharge: boolean;
  /** Enemy AI scratch. */
  ai: { powerT: number; boardT: number; hackT: number; mcT: number; cloakT: number; fleeT: number; targetT: number };
}
