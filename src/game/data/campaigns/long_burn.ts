import type { CampaignDef, ChoiceDef, EventDef } from '../../types';

// The Long Burn — the Ark-Wing's campaign.
// Shared world with the_ledger and no_questions: the Halcyon Toll and the
// Tallyhouse (the Shrike's handoff at Halcyon's Widow), Korrin Vell and her
// brother Emrys (contract 0-4471), Halloway & Daughters, Comptroller Imre
// Halcyon, Senior Auditor Ostrel Andrachen and his niece Wenna, who mailed
// the ledger pages to Freehold.

const NELL = { name: 'Nell Arrowsmith', species: 'sapien', faction: 'drift' } as const;
const MAGS = { name: 'Convenor Mags Wetherell', species: 'sapien', faction: 'drift' } as const;
const SLOW_GLASS = { name: 'Navigator Slow-Glass', species: 'ferran', faction: 'drift' } as const;
const KORRIN = { name: 'Korrin Vell', species: 'vellisian', faction: 'blackvein' } as const;
const IMRE = { name: 'Comptroller Imre Halcyon', species: 'sapien', faction: 'verge' } as const;
const SABE = { name: 'Sabe Kincaid', species: 'sapien', faction: 'blackvein' } as const;

const UNITE = { 'long_burn.communes': 1 };
const POWER = { 'long_burn.power': 1 };
const EVIDENCE = { 'long_burn.evidence': 1 };

// ───────────────────────────── sectors 1–3 ─────────────────────────────

