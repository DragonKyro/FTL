// Static content types for Helixfall. Everything the game knows about —
// species, systems/rooms, weapons, drones, augments, factions, sectors,
// ships, bosses, events and campaigns — is data typed against this file.
//
// Behaviour lives in src/game/sim (combat) and src/game/run (the voyage).
// Data lives in src/game/data. Story content (campaigns, event pools) lives in
// src/game/data/campaigns and src/game/data/events and is auto-registered.

// ───────────────────────────── identifiers ─────────────────────────────

export type FactionId =
  | 'consilium'
  | 'concordat'
  | 'verge'
  | 'blackvein'
  | 'choral'
  | 'unmade'
  | 'verdantis'
  | 'splice'
  | 'lattice'
  | 'mhirsa'
  | 'andrachen'
  | 'drift'
  | 'vellis'
  | 'lirath'
  | 'wardens'
  | 'outerlight'
  | 'independent';

export type SpeciesId =
  | 'sapien'
  | 'choir'
  | 'ferran'
  | 'mhirsa'
  | 'argonite'
  | 'yssari'
  | 'vor'
  | 'drevant'
  | 'halene'
  | 'karrukai'
  | 'loam'
  | 'vellisian'
  | 'lirathi'
  | 'hollow'
  | 'whisperborn'
  | 'spliced'
  | 'cindral'
  | 'ombrel'
  | 'sarn'
  | 'seren'
  | 'graven'
  // enemy-only
  | 'warden_construct'
  | 'hushed';

export type SkillId = 'piloting' | 'engines' | 'shields' | 'weapons' | 'repair' | 'combat';

export type SystemId =
  // main systems (draw reactor power)
  | 'shields'
  | 'engines'
  | 'oxygen'
  | 'weapons'
  | 'drones'
  | 'medbay'
  | 'clonebay'
  | 'teleporter'
  | 'cloaking'
  | 'hacking'
  | 'mindcontrol'
  | 'artillery'
  | 'echolens'
  | 'hullweave'
  | 'ward'
  | 'gravanchor'
  | 'siphon'
  | 'fabricator'
  | 'armory'
  // subsystems (no reactor power)
  | 'piloting'
  | 'sensors'
  | 'doors'
  | 'battery';

export type WeaponFamily =
  | 'pulse' // burst lasers
  | 'heavy' // heavy single-shot lasers
  | 'ion'
  | 'beam'
  | 'missile'
  | 'bomb'
  | 'flak'
  | 'kinetic' // railguns: pierce shields, slow
  | 'chain' // charge faster each volley
  | 'charge' // store multiple charges
  | 'cryo' // slows systems
  | 'radiation' // crew damage over time
  | 'grav' // evasion debuff, FTL tether
  | 'spore' // living hazard cloud in room
  | 'harmonic' // resonance: stacking damage on same room
  | 'siphon' // drains enemy power
  | 'phase' // chance to ignore shields
  | 'fire'
  | 'lance' // piercing line beam
  | 'swarm'; // many tiny projectiles

/** How a weapon delivers its payload. */
export type WeaponKind = 'projectile' | 'missile' | 'beam' | 'bomb' | 'flak' | 'lance';

export type DroneKind =
  | 'combat' // orbits the enemy, fires pulses/ions/beams
  | 'defense' // shoots incoming projectiles
  | 'antiboard' // walks your ship hunting boarders
  | 'boarder' // breaches the enemy hull and wrecks systems
  | 'repair' // walks your ship repairing systems
  | 'hullrepair' // one-shot: repairs hull
  | 'shield' // adds a temporary shield layer
  | 'decoy' // raises evasion
  | 'firefighter'; // walks your ship putting out fires and patching breaches

export type HazardId =
  | 'asteroids'
  | 'flare' // solar flare: fires
  | 'ionstorm' // halves reactor
  | 'nebula' // sensors offline, no flares
  | 'radiation' // crew damage; Vor thrive
  | 'gravwell' // evasion halved for both ships
  | 'echostorm' // random visions; Choir/Whisperborn bonus, others panic
  | 'gatebreach'; // Outerlight bleed: random system ionisation

export type BeaconKind = 'event' | 'store' | 'hazard' | 'distress' | 'story' | 'exit' | 'boss' | 'gate' | 'dark';

