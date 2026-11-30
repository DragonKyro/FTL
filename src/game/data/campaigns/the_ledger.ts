import type { CampaignDef, ChoiceDef, EventDef, Outcome } from '../../types';

// The Ledger — the Yoke-Breaker's campaign.
// Shared world with no_questions and long_burn: Korrin Vell's brother Emrys
// (Halcyon contract 0-4471), Chair Absalom Fenn's Larder, the Halcyon Toll,
// Halloway & Daughters, Comptroller Imre Halcyon, Senior Auditor Ostrel Andrachen.

const ANKARR = { name: 'Ankarr', species: 'mhirsa', faction: 'mhirsa' } as const;
const DOVIK = { name: 'Dovik', species: 'mhirsa', faction: 'mhirsa' } as const;
const BRAM = { name: 'Bram Halloway', species: 'sapien', faction: 'mhirsa' } as const;
const KORRIN = { name: 'Korrin Vell', species: 'vellisian', faction: 'blackvein' } as const;
const OSTREL = { name: 'Senior Auditor Ostrel Andrachen', species: 'sapien', faction: 'andrachen' } as const;
const IMRE = { name: 'Comptroller Imre Halcyon', species: 'sapien', faction: 'verge' } as const;

/** Lio-Ven, the Ninth Bureau inspector, is aboard and alive. */
const LIO = { flag: 'the_ledger.bureau', species: 'yssari', crewNamed: 'Lio-Ven' } as const;

// ───────────────────────────── sectors 1–3 ─────────────────────────────