const E1: EventDef[] = [
  {
    id: 'long_burn.compact',
    title: 'The Long-Burn Compact',
    speaker: MAGS,
    text: `Every outrider swears the Long-Burn Compact on the Hearth's oldest deck, under the window where the first navigators chalked their course: a star nobody has seen, three hundred years behind them and a hundred and eighty to go. *We carry our home. We owe no Gate. We pay no toll.*

Nell has sworn it before; she's an outrider born. This time the whole Hearth has come to watch, because this time the Verge has sent a bill.

Convenor Mags Wetherell, seventy-four and chosen by lot this year, holds out the old brass compass the Compact is sworn on. "Captain," she says. "It's a promise to people who aren't born yet. Don't make it if you can't keep it."`,
    choices: [
      {
        text: 'Swear it as written.',
        then: {
          text: `You put your hand on the compass. Its needle has pointed at the same unseen star for three centuries. Nell grins. Hum takes off his heat-mask, which for a Drevant is applause. Under releases a faint cloud of spores that smells of rain on warm bread, and two hundred children sneeze at once. The Hearth cheers anyway.`,
          effects: { flag: 'long_burn.sworn', rep: { drift: 1 } },
        },
      },
      {
        text: '(Loam) Ask Under what the first navigators actually said.',
        req: { species: 'loam', crewNamed: 'Under' },
        then: {
          text: `Under was here, after a fashion — spores in the first hydroponics trays, three hundred years ago. "They said a fourth thing," Under says slowly, in the voice of a colony remembering. "*And we will charge no toll.* They were very poor. They didn't want to become what they left." Mags writes the line down. Half the deck goes quiet. It isn't in any copy of the Compact still aboard.`,
          effects: { flag: ['long_burn.sworn', 'long_burn.first_words'], rep: { drift: 1 }, log: 'Under remembered the lost fourth line of the Long-Burn Compact.' },
        },
      },
      {
        text: "Swear it — and promise to bring the Hearth through whole.",
        then: {
          text: `"That's not in the Compact," Mags says. "I'll write it down anyway." She does, in the margin of the Hearth's logbook, in a firm hand, with the date. Nell looks at you sideways. "You know she'll hold you to it," she says. "She holds everyone to everything. She's held me to a promise I made when I was six."`,
          effects: { flag: ['long_burn.sworn', 'long_burn.promised_hearth'], mods: { repairSpeed: 10 } },
        },
      },
    ],
  },
  {
    id: 'long_burn.hearth',
    title: 'The Hearth Votes',
    speaker: IMRE,
    text: `The Assembly fills the great hydroponic bay: thirty-one thousand people standing among the bean-vines, because there is nowhere else big enough. On the screen above them, Comptroller Imre Halcyon reads the bill.

"The arks have used Halcyon's star for gravity assist for three centuries without charge. The free period has ended. The Hearth of Small Hours masses four point one million tonnes. At six labour-years per hundred tonnes, the toll is two hundred and forty-six thousand labour-years, payable by instalment. Your population could discharge it in a little under eight years." He folds his hands. "I am never wrong about a number."

The vote takes nine hours. For the first time in its history the Hearth refuses a stationary power outright. Then, because nobody has done this before, they look at the Ark-Wing to find out what refusing means.`,
    choices: [
      {
        text: 'Carry word to the other Communes. We need allies.',
        then: {
          text: `"Three Communes, minimum," Nell says, already plotting courses. "One ark, they pick off. Three, they have to negotiate. Ten, and they start wondering what happens to Halcyon when the arks stop slinging round it." Mags gives you a bundle of letters sealed with Hearth wax, and a list of arks that owe the Hearth favours. It's a short list.`,
          effects: { flag: 'long_burn.called_communes', fuel: 2 },
        },
      },
      {
        text: 'Tell the Comptroller no, on the open channel.',
        then: {
          text: `"Refusal noted," says Imre. "Interest accrues at four point two percent." He doesn't look surprised. An hour later a Verge assessor drops out of a jump and begins bolting toll beacons to the Hearth's hull, politely, under writ.`,
          effects: { rep: { verge: -2, drift: 1 } },
          fight: { faction: 'verge', template: 'scout', strength: 0, name: 'Surety', surrender: true },
          win: { text: `The assessor breaks apart. Hum spends the next day prying its toll beacons off the Hearth's hull and gives one to every child who helped. They make excellent whistles.`, effects: { loot: 'low' } },
          surrender: { text: `The assessor surrenders and takes its beacons back with it, embarrassed. Imre will have the cost of every bolt on your account by morning.`, effects: { loot: 'low' } },
        },
      },
      {
        text: '(Yssari) Have Oshu read the Assembly as it votes.',
        req: { species: 'yssari', crewNamed: 'Oshu' },
        then: {
          text: `Oshu's skin flickers slow blue as the hands go up. "A third of them are lying when they vote no," Oshu says quietly. "Not to Imre. To themselves. They're afraid. When it gets hard they'll want a way out, and they'll want it to be someone else's fault." Oshu's lights dim. "They're not wrong to be afraid."`,
          effects: { flag: 'long_burn.oshu_warned' },
        },
      },
    ],
  },
  {
    id: 'long_burn.delivery',
    title: 'The Patience of Ice',
    speaker: SLOW_GLASS,
    text: `The *Patience of Ice* is the oldest ark anyone in the Drift knows of, and the quietest. It has never used a Gate. It accepts no visitors. It trades by drone, and its drones are older than the Consilium. The Hearth's delivery is reactor-moderator rods the Patience ordered forty years ago, finally made.

A Ferran navigator meets you at the airlock in a frost-rimed suit, moving at the speed of glaciers. "Forty years," says Slow-Glass. "Not late. We said we were not in a hurry."

The Patience might join the refusal, if the Ark-Wing can answer one question. "Why should we care what the Verge charges at Gates? We have never used one."`,
    choices: [
      {
        text: "Because they'll toll the stars next. Halcyon is just the first.",
        then: {
          text: `Slow-Glass considers this for four minutes. Nobody interrupts; you don't interrupt a Ferran thinking. "Yes," Slow-Glass says at last. "They charge for the dark between the lights now. Soon they will charge for the dark itself." The Patience's drones fall in behind the Ark-Wing. It is the first time anyone can remember them following anything.`,
          effects: { counter: UNITE, flag: 'long_burn.patience_joined', rep: { drift: 1 } },
        },
      },
      {
        text: '(Loam) Let Under answer in spores.',
        req: { species: 'loam', crewNamed: 'Under' },
        then: {
          text: `Under exhales a slow cloud into the Patience's airlock. Somewhere deep in the ark, something answers in kind. Under goes very still. "They're kin," Under says. "My colony came from their trays, four hundred years ago. They remember the Hearth being *born*." Slow-Glass bows, a process taking most of a minute. The Patience joins the refusal without another word.`,
          effects: { counter: UNITE, flag: ['long_burn.patience_joined', 'long_burn.under_kin'], rep: { drift: 1 } },
        },
      },
      {
        text: '(Fabricator) Fabricate forty more years of rods while we wait.',
        req: { system: 'fabricator' },
        then: {
          text: `The Fabricator runs for nine hours, chewing through drone stock and spare plating, and turns out moderator rods enough for another forty years. Slow-Glass touches one with a crystalline hand. "Now we are in your debt," the navigator says. "We dislike that. We will pay it." The Patience joins the refusal and sends a gift: a maintenance drone older than the Verge.`,
          effects: { counter: UNITE, flag: 'long_burn.patience_joined', droneParts: -2, drone: 'tinker', rep: { drift: 1 } },
        },
      },
      {
        text: "Leave the rods. We need the Communes that use Gates.",
        then: {
          text: `"Then we wish you a long burn," says Slow-Glass, without rancour, and closes the airlock with geological patience. Nell watches the old ark recede. "They'll outlast the Verge anyway," she says. "Probably outlast us."`,
          effects: { flag: 'long_burn.patience_declined' },
        },
      },
    ],
  },
  {
    id: 'long_burn.defence',
    title: 'The Common Table',
    speaker: { name: 'Convenor Tobiah Fenwright', species: 'sapien', faction: 'drift' },
    text: `The *Common Table* is famous for two things: its kitchens, which feed passing ships for the price of a story, and its debts, which are considerable.

A Verge collector, the *Collateral*, has clamped onto its hull with a writ of distraint and is cutting the Table's drive housing loose, to tow away against Halcyon arrears the Table hasn't incurred yet. "Pre-emptive collection," the collector's captain says. "Entirely legal."

Convenor Tobiah Fenwright, a vast man in an apron, hails the Ark-Wing with flour on his hands. "If they take the drive, we stop. If we stop, we're a station. And then we're theirs."`,
    choices: [
      {
        text: 'Cut the clamps. Then deal with the Collateral.',
        then: {
          fight: { faction: 'verge', template: 'gunship', strength: 1, name: 'Collateral', surrender: true },
          win: { text: `The Collateral drifts off the Table's hull trailing severed clamp-cables. Fenwright feeds the Ark-Wing's crew until Hum has to be carried back aboard. The Table joins the refusal by unanimous Assembly vote, which Fenwright says has never happened before about anything, including soup.`, effects: { counter: UNITE, flag: 'long_burn.table_joined', rep: { drift: 2 }, loot: 'mid' } },
          surrender: { text: `The collector's captain surrenders, files a complaint, and leaves. The Table joins the refusal by unanimous vote. Fenwright sends a pie after the Collateral, out of spite.`, effects: { counter: UNITE, flag: 'long_burn.table_joined', rep: { drift: 2 }, loot: 'mid' } },
        },
      },
      {
        text: '(Grav weapon) Hook the collector and drag it off the hull.',
        req: { weaponFamily: 'grav' },
        then: {
          text: `The tether bites into the Collateral's flank and the Ark-Wing burns hard the other way. Clamps shear. Cutting rigs tumble. The collector comes off the Table's hull like a tick off a dog, furious and spinning, and turns to fight with half its systems still reeling.`,
          fight: { faction: 'verge', template: 'gunship', strength: 0, name: 'Collateral', surrender: true },
          win: { text: `Fenwright feeds you until nobody can move. The Table joins the refusal by unanimous vote, a first in its history, and Hum is presented with a ladle, engraved, for services to soup.`, effects: { counter: UNITE, flag: 'long_burn.table_joined', rep: { drift: 2 }, loot: 'mid' } },
          surrender: { text: `The collector surrenders and leaves. The Table joins the refusal. Fenwright sends a pie after the Collateral, out of spite.`, effects: { counter: UNITE, flag: 'long_burn.table_joined', rep: { drift: 2 }, loot: 'mid' } },
        },
      },
      {
        text: '(Defense drone) Park the picket over the cutting crews and let it work.',
        req: { droneKind: 'defense' },
        then: {
          text: `The picket drone shoots every cutting torch off the Table's hull, one after another, with the dumb persistence of a machine that doesn't know it's being rude. After the fourth torch the collector's captain files a protest and leaves, rather than explain the losses to Halcyon. The Table joins the refusal and names a soup after the drone.`,
          effects: { counter: UNITE, flag: 'long_burn.table_joined', rep: { drift: 2, verge: -2 } },
        },
      },
      {
        text: "Pay the Table's arrears. Nobody needs to get hurt.",
        req: { scrap: 80 },
        then: {
          text: `The collector unclamps, satisfied. The Table is grateful and joins the refusal, though Fenwright can't quite meet your eye. Nell can. "You paid the Verge," she says. "We swore. Three days ago, on the compass." She doesn't speak to you again until the next sector. Somewhere on the Exchequer, a number moves.`,
          effects: { scrap: -80, counter: UNITE, flag: ['long_burn.table_joined', 'long_burn.paid_verge'], rep: { drift: -2, verge: 2 } },
        },
      },
    ],
  },
  {
    id: 'long_burn.mediation',
    title: 'The Ninth Generation',
    text: `The *Ninth Generation* died eighty years ago: a Commune ark whose drive failed in the void between stars. It has drifted toward Halcyon ever since with its dead still aboard, and now it has arrived, and two Communes want it.

The *Slow Mercy*, a Choral Commune, wants to tow it to a shrine-world and sing its dead to rest. The *Wayless* — a Commune that voted, by Assembly, to fly with the Black Vein — wants its hull, its reactor and its forty thousand tonnes of metal.

Both have guns pointed at the other. Both have agreed, grudgingly, to let the Ark-Wing decide. Neither will join the refusal if it loses.`,
    choices: [
      {
        text: 'The Slow Mercy takes it. The dead come first.',
        then: {
          text: `The *Slow Mercy*'s cantors sing as the tow-cables go on: a long, low chord that makes the Ark-Wing's hull hum in sympathy. The *Wayless* leaves without a word, which for a pirate Commune is a declaration. The Mercy joins the refusal. Their cantor sends you a blessing and a jar of honey.`,
          effects: { counter: UNITE, flag: ['long_burn.mercy_joined', 'long_burn.wayless_angry'], rep: { choral: 1 } },
        },
      },
      {
        text: 'The Wayless takes it. The living need metal.',
        then: {
          text: `The *Wayless*'s salvage crews have the reactor out in a day and the hull in sections by the end of the week. The *Slow Mercy*'s cantors hold a service from a distance, voices thin over the comm, and then go home. The Wayless joins the refusal, and mentions, in passing, that it knows someone at Kingfisher who'd like to meet you.`,
          effects: { counter: UNITE, flag: ['long_burn.wayless_joined', 'long_burn.mercy_angry'], rep: { blackvein: 1 } },
        },
      },
      {
        text: '(Loam) Ask Under what the dead wanted.',
        req: { species: 'loam', crewNamed: 'Under' },
        then: {
          text: `Under goes aboard the dead ark alone and comes back hours later, quiet. "They left instructions," Under says. "Commune dead go back to the soil and the hull. They wanted to be *used*." The Mercy's cantor weeps, then agrees: the Wayless strips the hull while the Mercy sings, and the metal goes to both. It's the strangest funeral anyone has seen. Both Communes join the refusal.`,
          effects: { counter: { 'long_burn.communes': 2 }, flag: ['long_burn.mercy_joined', 'long_burn.wayless_joined'], rep: { drift: 2 } },
        },
      },
      {
        text: '(Yssari) Let Oshu ask each side what they really want.',
        req: { species: 'yssari', crewNamed: 'Oshu' },
        then: {
          text: `Oshu talks to the Wayless's salvage boss for ten minutes and the Mercy's cantor for twenty. "The Wayless want the reactor to sell to Kingfisher," Oshu reports. "Not the hull. The Mercy want the ark's navigation archive — eighty years of Gate-free routes — and the dead." Split that way, nobody loses. Both Communes join the refusal, each convinced they got the better half.`,
          effects: { counter: { 'long_burn.communes': 2 }, flag: ['long_burn.mercy_joined', 'long_burn.wayless_joined'], rep: { drift: 1 } },
        },
      },
    ],
  },
  {
    id: 'long_burn.halcyon_toll',
    title: 'The Halcyon Toll',
    speaker: SABE,
    text: `Halcyon Gate is the last working Gate in the outer Spiral, and the Exchequer sits across its mouth: a toll station with engines, gold and enormous. Around the Gate's anchor rings turns the Tallyhouse, where people who couldn't pay in scrap pay in years, scraping gate-rime off Vyrnari metal with brass chits around their necks. This is what the Hearth's bill looks like when it's paid.

The Ark-Wing has sat at Halcyon's Widow, the cold outer moon, for two days, refusing. Then a Black Vein hunter-hull with a hardpoint too many drops in beside you, and a sharp young voice comes on the channel.

"Sabe Kincaid. I own this ship. I've got thirty-one people in a hold built for crates and nowhere to take them that doesn't have a Gate. You've got an ark that doesn't need one."`,
    choices: [
      {
        text: 'Take them. All thirty-one.',
        then: {
          text: `"We don't pay tolls," Nell tells the Shrike. "Not to the Verge, and not to you." "I wasn't going to charge *you*," says Sabe. The transfer has barely started when a Verge collector drops out of a jump with its guns already hot. It has followed the Shrike from the Tallyhouse, and it has seen where the people are going.`,
          effects: { rep: { verge: -3, drift: 1 }, flag: 'long_burn.took_workers' },
          fight: { faction: 'verge', template: 'cruiser', strength: 2, name: "Exchequer's Hand" },
          win: { text: `The Exchequer's Hand drifts away venting gold-flecked atmosphere. Sabe whoops on the open channel like a child at a fair. "*That's* how you do it," they shout, to nobody. Thirty-one people begin to cross the gap.`, effects: { loot: 'high' }, next: 'long_burn.handoff' },
          fled: { text: `The Ark-Wing and the Shrike scatter and regroup on the Widow's far side. The collector loses the scent. Thirty-one people cross the gap in a hurry.`, effects: { hull: -5 }, next: 'long_burn.handoff' },
        },
      },
      {
        text: 'Take them — and the Hearth charges berth fees. Commune passage was never free.',
        then: {
          text: `"Berths cost," Nell says, reading from the Hearth's own schedule, and not liking it. "Water, air, a share of the work." Sabe laughs out loud. "Look at that," they say. "A toll." Then a Verge collector drops out of a jump, guns already hot, and nobody laughs.`,
          effects: { rep: { verge: -3 }, counter: POWER, flag: ['long_burn.took_workers', 'long_burn.charged_berths'] },
          fight: { faction: 'verge', template: 'cruiser', strength: 2, name: "Exchequer's Hand" },
          win: { text: `The collector breaks off, burning. Thirty-one people cross the gap, and begin, immediately, doing arithmetic about berth fees, the way you do after years of being charged for air. Nell can't look at any of them. Sabe, on the Shrike's channel, is still laughing.`, effects: { loot: 'high' }, next: 'long_burn.handoff' },
          fled: { text: `You scatter, regroup on the Widow's dark side and lose the collector. Thirty-one people cross the gap in a hurry, clutching bundles, not looking down. Nell counts them twice.`, effects: { hull: -5 }, next: 'long_burn.handoff' },
        },
      },
      {
        text: "(Engines) Run the transfer under full burn. Nothing the Verge has can keep up.",
        req: { system: 'engines', systemLevel: 3 },
        random: [
          {
            weight: 2,
            text: `The Ark-Wing and the Shrike lash together and burn for the Widow's shadow at a speed that makes Hum swear in three languages. The collector that drops in behind you finds only exhaust. "We don't pay tolls," Nell tells Sabe afterwards. "I wasn't going to charge *you*," says Sabe.`,
            effects: { rep: { verge: -2, drift: 1 }, flag: 'long_burn.took_workers' },
            next: 'long_burn.handoff',
          },
          {
            weight: 1,
            text: `You're fast. The collector was already waiting at the Widow; Imre Halcyon is never wrong about a number, and he guessed the number of places a smuggler can run. Hum swears in three languages and powers the guns.`,
            effects: { rep: { verge: -3, drift: 1 }, flag: 'long_burn.took_workers' },
            fight: { faction: 'verge', template: 'cruiser', strength: 2, name: "Exchequer's Hand" },
            win: { effects: { loot: 'high' }, next: 'long_burn.handoff' },
            fled: { effects: { hull: -5 }, next: 'long_burn.handoff' },
          },
        ],
      },
      {
        text: "Refuse. If the Verge finds smuggled contracts aboard an ark, every Commune pays.",
        then: {
          text: `Sabe is quiet for a moment. "Fair," they say. "Wrong, but fair." The Shrike peels away toward the Veins with thirty-one people and nowhere to put them. Nell watches it go and doesn't say anything for an hour. Then she says, "We could have," and goes to her bunk.`,
          effects: { flag: 'long_burn.refused_shrike' },
        },
      },
    ],
  },
  {
    id: 'long_burn.handoff',
    title: "Halcyon's Widow",
    speaker: NELL,
    text: `Thirty-one people cross the gap between the ships in suits borrowed from both crews. Hum counts them aboard by touch, one hand on each shoulder. Most have scraper's scars on their wrists from the harness. One of them laughs every time she sees a window and can't stop.

An Argonite rime-scraper stays behind on the Shrike — "somebody should keep them honest," Sabe reports. A broad Mhirsa woman with harness scars on both wrists stays on the Ark-Wing's ramp after the others have gone through to the Hearth's shuttle.

"Kezza," she says. "Eleven years on the rings. I can shoot. Do outriders need a gunner?"`,
    choices: [
      {
        text: 'Welcome aboard, Kezza. And record what she saw.',
        then: {
          text: `Kezza moves into the gunnery bay and doesn't come out for a day. When she does, she sits with Oshu and a recorder and talks for three hours: the shifts, the rime-cough, the arrears for air, the contracts that went out of the registry and never came back. "Sold on," she says. "Every year, a few. To a clearance firm. Nobody knew where." Oshu keeps every word.`,
          effects: { crew: { species: 'mhirsa', name: 'Kezza' }, flag: 'long_burn.kezza', counter: EVIDENCE, meta: 'long_burn.shrike_handoff' },
        },
      },
      {
        text: 'Send her to the Hearth with the others. Ask them all to testify.',
        then: {
          text: `Kezza shrugs, as if she's used to being told where to go, and follows the others. On the Hearth, eleven of the thirty-one agree to testify on record. The other twenty are too frightened. "The Verge has a long memory," one says. "Longer than yours," says Mags, and records the eleven anyway.`,
          effects: { counter: EVIDENCE, meta: 'long_burn.shrike_handoff', rep: { drift: 1 } },
        },
      },
    ],
  },
];