export type HullStyle =
  | 'courier'
  | 'cathedral'
  | 'brute'
  | 'garden'
  | 'patchwork'
  | 'blade'
  | 'ark'
  | 'regal'
  | 'lattice'
  | 'warden'
  | 'shrike'
  | 'veil'
  | 'cinder'
  | 'verge'
  | 'concordat'
  | 'consilium'
  | 'pirate'
  | 'andrachen'
  | 'mhirsa'
  | 'outerlight';

/** Numeric run/combat modifiers. Augments, campaign boons and ship traits add them. */
export type ModKey =
  | 'evasion' // +percentage points of evasion
  | 'shieldRecharge' // +% shield recharge speed
  | 'weaponCharge' // +% weapon charge speed
  | 'repairSpeed' // +% repair speed (crew)
  | 'scrapGain' // +% scrap from all sources
  | 'hullRegenJump' // hull repaired on each jump
  | 'fuelRegenJump' // chance (0–1) of +1 fuel on each jump
  | 'o2Regen' // +% oxygen refill
  | 'crewHeal' // +% medbay / clonebay healing
  | 'missileSave' // chance (0–1) a missile weapon fires without spending ammo
  | 'projectileSpeed' // +% projectile speed (harder to intercept)
  | 'fireChance' // +percentage points fire chance on hits
  | 'breachChance' // +percentage points breach chance on hits
  | 'shieldStart' // combat starts with shields fully charged (1 = yes)
  | 'preCharge' // weapons start each fight this fraction charged (0–1)
  | 'systemResist' // chance (0–1) a hit doesn't damage the system
  | 'ionResist' // chance (0–1) to shrug off an ion hit
  | 'reactor' // +reactor bars
  | 'storeDiscount' // +% discount in stores
  | 'jumpCharge' // +% FTL charge speed
  | 'boardDamage' // +% damage from your boarders
  | 'crewXp' // +% crew experience gain
  | 'doorHp' // +blast-door strength levels
  | 'cloakEvasion' // +percentage points evasion while cloaked
  | 'droneRecovery' // chance (0–1) to recover drone parts after each fight
  | 'beamDamage' // +flat beam room damage
  | 'hullDamage' // +flat damage to hull per hit (applies once per volley)
  | 'stealthJump' // enemies need +% longer to charge FTL
  | 'collapseDelay' // +jumps before the Collapse front advances
  | 'phaseDodge'; // projectiles per fight that phase harmlessly through the hull

export type Mods = Partial<Record<ModKey, number>>;

// ───────────────────────────── factions ─────────────────────────────

export interface FactionDef {
  id: FactionId;
  name: string;
  short: string;
  /** One-line identity. */
  blurb: string;
  /** A paragraph of lore for the codex. */
  lore: string;
  /** What they want, in a sentence. */
  goal: string;
  /** UI accent colour and secondary colour. */
  color: string;
  accent: string;
  /** Hull style for their warships. */
  style: HullStyle;
  /** Species they crew ships with (weights). */
  crew: Partial<Record<SpeciesId, number>>;
  /** Weapons their warships carry (picked by strength). */
  weapons: WeaponId[];
  drones: DroneId[];
  /** Ship-name pool for their vessels. */
  shipNames: string[];
  /** Starting reputation (−10..10). Default 0. */
  startRep?: number;
  /** Factions they are at war with (their ships attack each other in events). */
  rivals: FactionId[];
  /** Do they run stores? */
  stores: boolean;
  /** Is this faction's ship always hostile regardless of rep? */
  alwaysHostile?: boolean;
}

// ───────────────────────────── species ─────────────────────────────

