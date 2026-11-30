import { grid } from '../layout';
import type { ShipDef } from '../types';

// Player ships. Every ship is the protagonist of its own campaign
// (src/game/data/campaigns/<campaign>.ts): choosing a ship chooses the story.
// Layouts: nose to the right. Empty rooms ('') are free slots for systems.

const S: ShipDef[] = [
  {
    id: 'wayfarer',
    name: 'Wayfarer',
    className: 'Consilium dispatch courier',
    faction: 'consilium',
    blurb: 'A fast, honest courier carrying a sealed dispatch the Consilium does not want delivered.',
    lore: 'Wayfarer-class couriers carried the Consilium\'s mail for two hundred years: decrees, court summons, love letters, census rolls. This one carries a single sealed dispatch from a colony that went dark eleven days ago — and three different factions have already asked to buy it.',
    layout: grid(
      `
      ....aab.cc..
      eeggaabdccpp
      eegghhidjjpp
      ....hhi.....
    `,
      { a: 'weapons', b: 'sensors', c: 'shields', d: 'doors', e: 'engines', g: 'oxygen', h: 'medbay', i: '', j: '', p: 'piloting' },
    ),
    hull: 30,
    reactor: 8,
    systems: { shields: 2, engines: 2, oxygen: 1, weapons: 3, medbay: 1, piloting: 1, sensors: 1, doors: 1 },
    weapons: ['pulse_lance_1', 'splinter_missile'],
    weaponSlots: 4,
    drones: [],
    droneSlots: 2,
    augments: [],
    crew: [
      { species: 'sapien', name: 'Tavi Marsh' },
      { species: 'drevant', name: 'Kiln' },
      { species: 'yssari', name: 'Ishimel' },
    ],
    fuel: 16,
    missiles: 8,
    droneParts: 2,
    scrap: 20,
    traits: ['Balanced and forgiving', 'Consilium patrols are friendly'],
    style: 'courier',
    paint: { hull: '#c8d2de', panel: '#7d8ba0', trim: '#3d7fd9', glow: '#8fd8ff' },
    campaign: 'last_dispatch',
  },
  {
    id: 'antiphon',
    name: 'Antiphon',
    className: 'Choral echo-lensed pilgrim ship',
    faction: 'choral',
    blurb: 'A pilgrim ship with a listening lens, sent to find the Seven First-Tone Shrines.',
    lore: 'Choral ships are built around the Lens: a spire of tuned crystal that lets the Choir aboard hear the Echo clearly enough to steer by it. The Antiphon carries a First-Speaker\'s sealed commission and a crew who believe they can sing the Gates back to life.',
    layout: grid(
      `
      ..ii..aa.....
      eebbccaaddff.
      eebbccgghhffp
      ..jj..gg....p
    `,
      { a: 'echolens', b: 'oxygen', c: 'medbay', d: 'sensors', e: 'engines', f: 'shields', g: 'weapons', h: 'doors', i: '', j: '', p: 'piloting' },
    ),
    hull: 26,
    reactor: 8,
    systems: { shields: 2, engines: 2, oxygen: 1, weapons: 3, echolens: 1, medbay: 1, piloting: 1, sensors: 2, doors: 1 },
    weapons: ['chorale_pulse', 'ion_needle'],
    weaponSlots: 3,
    drones: [],
    droneSlots: 2,
    augments: ['echo_charm'],
    crew: [
      { species: 'choir', name: 'Cantor Ilse' },
      { species: 'halene', name: 'Aurel' },
      { species: 'seren', name: 'Calla' },
    ],
    fuel: 14,
    missiles: 4,
    droneParts: 2,
    scrap: 25,
    traits: ['Echo Lens: foresight evasion bursts', 'Choral shrines welcome you', 'The Unmade hunt you'],
    style: 'cathedral',
    paint: { hull: '#efe6cc', panel: '#b3a47a', trim: '#d9b23d', glow: '#fff3a8' },
    campaign: 'seven_tones',
  },
  {
    id: 'yokebreaker',
    name: 'Yoke-Breaker',
    className: 'Mhirsa Compact raider',
    faction: 'mhirsa',
    blurb: 'A Compact boarding raider on the trail of a hidden Andrachen breeder-station.',
    lore: 'Yokebreaker squadrons are the Compact\'s long memory. Each raider is crewed by volunteers who swear the same oath their grandparents swore at Freehold. This one has a ledger fragment, a name — Senior Auditor Ostrel Andrachen — and orders to bring back the truth, or nothing.',
    layout: grid(
      `
      ..AAATTSS...
      EEAAATTSSXXP
      EEFFGGWWDXXP
      ..FFGGWWN...
    `,
      { A: 'armory', T: 'teleporter', S: 'shields', E: 'engines', X: '', P: 'piloting', F: 'oxygen', G: 'medbay', W: 'weapons', D: 'doors', N: 'sensors' },
    ),
    hull: 30,
    reactor: 8,
    systems: { shields: 2, engines: 1, oxygen: 1, weapons: 3, teleporter: 1, armory: 1, medbay: 1, piloting: 1, sensors: 1, doors: 1 },
    weapons: ['sledge_1', 'splinter_missile'],
    weaponSlots: 3,
    drones: [],
    droneSlots: 2,
    augments: ['bonebreaker'],
    crew: [
      { species: 'mhirsa', name: 'Ankarr' },
      { species: 'mhirsa', name: 'Tarsa' },
      { species: 'mhirsa', name: 'Dovik' },
      { species: 'sapien', name: 'Bram Halloway' },
    ],
    fuel: 14,
    missiles: 6,
    droneParts: 1,
    scrap: 15,
    traits: ['Boarding specialists: Transpad + Armory', 'Andrachen are always hostile'],
    style: 'mhirsa',
    paint: { hull: '#8c6a54', panel: '#5a4232', trim: '#e0643a', glow: '#ffb38a' },
    campaign: 'the_ledger',
    unlock: { text: 'Reach sector 3 in any voyage.', meta: 'reached.s3' },
  },
  {
    id: 'seedvessel',
    name: 'Seedvessel',
    className: 'Verdantis grown pilgrim-hull',
    faction: 'verdantis',
    blurb: 'A living ship on a vow-bound pilgrimage through the five Crèche Worlds.',
    lore: 'Verdantis ships are grown from a single seed over forty years; this one is barely twelve, and its walls still put out leaves. A Boughspeaker has entrusted it with the Five Keys pilgrimage — and with a vow: nothing artificial may be grafted onto ship or crew.',
    layout: grid(
      `
      ..OOXXWW..
      EEOOMMWWDP
      EEHHMMSSNP
      ..HHYYSS..
    `,
      { O: 'oxygen', X: '', W: 'weapons', E: 'engines', M: 'medbay', D: 'doors', P: 'piloting', H: 'hullweave', S: 'shields', N: 'sensors', Y: '' },
    ),
    hull: 28,
    reactor: 8,
    systems: { shields: 2, engines: 2, oxygen: 2, weapons: 3, hullweave: 1, medbay: 1, piloting: 1, sensors: 1, doors: 1 },
    weapons: ['geode_slug', 'helix_cutter'],
    weaponSlots: 3,
    drones: [],
    droneSlots: 2,
    augments: ['living_sap'],
    crew: [
      { species: 'loam', name: 'Pellrun-Who-Remembers' },
      { species: 'ferran', name: 'Quartz-Who-Waits' },
      { species: 'drevant', name: 'Ember-Hand' },
    ],
    fuel: 15,
    missiles: 4,
    droneParts: 2,
    scrap: 20,
    traits: ['Hull Weave: regrows hull in combat', 'Vow: no cybernetic or Lattice augments', 'Will not crew Spliced or Hollow'],
    style: 'garden',
    paint: { hull: '#6f8a4a', panel: '#435a2a', trim: '#b8e07a', glow: '#d8ff9a' },
    campaign: 'five_gardens',
    unlock: { text: 'Reach sector 5 in any voyage.', meta: 'reached.s5' },
  },
  {
    id: 'patchwork',
    name: 'Patchwork',
    className: 'Splice composite hull',
    faction: 'splice',
    blurb: 'Six donor ships welded into one, crewed by Spliced artists out to finish the Great Graft.',
    lore: 'Patchwork was assembled in the Halls from six wrecks, and you can still read the old names under the paint. Its crew are three Spliced who believe the Collapse is an evolutionary pressure — and that the galaxy\'s only hope is to change faster than it breaks.',
    layout: grid(
      `
      ..AAAWW...
      EEOCCWWDXP
      EEOCCSSNXP
      ..BBBSS...
    `,
      { A: 'drones', W: 'weapons', E: 'engines', O: 'oxygen', C: 'clonebay', D: 'doors', X: '', P: 'piloting', S: 'shields', N: 'sensors', B: '' },
    ),
    hull: 27,
    reactor: 8,
    systems: { shields: 2, engines: 2, oxygen: 1, weapons: 3, clonebay: 1, drones: 2, piloting: 1, sensors: 1, doors: 1 },
    weapons: ['splinter_pulse', 'mote_bomb'],
    weaponSlots: 3,
    drones: ['bulldog'],
    droneSlots: 2,
    augments: [],
    crew: [
      { species: 'spliced', name: 'Mosaic' },
      { species: 'spliced', name: 'Suture' },
      { species: 'spliced', name: 'Quilt' },
    ],
    fuel: 14,
    missiles: 6,
    droneParts: 4,
    scrap: 20,
    traits: ['Clone Vat instead of medbay', 'Spliced crew with random grafts', 'Verdantis are hostile'],
    style: 'patchwork',
    paint: { hull: '#a8a08a', panel: '#6a6250', trim: '#b5ff5a', glow: '#e0ff9a' },
    campaign: 'great_graft',
    unlock: { text: 'Reach sector 5 in any voyage.', meta: 'reached.s5' },
  },
  {
    id: 'iron_lance',
    name: 'Iron Lance',
    className: 'Concordat heavy lancer',
    faction: 'concordat',
    blurb: 'A Concordat warship trialled in the Crucible: seven battles, no retreat.',
    lore: 'Lancers are the Concordat\'s pride: a spinal gun with a ship built around it. Captains who survive the Crucible — seven engagements without fleeing — join the Marshal-Tribunal\'s Iron Crucible. Most do not survive. The ones who do are rarely the same people who started.',
    layout: grid(
      `
      ..OOXXXWW...
      EEOORRRWWDPP
      EEMMRRRSSNPP
      ..MMYYYSS...
    `,
      { O: 'oxygen', X: '', W: 'weapons', E: 'engines', R: 'artillery', D: 'doors', P: 'piloting', M: 'medbay', S: 'shields', N: 'sensors', Y: '' },
    ),
    hull: 32,
    reactor: 12,
    systems: { shields: 4, engines: 1, oxygen: 1, weapons: 6, artillery: 1, medbay: 1, piloting: 1, sensors: 1, doors: 1 },
    weapons: ['hammerpulse', 'breacher'],
    weaponSlots: 4,
    drones: [],
    droneSlots: 2,
    augments: ['concordat_doctrine'],
    crew: [
      { species: 'sapien', name: 'Sergeant Hask' },
      { species: 'karrukai', name: 'Krrish' },
      { species: 'vor', name: 'Meridian' },
      { species: 'cindral', name: 'Brand' },
    ],
    fuel: 14,
    missiles: 8,
    droneParts: 0,
    scrap: 10,
    traits: ['Two shield layers and a Spinal Mount', 'Sluggish engines', 'Fleeing a fight breaks the Crucible'],
    style: 'concordat',
    paint: { hull: '#5a4a44', panel: '#2e2420', trim: '#ff5a3d', glow: '#ffb38a' },
    campaign: 'the_crucible',
    unlock: { text: 'Reach sector 7 in any voyage.', meta: 'reached.s7' },
  },
  {
    id: 'ark_wing',
    name: 'Ark-Wing',
    className: 'Drift Commune outrider',
    faction: 'drift',
    blurb: 'A Commune outrider sworn to the Long-Burn Compact: never pay a Verge toll.',
    lore: 'Outriders fly ahead of the great arks, scouting, trading, and bringing back news. Ark-Wing\'s commune, the Hearth of Small Hours, is three hundred years into a burn that ends at a star nobody has seen. The Verge wants to tax the arks. The Communes have finally decided to say no.',
    layout: grid(
      `
      ..FFXXWW..
      EEFFMMWWNP
      EEOOMMSSNP
      EEQQYYSS..
      ..QQYYDD..
    `,
      { F: 'fabricator', X: '', W: 'weapons', E: 'engines', M: 'medbay', N: 'sensors', P: 'piloting', O: 'oxygen', S: 'shields', Q: 'drones', Y: '', D: 'doors' },
    ),
    hull: 30,
    reactor: 9,
    systems: { shields: 2, engines: 3, oxygen: 2, weapons: 3, fabricator: 1, drones: 2, medbay: 1, piloting: 1, sensors: 1, doors: 1 },
    weapons: ['capacitor_gun', 'twin_needle', 'tether_hook'],
    weaponSlots: 3,
    drones: ['picket_1'],
    droneSlots: 3,
    augments: ['fuel_scoop'],
    crew: [
      { species: 'sapien', name: 'Nell Arrowsmith' },
      { species: 'yssari', name: 'Oshu' },
      { species: 'loam', name: 'Under' },
      { species: 'drevant', name: 'Hum' },
    ],
    fuel: 18,
    missiles: 4,
    droneParts: 4,
    scrap: 20,
    traits: ['Fabricator builds munitions every jump', 'Big fuel reserves', 'Verge stores refuse you'],
    style: 'ark',
    paint: { hull: '#9aa8a4', panel: '#5a6a66', trim: '#5fd6c8', glow: '#a8fff0' },
    campaign: 'long_burn',
    unlock: { text: 'Reach sector 3 in any voyage.', meta: 'reached.s3' },
  },
  {
    id: 'half_crown',
    name: 'Half-Crown',
    className: 'Vassirin duelling corvette',
    faction: 'independent',
    blurb: 'The Tainted Heir\'s own ship. Both royal houses want its passenger — alive, or not.',
    lore: 'Iolen Vellis-Lirath has been running for twenty years. Their ship was a wedding gift from one parent\'s house, refitted with the other\'s cloaking cipher: half a crown, as the joke goes in both courts. You are Iolen\'s captain. Both houses have just put a price on the ship.',
    layout: grid(
      `
      ..KKMMSS..
      EEOOMMCCDP
      EEOOWWCCXP
      ..HHWWNN..
    `,
      { K: 'cloaking', M: 'medbay', S: 'shields', E: 'engines', O: 'oxygen', C: '', D: 'doors', P: 'piloting', W: 'weapons', X: '', H: 'hacking', N: 'sensors' },
    ),
    hull: 25,
    reactor: 9,
    systems: { shields: 2, engines: 3, oxygen: 1, weapons: 3, cloaking: 1, hacking: 1, medbay: 1, piloting: 1, sensors: 2, doors: 1 },
    weapons: ['crowns_javelin', 'phase_needle'],
    weaponSlots: 3,
    drones: [],
    droneSlots: 2,
    augments: [],
    crew: [
      { species: 'lirathi', name: 'Iolen Vellis-Lirath' },
      { species: 'ombrel', name: 'Penumbra' },
      { species: 'sapien', name: 'Juno Varga' },
    ],
    fuel: 15,
    missiles: 4,
    droneParts: 2,
    scrap: 30,
    traits: ['Veil and Breach Spike from the start', 'Fragile hull', 'Vellis and Lirath hunters'],
    style: 'regal',
    paint: { hull: '#2a2440', panel: '#18142a', trim: '#e0323c', glow: '#8a9aff' },
    campaign: 'tainted_heir',
    unlock: { text: 'Reach sector 7 in any voyage.', meta: 'reached.s7' },
  },
  {
    id: 'substrate',
    name: 'Substrate',
    className: 'Lattice embodied node',
    faction: 'lattice',
    blurb: 'A Lattice node given a hull, crewed by the embodied, carrying an offer to every mind it meets.',
    lore: 'The Lattice rarely builds ships. Substrate is a node with engines: a few hundred thousand threads of uploaded minds riding in its core, and three embodied crew to speak for them. It has no oxygen system. It does not need one. It has been sent to learn why the Gates the Lattice lives on are dying.',
    layout: grid(
      `
      .QQWWII..
      EQQXXIINP
      EHHXXSSDP
      .HHYYSS..
    `,
      { Q: 'drones', W: 'weapons', I: 'siphon', E: 'engines', X: '', N: 'sensors', P: 'piloting', H: 'hacking', S: 'shields', D: 'doors', Y: '' },
    ),
    hull: 26,
    reactor: 8,
    systems: { shields: 2, engines: 2, weapons: 3, siphon: 1, drones: 2, hacking: 1, piloting: 1, sensors: 2, doors: 1 },
    weapons: ['leech_lance', 'ion_tempest'],
    weaponSlots: 3,
    drones: ['lattice_thread'],
    droneSlots: 2,
    augments: ['threadlink'],
    crew: [
      { species: 'hollow', name: 'Second Wren' },
      { species: 'hollow', name: 'Unthreaded' },
      { species: 'argonite', name: 'Galena' },
    ],
    fuel: 14,
    missiles: 2,
    droneParts: 5,
    scrap: 20,
    traits: ['No oxygen system — crew don\'t breathe', 'Siphon Core drains enemy power', 'Verdantis are hostile'],
    style: 'lattice',
    paint: { hull: '#d8e4ea', panel: '#8a9aa6', trim: '#3fd0ff', glow: '#9ff6ff' },
    campaign: 'the_offer',
    unlock: { text: 'Win any campaign.', meta: 'won.any' },
  },
  {
    id: 'sealwalker',
    name: 'Sealwalker',
    className: 'Warden-salvage runner',
    faction: 'independent',
    blurb: 'A salvage runner built around a stolen Warden ward-core. The Wardens want it back.',
    lore: 'Nobody salvages a Warden. Devi Rook did, or salvaged most of one, and built a ship around the ward-projector she pulled from its corpse. The relic at its heart still hums on a Warden frequency. They can hear it. They are coming.',
    layout: grid(
      `
      ..OOXX...
      EERRWWSNP
      EERRWWSDP
      ..MMYY...
    `,
      { O: 'oxygen', X: '', E: 'engines', R: 'ward', W: 'weapons', S: 'shields', N: 'sensors', P: 'piloting', D: 'doors', M: 'medbay', Y: '' },
    ),
    hull: 24,
    reactor: 9,
    systems: { shields: 2, engines: 3, oxygen: 1, weapons: 2, ward: 1, medbay: 1, piloting: 1, sensors: 1, doors: 1 },
    weapons: ['rail_needle', 'ion_needle'],
    weaponSlots: 3,
    drones: [],
    droneSlots: 2,
    augments: ['vyrnari_shard'],
    crew: [
      { species: 'sapien', name: 'Devi Rook' },
      { species: 'graven', name: 'Keeper' },
      { species: 'ombrel', name: 'Lull' },
    ],
    fuel: 15,
    missiles: 4,
    droneParts: 2,
    scrap: 25,
    traits: ['Ward Projector soaks damage (even missiles)', 'Vyrnari Shard: the Wardens hunt you', 'Small and quick'],
    style: 'warden',
    paint: { hull: '#bdb59a', panel: '#7a7258', trim: '#3fffc8', glow: '#a8fff0' },
    campaign: 'wardens_eye',
    unlock: { text: 'Win any campaign.', meta: 'won.any' },
  },
  {
    id: 'shrike',
    name: 'Shrike',
    className: 'Black Vein hunter',
    faction: 'blackvein',
    blurb: 'A smuggler\'s hunter-hull. Fast guns, extra hardpoints, and a contract that says "no questions".',
    lore: 'Black Vein shipwrights build for a single customer at a time and never write anything down. Shrike was built for a Chair who died before taking delivery, and was won by Sabe Kincaid in a card game that three people remember differently. It has one more hardpoint than it should.',
    layout: grid(
      `
      ..TTWWW..
      EEOMMSSDP
      EEOMMSSNP
      ..XXYY...
    `,
      { T: 'teleporter', W: 'weapons', E: 'engines', O: 'oxygen', M: 'medbay', S: 'shields', D: 'doors', P: 'piloting', N: 'sensors', X: '', Y: '' },
    ),
    hull: 27,
    reactor: 9,
    systems: { shields: 2, engines: 2, oxygen: 1, weapons: 4, teleporter: 1, medbay: 1, piloting: 1, sensors: 1, doors: 1 },
    weapons: ['splinter_pulse', 'twin_needle', 'splinter_missile'],
    weaponSlots: 4,
    drones: [],
    droneSlots: 2,
    augments: ['false_transponder'],
    crew: [
      { species: 'sapien', name: 'Sabe Kincaid' },
      { species: 'sarn', name: 'Hask-and-Mur' },
      { species: 'ombrel', name: 'Gloam' },
    ],
    fuel: 14,
    missiles: 6,
    droneParts: 1,
    scrap: 35,
    mods: { projectileSpeed: 20 },
    traits: ['Four weapon hardpoints', 'Projectiles 20% faster', 'Black Vein stores give a discount'],
    style: 'shrike',
    paint: { hull: '#3a2a30', panel: '#1e1418', trim: '#c43c5a', glow: '#ff8aa8' },
    campaign: 'no_questions',
  },
  {
    id: 'echo_veil',
    name: 'Echo-Veil',
    className: 'Whisperborn rift-tuned skiff',
    faction: 'choral',
    blurb: 'A rift-tuned skiff carrying a Whisperborn who has started seeing coordinates no map contains.',
    lore: 'Echo-Veil was built by a Choral cell that broke with the Order over one question: what if the visions are directions? Its hull is tuned to the Echo-rift frequencies a Whisperborn is born in. Sometimes, for a heartbeat, the ship is not entirely in this universe — and a shot passes through where it was.',
    layout: grid(
      `
      ..KKDDWW..
      EEKKLLWWNP
      EEOOLLSSZP
      ..MMYYSS..
    `,
      { K: 'cloaking', D: 'doors', W: 'weapons', E: 'engines', L: 'echolens', N: 'sensors', P: 'piloting', O: 'oxygen', S: 'shields', Z: '', M: 'medbay', Y: '' },
    ),
    hull: 24,
    reactor: 9,
    systems: { shields: 2, engines: 2, oxygen: 1, weapons: 3, echolens: 1, cloaking: 1, medbay: 1, piloting: 1, sensors: 2, doors: 1 },
    weapons: ['phase_needle', 'ion_fork'],
    weaponSlots: 3,
    drones: [],
    droneSlots: 2,
    augments: [],
    crew: [
      { species: 'whisperborn', name: 'Augur' },
      { species: 'choir', name: 'Vesper' },
      { species: 'yssari', name: 'Aelu' },
    ],
    fuel: 15,
    missiles: 2,
    droneParts: 2,
    scrap: 25,
    mods: { phaseDodge: 1 },
    traits: ['Phases through the first hit of each fight', 'Echo Lens + Veil', 'The Unmade and the Hushed hunt you'],
    style: 'veil',
    paint: { hull: '#5a5478', panel: '#36304e', trim: '#d0c0ff', glow: '#fff3c4' },
    campaign: 'awakening',
    unlock: { text: 'Win two different campaigns.', meta: 'wins:2' },
  },
  {
    id: 'cinder_crown',
    name: 'Cinder-Crown',
    className: 'Unmade ritual-scarred cutter',
    faction: 'unmade',
    blurb: 'An Unmade cutter, ritually scarred, sent to close the Gates the Choral Order is reopening.',
    lore: 'Unmade crews burn their ship\'s name off the hull before their first mission, and paint the scar gold. Cinder-Crown has three scars. Its deacon says the Vyrnari closed the doors to save us, and that every shrine the Order re-sings is a key turning in a lock that should stay shut. They may be right.',
    layout: grid(
      `
      ..XXXWW..
      EEOOHWWDP
      EEMMHSSNP
      ..YYYSS..
    `,
      { X: '', W: 'weapons', E: 'engines', O: 'oxygen', H: 'hacking', D: 'doors', P: 'piloting', M: 'medbay', S: 'shields', N: 'sensors', Y: '' },
    ),
    hull: 26,
    reactor: 8,
    systems: { shields: 2, engines: 2, oxygen: 1, weapons: 3, hacking: 1, medbay: 1, piloting: 1, sensors: 1, doors: 1 },
    weapons: ['hush_charge', 'kindling_pulse'],
    weaponSlots: 3,
    drones: [],
    droneSlots: 2,
    augments: ['accelerant'],
    crew: [
      { species: 'sapien', name: 'Deacon Moro' },
      { species: 'cindral', name: 'Pyre' },
      { species: 'ombrel', name: 'Wane' },
    ],
    fuel: 14,
    missiles: 6,
    droneParts: 1,
    scrap: 20,
    traits: ['Breach Spike and fire weapons', 'The Choral Order is hostile', 'Most stores charge you more'],
    style: 'cinder',
    paint: { hull: '#2e2a30', panel: '#18161a', trim: '#d9a03d', glow: '#ff9a3d' },
    campaign: 'the_heresy',
    unlock: { text: 'Win two different campaigns.', meta: 'wins:2' },
  },
];

export const SHIPS: Record<string, ShipDef> = Object.fromEntries(S.map((s) => [s.id, s]));
export const SHIP_LIST: ShipDef[] = S;
