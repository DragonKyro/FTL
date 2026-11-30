import type { CampaignDef, ChoiceDef, Outcome } from '../../types';

// The Last Dispatch — ship Wayfarer. A Consilium courier carries proof that
// the Admiralty struck Meren's Rest from the Triage Roster. Shared canon with
// The Crucible (Vey, Osei, Brannoc, Operation Sixth Lift, Hold Order Nine via
// meta `the_crucible.brannoc_truth`) and The Tainted Heir (Iolen's cameo at
// Korrin's table sets meta `last_dispatch.met_iolen`).
//
// Engine notes: Tavi's presence is checked with `crewNamed: 'Tavi Marsh'` and
// his exits use `loseCrewNamed`. Sector 4 offers two regions; each beat is
// placed only in its own region via `sectorType`.

const VEY = { name: 'Marshal Idris Vey', species: 'sapien', faction: 'concordat' } as const;
const OSEI = { name: 'Admiral Nkem Osei', species: 'sapien', faction: 'consilium' } as const;
const KORRIN = { name: 'Korrin Vell', species: 'vellisian', faction: 'blackvein' } as const;

// ── Sector 3: the Marshal's offer ──
const VEY_ACCEPT: ChoiceDef = {
  text: 'Accept. Someone has to make them answer, and he is the only one asking.',
  then: {
    text: `"Thank you." He says it like a man setting down something heavy. A Concordat escort frigate falls in off your stern, all scorched iron and quiet competence, and Vey's gunnery officers transmit a fire-doctrine package as a gift. His terms are simple: when he calls, you broadcast. Until then, nobody touches you. {crew} asks, very carefully, to be relieved of the next watch, and the one after.`,
    effects: { flag: 'last_dispatch.vey_deal', augment: 'concordat_doctrine', rep: { concordat: 3, consilium: -2 }, log: 'Accepted Marshal Vey\'s sanctuary. The broadcast is owed.' },
  },
};

const VEY_REFUSE: ChoiceDef = {
  text: 'Refuse. The dispatch is addressed to the Assembly, not to a war.',
  then: {
    text: `Vey nods slowly. "Kaia would have said the same. She believed in addresses." He closes the channel without a threat, and the *Throne of Ash* turns away like weather changing its mind. You breathe out. Then the cruiser *Marshal's Due* breaks formation and comes about on an intercept, and its captain is not quiet at all.`,
    effects: { flag: 'last_dispatch.refused_vey', rep: { concordat: -1 } },
    fight: { faction: 'concordat', template: 'cruiser', name: "Marshal's Due", strength: 2, surrender: true },
    win: {
      text: `The *Marshal's Due* goes dark with its bridge still transmitting: orders on a Tribunal key that Vey does not use. *Recover the courier's cargo by any means. The First Marshal's scruples are not Tribunal policy. — Daubrecht.* Kiln saves the transmission twice. Somewhere aboard the *Throne of Ash*, someone is going to have an argument.`,
      effects: { flag: 'last_dispatch.daubrecht_order', loot: 'high', log: 'Broke the Marshal\'s Due. Recovered Marshal Daubrecht\'s private orders.' },
    },
    surrender: {
      text: `The *Marshal's Due* strikes its colours with poor grace. Her captain trades you fuel, parts, and her own life for leaving the bridge recorder alone. You take the fuel and the recorder. On it: Marshal Daubrecht's private order to seize your cargo *by any means*, on a key the First Marshal never uses.`,
      effects: { flag: 'last_dispatch.daubrecht_order', fuel: 3, loot: 'mid' },
    },
  },
};

// ── Sector 6: Admiral Osei ──
const OSEI_GIVE: ChoiceDef = {
  text: 'Give it to her. Thirty worlds, quietly.',
  then: {
    text: `Osei doesn't reach for the vault. "It has to be delivered by the courier of record," she says. "Even in closed session. Those are the rules, and I'm counting on the rules." So you will carry it to the Board, not the floor, and she will be waiting at the side door. She shakes your hand like someone sealing a treaty. Her palm is cold.`,
    effects: { flag: 'last_dispatch.osei', rep: { consilium: 2 }, log: 'Agreed to deliver the dispatch to Admiral Osei\'s closed session.' },
  },
};

const OSEI_PUBLISH: ChoiceDef = {
  text: "No. Meren's Rest deserves a public reckoning.",
  then: {
    text: `Osei nods as if you had confirmed a forecast. "Then do it properly. Seal intact, in person, on the floor, in full session, so nobody can bury it in committee." She writes the session schedule on a napkin. "And Captain? When they ask who let this happen, tell them about me. I would rather be named than spared."`,
    effects: { flag: 'last_dispatch.publish', rep: { consilium: -1 }, log: 'Told Admiral Osei the dispatch goes to the open floor.' },
  },
};

// ── Sector 7: the broadcast and the betrayal ──
const BROADCAST_FIGHT: Outcome = {
  fight: { faction: 'consilium', template: 'cruiser', name: 'Quorum', strength: 2, surrender: false },
  win: {
    text: `The *Quorum* breaks off burning, and the core's defences are suddenly one cruiser short at the worst possible moment. Behind you, the Concordat line pours through the gap. On every channel, Prefect Sallow's voice is still playing on a loop somebody set up, saying *whatever they offer you*. You did not listen to that part.`,
    effects: { loot: 'high' },
  },
};

const broadcastWithTavi: ChoiceDef = {
  text: 'Broadcast. You gave your word, and he is not wrong.',
  req: { crewNamed: 'Tavi Marsh' },
  then: {
    text: `You throw the switch. Prefect Sallow's voice goes out on every Concordat band, then every Consilium band, because the Concordat's relays are better. Tavi watches the signal climb, then takes a lifeboat toward the Consilium lines without a word. Vey says, "Thank you, Captain." The line moves forward. And the Consilium comes for the ship that just armed its enemy.`,
    effects: { flag: 'last_dispatch.broadcast_concordat', loseCrewNamed: 'Tavi Marsh', rep: { concordat: 3, consilium: -4 }, log: 'Broadcast the dispatch for the Concordat. Tavi Marsh left the ship.' },
    ...BROADCAST_FIGHT,
  },
};

const broadcastNoTavi: ChoiceDef = {
  text: 'Broadcast. You gave your word, and he is not wrong.',
  req: { not: { crewNamed: 'Tavi Marsh' } },
  then: {
    text: `You throw the switch. Prefect Sallow's voice goes out on every Concordat band, then every Consilium band, because the Concordat's relays are better. Across the core, people stop what they are doing to listen to a dead woman describe being struck off a list. Vey says, "Thank you, Captain." The line moves forward. And the Consilium comes for the ship that just armed its enemy.`,
    effects: { flag: 'last_dispatch.broadcast_concordat', rep: { concordat: 3, consilium: -4 }, log: 'Broadcast the dispatch for the Concordat.' },
    ...BROADCAST_FIGHT,
  },
};

const BREAKTHROUGH_WIN: Outcome = {
  text: `The *Iron Verdict* folds around its own reactor and the gap it leaves in the line is exactly one courier wide. You go through it with the vault still aboard and the whole left wing of Operation Sixth Lift turning too late. Behind you, very slowly, the *Throne of Ash* begins to turn as well.`,
  effects: { loot: 'high', log: 'Broke through the Concordat line at the Iron Verdict.' },
};

const BETRAY: ChoiceDef = {
  text: 'Betray him. Pull the relay patch and run for the core.',
  then: {
    text: `You pull the patch cable out of the comms rack with your own hand. Vey's voice does not rise. "I see," he says. "I had hoped." The escort frigate opens fire before he finishes the sentence, and the left wing of Operation Sixth Lift turns to make an example of you, led by a cruiser called the *Iron Verdict*.`,
    effects: { flag: 'last_dispatch.betrayed_vey', rep: { concordat: -5 }, log: 'Betrayed Marshal Vey at the warfront.' },
    fight: { faction: 'concordat', template: 'cruiser', name: 'Iron Verdict', strength: 3, surrender: false },
    win: BREAKTHROUGH_WIN,
  },
};