/** Behaviour hooks implemented by the combat sim. */
export type TraitId =
  | 'drainO2' // slowly consumes oxygen in its room
  | 'powerGen' // +1 reactor bar while alive and breathing
  | 'lockdown' // can crystallise its room: blocks teleports, doubles door strength
  | 'unruly' // sometimes ignores orders to charge the nearest enemy
  | 'radiationFed' // heals in engine/reactor rooms and radiation; slowly starves elsewhere
  | 'telepathic' // reveals enemy crew; bonus vs mind control
  | 'foresight' // warns of enemy volleys; evasion burst
  | 'mindShield' // immune to mind control
  | 'phaseWalk' // walks through walls; ignores doors
  | 'lifesteal' // heals by dealing melee damage
  | 'healAura' // heals allies in the same room
  | 'reviveOnce' // regrows once per run in a working medbay/clonebay
  | 'medbayNoHeal' // cannot be healed by medbay/clonebay
  | 'vacuumHeal' // heals in airless rooms
  | 'droneHeal' // heals in the drone control room
  | 'ionWeak' // stunned by ion hits in its room
  | 'fireBorn' // immune to fire, heals in fire, ignites rooms it boards
  | 'explodeOnDeath' // detonates when killed, damaging its room
  | 'noManning' // gives no manning bonus
  | 'hackable' // enemy hacking of its room stuns it
  | 'echoPanic' // morale crash when 3+ systems are destroyed (slower actions)
  | 'graft' // Spliced: rolls a random borrowed trait
  | 'houseFeud' // Vellisian/Lirathi: fights the other house if crewed together
  | 'slowStart' // slow in rooms it hasn't mapped yet
  | 'pacifist' // will not attack; defends by holding ground
  | 'hush'; // Outerlight-touched: nearby enemy crew lose skill while near it

export interface CrewArt {
  /** Skin/body primary, secondary, and accent/glow colours. */
  body: string;
  shade: string;
  accent: string;
  /** Silhouette family the painter uses. */
  shape:
    | 'humanoid'
    | 'tall'
    | 'stout'
    | 'crystal'
    | 'ape'
    | 'amphibian'
    | 'triarm'
    | 'insectoid'
    | 'fungal'
    | 'synthetic'
    | 'wisp'
    | 'flame'
    | 'shade'
    | 'symbiote'
    | 'radiant'
    | 'construct'
    | 'hexapod';
  /** Optional extra detail flags for the painter. */
  glow?: boolean;
  tattoo?: 'vellis' | 'lirath';
  eyes?: 'none' | 'silver' | 'glow' | 'many' | 'visor';
}

export interface SpeciesDef {
  id: SpeciesId;
  name: string;
  plural: string;
  blurb: string;
  lore: string;
  homeworld: string;
  factions: FactionId[];
  /** Max HP (Sapien = 100). */
  hp: number;
  /** Move speed (1 = Sapien). */
  speed: number;
  /** Melee damage multiplier. */
  melee: number;
  /** Repair speed multiplier. */
  repair: number;
  /** Fire damage multiplier (0 = immune). */
  fireRes: number;
  /** Suffocation damage multiplier (0 = needs no air). */
  suffocation: number;
  /** Extra manning bonus multipliers on top of skill (e.g. { piloting: 0.25 }). */
  manning?: Partial<Record<SkillId, number>>;
  /** XP gain multiplier. */
  learn: number;
  traits: TraitId[];
  /** Human-readable strengths/weaknesses shown on cards. */
  quirks: string[];
  art: CrewArt;
  /** Hire cost in stores. */
  cost: number;
  /** 0 = never offered randomly. */
  rarity: number;
  playable: boolean;
}

// ───────────────────────────── systems & rooms ─────────────────────────────

export interface SystemDef {
  id: SystemId;
  name: string;
  /** 3–5 letter label for room floors. */
  short: string;
  blurb: string;
  kind: 'main' | 'sub';
  maxLevel: number;
  /** Scrap cost to buy level N+1 (index 0 = cost of level 2). */
  upgradeCosts: number[];
  /** Cost to install from a store (0 = not sold). */
  buyCost: number;
  /** Skill that improves this system when manned (if mannable). */
  manned?: SkillId;
  /** Per-level description shown in the upgrade screen. */
  levels: string[];
  color: string;
}

// ───────────────────────────── weapons ─────────────────────────────

export type WeaponId = string;
export type DroneId = string;
export type AugmentId = string;