// ───────────────────────────── sectors 4–6 ─────────────────────────────

const WENNA = { name: 'Wenna Andrachen', species: 'sapien', faction: 'andrachen' } as const;

const PACT_CHOICES: ChoiceDef[] = [
  {
    text: 'Accept. We need the guns.',
    then: {
      text: `Korrin signs with a flourish and makes Nell sign twice, "for luck." Ten years of Black Vein cargo through the Drift's long-burn lanes, unopened. A first copy of the registry. In exchange, when the Ark-Wing calls, Vein guns come. On the way back to the ship Oshu says nothing at all, which from an Yssari is a lecture.`,
      effects: { flag: 'long_burn.korrin_pact', counter: POWER, rep: { blackvein: 3, verge: -1 }, log: 'Signed a pact with Korrin Vell.' },
    },
  },
  {
    text: "Refuse. The Communes don't trade one master for another.",
    then: {
      text: `"Masters?" Korrin is delighted. "Sweetheart, I'm a *customer*." She lets you go with a bottle of something old and a standing invitation. "When you're losing," she says, "and you will be, the offer gets more expensive. Don't wait too long."`,
      effects: { rep: { blackvein: -1 }, flag: 'long_burn.refused_korrin' },
    },
  },
];

const E2: EventDef[] = [
  {
    id: 'long_burn.solid_ground',
    title: 'Solid Ground',
    speaker: NELL,
    text: `The Ark-Wing's drive housing needs a weld the ship can't do in vacuum, and the nearest pressurised dock in the Veins is on the surface of a rogue planet: a cold black world with a Vein bar dug into its crust, and real gravity. Real ground.

Nell has never set foot on a planet. She stands at the top of the ramp in her suit, looking at the horizon as if it might fall on her. "It just goes on," she says. "Where does it stop?"

Hum, who has no eyes and has been to forty worlds, says: "It doesn't. That's the trick. It curves."`,
    choices: [
      {
        text: 'Walk down with her.',
        then: {
          text: `You go down the ramp side by side. Nell's first step on a planet is very small and very careful, as though the ground might be a trick. Her second is a jump, to see what happens. She lands, and laughs inside her helmet, and then sits down abruptly on the black rock because her knees have decided this is all too much. You sit with her until the weld is done.`,
          effects: { flag: 'long_burn.nell_walked', mods: { crewXp: 10 } },
        },
      },
      {
        text: '(Loam) Let Under go first.',
        req: { species: 'loam', crewNamed: 'Under' },
        then: {
          text: `Under walks down and kneels and pushes fingers into the frozen dust. "Nothing living," Under says. "It's lonely." Under leaves a pinch of itself in a crack in the rock, out of courtesy. Nell comes down to keep Under company and only notices she's standing on a planet when she's already been doing it for ten minutes. "Oh," she says. "Oh, that's *awful*." She's grinning.`,
          effects: { flag: 'long_burn.nell_walked', hull: 3 },
        },
      },
      {
        text: "Let her stay aboard. Outriders don't land.",
        then: {
          text: `"Thanks," says Nell, and means it. She watches the weld from the top of the ramp with her arms folded, and only once — when nobody is looking — puts one boot down on the rock and takes it back, quickly, like testing bathwater. You don't mention it. She knows you saw.`,
          effects: { flag: 'long_burn.nell_aboard' },
        },
      },
    ],
  },
  {
    id: 'long_burn.korrins_alliance',
    title: "Korrin's Alliance",
    speaker: KORRIN,
    text: `Communes that fly with the Black Vein sometimes make introductions. Korrin Vell receives the Ark-Wing aboard *Kingfisher*, in a cabin full of other people's trophies: past sixty, Vellisian-tall, house tattoos half scraped away, a brass toll-token walking across her knuckles.

"I hate the Verge," she says pleasantly. "You hate the Verge. We should hate it together. When you need guns at Halcyon, my crews will be there."

The price: the Drift's long-burn lanes open to Black Vein cargo, no inspections, for ten years. And when you crack the Halcyon registry — she's heard you mean to — she gets the first copy. "There's one name in it I want," she says. "The rest I'll just borrow."`,
    choices: [
      ...PACT_CHOICES,
      {
        text: '(Yssari) Have Oshu read her.',
        req: { species: 'yssari', crewNamed: 'Oshu' },
        then: {
          text: `"The name is true," Oshu says quietly, in Yssari-light only the translator catches. "She wants one name more than she has wanted anything in years. The rest is a lie. She won't borrow those names. She'll buy them." Korrin cannot read the light, but she can read a face. She smiles. "Contract 0-4471," she says. "My brother. Halcyon took him thirty-one years ago. Now — yes or no?"`,
          effects: { flag: 'long_burn.knows_emrys' },
          choices: PACT_CHOICES,
        },
      },
      {
        text: 'Ask whose name.',
        then: {
          text: `Korrin turns the token over. HALCYON · SEVEN YEARS · 0-4471. "My little brother's," she says. "Emrys. He signed at Halcyon so I could make the jump and he couldn't. They sold his paper on and on, and then it went dark." The smile comes back, perfect and empty. "So you see, I have a personal interest. That makes me reliable. Yes or no?"`,
          effects: { flag: 'long_burn.knows_emrys' },
          choices: PACT_CHOICES,
        },
      },
    ],
  },
  {
    id: 'long_burn.accusation',
    title: 'Accusation',
    speaker: SLOW_GLASS,
    text: `Two arks have stopped dead in the Drift with their guns run out at each other, which in Commune terms is very nearly war. The *Slow Mercy* accuses the *Patience of Ice* of harbouring Unmade: the Patience kills every Gate beacon it passes, refuses Choral rites, and keeps its navigators away from the Echo.

The Patience, at glacial speed, denies none of it. "We are not Unmade," says Slow-Glass. "We do not burn shrines. But we have never jumped, and our navigators say the dark is quieter where the Gates are dead. Not empty. Quieter. As if something in the walls stops straining."

The Mercy's Assembly-Voice calls that heresy. Neither ark will stay in the refusal if the Ark-Wing takes the other's side.`,
    choices: [
      {
        text: 'Side with the Slow Mercy. Expel the Patience from the refusal.',
        then: {
          text: `It is the first time Communes have ever expelled a Commune from anything. The vote is close; the Ark-Wing's word tips it. The *Patience of Ice* turns away without protest and begins, at its own pace, a burn that will take it out of the Drift entirely. Assembly-Voice Hale thanks you. She doesn't seem happy either.`,
          effects: { counter: POWER, flag: 'long_burn.sided_mercy', unflag: 'long_burn.patience_joined', rep: { choral: 2 } },
          next: 'long_burn.after_expulsion',
        },
      },
      {
        text: "Side with the Patience. Listening isn't a crime. Neither is not listening.",
        then: {
          text: `"They don't jump," you tell the Mercy. "That's all. That's not heresy, that's thrift." Hale withdraws the Slow Mercy from the refusal within the hour. Slow-Glass, very slowly, explains the navigators' charts: dead-Gate space on one side, live-Gate space on the other, and a faint pressure in the live side's readings, like a dam holding. "Every jump leans on it," Slow-Glass says. "We chose not to lean."`,
          effects: { flag: 'long_burn.sided_patience', unflag: 'long_burn.mercy_joined', codex: 'truth.4', rep: { choral: -2 } },
        },
      },
      {
        text: "(Drevant) Have Hum read the Slow Mercy's heat signatures.",
        req: { species: 'drevant', crewNamed: 'Hum' },
        then: {
          text: `Hum stands at the viewport with his mask off, reading heat. "Three warm bodies in the Mercy's shrine-hold," he says. "Where nobody should be. And something colder, ticking." The Unmade aren't on the Patience. They're on the Mercy, with a bomb, planning to blame the old ark. Hum tilts his head. "And the Patience is right. The space round it is calmer. My skin can hear it." A small Unmade ship breaks from the Mercy's shadow.`,
          effects: { codex: 'truth.4', flag: 'long_burn.found_unmade' },
          fight: { faction: 'unmade', template: 'bomber', strength: 1, name: 'Quiet Hand', surrender: true },
          win: { text: `The Quiet Hand breaks apart. The Mercy's cantors find and disarm the bomb in their own shrine-hold, and are sick about it, and apologise to the Patience at enormous length. Both arks stay in the refusal.`, effects: { loot: 'mid', rep: { drift: 2, unmade: -2 } } },
          surrender: { text: `The Unmade surrender and say nothing more except that the Gates must close, all of them, before it is too late. Both arks stay in the refusal, shaken. Nobody on either ark sleeps well for a week.`, effects: { rep: { drift: 2 } } },
        },
      },
      {
        text: "Refuse to judge. The Communes don't have courts. That's the point.",
        then: {
          text: `"Then we have no use for you," says Assembly-Voice Hale, and the Mercy leaves. A day later the Patience leaves too, without a word, at the pace of continents. Nell watches them both go. "That's the problem with not being an empire," she says. "Nobody has to stay."`,
          effects: { counter: { 'long_burn.communes': -1 }, flag: 'long_burn.no_judgment', unflag: ['long_burn.mercy_joined', 'long_burn.patience_joined'] },
        },
      },
    ],
  },
  {
    id: 'long_burn.after_expulsion',
    title: 'The Patience Departs',
    text: `The *Patience of Ice* recedes at the speed of glaciers, its old drones folding back into its hull one by one, like a sea creature closing up for winter. It will be visible on long-range sensors for weeks.

The *Slow Mercy* has already sent its thanks, and a jar of honey, and a hymn written for the occasion that nobody aboard can bring themselves to play. The Drift has never expelled anyone before. It turns out to feel exactly like what it is.

On the Ark-Wing, everyone is very quiet.`,
    choices: [
      {
        text: 'Under is standing in the airlock.',
        req: { species: 'loam', crewNamed: 'Under' },
        then: {
          text: `"They're my kin," Under says. "Somebody should go with them, so they know we're sorry." Under has packed nothing; Loam carry everything they need inside. Nell hugs Under, which releases a cloud of spores that makes her sneeze for an hour. The shuttle crosses to the Patience. It is a very long way, at the Patience's speed, to anywhere.`,
          effects: { loseCrewNamed: 'Under', log: 'Under left to travel with the Patience of Ice.' },
        },
      },
      {
        text: 'Watch it go.',
        req: { not: { crewNamed: 'Under' } },
        then: {
          text: `You watch the old ark until it is a dim star among dim stars. Hum keeps his mask on for the rest of the watch, which for a Drevant means he has decided not to joke about anything.`,
        },
      },
    ],
  },
  {
    id: 'long_burn.the_gathering',
    title: 'The First Assembly',
    speaker: MAGS,
    text: `For the first time in the history of the Drift, Communes meet in one place on purpose. Arks hang in a ring in the dark, lashed together with cables and gangways, and every adult who can fit is standing in the Hearth's hydroponic bay, arguing.

Mags Wetherell has been talking for an hour. "The Verge picks us off one at a time because there's no *us*," she says. "So let's be an us. A standing council. Shared guns. Shared lanes. One voice to answer Halcyon."

Someone at the back shouts that a council is how every empire starts. Someone else shouts that an empire is how you don't get tolled. Mags looks at the Ark-Wing's Captain. "You've flown to all of them," she says. "Tell them what you saw."`,
    choices: [
      {
        text: 'Back the council. One voice, one fleet.',
        then: {
          text: `The vote passes by a hundred and nine. The Drift Council meets for the first time an hour later, in a cargo bay, on crates. Its first act is to name the Ark-Wing's Captain Commune-Outrider of every ark present. Its second is to argue about who sits nearest the door. Mags looks very tired, and very pleased, and slightly frightened.`,
          effects: { counter: POWER, flag: 'long_burn.league', rep: { drift: 2 }, mods: { fuelRegenJump: 0.2 } },
        },
      },
      {
        text: 'Argue against it. Refuse together, then go home.',
        then: {
          text: `"We were built not to need each other," you say. "That's why the Collapse can't touch us. Don't build the thing that can." It's close. The council fails by forty. The arks agree to refuse together and nothing more. They name the Ark-Wing's Captain Commune-Outrider anyway — "you can't refuse an honour," says Mags, "we checked."`,
          effects: { flag: 'long_burn.no_league', rep: { drift: 1 }, mods: { fuelRegenJump: 0.2 } },
        },
      },
      {
        text: 'Ask the Communes you have helped to speak first.',
        req: { counter: { 'long_burn.communes': 3 } },
        then: {
          text: `Fenwright of the Table talks about soup and the Collateral. A Wayless salvager, or a Mercy cantor, or a frost-rimed Ferran from the Patience — whoever is still here — says the Ark-Wing came when nobody else did. The Assembly listens to them more than to Mags or to you. They vote for no council and no king: only that every ark in the ring will stand at Halcyon. Then they name the Captain Commune-Outrider by acclamation.`,
          effects: { flag: 'long_burn.united', rep: { drift: 3 }, mods: { fuelRegenJump: 0.2, repairSpeed: 10 } },
        },
      },
      {
        text: '(Yssari) Have Oshu read the room before you speak.',
        req: { species: 'yssari', crewNamed: 'Oshu' },
        then: {
          text: `Oshu watches the delegates for a long time. "Half the people voting for the council want to charge Verge ships to cross the Drift," Oshu says. "They haven't said so. They haven't said so even to themselves." Oshu's lights dim. "They will."`,
          effects: { flag: 'long_burn.oshu_league_warning' },
          choices: [
            {
              text: 'Back the council anyway. It is still the only way to stand at Halcyon.',
              then: {
                text: `The vote passes by a hundred and nine. The Drift Council's first act is to name the Ark-Wing's Captain Commune-Outrider of every ark present. Its second, after an hour, is a motion about "lane-usage fees" that Mags rules out of order. For now.`,
                effects: { counter: POWER, flag: 'long_burn.league', rep: { drift: 2 }, mods: { fuelRegenJump: 0.2 } },
              },
            },
            {
              text: 'Speak against it.',
              then: {
                text: `"Some of you want a council so you can charge tolls," you say. "Say so now, so we can all hear it." Nobody says so. The council fails by sixty. The arks agree to stand together at Halcyon, and nothing more, and name the Captain Commune-Outrider before anyone can propose a fee for it.`,
                effects: { flag: 'long_burn.no_league', rep: { drift: 1 }, mods: { fuelRegenJump: 0.2 } },
              },
            },
          ],
        },
      },
    ],
  },
  {
    id: 'long_burn.prudence',
    title: "A Clerk's Conscience",
    speaker: { name: 'Prudence Halloway', species: 'sapien', faction: 'andrachen' },
    text: `The message comes through a Commune relay, routed eleven times, from a woman who signs herself *P. Halloway, Halloway & Daughters, Clearance Agents*.

*My family has cleared labour contracts out of the Halcyon Toll for thirty years. Bought cheap, resold to sites that are on no map. I have the books. My mother doesn't know I have them. My brother flies with the Mhirsa — when this comes out he may never speak to me again, or to her. I want it to come out anyway.*

*I want safe passage on an ark, and a new name, and for nobody to tell me it was brave. It isn't brave. It's thirty years late.*`,
    choices: [
      {
        text: 'Pick her up. The Hearth will find her a berth.',
        random: [
          {
            weight: 2,
            text: `Prudence Halloway comes aboard with one suitcase and a satchel of ledgers chained to her wrist. She smells faintly of cedar oil. She thanks nobody and apologises to everyone, and on the Hearth she asks for work in the hydroponics, where nobody keeps books.`,
            effects: { counter: EVIDENCE, flag: 'long_burn.prudence' },
          },
          {
            weight: 1,
            text: `Prudence comes aboard with a satchel of ledgers chained to her wrist and an Andrachen courier on her tail. "I'm sorry," she says, as its guns warm. "They're always polite until they aren't."`,
            effects: { counter: EVIDENCE, flag: 'long_burn.prudence' },
            fight: { faction: 'andrachen', template: 'scout', strength: 0, name: 'Gentle Hand', surrender: true },
          },
        ],
      },
      {
        text: 'Ask her to send the books. We have no room for passengers.',
        then: {
          text: `The ledgers arrive by relay a day later, page by photographed page, with a last line: *Thank you. I'll manage.* Hum reads them with his fingertips against the screen's heat. Halcyon contracts, resold. A site code: Nine-B. Two hundred and eleven names. You never hear from Prudence Halloway again.`,
          effects: { counter: EVIDENCE, flag: 'long_burn.prudence_alone' },
        },
      },
    ],
  },
  {
    id: 'long_burn.auditor',
    title: 'The Auditor Aboard',
    speaker: WENNA,
    text: `The *Common Table* has a confession, and Convenor Fenwright makes it with his apron off. Three years ago the Table took in a young accountant fleeing her family. She teaches the Table's children arithmetic and keeps its books, and its debts have halved. Her name is Wenna Andrachen. Junior Auditor. Ostrel Andrachen's niece.

A Mhirsa Yokebreaker raider has found out and is sitting off the Table's bow, demanding her. And Ostrel himself has sent a message: return his niece, and the House will pay the Table's Halcyon toll in full, every labour-year, on the day she comes home.

Wenna sits in the galley with her hands around a mug. "I sent eleven pages to Freehold," she says. "From my uncle's ledger. In a Commune mail-pouch. Someone had to know about Nine-Below."`,
    choices: [
      {
        text: 'Expel her to the Yokebreakers. The Compact can judge her.',
        then: {
          text: `Wenna goes without a fuss. At the Yokebreaker's airlock she tells the Mhirsa officer, "I'm the one who sent the pages." "We know," says the officer. "That's why you're alive." The Table's children cry. Fenwright gives her a loaf for the journey. The Compact sends the Ark-Wing a formal note of thanks, which Nell pins up in the galley and then, after a day, takes down.`,
          effects: { flag: 'long_burn.expelled_wenna', rep: { mhirsa: 3, drift: -1, andrachen: -2 } },
        },
      },
      {
        text: "Shelter her. She's a Commune member now.",
        then: {
          text: `"She's ours," you tell the Yokebreaker. "She keeps our books and she sent you the pages. Go home." The Mhirsa captain is silent a long time. "Andrachen are always somebody's," she says, and her guns come up.`,
          effects: { flag: 'long_burn.sheltered_wenna', counter: { 'long_burn.power': 1, 'long_burn.evidence': 1 }, rep: { mhirsa: -3, drift: 1 } },
          fight: { faction: 'mhirsa', template: 'boarder', strength: 1, name: 'Short Life, Long Memory', surrender: true, flee: true },
          win: { text: `The Yokebreaker withdraws, venting. Wenna gives a full deposition on Halcyon's resales that night, in a steady voice, and then goes back to teaching long division.`, next: 'long_burn.after_shelter' },
          fled: { text: `The Yokebreaker pulls back to wait. It will be waiting a long time. Wenna gives her deposition that night, every resale she ever saw her uncle sign, and then sits in the galley until morning with a cup she doesn't drink.`, next: 'long_burn.after_shelter' },
          surrender: { text: `The Mhirsa captain withdraws, promising to come back with more ships. Wenna gives her deposition that night in a steady voice, then asks to be excused, and goes to teach long division to children who don't know what just happened.`, next: 'long_burn.after_shelter' },
        },
      },
      {
        text: "Send her home to her uncle. Take the House's money.",
        then: {
          text: `Wenna looks at you for a long moment and then puts down the mug. "He'll be very kind to me," she says. "That's the worst part." A gold yacht collects her. The House pays the Table's toll, every labour-year, to the coin. The Table is free. Fenwright doesn't cook for three days. The Yokebreaker leaves without a word to anyone.`,
          effects: { flag: 'long_burn.andrachen_money', counter: POWER, rep: { andrachen: 3, mhirsa: -4, drift: -2 }, scrap: 60 },
          next: 'long_burn.after_sale',
        },
      },
      {
        text: '(Mhirsa) Let Kezza talk to the Yokebreakers.',
        req: { species: 'mhirsa', flag: 'long_burn.kezza', crewNamed: 'Kezza' },
        then: {
          text: `Kezza crosses to the Yokebreaker herself. She comes back two hours later with her jaw set. "Told them she sent the pages," Kezza says. "Told them about the rings. Told them a Mhirsa who's been owned knows the difference between a jailer and a clerk who ran." The Compact will take Wenna's sworn testimony instead of Wenna, and call her to Freehold when it needs her. She'll come. She says so before anyone asks.`,
          effects: { flag: 'long_burn.wenna_testified', counter: EVIDENCE, rep: { mhirsa: 1, drift: 1 } },
        },
      },
    ],
  },
  {
    id: 'long_burn.after_shelter',
    title: 'The Cost of Shelter',
    text: `The Table's children have made Wenna a paper crown for her bravery. She wears it to dinner, embarrassed. Ostrel's yacht has not been seen again, but everyone assumes it is somewhere, waiting, with its lamps lit.

The Yokebreaker's last message was short: the Compact has noted the *Common Table*'s decision, and the Ark-Wing's. The Compact, the message adds, has a long memory and a short life, and makes the most of both.

On the Ark-Wing, not everyone is celebrating.`,
    choices: [
      {
        text: 'Kezza is waiting by the airlock.',
        req: { species: 'mhirsa', flag: 'long_burn.kezza', crewNamed: 'Kezza' },
        then: {
          text: `"I know she sent the pages," Kezza says. "I know. But her uncle bought people off the rings I scraped, and you fought Mhirsa to keep her." She shoulders her bag. "I'll go back to the Compact. They'll have work for someone who can shoot." She doesn't slam the hatch. That's almost worse.`,
          effects: { loseCrewNamed: 'Kezza', log: 'Kezza left the Ark-Wing over Wenna Andrachen.' },
        },
      },
      {
        text: 'Get back to work.',
        req: { not: { crewNamed: 'Kezza' } },
        then: {
          text: `Hum files the deposition. Oshu labels it. Nell puts it in the strongbox with everything else. The pile is getting heavier. That was the idea.`,
        },
      },
    ],
  },
  {
    id: 'long_burn.after_sale',
    title: 'Paid in Full',
    text: `The Table's debt is gone. The Table's arithmetic teacher is gone. The children have stopped asking where; Fenwright told them she went home to her family, which is true, and the worst kind of true.

The House's payment cleared at the Exchequer to the coin. Imre Halcyon sent a receipt, itemised, with a covering note thanking the Ark-Wing for its business. Nell burned it in the galley stove, which is against every regulation aboard.

On the Ark-Wing, someone is folding damp cloths into a bag.`,
    choices: [
      {
        text: 'Oshu is packing.',
        req: { species: 'yssari', crewNamed: 'Oshu' },
        then: {
          text: `"You sold her," Oshu says, not loudly. "And you weren't lying when you did it. You really thought it was the best trade." Oshu's lights have gone a colour you haven't seen before. "That's what frightens me. I'll find another ark." Nell drives Oshu across to the Hearth herself. She doesn't come back for six hours.`,
          effects: { loseCrewNamed: 'Oshu', log: 'Oshu left the Ark-Wing after Wenna was sold.' },
        },
      },
      {
        text: 'Get back to work.',
        req: { not: { crewNamed: 'Oshu' } },
        then: {
          text: `Nobody aboard mentions Wenna for the rest of the voyage. Nell takes the Table's thank-you card down from the galley wall and puts it in a drawer. Somewhere, Ostrel Andrachen is being very kind to her.`,
        },
      },
    ],
  },
];