const campaign: CampaignDef = {
  id: 'last_dispatch',
  ship: 'wayfarer',
  title: 'The Last Dispatch',
  tagline: 'Everyone wants what you carry. Only one address is written on it.',
  faction: 'consilium',
  difficulty: 2,
  themes: 'Council against sword: the Consilium\'s triage of its own rim, the Concordat\'s grief, and what honesty costs in a war.',
  intro: [
    `Meren's Rest went dark eleven days ago. You were four jumps out on the rim circuit, carrying census rolls, a court summons and a magistrate's divorce, when the colony's relay found you. It had been calling for anyone. You were anyone.

It pushed a single packet onto the Wayfarer, confirmed receipt, and went silent. Behind it, the Meren Gate closed like an eye. Three hundred and eighty thousand people were on the far side.`,
    `The packet is a sealed dispatch under the seal of the colony's Prefect, Johanna Sallow, addressed to the Consilium Assembly *to be read into the open record*. Courier law is very old and very simple: a sealed dispatch addressed to the Assembly is delivered by its courier of record, in person, unopened.

You are now the courier of record.

The header lists one attachment: *Admiralty Board — Triage Roster, revision eleven, page four.* Your first officer went pale reading it, and he only read the header.`,
    `Within a day, three parties tried to buy it. A Concordat attaché offered sanctuary. A Black Vein broker offered a number with too many zeroes. A Choral listening-barque asked, very politely, to *hear* it, which nobody aboard understood.

Your crew: Tavi Marsh, first officer, a civil servant who still believes in forms filled out correctly. Kiln, a Drevant engineer with three hands and a heat-mask, who believes in nothing that has not been load-tested. Ishimel, an Yssari pilot who can feel a lie across a room and has started sleeping with the lights on.

The Assembly is eight sectors away. Everyone knows you are coming.`,
  ],
  rules: { startRep: { consilium: 2, concordat: -2 } },
  sectors: [
    {
      name: 'The Meren Approaches',
      types: ['consilium_rim'],
      beats: [
        { event: 'last_dispatch.dispatch', place: 'near' },
        { event: 'last_dispatch.patrol', place: 'exit' },
      ],
    },
    {
      name: 'The Refugee Lanes',
      types: ['consilium_rim', 'concordat_front'],
      beats: [
        { event: 'last_dispatch.children', place: 'mid' },
        { event: 'last_dispatch.bureau', place: 'far' },
      ],
    },
    {
      name: 'The Warfront',
      types: ['concordat_front'],
      beats: [
        { event: 'last_dispatch.crossfire', place: 'near' },
        { event: 'last_dispatch.hunters', place: 'mid', req: { flag: 'last_dispatch.bureau_tracker' } },
        { event: 'last_dispatch.vey_offer', place: 'exit' },
      ],
    },
    {
      types: ['choral_reach', 'blackvein_veins'],
      beats: [
        { event: 'last_dispatch.voice', place: 'mid', req: { sectorType: 'choral_reach' } },
        { event: 'last_dispatch.korrin', place: 'far', req: { sectorType: 'blackvein_veins' } },
      ],
    },
    {
      name: 'The Helix Nexus',
      types: ['gate_nexus'],
      beats: [
        { event: 'last_dispatch.gate_dies', place: 'mid' },
        { event: 'last_dispatch.toll', place: 'far' },
      ],
    },
    {
      name: 'The Core Lanes',
      types: ['consilium_core'],
      beats: [
        { event: 'last_dispatch.checkpoint', place: 'near' },
        {
          event: 'last_dispatch.tavi',
          place: 'mid',
          req: {
            any: [{ flag: 'last_dispatch.left_convoy' }, { flag: 'last_dispatch.vey_deal' }, { flag: 'last_dispatch.sold_copy' }],
            crewNamed: 'Tavi Marsh',
          },
        },
        { event: 'last_dispatch.osei', place: 'exit' },
      ],
    },
    {
      name: 'Operation Sixth Lift',
      types: ['concordat_front'],
      beats: [
        { event: 'last_dispatch.conscripts', place: 'near' },
        { event: 'last_dispatch.offensive_deal', place: 'exit', req: { flag: 'last_dispatch.vey_deal' } },
        { event: 'last_dispatch.offensive', place: 'exit', req: { notFlag: 'last_dispatch.vey_deal' } },
      ],
    },
    {
      name: 'The Assembly',
      types: ['consilium_core'],
      beats: [
        {
          event: 'last_dispatch.witnesses',
          place: 'near',
          req: { any: [{ flag: 'last_dispatch.escorted' }, { flag: 'last_dispatch.patched_convoy' }, { flag: 'last_dispatch.tavi_left' }] },
        },
        { event: 'last_dispatch.korrin_collects', place: 'mid', req: { flag: 'last_dispatch.korrin_debt' } },
        { event: 'last_dispatch.last_mile', place: 'far' },
      ],
    },
  ],
  finale: {
    preEvent: 'last_dispatch.assembly',
    bosses: [
      {
        req: { flag: 'last_dispatch.broadcast_concordat' },
        boss: 'unanimous',
        intro: `The *Unanimous* fills your forward screens, a cathedral of a warship that has never fired in anger. Admiral Osei's voice is steady and very tired. "You've given them the war they wanted, Captain. I can't let you give them the original as well." Then the cathedral opens its guns.`,
      },
      {
        req: { flag: 'last_dispatch.betrayed_vey' },
        boss: 'throne_of_ash',
        intro: `The *Throne of Ash* breaks the Quorum Line an hour after you cross it, and it does not turn toward the Assembly. It turns toward you. Marshal Vey's voice is quiet. "You gave me your word, Captain. I've come to collect it, and then I'll read it to them myself."`,
      },
      {
        boss: 'throne_of_ash',
        intro: `The Quorum Line breaks at the worst possible moment, and the *Throne of Ash* comes through it like a foundry falling out of the sky. Marshal Vey hails the courier by name. "The Assembly buried Brannoc in committee. It will not bury this. Heave to, Captain, and I will read it to them myself." You don't heave to.`,
      },
    ],
  },
  events: [
    // ───────────── Sector 1: The Meren Approaches ─────────────
    {
      id: 'last_dispatch.dispatch',
      title: 'The Dispatch',
      speaker: { name: 'Prefect Johanna Sallow (recording)', species: 'sapien', faction: 'consilium' },
      text: `The Meren relay buoy hangs off the dead Gate like a lantern nobody came back for. Its batteries are failing in stages. Every few minutes it repeats the same eleven seconds of the Prefect's voice: *—to the courier of record. Whatever they offer you. Whatever they—* and then static, and then again.

The dispatch sits in the courier vault, its seal glowing the slow, steady blue of unbroken custody. Tavi has checked it twice. Kiln has checked Tavi.

You could open it. You are the captain; the vault answers to you. A courier who knows what they carry can bargain, testify, defend it. A courier who breaks the seal has, in law, carried nothing but rumour.

The relay loops again. *Whatever they—*`,
      choices: [
        {
          text: 'Break the seal. You want to know what you are carrying.',
          then: {
            text: `The seal goes from blue to amber, a small sad colour. Inside: eleven minutes of Prefect Sallow's testimony, and a scanned page of the Triage Roster with *MEREN'S REST* struck through by hand and initialled by the Board. Tavi reads the initials aloud, then stops reading aloud. Under the Prefect's voice is a hiss Kiln cannot filter, rising and falling like breath.`,
            effects: { flag: 'last_dispatch.listened', log: 'Broke the courier seal on the Meren dispatch.' },
          },
        },
        {
          text: 'Keep it sealed. Custody is the only power a courier has.',
          then: {
            text: `"Thank you," Tavi says, as if you had done him a personal kindness, and perhaps you have. You strip the relay's last good battery cells instead and leave the buoy to its eleven seconds. Ishimel dims their skin as you pass it, the Yssari gesture for a closed door. Whatever is in the vault, it is still evidence.`,
            effects: { flag: 'last_dispatch.sealed', loot: 'low', log: 'Kept the Meren dispatch sealed.' },
          },
        },
        {
          text: "(Yssari) Have Ishimel listen to the relay's carrier wave — not the dispatch.",
          req: { species: 'yssari' },
          then: {
            text: `{sp:yssari} sits with the relay's raw signal for an hour, skin flickering slow violet. "The Prefect wasn't lying about anything," they say at last. "She was frightened, and very sure. And there's something under her voice. Not static. It *attends*." They will not say more, and they sleep badly. The seal stays blue.`,
            effects: { flag: ['last_dispatch.sealed', 'last_dispatch.heard_carrier'] },
          },
        },
        {
          text: '(Drevant) Have Kiln read the vault without opening it.',
          req: { species: 'drevant' },
          then: {
            text: `{sp:drevant} lays three hands on the vault and reads its heat like a page. "A voice file. A single sheet with an Admiralty watermark — they print those warm, the vanity of it. And the seal is genuine. Anyone who claims otherwise is lying, and I'll say so under oath." Then they strip the relay's battery cells, because waste is a sin.`,
            effects: { flag: 'last_dispatch.sealed', loot: 'low' },
          },
        },
      ],
    },
    {
      id: 'last_dispatch.patrol',
      title: 'Patrol Request',
      speaker: { name: 'Lt. Commander Oduya Penn', species: 'sapien', faction: 'consilium' },
      text: `A Consilium cutter, the *Fair Hearing*, is waiting at the exit beacon with its gunports politely closed. Lieutenant Commander Oduya Penn is young, tidy, and apologetic in the way of a man reading from a card.

"Wayfarer, you are carrying Consilium property recovered from a sealed colony. Under Admiralty emergency standing orders I'm instructed to take it into safekeeping. You'll receive a receipt. It will be, ah, a very good receipt."

Behind you, the dead rim. Ahead, the jump. Tavi is studying the cutter's ident with the expression of a man who has filled in forms for that exact office.

"Captain?" says Penn. "I do need an answer. They're timing me."`,
      choices: [
        {
          text: '(Yssari) Let Ishimel watch him while you bluff.',
          req: { species: 'yssari' },
          then: {
            text: `{sp:yssari} flashes you two short pulses: *lie*. Then a longer one: *not his*. So you lie back. Copies already filed with three Assembly clerks; the original is a formality; seizing it achieves nothing. Ishimel keeps their skin perfectly dark. Penn checks his card, finds no instructions for this, and lets you jump. "For the record," he says, "I'm glad."`,
            effects: { flag: 'last_dispatch.bluffed', rep: { consilium: 1 } },
          },
        },
        {
          text: '(Drevant) Hand him a decoy. Kiln can make one in ten minutes.',
          req: { species: 'drevant' },
          then: {
            text: `It takes {sp:drevant} nine. Wax, a seal stripped from a census packet, and a forty-second loop of Tavi reading tax law in a strained voice. The fake glows a convincing blue. Penn signs for it with visible relief and hands over the very good receipt. "Someone," Kiln says, watching the cutter go, "is going to have a very bad week. Not us. Not this week."`,
            effects: { flag: 'last_dispatch.decoy', log: 'Gave the Admiralty a forged dispatch.' },
          },
        },
        {
          text: 'Run for the jump.',
          random: [
            {
              weight: 2,
              text: `Ishimel throws the Wayfarer into the jump before the cutter's guns have finished opening. Penn's parting volley scores the aft plating and his voice follows you into the tunnel: "—noted for the record that you fled a lawful—" Then nothing. You are now a fugitive, a little, in the most procedural way possible.`,
              effects: { hull: -3, flag: 'last_dispatch.ran_patrol', rep: { consilium: -1 } },
            },
            {
              weight: 1,
              text: `The cutter is faster than it looks. A tether hook slams into your engines and Penn's voice comes back with the apology gone out of it. "Stand down, Wayfarer! Stand down!" He means it. So, it turns out, does his gunner.`,
              effects: { flag: 'last_dispatch.fought_patrol', rep: { consilium: -2 } },
              fight: { faction: 'consilium', template: 'fighter', name: 'Fair Hearing', strength: 0, surrender: true, flee: true },
              surrender: {
                text: `Penn's voice is shaking, but the card is gone. "We yield. I'll report that you... resisted." He transmits his fuel codes as the price of being left alone. You let him go. Somewhere an Admiralty clerk moves your file from one drawer into another, worse drawer.`,
                effects: { fuel: 2, loot: 'low' },
              },
            },
          ],
        },
        {
          text: 'Refuse, and let him try to take it.',
          then: {
            text: `"I'm sorry to hear that," Penn says, and sounds it. His gunports open with the slow reluctance of a man hoping you will change your mind in the next four seconds. Tavi closes his eyes. Ishimel brings the Wayfarer about to face a ship of the navy that pays all your salaries.`,
            effects: { flag: 'last_dispatch.fought_patrol', rep: { consilium: -2 } },
            fight: { faction: 'consilium', template: 'fighter', name: 'Fair Hearing', strength: 0, surrender: true, flee: true },
            win: {
              text: `The *Fair Hearing* drifts, venting, her gunports finally open and finally useless. Penn's lifepod signals politely. Tavi watches it for a long time. "We just fired on the Consilium," he says, "to deliver something to the Consilium." It is not a complaint. He is checking the sentence for errors.`,
            },
            surrender: {
              text: `Penn's voice is shaking, but the card is gone. "We yield. I'll report that you... resisted." He transmits his fuel codes as the price of being left alone. You let him go. Somewhere an Admiralty clerk moves your file from one drawer into another, worse drawer.`,
              effects: { fuel: 2, loot: 'low' },
            },
          },
        },
      ],
    },

    // ───────────── Sector 2: The Refugee Lanes ─────────────
    {
      id: 'last_dispatch.children',
      title: "Meren's Children",
      speaker: { name: 'Ama Marsh', species: 'sapien', faction: 'independent' },
      text: `Forty-one ships, none of them built for this: ore haulers, a hospital barge, two pleasure yachts, a grain freighter with *MEREN'S REST AGRICULTURAL* still stencilled on the hull. They got out through the Meren Gate in its last week and have been limping coreward ever since on one shared navigation solution and a great deal of prayer.

Tavi finds his sister on the convoy manifest in under a minute. He must have been reading every manifest for eleven days. Ama Marsh, schoolteacher, aboard the grain freighter. Her face on the comm is thinner than in the photograph over his bunk.

"There are raiders on the lanes," she says. "They hit the stragglers. Tavi, we have *eleven hundred children*."

An escort means days of detour. The Assembly will not wait.`,
      choices: [
        {
          text: 'Escort them. The Assembly can wait a few days.',
          then: {
            text: `You turn the Wayfarer around and fall in at the back of the convoy, where the raiders like to hunt. They come on the second day: a Black Vein slaver who has been feeding on Meren's stragglers since the Gate closed, and who did not expect a courier with a missile rack.`,
            effects: { fuel: -2 },
            fight: { faction: 'blackvein', template: 'fighter', name: 'Grinning Debt', strength: 1, surrender: true },
            win: {
              text: `The *Grinning Debt* comes apart to forty-one ships cheering on open channels. Ama sends over the convoy's recorded testimony — four hundred people describing their last days on Meren's Rest — and a relay technician named Oriel, a frail Halene who would rather be useful than safe. Tavi says nothing for an hour. Then he says thank you.`,
              effects: { flag: ['last_dispatch.escorted', 'last_dispatch.testimony'], crew: { species: 'halene', name: 'Oriel' }, rep: { consilium: 1, independent: 2 } },
            },
            surrender: {
              text: `The slaver offers its hold as ransom. In the hold are nine Meren stragglers in restraints. You take the stragglers and the fuel and let the *Grinning Debt* limp off to tell the lanes about you. Ama sends the convoy's testimony, and a Halene relay technician, Oriel, who insists on coming.`,
              effects: { flag: ['last_dispatch.escorted', 'last_dispatch.testimony'], crew: { species: 'halene', name: 'Oriel' }, fuel: 2, rep: { independent: 2 } },
            },
            fled: {
              text: `You break off. The slaver doesn't chase you; it doesn't need to. It goes back to the stragglers. You hear the convoy's channel for a long time afterwards, and then you don't. Tavi asks to be excused from the bridge, and you let him go, and neither of you says why.`,
              effects: { flag: 'last_dispatch.left_convoy' },
            },
          },
        },
        {
          text: "Keep going. Tell Tavi you're sorry.",
          then: {
            text: `Tavi takes it the way he takes everything: with a nod, a form, and a terrible stillness. He records a message for Ama on the convoy channel, and you pretend not to hear it. The convoy's lights fall behind you, forty-one small stars going the slow way home. Ishimel stays dark the whole watch.`,
            effects: { flag: 'last_dispatch.left_convoy' },
          },
        },
        {
          text: 'Keep going — and let Tavi go with them, if he wants.',
          then: {
            text: `He wants. He packs one bag and leaves the rest. "The dispatch matters more than I do," he says at the airlock, "and she matters more than the dispatch. Don't tell the Assembly I said that." He presses his civil-service codes into your hand, which is illegal, and goes to sit with eleven hundred children on a grain freighter.`,
            effects: { loseCrewNamed: 'Tavi Marsh', flag: ['last_dispatch.left_convoy', 'last_dispatch.tavi_left'], log: 'Tavi Marsh left to protect the Meren convoy.' },
          },
        },
        {
          text: "(Drevant) Have Kiln rebuild the convoy's navigation so they can run the lanes alone.",
          req: { species: 'drevant', droneParts: 2 },
          then: {
            text: `{sp:drevant} spends a night crawling through the convoy's shared nav core, which was written by a tired hauler pilot and is held together, they report, by one comment line reading *please*. By morning the convoy has a quieter lane, a better jump solution, and your spare parts. Ama sends her class's drawings. One shows the Wayfarer with three hands.`,
            effects: { droneParts: -2, flag: 'last_dispatch.patched_convoy', rep: { independent: 1 } },
          },
        },
      ],
    },
    {
      id: 'last_dispatch.bureau',
      title: 'Nobody From Nowhere',
      speaker: { name: 'Calloway Fenn', species: 'sapien', faction: 'consilium' },
      text: `The man waiting in your airlock was not there when you docked at the waystation, and the waystation's logs agree he never arrived. He has kind eyes and a badge he does not show you.

"Calloway Fenn. I work for an office that doesn't exist, so I'm not here, which saves time." He accepts tea. "Captain, I'll be honest, because nobody else will be. If that page reaches the Assembly floor in wartime, the Periphery delegates walk out. Half the rim declares for the Concordat by spring. More people die of your honesty than died on Meren's Rest."

He sets a data chit on the table. "Resettlement priority for every Meren survivor in the lanes. Forty thousand people. In exchange, the dispatch goes to the Board, sealed. Not the floor."`,
      choices: [
        {
          text: 'Take the chit. Promise him the Board.',
          then: {
            text: `Fenn smiles like a man who has been promised many things. "I'll hold you to it, and so will the forty thousand people on that chit." He leaves the way he came, which is to say nobody sees him go. The resettlement codes are real; you check twice. You have bought the Meren survivors a future with a promise you may yet break.`,
            effects: { flag: 'last_dispatch.bureau_promise', rep: { consilium: 1 }, log: 'Promised the Ninth Bureau the dispatch would go to the Board.' },
          },
        },
        {
          text: 'Refuse. Show him the airlock.',
          then: {
            text: `"Of course." Fenn finishes his tea. "I'd have thought less of you." At the hatch he pauses. "The Bureau doesn't exist, Captain, so it can't send anyone after you. Do remember that when it does." He is gone. So, you discover an hour later, is the waystation's record that you were ever here.`,
            effects: { flag: 'last_dispatch.bureau_tracker' },
          },
        },
        {
          text: '(Drevant) Stall him while Kiln sweeps the ship.',
          req: { species: 'drevant' },
          then: {
            text: `{sp:drevant} returns before the tea is cold, holding a tracker the size of a fingernail. Fenn regards it with real admiration. "Thermal masking and everything. They told me Drevant couldn't see through that." "They told you wrong," says Kiln. Fenn leaves without his chit, his tracker or his dignity, and seems at peace with all three.`,
            effects: { flag: 'last_dispatch.refused_bureau' },
          },
        },
        {
          text: "(The decoy) \"Your colleagues already have it, surely.\"",
          req: { flag: 'last_dispatch.decoy' },
          then: {
            text: `Fenn laughs, delighted. "Lieutenant Commander Penn has a lump of wax and forty seconds of tax law. Our analysts needed six days to find the flaw. Six! I've put your engineer up for a commendation they'll never see." He stops laughing. "The offer stands, Captain. The patience doesn't."`,
            choices: [
              {
                text: 'Take the chit after all.',
                then: {
                  text: `"Wise." Fenn pockets the decoy's receipt as a souvenir and leaves you the resettlement chit. Forty thousand people move up a list they never knew they were on. You have promised the dispatch to the Board, and the Bureau has a very good memory for the things it does not officially remember.`,
                  effects: { flag: 'last_dispatch.bureau_promise', rep: { consilium: 1 } },
                },
              },
              {
                text: 'Still no.',
                then: {
                  text: `"Pity." Fenn rises, straightens his cuffs, and pats the bulkhead on his way out like a man patting a dog he intends to see again. You find the scorch mark an hour later, too late; whatever he left behind is already singing to someone. Professional courtesy, presumably.`,
                  effects: { flag: 'last_dispatch.bureau_tracker' },
                },
              },
            ],
          },
        },
      ],
    },

    // ───────────── Sector 3: The Warfront ─────────────
    {
      id: 'last_dispatch.crossfire',
      title: 'Due Process',
      text: `A rim colony called Saltmarch declared for the Concordat four months ago, after the Triage Roster's previous revision struck it off. The Consilium's answer is in orbit now: the gunship *Due Process*, methodically shelling Saltmarch's orbital docks so no Concordat ship can use them. The docks are also where the colony keeps its grain.

The gunship's captain hails you on a courier band, cheerfully. "Wayfarer! Good to see the mail still runs. Stay clear of the docks, would you? Nearly done."

Below, Saltmarch's governor is broadcasting on every frequency: civilians on the docks, children in the silos, *please*. Your guns would barely scratch a gunship. They would, however, very much be noticed.`,
      choices: [
        {
          text: 'Put the Wayfarer between the gunship and the docks.',
          random: [
            {
              weight: 2,
              text: `"Wayfarer, you're in my firing solution." You stay in it. Courier hulls are painted bright for a reason: shooting one is a court-martial. The *Due Process* holds fire for a long minute, then an hour, then longer, while the docks evacuate. Her captain's final message to you is very short and not cheerful at all.`,
              effects: { flag: 'last_dispatch.saltmarch', rep: { consilium: -1, concordat: 1, independent: 1 } },
            },
            {
              weight: 1,
              text: `"Wayfarer, you're in my firing solution." You stay in it. The *Due Process*'s captain stops sounding cheerful. "Then you're a Concordat blockade runner, courier, and I'll log you as one." Her guns swing off the docks and onto you, which was the point, though you'd hoped it wouldn't come to this part.`,
              effects: { flag: 'last_dispatch.saltmarch', rep: { consilium: -2, concordat: 1, independent: 1 } },
              fight: { faction: 'consilium', template: 'gunship', name: 'Due Process', strength: 0, surrender: true, flee: true },
            },
          ],
        },
        {
          text: '(Missiles) Put a missile across her bow. Make her think about it.',
          req: { weaponFamily: 'missile', missiles: 1 },
          then: {
            text: `The splinter missile detonates a careful hundred metres off the gunship's nose. The *Due Process* stops firing, mostly from astonishment. "Did a *courier* just—" You explain, on an open channel, that you are recording everything for the Assembly. Every word. The gunship withdraws to consult regulations, and the docks empty while it does.`,
            effects: { missiles: -1, flag: 'last_dispatch.saltmarch', rep: { consilium: -1, independent: 1 } },
          },
        },
        {
          text: "Stay clear. This isn't your war; the dispatch is your job.",
          then: {
            text: `You stay clear, which is what a courier does. The *Due Process* finishes the docks in forty minutes and thanks you for your patience. On the long-range feed, Saltmarch's silos burn a strange clean blue. {crew} files a formal observation in the ship's log, by hand, with the time and the gunship's name. It is the only thing anyone aboard can do, and it gets done.`,
            effects: { rep: { consilium: 1 }, log: "Watched the Consilium burn Saltmarch's docks." },
          },
        },
      ],
    },
    {
      id: 'last_dispatch.hunters',
      title: 'Nonexistent',
      text: `Calloway Fenn's tracker has been singing to someone. The ship that drops out of the warfront static wears no transponder, no paint, and no name on any registry, which is a kind of name in itself. By the shape of its heat it is a Bureau hull: civilian engines, military everything else.

It does not hail. It doesn't need to. The tracker buried in your aft plating chirps once, happily, like a dog that has found its owner.

On the sensor board, the stranger's weapons are charging, and they are not the kind built to disable anything.`,
      choices: [
        {
          text: 'Turn and fight.',
          then: {
            text: `There's no point running from a ship that can hear you breathe. You bring the Wayfarer about and put your bow toward the nameless hull. It accelerates to meet you with the unhurried confidence of something that has never once been asked to explain itself.`,
            fight: { faction: 'consilium', template: 'gunship', name: 'Patient Light', strength: 1, flee: true },
            win: {
              text: `The Bureau ship dies quietly, the way it lived. There are no bodies in the wreck, only sealed suits and a cache of excellent equipment that does not exist. You pry the tracker out of your hull with a crowbar. {crew} seals it in an evidence bag. "Proof," {crew} says, "of nothing at all."`,
              effects: { unflag: 'last_dispatch.bureau_tracker', loot: 'mid' },
            },
          },
        },
        {
          text: '(Drevant) Have Kiln cut the tracker loose and throw it at the Concordat.',
          req: { species: 'drevant' },
          then: {
            text: `{sp:drevant} goes out on a tether into hard vacuum with a cutting torch and a vocabulary. The tracker comes free; Kiln flings it, three-handed, toward a passing Concordat patrol. The Bureau ship hesitates, chasing its own signal into a warzone. By the time it understands, you are two beacons away and the Concordat is asking it very hard questions.`,
            effects: { unflag: 'last_dispatch.bureau_tracker', hull: -1 },
          },
        },
        {
          text: '(Veil) Cloak and go silent until it loses interest.',
          req: { system: 'cloaking' },
          then: {
            text: `The Veil folds over the Wayfarer and the tracker's song goes muffled, then confused. The Bureau ship circles for an hour, patient as a heron, and then for another. When it finally jumps, you dig the tracker out and drop it into the reactor, where it sings one high, offended note and stops.`,
            effects: { unflag: 'last_dispatch.bureau_tracker' },
          },
        },
      ],
    },
    {
      id: 'last_dispatch.vey_offer',
      title: "The Marshal's Offer",
      speaker: VEY,
      text: `The *Throne of Ash* does not arrive at the beacon. It is simply there, a foundry's worth of iron eclipsing the star, and every Concordat ship in the sector has turned to face you like a congregation.

Marshal Idris Vey hails in person. He is grey and broad, and he speaks quietly enough that you lean in.

"Twenty-three years ago the Assembly voted two hundred and twelve to two hundred and nine to let the Brannoc Reach go dark. They recalled the relief ships at the Gate mouth. We ran our own evacuation — six Lifts. Five got out. My daughter Kaia gave her seat on the Fifth to a family of four. Her last message: *They're loading the Sixth. I'll be on it. Save me a window.*"

He lets it sit.

"Broadcast what you carry from Concordat space, under my escort. Nobody touches you. Meren's Rest does not become another vote."`,
      choices: [
        VEY_ACCEPT,
        VEY_REFUSE,
        {
          text: '(Yssari) Ask Ishimel what they see in him.',
          req: { species: 'yssari' },
          then: {
            text: `{sp:yssari} watches the Marshal's face for a long time, skin pale and steady. "No lie in him," they say quietly. "Not one. He believes every word, and every word is true." A pause, a slow pulse of grey. "That isn't the same thing as being right." Vey waits, patient as iron, for your answer.`,
            choices: [VEY_ACCEPT, VEY_REFUSE],
          },
        },
        {
          text: '(A rumour from another voyage) "Marshal — what was Hold Order Nine?"',
          req: { meta: 'the_crucible.brannoc_truth' },
          then: {
            text: `For the first time, Vey's face does something unplanned. "Where did you hear that?" You can't quite say: a story from another voyage, a rumour with the shape of a key. "There is no such order," he says. "I would know." He believes it. He also writes the words down, in pencil, on the back of his hand.`,
            effects: { flag: 'last_dispatch.asked_hold_order' },
            choices: [VEY_ACCEPT, VEY_REFUSE],
          },
        },
      ],
    },

    // ───────────── Sector 4: The Reach or the Veins ─────────────
    {
      id: 'last_dispatch.voice',
      title: 'The Voice in the Static',
      speaker: { name: 'Sister Aubade', species: 'choir', faction: 'choral' },
      text: `The Choral listening-barque *Patient Ear* has followed you for three sectors at a respectful distance, the way a cat follows someone carrying fish. Here, at last, it asks permission to come alongside.

Sister Aubade is Choir: young, silver-pupilled, with the bitten nails of someone who hears the dead for a living. "Your dispatch was pushed through the Meren Gate as it died," she says. "The carrier wave caught the Gate's last resonance. There is a Vyrnari voice in your static, Captain. A *clear* one. We haven't heard a clear one in nine years."

She does not ask to open it. She asks to listen, which she says is different, and which she promises will not break your seal.

Behind her, the barque's whole choir is waiting, hands folded, very still.`,
      choices: [
        {
          text: 'Let her listen.',
          then: {
            text: `Aubade sits by the vault with her eyes closed for nineteen minutes. When she speaks, it isn't her voice. "*—so many passages. Every crossing wore the wall a little thinner, and we did not count, and then it was too late to count. Do not—*" She stops. She is crying and does not seem to know it. "They're asking us to count," she whispers.`,
            effects: { codex: 'truth.1', flag: 'last_dispatch.heard_voice', rep: { choral: 2 } },
            choices: [
              {
                text: 'She asks to come with you, to hear the rest. Bring her aboard.',
                then: {
                  text: `Aubade brings one bag, a tuning fork and a blanket that smells of incense. She sleeps beside the vault. Ishimel, who has been sleeping badly since the relay, starts sleeping beside the Choir, which neither of them explains. The *Patient Ear* sings you out of the system on an open channel, a long low chord that makes the hull hum.`,
                  effects: { crew: { species: 'choir', name: 'Sister Aubade' } },
                },
              },
              {
                text: 'Send her home. Her choir needs her more than you do.',
                then: {
                  text: `"You're right," she says, "and I hate it." She presses her palm flat to the vault, the way pilgrims touch shrine doors, and goes back to the barque. The Order will write down what she heard and argue about it for a century. They leave you a Choral token for luck, and a promise to pray.`,
                  effects: { augment: 'echo_charm', rep: { choral: 1 } },
                },
              },
            ],
          },
        },
        {
          text: '(Halene) Let Oriel listen with her.',
          req: { species: 'halene' },
          then: {
            text: `They sit on either side of the vault, the Choir and the Halene, for nineteen minutes. Aubade hears words: *every crossing wore the wall thinner; we did not count.* {sp:halene} hears something else. "A shape," they say. "A door that is also a wall." Their silver skin stays cold for a day. Aubade bows to them, deeply, which Choir do not do.`,
            effects: { codex: 'truth.1', flag: 'last_dispatch.heard_voice', rep: { choral: 3 } },
          },
        },
        {
          text: '(Yssari) Ishimel heard it first. Ask them to listen with her.',
          req: { species: 'yssari', flag: 'last_dispatch.heard_carrier' },
          then: {
            text: `{sp:yssari} has been waiting for this since the relay. They sit with Aubade and their light goes slow and deep, the colour of water at depth. Together they piece it out: *every crossing wore the wall thinner, and we did not count.* Afterwards Ishimel sleeps eleven hours straight, the first full night since Meren. "It wasn't attending to us," they say. "It was *pleading*."`,
            effects: { codex: 'truth.1', flag: 'last_dispatch.heard_voice', rep: { choral: 2 } },
          },
        },
        {
          text: '(Seal broken) Give the Order a full copy of the recording.',
          req: { flag: 'last_dispatch.listened' },
          then: {
            text: `You transmit everything, the Prefect's testimony included. The barque's choir begins to sing before the transfer ends, a low wordless line that makes your hull hum. The Order will broadcast the fragment as prophecy, and the Prefect's words too, because Aubade insists. It is out now. Partly. You have started something you do not control.`,
            effects: { codex: 'truth.1', flag: ['last_dispatch.heard_voice', 'last_dispatch.choral_copy'], rep: { choral: 3, consilium: -1 } },
          },
        },
        {
          text: "Refuse. The dispatch belongs to the dead of Meren's Rest, not to their ghosts.",
          then: {
            text: `Aubade accepts it with a grace that is harder to bear than anger. "Then we'll pray for whoever is speaking," she says, "since we can't hear them." The *Patient Ear* falls back to its respectful distance, then further, then is gone. For a few nights afterwards, Ishimel swears the vault is humming.`,
            effects: { rep: { choral: -1 } },
          },
        },
      ],
    },
    {
      id: 'last_dispatch.korrin',
      title: "Korrin's Bid",
      speaker: KORRIN,
      text: `The *Kingfisher* doesn't chase you. It sends an invitation on a courier band, which is either very polite or very insulting: *Dinner. No guns. A business proposal.* You go, because the alternative is learning what Korrin Vell does when she is declined.

The Chair of Chairs dines in a cabin hung with trophies from her rivals' ships. She is charming the way a well-made knife is beautiful. Beside her sits a hired tactician with crimson-and-gold tattoos down one side of their face and white-and-indigo down the other, who introduces themself as Iolen and then mostly drinks.

"Everyone wants your dispatch," Korrin says. "The Concordat wants a war, the Bureau wants a grave, the Choir want a hymn. I only want a profit, which makes me the one honest bidder." She names a figure. It would buy the Wayfarer twice, and a quiet life after.`,
      choices: [
        {
          text: 'Sell it, and be done with all of this. (Ends the voyage.)',
          then: {
            text: `Korrin's smile is genuine; so is the money. You hand over the vault, and the Wayfarer becomes a very rich ship with nowhere it needs to be. Iolen watches you leave with an expression you will spend years trying to name. Your crew follow you down the gangway in silence. One of them doesn't.`,
            effects: { scrap: 200, flag: 'last_dispatch.sold_korrin', log: 'Sold the Meren dispatch to Korrin Vell.' },
            end: 'market_price',
          },
        },
        {
          text: '(Seal broken) Sell her a copy. Keep the original.',
          req: { flag: 'last_dispatch.listened' },
          then: {
            text: `"A copy." Korrin turns the chit in her fingers. "Unsealed, inadmissible, worth half as much — to anyone but me. I'll sell it to the Concordat *and* the Bureau and watch them both pay." She pays a third of her figure, which is still obscene. Iolen leans over. "She's going to start a clock," they murmur. "Be faster than it."`,
            effects: { scrap: 90, flag: 'last_dispatch.sold_copy', rep: { blackvein: 2 }, log: 'Sold Korrin Vell a copy of the dispatch.' },
          },
        },
        {
          text: "(Drevant) Sell her one of Kiln's forgeries.",
          req: { species: 'drevant' },
          then: {
            text: `{sp:drevant} produces a vault so convincing that Korrin's appraiser purrs. The money moves. You are nearly at the airlock when the purring stops. Iolen stands, knocks a lamp into the trophy wall, and in the confusion walks you out through a service corridor they shouldn't know about. "You've cost her a fortune," they say. "I'm going to enjoy the next part less."`,
            effects: { scrap: 120, rep: { blackvein: -4 }, flag: 'last_dispatch.met_iolen', meta: 'last_dispatch.met_iolen' },
            fight: { faction: 'blackvein', template: 'gunship', name: 'Velvet Knife', strength: 1, flee: true },
            win: {
              text: `The *Velvet Knife* breaks off trailing atmosphere and very bad language. Iolen, back aboard their own ship by now, sends one line on a private band: *Tell nobody I helped. Especially me.* An hour later Korrin sends a line too: *Well played. Never again.* You decide to believe them both.`,
              effects: { loot: 'mid' },
            },
          },
        },
        {
          text: 'Refuse. Politely. Very politely.',
          then: {
            text: `"Pity." Korrin's guards don't move, which is worse. Then Iolen yawns, stretches, and says, "Korrin, if you take a courier's cargo at your own table, every Chair in the Veins will know your word on dinner isn't worth the cutlery." A long pause. Korrin laughs. "Get out," she says, "before I start liking you. Both of you."`,
            effects: { flag: 'last_dispatch.met_iolen', meta: 'last_dispatch.met_iolen', rep: { blackvein: -1 }, log: 'Refused Korrin Vell. A tactician named Iolen talked her out of a fortune.' },
          },
        },
        {
          text: 'Ask for her help instead. What would it cost?',
          then: {
            text: `Korrin considers you over her glass. "Protection in the Veins, a clean lane coreward, and nobody I know touches you. In exchange: one favour, later, of my choosing. Not a murder," she adds, at your face. "I'm sentimental, not stupid." Iolen raises a glass to you in a toast that might be a warning. Her people load the lane into your nav.`,
            effects: { flag: 'last_dispatch.korrin_debt', reveal: 'map', fuel: 3, rep: { blackvein: 2 }, log: 'Owe Korrin Vell a favour.' },
          },
        },
      ],
    },

    // ───────────── Sector 5: The Helix Nexus ─────────────
    {
      id: 'last_dispatch.gate_dies',
      title: 'A Gate Dies',
      speaker: { name: 'Basalt-Who-Measures', species: 'ferran', faction: 'verge' },
      hazard: 'gatebreach',
      text: `You arrive in time to watch the Nexus's fourth Gate die.

It is slower than you imagined. The great ring's light stutters, steadies, stutters again, like a held note running out of breath. Traffic scatters. A Verge maintenance platform, Calliper Station, is still bolted to the ring's inner face, and its crew are still at their instruments.

The station's chief engineer hails you: Basalt-Who-Measures, a Ferran, crystalline and calm. "Courier. I have measured this Gate's resonance for thirty-one years. It is not wearing out the way a machine wears out. It is going quiet the way a voice goes quiet. Please record what I send. Someone should know."

At the heart of the ring, something that is not light begins to shine. Every screen on your bridge disagrees about its colour.`,
      choices: [
        {
          text: 'Go in for the station crew.',
          random: [
            {
              weight: 3,
              text: `You bring the Wayfarer in under the ring with every alarm singing. Basalt's crew come aboard in a slow, orderly line, the Ferran last, carrying her instruments. Nobody looks at the light. Almost nobody. You pull out as the ring goes dark behind you. "Thank you," Basalt says. "I will tell you everything. It is worse than they think."`,
              effects: { codex: 'truth.3', flag: 'last_dispatch.rescued_station', crew: { species: 'ferran', name: 'Basalt-Who-Measures' }, hurtCrew: 15, hull: -4, rep: { verge: 2 } },
            },
            {
              weight: 1,
              text: `You bring the Wayfarer in under the ring, and for one long second the light is *inside* the ship, gentle and attentive, looking at each of you by name. Then it is gone. The station crew are aboard. {crew} is sitting on the deck, smiling, and can't remember why. "It isn't a machine failing," Basalt says. "It is someone letting go."`,
              effects: { codex: 'truth.3', flag: 'last_dispatch.rescued_station', crew: { species: 'ferran', name: 'Basalt-Who-Measures' }, hurtCrew: 30, hull: -6, rep: { verge: 2 } },
            },
          ],
        },
        {
          text: '(Transpad) Beam them out from a safe distance.',
          req: { system: 'teleporter' },
          then: {
            text: `The Transpad cycles eleven times in four minutes, pulling the station crew out by twos and threes while the ring dims. Basalt comes last, clutching her instruments to her chest. "You did not come close," she says, approving. "Good. Nobody should come close to that any more. Let me show you why the Gates are dying. Then let me show you who."`,
            effects: { codex: 'truth.3', flag: 'last_dispatch.rescued_station', crew: { species: 'ferran', name: 'Basalt-Who-Measures' }, rep: { verge: 2 } },
          },
        },
        {
          text: '(Engines 3+) Fly the rescue faster than the light can follow.',
          req: { system: 'engines', systemLevel: 3 },
          then: {
            text: `Ishimel takes the Wayfarer under the ring at a speed the hull was never certified for, kisses the station's dock just long enough, and is gone again before the light has finished turning to look. Basalt's crew pile aboard in a heap of limbs and instruments. "That," the Ferran says, "was very rude to the Gate. Thank you."`,
            effects: { codex: 'truth.3', flag: 'last_dispatch.rescued_station', crew: { species: 'ferran', name: 'Basalt-Who-Measures' }, hull: -2, rep: { verge: 2 } },
          },
        },
        {
          text: '(Choir) Ask Aubade what she hears.',
          req: { species: 'choir' },
          then: {
            text: `{sp:choir} goes white to the lips. "Someone is holding a door," she says, "and they have held it so long they've forgotten their own name. They're letting go — not because they want to. Because they're *tired*." She grips your arm. "Captain, get those people off that station." You do. She doesn't stop shaking for a day.`,
            effects: { codex: 'truth.3', flag: 'last_dispatch.rescued_station', crew: { species: 'ferran', name: 'Basalt-Who-Measures' }, hurtCrew: 10, hull: -4, rep: { verge: 2, choral: 1 } },
          },
        },
        {
          text: 'Hold position. Record everything she sends.',
          then: {
            text: `You hold at the edge of the Nexus and record. Basalt transmits thirty-one years of resonance curves, calmly annotated, until the last minute: the Gate's hum fading in a pattern that matches, note for note, the Choral recordings of the Echo. "The Gate is the voice," she says. "It is tired." Then the ring goes dark, and Calliper Station with it.`,
            effects: { codex: 'truth.3', flag: 'last_dispatch.gate_data', loot: 'low', log: 'Recorded Calliper Station\'s last transmission instead of rescuing its crew.' },
          },
        },
      ],
    },
    {
      id: 'last_dispatch.toll',
      title: 'Revised Rates',
      speaker: { name: 'Clerk-Assessor Delphine Ost', species: 'sapien', faction: 'verge' },
      text: `With the fourth Gate dead, the Nexus has one working exit, and the Mercatile Verge owns it. The toll board above the Gate updates while you watch: the price of passage has tripled since breakfast.

The toll station *Net Thirty* hails you. Clerk-Assessor Delphine Ost is pleasant, exact, and has a file open. "Wayfarer. You're on an Admiralty detain-on-sight list, which the Verge is contractually obliged to honour, and a Concordat bounty list, which we aren't, but which pays better." She smiles. "I'm sure we can find an arrangement. Everything has a rate."

Behind the station, the last working Gate turns slowly, like a coin someone is deciding whether to spend.`,
      choices: [
        {
          text: 'Pay her rate.',
          req: { scrap: 60 },
          then: {
            text: `The arrangement costs sixty scrap and a signature. Ost stamps your file *Settled*, which in Verge accounting means *forgotten until profitable*. "A pleasure," she says, and means it, because it was. The Gate lets you through. Kiln grumbles in Drevant for an hour, a sound like ice settling on a lake.`,
            effects: { scrap: -60 },
          },
        },
        {
          text: "(Basalt's data) Offer her the Gate's resonance curves instead.",
          req: { any: [{ flag: 'last_dispatch.gate_data' }, { flag: 'last_dispatch.rescued_station' }] },
          then: {
            text: `Ost's eyes go bright as you describe it: thirty-one years of measurements that predict *which Gates fail next*. "Do you know what the Verge could charge," she breathes, "if we knew in advance?" You do know. That is the problem. She waives the toll, the detain order and the bounty, and you leave knowing the Verge will now put a price on the Collapse.`,
            effects: { flag: 'last_dispatch.verge_data', rep: { verge: 3 }, log: 'Sold the Verge a map of which Gates will fail next.' },
          },
        },
        {
          text: "(Veil) Cloak and slip through in a freighter's wake.",
          req: { system: 'cloaking' },
          then: {
            text: `A Verge bulk freighter pays its toll in full and lumbers into the Gate. You follow it in, veiled, close enough to read the rivets. Ost's sensors register one ship and a slight, unaccountable mass discrepancy. She files it, you suspect, under *pending*. Somewhere a Verge auditor will find it in a year and admire it.`,
            effects: { rep: { verge: -1 } },
          },
        },
        {
          text: 'Refuse to pay. Go through anyway.',
          then: {
            text: `"Then the rate," says Ost, without any change in her pleasant voice, "includes collection." The toll station's batteries unfold from its hull like a flower made of invoices. Every ship in the queue behind you pulls back to give the Verge room to work. Nobody wants to be near a bad debt.`,
            effects: { rep: { verge: -2 } },
            fight: { faction: 'verge', template: 'station', name: 'Net Thirty', strength: 1, surrender: true },
            win: {
              text: `*Net Thirty*'s batteries go quiet one by one. Ost's last transmission is a polite invoice for the damage, itemised. You go through the Gate with the whole queue following in your wake, nobody paying anything, and the Verge's ledgers acquire a line nobody will ever balance.`,
              effects: { loot: 'mid' },
            },
          },
        },
      ],
    },

    // ───────────── Sector 6: The Core Lanes ─────────────
    {
      id: 'last_dispatch.checkpoint',
      title: 'Clean Papers',
      speaker: { name: 'Inspector Hollis Abara', species: 'sapien', faction: 'consilium' },
      text: `The core lanes are lit like a festival. Patrol cutters hang at every beacon, customs drones swarm the traffic, and the advertising buoys cheerfully remind citizens that the war is going well.

At the inner checkpoint, your courier codes turn the inspector's screen red. Whatever the Admiralty has written in your file, it has been written in capitals. The inspector, an elderly woman in a pressed grey uniform, reads it twice and looks at you over her spectacles.

"Courier," she says. "You'll have to come aboard for an inspection. Or explain to me very quickly why you won't."

The picket's guns are not pointed at you. Yet.`,
      choices: [
        {
          text: 'Submit to the inspection.',
          then: {
            text: `The inspector walks you into a side office, closes the door, and deletes your file in front of you. "Admiral Osei would like a word," she says. "Off the books. There are no books, you understand; we're very modern." She gives you coordinates written on the back of a meal chit. Your papers, when you get back to the ship, are spotless.`,
            effects: { rep: { consilium: 1 } },
          },
        },
        {
          text: '(Sapien) Have Tavi file the right objection at the right speed.',
          req: { species: 'sapien', crewNamed: 'Tavi Marsh' },
          then: {
            text: `Tavi recites a regulation number, a sub-clause, and the name of a committee that last met before his grandmother was born. The inspector's eyebrows climb at each. "Courier-of-record privilege under the founding Charter," he finishes. "No inspection without an Assembly warrant." She studies him. "Nobody's cited that in a century," she says, almost fondly, and waves you through.`,
            effects: { rep: { consilium: 1 } },
          },
        },
        {
          text: "(Tavi's codes) Use the civil-service codes Tavi left you.",
          req: { flag: 'last_dispatch.tavi_left' },
          then: {
            text: `Tavi's codes are three weeks stale and entirely illegal in your hands. They work perfectly. The inspector's screen goes from red to a placid, bureaucratic green, and she frowns at it the way people frown at miracles. "Proceed, courier." You proceed. Somewhere, Tavi has just been an accessory to his first crime, and you hope he'd be proud.`,
          },
        },
        {
          text: '(Veil) Cloak and run the checkpoint.',
          req: { system: 'cloaking' },
          then: {
            text: `The Veil drops over you and the checkpoint loses you between one customs drone and the next. Behind you, the inspector says something into her collar that makes the picket scatter in three directions, none of them yours. The core lanes swallow the Wayfarer. Your file, you suspect, has acquired a fresh paragraph in capitals.`,
            effects: { rep: { consilium: -1 } },
          },
        },
        {
          text: 'Run the checkpoint.',
          then: {
            text: `You punch the engines. The inspector sighs, visibly, and says one word to her collar. The nearest picket cutter peels off the line and comes after you with its guns finally pointed where she said they weren't yet.`,
            effects: { rep: { consilium: -2 } },
            fight: { faction: 'consilium', template: 'fighter', name: 'Assent', strength: 1, surrender: true, flee: true },
          },
        },
      ],
    },
    {
      id: 'last_dispatch.tavi',
      title: 'First Officer',
      speaker: { name: 'Tavi Marsh', species: 'sapien', faction: 'consilium' },
      text: `Tavi asks for ten minutes in your cabin, formally, with the door closed. He has brought a printed agenda. Of course he has.

"I've served on this ship for six years," he says. "I've carried writs, summonses, and a ministerial apology to an entire planet. I have never once been ashamed of what was in the vault." He doesn't look at you. "I need to know what we are going to do with it, Captain. Not what we've been offered. What we are going to *do*."

The agenda has one item on it. It is your name.`,
      choices: [
        {
          text: 'The Assembly floor. In public. I promise.',
          then: {
            text: `Something in his shoulders lets go. "Then I'll get you there," he says, "and I'll stand next to you when you read it." He folds the agenda in half and slides it into his breast pocket, where he keeps the things he intends to keep. You have made a promise to a man who files promises.`,
            effects: { flag: 'last_dispatch.promised_tavi' },
          },
        },
        {
          text: "I don't know yet. I won't lie to you.",
          then: {
            text: `He is quiet a long time. "That's the first honest thing anyone has said about this dispatch in a month," he says. "Including me." He stays. He doesn't forgive you for anything in particular, and he doesn't need to. The two of you sit in the cabin and work through every way this could end until the coffee runs out.`,
          },
        },
        {
          text: "That's my decision, Mister Marsh. Not yours.",
          then: {
            text: `"Yes, Captain." He stands, sets the agenda on your desk, and goes. At the next station he files for transfer to any Consilium posting, effective immediately, and walks down the docking ring without looking back. The agenda is still on your desk. The one item on it is still your name.`,
            effects: { loseCrewNamed: 'Tavi Marsh', flag: 'last_dispatch.tavi_quit', log: 'Tavi Marsh resigned his commission aboard the Wayfarer.' },
          },
        },
      ],
    },
    {
      id: 'last_dispatch.osei',
      title: 'Admiral Osei',
      speaker: OSEI,
      text: `The coordinates lead to a decommissioned weather station in a gas giant's shadow. Admiral Nkem Osei waits alone on its observation deck, out of uniform, holding two cups of terrible coffee.

"I voted against the roster," she says. "Closed session, seven to two. I lost, and I obeyed — I've obeyed since the day I turned my ship around at the Brannoc Gate mouth on Admiralty orders. Twenty-three years. Do you know what obedience buys? It buys you never having to decide alone."

She sets a cup in front of you.

"Give me the dispatch. I'll take it into the Board's closed session and force an evacuation vote for every colony still on that roster. Thirty worlds, quietly, before their Gates go. No walkout. No spring. The Consilium survives. Or publish, watch it burn, and hope what grows back is better. I won't stop you either way."`,
      choices: [
        OSEI_GIVE,
        OSEI_PUBLISH,
        {
          text: '(Yssari) Have Ishimel read her before you decide.',
          req: { species: 'yssari' },
          then: {
            text: `{sp:yssari} watches the Admiral for a long time, light moving slowly under their skin. "She's telling the truth," they say. "All of it. And she's afraid. Not of you. Of herself, if you say yes." Osei laughs, a small cracked sound. "Your pilot is very good," she says. "Well? I'm still waiting to find out what I'll do."`,
            choices: [OSEI_GIVE, OSEI_PUBLISH],
          },
        },
        {
          text: '"It\'s already loose, Admiral. Copies are out there."',
          req: { any: [{ flag: 'last_dispatch.sold_copy' }, { flag: 'last_dispatch.choral_copy' }] },
          then: {
            text: `"I know." Osei sets down her cup. "The Order has been singing the Prefect's testimony for a week, and somebody sold the Bureau an unsealed copy at a markup that impressed even them. Copies can be denied. The original can't." She meets your eyes. "That's why you're still alive, Captain, and why I'm still asking."`,
            choices: [OSEI_GIVE, OSEI_PUBLISH],
          },
        },
        {
          text: '(Your promise to Tavi) "I\'ve already promised my first officer the floor."',
          req: { flag: 'last_dispatch.promised_tavi', crewNamed: 'Tavi Marsh' },
          then: {
            text: `Osei looks past you, at Tavi in the doorway with his agenda still folded in his breast pocket. "Civil service?" she asks him. "Twelve years, Admiral." She nods, slowly. "Then you know how rarely anyone keeps a promise to us." She writes the session schedule on a napkin and hands it to him, not you. "Seal intact. Full session. Don't let them send it to committee."`,
            effects: { flag: 'last_dispatch.publish', rep: { consilium: -1 }, log: 'Kept the promise to Tavi: the dispatch goes to the open floor.' },
          },
        },
        {
          text: '"I promised Calloway Fenn the Board."',
          req: { flag: 'last_dispatch.bureau_promise' },
          then: {
            text: `Osei's mouth tightens. "Calloway Fenn would bury the roster and the thirty worlds with it, and call that statecraft. I'm offering you the Board too, but with a knife in its back." She drinks her terrible coffee. "Your promise to him is your business. Just be sure which of us you'd be keeping it for."`,
            choices: [OSEI_GIVE, OSEI_PUBLISH],
          },
        },
      ],
    },

    // ───────────── Sector 7: Operation Sixth Lift ─────────────
    {
      id: 'last_dispatch.conscripts',
      title: 'The Conscripts',
      text: `Operation Sixth Lift has already passed through this beacon and left its wreckage behind. Among the debris: nine Concordat lifeboats, broadcasting on the emergency band in the flat voices of people who know nobody is coming. Concordat doctrine forbids recovery under fire. Consilium doctrine classes them as enemy combatants.

You scan them. Conscripts, mostly — rim kids from colonies the Triage Roster struck off before Meren's Rest, drafted in exchange for a defence the Consilium wouldn't give. One pod holds a Cindral, glowing faintly through cracked slag, who has been singing a marching song to keep the others awake.

Ishimel goes pale grey at the sight of the Cindral's light. Air is running out in the pods. There are a lot of pods.`,
      choices: [
        {
          text: 'Bring them all aboard. Sort out the politics later.',
          then: {
            text: `It takes four hours and most of your oxygen reserve. The conscripts come aboard shaking, furious and very young; they expected to be shot. The Cindral, Tallow, asks to stay. "Nobody's taking me back, and I don't want to go." Ishimel hides in the cockpit for a day. Then, cautiously, they bring Tallow a cup of something cold.`,
            effects: { crew: { species: 'cindral', name: 'Tallow' }, flag: 'last_dispatch.conscripts', fuel: -1, rep: { concordat: 1, independent: 1 }, log: 'Pulled nine Concordat lifeboats out of the wreckage.' },
          },
        },
        {
          text: '(Medbay 2+) Take only the burned and the wounded; your medbay can manage them.',
          req: { system: 'medbay', systemLevel: 2 },
          then: {
            text: `You take the eleven worst off and leave the rest a beacon and your oxygen spares. The medbay runs for twenty hours. Two of the eleven will never walk again, and all eleven will live. The rest are collected by a Consilium picket and interned, which is better than the pods. The eleven give you their names, for the record.`,
            effects: { flag: 'last_dispatch.conscripts', rep: { concordat: 1, consilium: 1 } },
          },
        },
        {
          text: 'Signal a Consilium picket to collect them as prisoners.',
          then: {
            text: `The picket arrives within the hour and collects the pods with brisk efficiency. Prisoners of war get rations, a cell and an exchange list, which is more than the pods offered. The conscripts curse you through the glass anyway, and you can't blame them. On the intake manifest, under *species*, a Consilium clerk has written the Cindral down as "hazard".`,
            effects: { rep: { consilium: 1 } },
          },
        },
        {
          text: "Leave them. You can't save everyone, and the core can't wait.",
          then: {
            text: `You leave them. The emergency band follows you to the edge of the beacon: nine flat voices and one marching song, getting quieter as the range opens, and not, you suspect, because of the range. Nobody aboard says anything. Somebody will remember this at the Assembly. You suspect it will be you.`,
            effects: { log: 'Left nine Concordat lifeboats at the warfront.' },
          },
        },
      ],
    },
    {
      id: 'last_dispatch.offensive_deal',
      title: 'The Marshal Calls',
      speaker: VEY,
      text: `The *Throne of Ash* is moving on the core, and the war's whole weight moves with it. The Concordat line stretches across the warfront like a drawn blade: dreadnought, cruisers, lancers, a thousand small ships named for things that died.

Vey's call comes exactly when he said it would.

"Captain. This operation is named for my daughter's last message. In six hours we breach the Quorum Line. When we do, I need the Assembly's own betrayal on every channel in the core, so the people behind that line know exactly what they're dying for." His voice is very quiet. "Broadcast now. You gave me your word."

The broadcast relay is already patched into your comms; his engineers did it while you slept. One switch. Your escort frigate has turned to face you, very politely.`,
      choices: [
        broadcastWithTavi,
        broadcastNoTavi,
        BETRAY,
        {
          text: '(Hold Order Nine) "Marshal — did you find it?"',
          req: { flag: 'last_dispatch.asked_hold_order' },
          then: {
            text: `A long silence. "There is no such order in the Tribunal archive," Vey says. "Which means someone removed it, because I have never known that archive to be missing anything." Another silence, worse. "Broadcast, Captain. Whatever I find, the Assembly still voted." But he doesn't sound sure, and the escort frigate has not been ordered to do anything at all.`,
            choices: [
              broadcastWithTavi,
              broadcastNoTavi,
              {
                text: 'Cut the relay. Go, while he is still deciding.',
                then: {
                  text: `You pull the patch. Vey says nothing. The escort frigate, for one long minute, does nothing either, and that minute is enough. When the Concordat line does turn on you, it is on Marshal Daubrecht's key, not Vey's, and only part of the line obeys. A single cruiser, the *Iron Verdict*, comes about to block the gap.`,
                  effects: { flag: 'last_dispatch.betrayed_vey', rep: { concordat: -3 } },
                  fight: { faction: 'concordat', template: 'cruiser', name: 'Iron Verdict', strength: 2, surrender: false },
                  win: BREAKTHROUGH_WIN,
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'last_dispatch.offensive',
      title: 'The Line',
      text: `The *Throne of Ash* is moving on the core, and the war's whole weight moves with it. Operation Sixth Lift stretches across the warfront like a drawn blade: dreadnought, cruisers, lancers, a thousand small ships named for things that died. Between you and the Consilium core lies all of it.

There is no going around. The Concordat has closed the slow lanes, the smuggler conduits are full of deserters, and the Gates behind you are failing in sequence. The only road to the Assembly runs through the line where it is thinnest — at a cruiser called the *Iron Verdict*, placed there precisely because it is not thin at all.

Your comms crackle with a Concordat challenge. *Courier, heave to. By order of the Tribunal, your cargo is to be secured.*`,
      choices: [
        {
          text: 'Punch through.',
          then: {
            text: `You don't answer the challenge. Ishimel lines up the Wayfarer on the *Iron Verdict*'s flank, the bright courier paint suddenly the most visible thing on the warfront, and every gun on the cruiser turns to meet you like a crowd turning toward a late arrival.`,
            fight: { faction: 'concordat', template: 'cruiser', name: 'Iron Verdict', strength: 3, surrender: false },
            win: BREAKTHROUGH_WIN,
          },
        },
        {
          text: "(Daubrecht's orders) Broadcast Marshal Daubrecht's private order down the Concordat line.",
          req: { flag: 'last_dispatch.daubrecht_order' },
          then: {
            text: `*The First Marshal's scruples are not Tribunal policy.* It goes down the Concordat line like a crack through ice. Half the captains in the sector serve Vey personally, and they do not like what they hear. The *Iron Verdict* holds its position, but its escorts drift, and its captain is suddenly busy on a private channel. You go for the gap.`,
            effects: { rep: { concordat: -1 } },
            fight: { faction: 'concordat', template: 'cruiser', name: 'Iron Verdict', strength: 2, surrender: true },
            win: BREAKTHROUGH_WIN,
          },
        },
        {
          text: '(Conscripts aboard) Let the conscripts read their names on the Concordat band.',
          req: { flag: 'last_dispatch.conscripts' },
          then: {
            text: `The conscripts take turns at your comms: name, colony, unit, and *alive, aboard a Consilium courier, unharmed*. It spreads down the line like a rumour of home. The *Iron Verdict* hesitates; no line captain wants to fire on a ship full of his own people with the whole front listening. You go through the gap that hesitation makes, close enough to read its hull numbers.`,
            effects: { rep: { concordat: 1 }, log: 'Crossed the Concordat line with its own conscripts reading their names.' },
          },
        },
        {
          text: '(Ferran) Ask Basalt to read the cruiser\'s shield harmonics.',
          req: { species: 'ferran' },
          then: {
            text: `{sp:ferran} watches the *Iron Verdict*'s shields for a minute, head tilted, the way she watched her Gate. "They are tuned to Concordat standard," she says. "Badly. There is a beat frequency on the dorsal layer. Hit it there, twice, quickly." Ishimel lines up the run. It is still a cruiser. But now it is a cruiser with a flaw.`,
            fight: { faction: 'concordat', template: 'cruiser', name: 'Iron Verdict', strength: 2, surrender: false },
            win: BREAKTHROUGH_WIN,
          },
        },
        {
          text: '(Veil) Cloak and slip the line while it looks elsewhere.',
          req: { system: 'cloaking' },
          random: [
            {
              weight: 2,
              text: `The Veil folds over you and you thread the Concordat line at a crawl, close enough to see crew moving behind lit viewports. Nobody looks your way; the whole front is looking at the core. You come out the far side shaking, with the vault intact, and with the *Throne of Ash* somewhere behind you, not yet knowing you've gone.`,
              effects: { log: 'Slipped through the Concordat line under the Veil.' },
            },
            {
              weight: 1,
              text: `Halfway through, the Veil flickers, and a Concordat sensor officer with very good instincts says something sharp. The *Iron Verdict* swings toward the shimmer and fires a ranging shot through the space you were in a second ago. Then the next one isn't ranging.`,
              fight: { faction: 'concordat', template: 'cruiser', name: 'Iron Verdict', strength: 2, surrender: false },
              win: BREAKTHROUGH_WIN,
            },
          ],
        },
      ],
    },

    // ───────────── Sector 8: The Assembly ─────────────
    {
      id: 'last_dispatch.witnesses',
      title: "Meren's Witnesses",
      speaker: { name: 'Ama Marsh', species: 'sapien', faction: 'independent' },
      text: `The Meren convoy made it. Thirty-eight of the forty-one ships are anchored in a refugee holding orbit within sight of the Assembly's great white hall, and the convoy's elders have been petitioning to speak on the floor for a week. They have been told, in triplicate, to wait.

Ama Marsh hails you. Her class stands behind her in a row, scrubbed and solemn. "We heard you were coming," she says. "We want to stand next to you when you read it. Four hundred of us recorded what happened. Some of us want to say it out loud, in that room."

They would be aboard the Wayfarer for the final approach. Whatever is waiting at the Assembly would be waiting for them too.`,
      choices: [
        {
          text: 'Bring the elders aboard. Let them be seen.',
          then: {
            text: `Six elders come aboard: a miner, a nurse, a retired magistrate, two farmers and Ama, who refuses to be left behind and brings her class's drawings. They sit in your galley in their best clothes, holding the testimony like a coffin they are carrying together. Nobody aboard has ever been this frightened of disappointing anyone.`,
            effects: { flag: ['last_dispatch.witnesses', 'last_dispatch.testimony'], rep: { independent: 1 } },
          },
        },
        {
          text: "Not this time. It's too dangerous.",
          then: {
            text: `Ama looks at you for a long moment. "Everyone has been keeping us safe," she says, "for weeks. It's very kind. It is the reason nobody has heard of us." She sends you the testimony anyway, four hundred voices in one file. "Read it to them if we can't," she says. "Read all of it."`,
            effects: { flag: 'last_dispatch.testimony' },
          },
        },
        {
          text: '(Tavi) He is standing behind his sister.',
          req: { flag: 'last_dispatch.tavi_left' },
          then: {
            text: `Tavi is a little thinner and a little straighter. "I hear you need a first officer," he says, "who knows the Assembly's floor procedures." He does not wait for an answer; he never could. He comes aboard with one bag, the elders, and the testimony under his arm, and the bridge feels like itself again.`,
            effects: { crew: { species: 'sapien', name: 'Tavi Marsh' }, flag: ['last_dispatch.witnesses', 'last_dispatch.testimony', 'last_dispatch.tavi_back'], log: 'Tavi Marsh came home.' },
          },
        },
      ],
    },
    {
      id: 'last_dispatch.korrin_collects',
      title: "A Favour of Korrin's Choosing",
      speaker: KORRIN,
      text: `Korrin's favour arrives as a battered passenger skiff with a Verge transponder that is lying about everything. Inside: three Mhirsa children asleep in an emergency cradle, and a short handwritten note.

*Took these off a slaver who flew my colours without asking. The Compact embassy is on your way. They won't take anything from me — they'd sooner shoot me, and they'd be right to. They'll take them from a Consilium courier. Don't make a speech about it. — K.*

The embassy is on your way. It is also directly under the Admiralty's nose. If anyone searches the Wayfarer before the Assembly, a cradle of undocumented children from a Black Vein skiff is exactly the kind of thing that ends a courier's credibility.`,
      choices: [
        {
          text: "Deliver them. A debt's a debt, and they're children.",
          then: {
            text: `The Compact's embassy guards meet you at the dock with rifles and stay for the paperwork, which takes three hours and two shouting matches. When the children wake, the oldest asks whether you are their new owner. The guard captain answers before you can. "Nobody is," she says, and for the first time all day she sounds gentle.`,
            effects: { rep: { mhirsa: 3, blackvein: 2 }, unflag: 'last_dispatch.korrin_debt', log: 'Delivered three Mhirsa children to the Compact embassy for Korrin Vell.' },
          },
        },
        {
          text: "Hand them to Consilium child services. Safer for the dispatch.",
          then: {
            text: `Child services takes them with kindness and a great many forms. The children will be safe, documented, and raised as Consilium wards, which the Compact will regard as a second kidnapping. Korrin's reply is one line: *I said the embassy.* Your debt is paid, technically. You have a feeling she keeps a different kind of ledger.`,
            effects: { rep: { mhirsa: -1, blackvein: -3 }, unflag: 'last_dispatch.korrin_debt' },
          },
        },
        {
          text: '(Sapien) Have Tavi file them as courier passengers under Charter protection.',
          req: { species: 'sapien', crewNamed: 'Tavi Marsh' },
          then: {
            text: `Tavi reads Korrin's note, sighs, and produces a form that has not been used since the Slave Wars: *Passengers under courier protection, destination sovereign embassy, not subject to search.* It is entirely legal and almost entirely forgotten. The embassy takes the children without a single shout. "Don't make a speech about it," Tavi says. "Understood."`,
            effects: { rep: { mhirsa: 3, blackvein: 2, consilium: 1 }, unflag: 'last_dispatch.korrin_debt' },
          },
        },
      ],
    },
    {
      id: 'last_dispatch.last_mile',
      title: 'The Last Mile',
      text: `The core lanes are burning. Concordat raiders have slipped past the Quorum Line ahead of the main assault, and one of them, the *Unbowed*, is working over a Consilium hospital liner, the *Mercy of Tholai*, three thousand kilometres off your course. The liner's yard crew are fighting fires with handheld foam. Its captain is asking anyone at all for help.

You are one jump from the Assembly. Every scrap of hull you spend here is hull you will not have when whatever is waiting at the end of the road arrives.

Somebody aboard says, quietly, "We could just keep going." Nobody answers them.`,
      choices: [
        {
          text: 'Go to the Mercy of Tholai.',
          then: {
            text: `You come in hard on the raider's flank. The *Unbowed*'s captain swears on an open channel, decides a courier is a softer target than a liner, and turns to prove it.`,
            fight: { faction: 'concordat', template: 'gunship', name: 'Unbowed', strength: 1, surrender: true },
            win: {
              text: `The *Unbowed* breaks off, venting, and the *Mercy of Tholai*'s yard crew swarm over your hull before you've finished docking. They patch what they can and refuse payment. Their quartermaster opens the liner's stores to you instead. "Whatever you're carrying," she says, "carry it the rest of the way."`,
              effects: { hull: 6 },
              store: true,
            },
          },
        },
        {
          text: 'Keep going. The dispatch first.',
          then: {
            text: `You keep going. The liner's call follows you across the lanes, steady and polite and then not polite, and then it stops. You don't know why it stops. You will never know why. The Assembly's white hall rises ahead of you like a held breath, and the crew run repairs in silence.`,
            effects: { hull: 2, log: 'Passed the Mercy of Tholai without stopping.' },
          },
        },
        {
          text: '(Missiles) Hit the raider from range and keep moving.',
          req: { weaponFamily: 'missile', missiles: 2 },
          then: {
            text: `Two missiles, fired from the edge of range, without slowing. The first takes the *Unbowed*'s weapons; the second takes its nerve. It runs. The *Mercy of Tholai* flashes its running lights at you, three times, the old spacer's thanks. You don't stop to answer. You don't have to.`,
            effects: { missiles: -2, rep: { consilium: 1 } },
          },
        },
      ],
    },

    // ───────────── Finale: The Assembly ─────────────
    {
      id: 'last_dispatch.assembly',
      title: 'The Assembly',
      text: `The Assembly's great white hall sits at the heart of the core like a held breath. Every lane around it is burning or about to. Operation Sixth Lift has reached the Quorum Line, and the Line is holding, for now, the way a dam holds.

The session is still sitting. Of course it is. The Consilium has never once adjourned for a war.

The courier vault hums beside you, its seal whatever colour you left it. Thirty worlds are still on the Triage Roster, and three hundred and eighty thousand people are behind the Meren Gate. At the edge of your scope, one of the great ships is already turning to make sure you never land.

Every courier's proverb says the hardest part is the last mile. You are beginning to think the proverb was optimistic.`,
      choices: [
        {
          text: "It's already out. Now survive what comes for you.",
          req: { flag: 'last_dispatch.broadcast_concordat' },
          then: {
            text: `There is no delivering anything now; the Prefect's voice has been playing in every hall of the core for a day. What remains is the courier and the original, and the Consilium has decided neither will reach a Concordat relay. On your scope, the *Unanimous* is coming about. Admiral Osei hails you once. She does not ask you to stand down.`,
          },
        },
        {
          text: "Take it to Osei's closed session, as you agreed.",
          req: { flag: 'last_dispatch.osei', notFlag: 'last_dispatch.broadcast_concordat' },
          then: {
            text: `Osei's side door is in the Admiralty annex, two docks from the floor. A Board clerk is waiting there with a closed-session warrant and the face of a man who has not slept. "Admiral Osei is inside," he says. "The Board convenes in forty minutes." Then every alarm in the annex goes off at once, and the clerk looks past you, out of the window.`,
          },
        },
        {
          text: 'Read it into the open record. Seal intact, full session.',
          req: { notFlag: ['last_dispatch.listened', 'last_dispatch.broadcast_concordat'] },
          then: {
            text: `You file for the floor as courier of record. The Speaker's clerk checks the seal, finds it blue, and goes very pale. "Full session," he says, "in one hour. You'll be heard." Word gets out before he's left the room; on the public feeds, the galleries are already filling. And at the edge of the core, something enormous turns to stop you.`,
            effects: { flag: 'last_dispatch.publish' },
          },
        },
        {
          text: '(Seal broken) Read it into the record, and let the witnesses vouch for it.',
          req: { flag: ['last_dispatch.listened', 'last_dispatch.testimony'], notFlag: 'last_dispatch.broadcast_concordat' },
          then: {
            text: `The Speaker's clerk checks the seal, finds it amber, and starts to say *inadmissible*. Then you lay four hundred recorded voices from Meren's Rest on his desk beside it. He stops. "The Speaker will want to hear this," he says, and his voice cracks. "Stars help us. Full session, one hour." At the edge of the core, something enormous turns to stop you.`,
            effects: { flag: 'last_dispatch.publish' },
          },
        },
        {
          text: '(Seal broken) Read it into the record anyway, and take your chances.',
          req: { flag: 'last_dispatch.listened', notFlag: ['last_dispatch.testimony', 'last_dispatch.broadcast_concordat'] },
          then: {
            text: `The Speaker's clerk checks the seal, finds it amber, and says *inadmissible* before you have finished sitting down. You argue for an hour. In the end he grants you the floor on a technicality he invents on the spot, because the galleries are filling and he can hear them through the walls. At the edge of the core, something enormous turns to stop you.`,
            effects: { flag: 'last_dispatch.publish' },
          },
        },
        {
          text: 'Hand it to the duty clerk and walk away. Let the Consilium decide.',
          req: { notFlag: 'last_dispatch.broadcast_concordat' },
          then: {
            text: `Courier law is satisfied in four minutes: a signature, a stamp, a receipt. The duty clerk files the vault in a tray marked *Pending*. You are halfway back to the Wayfarer when the Quorum Line breaks, and the only ships between the *Throne of Ash* and that tray are a Consilium picket and you. You turn around.`,
            effects: { flag: 'last_dispatch.handed_over' },
          },
        },
      ],
    },
  ],
  endings: [
    {
      id: 'market_price',
      title: 'The Market Price',
      req: { flag: 'last_dispatch.sold_korrin' },
      tone: 'dark',
      text: [
        `Korrin Vell sold the Meren dispatch three times in one week: to the Concordat, to the Ninth Bureau, and, for a smaller sum and with real enjoyment, to the Choral Order. The Concordat broadcast it; the Bureau denied it; the Order set it to music. Nobody believed any of them, because by then it had passed through too many hands to be evidence of anything but price.`,
        `The thirty worlds left on the Triage Roster went dark on schedule over the following four years. The war went on. Tavi Marsh walked off the Wayfarer at the Lantern Market and was last seen boarding a refugee transport going the slow way home. Kiln stayed long enough to be paid, and then a little longer, and then left a note in Drevant that does not translate kindly.`,
        `You bought a house on a core world with a view of a working Gate. It is a very good view. Some evenings, when the Gate's light stutters, you find yourself counting: how many crossings, how many worlds, how many people. You were the courier of record. The record will show that the dispatch was never delivered.`,
      ],
    },
    {
      id: 'iron_broadcast',
      title: 'The Iron Broadcast',
      req: { flag: 'last_dispatch.broadcast_concordat' },
      tone: 'dark',
      meta: ['last_dispatch.iron_broadcast'],
      text: [
        `The *Unanimous* broke off with her guns silent and her captain alive, and the Quorum Line fell two days later. By then the Prefect's voice had played in every square of the core. The Periphery delegates walked out of the Assembly exactly as Calloway Fenn had predicted. Half the rim declared for the Concordat before the spring.`,
        `The war ended in a season. The Marshal-Tribunal sat in the Assembly's white hall, and Idris Vey read the dead of Meren's Rest into the record himself, name by name, over nine days. The thirty worlds still on the roster were evacuated by Concordat ships, at gunpoint where necessary. Conscription followed the evacuation like a shadow follows a hand.`,
        `They gave you a medal of black iron, heavy enough to hurt. Admiral Osei was tried by a Concordat court for defending the core and given twenty years; she asked for the coffee to be improved and was refused. The Wayfarer carries Tribunal mail now, and carries it well. You delivered the dispatch. It simply arrived somewhere other than the address written on it.`,
      ],
    },
    {
      id: 'open_record',
      title: 'The Open Record',
      req: { flag: 'last_dispatch.publish' },
      tone: 'triumph',
      meta: ['last_dispatch.open_record'],
      text: [
        `The *Throne of Ash* withdrew from the core with its iron scorched and its Marshal silent, and an hour later you walked onto the Assembly floor carrying the vault in both arms. The Speaker-Plenary read Prefect Johanna Sallow's testimony into the open record herself. When she reached the struck-through line on page four, the galleries stopped making any sound at all.`,
        `It hurt, exactly as everyone had promised. The Periphery delegates walked out for eleven days. The Admiralty Board resigned in a body. Admiral Osei testified for six hours and named herself first. The full Triage Roster was published, and the thirty worlds on it were evacuated in public, under the eyes of the whole Consilium. Not all of them made it. All of them were tried for.`,
        `The war did not end, but it changed shape. On the strength of having finally said the word *Brannoc* out loud, the Assembly offered the Concordat a ceasefire and a seat. Vey neither accepted nor refused, which from him was a kind of yes. Courier law was amended that year: a courier must now be told what they carry. Everyone calls it the Wayfarer Clause. You've stopped correcting them.`,
      ],
    },
    {
      id: 'quiet_vote',
      title: 'The Quiet Vote',
      req: { flag: 'last_dispatch.osei' },
      tone: 'bittersweet',
      text: [
        `You delivered the dispatch through a side door while the *Throne of Ash* burned on the Quorum Line, and Admiral Osei carried it into the Board's closed session herself. The vote was six to three. Nobody outside the room ever learned there had been a vote at all.`,
        `The thirty worlds were evacuated over two years, quietly and efficiently. People who never knew they had been struck off a list were lifted out of their homes by Consilium transports and told it was a routine relocation. The Consilium survived the war; a truce came within the year. The Meren dispatch was sealed in the Board's archive for a hundred years, its seal still blue.`,
        `Meren's Rest never had its reckoning. Its dead are a footnote in a file nobody will open in your lifetime. Twenty-nine of the thirty worlds got out. The thirtieth's Gate failed a week early, and nobody will ever know that either. Every year, on the anniversary of the vote, a cup of terrible coffee arrives at the Wayfarer's berth, with no note.`,
      ],
    },
    {
      id: 'delivered',
      title: 'Delivered',
      tone: 'bittersweet',
      text: [
        `The *Throne of Ash* fell back from the core, and when the lanes cleared you went back to the duty clerk's office, because a courier finishes the job. The vault was still in its tray. The clerk stamped your receipt a second time, out of sympathy, and the dispatch went to committee.`,
        `The Select Committee on Emergency Procedure reviewed the Triage Roster for seven months. Some of the thirty worlds were evacuated. Some were not. The committee's report was four hundred pages long and found that mistakes had been made. You read it twice. You still could not say which of them had been yours.`,
        `The Wayfarer went back to the rim circuit: census rolls, court summonses, a magistrate's second divorce. Every so often you pass the dead Meren Gate and dip your running lights, the old courier's salute for a delivery made. It was delivered. That was the job. You have stopped being sure that it was the whole job.`,
      ],
    },
  ],
};

export default campaign;
