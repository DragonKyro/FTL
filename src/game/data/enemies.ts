import { grid } from '../layout';
import type { BossDef, EnemyTemplateDef, ShipLayoutDef } from '../types';

// Enemy hull templates. A faction dresses a template with its weapons, crew,
// paint and hull style (src/game/run/enemy.ts). Systems scale with sector.

const T: EnemyTemplateDef[] = [
  {
    id: 'scout',
    name: 'Scout',
    role: 'scout',
    layout: grid(
      `
      EWWSP
      EOOSP
    `,
      { E: 'engines', W: 'weapons', S: 'shields', P: 'piloting', O: 'oxygen' },
    ),
    hull: 8,
    systems: { shields: 2, engines: 2, weapons: 2, oxygen: 1, piloting: 1 },
    weaponSlots: 2,
    droneSlots: 0,
    crewCount: 2,
  },
  {
    id: 'fighter',
    name: 'Fighter',
    role: 'fighter',
    layout: grid(
      `
      EEWWSSP
      EEOMSSP
    `,
      { E: 'engines', W: 'weapons', S: 'shields', P: 'piloting', O: 'oxygen', M: 'medbay' },
    ),
    hull: 10,
    systems: { shields: 2, engines: 2, weapons: 3, oxygen: 1, medbay: 1, piloting: 1 },
    weaponSlots: 2,
    droneSlots: 1,
    crewCount: 3,
  },
  {
    id: 'gunship',
    name: 'Gunship',
    role: 'gunship',
    layout: grid(
      `
      .WWWSS.
      EOOMSSP
      E.DDNNP
    `,
      { W: 'weapons', S: 'shields', E: 'engines', O: 'oxygen', M: 'medbay', P: 'piloting', D: 'doors', N: 'sensors' },
    ),
    hull: 11,
    systems: { shields: 2, engines: 1, weapons: 4, oxygen: 1, medbay: 1, piloting: 1, doors: 1, sensors: 1 },
    weaponSlots: 3,
    droneSlots: 1,
    crewCount: 3,
  },
  {
    id: 'cruiser',
    name: 'Cruiser',
    role: 'cruiser',
    layout: grid(
      `
      ..WWSS..
      EEWWSSXP
      EEOOMMNP
      ..TTDD..
    `,
      { W: 'weapons', S: 'shields', E: 'engines', X: '', P: 'piloting', O: 'oxygen', M: 'medbay', N: 'sensors', T: 'drones', D: 'doors' },
    ),
    hull: 13,
    systems: { shields: 4, engines: 2, weapons: 4, oxygen: 1, medbay: 1, piloting: 1, sensors: 1, doors: 1, drones: 2 },
    weaponSlots: 3,
    droneSlots: 2,
    crewCount: 4,
  },
  {
    id: 'bomber',
    name: 'Bomber',
    role: 'bomber',
    layout: grid(
      `
      .WWSS.
      EWWSSP
      EOOMNP
    `,
      { W: 'weapons', S: 'shields', E: 'engines', P: 'piloting', O: 'oxygen', M: 'medbay', N: 'sensors' },
    ),
    hull: 10,
    systems: { shields: 2, engines: 2, weapons: 3, oxygen: 1, medbay: 1, piloting: 1, sensors: 1 },
    weaponSlots: 3,
    droneSlots: 0,
    crewCount: 3,
  },
  {
    id: 'boarder',
    name: 'Boarding Cutter',
    role: 'boarder',
    layout: grid(
      `
      ..TTWW.
      EEOOSSP
      EEMMDDP
    `,
      { T: 'teleporter', W: 'weapons', E: 'engines', O: 'oxygen', S: 'shields', P: 'piloting', M: 'medbay', D: 'doors' },
    ),
    hull: 10,
    systems: { shields: 2, engines: 2, weapons: 2, teleporter: 1, oxygen: 1, medbay: 1, piloting: 1, doors: 1 },
    weaponSlots: 2,
    droneSlots: 0,
    crewCount: 4,
  },
  {
    id: 'carrier',
    name: 'Drone Carrier',
    role: 'carrier',
    layout: grid(
      `
      ..QQQWW.
      EEQQQWWP
      EEOOMSSP
      ....NSS.
    `,
      { Q: 'drones', W: 'weapons', E: 'engines', P: 'piloting', O: 'oxygen', M: 'medbay', S: 'shields', N: 'sensors' },
    ),
    hull: 12,
    systems: { shields: 2, engines: 2, weapons: 2, drones: 4, oxygen: 1, medbay: 1, piloting: 1, sensors: 1 },
    weaponSlots: 2,
    droneSlots: 3,
    crewCount: 3,
  },
  {
    id: 'auto',
    name: 'Automated Picket',
    role: 'auto',
    layout: grid(
      `
      EWWS
      EWWS
      .PP.
    `,
      { E: 'engines', W: 'weapons', S: 'shields', P: 'piloting' },
    ),
    hull: 8,
    systems: { shields: 2, engines: 2, weapons: 3, piloting: 1 },
    weaponSlots: 2,
    droneSlots: 1,
    auto: true,
    crewCount: 0,
  },
  {
    id: 'freighter',
    name: 'Freighter',
    role: 'civilian',
    layout: grid(
      `
      .CCBB.
      EOOSSP
      .DDMM.
    `,
      { C: '', B: '', E: 'engines', O: 'oxygen', S: 'shields', P: 'piloting', D: 'weapons', M: 'medbay' },
    ),
    hull: 12,
    systems: { shields: 2, engines: 1, weapons: 1, oxygen: 1, medbay: 1, piloting: 1 },
    weaponSlots: 1,
    droneSlots: 0,
    crewCount: 3,
  },
  {
    id: 'station',
    name: 'Station',
    role: 'station',
    layout: grid(
      `
      ..AABB..
      CCAABBDD
      CCEEFFDD
      ..EEFF..
    `,
      { A: 'weapons', B: 'shields', C: 'oxygen', D: 'sensors', E: 'medbay', F: 'drones' },
    ),
    hull: 18,
    systems: { shields: 4, weapons: 4, oxygen: 1, sensors: 1, medbay: 1, drones: 2 },
    weaponSlots: 3,
    droneSlots: 2,
    crewCount: 4,
  },
];