const E1: EventDef[] = [
  {
    id: 'the_ledger.oath',
    title: 'Oath at Freehold',
    speaker: ANKARR,
    text: `The memorial wall at Freehold runs the length of old Pen Six: forty thousand names cut into Andrachen steel, most of them numbers, because numbers were all the dead were given. Ankarr finds her grandmother's line by touch. *Hessa, unit 9-114, who opened the doors.*

A Compact chaplain waits to hear the squadron oath. A crowd has gathered; a Yokebreaker crew going after a Senior Auditor is news. Somebody in the crowd sees Bram and says, loudly, that the wall is for Mhirsa.

Bram has sworn this oath beside Ankarr four times in twenty-two years. He looks at her now, then at his boots, and waits to be told where to stand.`,
    choices: [
      {
        text: 'Bram swears with us. He has earned the wall.',
        then: {
          text: `Ankarr puts a hand on Bram's shoulder and keeps it there through every line. The heckler goes quiet; a few others don't. *No chain. No master. Never again.* Bram's is the only voice without the old Freehold growl in it, and he says the words like a man carrying something fragile up a flight of stairs. Afterwards an elder spits beside the Yoke-Breaker's airlock. Ankarr doesn't wipe it off.`,
          effects: { rep: { mhirsa: -1 }, flag: 'the_ledger.bram_swore' },
        },
      },
      {
        text: 'Ask Bram to stand aside. Today is not the day for that fight.',
        then: {
          text: `Bram steps back to the edge of the crowd without being asked twice, which is somehow worse. The oath goes cleanly. The crowd approves. On the walk back to the ship Tarsa says it was the right call, Dovik says nothing, and Bram makes a joke about Sapien knees not being built for kneeling. Nobody laughs. He doesn't seem to expect them to.`,
          effects: { rep: { mhirsa: 1 }, flag: 'the_ledger.bram_aside' },
        },
      },
      {
        text: "(Mhirsa) Have Ankarr swear the founders' oath — the version with the fourth line.",
        req: { species: 'mhirsa', crewNamed: 'Ankarr' },
        then: {
          text: `Ankarr says the three lines everyone knows, then a fourth only the old ones remember: *And no chain of our own making.* The chaplain stops writing. Hessa's generation swore it; the Council quietly dropped it forty years ago, when the hunter squadrons got busy. The crowd mutters. Bram swears beside her and nobody objects, because nobody is sure any more what they would be objecting to.`,
          effects: { flag: ['the_ledger.old_oath', 'the_ledger.bram_swore'], log: "Swore the founders' oath at Freehold, fourth line included." },
        },
      },
    ],
  },
  {
    id: 'the_ledger.breadcrumb',
    title: 'First Breadcrumb',
    speaker: DOVIK,
    text: `Dovik has spent three days with the fragment spread across the mess table, weighted with ration tins. "Feed, heat, *units*," he says. "Paid quarterly through something called Thornwick Clearing, in the Shadow Exchange. That's our door."

The exit beacon is occupied. A slim gilt courier waits there with its guns cold and its comms warm. The hail comes in a pleasant tenor: "Captain. The Senior Auditor understands you have come into possession of some private papers. He would like them back. He offers a generous sum, and his genuine regret for any distress they have caused."

Tarsa makes a noise like a kettle coming to the boil.`,
    choices: [
      {
        text: 'Tell him where to file his regret. Weapons hot.',
        then: {
          text: `"How disappointing," says the tenor, without any disappointment at all, and the courier's guns warm. Tarsa is already at the weapons console, grinning the way Mhirsa grin: a great many teeth and no humour whatsoever.`,
          fight: { faction: 'andrachen', template: 'scout', strength: 0, surrender: true, name: 'Gentle Hand' },
          win: {
            text: `In the wreckage: a sealed dispatch case addressed to Thornwick Clearing in a florid hand. Dovik reads it twice. "They're expecting us," he says. "Good. Then they'll have the books out."`,
            effects: { loot: 'low' },
          },
          surrender: {
            text: `The courier's pilot surrenders the dispatch case, the scrap, and — unprompted — their own sincere regret. Tarsa wants to keep the pilot. Ankarr makes her give the pilot back.`,
            effects: { loot: 'mid' },
          },
        },
      },
      {
        text: "(Transpad) Beam aboard while they're still talking.",
        req: { system: 'teleporter' },
        then: {
          text: `The courier's crew are three Sapiens and a startled Sarn, none of whom expected a business proposal to be answered with a boarding party. Ankarr takes the nav-log. Tarsa takes their sidearms. Dovik takes, for reasons of his own, a tin of very good tea. The log holds Thornwick Clearing's private docking codes.`,
          effects: { flag: 'the_ledger.thornwick_codes', loot: 'mid', hurtCrew: 10 },
        },
      },
      {
        text: '(Sensors) Keep him talking. Trace where the transmission goes.',
        req: { system: 'sensors' },
        then: {
          text: `Ankarr keeps the tenor talking about regret — he has a great deal to say on the subject — while Dovik follows the carrier wave home. It bounces twice and lands somewhere very expensive in the Shadow Exchange. By the time the courier gives up and jumps, you know Thornwick's approach vector and which of its guns are dummies.`,
          effects: { flag: 'the_ledger.thornwick_codes', fuel: 1 },
        },
      },
      {
        text: 'Take the money. Hand over a copy, with the important pages missing.',
        random: [
          {
            weight: 2,
            text: `Dovik copies the fragment and removes the three pages that matter. The courier's purser counts out the sum, wishes you safe travels and jumps. "He'll know by tonight," says Dovik. "Yes," says Ankarr. "But we'll be paid by tonight." Tarsa doesn't speak to either of them until the next beacon.`,
            effects: { scrap: 50, flag: 'the_ledger.took_andrachen_scrap' },
          },
          {
            weight: 1,
            text: `The purser reads the copy before paying, which is rude, and thorough. "Pages four, seven and nine are missing," says the tenor. "How very Mhirsa." The courier's guns come up.`,
            fight: { faction: 'andrachen', template: 'scout', strength: 0, surrender: true, name: 'Gentle Hand' },
          },
        ],
      },
    ],
  },
  {
    id: 'the_ledger.bureau',
    title: 'The Bureau Wants In',
    speaker: { name: 'Inspector Lio-Ven', species: 'yssari', faction: 'consilium' },
    text: `A Consilium cutter with no markings drifts alongside, running lights pulsing in slow blue patterns. Its only passenger is an Yssari in a raincoat, which is an affectation in vacuum. "Inspector Lio-Ven, Ninth Bureau," she says. "We have watched Ostrel Andrachen for nineteen years. In that time we have seen him twice. Both times at funerals."

She wants a berth. She can hear lies, she knows the Exchange's banks, and the Bureau would very much like the ledger when you're finished with it.

Tarsa's lips pull back from her teeth. The Consilium took thirty-five years to recognise the Compact, and the Bureau has, on occasion, traded with Andrachen to reach bigger fish. Ankarr looks at you.`,
    choices: [
      {
        text: "Welcome aboard, Inspector. We'll need someone who can hear lies.",
        then: {
          text: `Lio-Ven moves into the storage locker behind the medbay and lines it with damp cloth. Tarsa announces that she will be watching the Inspector. The Inspector, whose skin flickers an amused green, says she would expect nothing less. On the first night she tells Bram he is the only one aboard who hasn't lied to her yet. Bram doesn't know what to do with that.`,
          effects: { crew: { species: 'yssari', name: 'Lio-Ven' }, flag: 'the_ledger.bureau', rep: { consilium: 1, mhirsa: -1 } },
        },
      },
      {
        text: "The Compact doesn't share. Thank her and send her home.",
        then: {
          text: `"Of course," says Lio-Ven, her lights dimming to a patient violet. "When you find him, you may want a court that isn't yours. The offer stands." The cutter peels away. Tarsa looks almost disappointed she didn't get to be rude.`,
          effects: { rep: { mhirsa: 1 } },
        },
      },
      {
        text: 'Trade information for information. No berth.',
        then: {
          text: `She gives you Thornwick Clearing's owners — a chain of shell firms that ends, unsurprisingly, nowhere — and its insurance underwriter, which is more useful: the station's guns are leased, and the lease lapsed last month. In return you promise her a copy of whatever you find. She doesn't make you swear. Yssari don't need you to.`,
          effects: { flag: ['the_ledger.thornwick_codes', 'the_ledger.promised_bureau'], rep: { consilium: 1 } },
        },
      },
    ],
  },
  {
    id: 'the_ledger.clearing_station',
    title: 'The Clearing-Station',
    text: `Thornwick Clearing looks like what it claims to be: a customs house for cargo moving between the Exchange's private banks. Polite lights. A tidy ring of warehouses. A small shrine to commerce with a donation slot.

Inside one warehouse, according to the fragment's routing codes, is a records vault holding the rest of the books. The station has six guns and, judging by the traffic, a staff of about forty: clerks, loaders, a night cook.

"Clerks," says Tarsa, tasting the word. "Somebody has to write the numbers down."

Ankarr checks the armory locker. "Nobody dies who doesn't reach for a gun," she says. It's the squadron rule. She says it like she's reminding herself.`,
    choices: [
      {
        text: '(Transpad) Put a team straight into the records vault.',
        req: { system: 'teleporter' },
        then: {
          text: `The Transpad drops Ankarr, Tarsa and Dovik into a vault the temperature of a wine cellar. Rows of physical ledgers — Andrachen never trusted anything a Bureau slicer could reach. They take what they can carry. An alarm sounds on the way out; the station's guns wake late and confused. You're gone before they find a target.`,
          effects: { loot: 'mid', hurtCrew: 10 },
        },
      },
      {
        text: '(Sapien) Send Bram through the front door as a clearance clerk.',
        req: { species: 'sapien', crewNamed: 'Bram' },
        then: {
          text: `Bram walks in with a borrowed waistcoat and a datapad full of nonsense, and comes out forty minutes later with a vault pass and a fixed smile. "They use the old forms," he says. "Labour on the blue sheet, cargo on the buff. I knew which stamp went where." He frowns. "I don't know how I knew that." The team goes in on his pass. Nobody gets hurt. Bram doesn't sleep.`,
          effects: { flag: 'the_ledger.bram_knew_forms', loot: 'mid' },
        },
      },
      {
        text: '(Armory) Arm up and do it the honest way.',
        req: { system: 'armory' },
        then: {
          text: `The squadron goes in armoured and loud. The guards reach for guns. The clerks, mostly, don't. Mostly. Tarsa comes back with blood on her gauntlets and a stack of ledgers under one arm and doesn't say whose. Ankarr counts heads twice. "Nobody who didn't reach," she says, to nobody. The station is still firing as you jump.`,
          effects: { flag: 'the_ledger.thornwick_blood', loot: 'high', hull: -3, rep: { mhirsa: 1 } },
        },
      },
      {
        text: 'Use the docking codes and walk in like a bullion run.',
        req: { flag: 'the_ledger.thornwick_codes' },
        then: {
          text: `The codes are good. Thornwick's docking ring welcomes the Yoke-Breaker as a scheduled bullion collection. By the time the night cook notices the collectors are Mhirsa with sledgehammers, the vault is open. He offers everyone soup. Dovik, to general astonishment, accepts, and asks for the recipe.`,
          effects: { loot: 'mid' },
        },
      },
      {
        text: 'Shoot the guns off and dock.',
        then: {
          text: `Thornwick's six guns turn out to be leased, badly maintained and crewed by clerks. That doesn't make them miss. Ankarr repeats the squadron rule over the comm, slower this time — nobody dies who doesn't reach for a gun — and then the first shot hits the bow.`,
          fight: { faction: 'andrachen', template: 'station', strength: 0, name: 'Thornwick Clearing', surrender: true },
          win: {
            text: `With the guns silent, the clerks surrender in an orderly queue, as though it were a procedure they'd rehearsed. Perhaps it was. The vault holds the books.`,
            effects: { loot: 'mid' },
          },
          surrender: {
            text: `The station manager surrenders the vault keys on a velvet cushion. It is the most Andrachen thing you have ever seen.`,
            effects: { loot: 'mid' },
          },
        },
      },
    ],
  },
  {
    id: 'the_ledger.letter',
    title: 'Letter from Home',
    speaker: BRAM,
    text: `Mail catches the Yoke-Breaker at a Vein relay: a packet for Bram, forwarded three times, smelling faintly of the cedar oil his mother uses on her desk. It's from his sister Prudence. *Mother isn't well. The firm has had visitors. Where are you? Come home if you can — or at least write, you great idiot.*

Bram reads it twice and puts it in his breast pocket. "Halloway and Daughters," he says to the room. "Clearance agents. Mother's been stamping manifests since before I was born. I send money home every quarter. Every quarter she sends it back."

He asks if he can reply. Just to say he's alive, and roughly where.`,
    choices: [
      {
        text: "Of course. Tell her you're alive — and where to write.",
        then: {
          text: `Bram writes three pages, mostly about Ankarr's cooking, and gives the relay your next two stops so Prudence can write back. He looks lighter afterwards. Dovik, who has started reading the Thornwick books at night, watches him go to bed and says nothing.`,
          effects: { flag: 'the_ledger.letter_sent' },
        },
      },
      {
        text: "Write — but no locations. We're hunting an Auditor.",
        then: {
          text: `Bram nods; he's been a Yokebreaker a long time. The letter says *alive, well, fed badly* and nothing else. "She'll be furious," he says, almost fondly. "Halloways hate a blank on a form."`,
        },
      },
      {
        text: '(Yssari) Ask Lio-Ven what the Bureau knows about the Halloways.',
        req: LIO,
        then: {
          text: `Lio-Ven's lights go very still. "The Bureau has a file on Halloway and Daughters," she says. "I am not permitted to tell you what is in it. I am permitted to tell you that it is thick." Bram looks at her for a long moment. He doesn't reply to the letter. He keeps it anyway.`,
          effects: { flag: 'the_ledger.bram_warned' },
        },
      },
      {
        text: 'Not now, Bram. Radio silence.',
        then: {
          text: `"Right," says Bram. "Course." He folds the letter very small. Later you find him in the galley composing a reply he doesn't send, crossing out the same line again and again.`,
        },
      },
    ],
  },
  {
    id: 'the_ledger.korrins_price',
    title: "Korrin's Price",
    speaker: KORRIN,
    text: `The Thornwick books say Nine-Below is supplied through the Veins: food, heat-cells, medicine, a monthly crate marked NURSERY. Every run is signed off by a Black Vein Chair. And the Chair of Chairs has sent an invitation.

Korrin Vell receives you aboard *Kingfisher* in a cabin full of other people's trophies. She is past sixty, Vellisian-tall, her house tattoos half scraped away. A brass toll-token walks across her knuckles while she talks.

"Nine-Below is a client," she says. "Selling a client to Mhirsa is very bad for business. So it will cost you. A hundred and twenty, sweetheart — or a favour, named later, when I need it."

Bram is watching the token. "That's a Halcyon labour chit," he says quietly. Korrin's hand closes over it.`,
    choices: [
      {
        text: 'Pay her. Clean, no strings.',
        req: { scrap: 120 },
        then: {
          text: `Korrin counts it without looking. She writes coordinates on the back of a playing card, and Ankarr reads them and goes grey around the mouth. The station is in the Marches. In Compact space. Two systems from Freehold. "A hundred and twenty years," Korrin says, almost kindly. "Right under your noses. They always are."`,
          effects: { scrap: -120 },
        },
      },
      {
        text: 'A favour, then. Name it later.',
        then: {
          text: `"Lovely," says Korrin. The card with the coordinates is already in her other hand; she was never going to let you leave without it. The station is in the Marches, two systems from Freehold. "Don't look so stricken. It'll be something small. Probably." The token goes back to walking across her knuckles.`,
          effects: { flag: 'the_ledger.owe_korrin', rep: { blackvein: 1 } },
        },
      },
      {
        text: "(Yssari) Have Lio-Ven tell you what Korrin isn't saying.",
        req: LIO,
        then: {
          text: `"She is not afraid of you," Lio-Ven signals, in light only the translator catches. "She wants that station gone. She wanted it gone before you arrived." Korrin cannot read Yssari light, but she can read a room. She laughs. "Fine. One of my Chairs supplies that place and I'd like him to stop. Call it a discount." She halves the price.`,
          choices: [
            {
              text: 'Pay the discounted price.',
              req: { scrap: 60 },
              then: {
                text: `Sixty scrap and a playing card change hands. The coordinates are in the Marches, two systems from Freehold. Ankarr reads them three times. "Under our feet," she says. "The whole time." Korrin is already pouring herself a drink.`,
                effects: { scrap: -60 },
              },
            },
            {
              text: 'Still a favour. Keep the scrap.',
              then: {
                text: `"Even better," says Korrin, and gives you the card. Two systems from Freehold. In Compact space. Lio-Ven's lights flicker an unhappy amber: whatever the favour is, Korrin already knows what she'll ask.`,
                effects: { flag: 'the_ledger.owe_korrin', rep: { blackvein: 1 } },
              },
            },
          ],
        },
      },
      {
        text: 'Ask about the token.',
        then: {
          text: `Korrin turns the chit over. HALCYON · SEVEN YEARS · 0-4471. "My little brother's," she says. "He signed at Halcyon thirty-one years ago so I could make the jump and he couldn't. Seven years, they told him. They sold his paper on, and on, and then it went dark." She smiles. It is a very good smile with nothing behind it. "That's not for sale either. Scrap or favour?"`,
          effects: { flag: 'the_ledger.knows_korrin_brother' },
          choices: [
            {
              text: 'Scrap.',
              req: { scrap: 120 },
              then: {
                text: `She counts it and hands over the card. The station is in the Marches, two systems from Freehold. "Right under your noses," she says. "They always are."`,
                effects: { scrap: -120 },
              },
            },
            {
              text: 'A favour.',
              then: {
                text: `"Lovely." The card slides across the table: the Marches, two systems from Freehold. Korrin pockets the token, and for a second she looks every one of her years.`,
                effects: { flag: 'the_ledger.owe_korrin', rep: { blackvein: 1 } },
              },
            },
          ],
        },
      },
      {
        text: "Threaten her. The Compact doesn't buy from slavers.",
        then: {
          text: `"I don't sell people," says Korrin, mildly offended. "I sell *information about* people. Very different; ask a lawyer." She flicks the card across the table anyway — the Marches, two systems from Freehold. "Have it free. And when you leave, my friends will see you out."`,
          effects: { rep: { blackvein: -2, mhirsa: 1 } },
          fight: { faction: 'blackvein', template: 'gunship', strength: 1, name: 'Velvet Knife', surrender: true },
          win: { text: `The Velvet Knife's crew hadn't expected Mhirsa to be quite so enthusiastic. Its hold pays for the paint. Korrin sends a message afterwards, unprompted: *No hard feelings, sweetheart. Hard feelings are bad for business.* Ankarr reads it twice and laughs for the first time in a week.`, effects: { loot: 'mid' } },
        },
      },
    ],
  },
];

// ───────────────────────────── sectors 4–5 ─────────────────────────────

