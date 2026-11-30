import type { CampaignDef, ChoiceDef, EventDef } from '../../types';

// No Questions — the Shrike's campaign.
// Shared world with the_ledger and long_burn: Korrin Vell and her brother Emrys
// (Halcyon contract 0-4471), Chair Absalom Fenn's Larder (Ankarr's raid), the
// Halcyon Toll and the Tallyhouse (the Ark-Wing's handoff), Comptroller Imre
// Halcyon, Senior Auditor Ostrel Andrachen.

const SABE = { name: 'Sabe Kincaid', species: 'sapien', faction: 'blackvein' } as const;
const KORRIN = { name: 'Korrin Vell', species: 'vellisian', faction: 'blackvein' } as const;
const IMRE = { name: 'Comptroller Imre Halcyon', species: 'sapien', faction: 'verge' } as const;
const OSTREL = { name: 'Senior Auditor Ostrel Andrachen', species: 'sapien', faction: 'andrachen' } as const;

const CONTRACT = { 'no_questions.contracts': 1 };

// ───────────────────────────── sectors 1–3 ─────────────────────────────

const E1: EventDef[] = [
  {
    id: 'no_questions.card_game',
    title: 'The Card Game',
    speaker: SABE,
    text: `Waiting on the Chair of Chairs is a Vein tradition, like the drinks and the knives. You have been waiting at the Salt Exchange for three days. On the third night someone at the next table asks how Sabe Kincaid came to own a hunter-hull with a hardpoint too many, and the whole crew answers at once.

It was a game of Halfpenny Toll, everyone agrees: pay a coin to see each card, and whoever turns the Gate takes the pot. The pot was the *Shrike*. Its owner, Chair Isidore Brask, had just died owing everybody, and his executor wanted the ship gone.

That is where the agreement ends.`,
    choices: [
      {
        text: "Sabe's version.",
        then: {
          text: `"Gate and two Tolls," says Sabe, "clean as a scrubbed deck. Luck is a skill, Captain; I've been practising since I was nine." They tell it beautifully, with gestures, and it has improved since the last time. By the end the next table is buying, and Sabe has won another pot telling it.`,
          effects: { flag: 'no_questions.version_sabe', scrap: 15 },
        },
      },
      {
        text: "(Sarn) Hask-and-Mur's version.",
        req: { species: 'sarn', crewNamed: 'Hask' },
        then: {
          text: `"Sabe cheated," says Hask, the carapace. "Badly," adds Mur, from somewhere inside it, in a voice like a wet whistle. "The dealer saw. The dealer *helped*." "Why would the dealer help?" someone asks. "Nobody asked," says Hask. "No questions," says Mur, and the two of them make a clicking sound that might be laughter.`,
          effects: { flag: 'no_questions.version_hask' },
        },
      },
      {
        text: "(Ombrel) Gloam's version.",
        req: { species: 'ombrel', crewNamed: 'Gloam' },
        then: {
          text: `Gloam was under the table, out of phase, for the whole game. "Everyone was cheating," Gloam says softly. "The executor was trying to lose. The man on Sabe's left had six Gates up his sleeve. The dealer was dealing to Sabe — every card. Sabe was the only one at the table who thought they were winning." Sabe laughs too loudly. Gloam doesn't.`,
          effects: { flag: 'no_questions.version_gloam' },
        },
      },
    ],
  },
  {
    id: 'no_questions.korrins_offer',
    title: "Korrin's Offer",
    speaker: KORRIN,
    text: `The summons comes at last. The Chairs' table is on the Salt Exchange's top floor: seven seats of mismatched wood, six of them occupied by the most dangerous people in the Veins. The seventh has a coat still draped over it. Brask's.

Korrin Vell sits at the head, past sixty, Vellisian-tall, house tattoos half scraped away. A brass toll-token walks across her knuckles. "Five contracts," she says to Sabe. "No questions. Do them well and that coat goes in the bin and you take the chair. A Chair is never owned, sweetheart. That's the whole point of a Chair."

Sabe's hands are flat on the table, very still. You have never seen them want anything this much.`,
    choices: [
      {
        text: 'Nod to Sabe. Take it.',
        then: {
          text: `"Done," says Sabe, before you've finished nodding. Korrin smiles and the six Chairs applaud, politely, the way people applaud at a funeral they were looking forward to. Afterwards, in the corridor, Sabe grabs your arm and holds on for a moment without saying anything. Then they let go and swagger off as if it never happened.`,
          effects: { rep: { blackvein: 1 }, flag: 'no_questions.accepted' },
        },
      },
      {
        text: '(Sapien) Let Sabe haggle. A Chair should start as they mean to go on.',
        req: { species: 'sapien', crewNamed: 'Sabe' },
        then: {
          text: `"Five contracts," says Sabe, "and a running advance, because Chairs don't starve while they wait." The table goes quiet. Korrin laughs — a real one — and slides a credit chit across. "Brask never asked for an advance," she says. "Brask was an idiot." Two of the Chairs look at Sabe differently afterwards. Not kindly. Differently.`,
          effects: { scrap: 40, rep: { blackvein: 1 }, flag: ['no_questions.accepted', 'no_questions.haggled'] },
        },
      },
      {
        text: 'Ask what happened to the last person offered that chair.',
        then: {
          text: `"Brask?" Korrin considers it. "Brask wanted *my* chair, not his own. Different thing entirely. He died of ambition; it's very common in the Veins." The token pauses on her knuckle. "You aren't ambitious, are you, Captain? Good. Sabe can be ambitious for both of you." Sabe says yes before you can say anything at all.`,
          effects: { flag: ['no_questions.accepted', 'no_questions.wary'] },
        },
      },
      {
        text: "(Ombrel) Have Gloam watch Korrin's hands while she talks.",
        req: { species: 'ombrel', crewNamed: 'Gloam' },
        then: {
          text: `Gloam drifts behind the Chairs, unseen, and reports later in a whisper: the token is a Halcyon labour chit, old, the number worn nearly smooth — 0-4471. "She touches it when she lies," Gloam says. "And when she means something. It's hard to tell those apart, with her." Sabe has already said yes.`,
          effects: { flag: ['no_questions.accepted', 'no_questions.saw_token'] },
        },
      },
    ],
  },
  {
    id: 'no_questions.crates',
    title: 'Contract One: The Crates',
    speaker: SABE,
    text: `The first contract is thirty crates, sealed with Korrin's red wax, bound for a Rim clinic on the far side of the Halcyon tollway. Destination paid. Contents: *agricultural*. No questions.

The crates are heavier than agriculture. They are also, Hask reports, cold, and they tick very faintly, like something with a battery. Sabe walks around them twice and then sits on one, swinging their heels.

"Rule one of no questions," Sabe says. "You don't ask. Rule two: nobody said anything about *looking*."`,
    choices: [
      {
        text: 'Leave the seals alone. That is the job.',
        then: {
          text: `Sabe sighs theatrically and gets off the crate. "Professional," they say, like an accusation. The crates tick quietly in the hold all the way to the tollway. Nobody sleeps near them.`,
          effects: { flag: 'no_questions.no_peek' },
        },
      },
      {
        text: '(Ombrel) Have Gloam put a hand through the lid without breaking the wax.',
        req: { species: 'ombrel', crewNamed: 'Gloam' },
        then: {
          text: `Gloam's arm goes into the crate up to the elbow, the way a spoon goes into water. "Vials," Gloam says. "Cold. Radiation scrubbers — the expensive kind. And a battery pack keeping them cold." Medicine. The Verge doubled the tariff on rad-meds after the clinic's Gate started failing. Sabe grins. "Look at us," they say. "Heroes."`,
          effects: { flag: 'no_questions.knows_meds' },
        },
      },
      {
        text: 'Break one seal. Korrin can complain.',
        then: {
          text: `The wax cracks. Inside: radiation scrubbers, the expensive kind, packed in cold-gel. Medicine for a clinic whose Gate is failing. Sabe whistles. Somewhere, you suspect, Korrin knows a seal is broken; she'll know which one by morning. A Vein courier passes you two beacons later and tuts.`,
          effects: { flag: 'no_questions.knows_meds', rep: { blackvein: -1 } },
        },
      },
    ],
  },
  {
    id: 'no_questions.customs',
    title: 'Customs',
    text: `The Halcyon tollway's customs cutter is waiting at the exit beacon with its inspection lights on: a Verge *Surety*-class, polite and well armed, already hailing.

"Cargo inspection, hunter-hull *Shrike*. Please hold position and open your hold. Manifest discrepancies will be assessed at the standard rate." The inspector is a tired Argonite with a voice like a filing cabinet. Behind him, his scanner has already found thirty crates whose weight does not match the word *agricultural*.

Sabe mutes the channel. "Options," they say. "I lie. We pay. We shoot. Or we do something clever, and I'd like it to be clever."`,
    choices: [
      {
        text: '(Sapien) Let Sabe talk.',
        req: { species: 'sapien', crewNamed: 'Sabe' },
        random: [
          {
            weight: 2,
            text: `Sabe unmutes and becomes, instantly, a harassed agricultural broker whose seed-stock is dying in this very hold, inspector, and whose children will starve. The Argonite listens to all of it. "Proceed," he says at last, in the tone of a man who does not want to hear any more about seed-stock. The crates reach the clinic that night.`,
            effects: { counter: CONTRACT, rep: { blackvein: 1 } },
            next: 'no_questions.delivery',
          },
          {
            weight: 1,
            text: `Sabe is magnificent. The inspector is unmoved. "Your seed-stock," he says, "is ticking." His guns come round. Sabe looks genuinely wounded, as if the performance deserved better. "Philistine," they mutter, and reach for the weapons board themselves.`,
            fight: { faction: 'verge', template: 'fighter', strength: 0, name: 'Surety', surrender: true },
            win: { text: `The Surety limps off to report you to someone who will file it under *pending*. The crates are intact and still ticking. Sabe pats the nearest one like a nervous dog.`, effects: { counter: CONTRACT }, next: 'no_questions.delivery' },
            surrender: { text: `The inspector surrenders and, after a pause, waves you through with exaggerated care, as though the *Shrike* might go off. The crates reach the clinic that night. Sabe insists the performance won on points.`, effects: { counter: CONTRACT }, next: 'no_questions.delivery' },
          },
        ],
      },
      {
        text: '(False Transponder) Flip the ident to a Verge medical courier.',
        req: { augment: 'false_transponder' },
        then: {
          text: `The transponder purrs. On the inspector's screen, the *Shrike* becomes the *Mercy of Ledgers*, Verge medical service, priority routing. "Ah," says the Argonite. "Apologies, courier. Proceed." He even clears the lane ahead. Sabe kisses the transponder housing, which is unhygienic and sincere.`,
          effects: { counter: CONTRACT },
          next: 'no_questions.delivery',
        },
      },
      {
        text: 'Pay the "standard rate."',
        req: { scrap: 40 },
        then: {
          text: `The standard rate, it turns out, is negotiable in one direction. Forty scrap later the inspector discovers that the crates are, on closer inspection, agricultural. "Have a profitable transit," he says. He means it. That's the Verge for you.`,
          effects: { scrap: -40, counter: CONTRACT, rep: { verge: 1 } },
          next: 'no_questions.delivery',
        },
      },
      {
        text: '(Sarn) Let Hask-and-Mur explain the situation to the inspector.',
        req: { species: 'sarn', crewNamed: 'Hask' },
        then: {
          text: `Hask leans into the camera until the carapace fills the inspector's screen. Mur says, from inside, in its wet whistle, "We have been eating very well lately." There is a long pause. "Manifest... accepted," says the Argonite, who has heard about Sarn. The crates reach the clinic that night.`,
          effects: { counter: CONTRACT, rep: { verge: -1 } },
          next: 'no_questions.delivery',
        },
      },
      {
        text: 'Shoot first. Customs cutters are made of paperwork.',
        then: {
          fight: { faction: 'verge', template: 'fighter', strength: 0, name: 'Surety', surrender: true },
          win: { text: `The Surety is made of slightly more than paperwork, but not much. The crates are intact. Somewhere on the Exchequer a clerk opens a new file with your hull number on it, and Sabe is delighted.`, effects: { counter: CONTRACT, rep: { verge: -1 } }, next: 'no_questions.delivery' },
          surrender: { text: `The inspector surrenders with a sigh and stamps your manifest himself. "Agricultural," he says, with the deep weariness of a man who has seen everything. The crates reach the clinic that night, still ticking.`, effects: { counter: CONTRACT }, next: 'no_questions.delivery' },
        },
      },
    ],
  },
  {
    id: 'no_questions.delivery',
    title: 'The Clinic',
    speaker: SABE,
    text: `The clinic is a converted ore-barge in orbit around a moon with a failing Gate. The doctor who meets you at the airlock is a Halene so thin she seems to be made of light and worry. Behind her, a corridor of cots; most of the patients have the grey blotching of Gate-bleed.

She has Korrin's price ready, in a bag. It isn't enough. "We sold the spare oxygen scrubbers," she says. "We can pay the rest next quarter, if there's a next quarter. Please tell the Chair."

Korrin's terms were clear: full price, no questions. Sabe looks at the bag, then at the cots, then at you.`,
    choices: [
      {
        text: 'Take what she has. Tell Korrin the rest is coming.',
        then: {
          text: `Sabe takes the bag. "Next quarter," they tell the doctor, and you both know Korrin will charge interest. On the way out a child on one of the cots waves at Hask-and-Mur. Hask waves back with one enormous claw. Mur, inside, is quiet for the rest of the day.`,
          effects: { scrap: 20, flag: 'no_questions.clinic_debt' },
        },
      },
      {
        text: 'Collect in full. Their scrubbers can go too.',
        then: {
          text: `It takes an hour to strip the scrubbers. The doctor helps; she knows how they come apart. Korrin is paid in full and on time. "That," she says on the comm afterwards, "is what a Chair looks like." Sabe doesn't answer her. Gloam doesn't come out of the hull for two days.`,
          effects: { scrap: 45, rep: { blackvein: 2 }, flag: 'no_questions.stripped_clinic' },
        },
      },
      {
        text: "(Sapien) Sabe makes up the difference from their own pocket.",
        req: { species: 'sapien', crewNamed: 'Sabe' },
        then: {
          text: `Sabe counts out their own scrap without being asked, very fast, the way people do things they'll talk themselves out of if they slow down. "Don't tell Korrin," they say. "Don't tell *anyone*. Bad for the image." The doctor kisses them on both cheeks. Sabe is insufferable for a week.`,
          effects: { scrap: -25, rep: { blackvein: 1 }, flag: 'no_questions.paid_clinic' },
        },
      },
    ],
  },
  {
    id: 'no_questions.checkpoint',
    title: 'Compact Checkpoint',
    speaker: { name: 'Checkpoint Warden Kessa Durr-Ahn', species: 'mhirsa', faction: 'mhirsa' },
    text: `The Mhirsa Marches are new: new stations, new beacons, a checkpoint at every jump with Mhirsa in fresh grey armour. The Compact does not like Black Vein ships. It particularly does not like Black Vein ships with too many guns.

"State your business in the Marches," says the checkpoint warden, a broad Mhirsa with a scar where one ear used to be. "Be aware a Yokebreaker squadron is active in this sector. If you are carrying for a Chair, now would be a good time to say so. Later will not be a good time."

Sabe mutes the channel. "She means the Larder," they say. "She's warning us. That's — almost nice?"`,
    choices: [
      {
        text: '(False Transponder) Become an ice-hauler. Ice-haulers are boring.',
        req: { augment: 'false_transponder' },
        then: {
          text: `The *Shrike* becomes the *Patient Thaw*, ice-hauler, registered to a Commune nobody has heard of. The warden looks at your guns, then at your ident, then at your guns. "Ice is dangerous," she says flatly. "Proceed." She knows. She lets you go anyway. You wonder why for the rest of the jump.`,
        },
      },
      {
        text: 'Tell the truth. We carry for a Chair.',
        then: {
          text: `"Then I'll tell you once," says the warden. "Chair Fenn's Larder is a cold-store for people who keep children in cages. If you're there when the Yokebreakers come, you're one of those people." She waves you through. Behind you, the checkpoint's guns track the *Shrike* all the way out of range.`,
          effects: { flag: 'no_questions.warned_larder', rep: { mhirsa: 1 } },
        },
      },
      {
        text: 'Gun the engines. The Compact can chase us.',
        then: {
          text: `The Compact can, it turns out, chase you. A picket cutter peels off the checkpoint, already armed. "Told you," says the warden over the open channel, sounding less angry than tired. "Later is not a good time."`,
          effects: { rep: { mhirsa: -1 } },
          fight: { faction: 'mhirsa', template: 'fighter', strength: 0, name: 'Chainsplitter', surrender: true, flee: true },
        },
      },
    ],
  },
  {
    id: 'no_questions.the_larder',
    title: 'Contract Two: The Larder',
    text: `Contract two: protect Chair Absalom Fenn's safehouse, a cold-store on a frozen moonlet in the Marches. Fenn calls it the Larder. Keep the lights on for a week. No questions.

On the fourth day a Mhirsa raider drops out of a jump on the Larder's far side: an old boarding hull with a Transpad and a long scar of welds, transponder reading *YOKE-BREAKER*. Its guns aren't hot yet. Its captain hails, and a gravelly Mhirsa voice comes on the open channel.

"This is Ankarr, Yokebreaker Squadron. Here's a number. Forty-one. That's how many children are on the station this Larder feeds. You can be standing in front of it when we come in, or you can be somewhere else."

Sabe's hand is on the channel key. They don't press it.`,
    choices: [
      {
        text: 'We were hired to hold it. Hold it.',
        then: {
          text: `"Sabe Kincaid," says Sabe, finally. "I own this ship. We were told it was a cold-store." "It is a cold-store," says Ankarr, and the Yoke-Breaker's guns come up.`,
          effects: { rep: { mhirsa: -4 }, flag: 'no_questions.defended_larder' },
          fight: { faction: 'mhirsa', template: 'boarder', strength: 1, name: 'Yoke-Breaker', surrender: true, flee: true },
          win: { text: `The Yoke-Breaker breaks off, venting, and jumps. Fenn sends a case of something expensive and a note that says *good dogs*. Sabe drops the note out of the airlock.`, effects: { counter: CONTRACT, loot: 'mid' } },
          fled: { text: `The Yoke-Breaker pulls out to lick its wounds. The Larder holds for the rest of the week. Fenn's thanks arrive on a gilt card. Sabe drops it out of the airlock.`, effects: { counter: CONTRACT, loot: 'low' } },
          surrender: { text: `The Mhirsa offer terms — Ankarr's voice is flat with fury — and withdraw. The Larder holds. Ankarr's last words on the channel are your hull number, read aloud slowly, so you know she has it.`, effects: { counter: CONTRACT, loot: 'mid' } },
        },
      },
      {
        text: '(Ombrel) Have Gloam phase into the Larder and look in the crates.',
        req: { species: 'ombrel', crewNamed: 'Gloam' },
        then: {
          text: `Gloam comes back through the hull grey as ash. "Formula," Gloam says. "Infant formula. Sedatives, the gentle kind. Tiny boots." A pause. "There's a duty roster for a station called Nine-Below. Nursery staff. Boiler hands." Sabe stares at the channel key for a long moment. "Fenn said cold-store," they say. "It *is* a cold-store," says Gloam.`,
          effects: { flag: 'no_questions.saw_larder' },
          choices: [
            {
              text: 'Hail Ankarr. Tell her we are leaving.',
              then: {
                text: `"Sabe Kincaid," says Sabe. "I own this ship. We were told it was a cold-store." "It is a cold-store," says Ankarr. Sabe closes the channel and says *no questions, my arse* to nobody, and the *Shrike* jumps. Behind you, the Larder's lights go out one by one.`,
                effects: { rep: { mhirsa: 2, blackvein: -1 }, flag: 'no_questions.left_larder', meta: 'no_questions.spared_larder' },
              },
            },
            {
              text: 'Hold it anyway. A contract is a contract.',
              then: {
                text: `Sabe opens the channel and says, "We hold." Their voice cracks on the second word. Ankarr doesn't bother answering. The Yoke-Breaker's guns come up.`,
                effects: { rep: { mhirsa: -4 }, flag: 'no_questions.defended_larder' },
                fight: { faction: 'mhirsa', template: 'boarder', strength: 1, name: 'Yoke-Breaker', surrender: true, flee: true },
                win: { text: `The Yoke-Breaker breaks off and jumps. The Larder holds. Gloam doesn't speak to anyone for the rest of the sector.`, effects: { counter: CONTRACT, loot: 'mid' } },
                fled: { text: `The Yoke-Breaker pulls out, and Ankarr reads your hull number aloud on the open channel as it goes, slowly, so you know she has it. The Larder holds. Gloam doesn't speak to anyone for the rest of the sector.`, effects: { counter: CONTRACT, loot: 'low' } },
              },
            },
          ],
        },
      },
      {
        text: "Turn the guns on Fenn's guards. Help the Mhirsa in.",
        then: {
          text: `"Ankarr," says Sabe. "Sabe Kincaid. I own this ship, and I'd like to be somewhere else, and I'd like to be useful while I'm there." The *Shrike* turns its guns on the Larder's own defences. Ankarr's laugh comes over the channel like a rockslide. Fenn's guards last about four minutes.`,
          effects: { rep: { mhirsa: 3, blackvein: -3 }, flag: ['no_questions.left_larder', 'no_questions.helped_ankarr'], loot: 'mid', meta: 'no_questions.spared_larder' },
        },
      },
      {
        text: "Something about that Mhirsa voice is familiar. Hail her by name.",
        req: { meta: 'the_ledger.met_shrike' },
        then: {
          text: `"Ankarr," you say, though you've never met her. There's a pause on the channel, the long kind. "Do I know you, Captain?" "No," you say. "But I think you were right." The *Shrike* jumps without firing. Sabe asks what that was about. You don't know how to explain it, so you don't.`,
          effects: { rep: { mhirsa: 2, blackvein: -1 }, flag: 'no_questions.left_larder' },
        },
      },
      {
        text: 'Leave. Quietly. No speeches.',
        then: {
          text: `The *Shrike* jumps without a word on any channel. Fenn will call it desertion. Korrin will call it something else, later, in a tone you won't like. Sabe sits in the galley turning a cup round and round and doesn't drink from it.`,
          effects: { rep: { blackvein: -1, mhirsa: 1 }, flag: 'no_questions.left_larder' },
        },
      },
    ],
  },
];