export interface WeaponDef {
  id: WeaponId;
  name: string;
  family: WeaponFamily;
  kind: WeaponKind;
  blurb: string;
  /** Reactor bars to power. */
  power: number;
  /** Seconds to charge one volley. */
  charge: number;
  /** Projectiles per volley (beams: 1). */
  shots: number;
  /** Hull damage per projectile (beams: per room). */
  damage: number;
  /** Ion damage per projectile. */
  ion?: number;
  /** Shield layers ignored. */
  pierce?: number;
  /** Fire chance per hit (0–1). */
  fire?: number;
  /** Hull breach chance per hit (0–1). */
  breach?: number;
  /** Extra damage dealt to crew in the room (on top of damage × 15). */
  crew?: number;
  /** Extra system damage (can be negative: hull-only weapons use −damage). */
  sys?: number;
  /** Extra hull damage when the room has no system. */
  hullBonus?: number;
  /** Crew stun seconds. */
  stun?: number;
  /** Seconds the hit room's system runs at half speed. */
  cryo?: number;
  /** Radiation: crew damage per second in the room, for 8 s. */
  rad?: number;
  /** Evasion penalty (percentage points) on the target for 10 s. */
  grav?: number;
  /** Seconds a hit drains one enemy power bar. */
  siphon?: number;
  /** Chance (0–1) to ignore shields entirely. */
  phase?: number;
  /** Bonus damage per consecutive volley on the same room (max +3). */
  resonance?: number;
  /** Chain: charge time drops by `step` fraction per consecutive volley, up to `max` volleys. */
  chain?: { step: number; max: number };
  /** Charge weapons store up to N volleys and fire all at once. */
  charges?: number;
  /** Missiles spent per volley. */
  missiles?: number;
  /** Beams: length of the sweep in tiles. Lances: rooms pierced. */
  length?: number;
  /** Projectile speed multiplier (1 = laser). */
  speed?: number;
  /** Spore weapons: seconds the spore cloud lingers. */
  spore?: number;
  /** Store cost in scrap. */
  cost: number;
  /** Store/loot weight. 0 = never random (story or boss only). */
  rarity: number;
  /** Faction affinity (loot from their ships, their stores stock it more). */
  faction?: FactionId;
  /** Projectile/beam colour. */
  color: string;
}

export interface DroneDef {
  id: DroneId;
  name: string;
  kind: DroneKind;
  blurb: string;
  power: number;
  cost: number;
  rarity: number;
  faction?: FactionId;
  /** Combat drones: damage, ion, fire rate (s), beam length. Defense: rate, targets. */
  damage?: number;
  ion?: number;
  rate?: number;
  beam?: number;
  targets?: 'missiles' | 'all';
  /** Repair/hull-repair/shield amount. */
  amount?: number;
  color: string;
}

export interface AugmentDef {
  id: AugmentId;
  name: string;
  blurb: string;
  cost: number;
  rarity: number;
  faction?: FactionId;
  mods: Mods;
  /** Tags used by campaign rules (e.g. Verdantis forbid 'cybernetic'). */
  tags?: Array<'cybernetic' | 'lattice' | 'vyrnari' | 'organic' | 'relic' | 'illicit'>;
}

// ───────────────────────────── ships ─────────────────────────────

export interface RoomDef {
  /** Tile position of the top-left corner. */
  x: number;
  y: number;
  w: number;
  h: number;
  /** System installed in this room at the start. */
  sys?: SystemId;
}

export interface ShipLayoutDef {
  rooms: RoomDef[];
  /** Exterior airlocks: the tile and which side faces space. */
  airlocks?: Array<{ x: number; y: number; dir: 'n' | 's' | 'e' | 'w' }>;
  /** Pairs of room indices that share an edge but get no door. */
  noDoor?: Array<[number, number]>;
}

export interface ShipDef {
  id: ShipId;
  name: string;
  /** Hull class, e.g. "Consilium courier". */
  className: string;
  faction: FactionId;
  blurb: string;
  lore: string;
  layout: ShipLayoutDef;
  hull: number;
  reactor: number;
  /** Starting system levels. Rooms without a system are free slots for purchases. */
  systems: Partial<Record<SystemId, number>>;
  weapons: WeaponId[];
  weaponSlots: number;
  drones: DroneId[];
  droneSlots: number;
  augments: AugmentId[];
  crew: Array<{ species: SpeciesId; name: string }>;
  fuel: number;
  missiles: number;
  droneParts: number;
  scrap: number;
  /** Permanent ship trait mods. */
  mods?: Mods;
  /** Short ship-trait lines shown in the hangar. */
  traits: string[];
  style: HullStyle;
  /** Hull paint: primary, secondary, trim/glow. */
  paint: { hull: string; panel: string; trim: string; glow: string };
  campaign: CampaignId;
  /** How the ship unlocks. Absent = available from the start. */
  unlock?: { text: string; meta: string };
}