const BRAM_CHOICES: ChoiceDef[] = [
  {
    text: 'Take the files. Bram should have been here for this.',
    req: { not: { crewNamed: 'Bram' } },
    then: {
      text: `Constance Halloway listens to what happened to her son without moving anything but her eyes. Then she unlocks the files herself and stands aside. "Take them," she says. "He would have wanted you to have them. He always did want to be on the right side of a form." Nobody aboard can think of anything to say to that.`,
      next: 'the_ledger.halloway_files',
    },
  },
  {
    text: 'Bram stays with us. Take the files and go.',
    req: { crewNamed: 'Bram' },
    then: {
      text: `You take the files. Constance doesn't try to stop you; she only watches Bram carry the boxes to the ship one at a time, as if he were moving out. Tarsa says, loudly, that a Halloway shouldn't wear the oath. Ankarr says Bram swore it before Tarsa was born. Nobody says anything after that, all the way to the jump.`,
      effects: { flag: 'the_ledger.kept_bram', rep: { mhirsa: -1 } },
      next: 'the_ledger.halloway_files',
    },
  },
  {
    text: 'Exile him. Bram, stay here with your mother.',
    req: { crewNamed: 'Bram' },
    then: {
      text: `Bram looks at you for a long moment. Then he unpins the squadron badge from his collar and lays it on his mother's desk, precisely, the way you'd lay down a hand you've lost with. "I'll be here," he tells Ankarr. "When you want to shout at me." She doesn't answer. Tarsa carries the files out alone. Ankarr doesn't speak again until the next jump, and then only to give a heading.`,
      effects: { loseCrewNamed: 'Bram', flag: 'the_ledger.bram_exiled', rep: { mhirsa: 1 }, log: 'Left Bram Halloway at his family firm.' },
      next: 'the_ledger.halloway_files',
    },
  },
  {
    text: 'Let Bram choose.',
    req: { crewNamed: 'Bram' },
    random: [
      {
        text: `Bram takes the oath badge off, looks at it, and pins it back on. "Mother," he says, "I'm giving the Compact your books. All of them. Then I'm going to visit you in whatever prison they put you in, every quarter, and you can send me home every time." Constance laughs once, a sound like a ledger closing. Bram carries the files out himself.`,
        effects: { flag: ['the_ledger.kept_bram', 'the_ledger.bram_chose'], rep: { mhirsa: 1 } },
        next: 'the_ledger.halloway_files',
      },
      {
        text: `Bram stands there a long time. "She's seventy," he says at last. "Somebody has to be here when the Compact comes for her. I'd rather it was me." He hands Ankarr the vault keys and his squadron badge together. She takes the keys. She makes him keep the badge.`,
        effects: { loseCrewNamed: 'Bram', flag: 'the_ledger.bram_left', log: 'Bram Halloway stayed behind with his mother.' },
        next: 'the_ledger.halloway_files',
      },
    ],
  },
];

const REUNION: Outcome = {
  text: `Emrys comes to the comm in boiler-hand's coveralls with the chit at his throat. Korrin looks at him for a long time. Then the Chair of Chairs, who has buried every rival she ever had, puts her palm flat against her screen like a child at a window. "You got old," she says. "You got *tall*," says Emrys, which makes no sense and makes her laugh until she has to look away. He crosses in her shuttle. An hour later a crate follows, unasked, with a card: *We're square. No — we're not. I owe you.*`,
  effects: { loseCrewNamed: 'Emrys', unflag: 'the_ledger.owe_korrin', flag: 'the_ledger.korrin_owes', loot: 'high', rep: { blackvein: 3 }, meta: 'the_ledger.emrys_home', log: 'Returned Emrys Vell to his sister.' },
};