// ───────────────────────────── sectors 4–6 ─────────────────────────────

const NELL = { name: 'Nell Arrowsmith', species: 'sapien', faction: 'drift' } as const;

const SLAVER_CHOICES: ChoiceDef[] = [
  {
    text: 'Report it to Korrin. Let the Chair of Chairs deal with her own.',
    then: {
      text: `"Thank you, sweetheart," says Korrin, and that is all. At the next beacon the Grinning Debt drops out of the convoy. Two days later its crew are found in vacuum, neatly, and Korrin says its cargo was "returned to a Compact checkpoint." She counts it as a contract. A month later you see the Debt flying under a new name. Its life support is running high. It might be nothing.`,
      effects: { counter: CONTRACT, rep: { mhirsa: 1 }, flag: 'no_questions.reported_slavers' },
    },
  },
  {
    text: 'Break formation and hunt the Grinning Debt ourselves.',
    then: {
      text: `"Contract's off," Sabe says on the convoy channel, and it costs them; you can hear it. The Grinning Debt's escort turns to meet you.`,
      effects: { rep: { blackvein: -3, mhirsa: 3 }, flag: 'no_questions.hunted_slavers' },
      fight: { faction: 'blackvein', template: 'gunship', strength: 1, name: 'Grinning Debt', surrender: true },
      win: { next: 'no_questions.freed' },
      surrender: { text: `The Debt's captain surrenders his ship and, in a voice full of injured dignity, his cargo. "They're *contracted*," he keeps saying, as if the word were a shield. Hask-and-Mur escort him to a lifeboat. Mur is not gentle about it.`, next: 'no_questions.freed' },
    },
  },
  {
    text: '(Transpad) Board the Debt and secure the hold before anyone can vent it.',
    req: { system: 'teleporter' },
    then: {
      text: `Hask-and-Mur land in the Grinning Debt's hold between the cargo rails. Mur feeds. The chains come off. By the time the Debt's crew think to reach for the vent controls, there is a Sarn standing on them. The escort fights anyway, half-heartedly.`,
      effects: { rep: { blackvein: -3, mhirsa: 3 }, flag: 'no_questions.hunted_slavers', hurtCrew: 10 },
      fight: { faction: 'blackvein', template: 'fighter', strength: 0, name: 'Grinning Debt', surrender: true },
      win: { next: 'no_questions.freed' },
      surrender: { next: 'no_questions.freed' },
    },
  },
  {
    text: 'No questions. Fly the escort.',
    then: {
      text: `The convoy reaches the Shadow Exchange on time. The Grinning Debt docks at a private berth and its hold doors close behind a screen. Korrin's fee arrives within the hour, with a note: *Professional.* Sabe reads the note four times.`,
      effects: { counter: CONTRACT, rep: { blackvein: 1, mhirsa: -3 }, flag: 'no_questions.ignored_slavers' },
      next: 'no_questions.escort_done',
    },
  },
];

