import type { ChoiceDef, EventDef } from '../../types';

// The Twin Houses of Vassirin. Vellis answers with steel, Lirath with
// information, and both with a great deal of ceremony. Duels, spies,
// defectors, and the Heir everyone is hunting and nobody has seen.

/** What to do with the White Cipher's packet once you know what is in it. */
const cipherList: ChoiceDef[] = [
  {
    text: 'Carry it anyway. Those people chose this work.',
    then: {
      text: `You seal the packet back up as well as you can and stow it. Lirath will know it was opened. Lirath will also know it was carried, which is the part that matters to them. The half-payment clears. The other half, the message promised, will find you.`,
      effects: { loot: 'low', rep: { lirath: 2 }, flag: 'twinhouses.carrying_cipher' },
    },
  },
  {
    text: 'Burn it. Nobody gets those names.',
    then: {
      text: `The list goes into the recycler and comes out as heat. Somewhere in a Vellis household a cook, a tutor and a junior archivist will go on living double lives for a while longer, unaware that a stranger just decided they were worth more than a fee. Lirath will notice the packet never arrived.`,
      effects: { rep: { lirath: -2 } },
    },
  },
  {
    text: 'Sell it to House Vellis.',
    then: {
      text: `A Vellis attaché meets you at the next beacon and pays without haggling, which is the most frightening thing about the transaction. You do not follow the news from Vassirin for the next few weeks. {crew} does, and stops talking to you about it after the second funeral.`,
      effects: { loot: 'high', rep: { vellis: 2, lirath: -3 }, log: 'Sold a list of Lirath informants to House Vellis.' },
    },
  },
];

/** Aster Vellis's fate, once you know what she is running from. */
const asterChoices: ChoiceDef[] = [
  {
    text: 'Take her aboard.',
    then: {
      text: `Aster comes through the airlock still in her ball gown, holding her shoes. "Thank you," she says, and then, because she was raised properly, "I'm so sorry about this." The corvettes are already coming about.`,
      effects: { crew: { species: 'vellisian', name: 'Aster Vellis' }, rep: { vellis: -2 } },
      fight: { template: 'fighter', strength: 0, flee: true },
    },
  },
  {
    text: 'Hand her over.',
    then: {
      text: `Aster does not beg again. She straightens her gown and lets the corvette's tractor take the yacht, chin up, the way she was raised. The officers thank you warmly and pay well.

Two sectors later you hear that a young Vellis cousin has been publicly disinherited for cowardice. Her name is Aster.`,
      effects: { loot: 'mid', rep: { vellis: 2 } },
    },
  },
];