const E2: EventDef[] = [
  {
    id: 'the_ledger.halloway_page',
    title: 'Page Nine',
    speaker: DOVIK,
    text: `Dovik has been sleeping two hours a night with the Thornwick books. This morning he comes to the bridge holding one page by the corner, as if it might bite.

Labour delivered to Site Nine-B, quarterly. Two hundred and eleven contracts in thirty years: cooks, technicians, nursery staff, boiler hands. Indentures bought cheap at the Halcyon Toll and resold. Every one cleared, stamped and certified by the same agent.

*Halloway & Daughters, Clearance Agents. Est. 98 years.*

Bram reads it over Dovik's shoulder. He reads it again. Tarsa has already put herself between him and the weapons locker, which is, perhaps, the most honest thing anyone does all day.`,
    choices: [
      {
        text: 'Bram. Did you know?',
        then: {
          text: `"No," says Bram. Then: "I knew they cleared labour. Everybody clears labour. I didn't know where it went." He sits down on the deck because his legs have decided to. Ankarr looks at him for a long time. "Then we go and ask your mother," she says. It isn't a question, and he doesn't treat it like one.`,
        },
      },
      {
        text: 'You knew the forms at Thornwick, Bram. Blue sheet, buff sheet.',
        req: { flag: 'the_ledger.bram_knew_forms' },
        then: {
          text: `Bram flinches. "I grew up under that desk," he says. "I sorted the stamps for pocket money. Labour on the blue. I thought—" He stops. "I thought labour meant people who'd chosen to work." Nobody aboard believes he knew. Nobody aboard can quite forgive him for never asking.`,
        },
      },
      {
        text: '(Yssari) Ask Lio-Ven whether he is lying.',
        req: LIO,
        then: {
          text: `"He is telling the truth," Lio-Ven says. "He did not know." She lets that sit. "He is lying about something else. He is telling himself his mother didn't know either." Bram doesn't argue. Tarsa steps away from the locker by about an inch.`,
          effects: { flag: 'the_ledger.bram_cleared' },
        },
      },
      {
        text: 'Confine him to quarters until we reach the firm.',
        then: {
          text: `Bram goes without a word. Ankarr walks him there herself and stands outside the door for an hour, which is either guard duty or the other thing. Tarsa is satisfied. Dovik, for the first time in twenty years, eats his dinner alone.`,
          effects: { flag: 'the_ledger.bram_confined' },
        },
      },
    ],
  },
  {
    id: 'the_ledger.ambush',
    title: 'They Knew',
    text: `Two Andrachen gunships are waiting at a beacon nobody should have known you'd use. They don't hail. They don't need to.

Dovik pulls up the relay log. This beacon is the second of the two stops Bram gave his sister. Bram sees it at the same moment. He doesn't say anything; there isn't anything to say. His mother's desk smells of cedar oil, and someone has been reading her mail.`,
    choices: [
      {
        text: "Fight. We'll talk after.",
        then: {
          fight: { faction: 'andrachen', template: 'gunship', strength: 1, name: 'Fair Dividend', surrender: true },
          win: {
            text: `Bram fights the whole engagement from the shield station without a word. Afterwards he asks to see you and says, "I'll get off at the next port, if you want. I'd understand." Ankarr answers before you can. "Sit down, Bram." He sits.`,
            effects: { loot: 'mid' },
          },
        },
      },
      {
        text: 'Run. Their engines are newer than ours, but not by much.',
        random: [
          { weight: 2, text: `The Yoke-Breaker jumps with the gunships' fire chewing at its engines. It isn't dignified. It works. Bram spends the next watch patching the drive housing with his own hands and won't let anyone help.`, effects: { hull: -4 } },
          {
            weight: 1,
            text: `The gunships were waiting for exactly that. A tether-mine catches your drive mid-spool, and the guns come round. Bram is already at the shield station, white-faced, working the controls as if he could make it not his fault by working them hard enough.`,
            fight: { faction: 'andrachen', template: 'gunship', strength: 1, name: 'Fair Dividend' },
          },
        ],
      },
    ],
  },
  {
    id: 'the_ledger.halloway',
    title: 'Halloway & Daughters',
    speaker: { name: 'Constance Halloway', species: 'sapien', faction: 'andrachen' },
    text: `Halloway & Daughters occupies three floors of a counting-house above an Exchange canal: brass rails, green lamps, cedar oil and old paper. Constance Halloway receives you in her office. She is seventy and upright, and she kisses her son on both cheeks before she looks at the Mhirsa behind him.

"We clear labour," she says. "We have cleared labour for ninety-eight years. Where it goes afterwards is the client's business. I never saw a station. I never asked to." Her hands are perfectly steady. "Bram, darling. You look thin."

The firm's files fill the wall behind her. Ankarr wants them. Tarsa wants more than that. And Bram stands between his mother and his oldest friend, waiting for somebody to tell him which way to face.`,
    choices: [
      ...BRAM_CHOICES,
      {
        text: '(Yssari) Have Lio-Ven read Constance first.',
        req: LIO,
        then: {
          text: `"Every word she has said is true," Lio-Ven says. "She never saw a station. She made very sure she never saw one." Constance's composure tilts by a single degree. "There is someone in your files," Lio-Ven goes on, "you think about at night." A long pause. "The Vellisian," says Constance Halloway. "He wrote to us once, asking about his contract. I filed the letter." Now: Bram.`,
          effects: { flag: 'the_ledger.bram_cleared', rep: { consilium: 1 } },
          choices: BRAM_CHOICES,
        },
      },
    ],
  },
  {
    id: 'the_ledger.halloway_files',
    title: 'The Card in the Files',
    speaker: DOVIK,
    text: `Dovik works through the Halloway files on the jump out, and stops at a card older than he is.

*VELL, EMRYS. Vellisian. Halcyon Toll contract 0-4471, seven years. Resold ×3. Placed: Site Nine-B, boiler hand. Status: perpetual (arrears).* Clipped to it, a letter in a careful hand, asking how much longer. Filed. Unanswered.

Vell. Like the Chair of Chairs. Like the brass labour-chit walking across her knuckles.

"Perpetual," says Dovik. "They charged him for his air and his food and added it to the seven years. He's been paying off his own breathing for thirty-one years." He sets the card down very gently. "If he's alive, he's at Nine-Below."`,
    then: { effects: { flag: 'the_ledger.knows_emrys', log: "Found Emrys Vell's contract in the Halloway files." } },
  },
  {
    id: 'the_ledger.larder',
    title: 'The Larder',
    text: `Before Nine-Below, the Larder. Every supply run to the station stages through a Black Vein safehouse on a frozen moonlet: Chair Absalom Fenn's cold-store, where the station's approach codes sit with crates of infant formula and sedatives.

Someone has hired protection. A hunter-hull holds station over the Larder: sleek, mean, one hardpoint more than its frame should carry. Its transponder reads SHRIKE. It hasn't fired. On the open channel, someone who sounds like they'd rather be anywhere else is saying, "We're just here to keep the lights on. Nobody needs to be a hero."

Ankarr cracks her knuckles one at a time. "Somebody does," she says.`,
    choices: [
      {
        text: 'Hit the hunter. Then the Larder.',
        then: {
          fight: { faction: 'blackvein', template: 'fighter', strength: 1, name: 'Shrike', flee: true, surrender: true },
          win: {
            text: `The Shrike breaks off with its fourth hardpoint smoking. Fenn's guards surrender rather than freeze. In the cold-store: four hundred crates of formula, a pallet of sedatives, and a locked case holding Nine-Below's approach codes and a duty roster.`,
            effects: { flag: 'the_ledger.codes', loot: 'mid' },
          },
          fled: {
            text: `The Shrike jumps away trailing coolant, and Fenn's guards lose their nerve. The locked case on Fenn's desk holds Nine-Below's approach codes and a duty roster.`,
            effects: { flag: 'the_ledger.codes', loot: 'low' },
          },
          surrender: {
            text: `The hunter's owner — a Sapien called Sabe Kincaid, furious mostly with themself — surrenders and swears they were told it was a cold-store. "It is a cold-store," says Ankarr. She lets them go. The codes are in Fenn's desk.`,
            effects: { flag: 'the_ledger.codes', loot: 'mid', meta: 'the_ledger.met_shrike' },
          },
        },
      },
      {
        text: 'Hail the hunter. Give them a reason to leave.',
        then: {
          text: `"Here's a number," Ankarr says. "Forty-one. That's how many children are on the station this Larder feeds. Dovik worked it out from the formula orders." Silence. Then a younger, sharper voice: "Sabe Kincaid. I own that ship. We were told it was a cold-store." "It is a cold-store," says Ankarr. The Shrike leaves without firing. Somebody aboard says *no questions, my arse* just before the channel drops.`,
          effects: { flag: ['the_ledger.codes', 'the_ledger.spared_shrike'], meta: 'the_ledger.met_shrike' },
        },
      },
      {
        text: '(Transpad) Ignore the hunter. Put a team straight into the cold-store.',
        req: { system: 'teleporter' },
        then: {
          text: `Ankarr and Tarsa materialise between pallets of infant formula, which is not what either of them expected to die beside. Fenn's guards are cold and slow. The codes are in a case on Fenn's desk with the station's duty roster. The hunter hammers your shields the whole time, then jumps when it realises there's nothing left to protect.`,
          effects: { flag: 'the_ledger.codes', hull: -4, loot: 'low' },
        },
      },
      {
        text: '(Veil) Go dark and slip past them both.',
        req: { system: 'cloaking' },
        then: {
          text: `Under the veil the Yoke-Breaker drifts past the hunter close enough to read its hull number. Dovik slices the Larder's beacon from four hundred metres and copies the approach codes while Fenn's guards argue about whose turn it is to make tea. Nobody ever knows you were there.`,
          effects: { flag: 'the_ledger.codes' },
        },
      },
    ],
  },
  {
    id: 'the_ledger.nine_below',
    title: 'Nine-Below',
    text: `Freehold was Breeding Station Nine. Nobody ever asked what was below it.

Nine-Below sits in the ring-shadow of a gas giant two systems from Freehold — in Compact space, close enough that on a clear night its staff could have seen the lights of the capital. It has been here a hundred and twenty years. It looks like an ice-miner's habitat. It has a nursery.

Guarding it is the *Patience Rewarded*, an Andrachen cruiser that has plainly been waiting a long time for something to happen. Ankarr stands at the viewport and doesn't move. Tarsa checks her gauntlet seals for the fourth time. Dovik has stopped counting formula orders.

"Weapons," Ankarr says. It's barely a word.`,
    choices: [
      {
        text: "Send Fenn's approach codes. Get close before they know.",
        req: { flag: 'the_ledger.codes' },
        then: {
          text: `The codes buy you four minutes of being a supply tender. By the time the cruiser realises supply tenders don't arm missiles, you're inside its guns.`,
          fight: { faction: 'andrachen', template: 'cruiser', strength: 2, name: 'Patience Rewarded' },
          win: { text: `The Patience Rewarded breaks apart in the ring-shadow. The station's guns fall silent one by one, as if someone inside had been waiting for permission.`, effects: { loot: 'high' }, next: 'the_ledger.nine_below_inside' },
          fled: { text: `You pull out, patch what you can, and come back in on the cruiser's blind side. It's enough. Barely. Tarsa spends the whole second approach reciting the oath under her breath, and nobody tells her to stop.`, effects: { hull: -5 }, next: 'the_ledger.nine_below_inside' },
        },
      },
      {
        text: '(Bonebreaker Drills) Drill a boarding party into the cruiser while the guns duel.',
        req: { augment: 'bonebreaker' },
        then: {
          text: `The drills chew through the cruiser's plating like bread crust. Tarsa goes in first, roaring the oath. It doesn't end the fight. It tilts it.`,
          effects: { hurtCrew: 15 },
          fight: { faction: 'andrachen', template: 'cruiser', strength: 2, name: 'Patience Rewarded' },
          win: { text: `The Patience Rewarded goes dark from the inside out. Tarsa comes back carrying its captain's gilt epaulettes, which she later uses to polish her boots.`, effects: { loot: 'high' }, next: 'the_ledger.nine_below_inside' },
          fled: { text: `You break off, regroup, and go back in. The second pass is uglier, and it works. Tarsa comes back through the drill-hole with someone else's blood on her gauntlets and doesn't say whose. Behind her, the station's guns have gone quiet.`, effects: { hull: -5 }, next: 'the_ledger.nine_below_inside' },
        },
      },
      {
        text: 'Straight in. Let them see us coming.',
        then: {
          text: `The cruiser sees you coming a long way off. So does the station. Both of them open fire. Ankarr doesn't flinch. "Good," she says. "Let them see. Let them know exactly who came." Beside her, Dovik is quietly praying in Old Freehold, which he doesn't believe in.`,
          fight: { faction: 'andrachen', template: 'cruiser', strength: 3, name: 'Patience Rewarded' },
          win: { text: `The Patience Rewarded dies slowly and expensively. When it's over, the station's guns are pointing politely away. Someone inside has turned them by hand, one at a time. Ankarr stares at that for a long moment before she gives the order to dock.`, effects: { loot: 'high' }, next: 'the_ledger.nine_below_inside' },
          fled: { text: `You pull out, patch what you can, and come back in on the cruiser's blind side. It's enough. Barely. Tarsa spends the whole second approach reciting the oath under her breath, and nobody tells her to stop.`, effects: { hull: -5 }, next: 'the_ledger.nine_below_inside' },
        },
      },
    ],
  },
  {
    id: 'the_ledger.nine_below_inside',
    title: 'The Nursery',
    text: `The nursery is warm. That's the first thing. Someone has painted suns on the corridor walls.

Forty-one Mhirsa children, the oldest about nine and already as tall as Bram. They stand in rows when the airlock opens, because that is what you do when a door opens. A Sapien nurse in a grey smock steps in front of them with her arms out, shaking, and says, "Please. They're frightened of loud noises."

Twenty-six staff: nurses, tutors, a cook, two geneticists. Sapien, mostly; a few wear the dull brass chits of Halcyon indentures on cords around their necks. In the lab, Dovik finds the reason Nine-Below exists, and sits down on the floor.

"They fixed it," he says. "The sixty years. They found the switch."`,
    choices: [
      {
        text: 'Dovik. Explain.',
        then: {
          text: `Andrachen built the Mhirsa to die young: cheap to feed, quick to replace, no old soldiers with long memories. Nine-Below's geneticists found the switch and turned it off. These children could live a hundred and fifty years. "It only works on embryos," Dovik says. "Before the first division. Nobody alive can have it. Not me. Not Ankarr." Ankarr, who is forty-four, says nothing at all.`,
          next: 'the_ledger.nine_below_verdict',
        },
      },
      {
        text: 'Find Emrys Vell. Check the boiler room.',
        req: { flag: 'the_ledger.knows_emrys' },
        then: {
          text: `The boiler room is the warmest place on the station. A thin Vellisian in his sixties kneels at a heat-exchanger, house tattoos faded nearly to nothing, a chit on a cord at his throat: 0-4471. He doesn't look up. "If you're here to free the children," he says, "mind the third pipe. It runs the nursery heat, and they get chilblains." He asks, politely, whether his contract is finished.`,
          effects: { flag: 'the_ledger.found_emrys' },
          choices: [
            {
              text: "It's finished. You're coming with us.",
              then: {
                text: `Emrys takes off the chit, then after a moment puts it back on. "Habit," he says. He insists on showing Tarsa how to bleed the third pipe before he'll leave, and she lets him, which tells you more about Tarsa than anything she has said aloud.`,
                effects: { crew: { species: 'vellisian', name: 'Emrys Vell' }, flag: 'the_ledger.emrys' },
                next: 'the_ledger.nine_below_verdict',
              },
            },
            {
              text: "Not yet. You'll face the verdict with the rest of the staff.",
              then: {
                text: `He nods as if this, too, were a clause he had read. "Of course." He goes back to the heat-exchanger. The children are still cold, and somebody has to keep the pipes running until somebody else decides.`,
                next: 'the_ledger.nine_below_verdict',
              },
            },
          ],
        },
      },
      {
        text: 'Ask Dovik what else is in the lab.',
        then: {
          text: `Dovik pulls up the oldest files. Andrachen didn't design the Mhirsa: they copied a Vyrnari template from a Crèche archive and *cut things out*. The short life was one cut. The template's annotations are Vyrnari glyph, half-translated in an Andrachen hand: *For after. When we have become the door, these will keep the house.* "Become the door," Dovik repeats. "What does that mean?" Nobody aboard can tell him.`,
          effects: { codex: 'truth.2' },
          next: 'the_ledger.nine_below_verdict',
        },
      },
    ],
  },
  {
    id: 'the_ledger.nine_below_verdict',
    title: 'The Verdict',
    speaker: ANKARR,
    text: `The children are moved to the Yoke-Breaker's hold two by two, holding hands because they were taught to. Behind them, in the station refectory, the staff sit at long tables with their hands flat in front of them. Nobody had to tell them to do that either.

The Compact will want them. Every Mhirsa alive will want them. The nurse in the grey smock asks if she can say goodbye to the children, and Tarsa laughs in her face.

Ankarr looks at the staff for a long time. Then she looks at you. "Captain," she says. "Your call. I don't trust mine."`,
    choices: [
      {
        text: 'Free the children. The staff go to Compact justice.',
        then: {
          text: `The staff are cuffed and loaded into a tender to be towed to Freehold for trial. The nurse doesn't resist. Neither do the ones with Halcyon chits around their necks; Compact justice does not, in its current form, have a category for *slave of the slavers*. Tarsa is satisfied. Dovik writes down every name, carefully, in case anyone asks later.`,
          effects: { flag: 'the_ledger.justice', rep: { mhirsa: 2 }, loot: 'mid', meta: 'the_ledger.nine_below_justice' },
        },
      },
      {
        text: 'Free the children. Evacuate the staff to a neutral port.',
        then: {
          text: `You put the staff aboard the cruiser's lifeboats with three days' air and the coordinates of a Consilium rim port. Tarsa walks off the bridge. Ankarr watches the lifeboats go. "Hessa opened the doors at Station Nine," she says. "She let the guards out first. Said a free people doesn't start with a massacre." A pause. "People forget that part. I nearly did."`,
          effects: { flag: 'the_ledger.mercy', rep: { mhirsa: -2, consilium: 2 }, loot: 'mid', meta: 'the_ledger.nine_below_mercy' },
        },
      },
      {
        text: 'Get the children out. Then burn it — all of it.',
        then: {
          text: `The children are aboard. The staff are not. Tarsa sets the charges herself and doesn't ask anyone to help. Nine-Below goes up silently, the way things do in vacuum: a small new star in the ring-shadow, then nothing.`,
          effects: { flag: 'the_ledger.burned', rep: { mhirsa: 1, choral: -2, consilium: -2 }, loot: 'mid', meta: 'the_ledger.nine_below_burned', log: 'Burned Nine-Below with its staff aboard.' },
          next: 'the_ledger.burn_aftermath',
        },
      },
      {
        text: '(Yssari) Have Lio-Ven sort the jailers from the jailed.',
        req: LIO,
        then: {
          text: `It takes Lio-Ven three hours, one at a time. *Did you choose to come here? Did you ever try to leave?* Her lights go from blue to grey. Nine of the twenty-six are Halcyon indentures; they go on a lifeboat to a neutral port. Seventeen go to Freehold in cuffs. The nurse in the grey smock is one of the seventeen. "She volunteered," Lio-Ven says. "She loves them very much. Both are true."`,
          effects: { flag: ['the_ledger.justice', 'the_ledger.sorted'], rep: { mhirsa: 1, consilium: 1 }, loot: 'mid', meta: 'the_ledger.nine_below_justice' },
        },
      },
    ],
  },
  {
    id: 'the_ledger.burn_aftermath',
    title: 'Warm Dust',
    text: `Nine-Below burns for eleven minutes, and then there is nothing in the ring-shadow but a little warm dust. The children watch from the hold's single viewport. The smallest asks whether Matron is coming. Tarsa tells her the truth, because Mhirsa children are told the truth; that was one of Hessa's rules too.

On the bridge Ankarr sits in the pilot's chair she never uses and grips the armrests until her knuckles go pale under the fur. Nobody tells her to move.`,
    choices: [
      {
        text: 'Lio-Ven is at the airlock with her bag.',
        req: LIO,
        then: {
          text: `"I can't put this in a report," she says. "And I can't not." She takes a lifeboat toward the nearest Consilium buoy. She leaves her raincoat on its hook. Nobody moves it for the rest of the voyage.`,
          effects: { loseCrewNamed: 'Lio-Ven', rep: { consilium: -2 }, log: 'Inspector Lio-Ven left the ship after Nine-Below.' },
        },
      },
      {
        text: 'Set a course for the Rim.',
        req: { not: LIO },
        then: {
          text: `Nobody argues. Nobody speaks at all. Somewhere aft, Dovik is reading the station's duty roster aloud to himself, one name at a time, as if someone ought to.`,
        },
      },
    ],
  },
];