const E2: EventDef[] = [
  {
    id: 'no_questions.empty_chair',
    title: 'The Empty Chair',
    speaker: { name: 'Chair Mabli Orr', species: 'sapien', faction: 'blackvein' },
    text: `Chair Mabli Orr is eighty, Sapien, and has been a Chair longer than Korrin. She meets you in a noodle bar at the bottom of the Veins and eats with the concentration of someone who was hungry for most of her youth.

"Your card game," she says to you, not to Sabe. "The dealer. Tall Ombrel, gold ring on the left thumb? Korrin's. Twenty years now." She slurps. "You didn't win that ship. You were *given* it. Brask's old crews answer to whoever sits in his chair, and Korrin wants someone in it who owes her everything. She's been feeding you good jobs for two years. Did you never wonder why?"

Sabe is at the counter ordering more noodles, out of earshot. For now.`,
    choices: [
      {
        text: 'Tell Sabe. They deserve to know.',
        then: {
          text: `Sabe laughs. Then they stop. "Two years," they say. "Every run. Every good job. She was *feeding* us." They go out on the dock and stand there a long time with their hands in their pockets. When they come back they say, "Fine. She wants a grateful Chair. Let's see how grateful I am." It's the first time you've heard them sound like a Chair.`,
          effects: { flag: 'no_questions.knows_rigged' },
        },
      },
      {
        text: "Keep it from Sabe. They want this too much.",
        then: {
          text: `Mabli watches you decide and shrugs. "Your funeral," she says. "Or theirs. Usually both, in the Veins." Sabe comes back with three bowls and an extra dumpling for Gloam, chattering about the chair — what they'll change, who they'll fire. You eat your noodles. They taste of nothing.`,
          effects: { flag: 'no_questions.hid_rigged' },
        },
      },
      {
        text: 'Gloam was under that table. Ask Gloam.',
        req: { flag: 'no_questions.version_gloam', species: 'ombrel', crewNamed: 'Gloam' },
        then: {
          text: `Gloam, who was under the table, says nothing at all, very loudly. Sabe sees your faces when they come back with the noodles and puts the bowls down slowly. "Gloam told it the true way," they say. "Didn't they." Nobody answers. Sabe sits. "Right," they say. "Right." And then, quieter: "Thanks for not letting me find out from her."`,
          effects: { flag: 'no_questions.knows_rigged' },
        },
      },
      {
        text: 'Ask Mabli what she wants for telling you.',
        then: {
          text: `"Fenn's slavers gone," she says, without hesitating. "I've opposed them in that room for twelve years and Korrin's never quite moved. Your next contract's an escort. One of the ships is the Grinning Debt. Look at its life support." She pays for your noodles. "Chairs pay," she says. "Get used to it."`,
          effects: { flag: 'no_questions.mabli_tip' },
        },
      },
    ],
  },
  {
    id: 'no_questions.the_slavers',
    title: 'Contract Three: The Escort',
    text: `Contract three is an escort: four freighters out of the Salt Exchange, bound for the Shadow Exchange under Korrin's seal. Easy money.

The third freighter is the *Grinning Debt*, one of Fenn's. It masses wrong — too heavy for its declared machine parts, too warm. Its life support is running at forty times what a crew of six needs.

Sabe stares at the readout for a long time. The Chairs publicly disavow slaving. Two of them do it anyway. Korrin is said to hate it, because slavers bring Mhirsa hunter-fleets down on everyone. "*Said* to," says Sabe. "Said."`,
    choices: [
      ...SLAVER_CHOICES,
      {
        text: "(Ombrel) Send Gloam into the Debt's hold to be sure.",
        req: { species: 'ombrel', crewNamed: 'Gloam' },
        then: {
          text: `Gloam is gone eleven minutes and comes back shaking. "Forty-two," Gloam says. "Mhirsa, Sapien, a Drevant family. Chained by the ankle to the cargo rail. There's a child." A long pause. "I was in a hold like that once. Before Sabe. I don't talk about it." Gloam looks at you. Everyone looks at you.`,
          effects: { flag: 'no_questions.gloam_saw' },
          choices: SLAVER_CHOICES,
        },
      },
    ],
  },
  {
    id: 'no_questions.freed',
    title: 'The Hold of the Grinning Debt',
    text: `Forty-two people come out of the Debt's hold blinking at the light. They were bought from a Rim colony whose Gate went dark; the colony sold them to pay for the last evacuation ship, which never came. Most of them want a Compact checkpoint. Several want to see the Debt's crew go out an airlock.

One, a Mhirsa woman with a broken chain still riveted to one ankle, wants a gun. "Yaska," she says. "Don't ask where from. You lot don't ask anything, I hear." Hask-and-Mur look at her ankle. Mur makes a low, approving whistle.`,
    choices: [
      {
        text: 'Give Yaska a gun and a bunk.',
        then: {
          text: `Yaska takes the gun, checks it, and sleeps for nineteen hours. When she wakes she eats everything in the galley and asks who you're fighting next. The others go to a Compact checkpoint on a towed lifeboat; the Mhirsa there salute the *Shrike* as it passes, which has never happened to a Black Vein ship in living memory.`,
          effects: { crew: { species: 'mhirsa', name: 'Yaska' }, flag: 'no_questions.yaska', rep: { mhirsa: 1 }, loot: 'mid' },
        },
      },
      {
        text: "Take them all to the checkpoint. Yaska too.",
        then: {
          text: `Yaska argues and then, surprisingly, doesn't. "Fine," she says. "But I remember this ship." At the checkpoint the Mhirsa take them in with blankets and a doctor and absolutely no questions about why a Black Vein hunter is delivering freed captives. Korrin's silence on the comm, that night, is very loud.`,
          effects: { rep: { mhirsa: 2 }, loot: 'mid', meta: 'no_questions.freed_debt' },
        },
      },
    ],
  },
  {
    id: 'no_questions.escort_done',
    title: 'Paid in Full',
    text: `The fee is generous. Korrin is always generous when she's pleased. Sabe transfers it to the ship's account without looking at the number and goes to bed early.

Somewhere at a private berth in the Shadow Exchange, forty-two people are being processed into contracts. You know, roughly, how that goes: a stamp on a blue sheet, a number on a brass chit, and the arithmetic of food and air.`,
    choices: [
      {
        text: 'Gloam is waiting by the airlock.',
        req: { species: 'ombrel', crewNamed: 'Gloam' },
        then: {
          text: `Gloam has a bag. "I was in a hold like that once," Gloam says. "Before Sabe found me. I said I'd never be on the other side of the door." Gloam steps half out of phase, already fading. "Tell Sabe it isn't their fault. Tell them it is, a little." Then the airlock is just an airlock, and the *Shrike* has one fewer shadow.`,
          effects: { loseCrewNamed: 'Gloam', flag: 'no_questions.gloam_left', log: 'Gloam left the Shrike after the escort.' },
        },
      },
      {
        text: 'Collect the fee and move on.',
        req: { not: { crewNamed: 'Gloam' } },
        then: {
          text: `The fee buys fuel, missiles, and a very good bottle that nobody opens. Hask-and-Mur spend the evening arguing in two voices about something they won't share with the rest of the crew.`,
          effects: { scrap: 20 },
        },
      },
    ],
  },
  {
    id: 'no_questions.the_registry',
    title: 'Counting Guns',
    text: `Korrin's errand at Halcyon is simple: count the Exchequer's guns. "Every one, sweetheart. And the drones. And the Comptroller's habits, if you can get them." She doesn't say why. She doesn't need to.

The Exchequer is a toll station with engines: a gold fortress parked across the mouth of the last working Gate in the outer Spiral. Beside it floats a smaller annex, windowless and cold, where the Verge keeps the Halcyon labour registry — every contract ever signed at this Gate.

Gloam is looking at the annex the way a cat looks at a closed door.`,
    choices: [
      {
        text: '(Ombrel) Let Gloam go and look at the registry.',
        req: { species: 'ombrel', crewNamed: 'Gloam' },
        then: {
          text: `Gloam is gone an hour and comes back with a crumpled printout. "Everyone on the Tallyhouse," Gloam says. "Every contract number. I can find them again." Then, slower: "There's a file flagged eleven times. Inquiries, declined. Signed *K. Vell*. Contract 0-4471. *VELL, EMRYS. Resold to Halloway & Daughters, Shadow Exchange. Year three.*" Sabe goes very quiet. That's the number on Korrin's token.`,
          effects: { flag: ['no_questions.registry', 'no_questions.emrys_trail'], log: "Found Emrys Vell's contract trail in the Halcyon registry." },
        },
      },
      {
        text: '(Sensors) Sit at long range and count everything.',
        req: { system: 'sensors' },
        then: {
          text: `Six hours of passive scanning. Twenty-two gun emplacements, four drone bays, a shield array that cycles every nine seconds with a half-second gap. And one habit: the Comptroller's personal shuttle leaves the Exchequer at the same minute every day for the Tallyhouse chapel. Sabe writes it all down and doesn't enjoy it.`,
          effects: { flag: 'no_questions.counted_guns' },
        },
      },
      {
        text: 'Count from a safe distance. Do the job.',
        then: {
          text: `You count what you can see: a lot. Enough guns to make the number frightening and approximate. Korrin will want better. Korrin always wants better. On the Tallyhouse, a shift change sends hundreds of tiny suited figures crawling over the Gate's anchor rings like frost.`,
        },
      },
    ],
  },
  {
    id: 'no_questions.halcyon_toll',
    title: 'The Halcyon Toll',
    text: `Around Halcyon Gate's anchor rings turns the Tallyhouse, where people who couldn't pay in scrap pay in years. They scrape gate-rime off Vyrnari metal in shifts, wearing brass chits with their contract numbers.

An Argonite in a scraper's harness drifts up to the *Shrike*'s hull on a tether and taps on the airlock. "Seventy-Four," they say, which is their number and their name. "Thirty-one of us want out. You've got a hold. But every port with a Gate has a Verge registry, and our contracts follow us through every Gate there is."

Across the system, at the cold moon called Halcyon's Widow, a Drift Commune outrider has been sitting for two days, refusing to pay. Drift arks don't use Gates.`,
    choices: [
      {
        text: 'Take all thirty-one to the outrider. No charge.',
        then: {
          text: `It takes two hours to load thirty-one people into a hold built for crates. You're nine minutes out from Halcyon's Widow when the Exchequer notices. It doesn't come itself. It sends a collector.`,
          effects: { rep: { verge: -3, drift: 2 }, flag: 'no_questions.took_workers' },
          fight: { faction: 'verge', template: 'cruiser', strength: 2, name: "Exchequer's Hand" },
          win: { text: `The Exchequer's Hand drifts, venting gold-flecked atmosphere. Thirty-one people in your hold cheer so loudly you feel it through the deck.`, effects: { loot: 'high' }, next: 'no_questions.handoff' },
          fled: { text: `You run for the Widow with the collector on your tail and make it with your shields in tatters. In the hold, thirty-one people have braced against the crates the whole way, holding hands, saying nothing. Seventy-Four is counting them.`, effects: { hull: -5 }, next: 'no_questions.handoff' },
        },
      },
      {
        text: "Take them — for a fee out of their first year's wages.",
        then: {
          text: `Seventy-Four looks at Sabe for a long time. "A contract," they say. "To get out of a contract." "A short one," says Sabe. "Generous terms." It takes two hours to load them. You're nine minutes from the Widow when the Exchequer sends a collector.`,
          effects: { rep: { verge: -3, drift: 1 }, flag: ['no_questions.took_workers', 'no_questions.charged_workers'] },
          fight: { faction: 'verge', template: 'cruiser', strength: 2, name: "Exchequer's Hand" },
          win: { text: `The collector breaks off, burning. Thirty-one people in your hold don't cheer. They're doing arithmetic, the way you do when you've spent years being charged for air. Seventy-Four does it fastest, and looks at Sabe, and says nothing.`, effects: { loot: 'high' }, next: 'no_questions.handoff' },
          fled: { text: `You outrun the collector by a hair and limp into the Widow's shadow. In the hold, thirty-one people are already arguing in low voices about what a year's wages is worth on an ark that doesn't use money much.`, effects: { hull: -5 }, next: 'no_questions.handoff' },
        },
      },
      {
        text: "(Ombrel) Have Gloam wipe their contracts from the registry first.",
        req: { flag: 'no_questions.registry', species: 'ombrel', crewNamed: 'Gloam' },
        then: {
          text: `Gloam goes back into the annex with thirty-one contract numbers and comes out with none. On paper, the people in your hold no longer exist; nobody owes anything. The Exchequer notices the missing money before it notices the missing people. It sends a collector anyway — Comptroller Halcyon is never wrong about a number.`,
          effects: { rep: { verge: -4, drift: 3 }, flag: ['no_questions.took_workers', 'no_questions.wiped_contracts'] },
          fight: { faction: 'verge', template: 'cruiser', strength: 2, name: "Exchequer's Hand" },
          win: { text: `The Exchequer's Hand drifts, venting. The people in your hold are free in fact and on paper, which in the Verge are two very different things.`, effects: { loot: 'high' }, next: 'no_questions.handoff' },
          fled: { text: `You outrun the collector into the Widow's shadow, shields in tatters. In the hold, thirty-one people who no longer exist on paper are laughing, nervously, the way people laugh at a funeral that turned out to be someone else's.`, effects: { hull: -5 }, next: 'no_questions.handoff' },
        },
      },
      {
        text: '(False Transponder) Become a Verge labour tender and walk them out the front door.',
        req: { augment: 'false_transponder' },
        random: [
          {
            text: `The *Shrike* becomes the *Net Thirty*, labour transfer, Halcyon Tallyhouse. You load thirty-one people under the Verge's own floodlights and fly away at the posted speed limit. Nobody stops you. Sabe has to lie down afterwards.`,
            effects: { rep: { verge: -2, drift: 2 }, flag: 'no_questions.took_workers' },
            next: 'no_questions.handoff',
          },
          {
            text: `The transponder holds for six minutes. Then a collector's sensor officer does arithmetic on your mass and doesn't like it.`,
            effects: { rep: { verge: -3, drift: 2 }, flag: 'no_questions.took_workers' },
            fight: { faction: 'verge', template: 'cruiser', strength: 2, name: "Exchequer's Hand" },
            win: { effects: { loot: 'high' }, next: 'no_questions.handoff' },
            fled: { effects: { hull: -5 }, next: 'no_questions.handoff' },
          },
        ],
      },
      {
        text: "Refuse. We're here to count guns.",
        then: {
          text: `Seventy-Four nods as if they expected nothing else, and drifts back toward the Tallyhouse on their tether. Sabe watches them go. "We're not a charity," Sabe says, to nobody, three times over the next hour. Hask agrees. Mur does not.`,
          effects: { flag: 'no_questions.refused_workers' },
        },
      },
    ],
  },
  {
    id: 'no_questions.handoff',
    title: "Halcyon's Widow",
    speaker: NELL,
    text: `The outrider is called *Ark-Wing*, and its pilot is a young Sapien who tells you within thirty seconds that she has never set foot on a planet and doesn't intend to start. "Nell Arrowsmith, Hearth of Small Hours," she says. "We don't pay tolls. Not to the Verge, and not to you."

"I wasn't going to charge *you*," says Sabe.

Thirty-one people cross the gap between the ships in suits borrowed from both crews. The Ark-Wing's Drevant engineer counts them aboard by touch. The Hearth's long burn won't pass a working Gate for a hundred years. No contract can follow them there.`,
    choices: [
      {
        text: 'Remind Nell they owe the Shrike their first year.',
        req: { flag: 'no_questions.charged_workers' },
        then: {
          text: `"Then you're a toll," Nell says. "Just a smaller one." She takes them anyway. Seventy-Four pays first, in full, from a pouch of rime-scrapings, and doesn't look at Sabe. The *Shrike* is richer. It doesn't feel richer.`,
          effects: { scrap: 45, meta: 'no_questions.toll_run' },
        },
      },
      {
        text: 'Wish them a long burn.',
        req: { notFlag: 'no_questions.charged_workers' },
        then: {
          text: `One of the thirty-one doesn't cross. "Somebody should fly with you," Seventy-Four tells Sabe, "or you'll start charging." They need no air, which in the *Shrike*'s oxygen budget makes them practically free. Nell salutes from her airlock, a two-fingered Commune thing. "Long burn, Black Vein," she says. "Don't get famous."`,
          effects: { crew: { species: 'argonite', name: 'Seventy-Four' }, flag: 'no_questions.seventy_four', meta: 'no_questions.toll_run' },
        },
      },
      {
        text: 'Ask Nell what the Communes will do about Halcyon.',
        req: { notFlag: 'no_questions.charged_workers' },
        then: {
          text: `"The Verge wants to toll the arks now," Nell says. "Years of labour for the Hearth to cross Halcyon's system. So we're refusing. All of us, together, first time ever." She grins. "It's going to be a disaster. Want to watch?" Seventy-Four stays aboard the *Shrike* — "somebody should keep you honest" — and Nell gives Sabe a Commune beacon-code, just in case.`,
          effects: { crew: { species: 'argonite', name: 'Seventy-Four' }, flag: ['no_questions.seventy_four', 'no_questions.met_nell'], rep: { drift: 2 }, meta: 'no_questions.toll_run' },
        },
      },
    ],
  },
  {
    id: 'no_questions.relic_dive',
    title: 'Contract Four: The Relic',
    text: `Korrin's fourth contract is a location: a Vyrnari relic in a wreck inside the Quarantine, where the Wardens are awake. Bring it out. No questions.

The wreck is an old relic-runner, the *Long Odds*, broken across a dead moon. Its hold glows faintly, the colour of a Gate seen through closed eyelids. Three kilometres away a Warden hangs motionless in the dark, like a cathedral that has decided to wait.

"Relic-runners are rich," Sabe says. "And short-lived. Those are the same fact."`,
    choices: [
      {
        text: '(Ombrel) Send Gloam to phase into the hold.',
        req: { species: 'ombrel', crewNamed: 'Gloam' },
        then: {
          text: `Gloam comes back holding something the size of a heart that hums in a key you feel in your teeth. "It's drinking," Gloam says, oddly. "From the Gate-hum. From whatever is *under* the Gate-hum." The Warden turns its great head, slowly. Not toward the ship. Toward the relic in Gloam's hands. It watches you leave, and does nothing, and that is worse.`,
          effects: { flag: 'no_questions.relic', codex: 'truth.6' },
        },
      },
      {
        text: '(Transpad) Beam the relic straight out of the hold.',
        req: { system: 'teleporter' },
        random: [
          { weight: 2, text: `The Transpad hums. The relic arrives on the pad warm as a living thing. The Warden doesn't move. Sabe swears it blinked.`, effects: { flag: 'no_questions.relic' } },
          {
            weight: 1,
            text: `The relic arrives on the pad, warm as a living thing. Three kilometres away, something enormous opens its eyes. It doesn't look at the *Shrike*. It looks at what the *Shrike* is carrying.`,
            effects: { flag: 'no_questions.relic' },
            fight: { faction: 'wardens', template: 'auto', strength: 1, name: 'Warden Picket' },
          },
        ],
      },
      {
        text: 'Dock and cut it out by hand.',
        then: {
          text: `Hask-and-Mur cut the relic free in nine minutes, arguing in two voices the whole time about which bulkhead to cut. In the ninth minute, the Warden wakes, and turns its great head toward the thing in their claws.`,
          effects: { flag: 'no_questions.relic' },
          fight: { faction: 'wardens', template: 'auto', strength: 1, name: 'Warden Picket' },
          win: { text: `The Warden's picket shatters into glass and slow light. The relic hums in your hold all the way out of the Quarantine.`, effects: { loot: 'mid' } },
        },
      },
      {
        text: "Leave it. Tell Korrin it wasn't there.",
        then: {
          text: `Sabe looks at the Warden for a long time. "It wasn't there," they agree. "Nothing was there. We were never here." The *Shrike* backs away very slowly, the way you back away from a sleeping dog.`,
          effects: { flag: 'no_questions.no_relic' },
        },
      },
    ],
  },
  {
    id: 'no_questions.the_relic',
    title: 'Three Buyers',
    text: `Word travels faster than ships. By the time the *Shrike* clears the Quarantine, three buyers are waiting at the exit beacon.

Korrin's courier, the *Bad Penny*, has the contract fee. A gold yacht carries a Senior Auditor of House Andrachen, who has sent a bottle and an offer three times higher. And a battered Choral shrine-ship, the *Patient Hymn*, has a deacon standing on its hull with a lantern, asking only that the relic be brought home to the Echo.

Sabe looks at the three of them on the screen. "Well," they say. "This is what being a Chair feels like, I suppose."`,
    choices: [
      {
        text: "Korrin's courier. That's the contract.",
        req: { flag: 'no_questions.relic' },
        then: {
          text: `The *Bad Penny*'s purser takes the relic in insulated tongs, like a hot coal, and pays without counting. "The Chair says *well done*," he reports. "The Chair says you're nearly there." Sabe smiles. It looks like it hurts.`,
          effects: { counter: CONTRACT, scrap: 60, rep: { blackvein: 1 }, flag: 'no_questions.sold_korrin' },
        },
      },
      {
        text: 'Hear the Senior Auditor out.',
        req: { flag: 'no_questions.relic' },
        then: { next: 'no_questions.ostrel' },
      },
      {
        text: 'Give it to the shrine-ship.',
        req: { flag: 'no_questions.relic' },
        then: {
          text: `The deacon takes the relic in bare hands and weeps. "Somebody is still singing in it," she says. "Very quietly. Can you hear?" You can't. Gloam, if asked, would say yes. The *Patient Hymn* gives you its blessing, a jar of honey and nothing else. Korrin's courier jumps away without a word.`,
          effects: { rep: { choral: 4, blackvein: -2 }, flag: 'no_questions.gave_shrine', hull: 3 },
        },
      },
      {
        text: 'We came back empty-handed.',
        req: { notFlag: 'no_questions.relic' },
        then: {
          text: `The *Bad Penny*'s purser listens to Sabe's excuse with the patience of a man who has heard every excuse. "The Chair will be disappointed," he says. The gold yacht leaves. The shrine-ship lingers a moment, its deacon lifting her lantern to you in something like thanks.`,
          effects: { rep: { blackvein: -1, choral: 1 } },
        },
      },
    ],
  },
  {
    id: 'no_questions.ostrel',
    title: 'The Gold Yacht',
    speaker: OSTREL,
    text: `Ostrel Andrachen receives you in a room of soft lamps and thick carpet. He is slight, silver-haired and courteous, and he doesn't open the relic's case — only turns it in his hands, as if guessing a present.

"The House has a long interest in what the Vyrnari made of us," he says. "They made the Mhirsa's ancestors, you know. And the Sarn, rather beautifully. We merely continued the work." He smiles at Sabe. "I keep a nursery. The children deserve the best science."

Three times Korrin's fee. No questions. He's very good at no questions.`,
    choices: [
      {
        text: 'Sell.',
        then: {
          text: `The payment clears before you've finished shaking his dry, cool hand. "A pleasure doing business," Ostrel says. "Do give Korrin my regards. She sells me formula." On the way back to the *Shrike* Sabe says nothing. When word gets around — and it does — every Mhirsa checkpoint in the Marches puts your hull number on a list.`,
          effects: { scrap: 160, rep: { andrachen: 3, mhirsa: -4, choral: -2, consilium: -2, blackvein: -1 }, flag: 'no_questions.sold_ostrel', log: 'Sold a Vyrnari relic to Ostrel Andrachen.' },
        },
      },
      {
        text: '(Sarn) Let Mur ask him a question.',
        req: { species: 'sarn', crewNamed: 'Hask' },
        then: {
          text: `"What do you feed the nursery?" asks Mur, in its wet whistle. Ostrel's smile doesn't move. "Formula. From a cold-store in the Marches. Why?" Mur doesn't answer. Hask takes the relic back out of his hands, very gently, the way you'd take a knife from a child. "No sale," says Hask. "No sale," agrees Mur.`,
          effects: { rep: { andrachen: -2, mhirsa: 1 } },
          choices: [
            {
              text: "Korrin's courier, then.",
              then: { text: `The *Bad Penny* is still waiting. The purser pays without counting, a little surprised to see you. "The Chair says you're nearly there," he reports. Behind you the gold yacht is already leaving, unhurried, its lamps lit like a house.`, effects: { counter: CONTRACT, scrap: 60, rep: { blackvein: 1 }, flag: 'no_questions.sold_korrin' } },
            },
            {
              text: 'The shrine-ship.',
              then: { text: `The deacon takes it in bare hands and weeps. "Somebody is still singing in it," she says. She gives you honey and a blessing, and nothing else.`, effects: { rep: { choral: 4, blackvein: -2 }, flag: 'no_questions.gave_shrine', hull: 3 } },
            },
          ],
        },
      },
      {
        text: 'Refuse. Take it to the shrine-ship instead.',
        then: {
          text: `"How sentimental," Ostrel says, without rancour, and hands the case back. "I'll find another. I always do." The deacon of the *Patient Hymn* takes it in bare hands and weeps. "Somebody is still singing in it," she says. She gives you honey and a blessing, and nothing else.`,
          effects: { rep: { choral: 4, blackvein: -2, andrachen: -1 }, flag: 'no_questions.gave_shrine', hull: 3 },
        },
      },
    ],
  },
];