export type ShipId = string;
export type CampaignId = string;
export type BossId = string;
export type SectorTypeId = string;
export type EnemyTemplateId = string;

/** Enemy hull templates. Factions dress them with weapons/crew/paint. */
export interface EnemyTemplateDef {
  id: EnemyTemplateId;
  name: string;
  role: 'scout' | 'fighter' | 'gunship' | 'cruiser' | 'bomber' | 'boarder' | 'carrier' | 'auto' | 'civilian' | 'station';
  layout: ShipLayoutDef;
  /** Hull at strength 0; +2 per sector depth. */
  hull: number;
  /** Systems at strength 0 (scaled up by sector). */
  systems: Partial<Record<SystemId, number>>;
  weaponSlots: number;
  droneSlots: number;
  /** Auto ships have no crew. */
  auto?: boolean;
  crewCount: number;
}

export interface BossPhase {
  /** Hull for this phase. */
  hull: number;
  reactor: number;
  systems: Partial<Record<SystemId, number>>;
  weapons: WeaponId[];
  drones?: DroneId[];
  /** Banner when the phase begins. */
  banner: string;
  /** Line of dialogue when the phase begins. */
  taunt?: string;
  /** Special boss behaviour keys implemented by the sim. */
  special?: Array<'drones' | 'cloakCycle' | 'outerlightPulse' | 'mirror' | 'wardenProjection' | 'reinforce' | 'hushField' | 'boarding'>;
}

export interface BossDef {
  id: BossId;
  name: string;
  title: string;
  faction: FactionId;
  style: HullStyle;
  layout: ShipLayoutDef;
  crew: SpeciesId[];
  phases: BossPhase[];
  paint: { hull: string; panel: string; trim: string; glow: string };
  /** Codex text. */
  lore: string;
}

// ───────────────────────────── sectors ─────────────────────────────

export interface SectorTypeDef {
  id: SectorTypeId;
  name: string;
  blurb: string;
  /** Faction presence weights (who you meet). */
  factions: Partial<Record<FactionId, number>>;
  /** Environmental hazards that can appear at beacons. */
  hazards: HazardId[];
  /** Beacons that are stores (0–1). */
  storeRate: number;
  /** Hostile encounter rate (0–1) for generic event beacons. */
  danger: number;
  /** Background palette: deep, mid, highlight colours. */
  palette: [string, string, string];
  /** Is the whole sector a nebula? */
  nebula?: boolean;
}

// ───────────────────────────── events ─────────────────────────────

/** A requirement. Every field present must hold (logical AND). */
export interface Cond {
  /** Run flag(s) that must be set. */
  flag?: string | string[];
  /** Run flag(s) that must NOT be set. */
  notFlag?: string | string[];
  /** Cross-run (meta) flag that must be set / not set. */
  meta?: string;
  notMeta?: string;
  /** Have at least one crew member of any of these species. */
  species?: SpeciesId | SpeciesId[];
  /** Have no crew of any of these species. */
  noSpecies?: SpeciesId | SpeciesId[];
  /** Have this system installed (optionally at least `systemLevel`). */
  system?: SystemId;
  systemLevel?: number;
  /** Have a weapon of this family / this exact weapon. */
  weaponFamily?: WeaponFamily;
  weapon?: WeaponId;
  /** Have a drone of this kind. */
  droneKind?: DroneKind;
  augment?: AugmentId;
  /** Reputation at least / at most these values. */
  repMin?: Partial<Record<FactionId, number>>;
  repMax?: Partial<Record<FactionId, number>>;
  /** Resource minimums. */
  scrap?: number;
  fuel?: number;
  missiles?: number;
  droneParts?: number;
  /** Minimum crew count. */
  crew?: number;
  /** Hull at most this. */
  hullBelow?: number;
  /** Counters at least / at most. */
  counter?: Record<string, number>;
  counterMax?: Record<string, number>;
  /** Sector number (1-based) at least / at most. */
  sectorMin?: number;
  sectorMax?: number;
  /** Any of these sub-conditions. */
  any?: Cond[];
  /** Negation. */
  not?: Cond;
  /** Playing this ship. */
  ship?: ShipId;
  /** The current sector is (one of) these sector types. */
  sectorType?: SectorTypeId | SectorTypeId[];
  /** A crew member whose name contains this text is aboard (e.g. 'Iolen'). */
  crewNamed?: string;
}