// ───────────────────────────── sectors 6–7 ─────────────────────────────

const COUNCIL_CHOICES: ChoiceDef[] = [
  {
    text: "Hand it over. It's their future; they decide what it's for.",
    then: {
      text: `The Councillor takes the core in both hands like a newborn. The vote to fund the Freehold Crèche Programme passes by four. Dovik walks out before the count is finished. Tarsa applauds, then stops partway through and looks at her hands. Ankarr doesn't move. She has maybe fifteen years left. She has just given away the best or worst thing she ever touched, and she doesn't know which.`,
      effects: { flag: 'the_ledger.gave_tech', rep: { mhirsa: 3 }, meta: 'the_ledger.gave_tech', log: 'Gave the Nine-Below longevity work to the Compact Council.' },
    },
  },
  {
    text: 'Destroy it. Some doors stay shut.',
    then: {
      text: `Ankarr takes the core off the table before anyone can stop her and puts a sledge-round through it on the hangar floor. The noise is enormous. In the silence afterwards an old Mhirsa at the back is crying — fifty-eight, who will now never see anything. Brekka Sorr-Hale says, very quietly, that Ankarr has just killed a hundred thousand old Mhirsa who will never be born. Ankarr says, "Yes," and walks out.`,
      effects: { flag: 'the_ledger.destroyed_tech', rep: { mhirsa: -3 }, log: 'Destroyed the Nine-Below data-core.' },
    },
  },
  {
    text: 'Neither. Seal it in the Freehold medical vault until the whole Compact can vote.',
    then: {
      text: `"When the last First-Born is gone," you say, "let everyone decide. Not a war-session in a hangar." The Councillor calls it cowardice. Dovik calls it a vault with two keys, and takes one himself. Ankarr says it's the first time in her life she's been asked to leave a decision for people not yet old enough to make it, and finds she doesn't mind.`,
      effects: { flag: 'the_ledger.sealed_tech', rep: { mhirsa: -1 } },
    },
  },
  {
    text: 'Have Ankarr quote the fourth line: no chain of our own making.',
    req: { flag: 'the_ledger.old_oath' },
    then: {
      text: `"*And no chain of our own making,*" Ankarr says, and half the hangar remembers it. The Councillor goes dark under her fur. "A soldier bred for a purpose is a soldier in chains," Ankarr says. "Hessa knew that. You took the line out." The vote to destroy the core passes by two. Sorr-Hale shakes Ankarr's hand afterwards, hard. "You're wrong," she says. "I hope you live long enough to find out."`,
      effects: { flag: 'the_ledger.destroyed_tech', rep: { mhirsa: -1 }, log: 'The Council voted to destroy the Nine-Below core.' },
    },
  },
];