// ───────────────────────────── sectors 7–8 & finale ─────────────────────────────

const IMRE_CHOICES: ChoiceDef[] = [
  {
    text: 'Take the commission. Korrin dies, the Verge pays.',
    then: {
      text: `Imre signs the commission with a steel pen and blots it. "Payment on completion," he says. "An advance, as a courtesy. I prefer creditors who survive." Sabe pockets the advance and the paper without reading either. On the way back to the *Shrike* they say, "I'm not deciding anything yet." You believe them, mostly.`,
      effects: { scrap: 60, rep: { verge: 3 }, flag: 'no_questions.imre_commission' },
    },
  },
  {
    text: 'Refuse. Leave under safe-conduct.',
    then: {
      text: `"Of course," says Imre. "Safe-conduct is honoured. It is the product." He walks you to the airlock himself and wishes you a profitable transit, and it is impossible to tell whether he means it as a joke. He doesn't make jokes. Everyone says so.`,
    },
  },
];

const LAST_CHOICES: ChoiceDef[] = [
  {
    text: 'Accept. Contract five.',
    then: {
      text: `Korrin nods once. "Good," she says. "You'll have a seat by the end of the week, Sabe." Sabe's voice is steady when they thank her. Their hands aren't. After the channel closes, Hask-and-Mur have a short argument in two voices, and the louder one wins.`,
      effects: { flag: 'no_questions.took_contract' },
    },
  },
  {
    text: 'Tell her no.',
    then: {
      text: `"No," says Sabe. It comes out small, then they say it again, bigger. Korrin looks at them for a long time. "Nobody tells me no, sweetheart," she says. "It isn't a rule. It's just never happened." She closes the channel gently, the way you'd close a door on someone sleeping. By morning every Chair in the Veins knows.`,
      effects: { flag: 'no_questions.betray_korrin', rep: { blackvein: -4 }, log: 'Told Korrin Vell no.' },
    },
  },
];

