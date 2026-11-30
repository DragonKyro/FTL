import type { AugmentDef, DroneDef } from '../types';

// Drones (need Drone Control + a drone part per launch) and augments
// (passive modules; up to 3 installed).

const D: DroneDef[] = [
  { id: 'sentry_1', name: 'Sentry Mk I', kind: 'combat', blurb: 'Orbits the enemy and fires light pulses.', power: 2, cost: 50, rarity: 8, damage: 1, rate: 3.2, color: '#ff6b5a' },
  { id: 'sentry_2', name: 'Sentry Mk II', kind: 'combat', blurb: 'Faster, harder-hitting sentry.', power: 4, cost: 85, rarity: 4, damage: 1, rate: 1.8, color: '#ff8a5a' },
  { id: 'ion_sentry', name: 'Ion Sentry', kind: 'combat', blurb: 'Peppers the enemy with ion charges.', power: 3, cost: 65, rarity: 5, damage: 0, ion: 1, rate: 4.5, color: '#4fb8ff' },
  { id: 'beam_sentry', name: 'Cutter Sentry', kind: 'combat', blurb: 'Drags a short helix beam across the enemy hull.', power: 2, cost: 60, rarity: 5, damage: 1, beam: 2, rate: 7, color: '#5fe3a0' },
  { id: 'lattice_thread', name: 'Lattice Thread', kind: 'combat', blurb: 'A Lattice sub-mind in a shell. Drains enemy power.', power: 2, cost: 75, rarity: 2, damage: 0, ion: 1, rate: 5, faction: 'lattice', color: '#7ff0ff' },
  { id: 'picket_1', name: 'Picket Drone I', kind: 'defense', blurb: 'Shoots down incoming missiles and swarm rounds.', power: 2, cost: 50, rarity: 8, rate: 2.2, targets: 'missiles', color: '#9fd6ff' },
  { id: 'picket_2', name: 'Picket Drone II', kind: 'defense', blurb: 'Shoots down any incoming projectile.', power: 3, cost: 85, rarity: 3, rate: 2.6, targets: 'all', color: '#c8e8ff' },
  { id: 'bulldog', name: 'Bulldog Drone', kind: 'antiboard', blurb: 'Patrols your corridors, hunting boarders.', power: 1, cost: 40, rarity: 6, damage: 1, color: '#ffd84d' },
  { id: 'sapper', name: 'Sapper Drone', kind: 'boarder', blurb: 'Breaches the enemy hull and wrecks systems from inside.', power: 3, cost: 70, rarity: 4, damage: 1, color: '#ff8b3d' },
  { id: 'tinker', name: 'Tinker Drone', kind: 'repair', blurb: 'Walks your ship repairing damaged systems.', power: 1, cost: 45, rarity: 6, amount: 1, color: '#7fe3a1' },
  { id: 'mender', name: 'Hull Mender', kind: 'hullrepair', blurb: 'One-shot: patches 3–5 hull, then burns out.', power: 1, cost: 60, rarity: 5, amount: 4, color: '#a6ff7a' },
  { id: 'bulwark', name: 'Bulwark Drone', kind: 'shield', blurb: 'Projects an extra shield layer every 12 s.', power: 2, cost: 70, rarity: 3, amount: 1, rate: 12, color: '#4fb8ff' },
  { id: 'mirage', name: 'Mirage Drone', kind: 'decoy', blurb: 'Projects ghost hulls: +12% evasion.', power: 1, cost: 55, rarity: 4, amount: 12, color: '#e0d0ff' },
  { id: 'douser', name: 'Douser Drone', kind: 'firefighter', blurb: 'Smothers fires and seals breaches.', power: 1, cost: 40, rarity: 5, amount: 1, color: '#a8f0ff' },
];