const E3: EventDef[] = [
  {
    id: 'the_ledger.children',
    title: 'What They Were Taught',
    speaker: { name: 'Seventeen', species: 'mhirsa' },
    text: `The children from Nine-Below have been aboard six days. They make their bunks with hospital corners. They eat everything put in front of them and thank whoever is nearest. When Tarsa raises her voice in the galley, all forty-one stand up at once.

The oldest — she calls herself Seventeen, because that was her number — finds Ankarr at the weapons console. "Matron said someone would come to own us when we were ready," she says. "Are we ready? Are you the household now?"

The Compact has counsellors waiting at Ninefold, very good ones, who will unteach the Andrachen catechism within a year. They do not like Yokebreaker crews interfering with their methods.`,
    choices: [
      {
        text: "Hand them to the counsellors. That's what counsellors are for.",
        then: {
          text: `At Ninefold the counsellors take the children in a line: efficient, kind, and not at all gentle. *You are not property. Say it.* Seventeen says it perfectly the first time, because she has always been good at saying what she is told. The counsellors note her down as a fast learner. Ankarr watches from the ramp and doesn't wave.`,
          effects: { rep: { mhirsa: 1 } },
        },
      },
      {
        text: '(Mhirsa) Let Ankarr answer her.',
        req: { species: 'mhirsa', crewNamed: 'Ankarr' },
        then: {
          text: `Ankarr kneels, which she never does; her knees crack like pistol shots. "Nobody owns you," she says. "Not them. Not me. Not the Compact. You'll hear that a lot, and most people who say it will want something from you. I'm one of them. I want you to grow up and be rude to me." Seventeen considers this. "Is that an order?" "Yes," says Ankarr. "Damn."`,
          effects: { flag: 'the_ledger.ankarr_answered', mods: { crewXp: 10 } },
        },
      },
      {
        text: 'Ask Seventeen what she wants.',
        then: {
          text: `Nobody has asked her that before. She thinks for a full minute, frowning with her whole face. "I want Matron to come back," she says. "And I want to see where the doors opened. And I want to know what my name is." Ankarr writes all three down and promises the second and the third. She doesn't promise the first.`,
          effects: { flag: 'the_ledger.asked_seventeen' },
        },
      },
    ],
  },
  {
    id: 'the_ledger.squatters',
    title: 'Ninefold',
    speaker: { name: 'Settlement-Marshal Oda Renn-Vask', species: 'mhirsa', faction: 'mhirsa' },
    text: `Ninefold was a Consilium colony until its Gate went dark and the Consilium struck it from the evacuation list. The Compact took it in — new homes, new schools, the Compact's genius for building. Now it wants the last neighbourhood back.

Two hundred Sapien refugees are squatting in the old Consilium barracks: Rim families whose own homes are behind a dead Gate. The Settlement-Marshal has an eviction order and a squad in riot plate. "Compact land for Compact citizens," she says. "They can apply." The application takes nine years.

A Sapien boy is throwing stones at the riot plate. The riot plate is starting to throw them back.`,
    choices: [
      {
        text: 'Compact land. Not our fight.',
        then: {
          text: `The eviction goes quickly and badly. By evening the barracks are empty and the refugees are camped on the landing field, where the Compact has thoughtfully provided latrines. Tarsa says they'll be fine. Dovik says Hessa's generation squatted in Andrachen barracks for two years after the war. Tarsa says that was different. Nobody can quite say how.`,
          effects: { rep: { mhirsa: 1 } },
        },
      },
      {
        text: '(Sapien) Send Bram to talk to the families.',
        req: { species: 'sapien', flag: 'the_ledger.kept_bram', crewNamed: 'Bram' },
        then: {
          text: `Bram walks into the barracks with his hands open and comes out two hours later with a list: who's sick, who has a trade, who has family anywhere. The Marshal grudgingly accepts the list as an application, which makes it nine years shorter. "You Halloways," she says, "always good with paperwork." Bram flinches. But the families stay.`,
          effects: { flag: 'the_ledger.saved_squatters', rep: { mhirsa: -1, consilium: 2 } },
        },
      },
      {
        text: 'Stand between them. This crew will not watch this.',
        then: {
          text: `Ankarr plants herself in front of the riot squad. "Hessa's people squatted in Andrachen barracks for two years after the doors opened," she says. "Nobody evicted them." It doesn't stop the eviction. It delays it a day, and puts Ankarr's name in a report to the Council you'll be standing in front of tomorrow.`,
          effects: { flag: 'the_ledger.defied_marshal', rep: { mhirsa: -2, consilium: 1 } },
        },
      },
    ],
  },
  {
    id: 'the_ledger.council',
    title: 'The Compact Council',
    speaker: { name: 'Councillor Brekka Sorr-Hale', species: 'mhirsa', faction: 'mhirsa' },
    text: `The Council's war-session sits in a hangar at Ninefold, on folding chairs, because the Compact builds schools before it builds chambers. Councillor Brekka Sorr-Hale has read Dovik's report on the Nine-Below lab. She has read it several times.

"Andrachen made us to die at sixty," she says. "Andrachen found the cure. And the cure only works on children who are *made*." She lets that land. "So we make them. Our own crèches. Our own soldiers, who live a hundred and fifty years and remember everything. Never again — for a hundred and fifty years at a time."

Half the hangar applauds. The other half is very quiet. The data-core sits on the table in front of you, waiting.`,
    choices: [
      ...COUNCIL_CHOICES,
      {
        text: "(Yssari) Ask Lio-Ven what the Councillor isn't saying.",
        req: LIO,
        then: {
          text: `"The crèches are already built," Lio-Ven signals, for you alone. "She is not asking. She is announcing." When you put it to the Councillor she doesn't deny it. "Three crèches at Freehold," she says. "Empty. Waiting. Did you think we'd wait for a Bureau spy's permission?" The hangar has gone very quiet. The core is still on the table.`,
          effects: { rep: { consilium: 1 } },
          choices: COUNCIL_CHOICES,
        },
      },
    ],
  },
  {
    id: 'the_ledger.trail',
    title: "The Auditor's Trail",
    speaker: IMRE,
    text: `Ostrel Andrachen is moving. After Nine-Below every Andrachen account in the Exchange went quiet, and the *Gilded Mercy* left its berth with a picket line behind it: three gunships staggered across the lanes, waiting for a Mhirsa raider.

Then the comm chimes with a Verge priority code. The face is lean, grey and entirely calm. "Comptroller Imre Halcyon, Halcyon Gate. Senior Auditor Andrachen owes the Exchequer forty-one thousand, six hundred and twelve in deferred tolls. You owe it nothing. I prefer creditors who survive." A pause, precise to the half-second. "For a hundred, I will re-route his pickets. For nothing, I will wish you luck. I am never wrong about a number, Captain. Your odds are poor."`,
    choices: [
      {
        text: 'Pay the Comptroller.',
        req: { scrap: 100 },
        then: {
          text: `The transfer clears in four seconds. Two of the three pickets receive sudden customs summonses and leave. "A pleasure," says Imre. "You may like to know that Halcyon cleared two hundred and eleven contracts to Halloway and Daughters in thirty years. I do not ask where clearance goes. It is not my department." The channel closes. Dovik says something in Old Freehold that doesn't translate.`,
          effects: { scrap: -100, flag: 'the_ledger.verge_complicit', rep: { verge: 1 } },
        },
      },
      {
        text: 'No. The Verge sold those contracts to Nine-Below.',
        then: {
          text: `"Contracts are sold every day," says Imre, unbothered. "I sell passage. What people do on the far side of the Gate has never been my department." He signs off with a courteous nod, like a man closing a ledger he expects to reopen. Tarsa is already warming the guns.`,
          effects: { rep: { verge: -1 } },
        },
      },
      {
        text: "(Veil) We don't need the Verge. We go through the pickets dark.",
        req: { system: 'cloaking' },
        then: {
          text: `"Ah," says Imre, glancing at something off-screen. "A veil. That changes the number." He seems almost pleased. "Good luck, Captain. I will revise my estimates." It is, you realise later, the closest thing to a compliment the Comptroller gives.`,
          effects: { flag: 'the_ledger.veiled_trail' },
        },
      },
      {
        text: 'Ask him what Halcyon knows about contract 0-4471.',
        req: { flag: 'the_ledger.knows_emrys' },
        then: {
          text: `Imre doesn't look anything up. "Vell, Emrys. Seven years, signed thirty-one years ago. Resold to Halloway and Daughters in year three. Arrears perpetual." A pause. "His sister has asked me that question eleven times. I have declined to answer eleven times. Confidentiality is not a courtesy, Captain. It is the product." He blinks once. "I tell you because you already know. A hundred, or luck?"`,
          choices: [
            {
              text: 'A hundred.',
              req: { scrap: 100 },
              then: {
                text: `Two pickets receive urgent customs summonses and leave. "A pleasure," says Imre. Dovik watches the channel close. "He's never refused her because it was wrong," he says. "He refused because it wasn't worth anything yet."`,
                effects: { scrap: -100, flag: 'the_ledger.verge_complicit', rep: { verge: 1 } },
              },
            },
            {
              text: 'Luck.',
              then: {
                text: `"Then luck," says Imre, and means it, as far as anyone can tell. The pickets stay where they are. Tarsa is already warming the guns.`,
              },
            },
          ],
        },
      },
    ],
  },
  {
    id: 'the_ledger.pickets',
    title: 'The Picket Line',
    text: `The *Gilded Mercy*'s picket line sits across the last lane before the Gilded Quarter: Andrachen gunships in old-money livery, gold trim on gunmetal, running lights spaced with the care of a dinner setting.

Beyond them, faint on long-range sensors, a yacht the size of a cruiser is moving very slowly, the way a person walks when they know they are being followed and want you to know they know.

Tarsa has painted something on the inside of her gauntlet. Forty-one small marks.`,
    choices: [
      {
        text: "Only one picket left, thanks to Halcyon. Take it.",
        req: { flag: 'the_ledger.verge_complicit' },
        then: {
          text: `Imre's numbers were good. One gunship, alone and puzzled, wondering where its friends went. Its captain hails to ask whether you've seen two customs cutters go by. Tarsa tells him, in detail, where they went. Then she tells him where he's going.`,
          fight: { faction: 'andrachen', template: 'gunship', strength: 0, name: 'Heritage', surrender: true },
          win: { text: `The Heritage goes down. The lane is open. You try not to think about how much of that you paid for.`, effects: { loot: 'mid' } },
        },
      },
      {
        text: '(Veil) Go through under the veil.',
        req: { flag: 'the_ledger.veiled_trail', system: 'cloaking' },
        random: [
          { weight: 2, text: `The Yoke-Breaker slides between two gunships close enough to read the gilt on their hulls. Neither notices. Imre, somewhere, revises his estimates again.`, effects: { scrap: 15 } },
          {
            weight: 1,
            text: `The veil flickers at the worst moment. The nearest gunship turns, unhurried, like a waiter who has noticed a spill.`,
            fight: { faction: 'andrachen', template: 'gunship', strength: 1, name: 'Heritage', surrender: true },
          },
        ],
      },
      {
        text: 'Three pickets. Take them one at a time.',
        req: { notFlag: 'the_ledger.verge_complicit' },
        then: {
          text: `The first gunship dies fast. The other two close in from either flank, gold trim catching the starlight, and the fight turns ugly and long.`,
          fight: { faction: 'andrachen', template: 'gunship', strength: 2, name: 'Heritage', surrender: true },
          win: { text: `The last picket limps away. Tarsa marks one more tally on her gauntlet, then scrubs it off. "Not theirs," she says. "Ours are the children." The lane to the Gilded Quarter is open.`, effects: { loot: 'mid' } },
        },
      },
    ],
  },
  {
    id: 'the_ledger.korrin_collects',
    title: 'Korrin Collects',
    speaker: KORRIN,
    text: `*Kingfisher* drops out of a jump close enough to scratch the paint. Korrin Vell's face fills the screen, and for once she isn't smiling.

"Favour time, sweetheart," she says. "I've been reading Fenn's books — I run Fenn's business now, thank you for that. His roster for Nine-Below lists a boiler hand. Vellisian. Emrys. Contract 0-4471." The brass token is perfectly still between her fingers. "Thirty-one years I've looked for that name, and a Mhirsa raider walked past it on the way to something more important. So. Where is my brother?"`,
    choices: [
      {
        text: "He's aboard. Emrys — someone's here for you.",
        req: { flag: 'the_ledger.emrys', species: 'vellisian', crewNamed: 'Emrys' },
        then: REUNION,
      },
      {
        text: 'He died aboard this ship.',
        req: { flag: 'the_ledger.emrys', not: { crewNamed: 'Emrys' } },
        then: {
          text: `Korrin is quiet for a long time. "Free?" she asks finally. "When it happened. Was he free?" You tell her yes. She nods. "Then we're square," she says, and it's the first thing she's said that sounds like it costs her something. *Kingfisher* jumps without another word.`,
          effects: { unflag: 'the_ledger.owe_korrin', rep: { blackvein: 1 } },
        },
      },
      {
        text: "He's in a Compact cell at Freehold, with the rest of the staff.",
        req: { flag: ['the_ledger.found_emrys', 'the_ledger.justice'], notFlag: ['the_ledger.emrys', 'the_ledger.sorted'] },
        then: {
          text: `"A Compact cell," Korrin repeats. "For being *owned*." She breathes once, carefully. "Then here's my favour. You'll put in a word with your Council: that he was a slave and not a jailer. And if the word doesn't work, I'll get him out another way, and you'll look elsewhere while I do."`,
          choices: [
            {
              text: 'Agree. He was a slave.',
              then: {
                text: `Ankarr writes the letter herself, in her own hand, and signs it with her squadron number. Tarsa says nothing, which for Tarsa is a speech. Korrin reads the copy you send her twice, then closes the channel without saying thank you. Later a crate arrives anyway.`,
                effects: { unflag: 'the_ledger.owe_korrin', flag: 'the_ledger.vouched_emrys', rep: { mhirsa: -1, blackvein: 2 }, loot: 'mid' },
              },
            },
            {
              text: 'No. The Compact decides who was what.',
              then: {
                text: `"Then I'll collect another way," says Korrin pleasantly, and *Kingfisher* jumps. Its escort doesn't. On the comm, before it opens fire, its captain apologises, sincerely, and explains that it's nothing personal. In the Veins, that is how you know it is.`,
                effects: { rep: { blackvein: -3 } },
                fight: { faction: 'blackvein', template: 'gunship', strength: 1, name: 'Velvet Knife', surrender: true },
              },
            },
          ],
        },
      },
      {
        text: 'We sent him to a neutral port with the other indentured staff.',
        req: { flag: 'the_ledger.found_emrys', notFlag: 'the_ledger.emrys', any: [{ flag: 'the_ledger.mercy' }, { flag: 'the_ledger.sorted' }] },
        then: {
          text: `Korrin closes her eyes. "Which port." You tell her. She writes it on the back of a card. "That's the favour," she says. "That's the whole of it." The channel closes before you can see her face change. An hour later her escorts leave a crate at your airlock without a word.`,
          effects: { unflag: 'the_ledger.owe_korrin', rep: { blackvein: 2 }, loot: 'mid' },
        },
      },
      {
        text: 'He was on the station when it burned.',
        req: { flag: 'the_ledger.burned', notFlag: 'the_ledger.emrys' },
        then: {
          text: `Korrin doesn't say anything for a long time. "You got the children out first," she says finally. "Forty-one, Fenn's roster says. He'd have liked that. He liked children." The token goes into her pocket. "I'm going to collect anyway, Captain. Not for the favour." The channel closes. *Kingfisher* jumps. Its escort doesn't.`,
          effects: { unflag: 'the_ledger.owe_korrin', rep: { blackvein: -5 }, log: 'Korrin Vell learned her brother died at Nine-Below.' },
          fight: { faction: 'blackvein', template: 'cruiser', strength: 2, name: 'Salt in the Wound' },
          win: {
            text: `The Salt in the Wound goes down fighting. Korrin sends no one else. She doesn't need to. For the rest of your life you'll know where she is by the shape of the space she leaves around you.`,
            effects: { loot: 'mid' },
          },
        },
      },
      {
        text: 'We never found him.',
        req: { notFlag: ['the_ledger.found_emrys', 'the_ledger.burned', 'the_ledger.emrys'] },
        then: {
          text: `Korrin looks at you like a sum that won't come out. "You were *there*," she says. "You had his card. You had the station." Then, as you watch, she folds the anger away somewhere neat and shuts the drawer. "Fine. The favour: whatever Ostrel's ledger says about my brother, I get the page. And every page about my Chairs. Copies, sweetheart. I'm not greedy."`,
          choices: [
            {
              text: 'Agree. She gets copies.',
              then: {
                text: `"Lovely," says Korrin, and means it in a way that makes Dovik shiver. Half the Chairs on Andrachen's books are her rivals. By spring, a lot of them will be dead. Most of them deserve it. That isn't the same as it being right, and everyone aboard knows it.`,
                effects: { unflag: 'the_ledger.owe_korrin', flag: 'the_ledger.korrin_pages', rep: { blackvein: 2 } },
              },
            },
            {
              text: 'Refuse. The ledger goes to Freehold, whole.',
              then: {
                text: `"Then I'll collect another way." *Kingfisher* jumps. Its escort stays to discuss the matter. Dovik, watching its guns warm, observes that the Black Vein and the House Andrachen have a great deal in common, starting with their manners.`,
                effects: { rep: { blackvein: -3 } },
                fight: { faction: 'blackvein', template: 'gunship', strength: 1, name: 'Velvet Knife', surrender: true },
              },
            },
          ],
        },
      },
    ],
  },
  {
    id: 'the_ledger.emrys_home',
    title: 'The Chair of Chairs Comes Calling',
    speaker: KORRIN,
    text: `*Kingfisher* drops out of a jump close enough to scratch the paint. Nobody summoned it. Korrin Vell is on screen before anyone can refuse the hail, and she isn't smiling.

"Fenn's books," she says. "I run Fenn's business now. His roster for Nine-Below lists a boiler hand. Vellisian. 0-4471." The brass token is perfectly still. "And Freehold's port records list a Mhirsa raider leaving the Marches with forty-one children and one Vellisian adult aboard. You don't owe me anything, Captain. I'm aware. I'm asking."`,
    choices: [
      {
        text: 'Emrys. Someone is here for you.',
        req: { species: 'vellisian', crewNamed: 'Emrys' },
        then: REUNION,
      },
      {
        text: 'Let Emrys decide.',
        req: { species: 'vellisian', crewNamed: 'Emrys' },
        random: [
          { weight: 2, ...REUNION },
          {
            weight: 1,
            text: `Emrys looks at the screen for a long time. "I'll come," he tells her. "After. These people are going after the man who owned me, and I'd like to be in the room." Korrin laughs, startled, the way people laugh at a family resemblance. "Vellis blood," she says. "Fine. After." She sends a crate across anyway.`,
            effects: { flag: ['the_ledger.emrys_stays', 'the_ledger.korrin_owes'], rep: { blackvein: 2 }, loot: 'mid' },
          },
        ],
      },
      {
        text: "He didn't make it.",
        req: { not: { crewNamed: 'Emrys' } },
        then: {
          text: `Korrin is quiet for a long time. "Was he free?" she asks. "When it happened." You tell her yes. "Then that's something." She almost says something else. Then *Kingfisher* is gone, and the space where it was feels larger than it should.`,
          effects: { rep: { blackvein: 1 } },
        },
      },
    ],
  },
];

