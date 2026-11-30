import type { WeaponDef, WeaponFamily, WeaponKind } from '../types';

// The arsenal. Twenty families. Kinds decide delivery (projectile, missile,
// beam, bomb, flak, lance); the optional fields layer on effects. Behaviour is
// one generic pipeline in src/game/sim/weapons.ts — new variants are data.
//
// Balance anchors: 1 power ≈ 1 damage per 10 s. Missiles ignore shields but
// spend ammo. Beams are stopped by any shield layer for their first point.

const FAMILY_COLOR: Record<WeaponFamily, string> = {
  pulse: '#ff5a5a',
  heavy: '#ff8a3d',
  ion: '#4fb8ff',
  beam: '#5fe3a0',
  missile: '#ffb347',
  bomb: '#ff6bd8',
  flak: '#ffd84d',
  kinetic: '#e8f4ff',
  chain: '#ff7ab8',
  charge: '#ffe066',
  cryo: '#a8f0ff',
  radiation: '#c8ff3d',
  grav: '#b88cff',
  spore: '#9fd65a',
  harmonic: '#fff3c4',
  siphon: '#7ff0ff',
  phase: '#e0d0ff',
  fire: '#ff6a1a',
  lance: '#ffffff',
  swarm: '#ffa8a8',
};

type W = Omit<WeaponDef, 'color' | 'family' | 'kind'> & { color?: string };
const make = (family: WeaponFamily, kind: WeaponKind, list: W[]): WeaponDef[] => list.map((w) => ({ ...w, family, kind, color: w.color ?? FAMILY_COLOR[family] }));