/** Changes applied to the run. All fields optional; applied together. */
export interface Effects {
  scrap?: number;
  fuel?: number;
  missiles?: number;
  droneParts?: number;
  /** Hull repair (+) or damage (−). */
  hull?: number;
  /** Add crew: a species (random name), a named member, or 'random'. */
  crew?: SpeciesId | 'random' | { species: SpeciesId; name: string };
  /** Lose one crew member: 'random', or one of a species if aboard. */
  loseCrew?: 'random' | SpeciesId;
  /** Lose the crew member whose name contains this text (if aboard). */
  loseCrewNamed?: string;
  /** Remove an installed augment. */
  loseAugment?: AugmentId;
  /** Damage every crew member by this much HP (non-lethal, min 1 HP). */
  hurtCrew?: number;
  /** Give a specific item, or a random one by family/kind. */
  weapon?: WeaponId | 'random';
  drone?: DroneId | 'random';
  augment?: AugmentId | 'random';
  /** Install a system for free (if a free room exists). */
  system?: SystemId;
  /** +1 level to a system for free (if below max). */
  upgrade?: SystemId;
  /** +1 reactor bar. */
  reactor?: number;
  /** System damage that persists until repaired (bars). */
  damageSystem?: SystemId | 'random';
  /** Reputation changes (clamped to −10..10). */
  rep?: Partial<Record<FactionId, number>>;
  /** Set / clear run flags. */
  flag?: string | string[];
  unflag?: string | string[];
  /** Set a cross-run meta flag (also unlocks ships whose unlock.meta matches). */
  meta?: string;
  /** Add to counters. */
  counter?: Record<string, number>;
  /** Standard loot roll scaled by sector. */
  loot?: 'low' | 'mid' | 'high';
  /** Reveal the sector map / store locations. */
  reveal?: 'map' | 'stores';
  /** Unlock a codex entry (species/faction id or custom key). */
  codex?: string;
  /** Add a captain's log line (shown in the run summary). */
  log?: string;
  /** Modify the run permanently (campaign boons, curses). */
  mods?: Mods;
}

export interface EnemySpec {
  /** Faction crewing the ship (defaults to the sector's dominant faction). */
  faction?: FactionId;
  /** Hull template; random by faction/sector if absent. */
  template?: EnemyTemplateId;
  /** Ship name override. */
  name?: string;
  /** −2 (weak) .. +3 (elite) on top of sector scaling. */
  strength?: number;
  /** Will they offer surrender when badly damaged? */
  surrender?: boolean;
  /** Will they try to jump away when losing? */
  flee?: boolean;
  /** Override crew species. */
  crew?: SpeciesId[];
  /** Override weapons. */
  weapons?: WeaponId[];
  /** Hazard during the fight. */
  hazard?: HazardId;
  /** A boss fight (campaign finales or mid-campaign set pieces). */
  boss?: BossId;
}

export interface Outcome {
  /** Narrative shown after the choice. */
  text?: string;
  effects?: Effects;
  /** Start a fight after the text. */
  fight?: EnemySpec;
  /** What happens if you win the fight (default: standard salvage). */
  win?: Outcome;
  /** If the enemy surrenders and you accept (default: loot). */
  surrender?: Outcome;
  /** If the enemy escapes / you flee. */
  fled?: Outcome;
  /** Continue to another event (by id, or inline). */
  next?: string | EventDef;
  /** Inline follow-up choices (shorthand for an inline next event with this text). */
  choices?: ChoiceDef[];
  /** Open a store after the event. */
  store?: boolean | { faction?: FactionId };
  /** End the run with this campaign ending id (narrative endings). */
  end?: string;
}