// ───────────────────────────── sector 8 & finale ─────────────────────────────

const E4: EventDef[] = [
  {
    id: 'the_ledger.invitation',
    title: 'An Invitation',
    speaker: OSTREL,
    text: `A courier drone the size of a hatbox meets you at the first beacon of the Gilded Quarter. It is gold-leafed. It contains a hand-lettered card and a bottle of something very old.

*Senior Auditor Ostrel Andrachen requests the pleasure of the Captain's company — and Ankarr's, if she will come — for dinner aboard the* Gilded Mercy*, under truce, at the hour of your choosing. There is a great deal to discuss. I have so looked forward to meeting the family.*

Beneath it, a postscript in the same hand: *The children's vaccination schedules are enclosed. The third booster is due in nine days. Please don't let them miss it.*

Dovik checks the schedules. They're correct.`,
    choices: [
      { text: 'Accept. People who talk give things away.', then: { next: 'the_ledger.dinner' } },
      {
        text: 'Send the bottle back. Unopened.',
        then: {
          text: `Tarsa wants to send it back opened and refilled with something else. You compromise on unopened, the card torn neatly in half. Ostrel's reply arrives within the hour: *Understood. I'll keep a seat for you.* Nobody throws away the vaccination schedule.`,
        },
      },
      {
        text: 'Shoot the drone.',
        then: {
          text: `It explodes very prettily, in gold. Somewhere ahead, presumably, the Senior Auditor makes a note. Tarsa salvages the bottle from the debris, intact, and pours it into the reclaimer with enormous ceremony.`,
          effects: { scrap: 10 },
        },
      },
    ],
  },
  {
    id: 'the_ledger.dinner',
    title: 'Dinner Aboard the Gilded Mercy',
    speaker: OSTREL,
    text: `The *Gilded Mercy* is a yacht the size of a cruiser: soft carpet, low lamps, a long table laid for six. Ostrel Andrachen is a slight, silver-haired Sapien with a quiet voice and a habit of refilling other people's glasses. He serves Ankarr himself.

"You think I'm a monster," he says. "I understand. But I grew up on stories of the household before the war: Mhirsa nannies, Mhirsa gardeners, Mhirsa who *chose* to stay when the fighting began. Families quarrel, Captain. They say unforgivable things. And then, if they're lucky, someone patient keeps the door open."

He smiles at Ankarr. "Your grandmother was unit 9-114. Born in our crèche. I have her baby records. Would you like them?"`,
    choices: [
      {
        text: '(Mhirsa) Let Ankarr answer him.',
        req: { species: 'mhirsa', crewNamed: 'Ankarr' },
        then: {
          text: `Ankarr sets down her glass. "Hessa opened the doors at Station Nine," she says. "She let your guards out first, because a free people doesn't start with a massacre. Then she spent forty years trying to forget what was in her baby records." She stands. "Keep them. They're yours. They always were." For one moment Ostrel looks genuinely hurt. It's the most frightening thing you've seen him do.`,
          effects: { flag: 'the_ledger.ankarr_refused', mods: { weaponCharge: 5 } },
        },
      },
      {
        text: "Take the records. Hessa's family should have them.",
        then: {
          text: `He hands them across in a leather folder tied with ribbon. *Unit 9-114. Female. Healthy. Docile temperament (provisional).* Ankarr reads the last word several times. On the walk back to the airlock she asks you to carry the folder, because her hands won't. "Provisional," she says. "Hah."`,
          effects: { flag: 'the_ledger.hessa_records', log: "Recovered Hessa's crèche records from Ostrel Andrachen." },
        },
      },
      {
        text: 'Ask what he would offer to be left alone.',
        then: {
          text: `Ostrel smiles like a host whose guest has reached the interesting part. "Everything," he says. "The complete ledger. Every Audit, every front, every account, every station. You could dismantle the House in a year." He refills your glass. "In exchange I grow roses somewhere small and die of old age. Think about it. I'll ask again when we meet properly." His guns follow you all the way to the jump.`,
          effects: { flag: 'the_ledger.heard_offer' },
        },
      },
    ],
  },
  {
    id: 'the_ledger.night_before',
    title: 'The Night Before',
    speaker: ANKARR,
    text: `The last night before the *Gilded Mercy*, nobody sleeps. Dovik is in the medbay sharpening scalpels he won't need. Tarsa is re-taping her gauntlets. Ankarr sits in the galley with her grandmother's name scratched into the table and a cup of something she isn't drinking.

"Forty-four," she says, when you sit down. "Hessa made fifty-one. My mother didn't make forty. I've got time for this, and maybe one more. After that the squadron's Tarsa's." She turns the cup. "Tell me something, Captain. When this is done — what was it for?"`,
    choices: [
      {
        text: 'For the forty-one children.',
        then: {
          text: `"Good answer," says Ankarr. "Tarsa would say for the dead. Dovik would say for the books." She finally drinks. "It's the right one because it's the only one with anybody alive in it." She goes to bed. She sleeps, for the first time in a week.`,
          effects: { hull: 5 },
        },
      },
      {
        text: 'For Hessa.',
        then: {
          text: `Ankarr laughs. "Hessa would hate this. She'd say we're doing it angry." She thinks about it. "She'd come anyway. She'd bring a sledgehammer and a lecture." She pours you a cup of whatever it is. It is terrible. You drink it.`,
          effects: { mods: { boardDamage: 20 } },
        },
      },
      {
        text: 'Ask Bram to sit with you.',
        req: { species: 'sapien', flag: 'the_ledger.kept_bram', crewNamed: 'Bram' },
        then: {
          text: `Bram sits. For a while nobody says anything. Then he says, "Mother sent another letter," and Ankarr says, "Burn it," and he says, "I did," and they both laugh, which surprises everyone, including them. They talk until the watch changes about nothing at all: food, old ships, a bar on Freehold that closed fifteen years ago. It's the best night anyone's had in weeks.`,
          effects: { hull: 4, mods: { repairSpeed: 15 } },
        },
      },
      {
        text: 'Emrys has come up from the engine room.',
        req: { species: 'vellisian', flag: 'the_ledger.emrys_stays', crewNamed: 'Emrys' },
        then: {
          text: `Emrys brings tea he has brewed on the reactor housing, which is against regulations and very good. He tells Ankarr about the children: who was afraid of the dark, who stole sugar, who asked him about Vassirin. "They'll be all right," he says. "Children usually are. It's the rest of us who need help." Ankarr lets him refill her cup twice.`,
          effects: { mods: { shieldRecharge: 10 } },
        },
      },
    ],
  },
  {
    id: 'the_ledger.ostrels_offer',
    title: "Ostrel's Offer",
    speaker: OSTREL,
    text: `The *Gilded Mercy* waits in the gold haze of the Quarter with its gunports open and its lamps lit, like a house expecting guests. Ostrel Andrachen hails you himself.

"Here is my offer," he says, "and I will make it once. The complete ledger. Every Audit, every front, every breeder-line still running, every Verge family and Black Vein Chair on the House's books. The Compact could take us apart in a year. In return I keep my life and nothing else. No ships. No accounts. A small house, and roses."

He folds his hands. "Or kill me, and the other ten Auditors close their books, and it takes you another hundred and twenty years to find the next Nine-Below. I don't mind which. I'm a patient man. It's the family business."`,
    choices: [
      {
        text: 'Accept. The whole network for one old man.',
        then: {
          text: `He sends it across in nineteen crates of hand-bound books, carried by his own staff, who bow to Ankarr on the way out. Tarsa takes off her squadron badge and leaves it on the weapons console. "You let him live," she says. "Yes," says Ankarr. "Write it down."`,
          effects: { flag: 'the_ledger.spared_ostrel', meta: 'the_ledger.complete_ledger' },
          end: 'complete_ledger',
        },
      },
      {
        text: "No deal. You don't get to choose how this ends.",
        then: {
          text: `"No," says Ostrel. "I suppose not." The lamps go out across the *Gilded Mercy* one by one, and the gunports light.`,
        },
      },
      {
        text: '(Transpad) Agree — then put a team aboard for the ledger and for him.',
        req: { system: 'teleporter' },
        then: {
          text: `"How very Mhirsa," Ostrel sighs, as the Transpad alarms begin on his end. The team comes back with four crates of ledgers and a gash across Dovik's forearm before the shields slam up. Not the whole book. The bones of it. The truce is over before it began.`,
          effects: { flag: 'the_ledger.seized_ledger', loot: 'high', hurtCrew: 15 },
        },
      },
      {
        text: '(Mhirsa) Ankarr asks him one question.',
        req: { species: 'mhirsa', crewNamed: 'Ankarr' },
        then: {
          text: `"Did you ever," Ankarr asks, "think of us as people?" Ostrel considers it honestly, which is the worst part. "As *family*," he says. "Which is more than people. One forgives family everything." Ankarr nods slowly. "Then forgive this," she says, and closes the channel.`,
          effects: { flag: 'the_ledger.ankarr_asked' },
        },
      },
      {
        text: '(Vellisian) Let the boiler hand speak.',
        req: { species: 'vellisian', flag: 'the_ledger.emrys_stays', crewNamed: 'Emrys' },
        then: {
          text: `Emrys Vell steps up to the comm. "Contract 0-4471," he says. "Boiler hand. Thirty-one years. I kept your nursery warm, Senior Auditor." Something complicated happens to Ostrel's face. "Emrys," he says. "Of course. You were always very reliable." "Yes," says Emrys. "I was." He steps back. That's all. It's enough.`,
          effects: { mods: { weaponCharge: 5 } },
        },
      },
    ],
  },
];