const E3: EventDef[] = [
  {
    id: 'no_questions.imres_audience',
    title: "The Comptroller's Audience",
    speaker: IMRE,
    text: `The invitation arrives on a Verge priority channel, with safe-conduct codes and an itinerary precise to the minute. The Exchequer's reception room is spare: a desk, two chairs, a pot of hot water. Comptroller Imre Halcyon drinks hot water.

"Korrin Vell has offered a Chair for my death to four people," he says. "You are the fifth. The first four are dead — not by my hand. By hers, when they failed." He pours. "If I die, the Halcyon Gate closes for audit for eleven days. Four convoys of Rim dialysis medicine are scheduled in that window. I estimate nine hundred deaths. I am never wrong about a number."

He slides a paper across the desk. "Alternatively: she dies. The Verge pays well, and grants a privateer's commission."`,
    choices: [
      ...IMRE_CHOICES,
      {
        text: 'Ask him to defend the labour toll first.',
        then: {
          text: `"Every person on the Tallyhouse is alive because the toll let them through," Imre says. "Their Gates were failing. They had nothing. I could close Halcyon to people with nothing. Shall I? That is the alternative you are proposing." He sips. "You removed contracts from my registry, I believe. The arrears have been added to your account." He doesn't say how much. He knows to the coin.`,
          choices: IMRE_CHOICES,
        },
      },
      {
        text: '(Sapien) Let Sabe ask why he never answered Korrin about her brother.',
        req: { species: 'sapien', crewNamed: 'Sabe' },
        then: {
          text: `Imre doesn't pretend not to know. "Contract 0-4471. She has asked eleven times. I have declined eleven times." "Why?" says Sabe. "Because confidentiality is not a courtesy," says Imre. "It is the product. If I answer one sister, I must answer all of them, and then the Tallyhouse is a list of names instead of a ledger." He means it. That's what makes it unbearable.`,
          effects: { flag: 'no_questions.imre_explained' },
          choices: IMRE_CHOICES,
        },
      },
    ],
  },
  {
    id: 'no_questions.last_contract',
    title: 'Contract Five',
    speaker: KORRIN,
    text: `Korrin meets you at a dead beacon on the Tollway, *Kingfisher* hanging off your bow like a knife someone left on a table. She's alone on the screen: no trophies, no smile.

"Contract five," she says. "At the Fold, the Verge and the Vein meet to settle the Halcyon war. Imre comes himself; he always does. When the truce breaks, the *Shrike* breaks it. Then the chair."

The token walks across her knuckles. "You'll want to know why, and you're not allowed to ask, so I'll tell you. Thirty-one years ago my little brother signed at Halcyon so I could make the jump and he couldn't. Emrys. Seven years. Imre's mother sold his paper on. I've asked Imre where it went eleven times. Eleven times he said no."`,
    choices: [
      ...LAST_CHOICES,
      {
        text: "Tell her where her brother's paper went.",
        req: { flag: 'no_questions.emrys_trail' },
        then: {
          text: `"Halloway and Daughters," Korrin repeats. "Shadow Exchange. Year three." She says the firm's name twice, slowly, like a word in a new language. "Thirty-one years," she says. "And you found it in an afternoon, with a shadow." The token has stopped moving. "This changes nothing about Imre." A long breath. "It changes everything else. Thank you, Sabe."`,
          effects: { flag: 'no_questions.gave_trail', rep: { blackvein: 2 }, meta: 'no_questions.gave_trail' },
          choices: LAST_CHOICES,
        },
      },
      {
        text: 'Ask her about the card game.',
        req: { flag: 'no_questions.knows_rigged' },
        then: {
          text: `"Of course I rigged it," Korrin says. "Did you think the Veins hand anybody anything? You'd have died on the docks, sweetheart. Now you might die in a Chair. That's called social mobility." She doesn't look sorry. She looks, for a second, almost proud. "Now. Yes or no?"`,
          choices: LAST_CHOICES,
        },
      },
      {
        text: '(Mhirsa) Yaska has something to say about Chairs.',
        req: { species: 'mhirsa', flag: 'no_questions.yaska', crewNamed: 'Yaska' },
        then: {
          text: `Yaska leans into the camera, the broken chain on her ankle clinking. "The Grinning Debt flew under your seal," she says. "I was in its hold. You sell information about people. I was information." Korrin regards her calmly. "Yes," she says. "And now you're information with a gun. Isn't the Vein wonderful?" She turns back to Sabe. "Yes or no?"`,
          choices: LAST_CHOICES,
        },
      },
    ],
  },
  {
    id: 'no_questions.the_fold',
    title: 'The Fold',
    speaker: { name: 'Chair Mabli Orr', species: 'sapien', faction: 'blackvein' },
    text: `The Fold is a hollow asteroid at the heart of the Veins, carved out by a mining combine three centuries dead. The Chairs meet here when they must meet the Verge: neutral rock, neutral air, nobody's guns. Tonight the approaches are crowded — Chairs' flagships, Vein cutters, and at the far end, under a white truce banner, a gold fortress with engines.

The Chairs greet Sabe as one of their own. Somebody has already carved KINCAID into the back of Brask's chair, badly. Old Mabli Orr finds you at the bar.

"Korrin gives Chairs to people she means to keep," Mabli says. "Or to people she means to kill. Hard to tell which, until after."`,
    choices: [
      {
        text: '(Sapien) Let Sabe work the room. Brask had crews; they need a Chair.',
        req: { species: 'sapien', crewNamed: 'Sabe' },
        then: {
          text: `Sabe drinks with Brask's old captains for three hours and comes back with a hoarse voice and four promises. "They don't love me," Sabe says. "They hate Korrin, though. That's nearly as good." Whatever happens tomorrow, the *Shrike* won't be alone in the Fold.`,
          effects: { flag: 'no_questions.brask_crews', mods: { weaponCharge: 5 } },
        },
      },
      {
        text: 'Ask Mabli whose side she will be on.',
        then: {
          text: `"Mine," says Mabli. Then, because she's eighty and tired: "If you go after the slavers' friend at the head of that table, my crews will be slow to help her. That's all you get." She pays for your drink. "Chairs pay," she says again. "Still getting used to it?"`,
          effects: { flag: 'no_questions.mabli_ally' },
        },
      },
      {
        text: 'Stay aboard. Check the guns. Sleep, if you can.',
        then: {
          text: `You don't sleep. Nobody does. Hask-and-Mur clean every weapon twice, once per mind. Through the viewport the Exchequer's truce banner turns slowly in the Fold's thin artificial wind, white as a bandage.`,
          effects: { hull: 4 },
        },
      },
    ],
  },
  {
    id: 'no_questions.the_fold_hunted',
    title: 'Unwelcome at the Fold',
    text: `You said no to Korrin Vell, and the Veins remember. The approach to the Fold is a gauntlet: Vein cutters that used to wave the *Shrike* through, now sitting with their guns warm. One of them — a lean gunship called *Last Laugh* — moves to block the lane.

The Fold is still neutral ground. Whatever happens tomorrow happens there. Korrin has made sure everyone knows the *Shrike* is invited. Getting there alive is your own problem.

"She wants us at the table," Sabe says. "She just wants us to arrive *scared*."`,
    choices: [
      {
        text: 'Go through the Last Laugh.',
        then: {
          fight: { faction: 'blackvein', template: 'gunship', strength: 1, name: 'Last Laugh', surrender: true, flee: true },
          win: { text: `The Last Laugh breaks off, laughing considerably less. The other cutters let you pass, guns tracking all the way. Every one of them will tell Korrin you came anyway. That, Sabe says, is the point.`, effects: { loot: 'mid' } },
        },
      },
      {
        text: '(False Transponder) Arrive as one of Korrin\'s own couriers.',
        req: { augment: 'false_transponder' },
        then: {
          text: `The *Shrike* becomes the *Bad Penny*. The Last Laugh's captain waves you through, then does a double-take two minutes too late. Sabe blows a kiss at the stern camera.`,
        },
      },
      {
        text: 'Call Mabli Orr. She owes you a noodle bar.',
        req: { any: [{ flag: 'no_questions.mabli_tip' }, { flag: 'no_questions.hunted_slavers' }] },
        then: {
          text: `Mabli's crews arrive in nine minutes, old and slow and very well armed, and form up around the *Shrike* like grandmothers around a child at a fair. The Last Laugh decides it has somewhere else to be. "Chairs pay," says Mabli over the comm. "Sometimes in kind."`,
          effects: { flag: 'no_questions.mabli_ally' },
        },
      },
    ],
  },
  {
    id: 'no_questions.crew_last',
    title: 'The Last Night',
    speaker: SABE,
    text: `The last night before the Fold's great chamber. The *Shrike* is quiet in the way ships are quiet when nobody is asleep.

Sabe finds you on the bridge, sitting in the pilot's chair with their knees up. "I wanted a Chair since I was nine," they say. "Slept in cargo nets on the docks at Salt. Every Chair who walked past owned something. I thought if I had one nobody could own me." They pick at a thread on their sleeve. "Korrin's been owning me for two years. Imre would own me by Tuesday."

Behind you, the crew are pretending not to listen.`,
    choices: [
      {
        text: '(Sarn) Settle the argument between Hask and Mur.',
        req: { species: 'sarn', crewNamed: 'Hask' },
        then: {
          text: `"Take the chair," says Hask. "The chair eats people," says Mur. "Everything eats people," says Hask. "That's not an argument," says Mur, "it's a menu." They go round four times. At the end Hask says, grudgingly, that Mur is usually right about food. The carapace settles. Something in it is calmer.`,
          effects: { mods: { boardDamage: 20 } },
        },
      },
      {
        text: '(Argonite) Seventy-Four knows how a toll station is built.',
        req: { species: 'argonite', flag: 'no_questions.seventy_four', crewNamed: 'Seventy-Four' },
        then: {
          text: `Seventy-Four sketches the Exchequer's maintenance ducts on a napkin from memory: eleven years of scraping rime off its anchors. "Shield array cycles every nine seconds," they say. "Half-second gap. I used to time my breaks by it." They don't breathe, so they don't sigh. They look like they'd like to.`,
          effects: { flag: 'no_questions.ducts', mods: { weaponCharge: 8 } },
        },
      },
      {
        text: '(Ombrel) Gloam is sitting in the wall.',
        req: { species: 'ombrel', crewNamed: 'Gloam' },
        then: {
          text: `Gloam leans half out of the bulkhead. "Whatever you decide," Gloam says, "decide it before Korrin does. She always decides first. That's the whole trick." Then, to Sabe, softer: "You'd make a good Chair. That's what worries me."`,
          effects: { mods: { evasion: 5 } },
        },
      },
      {
        text: "Tell Sabe that nobody owns the Shrike but Sabe.",
        then: {
          text: `Sabe looks at you for a long moment. "You fly it," they say. "So you own a bit. The bit that matters, probably." They get up, ruffle your hair as they pass — which they have never once done — and go to bed. In the morning they're back to swaggering. It's almost convincing.`,
          effects: { hull: 5 },
        },
      },
    ],
  },
  {
    id: 'no_questions.the_chair',
    title: 'The Chair',
    speaker: KORRIN,
    text: `The Fold's great chamber. Seven Chairs at one long table; at the other, the Comptroller and his pot of hot water. Korrin Vell stands between them with a glass raised, toasting a peace nobody believes in. Outside, the *Shrike* sits with its guns warm, the Exchequer with its guns warmer, and *Kingfisher* between them both.

Sabe is at the table in Brask's chair, the coat finally gone. Whatever you told her on the Tollway, Korrin has kept the seat for them.

She catches your eye across the room. The brass token stops on her knuckle. "One more hand, sweetheart," she mouths. Then she waits, the way she has always waited: certain you'll play.`,
    choices: [
      {
        text: 'Break the truce. Kill the Comptroller.',
        then: {
          text: `The *Shrike*'s guns speak first. The truce banner burns. Imre Halcyon stands, sets down his cup, and walks to his shuttle without hurrying; you realise he has been expecting this to the minute. "Collections," he says on the open channel, "has been notified."`,
          effects: { unflag: 'no_questions.betray_korrin', flag: 'no_questions.did_hit', counter: CONTRACT },
        },
      },
      {
        text: '(Argonite) Kill the Comptroller — and go in through the half-second gap.',
        req: { species: 'argonite', flag: 'no_questions.ducts', crewNamed: 'Seventy-Four' },
        then: {
          text: `Seventy-Four counts under their breath that isn't breath. Nine seconds. Half a second. The *Shrike*'s first volley goes through the Exchequer's shield array like a key through a lock. Imre stands, sets down his cup, and walks to his shuttle. "Collections," he says, "has been notified."`,
          effects: { unflag: 'no_questions.betray_korrin', flag: 'no_questions.did_hit', counter: CONTRACT, mods: { preCharge: 0.3 } },
        },
      },
      {
        text: 'Turn the guns on Kingfisher.',
        then: {
          text: `Korrin sees it in your face before the order reaches the guns. She smiles — a real one, delighted, as if a student has finally surprised her. "*There* you are," she says, and walks out of the chamber toward her ship, unhurried. Behind her, the Chairs scatter for their own.`,
          effects: { flag: 'no_questions.betray_korrin' },
        },
      },
      {
        text: "Turn the guns on Kingfisher — and collect the Verge's commission.",
        req: { flag: 'no_questions.imre_commission' },
        then: {
          text: `Imre inclines his head a precise four degrees as the *Shrike* turns. Korrin sees it and laughs out loud. "Oh, *sweetheart*," she says. "You let him buy you. He's never wrong about a number, you know. He's always wrong about people." She's already walking to her ship.`,
          effects: { flag: 'no_questions.betray_korrin', scrap: 100, rep: { verge: 2 } },
        },
      },
      {
        text: '(Sapien) Let Sabe make the call.',
        req: { species: 'sapien', flag: 'no_questions.knows_rigged', crewNamed: 'Sabe' },
        then: {
          text: `Sabe stands up from Brask's chair. "You rigged the game," they tell Korrin, loud enough for every Chair to hear. "Two years. Every job. I'm done being dealt to." Korrin's smile is the proudest thing you've ever seen on her face. "*There* you are," she says, and walks to her ship.`,
          effects: { flag: 'no_questions.betray_korrin', mods: { evasion: 5 } },
        },
      },
      {
        text: '(Sapien) Let Sabe make the call.',
        req: { species: 'sapien', notFlag: 'no_questions.knows_rigged', crewNamed: 'Sabe' },
        then: {
          text: `Sabe looks at Korrin for a long time, then at the empty space where the coat used to be. "I've wanted this since I was nine," they say quietly, and give the order to fire on the Exchequer. Imre stands and sets down his cup. "Collections," he says, "has been notified."`,
          effects: { unflag: 'no_questions.betray_korrin', flag: 'no_questions.did_hit', counter: CONTRACT },
        },
      },
      {
        text: 'Stand up and walk away from both tables.',
        then: {
          text: `Sabe stands. You stand with them. Hask-and-Mur fall in behind, and whoever else is still aboard. Seven Chairs and a Comptroller watch you walk out. Korrin doesn't stop you. Neither does Imre. At the airlock Sabe says, without turning round, "That was the stupidest thing I've ever done," and they're smiling.`,
          effects: { flag: 'no_questions.walked', meta: 'no_questions.walked_away' },
          end: 'walk_away',
        },
      },
    ],
  },
];