const events: EventDef[] = [
  {
    id: 'twinhouses.glove',
    title: 'A Glove on the Hull',
    speaker: { name: 'Lance-Captain Odile Vellis', species: 'vellisian', faction: 'vellis' },
    text: `A crimson duelling corvette drops in exactly one hundred kilometres off your bow, the formal distance, and fires a single unarmed round that rings off your hull like a dropped spoon.

"Captain." The woman on screen wears Vellis lineage-gold from temple to collarbone. "Lance-Captain Odile Vellis, of the Crown's Lance. Your hull carries a stripe of indigo along its keel. Indigo is a Lirath colour. In Vellis space, a Lirath colour is a statement, and a statement is a challenge."

It is a maintenance stripe. It is primer. You try to explain this.

"A duel, then," she says warmly. "To first blood. Or you may repaint, and apologise."`,
    pool: { factions: ['vellis'], weight: 3, hostile: true, maxSector: 6 },
    choices: [
      {
        text: 'Accept the duel.',
        then: {
          text: `Odile bows from her bridge and gives you the customary ten seconds to raise shields, counting them aloud. On "ten" she opens fire, precisely and with evident joy. The Crown's Lance fights by the old rules. So, apparently, do you.`,
          fight: { template: 'fighter', strength: 0, surrender: true },
          win: {
            text: `Odile salutes from a burning bridge. "Well flown, Captain. The stripe may stay." Custom requires the loser to pay the winner's repair bill, and she does, with an extra purse on top and a handwritten note inviting you to duel her again some time. She seems to mean it.`,
            effects: { loot: 'mid', rep: { vellis: 1 } },
          },
          surrender: {
            text: `Odile yields with perfect grace. "First blood is yours, and so is the purse." She transfers it, adds a bottle of something gold, and leaves with her honour intact and her hull full of holes. In Vellis space, losing well counts almost as much as winning.`,
            effects: { loot: 'mid', rep: { vellis: 1 } },
          },
        },
      },
      {
        text: 'Repaint the stripe and apologise.',
        then: {
          text: `{crew} spends three hours outside in a suit with a can of grey sealant while Odile Vellis watches and occasionally gives notes. When it is done she thanks you sincerely and sends over a case of good wine, as an apology for your apology.

Word gets around. In Lirath space, people will hear you painted over indigo on demand.`,
          effects: { rep: { vellis: 1, lirath: -1 } },
        },
      },
      {
        text: '(Vellisian) Let {sp:vellisian} answer the challenge.',
        req: { species: 'vellisian' },
        then: {
          text: `{sp:vellisian} steps up to the screen and replies in High Vassiri, the formal tongue, for nearly a minute. Odile's face goes through surprise, outrage, and then delighted laughter.

"Your officer," she says, "informs me the stripe is the colour of Lirath *blood*, and therefore a Vellis trophy. I withdraw, with apologies. I may steal that line."`,
          effects: { rep: { vellis: 2 }, loot: 'low' },
        },
      },
      {
        text: '(Lirathi) {sp:lirathi} would like a word with her.',
        req: { species: 'lirathi' },
        then: {
          text: `Odile looks at {sp:lirathi}'s indigo cipher-marks for a long, cold moment. "Ah," she says. "So the stripe *was* a statement." She does not count to ten this time. The duel is no longer to first blood, and there will be no terms.`,
          effects: { rep: { vellis: -2 } },
          fight: { template: 'fighter', strength: 1 },
          win: {
            text: `The corvette breaks apart in a spray of crimson enamel. {sp:lirathi} watches it go without expression and then goes to their bunk for a long time. Word reaches Lirath within a week. Someone there is very pleased with you. Someone in Vellis has written your name down.`,
            effects: { loot: 'mid', rep: { lirath: 1 } },
          },
        },
      },
    ],
  },

  {
    id: 'twinhouses.dead_drop',
    title: 'The Dead Drop',
    text: `A nav buoy at the beacon blinks a pattern at you that no nav buoy should know. When you answer it, a hidden panel slides open and a small sealed packet floats out, trailing a message in clean indigo text.

*To the Captain of {ship}: carry this to the relay at the next Lirath beacon. Do not open it. Do not let House Vellis see it. Payment on delivery, and the gratitude of the Younger Line, which is worth more than payment. With the compliments of the White Cipher.*

A fee is attached, already half paid. Lirath assumes yes.`,
    pool: { factions: ['lirath'], weight: 3, maxSector: 7 },
    choices: [
      {
        text: 'Carry the packet.',
        then: {
          text: `You stow the packet in a locker and try to forget about it. It is extraordinarily light for something that makes {crew} so nervous. The half-payment clears immediately. The other half, the message promises, will find you. You have no doubt that it will.`,
          effects: { loot: 'low', rep: { lirath: 1 }, flag: 'twinhouses.carrying_cipher' },
        },
      },
      {
        text: 'Put it back in the buoy.',
        then: {
          text: `You return the packet and close the panel. A moment later the buoy blinks again: *Understood. Noted.* The half-payment reverses itself out of your account with a faint electronic sigh. Lirath forgets nothing, not even small refusals.`,
          effects: { rep: { lirath: -1 } },
        },
      },
      {
        text: '(Lirathi) Have {sp:lirathi} read the cipher-marks on the seal.',
        req: { species: 'lirathi' },
        then: {
          text: `{sp:lirathi} turns the packet over in their hands and reads the seal the way other people read faces.

"It's a list," they say. "Lirath informants inside House Vellis. Names, households, children." A long silence. "If Vellis intercepts it, those people die. If it arrives, Lirath uses them until they die anyway."`,
          choices: cipherList,
        },
      },
      {
        text: "(Breach Spike) Spike the packet's lock and read it yourself.",
        req: { system: 'hacking' },
        then: {
          text: `The packet's lock is a beautiful thing and your Breach Spike is not, but it works. Inside is a list of names: cooks, tutors, a junior archivist, a groom of the stables. Lirath informants, every one of them living inside a Vellis household. Some have children listed beside them. You cannot un-read it.`,
          choices: cipherList,
        },
      },
    ],
  },

  {
    id: 'twinhouses.inspection',
    title: 'Inspection by the Crown',
    text: `A Vellis picket cruiser sits across the beacon like a bar across a door: crimson enamel over a great deal of armour.

"Vessel {ship}, you are in the Crown's lanes," says an officer with an excellent haircut. "House Vellis has reason to believe Lirath couriers are using independent ships to move intelligence. Lower your shields and receive our inspectors. Innocent ships have nothing to fear and will be compensated for the delay."

He pauses. "Ships that are not innocent will also be compensated. In a sense."`,
    pool: { factions: ['vellis'], weight: 3, hostile: true },
    choices: [
      {
        text: 'Lower your shields and let them search.',
        req: { notFlag: 'twinhouses.carrying_cipher' },
        then: {
          text: `Vellis inspectors are polite and thorough, and leave everything exactly where they found it, slightly straighter. They find nothing, because there is nothing to find. The officer compensates you to the scrap, as promised, and wishes you a pleasant journey through Vellis space.`,
          effects: { loot: 'low', rep: { vellis: 1 } },
        },
      },
      {
        text: 'Lower your shields and let them search.',
        req: { flag: 'twinhouses.carrying_cipher' },
        then: {
          text: `It takes the inspectors eleven minutes to find the packet. They don't open it. They don't need to. The officer looks at it, then at you, with something close to pity.

"Lirath uses people like you," he says, "because they know we'll kill people like you." The picket's guns come up.`,
          effects: { unflag: 'twinhouses.carrying_cipher', rep: { vellis: -2 } },
          fight: { template: 'cruiser', strength: 1, surrender: true },
        },
      },
      {
        text: 'Refuse the inspection.',
        then: {
          text: `"Regrettable," says the officer, and seems to mean it. "House Vellis will note that you were offered courtesy." The cruiser's batteries swing toward you with a ponderous, expensive grace. Somewhere on its bridge, someone is already writing your name into a very old book.`,
          effects: { rep: { vellis: -2 } },
          fight: { template: 'cruiser', strength: 0, surrender: true },
        },
      },
      {
        text: '(Ombrel) Have {sp:ombrel} hide the packet inside a bulkhead.',
        req: { species: 'ombrel', flag: 'twinhouses.carrying_cipher' },
        then: {
          text: `{sp:ombrel} takes the packet, steps halfway into the cargo bay wall, and comes back out empty-handed. The inspectors search for an hour and find dust.

"Phase-walkers," the officer says sourly, when he finally notices {sp:ombrel}. "Of course." He can prove nothing. He compensates you anyway, to the scrap, because the rules say so.`,
          effects: { loot: 'low' },
        },
      },
    ],
  },

  {
    id: 'twinhouses.other_half',
    title: 'The Other Half',
    text: `The relay is a Lirath pleasure-barge drifting at the beacon with its lights low and music playing. A Lirathi in a dark coat meets you at the airlock with both hands visible, which is a courtesy in Lirath and an insult in Vellis.

"The packet, Captain?" She doesn't reach for it. She waits to be offered. "The other half of your fee is aboard. So is a glass of something very old, if you'd like it. The Younger Line takes care of those who take care of it."

Behind her, a dozen people are laughing in the way people laugh when every one of them is a spy.`,
    pool: { factions: ['lirath'], weight: 6, once: true, req: { flag: 'twinhouses.carrying_cipher' } },
    choices: [
      {
        text: 'Hand it over.',
        then: {
          text: `She takes the packet with a small bow and checks the seal with one fingertip. Whatever she finds there, she does not mention. The rest of your fee is generous, the glass of something old is better, and you leave with the strong sense of having been weighed, measured and filed.`,
          effects: { loot: 'mid', rep: { lirath: 2 }, unflag: 'twinhouses.carrying_cipher' },
        },
      },
      {
        text: "Ask what's in it first.",
        then: {
          text: `She smiles as if you have asked something charming. "People's lives," she says. "Some of them will be saved by it. Some of them will be spent." She waits, unhurried. "Both, often. The packet, Captain?"`,
          choices: [
            {
              text: 'Hand it over.',
              then: {
                text: `She takes it with a nod that might be approval. "Most captains don't ask," she says. "The ones who ask and deliver anyway are the ones we call again." The fee is generous. You are not sure you want to be called again.`,
                effects: { loot: 'mid', rep: { lirath: 2 }, unflag: 'twinhouses.carrying_cipher' },
              },
            },
            {
              text: 'Keep it.',
              then: {
                text: `"Then we'll take it," she says, without any change of tone, and steps back through the airlock. The music on the barge stops. Its pleasure-lights go dark one by one, and the gunports behind them do not.`,
                effects: { rep: { lirath: -3 }, unflag: 'twinhouses.carrying_cipher' },
                fight: { template: 'gunship', strength: 0, surrender: true },
              },
            },
          ],
        },
      },
    ],
  },

  {
    id: 'twinhouses.defector',
    title: 'The Defector',
    speaker: { name: 'Aster Vellis', species: 'vellisian', faction: 'vellis' },
    text: `A Vellis pleasure-yacht, very fast and badly flown, skids into the beacon with two crimson corvettes on its tail.

"Please," says its only passenger. She is perhaps twenty, tattooed in fresh lineage-gold, and still wearing a ball gown. "My name is Aster Vellis. My uncle put my name on the list of hunters for the Heir. I won't do it. I won't kill a cousin for a chair." She glances at her sensors. "I can fly. Badly. I can shoot. Somewhat. Please."

The corvettes hail you: hand over the girl, and House Vellis will remember your courtesy. Refuse, and it will remember that too.`,
    pool: { factions: ['vellis'], weight: 2, hostile: true, once: true },
    choices: [
      ...asterChoices,
      {
        text: '(Yssari) Let {sp:yssari} listen to her.',
        req: { species: 'yssari' },
        then: {
          text: `{sp:yssari} flickers a troubled amber. "Most of it is true. She will not hunt the Heir." A pause. "The lie is *won't*. She *can't*. She already tried, and missed, and now they want her back to explain why."

Aster hears this through the open channel and stops pretending to be brave. She is only crying now.`,
          choices: asterChoices,
        },
      },
      {
        text: '(Lirathi) {sp:lirathi} recognises the yacht.',
        req: { species: 'lirathi' },
        then: {
          text: `{sp:lirathi} goes very still. "That's the *Saltmarsh*. Her family's yacht. We were betrothed once, when we were nine, for a treaty that fell through when we were ten." They look at you. "I'll fly her watch if you take her aboard. And if either House hears we're on one ship, we'll both be in a great deal of trouble."`,
          effects: { crew: { species: 'vellisian', name: 'Aster Vellis' }, rep: { vellis: -2 }, flag: 'twinhouses.betrothed' },
          fight: { template: 'fighter', strength: -1, flee: true },
          win: {
            text: `When it is over, Aster and {sp:lirathi} stand at opposite ends of the galley and stare at each other as if the last eleven years were a bad joke. Then Aster laughs, and {sp:lirathi} almost does. The rest of the crew decides, collectively, to eat somewhere else.`,
          },
        },
      },
    ],
  },

  {
    id: 'twinhouses.old_blood',
    title: 'Old Blood',
    text: `You are barely through the jump when every screen on the ship lights crimson and indigo at once. A herald-buoy is broadcasting both Houses' proclamations of renewed feud on every band, as they do each year on the anniversary of the compact's breaking.

It reads the names of the dead. Both lists.

By the time it reaches the end, {sp:vellisian} and {sp:lirathi} are in the corridor outside the galley, and nobody is sure who threw the first punch. Both are bleeding. Both are still standing. Both are looking at you.`,
    pool: { factions: ['vellis', 'lirath'], weight: 6, once: true, req: { species: 'vellisian', any: [{ species: 'lirathi' }] } },
    choices: [
      {
        text: 'Let them settle it. Formally.',
        random: [
          {
            weight: 2,
            text: `They fight to first blood under the old rules, with you as reluctant second to both. It is over in ninety seconds. {sp:vellisian} wins, or {sp:lirathi} lets them; it is impossible to say which, and neither will tell you. They shake hands afterwards like strangers at a funeral. It holds, for now.`,
            effects: { log: 'Seconded a Vassirin duel in the corridor outside the galley.' },
          },
          {
            weight: 1,
            text: `It does not stop at first blood. By the time you get the door open, {sp:lirathi} has already packed a bag. "I won't sleep on a ship with that," they say, and leave at the next station. {sp:vellisian} says nothing at all, and for weeks afterwards will not look at the empty bunk.`,
            effects: { loseCrew: 'lirathi' },
          },
          {
            weight: 1,
            text: `It does not stop at first blood. When it is over, {sp:vellisian} wipes their face, salutes you with exact formality, and resigns. "A Vellis does not serve beside the ones who killed my grandfather," they say. They leave at the next station, and do not look back once.`,
            effects: { loseCrew: 'vellisian' },
          },
        ],
      },
      {
        text: 'Lock them in separate rooms until the broadcast ends.',
        then: {
          text: `You separate them. It takes three crew and a fire extinguisher. For two days the ship runs on rotations designed so they never share a corridor. It is inefficient and it works.

On the third day {crew} finds them both in the galley at four in the morning, not speaking, drinking from the same pot of tea.`,
          effects: { hull: -1 },
        },
      },
      {
        text: '(Seren) {sp:seren} floats between them.',
        req: { species: 'seren' },
        then: {
          text: `{sp:seren} drifts into the corridor and simply stays there, warm-lit and humming, between the two of them. Neither will strike through a Seren. Neither will strike around one either; it would be rude.

Eventually they both sit down on the deck. {sp:seren} tends their cuts and asks them, gently, to say the names of their dead aloud. They take turns.`,
          effects: { flag: 'twinhouses.truce', log: 'A Vellisian and a Lirathi read the names of their dead together, aboard this ship.' },
        },
      },
    ],
  },

  {
    id: 'twinhouses.masque',
    title: "The Masque at Hollin's Rest",
    text: `Neutral ground: an orbital pavilion called Hollin's Rest, where by four-hundred-year-old treaty no Vellis or Lirath blade may be drawn. Tonight it hosts a masked ball, and because neutral captains are fashionable this season, you are invited.

The music is lovely. The masks fool nobody. Within an hour a gentleman in a crimson half-mask has offered you a great deal of scrap to lift a cipher-key from a Lirath attaché's wrist. A lady in an indigo veil has offered almost exactly the same sum for a Vellis seating plan.

Neither seems surprised when you mention the other.`,
    pool: { factions: ['vellis', 'lirath'], weight: 2 },
    choices: [
      {
        text: 'Lift the cipher-key for Vellis.',
        random: [
          {
            weight: 3,
            text: `You ask the attaché to dance, compliment her bracelet, and leave with it. She never feels a thing. The crimson gentleman pays in a back corridor and kisses your hand, which you could have done without. Lirath will change its codes by morning. That was never really the point.`,
            effects: { loot: 'mid', rep: { vellis: 2, lirath: -2 } },
          },
          {
            weight: 1,
            text: `A hand closes on your wrist halfway through the second waltz. The attaché smiles at you over it. "Neutral ground," she says pleasantly. "No blades drawn. Do enjoy the rest of your evening." A Lirath frigate follows you out of the pavilion and opens fire the moment you cross the treaty line.`,
            effects: { rep: { lirath: -2 } },
            fight: { faction: 'lirath', template: 'scout', strength: 0, flee: true },
          },
        ],
      },
      {
        text: 'Lift the seating plan for Lirath.',
        random: [
          {
            weight: 3,
            text: `The seating plan is in a steward's pocket, and the steward is easily distracted by a spilled drink. The indigo lady pays without a word and vanishes into the crowd. Tomorrow, somewhere in Vellis, a great many people will discover who was seated beside whom, and why.`,
            effects: { loot: 'mid', rep: { lirath: 2, vellis: -2 } },
          },
          {
            weight: 1,
            text: `The steward turns out to be a Crown's Lance officer, and very good with his hands. He escorts you to your airlock with impeccable manners. "Neutral ground ends at the treaty buoy," he says. "I'd hurry." A crimson corvette is waiting at the buoy.`,
            effects: { rep: { vellis: -2 } },
            fight: { faction: 'vellis', template: 'fighter', strength: 0, flee: true },
          },
        ],
      },
      {
        text: 'Just dance.',
        then: {
          text: `You dance. You are not good at it. A Vellis matron and a Lirath admiral both tell you so, separately, and then find themselves laughing at the same joke at your expense. You leave with a great deal of gossip, including where every picket in the sector will be next week.

At the far end of the room, for one song, a crimson mask and an indigo mask dance together. Everyone pretends not to see.`,
          effects: { reveal: 'map' },
        },
      },
      {
        text: '(Ombrel) Send {sp:ombrel} through the walls for both.',
        req: { species: 'ombrel' },
        random: [
          {
            weight: 2,
            text: `{sp:ombrel} comes back before the second waltz with the cipher-key in one pocket and the seating plan in the other. You sell each to the other side's buyer at a premium. Neither will ever know, until they compare notes, which in Vassirin is roughly a matter of days.`,
            effects: { loot: 'high', rep: { vellis: -1, lirath: -1 } },
          },
          {
            weight: 1,
            text: `{sp:ombrel} steps out of a wall and straight into another Ombrel, wearing Lirath indigo, who had exactly the same idea. They regard each other in silence. Then the Lirath spy calls the guards. You make your airlock with seconds to spare and a Lirath frigate on your tail.`,
            effects: { rep: { lirath: -2 } },
            fight: { faction: 'lirath', template: 'scout', strength: 0, flee: true },
          },
        ],
      },
    ],
  },

  {
    id: 'twinhouses.lance_contract',
    title: "The Crown's Lance Is Hiring",
    text: `A recruiter's beacon offers work in four languages under one tasteful crest. Its officer is a cheerful Sapien who runs contracts for the Crown's Lance and has a job that suits a ship your size.

"A Lirath courier is due through here within the hour. Light, fast, lightly crewed. We'd like it not to arrive. Disable it, take its cargo, and the Lance pays double the usual. Destroy it, and" — he coughs — "the Lance still pays.

"Oh, and Captain? Lirath will know it was you. They always do. Price that in."`,
    pool: { factions: ['vellis'], weight: 3, hostile: true },
    choices: [
      {
        text: 'Take the contract.',
        then: {
          text: `The courier comes through on schedule, a slim indigo dart with more engine than hull. It sees you, understands immediately, and runs for the jump point. You have perhaps a minute before it gets there and the Lance's money goes with it.`,
          effects: { rep: { vellis: 1, lirath: -2 } },
          fight: { faction: 'lirath', template: 'scout', strength: 0, flee: true, surrender: true },
          win: {
            text: `The courier's cargo is a single sealed crate and a great deal of very good coffee. The Lance pays double, as promised, and the recruiter shakes your hand. That night, someone sends you an indigo card with no message on it at all.`,
            effects: { loot: 'mid', rep: { vellis: 1 } },
          },
          fled: {
            text: `The courier slips your guns and jumps clean away. The Lance pays half, as specified in some very small print you did not read, and the recruiter is philosophical about it. "They're slippery," he says. "That's rather the whole House."`,
            effects: { loot: 'low' },
          },
        },
      },
      {
        text: 'Warn the courier on a tight-beam.',
        then: {
          text: `The courier never arrives. A week later, a message finds you in clean indigo type: *The Younger Line remembers its friends.* The Lance recruiter, who can do arithmetic, is a good deal less cheerful, and makes a note of your hull number with visible care.`,
          effects: { rep: { lirath: 2, vellis: -1 } },
        },
      },
      {
        text: 'Decline and move on.',
        then: {
          text: `The recruiter shrugs. "Someone else will." Within the hour the courier arrives, and within two the recruiter's beacon is advertising a fresh vacancy. You are not sure whether that means someone else took the job or that the courier won. You decide not to find out.`,
        },
      },
      {
        text: "(Lirathi) Show {sp:lirathi} the courier's flight plan.",
        req: { species: 'lirathi' },
        then: {
          text: `{sp:lirathi} reads it and laughs once. "That isn't a courier. It's a decoy. It's empty. Lirath runs it through here every month so the Lance spends money hunting it." They tap the screen. "The real packets go through on the grain barge. Nobody ever searches the grain barge."`,
          choices: [
            {
              text: 'Tell the Lance about the grain barge.',
              then: {
                text: `The recruiter listens, goes pale, and then very happy. The Lance pays you three times the contract for the information. {sp:lirathi} watches the transaction without comment, then goes and sits alone in the engine room for the rest of the shift.`,
                effects: { loot: 'high', rep: { vellis: 2, lirath: -3 } },
              },
            },
            {
              text: "Take the Lance's advance and chase the decoy, slowly.",
              then: {
                text: `You take the advance, fire a few respectful shots at an empty courier, and let it outrun you. The Lance pays half, grumbling. {sp:lirathi} grins for the rest of the day. Somewhere, a grain barge passes unremarked, as it always has.`,
                effects: { loot: 'low', rep: { lirath: 1 } },
              },
            },
          ],
        },
      },
    ],
  },

  {
    id: 'twinhouses.doors_open',
    title: 'Doors Open',
    speaker: { name: 'White Cipher (unseen)', faction: 'lirath' },
    text: `Every door on {ship} opens at once. Then every door closes. Then the lights dim to a tasteful indigo.

"Forgive the theatre," says a voice from your own intercom, as a Lirath frigate drifts out of the beacon moon's sensor shadow. "We find it saves time. Spymistress Ione Lirath sends her regards, and a question. You have been out toward the Verge. Have you seen the Heir? Iolen Vellis-Lirath. Forties. Handsome, in a ruined way. Usually drunk, never slow."

You have not. Something tells you that will not be the end of it.`,
    pool: { factions: ['lirath'], weight: 3, hostile: true, req: { not: { ship: 'half_crown' } } },
    choices: [
      {
        text: "Tell the truth: you've never seen them.",
        random: [
          {
            weight: 2,
            text: `A pause, while someone runs your answer through an engine much cleverer than you. "Thank you, Captain. Truthfully, the most common answer." Your doors return to your control. A small payment appears in your account for your time. Lirath is polite to the useful, even when they are useless.`,
            effects: { loot: 'low' },
          },
          {
            weight: 1,
            text: `"Everyone says that," the voice remarks. "Some of them are lying, and you have a very honest face." Your weapons go offline, one by one. Theirs do not. "Let's continue this somewhere more candid."`,
            fight: { template: 'gunship', strength: 0, surrender: true },
          },
        ],
      },
      {
        text: 'Invent a sighting. Send them somewhere far away.',
        random: [
          {
            weight: 1,
            text: `You describe a bar on a rim station in loving detail, including the Heir's drink order. A pause. "How specific," says the voice, pleased. Your doors come back and a payment arrives. Somewhere, a Lirath team will spend a month in a bar that does not exist. You hope.`,
            effects: { loot: 'mid', rep: { lirath: 1 } },
          },
          {
            weight: 2,
            text: `"Interesting," says the voice. "We had someone in that bar yesterday. The Heir was not drinking there, and neither, Captain, were you." Every door on the ship locks at once, and the frigate's guns come up.`,
            effects: { rep: { lirath: -2 } },
            fight: { template: 'gunship', strength: 0, surrender: true },
          },
        ],
      },
      {
        text: '(Breach Spike) Spike them back.',
        req: { system: 'hacking' },
        then: {
          text: `Your Breach Spike punches into the frigate while its voice is still talking. Their doors open. Their lights go a cheerful green. There is a long silence on the channel.

"Well," the voice says at last, amused despite itself. "Mutual courtesy, then." Both ships let go at the same instant. They leave a small payment, for the professional pleasure.`,
          effects: { loot: 'low', rep: { lirath: 1 } },
        },
      },
      {
        text: '(Lirathi) Let {sp:lirathi} answer in cipher-cant.',
        req: { species: 'lirathi' },
        then: {
          text: `{sp:lirathi} speaks four words of Lirath service cant, the kind taught only to children of the Younger Line. The voice stops. Then: "Cousin. You might have said."

Your doors come back. "If you do see the Heir," the voice adds, "tell them their aunt is not angry. Tell them exactly that. She will know if you change a word."`,
          effects: { rep: { lirath: 1 }, codex: 'lirath' },
        },
      },
    ],
  },

  {
    id: 'twinhouses.duelling_ground',
    title: 'The Duelling Ground',
    text: `A small dark asteroid hangs at the beacon, honeycombed with tombs. Four thousand years of Vassirin duellists are buried here: Vellis dead on the sunward face, Lirath dead on the night side, and a narrow ridge between them where nobody's bones lie.

The groundskeeper is an elderly Drevant named Patience-of-Rust who has tended both halves for sixty years. Since the Collapse neither House has paid for the upkeep, and the tomb-lights are failing one by one.

"They'd hate to be forgotten," the Drevant says. "Both lots. They'd hate it more than they hated each other."`,
    pool: { factions: ['vellis', 'lirath'], weight: 2 },
    choices: [
      {
        text: 'Pay for a year of tomb-lights.',
        req: { scrap: 30 },
        then: {
          text: `Patience-of-Rust takes the scrap with all three hands and bows with their heat-mask off, which you are told is a rare honour. As you leave, the tomb-lights come up again across both faces of the rock, crimson and indigo, until from far enough away the asteroid glows the colour of a bruise.`,
          effects: { scrap: -30, rep: { vellis: 1, lirath: 1 } },
        },
      },
      {
        text: "Salvage the grave goods. The dead don't need duelling pistols.",
        then: {
          text: `The tombs are rich: ceremonial blades, inlaid sidearms, a few genuinely good ship-weapons buried with captains who wanted them handy. Patience-of-Rust does not stop you. They stand on the ridge with their heat-mask on and watch.

Word of this will reach both Houses. It may be the first thing they have agreed on in forty years.`,
          effects: { loot: 'high', rep: { vellis: -2, lirath: -2 } },
        },
      },
      {
        text: '(Vellisian) {sp:vellisian} asks to walk the ridge.',
        req: { species: 'vellisian' },
        then: {
          text: `On the ridge where no one is buried, someone is buried. A small stone, a single name with no House attached, and fresh flowers laid on it: one crimson, one indigo.

{sp:vellisian} reads the name and goes quiet. "Hannar," they say. "He died in a duel. Nobody would take him on either side." The Drevant only says, "Somebody comes. Every year. I don't ask."`,
          effects: { codex: 'vellis', rep: { vellis: 1 } },
        },
      },
      {
        text: "(Lirathi) {sp:lirathi} asks to read the tomb registers.",
        req: { species: 'lirathi' },
        then: {
          text: `The registers go back four thousand years, and {sp:lirathi} reads cipher the way others breathe. Near the oldest entries they find two duellists, one of each House, buried in the same tomb, centuries before the compact was ever signed. Someone has scrubbed the record and someone else has carefully restored it.

"The houses always say it never happened before," {sp:lirathi} murmurs. "It's happened before."`,
          effects: { codex: 'lirath', rep: { lirath: 1 } },
        },
      },
      {
        text: 'Leave the dead in peace.',
        then: {
          text: `You thank the groundskeeper and go. Behind you, another tomb-light flickers and dies on the night side. Patience-of-Rust climbs up to look at it, slowly, with a ladder older than you are. There are a great many lights left to fail.`,
        },
      },
    ],
  },

  {
    id: 'twinhouses.crossfire',
    title: 'Crossfire',
    text: `A Vellis corvette and a Lirath frigate arrive at the beacon within four seconds of each other, which is either a coincidence or very good spycraft. Both hail you at once, on split screens.

"Captain," says the crimson one. "Fire on the Lirath ship, and the Crown will be generous."

"Captain," says the indigo one. "Fire on the Vellis ship, and the Younger Line will be grateful. Gratitude lasts longer."

Neither is aiming at the other. Both are aiming at you. Whoever you do not choose, it seems, will happily help whoever you do.`,
    pool: { factions: ['vellis', 'lirath'], weight: 3, hostile: true, minSector: 2 },
    choices: [
      {
        text: 'Fire on the Lirath frigate.',
        then: {
          text: `The Vellis captain whoops like a schoolchild and swings in alongside you. The Lirath frigate turns to face you both with a sort of weary professionalism, as if it has done this many times before, which it probably has.`,
          effects: { rep: { vellis: 1, lirath: -2 } },
          fight: { faction: 'lirath', template: 'gunship', strength: 0, surrender: true },
          win: {
            text: `The Vellis corvette salutes you, takes the best of the wreckage for itself, and leaves you a generous share of the rest. "The Crown remembers," its captain says. Lirath, you suspect, remembers better.`,
            effects: { rep: { vellis: 1 } },
          },
        },
      },
      {
        text: 'Fire on the Vellis corvette.',
        then: {
          text: `The Lirath frigate says nothing at all, which is apparently how Lirath expresses delight. It takes a position on your flank and begins very quietly stripping the corvette's shields with ion. The Vellis captain calls you a word that does not translate.`,
          effects: { rep: { lirath: 1, vellis: -2 } },
          fight: { faction: 'vellis', template: 'fighter', strength: 0, surrender: true },
          win: {
            text: `The Lirath frigate thanks you in a single line of indigo text and transfers a fee that is exactly, insultingly fair. Then it jumps without salvaging anything, as if it were never here. Its report, you suspect, will be very thorough about you.`,
            effects: { rep: { lirath: 1 } },
          },
        },
      },
      {
        text: '(Veil) Veil, and let them sort it out.',
        req: { system: 'cloaking' },
        then: {
          text: `You vanish. For a long moment both captains glare at the empty space where you were. Then, because they are who they are, they turn their guns on each other.

It is short and ugly. When it is over there is one limping winner and a great deal of debris. The winner never notices you helping yourself to the rest.`,
          effects: { loot: 'mid' },
        },
      },
      {
        text: 'Refuse both and jump out.',
        req: { fuel: 1 },
        then: {
          text: `You spool up the drive while both captains shout at you. As you jump, they fire on you together, the first thing their Houses have cooperated on in decades. You make it out with fresh scorch marks, a lighter fuel tank, and a story nobody on Vassirin would believe.`,
          effects: { fuel: -1, hull: -3 },
        },
      },
    ],
  },

  {
    id: 'twinhouses.examination',
    title: 'The Examination',
    text: `Your navigation computer greets you by name, which it has never done before, and asks politely whether you are enjoying your voyage.

{crew} traces the intrusion in twenty minutes to a battered skiff at the edge of the beacon, where a Lirathi teenager in a cadet's indigo sash is visibly sweating.

"This is my qualifying examination," she says, when you hail her. "For the White Cipher. I'm supposed to hold your navigation for one hour without being noticed. I have forty-one minutes left. Please. My proctor is watching. My mother is watching. My *grandmother* is watching."`,
    pool: { factions: ['lirath'], weight: 2 },
    choices: [
      {
        text: 'Pretend you never noticed.',
        then: {
          text: `You turn off the intercom and let her keep your navigation for forty-one more minutes. It is a strange feeling, being invisibly steered. When the hour ends your nav computer says *thank you*, and the skiff jumps.

Later you find she left you a gift: a clean chart of this sector, annotated in a careful teenage hand.`,
          effects: { reveal: 'map', rep: { lirath: 1 } },
        },
      },
      {
        text: 'Report her to her proctor.',
        then: {
          text: `You hail the proctor's ship, a Lirath frigate hiding behind the moon. The proctor thanks you gravely and fails the cadet on the spot. Somewhere on the skiff a girl is crying; somewhere on the frigate a grandmother is drafting a very cold letter. Lirath pays for useful information, even unkind information.`,
          effects: { loot: 'low' },
        },
      },
      {
        text: '(Breach Spike) Hack her back and grade her work.',
        req: { system: 'hacking' },
        then: {
          text: `You spike her skiff, open her code, and leave comments. Pointed ones. Her proctor, it turns out, can read them too.

Ten minutes later the proctor hails you. The cadet has passed with distinction, for "surviving contact with a hostile reviewer". She has also asked to serve her field year aboard your ship. Her grandmother has approved.`,
          effects: { crew: { species: 'lirathi', name: 'Cadet Sorrel Lirath' }, rep: { lirath: 1 } },
        },
      },
      {
        text: '(Lirathi) {sp:lirathi} takes over the channel.',
        req: { species: 'lirathi' },
        then: {
          text: `{sp:lirathi} watches the girl for a moment and sighs. "I took that exam. I failed it twice." They spend the next forty minutes coaching her, very quietly, in how to hide an intrusion inside the ship's clock cycle.

She passes. On her way out she salutes {sp:lirathi} like a cousin, and the proctor sends you a fee for your trouble.`,
          effects: { loot: 'low', rep: { lirath: 2 } },
        },
      },
    ],
  },
];

export default events;