export const ENEMY_TEMPLATES: Record<string, EnemyTemplateDef> = Object.fromEntries(T.map((t) => [t.id, t]));
export const ENEMY_TEMPLATE_LIST: EnemyTemplateDef[] = T;

// ───────────────────────────── bosses ─────────────────────────────
// Every campaign ends at one of these. Three phases each: when a phase's hull
// is exhausted the boss vents, repairs and changes its loadout.

const DREADNOUGHT_ART = `
  ..OOTTTWWDD.
  EEOOAAAWWSSP
  EEMMAAAKKSSP
  EEQQAAAXXNNP
  ..QQHHHXX...
`;
const DREAD_LEGEND = { O: 'oxygen', T: 'teleporter', W: 'weapons', D: 'doors', E: 'engines', A: 'artillery', S: 'shields', P: 'piloting', M: 'medbay', K: 'cloaking', Q: 'drones', X: 'mindcontrol', N: 'sensors', H: 'hacking' } as const;
const DREADNOUGHT: ShipLayoutDef = grid(DREADNOUGHT_ART, DREAD_LEGEND);

const SPIRE_ART = `
  ...LLTT......
  EOOLLTTWWSS..
  EMMAAAKWWSSPP
  EQQHHXXWWND..
  ...HHXX......
`;
const SPIRE_LEGEND = { L: 'echolens', T: 'teleporter', E: 'engines', O: 'oxygen', W: 'weapons', S: 'shields', M: 'medbay', A: 'artillery', K: 'cloaking', P: 'piloting', Q: 'drones', H: 'hacking', X: 'mindcontrol', N: 'sensors', D: 'doors' } as const;
const SPIRE: ShipLayoutDef = grid(SPIRE_ART, SPIRE_LEGEND);

const P = (hull: number, reactor: number, systems: BossDef['phases'][number]['systems'], weapons: string[], banner: string, extra: Partial<BossDef['phases'][number]> = {}) => ({ hull, reactor, systems, weapons, banner, ...extra });