const A: AugmentDef[] = [
  { id: 'riveted_plating', name: 'Riveted Plating', blurb: '15% chance a hit leaves the system undamaged.', cost: 60, rarity: 6, mods: { systemResist: 0.15 } },
  { id: 'helix_scanners', name: 'Helix Scanners', blurb: 'Reads Gate harmonics: the Collapse front advances one jump later.', cost: 70, rarity: 4, mods: { collapseDelay: 1 }, tags: ['vyrnari'] },
  { id: 'threadlink', name: 'Threadlink Coprocessor', blurb: 'Lattice fire-control: weapons charge 10% faster.', cost: 80, rarity: 3, mods: { weaponCharge: 10 }, faction: 'lattice', tags: ['lattice', 'cybernetic'] },
  { id: 'mote_reactor', name: 'Mote Reactor Link', blurb: '+1 reactor bar.', cost: 90, rarity: 3, mods: { reactor: 1 } },
  { id: 'bonebreaker', name: 'Bonebreaker Drills', blurb: 'Boarders deal 50% more damage to systems and crew.', cost: 55, rarity: 4, mods: { boardDamage: 50 }, faction: 'mhirsa' },
  { id: 'salvage_arm', name: 'Salvage Arm', blurb: '+15% scrap from every source.', cost: 65, rarity: 6, mods: { scrapGain: 15 } },
  { id: 'shield_harmonizer', name: 'Shield Harmonizer', blurb: 'Shields recharge 15% faster.', cost: 70, rarity: 5, mods: { shieldRecharge: 15 } },
  { id: 'ghost_baffles', name: 'Ghost Baffles', blurb: '+5% evasion.', cost: 60, rarity: 6, mods: { evasion: 5 } },
  { id: 'precharger', name: 'Combat Precharger', blurb: 'Weapons start every fight half charged.', cost: 60, rarity: 4, mods: { preCharge: 0.5 } },
  { id: 'munitions_recycler', name: 'Munitions Recycler', blurb: 'One missile in three is fired for free.', cost: 65, rarity: 5, mods: { missileSave: 0.33 } },
  { id: 'drone_recovery', name: 'Drone Recovery Arm', blurb: 'Recover a drone part after most fights.', cost: 60, rarity: 4, mods: { droneRecovery: 0.75 } },
  { id: 'mending_lattice', name: 'Mending Lattice', blurb: 'Nanite hull: repairs 1 hull every jump.', cost: 90, rarity: 3, mods: { hullRegenJump: 1 }, tags: ['lattice', 'cybernetic'] },
  { id: 'weave_seeds', name: 'Weave Seeds', blurb: 'Verdantis living-hull graft: repairs 1 hull every jump.', cost: 85, rarity: 2, mods: { hullRegenJump: 1 }, faction: 'verdantis', tags: ['organic'] },
  { id: 'fuel_scoop', name: 'Fuel Scoop', blurb: '40% chance of +1 fuel each jump.', cost: 55, rarity: 5, mods: { fuelRegenJump: 0.4 } },
  { id: 'rebreathers', name: 'Rebreather Lungs', blurb: 'Oxygen refills 50% faster.', cost: 40, rarity: 5, mods: { o2Regen: 50 } },
  { id: 'med_mesh', name: 'Med Mesh', blurb: 'Medbay and clone vat heal 40% faster.', cost: 50, rarity: 5, mods: { crewHeal: 40 } },
  { id: 'accelerant', name: 'Accelerant Rounds', blurb: '+10% fire chance on every hit.', cost: 50, rarity: 4, mods: { fireChance: 0.1 } },
  { id: 'rupture_tips', name: 'Rupture Tips', blurb: '+10% breach chance on every hit.', cost: 50, rarity: 4, mods: { breachChance: 0.1 } },
  { id: 'ion_baffles', name: 'Ion Baffles', blurb: 'Half of ion hits are shrugged off.', cost: 60, rarity: 4, mods: { ionResist: 0.5 } },
  { id: 'trade_seal', name: 'Verge Trade Seal', blurb: '15% discount in every store.', cost: 70, rarity: 3, mods: { storeDiscount: 15 }, faction: 'verge' },
  { id: 'veil_capacitor', name: 'Veil Capacitor', blurb: '+20% evasion while veiled.', cost: 55, rarity: 3, mods: { cloakEvasion: 20 } },
  { id: 'shield_primer', name: 'Shield Primer', blurb: 'Shields start every fight fully charged.', cost: 45, rarity: 5, mods: { shieldStart: 1 } },
  { id: 'tungsten_tips', name: 'Tungsten Tips', blurb: '+1 hull damage on every volley that lands.', cost: 120, rarity: 1, mods: { hullDamage: 1 } },
  { id: 'beam_focus', name: 'Beam Focus', blurb: 'Beams deal +1 damage per room.', cost: 110, rarity: 1, mods: { beamDamage: 1 } },
  { id: 'drive_tuner', name: 'Drive Tuner', blurb: 'FTL charges 25% faster.', cost: 50, rarity: 5, mods: { jumpCharge: 25 } },
  { id: 'mentor_archive', name: 'Mentor Archive', blurb: 'Crew gain experience 50% faster.', cost: 45, rarity: 4, mods: { crewXp: 50 } },
  { id: 'blast_seals', name: 'Blast Door Seals', blurb: 'Doors are one level stronger.', cost: 35, rarity: 5, mods: { doorHp: 1 } },
  { id: 'echo_charm', name: 'Echo Charm', blurb: 'A Choral token. +3% evasion; weapons start 15% charged.', cost: 50, rarity: 3, mods: { evasion: 3, preCharge: 0.15 }, faction: 'choral' },
  { id: 'silent_wake', name: 'Silent Wake', blurb: 'Enemies take 50% longer to jump away.', cost: 45, rarity: 4, mods: { stealthJump: 50 } },
  { id: 'rail_sabots', name: 'Rail Sabots', blurb: 'Projectiles fly 30% faster (harder to intercept).', cost: 40, rarity: 4, mods: { projectileSpeed: 30 } },
  { id: 'vyrnari_shard', name: 'Vyrnari Shard', blurb: 'A humming relic. +1 reactor, +10% shield recharge. The Wardens can hear it.', cost: 0, rarity: 0, mods: { reactor: 1, shieldRecharge: 10 }, tags: ['relic', 'vyrnari'] },
  { id: 'false_transponder', name: 'False Transponder', blurb: 'Black Vein ident-spoofer: 8% discount, and patrols look the other way.', cost: 60, rarity: 2, mods: { storeDiscount: 8, stealthJump: 25 }, faction: 'blackvein', tags: ['illicit'] },
  { id: 'living_sap', name: 'Living Sap', blurb: 'Verdantis resin in the walls: +25% oxygen and +20% healing.', cost: 55, rarity: 2, mods: { o2Regen: 25, crewHeal: 20 }, faction: 'verdantis', tags: ['organic'] },
  { id: 'concordat_doctrine', name: 'Concordat Fire Doctrine', blurb: 'Drilled gun crews: weapons charge 7% faster, +5% fire chance.', cost: 70, rarity: 2, mods: { weaponCharge: 7, fireChance: 0.05 }, faction: 'concordat' },
];

export const DRONES: Record<string, DroneDef> = Object.fromEntries(D.map((d) => [d.id, d]));
export const DRONE_LIST: DroneDef[] = D;
export const AUGMENTS: Record<string, AugmentDef> = Object.fromEntries(A.map((a) => [a.id, a]));
export const AUGMENT_LIST: AugmentDef[] = A;