export interface WeightedOutcome extends Outcome {
  weight?: number;
}

export interface ChoiceDef {
  text: string;
  /** Requirement. Unmet → hidden, unless `show` is set (then shown disabled). */
  req?: Cond;
  show?: boolean;
  /** Highlight as a special option (auto when req checks species/system/weapon/augment/drone). */
  blue?: boolean;
  /** Deterministic outcome. */
  then?: Outcome;
  /** Or a weighted random outcome. */
  random?: WeightedOutcome[];
}

export interface EventDef {
  id: string;
  title?: string;
  /** Narrative. Paragraphs separated by blank lines. Tokens: {ship}, {crew}, {sp:<speciesId>}. */
  text: string;
  /** Who is speaking (for the portrait). */
  speaker?: { name: string; species?: SpeciesId; faction?: FactionId };
  /** No choices → a single "Continue" that applies `then`. */
  choices?: ChoiceDef[];
  then?: Outcome;
  /** Hazard active at this beacon. */
  hazard?: HazardId;
  /** Pool placement for random events. Absent = only reachable by id. */
  pool?: {
    factions?: FactionId[];
    sectors?: SectorTypeId[];
    kind?: 'event' | 'distress' | 'hazard' | 'store' | 'dark';
    minSector?: number;
    maxSector?: number;
    weight?: number;
    req?: Cond;
    /** At most once per run. */
    once?: boolean;
    /** This event (usually) leads to a fight — used when the map rolls a hostile beacon. */
    hostile?: boolean;
  };
}

// ───────────────────────────── campaigns ─────────────────────────────

export interface BeatDef {
  /** Event id fired at this story beacon. */
  event: string;
  /** Only placed if this holds when the sector is generated. */
  req?: Cond;
  /** Where in the sector the beacon sits. */
  place?: 'near' | 'mid' | 'far' | 'exit';
}

export interface SectorPlan {
  /** Display name override (e.g. "Pellrun-Yth"). */
  name?: string;
  /** Sector type candidates; with several, the player picks at the jump. */
  types: SectorTypeId[];
  beats: BeatDef[];
}

export interface CampaignRules {
  /** Fleeing any fight sets `run.fled` (the engine does this for every campaign); check it in beats/endings. */
  noFlee?: boolean;
  /** Stores run by these factions refuse you. */
  bannedStores?: FactionId[];
  /** Crew of these species refuse to join (and won't be offered). */
  bannedSpecies?: SpeciesId[];
  /** Augments with these tags can't be bought. */
  bannedTags?: Array<'cybernetic' | 'lattice' | 'vyrnari' | 'organic' | 'relic' | 'illicit'>;
  /** A faction that hunts you: extra fights against them. */
  hunters?: FactionId;
  /** Starting reputation overrides. */
  startRep?: Partial<Record<FactionId, number>>;
}

export interface FinaleDef {
  /** First entry whose req holds is the final boss. */
  bosses: Array<{ req?: Cond; boss: BossId; intro: string }>;
  /** Optional event before the boss (may branch to a narrative `end`). */
  preEvent?: string;
}

export interface EndingDef {
  id: string;
  title: string;
  /** First matching ending (in order) is used after the finale. */
  req?: Cond;
  /** Pages of epilogue. */
  text: string[];
  tone: 'triumph' | 'bittersweet' | 'dark' | 'strange';
  /** Meta flags set on reaching this ending (ship unlocks key off these). */
  meta?: string[];
}

export interface CampaignDef {
  id: CampaignId;
  ship: ShipId;
  title: string;
  tagline: string;
  faction: FactionId;
  /** 1 (gentle) .. 5 (brutal). */
  difficulty: 1 | 2 | 3 | 4 | 5;
  /** Which conflicts this campaign explores, in a sentence. */
  themes: string;
  /** Prologue pages. */
  intro: string[];
  rules?: CampaignRules;
  /** Exactly 8 sectors. Sector 8 ends at the finale. */
  sectors: SectorPlan[];
  finale: FinaleDef;
  /** Every event this campaign fires by id (beats and their branches). */
  events: EventDef[];
  endings: EndingDef[];
}
