import type { HazardId, SectorTypeDef } from '../types';

// Regions of the galaxy. Campaigns pick a type (or offer a choice) for each of
// their eight sectors; generic runs choose from this pool by depth.

const T: SectorTypeDef[] = [
  { id: 'consilium_core', name: 'Consilium Core Lanes', blurb: 'Patrolled, prosperous, nervous. The lights are still on here.', factions: { consilium: 6, verge: 2, independent: 2, blackvein: 1, choral: 1 }, hazards: ['asteroids'], storeRate: 0.16, danger: 0.3, palette: ['#050a1a', '#123060', '#7fb8ff'] },
  { id: 'consilium_rim', name: 'Abandoned Rim', blurb: 'Consilium colonies left to go dark. Refugees, raiders, and recruiters.', factions: { independent: 4, consilium: 2, concordat: 2, blackvein: 2, drift: 1 }, hazards: ['asteroids', 'flare'], storeRate: 0.1, danger: 0.5, palette: ['#08080f', '#2a2440', '#c8a8ff'] },
  { id: 'concordat_front', name: 'Concordat Warfront', blurb: 'Where the Iron Concordat meets the Consilium. Wreckage in every orbit.', factions: { concordat: 6, consilium: 3, independent: 1, blackvein: 1 }, hazards: ['asteroids', 'flare', 'gravwell'], storeRate: 0.09, danger: 0.7, palette: ['#120604', '#4a1a10', '#ff8a5a'] },
  { id: 'brannoc_reach', name: 'Brannoc Reach', blurb: 'The Concordat heartland. Foundries, drill-fields, and the shadow of the Throne of Ash.', factions: { concordat: 8, independent: 1, mhirsa: 1 }, hazards: ['flare', 'radiation'], storeRate: 0.08, danger: 0.75, palette: ['#140806', '#5a2412', '#ffb347'] },
  { id: 'verge_tollway', name: 'Verge Tollway', blurb: 'Working Gates, toll stations and customs cutters. Pay, or be made to.', factions: { verge: 6, independent: 2, blackvein: 2, drift: 1 }, hazards: ['ionstorm'], storeRate: 0.2, danger: 0.35, palette: ['#0f0c04', '#4a3a10', '#ffd84d'] },
  { id: 'blackvein_veins', name: 'The Veins', blurb: 'Smuggler conduits through half-dead Gates. Everything is for sale.', factions: { blackvein: 6, independent: 2, verge: 1, splice: 1, mhirsa: 1 }, hazards: ['nebula', 'asteroids', 'ionstorm'], storeRate: 0.14, danger: 0.55, palette: ['#0f0408', '#3a0e1e', '#ff6b8a'] },
  { id: 'choral_reach', name: 'Choral Reach', blurb: 'Shrine-worlds and pilgrim lanes, where the Echo is loud.', factions: { choral: 6, independent: 2, unmade: 2, consilium: 1 }, hazards: ['echostorm', 'nebula'], storeRate: 0.12, danger: 0.3, palette: ['#0c0a04', '#3a3218', '#fff0b0'] },
  { id: 'unmade_dark', name: 'The Quieted Systems', blurb: 'Systems the Unmade have already sealed. Their own Gates, deliberately killed.', factions: { unmade: 6, outerlight: 1, wardens: 1, independent: 1 }, hazards: ['echostorm', 'gatebreach', 'nebula'], storeRate: 0.05, danger: 0.7, palette: ['#06040a', '#1e1428', '#8a7aa8'] },
  { id: 'verdantis_gardens', name: 'Garden Worlds', blurb: 'Crèche Worlds kept as holy gardens. Grown ships drift between them.', factions: { verdantis: 6, independent: 2, drift: 1, splice: 1 }, hazards: ['nebula', 'radiation'], storeRate: 0.12, danger: 0.3, palette: ['#040c06', '#14341a', '#8aff9a'] },
  { id: 'creche_worlds', name: 'The Crèche Worlds', blurb: 'The uplift cradles: Vol-Karran, Tholai, Inrith, Sothan-Vell, Pellrun.', factions: { verdantis: 3, independent: 3, consilium: 2, choral: 1, splice: 1 }, hazards: ['radiation', 'flare', 'gravwell'], storeRate: 0.12, danger: 0.4, palette: ['#06080c', '#1a2a34', '#a8e8ff'] },
  { id: 'splice_halls', name: 'Outer Verge Halls', blurb: 'Splice clinics, body-art bazaars, and very permissive medical law.', factions: { splice: 6, blackvein: 2, independent: 2, verdantis: 1 }, hazards: ['ionstorm', 'radiation'], storeRate: 0.17, danger: 0.4, palette: ['#080c02', '#2a3a0a', '#b5ff5a'] },
  { id: 'lattice_expanse', name: 'Lattice Expanse', blurb: 'Gate-nodes hosting the substrate. Quiet, orderly, and watching.', factions: { lattice: 6, independent: 1, concordat: 2, verdantis: 1 }, hazards: ['ionstorm', 'gravwell'], storeRate: 0.12, danger: 0.4, palette: ['#020a0c', '#0e2e36', '#7ff0ff'] },
  { id: 'mhirsa_marches', name: 'Mhirsa Marches', blurb: 'Compact territory. Yokebreaker squadrons, checkpoints and memorial stations.', factions: { mhirsa: 6, andrachen: 2, independent: 1, blackvein: 1 }, hazards: ['asteroids', 'flare'], storeRate: 0.12, danger: 0.5, palette: ['#0c0604', '#3a1a0e', '#ff9a6a'] },
  { id: 'andrachen_shadow', name: 'Shadow Exchange', blurb: 'Andrachen fronts, private banks and very discreet shipyards.', factions: { andrachen: 6, verge: 2, blackvein: 1, mhirsa: 2 }, hazards: ['nebula'], storeRate: 0.1, danger: 0.55, palette: ['#0a0810', '#2a2040', '#d8b46a'] },
  { id: 'drift_flotilla', name: 'Drift Flotilla', blurb: 'Commune arks on long-burn courses. No Gates needed.', factions: { drift: 6, independent: 2, verge: 1, blackvein: 1 }, hazards: ['asteroids', 'flare'], storeRate: 0.14, danger: 0.3, palette: ['#020c0c', '#0e3432', '#5fd6c8'] },
  { id: 'vassirin_courts', name: 'Vassirin Courts', blurb: 'The Twin Houses\' home systems. Duels, spies, and a throne with two empty seats.', factions: { vellis: 4, lirath: 4, consilium: 1, independent: 1 }, hazards: ['flare'], storeRate: 0.12, danger: 0.5, palette: ['#0c0408', '#2e1030', '#e0a0ff'] },
  { id: 'warden_quarantine', name: 'Quarantine Zone', blurb: 'Where the Wardens are awake. Most ships do not come back.', factions: { wardens: 4, outerlight: 1, independent: 1, blackvein: 1 }, hazards: ['gatebreach', 'gravwell', 'radiation'], storeRate: 0.05, danger: 0.85, palette: ['#020806', '#0e2a20', '#7fffd4'] },
  { id: 'outerlight_rift', name: 'The Rift', blurb: 'A Gate that failed open. The light here is wrong.', factions: { outerlight: 5, wardens: 2, unmade: 1, independent: 1 }, hazards: ['gatebreach', 'echostorm'], storeRate: 0.04, danger: 0.85, palette: ['#08080c', '#26203a', '#e8f4ff'] },
  { id: 'ion_shroud', name: 'Ion Shroud', blurb: 'A charged nebula. Sensors fail; pirates hide; storms eat reactors.', factions: { blackvein: 3, independent: 2, concordat: 1, consilium: 1 }, hazards: ['ionstorm', 'nebula'], storeRate: 0.1, danger: 0.5, palette: ['#020814', '#0a2448', '#4fb8ff'], nebula: true },
  { id: 'gate_nexus', name: 'Helix Nexus', blurb: 'A great junction of Gates — failing in sequence, one by one.', factions: { verge: 2, consilium: 2, concordat: 2, wardens: 1, lattice: 1, choral: 1, outerlight: 1 }, hazards: ['gatebreach', 'gravwell'], storeRate: 0.12, danger: 0.6, palette: ['#06060e', '#1e1e46', '#c58cff'] },
];