// ───────────────────────────── sectors 7–8 & finale ─────────────────────────────

const E3: EventDef[] = [
  {
    id: 'long_burn.pact_due',
    title: 'The Pact Comes Due',
    speaker: KORRIN,
    text: `Korrin's first convoy comes through the Drift's lanes under the pact: six Vein freighters, unopened, as agreed. The fourth is called the *Grinning Debt*. Its life support is running at forty times what a crew of six needs. Hum reads its heat from a hundred kilometres: dozens of warm bodies packed in its hold, very still.

Korrin's message is cheerful. "Just passing through, sweetheart. No inspections. You signed twice."

Nell is looking at the Debt's heat-trace on the screen. She was born on a ship full of people who chose to be there. She has never before seen a ship full of people who didn't.`,
    choices: [
      {
        text: 'Let it pass. A pact is a pact.',
        then: {
          text: `The *Grinning Debt* crosses the Hearth's lane at the posted speed and is gone. The Hearth's Assembly hears about it within a day; there are no secrets on an ark. Nobody proposes a motion. Nobody needs to. Nell stops eating in the galley and starts eating in the cockpit, alone.`,
          effects: { flag: 'long_burn.let_debt_pass', rep: { drift: -2, mhirsa: -2, blackvein: 1 } },
        },
      },
      {
        text: 'Stop it. Open the hold.',
        then: {
          text: `The Ark-Wing swings across the Debt's bow. The Vein freighter's escort turns to meet you, and on the channel Korrin's voice goes very flat. "That's my pact you're breaking, sweetheart. Think carefully."`,
          effects: { flag: 'long_burn.broke_pact', unflag: 'long_burn.korrin_pact', rep: { blackvein: -3, mhirsa: 2 } },
          fight: { faction: 'blackvein', template: 'gunship', strength: 1, name: 'Grinning Debt', surrender: true },
          win: { text: `Thirty-eight people come out of the Debt's hold. The Hearth takes them in. Korrin sends a single line: *Fenn's crew, not mine. But the guns at Halcyon were mine.* The pact is over.`, effects: { loot: 'mid', rep: { drift: 2 } } },
          surrender: { text: `The Debt's crew surrender their cargo with a shrug, as if it were machine parts. Thirty-eight people go to the Hearth. Korrin's message is one line: *The guns at Halcyon were mine.* The pact is over.`, effects: { rep: { drift: 2 } } },
        },
      },
      {
        text: '(Yssari) Ask Korrin, with Oshu listening, whether she knew.',
        req: { species: 'yssari', crewNamed: 'Oshu' },
        then: {
          text: `"Of course not," says Korrin. Oshu's lights flare: true. "She didn't know," Oshu says. "She's furious, and not at us." Korrin's smile has gone thin. "Fenn," she says, like a curse. "Take them. Open it. The pact stands. I'll deal with Fenn myself." The Debt's crew fight anyway, because Fenn's crews always do.`,
          fight: { faction: 'blackvein', template: 'fighter', strength: 0, name: 'Grinning Debt', surrender: true },
          win: { text: `Thirty-eight people come out of the Debt's hold, blinking. The Hearth takes them in. Korrin sends a crate of medical supplies after them, unasked, and a note: *For the guests.*`, effects: { loot: 'mid', rep: { drift: 2, mhirsa: 1 } } },
          surrender: { text: `The Debt's crew surrender. Thirty-eight people go to the Hearth. Korrin sends a crate of medical supplies after them, unasked.`, effects: { rep: { drift: 2, mhirsa: 1 } } },
        },
      },
    ],
  },
  {
    id: 'long_burn.registry_tap',
    title: 'The Registry',
    text: `Beside the Exchequer floats a smaller annex: windowless, cold, humming. The Halcyon labour registry. Every contract ever signed at this Gate, every resale, every year of arrears for air and food. If the broadcast is going to mean anything, it needs these pages.

The annex's data lines run along its hull under thin plating, warm with traffic. Its guard is a single picket cutter on a slow, bored orbit.

"Imre's never wrong about a number," Nell says. "So let's take his numbers."`,
    choices: [
      {
        text: "(Drevant) Have Hum read the data lines through the hull.",
        req: { species: 'drevant', crewNamed: 'Hum' },
        then: {
          text: `Hum spends four hours on the Ark-Wing's hull with his bare palms pressed to a cable-run he can feel from two hundred metres, transcribing heat into numbers. He comes in frost-burned and pleased. Thousands of contracts. Hundreds resold. One flagged with eleven declined inquiries: *0-4471, VELL, EMRYS. Resold to Halloway & Daughters, year three.* "That's Korrin's brother," says Nell.`,
          effects: { counter: EVIDENCE, flag: ['long_burn.tapped', 'long_burn.emrys_trail'], hurtCrew: 5 },
        },
      },
      {
        text: '(Drone Control) Park a drone on the annex relay and copy everything.',
        req: { system: 'drones' },
        random: [
          { weight: 2, text: `The drone clamps onto the relay like a barnacle and drinks for six hours. The picket cutter passes it nine times and never looks. The registry is yours.`, effects: { counter: EVIDENCE, flag: 'long_burn.tapped' } },
          {
            weight: 1,
            text: `The drone gets four hours in before the picket cutter notices a barnacle that wasn't there yesterday. You get the pages. You also get the cutter.`,
            effects: { counter: EVIDENCE, flag: 'long_burn.tapped' },
            fight: { faction: 'verge', template: 'scout', strength: 0, name: 'Audit Prime', surrender: true },
          },
        ],
      },
      {
        text: "Let Korrin's slicers do it. She gets the first copy anyway.",
        req: { flag: 'long_burn.korrin_pact' },
        then: {
          text: `Two Vein cutters do something illegal to the annex in eleven minutes. The registry arrives with Korrin's compliments. An hour later her voice comes on the comm, very quiet, with no *sweetheart* in it at all. "Halloway and Daughters," she says. "Year three." Then nothing. Then: "Thank you." The channel closes.`,
          effects: { counter: EVIDENCE, flag: ['long_burn.tapped', 'long_burn.korrin_copy'], meta: 'long_burn.korrin_found_trail' },
        },
      },
      {
        text: 'Buy a copy from a Tallyhouse clerk who hates her job.',
        req: { scrap: 40 },
        then: {
          text: `The clerk meets Nell in a Tallyhouse chapel, sells her the registry on a data-chit hidden in a hymnal, and says, "I've stamped eleven thousand of those. Make it count." Paying a Verge employee is not, technically, paying a Verge toll. Nell checks the Compact twice to be sure.`,
          effects: { scrap: -40, counter: EVIDENCE, flag: 'long_burn.tapped' },
        },
      },
    ],
  },
  {
    id: 'long_burn.broadcast',
    title: 'Broadcast',
    speaker: NELL,
    text: `The Verge's great relay at Halcyon carries every toll notice, customs bulletin and price-clearance to every Gate in the Spiral. For one hour, if the Ark-Wing can hold it, it can carry something else.

The relay is guarded by the *Compound Interest*, a Verge cruiser built to break blockade-runners, and it has watched the Ark-Wing coming since the Widow.

In the strongbox: everything you've gathered on the voyage. Testimony. Ledgers. Registry pages. Whatever the Drift was brave enough to say on record. Nell has it queued to send.

"If we're doing this," she says, "we're doing it loud."`,
    choices: [
      {
        text: 'Take the relay.',
        then: {
          text: `The Compound Interest comes about to meet you, unhurried, the way a creditor walks toward a debtor who has nowhere to go.`,
          fight: { faction: 'verge', template: 'cruiser', strength: 3, name: 'Compound Interest' },
          win: { text: `The Compound Interest breaks apart in gold and fire, spilling customs forms into the vacuum like confetti. Hum docks the Ark-Wing to the relay with his bare hands on the controls. The relay is yours.`, effects: { loot: 'high' }, next: 'long_burn.broadcast_result' },
          fled: { text: `You break off, burning, and the relay stays in Verge hands. The broadcast never goes out. Nell puts the strongbox back under her bunk and doesn't speak for a day.`, effects: { hull: -5, flag: 'long_burn.broadcast_failed' } },
        },
      },
      {
        text: "Call in Korrin's guns.",
        req: { flag: 'long_burn.korrin_pact' },
        then: {
          text: `Korrin keeps her word. Six Vein raiders drop out of the dark and fall on the relay's escorts like gulls on a fishing boat. The Compound Interest is left to face the Ark-Wing alone — which, it turns out, it is quite capable of doing.`,
          fight: { faction: 'verge', template: 'cruiser', strength: 2, name: 'Compound Interest' },
          win: { text: `The Compound Interest goes down. The Vein raiders flash their running lights in salute and scatter into the dark, already counting their salvage. Korrin, presumably, is counting something else. The relay is yours.`, effects: { loot: 'high' }, next: 'long_burn.broadcast_result' },
          fled: { text: `You break off. The Vein raiders cover your retreat and are gone. The broadcast never goes out. Nell puts the strongbox back under her bunk and doesn't speak for a day.`, effects: { hull: -5, flag: 'long_burn.broadcast_failed' } },
        },
      },
      {
        text: 'Call the arks.',
        req: { any: [{ flag: 'long_burn.league' }, { flag: 'long_burn.united' }] },
        then: {
          text: `Eleven Commune arks drop out of their long burns at once and simply *park* in front of the relay's escort squadron — cities, full of families, daring the Verge to shoot. The Verge doesn't. Only the Compound Interest comes on, alone, to settle the matter with the Ark-Wing.`,
          fight: { faction: 'verge', template: 'cruiser', strength: 2, name: 'Compound Interest' },
          win: { text: `The Compound Interest goes down in front of eleven arks and an audience of three hundred thousand. The relay is yours.`, effects: { loot: 'high', rep: { drift: 2 } }, next: 'long_burn.broadcast_result' },
          fled: { text: `You break off. The arks hold their position a little longer, then drift away, one by one, back onto their long burns. The broadcast never goes out. Nell puts the strongbox back under her bunk and doesn't speak for a day.`, effects: { hull: -5, flag: 'long_burn.broadcast_failed' } },
        },
      },
      {
        text: 'Sell the files to the Comptroller instead. An exemption for the Hearth.',
        then: {
          text: `"A rational offer," says Imre Halcyon. "The Hearth of Small Hours is exempted. The files, please." Nell hands them over herself, because she won't let anyone else do it. The other arks are not mentioned in the agreement. Imre doesn't need to point that out. Nobody aboard sleeps that night.`,
          effects: { flag: 'long_burn.deal', rep: { verge: 3, drift: -3 }, log: 'Sold the toll evidence to the Verge for an exemption.' },
        },
      },
    ],
  },
  {
    id: 'long_burn.broadcast_result',
    title: 'Fifty-One Minutes',
    speaker: NELL,
    text: `The relay is yours for fifty-one minutes. Every Gate in the Spiral is listening, whether it wants to or not.

Nell sits at the console with the strongbox open beside her and her hands flat on the desk, the way the Tallyhouse workers stand when a door opens. Then she catches herself doing it and laughs, and takes her hands off the desk, and reaches for the switch.`,
    choices: [
      {
        text: 'Send everything.',
        req: { counter: { 'long_burn.evidence': 3 } },
        then: {
          text: `Testimony. Ledgers. Registry pages. Contract numbers read aloud, one after another, for fifty-one minutes, while the Verge tries and fails to cut the feed. By the end, Halcyon is not a toll. It's a list of names. The Council of Ledgers issues a statement within the hour. It is very long and says nothing, which is how you know it worked.`,
          effects: { flag: 'long_burn.exposed', rep: { verge: -4, drift: 3, consilium: 2, mhirsa: 1 }, meta: 'long_burn.exposed', log: 'Exposed the Halcyon labour toll to the whole Spiral.' },
        },
      },
      {
        text: 'Send what we have.',
        req: { counterMax: { 'long_burn.evidence': 2 } },
        then: {
          text: `It isn't much: a few testimonies, a few pages. The Verge disputes all of it within the hour, in a smooth, reasonable voice. But the names are out. Halcyon becomes, overnight, a word people say with a particular face. It isn't enough to make the toll fall. It might be enough to make it lean.`,
          effects: { flag: 'long_burn.exposed', rep: { verge: -3, drift: 2 }, meta: 'long_burn.exposed' },
        },
      },
      {
        text: '(Yssari) Let Oshu read it on air.',
        req: { species: 'yssari', crewNamed: 'Oshu' },
        then: {
          text: `Everyone in the Spiral knows Yssari can hear a lie, and so everyone assumes they can't tell one. Oshu reads the testimony in a slow, clear voice, lights pulsing steady blue for fifty-one minutes. Courts on three Consilium worlds open inquiries before the feed ends. Oshu has to lie down afterwards.`,
          effects: { flag: 'long_burn.exposed', rep: { verge: -4, drift: 3, consilium: 3 }, meta: 'long_burn.exposed' },
        },
      },
    ],
  },
  {
    id: 'long_burn.nexus',
    title: 'The Long-Burn Bypass',
    text: `The Helix Nexus is a great junction of Gates, failing in sequence, one by one. The Hearth's course crosses it in eleven days, past the last working Gate where the Exchequer waits.

There are two ways through. The live side, where the Gates still work and Verge pickets sit at every junction. And the dead side, where the Gates have gone dark — and every few hours, one of them flickers with a light that isn't light.

Behind you, the Hearth burns on at its patient pace. It cannot turn quickly. Whatever route the Ark-Wing scouts, thirty-one thousand people will follow.`,
    choices: [
      {
        text: 'The dead side. The Patience said it was quieter.',
        then: {
          text: `It is quieter. Then, for eleven seconds, a dead Gate you're passing *opens*: white light, wrong light, and something on the far side looks at the Hearth with enormous, patient interest. Everyone aboard hears their name in a voice they haven't heard since childhood. Then the Gate closes. For an hour afterwards the whole ship smells faintly of rain.`,
          effects: { hurtCrew: 10, fuel: 2, flag: 'long_burn.dead_route' },
        },
      },
      {
        text: 'The live side. Fight through the pickets.',
        then: {
          fight: { faction: 'verge', template: 'gunship', strength: 1, name: 'Net Thirty', surrender: true },
          win: { text: `The picket breaks. Behind you the Hearth slides through the live Gates' shadows, its windows lit like a town at dusk.`, effects: { loot: 'mid' } },
        },
      },
      {
        text: '(Drevant) Have Hum read the currents for a path between.',
        req: { species: 'drevant', crewNamed: 'Hum' },
        then: {
          text: `Hum stands at the viewport with his mask off for six hours, reading heat and current with his skin. He finds a seam between the live Gates and the dead ones: a narrow lane where the pickets can't see and the light doesn't reach. "Like walking between two sleeping dogs," he says. The Hearth follows it without a scratch.`,
          effects: { hull: 4, fuel: 1 },
        },
      },
    ],
  },
  {
    id: 'long_burn.hearth_vote',
    title: 'The Bypass Toll',
    speaker: MAGS,
    text: `The night before Halcyon, the Hearth's Assembly meets one last time among the bean-vines. A motion comes from the floor: once the arks are through, charge Verge shipping to cross the Drift's long-burn lanes.

"They charged us for starlight," the proposer says. "Let them pay for the dark."

It would make the Communes rich. It would make them a power — the only one whose roads can't fail. Mags Wetherell, who will stop being Convenor the day after tomorrow when the lot is drawn again, turns to the Ark-Wing's Captain. "You're the outrider," she says. "You've seen more of what we'd be charging than anyone here."

Nell says, very quietly, "It would make us Halcyon."`,
    choices: [
      {
        text: 'Support it. Let the Verge pay, for once.',
        then: {
          text: `The motion passes by four hundred. There is cheering. There is also a long silence at the back, where the oldest residents sit. Mags signs the motion into the logbook in the same firm hand she used for the Compact, three hundred and some pages earlier.`,
          effects: { counter: POWER, flag: 'long_burn.bypass_toll' },
        },
      },
      {
        text: 'Oppose it.',
        then: {
          text: `"We swore *we pay no toll*," you say, "because we knew what tolls do to the people who pay them. We didn't think about what they do to the people who charge." The motion fails by a handful. The proposer shakes your hand afterwards. "Next year," he says, cheerfully. "There's always next year."`,
          effects: { flag: 'long_burn.no_bypass_toll' },
        },
      },
      {
        text: 'Read the fourth line of the Compact.',
        req: { flag: 'long_burn.first_words' },
        then: {
          text: `Mags finds the margin of the logbook where she wrote it, the day the Ark-Wing swore. She reads it aloud: "*And we will charge no toll.*" The bay goes so quiet you can hear the irrigation pumps. The motion is withdrawn. Someone carves the line into the deck beneath the old navigators' window that night. Nobody admits to it.`,
          effects: { counter: { 'long_burn.power': -1 }, flag: 'long_burn.no_bypass_toll', rep: { drift: 2 } },
        },
      },
    ],
  },
  {
    id: 'long_burn.last_toll',
    title: 'The Last Toll',
    speaker: IMRE,
    text: `The Exchequer comes out of the Nexus's last working Gate like a gold moon rising and parks itself across the Hearth's course. Imre Halcyon's face appears on every screen on the ark at once.

"Congratulations," he says. "Whatever you have done, my rates on the surviving Gates rose eleven percent this week. Scarcity is priced." He folds his hands. "Here is the final offer. One labour-year per resident, served on the Tallyhouse. Thirty-one thousand years, not two hundred and forty-six thousand. Or you may fight a toll station with engines, with an outrider and an ark. I have run the numbers."

A pause, precise to the half-second. "I am never wrong about a number, Captain."`,
    choices: [
      {
        text: 'Pay it. One year each, and everyone lives.',
        req: { notFlag: 'long_burn.deal' },
        then: {
          text: `Mags signs in the cargo bay, on a crate, with the brass compass beside her. "One year," she says to the Assembly afterwards. "We'll take turns. Nobody goes twice." It is a fair deal. It is the best deal any ark has ever got. Nell flies the Ark-Wing out ahead of the Hearth and doesn't look back once.`,
          effects: { flag: 'long_burn.deal', meta: 'long_burn.toll_paid' },
          end: 'toll_paid',
        },
      },
      {
        text: 'Honour our agreement. The Hearth is exempt.',
        req: { flag: 'long_burn.deal' },
        then: {
          text: `"Of course," says Imre. "The Hearth of Small Hours is exempt, per our agreement. The *Common Table*, the *Wayless*, the *Slow Mercy* and the others are not. Their assessors are already en route." The Exchequer moves aside to let the Hearth pass. It takes a very long time, at the Hearth's speed, to pass it.`,
          effects: { meta: 'long_burn.toll_paid' },
          end: 'toll_paid',
        },
      },
      {
        text: "No. The Hearth doesn't pay.",
        then: {
          text: `"Refusal noted," says Imre. "Collections has been notified." Behind the Ark-Wing, the Hearth keeps burning, slow and patient and enormous, straight at the Exchequer's guns. It has never once changed course for anything. It isn't going to start.`,
          effects: { unflag: 'long_burn.deal' },
        },
      },
      {
        text: '(Yssari) Have Oshu read him.',
        req: { species: 'yssari', crewNamed: 'Oshu' },
        then: {
          text: `Oshu watches the screen for a long time. "He's frightened," Oshu says. "Not of us. Of the arks. He's run the numbers on a galaxy where nobody needs his Gate, and he can't make them come out." Imre's face doesn't change. His gunports open. Somewhere aboard the Exchequer, a number is being revised.`,
          effects: { unflag: 'long_burn.deal', mods: { weaponCharge: 5 } },
        },
      },
      {
        text: "(Grav weapon) Hook the Exchequer and drag its nose off the Hearth's course.",
        req: { weaponFamily: 'grav' },
        then: {
          text: `The tether bites into a hull the size of a town. The Ark-Wing burns at full power, Hum screaming at the drive, and the Exchequer — very slightly, very slowly — turns. Not much. Enough that its first broadside goes wide of the Hearth. "That," says Imre, with something almost like respect, "was not in the estimate."`,
          effects: { unflag: 'long_burn.deal', mods: { evasion: 5 } },
        },
      },
    ],
  },
];