// ───────────────────────────── campaign ─────────────────────────────

const campaign: CampaignDef = {
  id: 'the_ledger',
  ship: 'yokebreaker',
  title: 'The Ledger',
  tagline: 'Every name in the book was a person. Find the one who wrote them down.',
  faction: 'mhirsa',
  difficulty: 3,
  themes: 'Slavery and reckoning — whether the hunted can hunt without becoming the hunter. The Mhirsa Compact against House Andrachen-in-Exile, with the Black Vein and the Verge keeping the books.',
  intro: [
    `Freehold was called Breeding Station Nine, once. The Compact kept the name on the memorial wall and nowhere else. There are schools in the old pens now, and orchards in the culling bays, and every Mhirsa child learns the squadron oath at the wall before they learn long division. *No chain. No master. Never again.*`,
    `Eleven pages arrived at Freehold in a Drift Commune mail-pouch, unsigned. Feed costs. Heating costs. A column headed UNITS. A site code nobody recognised: Nine-Below. And at the foot of every page the same neat initials — *O. A.* — for Senior Auditor Ostrel Andrachen, a man the Compact has chased for thirty years and never once photographed.`,
    `The Council of First-Born gave the pages to the *Yoke-Breaker*: a squadron raider with a Transpad, an armory, and four crew who have sworn the oath. Ankarr, granddaughter of a Freehold founder, forty-four and old for her kind. Tarsa, young and furious. Dovik, who reads everything twice. And Bram Halloway, the only Sapien in the squadron, who has flown at Ankarr's side for twenty-two years and still can't pronounce her grandmother's name right.`,
    `Find the station. Bring back the truth — or nothing. Nobody aboard has yet read page nine closely enough.`,
  ],
  rules: { hunters: 'andrachen', startRep: { mhirsa: 3, andrachen: -10 } },
  sectors: [
    { name: 'Freehold', types: ['mhirsa_marches'], beats: [{ event: 'the_ledger.oath', place: 'near' }, { event: 'the_ledger.breadcrumb', place: 'exit' }] },
    { name: 'The Shadow Exchange', types: ['andrachen_shadow'], beats: [{ event: 'the_ledger.bureau', place: 'near' }, { event: 'the_ledger.clearing_station', place: 'exit' }] },
    { name: 'The Veins', types: ['blackvein_veins'], beats: [{ event: 'the_ledger.letter', place: 'mid', req: { crewNamed: 'Bram' } }, { event: 'the_ledger.korrins_price', place: 'exit' }] },
    {
      name: 'The Canal Banks',
      types: ['andrachen_shadow'],
      beats: [
        { event: 'the_ledger.halloway_page', place: 'near', req: { crewNamed: 'Bram' } },
        { event: 'the_ledger.ambush', place: 'mid', req: { flag: 'the_ledger.letter_sent', crewNamed: 'Bram' } },
        { event: 'the_ledger.halloway', place: 'exit' },
      ],
    },
    { name: 'The Deep Marches', types: ['mhirsa_marches'], beats: [{ event: 'the_ledger.larder', place: 'mid' }, { event: 'the_ledger.nine_below', place: 'exit' }] },
    {
      name: 'Ninefold',
      types: ['consilium_rim'],
      beats: [
        { event: 'the_ledger.children', place: 'near' },
        { event: 'the_ledger.squatters', place: 'mid' },
        { event: 'the_ledger.council', place: 'exit' },
      ],
    },
    {
      name: "The Auditor's Trail",
      types: ['andrachen_shadow', 'verge_tollway'],
      beats: [
        { event: 'the_ledger.trail', place: 'near' },
        { event: 'the_ledger.korrin_collects', place: 'mid', req: { flag: 'the_ledger.owe_korrin' } },
        { event: 'the_ledger.emrys_home', place: 'mid', req: { flag: 'the_ledger.emrys', notFlag: 'the_ledger.owe_korrin' } },
        { event: 'the_ledger.pickets', place: 'exit' },
      ],
    },
    {
      name: 'The Gilded Quarter',
      types: ['andrachen_shadow'],
      beats: [
        { event: 'the_ledger.invitation', place: 'near' },
        { event: 'the_ledger.night_before', place: 'far' },
      ],
    },
  ],
  finale: {
    preEvent: 'the_ledger.ostrels_offer',
    bosses: [{ boss: 'gilded_mercy', intro: 'The lamps of the Gilded Mercy go out one by one, and its gunports light.' }],
  },
  events: [...E1, ...E2, ...E3, ...E4],
  endings: [
    {
      id: 'complete_ledger',
      title: 'The Complete Ledger',
      req: { flag: 'the_ledger.spared_ostrel' },
      tone: 'bittersweet',
      meta: ['the_ledger.ending_complete_ledger'],
      text: [
        `Nineteen crates of ledgers, hand-bound in calfskin. The Compact's analysts take eight months to read them. Eleven Audits. Nine hundred and forty front companies. Fourteen Verge families. Six Black Vein Chairs, four of whom are dead within the year; the Chair of Chairs reads quickly. Three more breeder-stations, all small, all raided by spring. Nobody is found in them who wasn't owned.`,
        `Freehold does not forgive the *Yoke-Breaker*. Ankarr is called before the Council and asked why a monster lives. She says: because the trade was good, and because Hessa let the guards out first. She is stripped of her squadron and keeps her pension. Tarsa takes the ship. Someone paints LEDGER-KEEPER on Ankarr's door, and she leaves it there.`,
        `Ostrel Andrachen grows roses on a rim habitat under Bureau guard. Every quarter he writes to Freehold asking after the children by name, and every quarter the letters are filed, unanswered. Ankarr reads one, once, near the end. It asks whether Seventeen has chosen a name yet. She has. Ankarr does not tell him what it is.`,
      ],
    },
    {
      id: 'fire_answers_fire',
      title: 'Fire Answers Fire',
      req: { any: [{ flag: 'the_ledger.burned' }, { flag: 'the_ledger.gave_tech' }] },
      tone: 'dark',
      meta: ['the_ledger.ending_fire_answers_fire'],
      text: [
        `The *Gilded Mercy* goes down burning, and Ostrel Andrachen with it, still talking. Freehold celebrates for a week. They put the *Yoke-Breaker*'s name on the memorial wall while its crew are still alive, which has never been done before.`,
        `What the Compact learned at Nine-Below, it learned thoroughly. Whether it was the warm dust in the ring-shadow or the data-core on the Council's table, the lesson was the same: the chainmakers' tools work, and a free people may use them if it is frightened enough. Within a decade there are Yokebreaker squadrons that take no prisoners, and a Council that no longer asks why.`,
        `Ankarr dies at fifty, in the field, of nothing in particular. Tarsa takes the squadron and never says the fourth line of the oath; nobody does any more. And somewhere in the hills behind Freehold, someone is painting suns on a nursery wall again. Ask the Council whose nursery. They will tell you it is different this time. They will believe it.`,
      ],
    },
    {
      id: 'never_again',
      title: 'Never Again',
      req: { flag: 'the_ledger.destroyed_tech' },
      tone: 'triumph',
      meta: ['the_ledger.ending_never_again'],
      text: [
        `The *Gilded Mercy* breaks apart over the Gilded Quarter, gold leaf burning in vacuum like a tiny sunrise. The books the *Yoke-Breaker* carried home — Thornwick's, Halloway's, whatever was pulled from the wreck — take the Compact and the Bureau four years to work through. Three more stations. No more nurseries.`,
        `The forty-one children of Nine-Below grow up in Freehold, in the old pens, where the schools are. They will die at sixty, like everyone they love, and they will be rude to their elders, as instructed. Seventeen chooses a name at twelve: Hessa. Ankarr pretends very badly not to cry.`,
        `Ankarr lives to fifty-three — old, for a Mhirsa — and dies in a bed by a window. Before the end, somebody cuts a fourth line into the memorial wall beneath the oath, small and deep: *And no chain of our own making.* Nobody admits to it. Everybody knows.`,
      ],
    },
    {
      id: 'the_hunt_ends',
      title: 'The Hunt Ends',
      tone: 'bittersweet',
      meta: ['the_ledger.ending_the_hunt_ends'],
      text: [
        `Ostrel Andrachen dies the way he lived: politely, at length, refusing to raise his voice. The *Gilded Mercy* comes apart over the Gilded Quarter, and with it the patient architect of a hundred and twenty years of Nine-Below. The other ten Auditors close their books overnight. The hunt will go on. It always does.`,
        `In a vault under the Freehold hospital, behind two locks, sits a data-core that could give the next generation of Mhirsa a hundred and fifty years — if they are made for it. Dovik holds one key. The other belongs to whoever the Compact elects when the last First-Born is gone. Nobody knows what they will choose. That was the point.`,
        `Ankarr goes back to the memorial wall one more time and finds Hessa's line by touch. *Unit 9-114, who opened the doors.* The forty-one children of Nine-Below are learning to read in the old pens. One of them has asked to learn the oath early. Ankarr tells her to wait until she's sure what it means. She says that's what the oath is for.`,
      ],
    },
  ],
};
export default campaign;
