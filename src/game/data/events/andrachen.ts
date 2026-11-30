import type { EventDef } from '../../types';

// House Andrachen-in-Exile. Courteous, patient, generous, and never quite
// where the violence is. They work through fronts, gifts, paper and hired
// guns. Mhirsa crew see straight through them; Yssari crew find, worse, that
// they mean every word.

const events: EventDef[] = [
  {
    id: 'andrachen.courtesy_call',
    title: 'A Courtesy Call',
    speaker: { name: 'Factor Lisbet Orme', species: 'sapien', faction: 'andrachen' },
    text: `A yacht slides out of the dark with its running lights dimmed to a respectful glow. Its hull is lacquered the colour of old honey. No transponder. No guns you can see.

The woman on the screen is grey-haired, beautifully dressed, and sorry to intrude. Factor Lisbet Orme, she says, of a firm whose name she does not give. She has noticed that {ship} is running lean. Times are hard. The Gates are failing, and a captain should not have to choose between fuel and food.

"A gift," she says. "Supplies, a little scrap. No contract. We simply prefer to be remembered kindly."

The crate is already drifting toward your airlock.`,
    pool: { factions: ['andrachen'], weight: 3, maxSector: 6 },
    choices: [
      {
        text: 'Accept the gift, with thanks.',
        then: {
          text: `The crate holds exactly what you were short of, which is its own kind of message. Factor Orme smiles, says she hopes you will think of her, and the yacht withdraws as gently as it came.

{crew} checks the crate twice for trackers and finds none. That bothers them more than finding one would have.`,
          effects: { loot: 'mid', fuel: 1, rep: { andrachen: 1 }, flag: 'andrachen.indebted' },
        },
      },
      {
        text: 'Decline politely. Nothing is free.',
        then: {
          text: `"Of course," she says, as if you have confirmed something pleasant about yourself. "Prudence is a family virtue." She tows the crate back aboard. Before the channel closes she wishes you a safe road, and you are fairly sure she means it, which is the unsettling part.`,
        },
      },
      {
        text: "(Yssari) Ask your Yssari what she isn't saying.",
        req: { species: 'yssari' },
        then: {
          text: `{sp:yssari} watches the Factor's face and flickers a slow, uneasy blue. "She is not lying. There is no contract. Not one written down." A pause. "She believes a gift creates a debt the way a slope creates a fall. She does not think of it as a trap. She thinks of it as manners."

You take the crate. You write down her name.`,
          effects: { loot: 'mid', fuel: 1, flag: 'andrachen.indebted', codex: 'andrachen' },
        },
      },
      {
        text: '(Mhirsa) Let {sp:mhirsa} answer her.',
        req: { species: 'mhirsa' },
        then: {
          text: `{sp:mhirsa} steps into the camera's view and says nothing at all. The Factor's composure holds for almost a full second. Then she inclines her head, the bow of someone greeting a relative at a funeral, and closes the channel. The crate drifts past your airlock and out into the dark.

"They always bring gifts," {sp:mhirsa} says at last. "My grandmother's grandmother got a gift. It had a number on it."`,
          effects: { rep: { andrachen: -1, mhirsa: 1 } },
        },
      },
    ],
  },

  {
    id: 'andrachen.the_favour',
    title: 'A Small Favour',
    speaker: { name: 'Factor Lisbet Orme', species: 'sapien', faction: 'andrachen' },
    text: `The honey-coloured yacht is waiting at the beacon when you arrive, as if it had always been there. Factor Orme looks a little older and exactly as kind.

"A small thing," she says. "We would never ask a large one." A sealed case the size of a child's coffin sits in her cargo bay. It needs to travel two systems on a ship nobody would think to search. A ship like yours. There is a fee, naturally. Friends are paid.

"And if I say no?"

She looks genuinely hurt. "Then you say no, Captain. And we remember that too."`,
    pool: { factions: ['andrachen'], weight: 4, minSector: 2, once: true, req: { flag: 'andrachen.indebted' } },
    choices: [
      {
        text: 'Carry the case.',
        then: {
          text: `The case is heavy and makes no sound. You deliver it to a Verge warehouse two systems on, where a clerk signs for it without looking up. The fee arrives before you have undocked. Generous.

Factor Orme sends a note on real paper: *We knew we could count on you.* You keep wondering what "count" means to people who keep ledgers for centuries.`,
          effects: { loot: 'high', rep: { andrachen: 2 }, unflag: 'andrachen.indebted', log: 'Carried a sealed case for House Andrachen. Did not ask what was in it.' },
        },
      },
      {
        text: '(Ombrel) Have {sp:ombrel} look inside the case without opening it.',
        req: { species: 'ombrel' },
        then: {
          text: `{sp:ombrel} leans halfway into the case, the way Ombrel do, and comes back out paler than usual.

"Samples," they say. "Frozen. Labelled in old Andrachen script. Gene-lines. Mhirsa lines, mostly, and something older underneath that I can't read." They wipe their hands on their trousers, though nothing touched them.`,
          choices: [
            {
              text: 'Deliver it anyway. A deal is a deal.',
              then: {
                text: `You deliver it. The fee is generous. {sp:ombrel} does not mention the case again, but for the next few jumps they sleep in the corridor outside the cargo bay, as if something might try to get back in.`,
                effects: { loot: 'high', rep: { andrachen: 2 }, unflag: 'andrachen.indebted' },
              },
            },
            {
              text: 'Space the case.',
              random: [
                {
                  weight: 2,
                  text: `The case tumbles away into the dark. Factor Orme does not call to complain. She does not call at all. Somehow that is worse than a threat, and you find yourself checking the scopes at every beacon for a honey-coloured hull.`,
                  effects: { rep: { andrachen: -3, mhirsa: 1 }, unflag: 'andrachen.indebted' },
                },
                {
                  weight: 1,
                  text: `The case tumbles away. Two jumps later a black-hulled gunship with no crest is waiting at the beacon, and its captain does not bother with a greeting. The House settles its accounts one way or another.`,
                  effects: { rep: { andrachen: -3, mhirsa: 1 }, unflag: 'andrachen.indebted' },
                  fight: { template: 'gunship', strength: 0, surrender: true },
                },
              ],
            },
          ],
        },
      },
      {
        text: 'Refuse.',
        then: {
          text: `Factor Orme thanks you for your candour and closes the channel. Nobody shouts. Nobody threatens. Then the yacht's cargo doors open, and something that is very much not a yacht unfolds from inside: a hired escort, black-hulled and uncrested. The House prefers its debts settled, one way or another.`,
          effects: { rep: { andrachen: -2 }, unflag: 'andrachen.indebted' },
          fight: { template: 'fighter', strength: 0, surrender: true },
          surrender: {
            text: `The escort's captain, a tired Sarn mercenary, offers their pay chit to be let go. "It's Andrachen money," they say. "Spends the same as anybody's." It does. You let them limp away, and wonder how many of the House's soldiers have never once heard the House's name.`,
            effects: { loot: 'mid' },
          },
        },
      },
    ],
  },

  {
    id: 'andrachen.repossession',
    title: 'Repossession',
    speaker: { name: 'Recovery Agent Dorrit Hale', species: 'sapien', faction: 'andrachen' },
    text: `A sleek cutter matches your course and hails you on a legal band nobody has used in a century.

"Captain. Recovery Agent Dorrit Hale, acting for the Heritage Mutual Trust." The agent holds up a document with a wax seal, which is a choice. "The hull you are flying was financed through one of our subsidiaries four owners ago. The loan was never discharged. With interest, the Trust now owns roughly two-thirds of your ship. We will accept the scrap equivalent, or the ship itself. Your crew may keep their personal effects."

Behind the agent, someone is warming up the cutter's guns.`,
    pool: { factions: ['andrachen'], weight: 3, hostile: true, maxSector: 6 },
    choices: [
      {
        text: "Pay the \"outstanding balance\".",
        req: { scrap: 40 },
        then: {
          text: `Agent Hale accepts the transfer and stamps something with real feeling. "A pleasure. Your account is current, Captain. For this quarter." The cutter peels away.

{crew} spends an hour trying to find where in the ship's registry the lien could possibly live, and finds three more.`,
          effects: { scrap: -40, rep: { andrachen: 1 } },
        },
      },
      {
        text: 'Tell the Trust to come and collect.',
        then: {
          text: `"Understood," says Hale, entirely unoffended, and makes a small note. "Proceeding to recovery. Please be advised that damage to Trust property will be added to your balance." The cutter's gunports slide open with the smoothness of very expensive engineering.`,
          effects: { rep: { andrachen: -1 } },
          fight: { template: 'fighter', strength: 0, surrender: true, flee: true },
          surrender: {
            text: `Hale's cutter is holed and venting. "The Trust authorises me to settle," the agent says between coughs. "Lien discharged. In full." A signed release arrives on your console with the cutter's petty cash attached. It is the most legally binding thing you have ever owned.`,
            effects: { loot: 'mid' },
          },
        },
      },
      {
        text: '(Yssari) Have {sp:yssari} listen to the agent.',
        req: { species: 'yssari' },
        then: {
          text: `{sp:yssari} glows a dry, amused green. "The document is real. The debt is real. The lie is that they want the money." They tap the console. "They want your logs. Every port, every passenger, every beacon you have touched."

Agent Hale's smile does not move, but the cutter drifts back a polite distance.`,
          choices: [
            {
              text: 'Trade the navigation logs for a clean release.',
              then: {
                text: `Hale accepts the logs with the reverence of a librarian receiving a lost manuscript. The release is signed, sealed, and comes with a courtesy credit. You try not to think about who will read where you have been, and why they would care.`,
                effects: { loot: 'low', rep: { andrachen: 2 } },
              },
            },
            {
              text: 'Keep the logs. Let them try.',
              then: {
                text: `"A shame," says Hale, and seems to mean it. "Logs are so much tidier than wreckage. Recovery it is, then." The cutter's guns come up, and somewhere aboard it a clerk begins drafting the paperwork for your ship's salvage.`,
                effects: { rep: { andrachen: -1 } },
                fight: { template: 'fighter', strength: 0, surrender: true, flee: true },
              },
            },
          ],
        },
      },
      {
        text: '(Mhirsa) Hand the document to {sp:mhirsa}.',
        req: { species: 'mhirsa' },
        then: {
          text: `{sp:mhirsa} reads the seal, then reads the document aloud, in full, including the clause about "assets, animate and inanimate". Then they put a fist through the screen.

It is only the screen. But Agent Hale saw it coming, and is already reaching for the weapons console.`,
          effects: { rep: { mhirsa: 1, andrachen: -2 } },
          fight: { template: 'fighter', strength: -1, surrender: true },
        },
      },
    ],
  },

  {
    id: 'andrachen.station_thirty',
    title: 'Station Thirty',
    text: `The station has been dead for a hundred and twenty years. Old Andrachen gilt still flakes from the docking ring. The name is painted over, but the number shows through: THIRTY.

A breeder-station, one of the ones the Mhirsa burned at the end of the Slave Wars, or thought they had. The nursery decks are gutted and cold. But deep in the core, a sealed archive is still powered, still humming. Gene records. The House would pay almost anything for them. So would the people who want to make sure no one ever uses them.

Something on the hull turns to face you. A defence platform, waking up slow.`,
    pool: { factions: ['andrachen'], weight: 2, hostile: true, minSector: 2 },
    choices: [
      {
        text: 'Burn the archive from range.',
        then: {
          text: `Your guns find the core. The archive's shielding takes three volleys, and the platform is fully awake by the second. It fires back with the patient accuracy of a machine that has waited a century to do its one job.`,
          effects: { rep: { mhirsa: 1, andrachen: -1 } },
          fight: { template: 'auto', strength: -1 },
          win: {
            text: `The platform cracks apart. The archive is slag. Nobody will ever know what was in it, which is either the point or a great loss, depending on who you ask. {crew} says nothing for a long time.`,
          },
        },
      },
      {
        text: 'Board, recover the archive, and sell it.',
        then: {
          text: `Nobody is suiting up while that platform is awake. You bring the guns around. It notices, and the last of its century-old startup sequence finishes in a hurry. It does not intend to be quiet about this.`,
          fight: { template: 'auto', strength: -1 },
          win: {
            text: `The archive cores come out of the station's heart still warm. A broker two systems on pays without asking what they are, which tells you she knows. The money is very good. {crew} spends it like it might stain.`,
            effects: { loot: 'high', rep: { andrachen: 1, mhirsa: -2 }, log: 'Sold the gene archive of breeder-station Thirty.' },
          },
        },
      },
      {
        text: '(Mhirsa) {sp:mhirsa} wants to walk the nursery decks.',
        req: { species: 'mhirsa' },
        then: {
          text: `You hold the platform's attention while {sp:mhirsa} goes over with a suit and an hour of air. They come back in forty minutes carrying nothing.

"Names," they say. "Scratched into the walls beside the cribs. Not numbers. Names. Somebody taught the babies their names when nobody was looking." They wiped the archive themselves, by hand.`,
          effects: { rep: { mhirsa: 2, andrachen: -1 }, codex: 'mhirsa' },
          fight: { template: 'auto', strength: -1 },
        },
      },
      {
        text: "(Veil) Slip in under the platform's sensors.",
        req: { system: 'cloaking' },
        then: {
          text: `Veiled, you drift past the waking platform close enough to read its maker's plate. Your team pulls the archive cores and is gone before it finishes its startup checks.

The cores sit in your hold, humming faintly. What happens to them is your business. The weight of them is everybody's.`,
          choices: [
            {
              text: 'Sell the cores.',
              then: {
                text: `A broker two systems on pays without asking what they are. The money is very good. Somewhere, a House that has been waiting four generations gets a little less patient, and a little closer to what it wants.`,
                effects: { loot: 'high', rep: { andrachen: 1, mhirsa: -2 } },
              },
            },
            {
              text: 'Melt them in the engine wash.',
              then: {
                text: `The cores go into the drive plume one by one. It takes eleven minutes. Afterwards the hold smells of hot metal and something sweeter that nobody wants to name. {crew} scrubs the deck twice anyway.`,
                effects: { loot: 'low', rep: { mhirsa: 1, andrachen: -1 } },
              },
            },
          ],
        },
      },
      {
        text: 'Leave it as you found it.',
        then: {
          text: `Some doors are better closed by other people. You log the station's position and jump before the platform finishes turning. Whoever comes next, Compact or House, will have to decide for themselves. You hope it is the Compact. You are not sure that is better.`,
          effects: { log: 'Logged the position of Andrachen breeder-station Thirty and left it for someone else.' },
        },
      },
    ],
  },

  {
    id: 'andrachen.dinner',
    title: 'An Invitation to Dine',
    speaker: { name: 'Senior Auditor Ostrel Andrachen', species: 'sapien', faction: 'andrachen' },
    text: `The hail arrives with a dinner invitation attached: a formal card in holographic gold, requesting the pleasure of the Captain's company aboard the *Gilded Mercy*.

You attend by hologram, which he says is perfectly understood. Senior Auditor Ostrel Andrachen is a slim, grey man who pours his own wine and asks after your crew by name and species, with real interest. He speaks of the Collapse the way a good doctor speaks of a patient: gravely, without panic.

"Everything is about to become available," he says. "Worlds. Debts. People who will need looking after. The House has always looked after people, Captain. We were simply misunderstood about the terms."

He has a proposal.`,
    pool: { factions: ['andrachen'], weight: 2, minSector: 3, once: true, req: { repMin: { andrachen: -4 } } },
    choices: [
      {
        text: 'Hear the proposal.',
        then: {
          text: `He wants nothing illegal. Only eyes. Report Gate failures, refugee movements, which systems are going dark and how fast. In return, a retainer and the House's goodwill, which he assures you is worth more than it sounds.

He shakes your holographic hand. His grip, somehow, is warm.`,
          effects: { loot: 'mid', reveal: 'map', rep: { andrachen: 2 }, flag: 'andrachen.ostrel_retainer', log: 'Took a retainer from Senior Auditor Ostrel Andrachen.' },
        },
      },
      {
        text: '(Mhirsa) {sp:mhirsa} is standing just outside the projector field.',
        req: { species: 'mhirsa' },
        then: {
          text: `Ostrel notices them before you do. He rises from his chair. "Ah," he says softly, and for a moment he looks stricken, a man meeting a grandchild who has been told terrible things about him. "We were family, you know. Whatever they told you. We *were* family."

{sp:mhirsa} answers him in a language you don't speak. The Auditor sits back down. Dinner is over.`,
          effects: { rep: { andrachen: -1, mhirsa: 1 }, codex: 'andrachen' },
        },
      },
      {
        text: '(Yssari) Let {sp:yssari} sit in on the call.',
        req: { species: 'yssari' },
        then: {
          text: `{sp:yssari} watches the Auditor through the whole meal and afterwards sits a long while in the dark of the galley.

"Not one lie," they say. "Not about the wine. Not about the worlds. Not about loving them." Their light dims almost to nothing. "I would have preferred a liar, Captain."`,
          effects: { codex: 'andrachen', loot: 'low' },
        },
      },
      {
        text: 'Decline, with your compliments to the cook.',
        then: {
          text: `"A pity," says Ostrel, and seems to mean it. "The offer stands. Offers from the House tend to." The gold card dissolves.

Later you discover that your navigation computer now holds an excellent chart of this sector. You did not download it.`,
          effects: { reveal: 'map' },
        },
      },
    ],
  },

  {
    id: 'andrachen.paper_mercy',
    title: 'Paper Mercy',
    speaker: { name: 'Courier Ambrose Teel', species: 'sapien', faction: 'andrachen' },
    text: `A courier from Halvard & Wyre Labour Solutions needs a fast ship. Offices on nine worlds, a cheerful logo, and a parent company so obviously Andrachen that even the logo looks embarrassed.

The cargo is paper. Forty thousand printed contracts, bound for a refugee station behind a Gate that sealed last month. Nine-year indentures: food, housing, medicine, and passage out, in exchange for labour on an estate world the firm will not name. Every clause is voluntary. Every clause is legal in three jurisdictions.

"They're starving," the courier says, and it is true. "We're offering them a way out. Who else is?"`,
    pool: { factions: ['andrachen'], weight: 3 },
    choices: [
      {
        text: 'Deliver the contracts.',
        then: {
          text: `The queue for the signing tables runs four decks deep. People weep with relief. A Drevant grandmother signs for her whole family with all three hands.

The courier pays well and on time. Nine years is not forever, you tell yourself. You tell yourself several times.`,
          effects: { loot: 'mid', rep: { andrachen: 2 }, flag: 'andrachen.carried_contracts' },
        },
      },
      {
        text: 'Dump the contracts into the nearest star.',
        then: {
          text: `Forty thousand contracts make a very small flash. The courier watches it on the feed without anger.

"You've made a choice for forty thousand people," he says. "I hope you also brought them dinner." You didn't. Nobody has.`,
          effects: { rep: { andrachen: -2, mhirsa: 1 } },
        },
      },
      {
        text: '(Yssari) Have {sp:yssari} read the courier.',
        req: { species: 'yssari' },
        then: {
          text: `"He believes it," {sp:yssari} says. "Mercy. Every word." Then their light stutters. "But there is a dissonance when he says *estate world*. He doesn't know where it is. Nobody at the firm does. The contracts go somewhere, and no one who signs them has ever written home."`,
          effects: { codex: 'andrachen' },
          choices: [
            {
              text: 'Deliver them anyway. Starving is certain; the rest is a rumour.',
              then: {
                text: `You deliver them. The queue is four decks deep. You watch the first family sign, and the second, and then you go back to your ship and do not watch the rest. The courier pays on time.`,
                effects: { loot: 'mid', rep: { andrachen: 2 }, flag: 'andrachen.carried_contracts' },
              },
            },
            {
              text: 'Dump them.',
              then: {
                text: `The contracts burn. The courier shrugs and books passage on a slower ship. There will be another forty thousand printed by the end of the week. There always are. At least, {crew} says, these ones will arrive late.`,
                effects: { rep: { andrachen: -2, mhirsa: 1 } },
              },
            },
          ],
        },
      },
      {
        text: "(Breach Spike) Spike the courier's files for the estate's coordinates.",
        req: { system: 'hacking' },
        then: {
          text: `The firm's encryption is excellent and two hundred years old. The spike gets through anyway. The estate world is a Crèche World the Consilium lists as uninhabited.

Someone at the Ninth Bureau will pay well for that. Someone at the House will notice it is gone.`,
          effects: { loot: 'mid', rep: { consilium: 1, andrachen: -2 } },
        },
      },
    ],
  },

  {
    id: 'andrachen.deniable',
    title: 'Deniable Assets',
    text: `Two ships drop out of FTL on either side of you. Black hulls, no crest, gun crews already at their stations. A Sarn in a well-cut coat appears on screen, apologetic.

"Nothing personal, Captain. You were flagged by an accounting irregularity. Somewhere in a very large ledger, your ship is a line item that needs closing." The symbiont shifts inside its carapace, a little embarrassed. "We're paid by the hour, if that helps. It's a good hourly."

The second ship is already charging.`,
    pool: { factions: ['andrachen'], weight: 3, hostile: true, minSector: 2 },
    choices: [
      {
        text: 'Fight.',
        then: {
          text: `"Understood," says the Sarn, and both ships' gunports open at once. "For what it's worth, Captain, I hope you win. You'd be surprised how rarely I mean that." Mercenaries, at least, are rarely offended.`,
          fight: { template: 'gunship', strength: 0, surrender: true },
          surrender: {
            text: `The Sarn surrenders with good grace and transmits its contract as a professional courtesy. The account that ordered your death is a holding company registered aboard a Drift Commune ark. The account manager's name has been redacted with great care. You take their fee instead.`,
            effects: { loot: 'mid', codex: 'andrachen' },
          },
        },
      },
      {
        text: 'Outbid the ledger.',
        req: { scrap: 50 },
        then: {
          text: `"An hourly is an hourly," the Sarn agrees, and the second ship powers down. For fifty scrap they will report you destroyed with all hands. They even send you the doctored image for your records. You look terrible in it.`,
          effects: { scrap: -50 },
        },
      },
      {
        text: '(Veil) Vanish before the second ship finishes charging.',
        req: { system: 'cloaking' },
        then: {
          text: `You veil and drift. The mercenaries search in a lazy grid for an hour, then bill the House for the hour and leave. Somewhere a ledger now says your line is closed. It will be a while before anyone checks.`,
          effects: { log: 'Officially destroyed by House Andrachen. Feeling fine.' },
        },
      },
      {
        text: '(Sarn) Let {sp:sarn} talk to their own kind.',
        req: { species: 'sarn' },
        then: {
          text: `The two Sarn talk for a long time in clicks and soft hisses while both crews wait at their guns. At last the mercenary bows its host-frame.

"Your crewmate reminds me that a contract with no name on it is a contract nobody can complain about us not finishing." They leave. {sp:sarn} will not tell you what else was said.`,
          effects: { rep: { andrachen: -1 } },
        },
      },
    ],
  },

  {
    id: 'andrachen.runaway',
    title: 'The Runaway',
    text: `A battered shuttle is burning everything it has to reach you. Behind it comes a smart little cutter in honey-gold livery.

The shuttle's pilot is young, a Sapien in household grey with a nine-year indenture mark printed neatly at the wrist. "Three years left," he says over a failing channel. "Three years, and I couldn't. Please."

The cutter hails next. The voice is courteous and slightly bored. "That young man has walked out on a lawful contract, Captain. He owes his employer three years, one shuttle, and the cost of his training. Kindly hold position. There will be a finder's fee."`,
    pool: { factions: ['andrachen'], weight: 3, hostile: true },
    choices: [
      {
        text: 'Take him aboard and tell the cutter to leave.',
        then: {
          text: `The boy, Pell Aske, comes through your airlock shaking and trying to thank everyone at once. "Ah," says the cutter's captain. "Well. These things happen. I'll note that you were asked nicely." Then its weapons come online.`,
          effects: { crew: { species: 'sapien', name: 'Pell Aske' }, rep: { andrachen: -2 } },
          fight: { template: 'scout', strength: 0, flee: true },
          win: {
            text: `Pell watches the cutter break up and does not cheer. "They'll send another," he says. "They always send another." Then he asks whether he is allowed to use the galley without asking. You tell him yes. He asks again an hour later.`,
          },
          fled: {
            text: `The fight breaks off without a winner, and somewhere a report is being filed. Pell sits in the galley with both hands around a cup he hasn't drunk from. "Thank you," he says, to nobody in particular, every few minutes.`,
          },
        },
      },
      {
        text: 'Hold position and collect the fee.',
        then: {
          text: `You hold. The shuttle's pilot stops talking, which is worse than anything he could have said. The cutter tractors his shuttle in gently, almost kindly, and transfers your fee with a note of thanks on cream-coloured letterhead.

{crew} does not speak to you for the rest of the shift.`,
          effects: { loot: 'mid', rep: { andrachen: 2 } },
        },
      },
      {
        text: '(Mhirsa) {sp:mhirsa} is already at the airlock.',
        req: { species: 'mhirsa' },
        then: {
          text: `"Hold position," you begin, and {sp:mhirsa} has already cycled the lock. By the time the cutter's captain finishes a courteous objection, Pell Aske is aboard, wrapped in {sp:mhirsa}'s jacket, and {sp:mhirsa} is on the channel explaining, very slowly, where the cutter can file its contract.`,
          effects: { crew: { species: 'sapien', name: 'Pell Aske' }, rep: { andrachen: -2, mhirsa: 1 } },
          fight: { template: 'scout', strength: -1, flee: true },
        },
      },
      {
        text: "(Breach Spike) Spike the cutter's records and void his contract.",
        req: { system: 'hacking' },
        then: {
          text: `You don't need to beat their guns. You need to beat their filing. The spike finds the contract registry and marks Pell Aske's indenture as discharged, paid in full, with a commendation for diligence.

The cutter's captain reads it twice. "Congratulations to the young man," they say at last, and leave. The House will find the error eventually.`,
          effects: { crew: { species: 'sapien', name: 'Pell Aske' } },
        },
      },
    ],
  },

  {
    id: 'andrachen.the_archive',
    title: 'For the Archive',
    speaker: { name: 'Doctor Hesper Vaunt', species: 'sapien', faction: 'andrachen' },
    text: `A research tender, white and gold-trimmed and beautifully kept, offers repairs at no charge while you are docked. Its chief geneticist, Doctor Hesper Vaunt, asks only a small courtesy in return: a blood sample from each of your crew.

"For the archive," she says. "Every lineage the Vyrnari made is a book. Some of them are going out of print."

She pays well. She is very interested in which species you carry, and for one or two of them she offers rather more.`,
    pool: { factions: ['andrachen'], weight: 2 },
    choices: [
      {
        text: 'Sell the samples.',
        then: {
          text: `A cheek swab, a drop of blood, a polite thank-you. The tender's crew patches your hull while you wait and tops up your stores with something close to affection.

Somewhere, a file opens for each of your crew. You will never know what goes in it.`,
          effects: { hull: 5, loot: 'mid', rep: { andrachen: 1 }, flag: 'andrachen.sold_samples' },
        },
      },
      {
        text: '(Halene) Doctor Vaunt is very interested in {sp:halene}.',
        req: { species: 'halene' },
        then: {
          text: `She offers ten times the going rate for {sp:halene} alone. "The Halene claim the Vyrnari as ancestors," Vaunt says. "Everyone laughs. We stopped laughing some time ago."

{sp:halene} asks what she found. The doctor considers, then answers honestly. "Something we have seen before. In very old samples. From a place we are not supposed to have been."`,
          effects: { codex: 'halene' },
          choices: [
            {
              text: 'Let {sp:halene} decide. They sell.',
              then: {
                text: `{sp:halene} gives the sample with a steady hand and spends the payment on the crew, all of it, in one extravagant night at the next port. "If they want to read me," they say, "let them pay for the party."`,
                effects: { loot: 'high', hull: 5, rep: { andrachen: 2 } },
              },
            },
            {
              text: "Refuse. Nobody's blood goes in that archive.",
              then: {
                text: `Doctor Vaunt accepts it without argument, and the repairs go ahead regardless. As you undock, {sp:halene} stands at the viewport a long time, looking at their own hands as if they belonged to someone older.`,
                effects: { hull: 3, rep: { andrachen: -1 } },
              },
            },
          ],
        },
      },
      {
        text: 'Refuse, and see whether the repairs are still on offer.',
        then: {
          text: `Doctor Vaunt is gracious. "Repairs were never conditional, Captain." The work is excellent.

Afterwards {crew} finds a swab kit left neatly in the medbay, unopened, with a card tucked under the lid: *Whenever you're ready.*`,
          effects: { hull: 3 },
        },
      },
    ],
  },

  {
    id: 'andrachen.wrong_beacon',
    title: 'Wrong Beacon',
    speaker: { name: 'Yokebreaker Commander Gharra', species: 'mhirsa', faction: 'mhirsa' },
    text: `You have barely cleared the jump when three Mhirsa Compact raiders light you up with targeting lasers: Yokebreaker colours, red hands on black hulls.

"Andrachen beacon. Andrachen traffic," says their commander. Her voice is hoarse and certain. "We have watched this lane for a month. Everyone who comes here is carrying for the House. Cut your engines and prepare to be searched, or we search the wreck."

It is not an unreasonable assumption. This is, after all, an Andrachen beacon.`,
    pool: { factions: ['andrachen'], weight: 2, hostile: true },
    choices: [
      {
        text: 'Submit to the search.',
        req: { notFlag: 'andrachen.carried_contracts' },
        then: {
          text: `Mhirsa marines go through {ship} with practised violence, opening everything that opens. They find nothing. The commander does not apologise, since Yokebreakers don't, but she transfers a little fuel for the trouble and tells you to stop flying Andrachen lanes if you don't want to be mistaken for Andrachen.`,
          effects: { fuel: 1, rep: { mhirsa: 1 } },
        },
      },
      {
        text: 'Submit to the search.',
        req: { flag: 'andrachen.carried_contracts' },
        then: {
          text: `The marines find the Halvard & Wyre courier's thank-you note in your logs, and the receipt for forty thousand contracts. The commander reads it twice.

"Nine years," she says. "That is how it started for us. Paper." Then she gives the order to open fire.`,
          effects: { rep: { mhirsa: -2 } },
          fight: { faction: 'mhirsa', template: 'boarder', strength: 1 },
        },
      },
      {
        text: "Refuse. You don't answer to the Compact.",
        then: {
          text: `"Then you answer to us anyway," says the commander. "Everyone who flies for the House says they don't." The raiders break formation to come at you from three sides, fast and close, the way Yokebreakers always fight.`,
          effects: { rep: { mhirsa: -2 } },
          fight: { faction: 'mhirsa', template: 'boarder', strength: 0, surrender: true },
          surrender: {
            text: `The commander surrenders like it costs her blood. "We hunt them because nobody else will," she says, while her marines hand over their stores. "Remember that, when you're spending it."`,
            effects: { loot: 'mid' },
          },
        },
      },
      {
        text: '(Mhirsa) {sp:mhirsa} speaks the Freehold oath on an open channel.',
        req: { species: 'mhirsa' },
        then: {
          text: `{sp:mhirsa} recites it: the oath every Mhirsa child learns at the Freehold memorial, the one that ends *and no one owns the hand that breaks the chain*. The channel goes silent.

Then the commander answers with the last line herself, rough-voiced, and the targeting lasers switch off one by one. "Fly careful, sibling," she says, and sends her patrol charts. "This lane eats people."`,
          effects: { rep: { mhirsa: 1 }, reveal: 'map' },
        },
      },
      {
        text: '(Veil) Disappear.',
        req: { system: 'cloaking' },
        then: {
          text: `You veil and slide sideways off the beacon. The Yokebreakers sweep the space you occupied with fire for a full minute, thoroughly and without much hope, then settle back to wait for the next Andrachen ship. You suspect they will not wait long.`,
        },
      },
    ],
  },
];

export default events;