export const SECTOR_TYPES: Record<string, SectorTypeDef> = Object.fromEntries(T.map((t) => [t.id, t]));
export const SECTOR_TYPE_LIST: SectorTypeDef[] = T;

export const HAZARDS: Record<HazardId, { name: string; blurb: string; color: string }> = {
  asteroids: { name: 'Asteroid Field', blurb: 'Rocks strike both ships. Shields help.', color: '#b89a7a' },
  flare: { name: 'Stellar Flare', blurb: 'The star flares every 25 s, starting fires.', color: '#ffb347' },
  ionstorm: { name: 'Ion Storm', blurb: 'Reactor output halved.', color: '#4fb8ff' },
  nebula: { name: 'Nebula', blurb: 'Sensors are blind. Good place to hide.', color: '#c58cff' },
  radiation: { name: 'Radiation Belt', blurb: 'Crew take slow damage. Vor thrive.', color: '#c8ff3d' },
  gravwell: { name: 'Gravity Well', blurb: 'Both ships\' evasion is halved.', color: '#b88cff' },
  echostorm: { name: 'Echo Storm', blurb: 'The Echo is deafening. Choir and Whisperborn steady; others falter.', color: '#fff0b0' },
  gatebreach: { name: 'Gate Breach', blurb: 'Outerlight bleeds through. Systems flicker with stray ion.', color: '#e8f4ff' },
};