// ───────────────────────────── campaign ─────────────────────────────

const campaign: CampaignDef = {
  id: 'long_burn',
  ship: 'ark_wing',
  title: 'The Long Burn',
  tagline: 'Thirty-one thousand people, one ark, and a toll nobody can pay.',
  faction: 'drift',
  difficulty: 2,
  themes: 'Land and drift, the toll and the free road — and what happens when the people nobody needed become the people everyone needs. The Drift Communes against the Mercatile Verge.',
  intro: [
    `The Hearth of Small Hours has been under way for three hundred years: thirty-one thousand people on a habitat-ark the size of a city, crawling toward a star nobody alive has seen. It doesn't use Gates. It never has. Its people are born aboard and die aboard, and most have never set foot on a planet. Nell Arrowsmith, the Hearth's best outrider, is one of them, and proud of it.`,
    `The Collapse has been kind to the Drift, as these things go. The Gates fail and the arks keep burning. And so, this year, the Mercatile Verge has sent the Communes a bill. The Halcyon Toll — years of indentured labour, served on the Tallyhouse at Halcyon Gate by people with nothing else to pay — has been extended to every ark that slings round Halcyon's star.`,
    `The Communes have never agreed on anything. This time, for the first time in their history, the Hearth's Assembly will vote to refuse. Someone has to carry that refusal to the other arks, and make it hold, and get the Hearth past the Exchequer alive.`,
    `The *Ark-Wing* is a Commune outrider with a Fabricator, a drone bay, deep fuel tanks and a crew of four: Nell; Oshu, an Yssari pilot who can hear a lie across a room; Under, a Loam colony with memories older than the Hearth; and Hum, a Drevant engineer who reads heat with his skin. Its Captain is about to swear never to pay a Verge toll. Verge stores will not serve it. That is rather the point.`,
  ],
  rules: { bannedStores: ['verge'], startRep: { verge: -3, drift: 3 } },
  sectors: [
    { name: 'The Hearth of Small Hours', types: ['drift_flotilla'], beats: [{ event: 'long_burn.compact', place: 'near' }, { event: 'long_burn.hearth', place: 'exit' }] },
    { name: 'The Open Drift', types: ['drift_flotilla'], beats: [{ event: 'long_burn.delivery', place: 'near' }, { event: 'long_burn.defence', place: 'exit' }] },
    { name: 'Halcyon Outer System', types: ['verge_tollway'], beats: [{ event: 'long_burn.mediation', place: 'near' }, { event: 'long_burn.halcyon_toll', place: 'exit' }] },
    { name: 'The Veins', types: ['blackvein_veins'], beats: [{ event: 'long_burn.solid_ground', place: 'mid' }, { event: 'long_burn.korrins_alliance', place: 'exit' }] },
    { name: 'The Ring of Arks', types: ['drift_flotilla'], beats: [{ event: 'long_burn.accusation', place: 'mid' }, { event: 'long_burn.the_gathering', place: 'exit' }] },
    { name: 'The Common Table', types: ['drift_flotilla', 'andrachen_shadow'], beats: [{ event: 'long_burn.prudence', place: 'mid' }, { event: 'long_burn.auditor', place: 'exit' }] },
    {
      name: 'Halcyon Gate',
      types: ['verge_tollway'],
      beats: [
        { event: 'long_burn.pact_due', place: 'near', req: { flag: 'long_burn.korrin_pact' } },
        { event: 'long_burn.registry_tap', place: 'mid' },
        { event: 'long_burn.broadcast', place: 'exit' },
      ],
    },
    {
      name: 'The Helix Nexus',
      types: ['gate_nexus'],
      beats: [
        { event: 'long_burn.nexus', place: 'near' },
        { event: 'long_burn.hearth_vote', place: 'far' },
      ],
    },
  ],
  finale: {
    preEvent: 'long_burn.last_toll',
    bosses: [{ boss: 'exchequer', intro: 'The Exchequer opens every gunport it owns. Collections has been notified.' }],
  },
  events: [...E1, ...E2, ...E3],
  endings: [
    {
      id: 'toll_paid',
      title: 'The Toll Paid',
      req: { flag: 'long_burn.deal' },
      tone: 'dark',
      meta: ['long_burn.ending_toll_paid'],
      text: [
        `The Hearth of Small Hours passes Halcyon on the Verge's terms. The details are in a contract signed in a cargo bay, and they are, everyone agrees, the best terms any ark has ever been given. That is the trouble with good terms. They make everyone else's look worse, and nobody's look like a refusal.`,
        `The Communes' first refusal dissolves into a hundred separate negotiations, exactly as Imre Halcyon predicted to the decimal place. Within a decade the Tallyhouse has a Commune wing, and children who were born on arks scrape gate-rime off Vyrnari metal in shifts, with brass chits around their necks, and are told it's only for a year.`,
        `Nell Arrowsmith flies outrider for twenty more years and never says the words of the Compact aloud again. The old brass compass still points at the same unseen star. It doesn't care who paid.`,
      ],
    },
    {
      id: 'new_power',
      title: 'A New Power',
      req: { counter: { 'long_burn.power': 3 } },
      tone: 'bittersweet',
      meta: ['long_burn.ending_new_power'],
      text: [
        `The Exchequer comes apart at the mouth of Halcyon Gate, gold burning in vacuum like a second sun, and the Hearth of Small Hours passes Halcyon untolled, as it has for three hundred years. The arks behind it pass too, and the Spiral watches, and understands that something has changed.`,
        `Within five years the Drift governs eighty arks and the long-burn lanes between them, and it is the only power in the galaxy whose roads cannot fail. Within ten, it charges Verge shipping to cross the dark. The rates are fair. The rates are always fair at first. Someone from the Tallyhouse becomes the Drift's first lane-assessor, and is very good at it.`,
        `The Compact says *we pay no toll*. It says nothing about charging one. Someone pointed that out at the third session of the Drift Council, and nobody could think of an answer. Nell flies outrider for the Council's fleet now. She tells people it's the same job. She's almost right.`,
      ],
    },
    {
      id: 'free_passage',
      title: 'Free Passage',
      req: { flag: 'long_burn.exposed' },
      tone: 'triumph',
      meta: ['long_burn.ending_free_passage'],
      text: [
        `The Exchequer breaks apart across Halcyon Gate, and the Hearth of Small Hours sails through the wreckage on its own long burn, untolled, windows lit like a town at dusk. Thirty-one thousand people watch from the hydroponic bay. Nobody cheers. They sing instead — an old Commune song about not being in a hurry.`,
        `The broadcast does what broadcasts do: it makes something everyone half-knew impossible to un-know. The Council of Ledgers suspends the labour toll at Halcyon "pending review." The review is still pending. The Tallyhouse empties over a year. Some of its people go home. Most of them go to the arks, where nobody has ever been asked for a contract number.`,
        `Nell Arrowsmith stays an outrider. She sets foot on eleven more planets in her life, always carefully, always grinning. The Hearth is still a hundred and eighty years from a star nobody has seen, and it isn't in a hurry. It never was. That was the whole point.`,
      ],
    },
    {
      id: 'the_burn_goes_on',
      title: 'The Burn Goes On',
      tone: 'bittersweet',
      meta: ['long_burn.ending_the_burn_goes_on'],
      text: [
        `The Exchequer comes apart at the mouth of Halcyon Gate, and the Hearth passes. The story that gets around the Spiral is that an ark shot a toll station, which is true and explains nothing.`,
        `The labour toll goes on at other Gates. Imre Halcyon's successor is more careful with the arks, which is to say she charges the next one politely. The Communes go back to being left alone, mostly, and argue for a generation about whether they won.`,
        `Nell says they did. "We're still burning," she says, whenever anybody asks. "That's what winning looks like, out here." She says it so often that the Hearth's children start saying it too, and then it's a proverb, and then nobody remembers who said it first. That's how the Drift likes things.`,
      ],
    },
  ],
};
export default campaign;