const L: WeaponDef[] = [
  ...make('pulse', 'projectile', [
    { id: 'twin_needle', name: 'Twin Needle', blurb: 'Two light pulses. Cheap, quick, everywhere.', power: 1, charge: 11, shots: 2, damage: 1, cost: 35, rarity: 8 },
    { id: 'pulse_lance_1', name: 'Pulse Lance I', blurb: 'The Consilium standard. Two pulses to strip a shield.', power: 2, charge: 10, shots: 2, damage: 1, cost: 50, rarity: 9 },
    { id: 'pulse_lance_2', name: 'Pulse Lance II', blurb: 'Three pulses. The workhorse of every navy.', power: 2, charge: 12, shots: 3, damage: 1, cost: 80, rarity: 7 },
    { id: 'pulse_lance_3', name: 'Pulse Lance III', blurb: 'Five pulses in a single sweep. Power-hungry.', power: 4, charge: 18, shots: 5, damage: 1, cost: 95, rarity: 3 },
    { id: 'splinter_pulse', name: 'Splinter Pulse', blurb: 'Fragmenting pulses that crack hull plating.', power: 2, charge: 11, shots: 2, damage: 1, breach: 0.2, cost: 55, rarity: 6, faction: 'blackvein' },
    { id: 'hammerpulse', name: 'Hammerpulse', blurb: 'Concordat barrage pulses tuned to wreck systems.', power: 3, charge: 14, shots: 3, damage: 1, sys: 1, cost: 85, rarity: 4, faction: 'concordat' },
    { id: 'arbiter_pulse', name: 'Arbiter Pulse', blurb: 'Verge enforcer pulses. Accurate and fast.', power: 2, charge: 9, shots: 2, damage: 1, speed: 1.4, cost: 65, rarity: 5, faction: 'verge' },
  ]),
  ...make('heavy', 'projectile', [
    { id: 'sledge_1', name: 'Sledge Pulse I', blurb: 'One heavy bolt. Two damage, one bar.', power: 1, charge: 9, shots: 1, damage: 2, cost: 55, rarity: 8 },
    { id: 'sledge_2', name: 'Sledge Pulse II', blurb: 'Two heavy bolts that punch through weakened shields.', power: 3, charge: 13, shots: 2, damage: 2, cost: 85, rarity: 5 },
    { id: 'breaker_bolt', name: 'Breaker Bolt', blurb: 'A three-damage slug of plasma that sets rooms alight.', power: 3, charge: 17, shots: 1, damage: 3, fire: 0.3, cost: 90, rarity: 3 },
    { id: 'crowns_javelin', name: "Crown's Javelin", blurb: 'House Vellis ceremonial heavy bolt. Strikes systems hard.', power: 2, charge: 12, shots: 1, damage: 2, sys: 1, cost: 95, rarity: 1, faction: 'vellis' },
    { id: 'yoke_hammer', name: 'Yoke Hammer', blurb: 'Mhirsa freedom-forged twin bolts. Built to break chains, and hulls.', power: 3, charge: 15, shots: 2, damage: 2, breach: 0.3, cost: 100, rarity: 1, faction: 'mhirsa' },
  ]),
  ...make('ion', 'projectile', [
    { id: 'ion_needle', name: 'Ion Needle', blurb: 'One ion charge: strips a shield layer or locks a system.', power: 1, charge: 8, shots: 1, damage: 0, ion: 1, cost: 30, rarity: 9 },
    { id: 'ion_fork', name: 'Ion Fork', blurb: 'Two ion charges in quick succession.', power: 2, charge: 12, shots: 2, damage: 0, ion: 1, cost: 55, rarity: 6 },
    { id: 'ion_maul', name: 'Ion Maul', blurb: 'A double ion charge that also scorches the hull.', power: 3, charge: 13, shots: 1, damage: 1, ion: 2, cost: 75, rarity: 4 },
    { id: 'ion_tempest', name: 'Ion Tempest', blurb: 'Ion feedback loop. Charges faster with every volley.', power: 1, charge: 10, shots: 1, damage: 0, ion: 1, chain: { step: 0.2, max: 3 }, cost: 60, rarity: 4 },
    { id: 'stunbolt', name: 'Stunbolt', blurb: 'Ion and a neural pulse that drops crew for five seconds.', power: 1, charge: 9, shots: 1, damage: 0, ion: 1, stun: 5, cost: 45, rarity: 5 },
  ]),
  ...make('beam', 'beam', [
    { id: 'helix_cutter', name: 'Helix Cutter', blurb: 'An emerald cutting beam in the cadence of the Gates. Any shield stops it.', power: 1, charge: 12, shots: 1, damage: 1, length: 3, cost: 40, rarity: 8 },
    { id: 'helix_cleaver', name: 'Helix Cleaver', blurb: 'Two damage per room along a long sweep.', power: 3, charge: 16, shots: 1, damage: 2, length: 4, cost: 75, rarity: 6 },
    { id: 'gatecutter', name: 'Gatecutter', blurb: 'Three damage per room. Built from a dead Gate\'s focusing ring.', power: 4, charge: 24, shots: 1, damage: 3, length: 5, cost: 125, rarity: 2 },
    { id: 'marrow_cutter', name: 'Marrow Cutter', blurb: 'Harmless to hulls. Lethal to anything with marrow.', power: 2, charge: 16, shots: 1, damage: 0, crew: 45, length: 4, cost: 60, rarity: 4 },
    { id: 'gilded_lash', name: 'Gilded Lash', blurb: 'Andrachen overseer beam. Wounds crew as it cuts.', power: 2, charge: 15, shots: 1, damage: 1, crew: 25, length: 3, cost: 80, rarity: 1, faction: 'andrachen' },
  ]),
  ...make('missile', 'missile', [
    { id: 'splinter_missile', name: 'Splinter Missile', blurb: 'Ignores shields. Two damage. Spends a missile.', power: 1, charge: 11, shots: 1, damage: 2, breach: 0.2, missiles: 1, cost: 45, rarity: 8 },
    { id: 'breacher', name: 'Breacher', blurb: 'Hull-opening warhead: three damage, often vents the room.', power: 3, charge: 17, shots: 1, damage: 3, breach: 0.6, fire: 0.2, missiles: 1, cost: 70, rarity: 5 },
    { id: 'hullcracker', name: 'Hullcracker', blurb: 'Four damage, no subtlety.', power: 3, charge: 20, shots: 1, damage: 4, missiles: 1, cost: 85, rarity: 4 },
    { id: 'stun_torpedo', name: 'Stun Torpedo', blurb: 'A neural warhead: ion, a long stun, a little damage.', power: 2, charge: 14, shots: 1, damage: 1, ion: 1, stun: 8, missiles: 1, cost: 55, rarity: 4 },
    { id: 'gatefall_torpedo', name: 'Gatefall Torpedo', blurb: 'A capital torpedo. Five damage. Two missiles per launch.', power: 4, charge: 24, shots: 1, damage: 5, sys: 1, missiles: 2, cost: 130, rarity: 2 },
    { id: 'tithe_missile', name: 'Tithe Missile', blurb: 'Verge collector warhead. Built to cripple, not kill.', power: 2, charge: 13, shots: 1, damage: 1, sys: 2, missiles: 1, cost: 65, rarity: 3, faction: 'verge' },
  ]),
  ...make('swarm', 'missile', [
    { id: 'hornet_swarm', name: 'Hornet Swarm', blurb: 'Three micro-missiles from one round. Hard to intercept all of them.', power: 2, charge: 15, shots: 3, damage: 1, missiles: 1, speed: 1.2, cost: 75, rarity: 4 },
  ]),
  ...make('swarm', 'projectile', [
    { id: 'needle_storm', name: 'Needle Storm', blurb: 'Six tiny slow pulses. Shields hate it.', power: 3, charge: 17, shots: 6, damage: 1, speed: 0.75, cost: 90, rarity: 3 },
  ]),
  ...make('bomb', 'bomb', [
    { id: 'mote_bomb', name: 'Mote Bomb', blurb: 'Teleported cloud of cutting motes. Shreds crew, spares the hull.', power: 1, charge: 13, shots: 1, damage: 0, crew: 45, missiles: 1, cost: 45, rarity: 6 },
    { id: 'ion_charge', name: 'Ion Charge', blurb: 'A teleported four-point ion burst.', power: 1, charge: 20, shots: 1, damage: 0, ion: 4, missiles: 1, cost: 55, rarity: 5 },
    { id: 'sap_charge', name: 'Sap Charge', blurb: 'Teleported saboteur charge: two system damage, no hull damage.', power: 1, charge: 12, shots: 1, damage: 0, sys: 2, missiles: 1, cost: 50, rarity: 6 },
    { id: 'rupture_charge', name: 'Rupture Charge', blurb: 'Blows the room open to space and wrecks its system.', power: 2, charge: 17, shots: 1, damage: 0, sys: 3, breach: 1, missiles: 1, cost: 70, rarity: 4 },
    { id: 'hush_charge', name: 'Hush Charge', blurb: 'Unmade silence-bomb: drops every mind in the room.', power: 1, charge: 15, shots: 1, damage: 0, ion: 1, stun: 6, missiles: 1, cost: 55, rarity: 2, faction: 'unmade' },
  ]),
  ...make('flak', 'flak', [
    { id: 'shard_spitter', name: 'Shard Spitter', blurb: 'Two glass shards in a spread. Strips shields cheaply.', power: 1, charge: 10, shots: 2, damage: 1, cost: 45, rarity: 7 },
    { id: 'glassburst_1', name: 'Glassburst I', blurb: 'Three-fragment flak burst.', power: 2, charge: 11, shots: 3, damage: 1, cost: 65, rarity: 6 },
    { id: 'glassburst_2', name: 'Glassburst II', blurb: 'Seven fragments. Flattens shields, lands anywhere.', power: 3, charge: 21, shots: 7, damage: 1, cost: 90, rarity: 3 },
    { id: 'toll_scatter', name: 'Toll Scatter', blurb: 'Verge blockade flak. Four fragments, sometimes breaching.', power: 2, charge: 14, shots: 4, damage: 1, breach: 0.1, cost: 75, rarity: 3, faction: 'verge' },
  ]),
  ...make('kinetic', 'projectile', [
    { id: 'rail_needle', name: 'Rail Needle', blurb: 'A railgun sliver. Pierces two shield layers.', power: 1, charge: 12, shots: 1, damage: 1, pierce: 2, speed: 2.2, cost: 60, rarity: 5 },
    { id: 'mass_driver', name: 'Mass Driver', blurb: 'Three damage, pierces a layer, smashes the system.', power: 3, charge: 18, shots: 1, damage: 3, pierce: 1, sys: 1, speed: 1.8, cost: 95, rarity: 3 },
    { id: 'siege_rail', name: 'Siege Rail', blurb: 'Concordat capital railgun. Four damage through three layers.', power: 4, charge: 26, shots: 1, damage: 4, pierce: 3, speed: 2.5, cost: 135, rarity: 1, faction: 'concordat' },
    { id: 'geode_slug', name: 'Geode Slug', blurb: 'Ferran crystal slugs. Two shots, each pierces a layer.', power: 2, charge: 14, shots: 2, damage: 1, pierce: 1, speed: 1.6, cost: 80, rarity: 3 },
  ]),
  ...make('chain', 'projectile', [
    { id: 'echo_coil', name: 'Echo Coil', blurb: 'Learns the rhythm of its target. Charges faster each volley.', power: 2, charge: 11, shots: 1, damage: 1, chain: { step: 0.25, max: 3 }, cost: 60, rarity: 5 },
    { id: 'cascade_pulse', name: 'Cascade Pulse', blurb: 'Two pulses, accelerating with every volley.', power: 3, charge: 15, shots: 2, damage: 1, chain: { step: 0.2, max: 3 }, cost: 90, rarity: 3 },
  ]),
  ...make('charge', 'projectile', [
    { id: 'capacitor_gun', name: 'Capacitor Repeater', blurb: 'Stores up to three bolts, then dumps them at once.', power: 1, charge: 8, shots: 1, damage: 1, charges: 3, cost: 55, rarity: 5 },
    { id: 'thunderhead', name: 'Thunderhead', blurb: 'Stores two heavy bolts.', power: 2, charge: 12, shots: 1, damage: 2, charges: 2, cost: 90, rarity: 3 },
  ]),
  ...make('cryo', 'projectile', [
    { id: 'rime_needle', name: 'Rime Needle', blurb: 'Freezes the struck system: it runs at half speed for 10 s.', power: 1, charge: 11, shots: 1, damage: 1, cryo: 10, cost: 50, rarity: 5 },
    { id: 'hoarfrost_bolt', name: 'Hoarfrost Bolt', blurb: 'Two freezing bolts.', power: 2, charge: 14, shots: 2, damage: 1, cryo: 8, cost: 75, rarity: 3 },
  ]),
  ...make('cryo', 'bomb', [
    { id: 'stasis_charge', name: 'Stasis Charge', blurb: 'Teleported cryo charge: the room\'s system crawls for 20 s.', power: 1, charge: 16, shots: 1, damage: 0, cryo: 20, stun: 3, missiles: 1, cost: 55, rarity: 3 },
  ]),
  ...make('radiation', 'projectile', [
    { id: 'pulsar_spike', name: 'Pulsar Spike', blurb: 'Irradiates the room: crew take damage over time. Vor love it.', power: 2, charge: 12, shots: 1, damage: 1, rad: 6, cost: 65, rarity: 4 },
  ]),
  ...make('radiation', 'bomb', [
    { id: 'gamma_charge', name: 'Gamma Charge', blurb: 'A teleported dirty core. Heavy radiation for 8 s.', power: 2, charge: 16, shots: 1, damage: 0, rad: 10, missiles: 1, cost: 60, rarity: 3 },
  ]),
  ...make('radiation', 'beam', [
    { id: 'corona_projector', name: 'Corona Projector', blurb: 'A radiant beam that leaves every room it crosses hot.', power: 3, charge: 18, shots: 1, damage: 1, rad: 4, length: 3, cost: 95, rarity: 2 },
  ]),
  ...make('grav', 'projectile', [
    { id: 'tether_hook', name: 'Tether Hook', blurb: 'Grav-hook: −20% enemy evasion for 10 s and drags back their FTL charge.', power: 1, charge: 10, shots: 1, damage: 0, grav: 20, cost: 45, rarity: 5 },
    { id: 'gravity_maul', name: 'Gravity Maul', blurb: 'A crushing grav-pulse: damage, stun, and −10% evasion.', power: 3, charge: 16, shots: 1, damage: 2, grav: 10, stun: 2, cost: 85, rarity: 3 },
  ]),
  ...make('grav', 'bomb', [
    { id: 'singularity_charge', name: 'Singularity Charge', blurb: 'A pocket singularity: −30% evasion, stuns the room.', power: 2, charge: 18, shots: 1, damage: 0, grav: 30, stun: 3, missiles: 1, cost: 70, rarity: 2 },
  ]),
  ...make('spore', 'projectile', [
    { id: 'sporecaster', name: 'Sporecaster', blurb: 'Seeds a spore bloom that chokes crew for 15 s.', power: 2, charge: 14, shots: 1, damage: 0, spore: 15, cost: 55, rarity: 3, faction: 'verdantis' },
  ]),
  ...make('spore', 'bomb', [
    { id: 'blight_charge', name: 'Blight Charge', blurb: 'A teleported bloom. 25 s of choking spores.', power: 2, charge: 18, shots: 1, damage: 0, spore: 25, missiles: 1, cost: 60, rarity: 2, faction: 'splice' },
  ]),
  ...make('harmonic', 'projectile', [
    { id: 'chorale_pulse', name: 'Chorale Pulse', blurb: 'Resonant pulses: +1 damage each consecutive volley on the same room.', power: 2, charge: 12, shots: 2, damage: 1, resonance: 1, cost: 70, rarity: 3, faction: 'choral' },
    { id: 'first_tone', name: 'First-Tone Projector', blurb: 'A note the Vyrnari sang. Ion, damage, and resonance.', power: 3, charge: 16, shots: 1, damage: 2, ion: 1, resonance: 1, cost: 110, rarity: 1, faction: 'choral' },
  ]),
  ...make('harmonic', 'beam', [
    { id: 'hymn_cutter', name: 'Hymn Cutter', blurb: 'A singing beam that rings louder with every pass.', power: 2, charge: 14, shots: 1, damage: 1, length: 4, resonance: 1, cost: 80, rarity: 2, faction: 'choral' },
  ]),
  ...make('siphon', 'projectile', [
    { id: 'siphon_dart', name: 'Siphon Dart', blurb: 'Drains one enemy reactor bar for 12 s and feeds it to you.', power: 1, charge: 12, shots: 1, damage: 0, siphon: 12, cost: 55, rarity: 3, faction: 'lattice' },
    { id: 'leech_lance', name: 'Leech Lance', blurb: 'Damage plus an 8 s power drain.', power: 2, charge: 13, shots: 1, damage: 1, siphon: 8, cost: 75, rarity: 3, faction: 'lattice' },
    { id: 'substrate_net', name: 'Substrate Net', blurb: 'Three draining threads. Starves a reactor.', power: 3, charge: 18, shots: 3, damage: 0, siphon: 6, cost: 95, rarity: 1, faction: 'lattice' },
  ]),
  ...make('phase', 'projectile', [
    { id: 'phase_needle', name: 'Phase Needle', blurb: 'Half the time, it simply is not where the shield is.', power: 1, charge: 11, shots: 1, damage: 1, phase: 0.5, cost: 60, rarity: 3 },
    { id: 'veilpiercer', name: 'Veilpiercer', blurb: 'Two phase bolts. Each has a 35% chance to skip the shields.', power: 3, charge: 14, shots: 2, damage: 1, phase: 0.35, cost: 90, rarity: 2 },
    { id: 'lumen_shard', name: 'Lumen Shard', blurb: 'Light that travels at the wrong angle. It does not acknowledge shields.', power: 2, charge: 12, shots: 1, damage: 2, phase: 1, stun: 2, cost: 0, rarity: 0, faction: 'outerlight' },
  ]),
  ...make('fire', 'projectile', [
    { id: 'kindling_pulse', name: 'Kindling Pulse', blurb: 'Incendiary pulses. Half of them start fires.', power: 2, charge: 13, shots: 2, damage: 1, fire: 0.5, cost: 60, rarity: 5 },
  ]),
  ...make('fire', 'missile', [
    { id: 'pyre_missile', name: 'Pyre Missile', blurb: 'Incendiary warhead. Almost always starts a fire.', power: 2, charge: 15, shots: 1, damage: 2, fire: 0.9, missiles: 1, cost: 65, rarity: 4 },
  ]),
  ...make('fire', 'beam', [
    { id: 'searbrand', name: 'Searbrand', blurb: 'A low-energy beam that ignites every room it crosses.', power: 2, charge: 18, shots: 1, damage: 0, fire: 0.8, length: 4, cost: 70, rarity: 3 },
  ]),
  ...make('fire', 'bomb', [
    { id: 'cinder_charge', name: 'Cinder Charge', blurb: 'A teleported firestorm.', power: 1, charge: 14, shots: 1, damage: 0, fire: 1, sys: 1, missiles: 1, cost: 50, rarity: 4 },
  ]),
  ...make('lance', 'lance', [
    { id: 'spindle_lance', name: 'Spindle Lance', blurb: 'A piercing line-beam: two damage to three rooms in a row, through two layers.', power: 3, charge: 20, shots: 1, damage: 2, length: 3, pierce: 2, cost: 110, rarity: 2 },
    { id: 'seraph_lance', name: 'Seraph Lance', blurb: 'A Vyrnari relic. Pierces everything in its path.', power: 4, charge: 24, shots: 1, damage: 3, length: 4, pierce: 4, cost: 0, rarity: 0, faction: 'wardens' },
    { id: 'warden_projection', name: 'Warden Projection', blurb: 'The weapon of the Quarantine. It does not miss.', power: 4, charge: 22, shots: 1, damage: 3, length: 5, pierce: 5, cost: 0, rarity: 0, faction: 'wardens' },
  ]),
];

export const WEAPONS: Record<string, WeaponDef> = Object.fromEntries(L.map((w) => [w.id, w]));
export const WEAPON_LIST: WeaponDef[] = L;