// ───────────────────────────── campaign ─────────────────────────────

const campaign: CampaignDef = {
  id: 'no_questions',
  ship: 'shrike',
  title: 'No Questions',
  tagline: 'Five contracts for a Cartel Chair. Nobody said what they would cost.',
  faction: 'blackvein',
  difficulty: 2,
  themes: 'The toll and the smuggler — what it costs to never be owned. The Black Vein against the Mercatile Verge, with House Andrachen buying from both.',
  intro: [
    `The *Shrike* was built for Chair Isidore Brask, who wanted Korrin Vell's chair and died before he could take delivery of either. It has one more hardpoint than its frame should carry and a reputation for arriving before anyone expects it.`,
    `Sabe Kincaid won it in a game of Halfpenny Toll at the Salt Exchange — that much everyone agrees on. Sabe owns the *Shrike*. You fly it. Hask-and-Mur, two people in one carapace, handle anything that needs hitting. Gloam handles anything that needs not to be seen. For two years you have run cargo through the Veins: small loads, honest smuggling, nobody hurt who didn't have it coming.`,
    `Then the Chair of Chairs sent for you. Korrin Vell has an empty seat at her table — Brask's seat — and she thinks it would suit Sabe. Five contracts. No questions. Sabe has wanted a Chair since they were a dock kid sleeping in cargo nets, and you have never seen them want anything this much.`,
    `Nobody has ever sat in Korrin's chair and stood up again. Nobody has ever been offered a seat at her table and said no, either. You suppose there's a first time for both.`,
  ],
  rules: { startRep: { blackvein: 3, verge: -2 } },
  sectors: [
    { name: 'The Salt Exchange', types: ['blackvein_veins'], beats: [{ event: 'no_questions.card_game', place: 'near' }, { event: 'no_questions.korrins_offer', place: 'exit' }] },
    { name: 'The Halcyon Tollway', types: ['verge_tollway'], beats: [{ event: 'no_questions.crates', place: 'near' }, { event: 'no_questions.customs', place: 'exit' }] },
    { name: 'The Mhirsa Marches', types: ['mhirsa_marches'], beats: [{ event: 'no_questions.checkpoint', place: 'near' }, { event: 'no_questions.the_larder', place: 'exit' }] },
    { name: 'The Deep Veins', types: ['blackvein_veins'], beats: [{ event: 'no_questions.empty_chair', place: 'near' }, { event: 'no_questions.the_slavers', place: 'exit' }] },
    { name: 'Halcyon Gate', types: ['verge_tollway'], beats: [{ event: 'no_questions.the_registry', place: 'mid' }, { event: 'no_questions.halcyon_toll', place: 'exit' }] },
    { name: 'The Quarantine', types: ['warden_quarantine'], beats: [{ event: 'no_questions.relic_dive', place: 'near' }, { event: 'no_questions.the_relic', place: 'exit' }] },
    { name: 'The Tollway', types: ['verge_tollway'], beats: [{ event: 'no_questions.imres_audience', place: 'near' }, { event: 'no_questions.last_contract', place: 'exit' }] },
    {
      name: 'The Fold',
      types: ['blackvein_veins'],
      beats: [
        { event: 'no_questions.the_fold', place: 'near', req: { notFlag: 'no_questions.betray_korrin' } },
        { event: 'no_questions.the_fold_hunted', place: 'near', req: { flag: 'no_questions.betray_korrin' } },
        { event: 'no_questions.crew_last', place: 'far' },
      ],
    },
  ],
  finale: {
    preEvent: 'no_questions.the_chair',
    bosses: [
      { req: { flag: 'no_questions.betray_korrin' }, boss: 'kingfisher', intro: 'Kingfisher comes about, built from the best parts of every rival Korrin Vell ever buried.' },
      { boss: 'exchequer', intro: 'The Exchequer drops its truce banner and opens every gunport it owns.' },
    ],
  },
  events: [...E1, ...E2, ...E3],
  endings: [
    {
      id: 'walk_away',
      title: 'The Long Way Round',
      req: { flag: 'no_questions.walked' },
      tone: 'bittersweet',
      meta: ['no_questions.ending_walk_away'],
      text: [
        `Nobody stops you. In the Veins, walking away from a Chair is so rare that nobody has a rule for it. Behind you, Korrin and Imre settle the Halcyon war without you, the way people like them always do: on paper, at someone else's expense.`,
        `Neither of them forgets the *Shrike*. Both, at different times, send hunters. Both, at different times, regret it. Brask's chair goes to someone else, who lasts eleven months.`,
        `The *Shrike* goes rimward, past the last working Gates, where the Verge's registry can't follow and the Chairs don't bother to look. Sabe is furious for a month. Then they're not. "I was never going to be a Chair," they say one night, out of nowhere. "I was going to be Korrin's." It's the most honest thing they've ever said, and they never say it again.`,
      ],
    },
    {
      id: 'clean_hands',
      title: 'Clean Hands',
      req: { flag: ['no_questions.hunted_slavers', 'no_questions.betray_korrin'] },
      tone: 'bittersweet',
      meta: ['no_questions.ending_clean_hands'],
      text: [
        `*Kingfisher* dies in pieces, the way it was built: the best parts of every rival Korrin ever buried, coming apart one at a time. At the end she hails. She doesn't beg. "The card game," she says. "Which version did you believe?" Before anyone can answer, the channel is static.`,
        `Sabe doesn't take the chair. They stand up from Brask's seat in front of six Chairs and a Comptroller and say, "No more people in holds. Anyone who runs them answers to the *Shrike*." Then they walk out, and the chair stays empty. Within a year two Chairs' slaving crews are gone — some to the Compact, some to the dark. The Veins aren't clean. They're cleaner.`,
        `The *Shrike* runs medicine past the Tollway for a living, mostly at a loss. Sabe complains about it constantly. Hask agrees with them; Mur doesn't. Every few months a Mhirsa checkpoint waves the *Shrike* through without inspection, and nobody aboard ever asks why. It's the closest thing to a reputation a smuggler can afford.`,
      ],
    },
    {
      id: 'chair_of_chairs',
      title: 'Chair of Chairs',
      req: { flag: 'no_questions.betray_korrin' },
      tone: 'triumph',
      meta: ['no_questions.ending_chair_of_chairs'],
      text: [
        `*Kingfisher* burns at the Fold, and Korrin Vell with it, still laughing. "Nobody sits in my chair and stands up again," she says at the end, almost fondly. "Sit down, sweetheart. Find out."`,
        `Sabe sits. By the end of the week the Chairs bring their books. Brask's crews, Fenn's crews, Korrin's crews: all of them answer now to a dock kid who won a ship at cards, or was given one. The Verge sends a congratulatory note and a revised toll schedule. Sabe frames the note.`,
        `Sabe is good at it. That's the worst part. They are fair, and funny, and utterly ruthless when they need to be; they learned from the best. Some nights you find them in Korrin's old cabin turning a brass labour-chit across their knuckles — they found it in the wreck — and you don't ask. No questions. You're the captain. That's the job.`,
      ],
    },
    {
      id: 'korrins_heir',
      title: "Korrin's Heir",
      req: { counter: { 'no_questions.contracts': 4 } },
      tone: 'dark',
      meta: ['no_questions.ending_korrins_heir'],
      text: [
        `The Exchequer comes apart in gold, and Comptroller Imre Halcyon with it, at his desk, beside a pot of hot water going cold. The Halcyon Gate closes for audit for eleven days. Four convoys miss their window. He was never wrong about a number.`,
        `Korrin keeps her word. Sabe takes the chair. Korrin teaches them everything: how to read a room, how to price a life, how to say *no questions* so that nobody ever asks one. Within a year Sabe is her heir in all but name, and both of them understand what that means. One day Sabe will take her chair, or she will take theirs.`,
        `With Imre gone, the Halcyon registry turns out to be very flexible. Korrin goes to the Shadow Exchange alone and comes back a week later and never says what she found there. After that she lets Sabe hold the token sometimes. It's the closest thing to love the Veins allow.`,
      ],
    },
    {
      id: 'no_questions_asked',
      title: 'No Questions Asked',
      tone: 'bittersweet',
      meta: ['no_questions.ending_no_questions_asked'],
      text: [
        `The Exchequer burns at the Fold, and the Comptroller with it. Across the wreckage, Korrin raises a glass to the *Shrike*. Then she consults the ledger she keeps in her head.`,
        `"Not enough, sweetheart," she says. "Almost." The chair goes to someone with fewer scruples and a better record. Sabe keeps the *Shrike*, a reputation, and an open invitation to try again next year. On the way out of the Fold they don't look back once, which is how you know it hurts.`,
        `They don't try again. The *Shrike* runs cargo through the Veins: small loads, honest smuggling, nobody hurt who didn't have it coming. Sabe tells the card-game story in every bar on the Tollway, and it gets better every time. Nobody ever asks how it really went. That's the rule.`,
      ],
    },
  ],
};
export default campaign;