const B: BossDef[] = [
  {
    id: 'throne_of_ash',
    name: 'Throne of Ash',
    title: 'Concordat Dreadnought',
    faction: 'concordat',
    style: 'concordat',
    layout: DREADNOUGHT,
    crew: ['sapien', 'sapien', 'karrukai', 'karrukai', 'vor', 'cindral', 'sapien', 'mhirsa'],
    paint: { hull: '#4a3a34', panel: '#241a16', trim: '#ff5a3d', glow: '#ffb38a' },
    lore: 'The Marshal-Tribunal\'s flagship: a foundry-world\'s worth of iron wrapped around a siege railgun. It has never retreated. The Concordat says it never will.',
    phases: [
      P(22, 16, { shields: 6, engines: 2, weapons: 8, oxygen: 2, medbay: 2, piloting: 2, sensors: 2, doors: 2, artillery: 2, drones: 2 }, ['hammerpulse', 'breacher', 'glassburst_1', 'pulse_lance_2'], 'THRONE OF ASH', { drones: ['sentry_1'], taunt: 'Marshal Vey: "Strength is the only mercy left in this galaxy."' }),
      P(22, 16, { shields: 6, engines: 2, weapons: 8, oxygen: 2, medbay: 2, piloting: 2, sensors: 2, doors: 2, artillery: 2, drones: 4, teleporter: 2 }, ['siege_rail', 'hammerpulse', 'pyre_missile'], 'IRON RESOLVE', { drones: ['sentry_2', 'picket_1'], special: ['boarding'], taunt: '"Boarding parties. Bring me their captain."' }),
      P(24, 18, { shields: 8, engines: 3, weapons: 8, oxygen: 2, medbay: 2, piloting: 2, sensors: 2, doors: 3, artillery: 3, drones: 4, cloaking: 2 }, ['siege_rail', 'sledge_2', 'breacher', 'glassburst_2'], 'NO RETREAT', { special: ['cloakCycle', 'drones'], drones: ['sentry_2', 'picket_2'], taunt: '"Then we burn together."' }),
    ],
  },
  {
    id: 'warden_prime',
    name: 'Warden Prime',
    title: 'First Seal of the Quarantine',
    faction: 'wardens',
    style: 'warden',
    layout: SPIRE,
    crew: ['warden_construct', 'warden_construct', 'warden_construct', 'warden_construct', 'warden_construct', 'warden_construct'],
    paint: { hull: '#d8d0b8', panel: '#8a8268', trim: '#3fffc8', glow: '#a8fff0' },
    lore: 'The oldest Warden: ten kilometres of pale Vyrnari ceramic that woke when the first shrine was re-sung. Its projection lance has never been observed to miss.',
    phases: [
      P(20, 14, { shields: 6, engines: 2, weapons: 7, piloting: 2, sensors: 3, doors: 3, artillery: 2, echolens: 2 }, ['warden_projection', 'ion_maul', 'rail_needle'], 'WARDEN PRIME', { special: ['wardenProjection'], taunt: '— SEAL INTEGRITY: FAILING. CONTAINMENT: RESUMING. —' }),
      P(22, 16, { shields: 6, engines: 3, weapons: 8, piloting: 2, sensors: 3, doors: 3, artillery: 3, drones: 4 }, ['warden_projection', 'mass_driver', 'phase_needle'], 'SECOND SEAL', { drones: ['picket_2', 'sentry_2'], special: ['drones', 'wardenProjection'], taunt: '— YOU CARRY THE OPEN DOOR. —' }),
      P(24, 18, { shields: 8, engines: 3, weapons: 8, piloting: 3, sensors: 3, doors: 3, artillery: 4, cloaking: 2 }, ['warden_projection', 'seraph_lance', 'ion_maul', 'rail_needle'], 'FINAL SEAL', { special: ['wardenProjection', 'cloakCycle'], taunt: '— FORGIVE US. —' }),
    ],
  },
  {
    id: 'gilded_mercy',
    name: 'Gilded Mercy',
    title: 'Flagship of Senior Auditor Ostrel Andrachen',
    faction: 'andrachen',
    style: 'andrachen',
    layout: DREADNOUGHT,
    crew: ['sapien', 'sapien', 'sarn', 'sarn', 'ombrel', 'sapien', 'argonite'],
    paint: { hull: '#3a2e4a', panel: '#1e1628', trim: '#d8b46a', glow: '#ffe0a0' },
    lore: 'A yacht the size of a cruiser, all gilt and soft carpet over a warship\'s bones. Ostrel Andrachen hosts dinners aboard. Some guests leave.',
    phases: [
      P(20, 14, { shields: 4, engines: 3, weapons: 7, oxygen: 2, medbay: 2, piloting: 2, sensors: 2, doors: 2, hacking: 2, mindcontrol: 2 }, ['gilded_lash', 'stunbolt', 'pulse_lance_2'], 'GILDED MERCY', { taunt: 'Ostrel: "Let us discuss this like civilised people. You first."' }),
      P(20, 15, { shields: 6, engines: 3, weapons: 8, oxygen: 2, medbay: 2, piloting: 2, sensors: 2, doors: 2, hacking: 3, mindcontrol: 3, teleporter: 2 }, ['gilded_lash', 'stun_torpedo', 'ion_maul'], 'THE COLLECTION', { special: ['boarding'], taunt: '"Every family has its debts. Mine simply keeps better records."' }),
      P(22, 16, { shields: 6, engines: 3, weapons: 8, oxygen: 2, medbay: 3, piloting: 2, sensors: 2, doors: 3, cloaking: 2, mindcontrol: 3 }, ['gilded_lash', 'marrow_cutter', 'stun_torpedo', 'capacitor_gun'], 'FINAL ACCOUNTING', { special: ['cloakCycle'], taunt: '"You will be remembered as a footnote. I will make sure of it."' }),
    ],
  },
  {
    id: 'root_of_silence',
    name: 'Root of Silence',
    title: 'Verdantis Purifier Ark',
    faction: 'verdantis',
    style: 'garden',
    layout: grid(SPIRE_ART, { ...SPIRE_LEGEND, L: 'hullweave' }),
    crew: ['loam', 'loam', 'ferran', 'drevant', 'sapien', 'loam', 'seren'],
    paint: { hull: '#4a6a3a', panel: '#2a3a1e', trim: '#8aff9a', glow: '#d8ffb0' },
    lore: 'A grown ark four centuries old, consecrated to one purpose: to burn the Splice Halls clean. Its hull heals faster than most weapons can wound it.',
    phases: [
      P(20, 14, { shields: 6, engines: 2, weapons: 7, oxygen: 3, medbay: 3, piloting: 2, sensors: 2, doors: 2, hullweave: 2 }, ['sporecaster', 'helix_cleaver', 'geode_slug'], 'ROOT OF SILENCE', { taunt: 'Boughspeaker Thale: "You were given a body. You chose to deface it."' }),
      P(22, 16, { shields: 6, engines: 2, weapons: 8, oxygen: 3, medbay: 3, piloting: 2, sensors: 2, doors: 3, hullweave: 3, drones: 3 }, ['sporecaster', 'gatecutter', 'rime_needle'], 'THE PRUNING', { drones: ['tinker', 'picket_1'], special: ['drones'], taunt: '"Every graft is a lie told to the Vyrnari."' }),
      P(22, 16, { shields: 8, engines: 3, weapons: 8, oxygen: 3, medbay: 3, piloting: 2, sensors: 2, doors: 3, hullweave: 3, teleporter: 2 }, ['blight_charge', 'helix_cleaver', 'geode_slug', 'sporecaster'], 'RETURN TO SEED', { special: ['boarding'], taunt: '"Then let us both return to soil."' }),
    ],
  },
  {
    id: 'grand_suture',
    name: 'Grand Suture',
    title: 'Rogue Splice Gene-Harvester',
    faction: 'splice',
    style: 'patchwork',
    layout: grid(DREADNOUGHT_ART, { ...DREAD_LEGEND, M: 'clonebay' }),
    crew: ['spliced', 'spliced', 'spliced', 'sarn', 'sarn', 'karrukai', 'argonite'],
    paint: { hull: '#7a7a5a', panel: '#4a4a32', trim: '#ff5fa2', glow: '#ffb0d8' },
    lore: 'A renegade Hall that left the Splice to harvest the Crèche Worlds\' living genomes for sale. Its surgeon-captain, Vashti Rel, believes the Vyrnari inheritance is raw material, and is in a hurry.',
    phases: [
      P(20, 14, { shields: 4, engines: 3, weapons: 7, oxygen: 2, clonebay: 2, piloting: 2, sensors: 2, doors: 2, teleporter: 2 }, ['blight_charge', 'marrow_cutter', 'splinter_pulse'], 'GRAND SUTURE', { special: ['boarding'], taunt: 'Vashti Rel: "Hold still. This will improve you."' }),
      P(20, 15, { shields: 6, engines: 3, weapons: 8, oxygen: 2, clonebay: 3, piloting: 2, sensors: 2, doors: 2, drones: 4 }, ['pulsar_spike', 'hornet_swarm', 'kindling_pulse'], 'HARVEST', { drones: ['sentry_2', 'bulldog'], special: ['drones'], taunt: '"Do you know what your genome is worth? I do."' }),
      P(22, 16, { shields: 6, engines: 3, weapons: 8, oxygen: 2, clonebay: 3, piloting: 2, sensors: 2, doors: 3, mindcontrol: 2, hacking: 2 }, ['blight_charge', 'marrow_cutter', 'breacher', 'pulsar_spike'], 'LAST INCISION', { taunt: '"Fine. I\'ll take you in pieces."' }),
    ],
  },
  {
    id: 'unanimous',
    name: 'Unanimous',
    title: 'Consilium Admiralty Flagship',
    faction: 'consilium',
    style: 'consilium',
    layout: DREADNOUGHT,
    crew: ['sapien', 'drevant', 'drevant', 'yssari', 'ferran', 'sapien', 'halene', 'hollow'],
    paint: { hull: '#c8d2de', panel: '#7d8ba0', trim: '#3d7fd9', glow: '#8fd8ff' },
    lore: 'The Admiralty\'s pride: a cathedral of a warship that has never fired in anger — until now. Its captain voted against the abandonment of the rim. She lost the vote, and she obeys.',
    phases: [
      P(20, 15, { shields: 6, engines: 2, weapons: 8, oxygen: 2, medbay: 3, piloting: 2, sensors: 3, doors: 2, drones: 3, hacking: 2 }, ['pulse_lance_2', 'ion_fork', 'helix_cleaver', 'splinter_missile'], 'UNANIMOUS', { drones: ['picket_2', 'sentry_1'], special: ['drones'], taunt: 'Admiral Osei: "I am sorry. Truly. Open fire."' }),
      P(22, 16, { shields: 8, engines: 2, weapons: 8, oxygen: 2, medbay: 3, piloting: 2, sensors: 3, doors: 3, drones: 4, teleporter: 2 }, ['pulse_lance_3', 'ion_maul', 'rail_needle'], 'CLOTURE', { drones: ['sentry_2', 'picket_2'], special: ['drones', 'boarding'], taunt: '"The motion carries."' }),
      P(22, 16, { shields: 8, engines: 3, weapons: 8, oxygen: 2, medbay: 3, piloting: 3, sensors: 3, doors: 3, cloaking: 2, artillery: 2 }, ['gatecutter', 'pulse_lance_2', 'ion_fork', 'mass_driver'], 'FINAL VOTE', { special: ['cloakCycle'], taunt: '"History will judge one of us. I hope it is me."' }),
    ],
  },
  {
    id: 'exchequer',
    name: 'The Exchequer',
    title: 'Mercatile Verge Toll-Fortress',
    faction: 'verge',
    style: 'verge',
    layout: DREADNOUGHT,
    crew: ['sapien', 'sapien', 'argonite', 'argonite', 'sarn', 'drevant', 'sapien'],
    paint: { hull: '#c8a050', panel: '#6a5020', trim: '#ffe080', glow: '#fff0b0' },
    lore: 'A toll station with engines. The Exchequer patrols the final working Gate of the Spiral and collects what is owed. Its Comptroller has never once been wrong about a number.',
    phases: [
      P(22, 15, { shields: 6, engines: 1, weapons: 8, oxygen: 2, medbay: 2, piloting: 2, sensors: 3, doors: 2, drones: 4 }, ['toll_scatter', 'arbiter_pulse', 'tithe_missile'], 'THE EXCHEQUER', { drones: ['picket_2', 'ion_sentry'], special: ['drones'], taunt: 'Comptroller Imre: "Your account is in arrears."' }),
      P(22, 16, { shields: 8, engines: 1, weapons: 8, oxygen: 2, medbay: 2, piloting: 2, sensors: 3, doors: 3, hacking: 2, drones: 4 }, ['ion_maul', 'toll_scatter', 'capacitor_gun', 'stunbolt'], 'COLLECTIONS', { drones: ['sentry_2', 'picket_2'], special: ['drones', 'reinforce'], taunt: '"Collections has been notified."' }),
      P(24, 18, { shields: 8, engines: 2, weapons: 8, oxygen: 2, medbay: 3, piloting: 2, sensors: 3, doors: 3, artillery: 3, cloaking: 2 }, ['gatefall_torpedo', 'toll_scatter', 'arbiter_pulse', 'ion_maul'], 'FORECLOSURE', { special: ['cloakCycle'], taunt: '"Everything has a price. Even this."' }),
    ],
  },
  {
    id: 'scarlet_claim',
    name: 'Scarlet Claim',
    title: 'Flagship of House Vellis',
    faction: 'vellis',
    style: 'regal',
    layout: DREADNOUGHT,
    crew: ['vellisian', 'vellisian', 'vellisian', 'sapien', 'mhirsa', 'vellisian'],
    paint: { hull: '#5a1a22', panel: '#2e0a10', trim: '#ffd88a', glow: '#ff8a8a' },
    lore: 'House Vellis\'s duelling flagship, crewed entirely by sworn blood. Lord-Regent Corvane Vellis commands it personally, and fights like a man settling a debt.',
    phases: [
      P(20, 14, { shields: 6, engines: 3, weapons: 8, oxygen: 2, medbay: 2, piloting: 2, sensors: 2, doors: 2, teleporter: 2 }, ['crowns_javelin', 'hammerpulse', 'helix_cleaver'], 'SCARLET CLAIM', { special: ['boarding'], taunt: 'Corvane Vellis: "Give me the child and live."' }),
      P(20, 15, { shields: 6, engines: 3, weapons: 8, oxygen: 2, medbay: 3, piloting: 2, sensors: 2, doors: 3, drones: 3 }, ['crowns_javelin', 'sledge_2', 'splinter_missile'], 'BLOOD RIGHT', { drones: ['sentry_2'], special: ['drones'], taunt: '"Vellis does not share."' }),
      P(22, 16, { shields: 8, engines: 3, weapons: 8, oxygen: 2, medbay: 3, piloting: 3, sensors: 2, doors: 3, artillery: 2 }, ['crowns_javelin', 'crowns_javelin', 'breaker_bolt', 'hammerpulse'], 'THE OLDER LINE', { taunt: '"Then the line ends with both of us."' }),
    ],
  },
  {
    id: 'white_cipher',
    name: 'White Cipher',
    title: 'Flagship of House Lirath',
    faction: 'lirath',
    style: 'regal',
    layout: SPIRE,
    crew: ['lirathi', 'lirathi', 'lirathi', 'ombrel', 'ombrel', 'lirathi'],
    paint: { hull: '#1e2448', panel: '#0e1226', trim: '#e8ecff', glow: '#8a9aff' },
    lore: 'Lirath\'s flagship is a spy that learned to be a warship. Spymistress Ione Lirath commands it from a chamber nobody else has ever seen.',
    phases: [
      P(18, 14, { shields: 6, engines: 4, weapons: 7, oxygen: 2, medbay: 2, piloting: 3, sensors: 3, doors: 2, hacking: 3, cloaking: 2 }, ['phase_needle', 'veilpiercer', 'ion_fork'], 'WHITE CIPHER', { special: ['cloakCycle'], taunt: 'Ione Lirath: "I already know how this ends. Do you?"' }),
      P(20, 15, { shields: 6, engines: 4, weapons: 8, oxygen: 2, medbay: 2, piloting: 3, sensors: 3, doors: 3, hacking: 3, mindcontrol: 3 }, ['veilpiercer', 'stunbolt', 'ion_tempest', 'rail_needle'], 'COUNTERSIGN', { taunt: '"Every secret has a key. You are mine."' }),
      P(22, 16, { shields: 8, engines: 4, weapons: 8, oxygen: 2, medbay: 2, piloting: 3, sensors: 3, doors: 3, cloaking: 3, hacking: 3 }, ['veilpiercer', 'phase_needle', 'ion_maul', 'rail_needle'], 'CLEARTEXT', { special: ['cloakCycle'], taunt: '"No more ciphers, then."' }),
    ],
  },
  {
    id: 'mirror',
    name: 'Mirror',
    title: 'Your Uploaded Self',
    faction: 'lattice',
    style: 'lattice',
    layout: grid(SPIRE_ART, { ...SPIRE_LEGEND, L: 'siphon', O: '' }),
    crew: ['hollow', 'hollow', 'hollow', 'hollow'],
    paint: { hull: '#e8f4ff', panel: '#9ab0c4', trim: '#3fd0ff', glow: '#c8ffff' },
    lore: 'The Lattice copied your ship, your crew, and you — every choice you made, played forward a thousand times faster. It has reached a different conclusion about the Gates.',
    phases: [
      P(20, 12, { shields: 4, engines: 3, weapons: 6, piloting: 2, sensors: 3, doors: 2, drones: 3, hacking: 2 }, ['siphon_dart', 'ion_tempest', 'leech_lance'], 'MIRROR', { special: ['mirror', 'drones'], drones: ['lattice_thread'], taunt: '"Hello. I\'m you, if you had thought it through."' }),
      P(20, 14, { shields: 6, engines: 3, weapons: 7, piloting: 2, sensors: 3, doors: 3, drones: 4, siphon: 2 }, ['substrate_net', 'cascade_pulse', 'echo_coil'], 'RECURSION', { special: ['mirror', 'drones'], drones: ['lattice_thread', 'ion_sentry'], taunt: '"I have already run this fight eleven thousand times."' }),
      P(22, 16, { shields: 6, engines: 4, weapons: 8, piloting: 3, sensors: 3, doors: 3, siphon: 3, hacking: 3 }, ['substrate_net', 'leech_lance', 'cascade_pulse', 'rail_needle'], 'CONVERGENCE', { special: ['mirror'], taunt: '"In eleven thousand runs, you never once surrendered. Neither will I."' }),
    ],
  },
  {
    id: 'kingfisher',
    name: 'Kingfisher',
    title: 'Korrin Vell, Chair of Chairs',
    faction: 'blackvein',
    style: 'pirate',
    layout: DREADNOUGHT,
    crew: ['sapien', 'sarn', 'sarn', 'ombrel', 'karrukai', 'spliced', 'cindral'],
    paint: { hull: '#2a1a22', panel: '#140a10', trim: '#ff4a6a', glow: '#ffa0b8' },
    lore: 'The Chair of Chairs flies a ship assembled from the best parts of every rival she has buried. Korrin Vell has run the Black Vein for thirty years. Nobody has ever sat in her chair and stood up again.',
    phases: [
      P(20, 14, { shields: 4, engines: 4, weapons: 8, oxygen: 2, medbay: 2, piloting: 2, sensors: 2, doors: 2, teleporter: 2, cloaking: 2 }, ['splinter_pulse', 'hornet_swarm', 'glassburst_1'], 'KINGFISHER', { special: ['boarding'], taunt: 'Korrin Vell: "You want my chair? Come and take it, sweetheart."' }),
      P(20, 15, { shields: 6, engines: 4, weapons: 8, oxygen: 2, medbay: 2, piloting: 2, sensors: 2, doors: 3, drones: 4, cloaking: 2 }, ['mote_bomb', 'sap_charge', 'sledge_2', 'splinter_missile'], 'NO QUESTIONS', { drones: ['sapper', 'sentry_2'], special: ['drones', 'cloakCycle'], taunt: '"Everybody has a price. Yours is your life."' }),
      P(22, 16, { shields: 6, engines: 4, weapons: 8, oxygen: 2, medbay: 3, piloting: 3, sensors: 2, doors: 3, hacking: 2, cloaking: 3 }, ['hornet_swarm', 'breacher', 'splinter_pulse', 'glassburst_2'], 'LAST LAUGH', { special: ['cloakCycle', 'reinforce'], taunt: '"I always win. Ask anyone. Well — ask the ones who are left."' }),
    ],
  },
  {
    id: 'the_lumen',
    name: 'The Lumen',
    title: 'The Outerlight, Arriving',
    faction: 'outerlight',
    style: 'outerlight',
    layout: SPIRE,
    crew: ['hushed', 'hushed', 'hushed', 'hushed', 'hushed', 'hushed'],
    paint: { hull: '#f0f6ff', panel: '#b8c8e0', trim: '#c58cff', glow: '#ffffff' },
    lore: 'Not a ship. A shape the Outerlight wears, made of every vessel it has taken. Looking at it directly is a choice, and not a good one.',
    phases: [
      P(22, 16, { shields: 6, engines: 3, weapons: 8, piloting: 3, sensors: 3, doors: 3, mindcontrol: 3 }, ['lumen_shard', 'veilpiercer', 'ion_tempest'], 'THE LUMEN', { special: ['outerlightPulse', 'hushField'], taunt: '[ ________ ]' }),
      P(24, 18, { shields: 8, engines: 3, weapons: 8, piloting: 3, sensors: 3, doors: 3, mindcontrol: 3, teleporter: 3 }, ['lumen_shard', 'lumen_shard', 'corona_projector'], 'THE DOOR OPENS', { special: ['outerlightPulse', 'hushField', 'boarding'], taunt: '[ we remember you ]' }),
      P(26, 20, { shields: 8, engines: 4, weapons: 8, piloting: 3, sensors: 3, doors: 3, cloaking: 3, mindcontrol: 3 }, ['lumen_shard', 'veilpiercer', 'corona_projector', 'phase_needle'], 'ARRIVAL', { special: ['outerlightPulse', 'hushField', 'cloakCycle'], taunt: '[ we are almost home ]' }),
    ],
  },
  {
    id: 'hymnal',
    name: 'Hymnal',
    title: 'Choral Cathedral-Ship',
    faction: 'choral',
    style: 'cathedral',
    layout: SPIRE,
    crew: ['choir', 'choir', 'halene', 'seren', 'whisperborn', 'graven', 'sapien'],
    paint: { hull: '#efe6cc', panel: '#b3a47a', trim: '#d9b23d', glow: '#fff3a8' },
    lore: 'The Choral Order\'s great cathedral-ship carries the Seventh Shrine\'s tuning fork — the instrument that will re-sing the last Gate. First-Speaker Anselm Vauré commands it. He has never doubted.',
    phases: [
      P(20, 15, { shields: 6, engines: 2, weapons: 7, oxygen: 2, medbay: 3, piloting: 2, sensors: 3, doors: 2, echolens: 3, drones: 3 }, ['chorale_pulse', 'hymn_cutter', 'ion_fork'], 'HYMNAL', { drones: ['mirage', 'picket_1'], special: ['drones'], taunt: 'Anselm Vauré: "Child, the Vyrnari are calling. Will you not let us answer?"' }),
      P(22, 16, { shields: 6, engines: 2, weapons: 8, oxygen: 2, medbay: 3, piloting: 2, sensors: 3, doors: 3, echolens: 3, mindcontrol: 2 }, ['first_tone', 'chorale_pulse', 'phase_needle'], 'THE SEVENTH TONE', { taunt: '"Listen. LISTEN. Can you not hear them?"' }),
      P(22, 16, { shields: 8, engines: 3, weapons: 8, oxygen: 2, medbay: 3, piloting: 3, sensors: 3, doors: 3, echolens: 3, cloaking: 2 }, ['first_tone', 'hymn_cutter', 'ion_maul', 'chorale_pulse'], 'AMEN', { special: ['cloakCycle'], taunt: '"Then may they forgive us both."' }),
    ],
  },
];

export const BOSSES: Record<string, BossDef> = Object.fromEntries(B.map((b) => [b.id, b]));
export const BOSS_LIST: BossDef[] = B;
