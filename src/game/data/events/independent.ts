import type { EventDef } from '../../types';

// Independents — random pool. Most people in the galaxy belong to no banner.
// They farm moons, run cargo, flee sealed systems and take whatever work
// keeps the lights on. As the Gates fail, more of them are armed.

const events: EventDef[] = [
  // ───────────────────────────── hostile ─────────────────────────────
  {
    id: 'independent.desperate_colonists',
    title: 'Farmers with Guns',
    text: `The ship blocking your path was a crop-hauler once. Someone has bolted a mining laser to its nose and a second one, crookedly, to its belly. Its hail is answered by a woman with soil under her nails and a child on her hip.\n\n"We're from Thessen's Field. Our Gate sealed in the spring. We ate the seed stock in the summer." She isn't shouting. She sounds like she has explained this many times, to many ships, and liked none of the answers. "We need food, fuel, parts. We don't want to hurt you. We will, though. I'm sorry. I'll be sorry after, too."\n\nBehind her, someone is coaching a teenager on how to aim.`,
    pool: { factions: ['independent', 'consilium', 'concordat'], weight: 3, hostile: true, maxSector: 6 },
    choices: [
      {
        text: `Give them supplies.`,
        then: {
          text: `You transfer fuel, ration stock and a crate of spares. The woman watches it come aboard without saying anything at all. Then she sets the child down and salutes you, badly, the way someone salutes who has only seen it done on broadcasts. The crooked laser powers down. "Thessen's Field won't forget," she says.`,
          effects: { fuel: -2, scrap: -15, rep: { independent: 2 } },
        },
      },
      {
        text: `(Seren) Let {sp:seren} speak to them.`,
        req: { species: 'seren' },
        then: {
          text: `{sp:seren} glows into frame, warm and gold, and says nothing for a moment. Then they ask about the child's cough — they can hear it over the channel — and whether anyone aboard has slept. Twenty minutes later the hauler's guns are cold and its people are crowding your airlock for medical help instead of plunder. It costs less than a fight would have.`,
          effects: { scrap: -10, rep: { independent: 2 }, log: 'A hungry hauler came for plunder and left with medicine.' },
        },
      },
      {
        text: `(Fabricator) Build them what they need from your scrap.`,
        req: { system: 'fabricator' },
        then: {
          text: `Your fabricator grinds through scrap for an hour and turns out seed-drills, filter cartridges and two crates of nutrient paste that taste the way regret sounds. It isn't a harvest. It's enough to reach the next Drift ark. The woman laughs for the first time when she tastes the paste. "Awful," she says. "Thank you."`,
          effects: { scrap: -20, rep: { independent: 1 } },
        },
      },
      {
        text: `Refuse, and warn them off.`,
        then: {
          text: `"I know," she says. "Everyone does." The crooked laser on the hauler's belly swings round. The teenager on the nose gun fires early, the way teenagers do, and misses, and the whole sorry battle begins with a sound like an apology.`,
          fight: { faction: 'independent', template: 'freighter', strength: -1, surrender: true, flee: true },
          win: {
            text: `The hauler breaks apart. Afterwards there is a lifepod, and in it the child, alone, bundled in an adult's coat. You take them to the next station with a hab office and leave them there with a name tag and the coat. Nobody aboard talks about it.`,
            effects: { rep: { independent: -1 }, loot: 'low' },
          },
          surrender: {
            text: `The woman surrenders the moment her hull is breached, hands up, child behind her. "Take the ship," she says. "Leave us the pod." You leave them the pod, some rations, and the hauler. You take nothing at all, and still feel like a thief.`,
          },
          fled: {
            text: `The hauler breaks off and limps away, its laser smoking, toward a beacon where some other ship will have to make the same choice you just made. You hope they choose better. You suspect they won't, and that it won't matter much either way.`,
          },
        },
      },
    ],
  },
  {
    id: 'independent.mistaken_identity',
    title: 'A Ship Matching Your Description',
    text: `A mercenary gunship drops in front of you, *Hard Bargain* stencilled across its prow, and its captain — a Mhirsa with grey in her fur and a professional's total lack of interest — hails without preamble.\n\n"Contract's for a light vessel matching your class, your drive signature and your paint. Somebody wants it disabled and its cargo delivered." She checks something off-screen. "You're not carrying what they said you'd be carrying. I can see that. I don't care. Contract says *matching your description*. You match." A shrug. "Nothing personal. Rent's due."`,
    pool: { factions: ['independent', 'blackvein', 'verge', 'consilium'], weight: 2, hostile: true },
    choices: [
      {
        text: `Outbid the contract.`,
        req: { scrap: 35 },
        then: {
          text: `You name a number. She names a bigger one. You meet somewhere in the middle, which is where mercenaries live. "Pleasure," she says, and sends a contract-void notice to whoever hired her. "For what it's worth, it was a Verge factor. Somebody owes somebody money. It wasn't you. You just look like it."`,
          effects: { scrap: -35 },
        },
      },
      {
        text: `(Mhirsa) Let {sp:mhirsa} talk to her.`,
        req: { species: 'mhirsa' },
        then: {
          text: `{sp:mhirsa} says something in clipped Compact dialect, and the mercenary's ears flatten, then lift. The conversation that follows is short, fierce and incomprehensible. At the end she laughs, a real laugh, and voids the contract. "Their grandmother and mine were in the same Freehold cell," she tells you. "Small galaxy. Getting smaller every day."`,
          effects: { rep: { mhirsa: 1 } },
        },
      },
      {
        text: `(Sensors) Show her who actually matches the description.`,
        req: { system: 'sensors', systemLevel: 2 },
        then: {
          text: `Your long-range sensors find the real target two beacons away, idling, its paint and drive signature identical to yours down to the scratches. You send her the track. She grunts and turns her gunship toward it. "Huh. Somebody's been copying you." That is not, on reflection, a comforting thought to take into the next jump.`,
          effects: { log: 'Somewhere out there, a ship is wearing your face.' },
        },
      },
      {
        text: `Fight.`,
        then: {
          text: `"Fine," says the mercenary, and the *Hard Bargain*'s gun crews, who are paid by the hour, settle in comfortably. You get the impression that, for them, this is the easy part of the job, and the paperwork afterwards will be the hard part.`,
          fight: { faction: 'independent', name: 'Hard Bargain', template: 'gunship', strength: 0, surrender: true },
          win: {
            text: `The *Hard Bargain* goes dark. In its systems you find the contract: a Verge escrow account, a description that would fit a thousand ships, and a payment large enough to explain why nobody asked questions. You keep the account number. You might need it someday.`,
            effects: { loot: 'mid' },
          },
          surrender: {
            text: `The mercenary offers terms like someone who has offered them before: contract voided, her stores for her life. "No hard feelings," she says. "I'll tell them the description was wrong." She sounds rather pleased to have the excuse.`,
            effects: { loot: 'mid' },
          },
        },
      },
    ],
  },
  {
    id: 'independent.salvage_feud',
    title: 'The Ruck and Sallow Claim',
    text: `A dead Consilium troop carrier hangs at the beacon, gutted by something that came through a Gate with it. Two salvage tugs are clamped to opposite ends of its hull, and two families are screaming at each other over an open channel about whose it is.\n\nThe Rucks — five generations of salvagers, three of them currently on the channel — say they found it first. The Sallows — a mother and four very large sons — say they found it first and the Rucks moved their buoy. Both sides have welding torches. Both sides have, it seems, mounted guns on their tugs very recently.\n\n"You!" both matriarchs shout at once. "Tell them!"`,
    pool: { factions: ['independent', 'consilium', 'blackvein', 'drift'], weight: 2, hostile: true },
    choices: [
      {
        text: `Side with the Rucks.`,
        then: {
          text: `You tell the Sallows the Rucks were here first. Mother Sallow says a word you've never heard a grandmother say, and her four sons fire up their tug's guns with a speed that suggests they've been hoping for this all morning.`,
          fight: { faction: 'independent', template: 'fighter', strength: -1, flee: true },
          win: {
            text: `The Sallows' tug breaks off and limps away, leaking curses. The Rucks give you a share of the carrier and three generations of thank-yous, each longer than the last. The youngest Ruck, who is perhaps nine, gives you a bolt. It is, she assures you, a very good bolt.`,
            effects: { loot: 'mid', rep: { independent: 1 } },
          },
          fled: {
            text: `The Sallows break off and run, their mother still shouting. The Rucks cheer. You get a share of the carrier and a long, loud history of the Ruck family's grievances, which predates the Collapse by about a century and shows no sign of ending.`,
            effects: { loot: 'low' },
          },
        },
      },
      {
        text: `Side with the Sallows.`,
        then: {
          text: `You tell the Rucks their buoy was moved — you can see the drag marks. Grandmother Ruck swears, and three generations of Rucks swing their tug's battered cannon round in one movement, as though they've drilled it every evening after supper.`,
          fight: { faction: 'independent', template: 'gunship', strength: -1, flee: true },
          win: {
            text: `The Rucks fall back, grumbling, toward the next wreck and the next claim. Mother Sallow pays you in salvage and in a hug from each of her four sons, which you survive, narrowly. "Fair witness," she says. "Rare these days."`,
            effects: { loot: 'mid', rep: { independent: 1 } },
          },
          fled: {
            text: `The Rucks break off and run for the next wreck, all three generations shouting at once. Mother Sallow pays you a share and tells you, at length, what she thinks of the Rucks. It takes most of an hour. She is not finished when you leave.`,
            effects: { loot: 'low' },
          },
        },
      },
      {
        text: `(Drevant) Have {sp:drevant} read the hull for who cut first.`,
        req: { species: 'drevant' },
        then: {
          text: `{sp:drevant} reads the cold hull's heat-history the way other people read a page. "Both," they announce. "Within six minutes. The Rucks cut first at the bow. The Sallows cut first at the stern. It is a very big ship." A long, stunned silence. Then both matriarchs start laughing. They split it down the middle, and each gives you a share for the trouble.`,
          effects: { loot: 'mid', rep: { independent: 2 } },
        },
      },
      {
        text: `Leave them to it.`,
        then: {
          text: `You leave them to it. As you jump, the two tugs are still clamped to the carrier, still screaming, and the carrier itself — a troop ship with two hundred berths and nobody in them — turns slowly between them like a bone between two dogs.`,
        },
      },
    ],
  },
  {
    id: 'independent.rim_militia',
    title: 'The Militia of Nobody',
    text: `The ships that surround you wear three coats of paint: Consilium grey under Concordat black under fresh, hand-slapped rust-red. Their leader hails from a corvette whose hull still bears a Plenary registry number, scored through.\n\n"Ninth Periphery Militia. Or we were. The Consilium left us. The Concordat taxed us, conscripted our children, and left us too." He's a big Drevant in a mended uniform, heat-mask cracked. "So now we tax. Nobody's coming to stop us, because nobody's coming at all." He doesn't sound proud. He sounds like a man reading his own epitaph. "Fuel and munitions. Then go wherever you're going. Somewhere still lit, I hope."`,
    pool: { factions: ['independent', 'consilium', 'concordat'], weight: 2, hostile: true, minSector: 4 },
    choices: [
      {
        text: `Pay them.`,
        then: {
          text: `You pay. The Drevant doesn't thank you. He sends you, unasked, a chart of the beacons in this sector — the live ones, the dangerous ones, the ones where the Collapse has already been. "We used to patrol all of them," he says. "Now we just remember them."`,
          effects: { fuel: -2, missiles: -2, reveal: 'map' },
        },
      },
      {
        text: `(Spinal Mount) Let them see down your spinal mount.`,
        req: { system: 'artillery' },
        then: {
          text: `You bring the spinal mount's long barrel to bear on the corvette's bridge. The militia captain looks at it a long time. "Consilium yard work," he says at last, almost fondly. "We had one of those, once." He waves his ships aside. "Go on. We'll tax someone smaller." He sounds very, very tired.`,
        },
      },
      {
        text: `(Medbay) Offer to treat their wounded instead of paying.`,
        req: { system: 'medbay' },
        then: {
          text: `Half the militia's crews carry wounds nobody has had supplies to treat for months. You run them through your medbay in shifts for most of a day. When it's done, the captain shakes your hand with all three of his. "Toll's paid," he says. "More than paid." He gives you munitions from his own stores.`,
          effects: { missiles: 2, rep: { independent: 2 } },
        },
      },
      {
        text: `Fight.`,
        then: {
          text: `"I thought you might," says the Drevant, without anger. His ships tighten round you in old Plenary gunnery drills, executed by people who have had a great deal of practice lately and very little else to do with their days.`,
          fight: { faction: 'independent', template: 'cruiser', strength: 1, surrender: true },
          win: {
            text: `The corvette goes dark with its old Plenary number still glowing on the hull. In its stores you find a folded Consilium flag and a Concordat one, both carefully pressed. You don't know which they would want you to keep. You leave them both.`,
            effects: { loot: 'high' },
          },
          surrender: {
            text: `The Drevant surrenders with something like relief. "Take what you need," he says. "Then tell someone we're out here. Anyone. We used to be somebody's." You take his stores, and promise, and are not sure who you could possibly tell.`,
            effects: { loot: 'mid', log: 'Promised to tell someone the Ninth Periphery Militia is still out there.' },
          },
        },
      },
    ],
  },

  // ───────────────────────────── peaceful ─────────────────────────────
  {
    id: 'independent.stranded_transit',
    title: 'Spat Out',
    text: `The distress call is weak, distorted and a very long way from home. "This is the passenger liner *Homeward Maybe*, out of Lisk, bound for Carran. We were mid-transit when the Gate sealed. It — spat us out. We don't know where we are. Our charts don't know where we are."\n\nThey are, your charts tell you, eleven hundred light-years from Lisk, on the wrong side of three sealed Gates. There's no going back. There is only the nearest working beacon, and they have fuel for about a third of the way.\n\nNinety passengers. A purser doing his best. In the background, somebody keeps asking what day it is.`,
    pool: { kind: 'distress', weight: 3, once: true },
    choices: [
      {
        text: `Give them fuel and a chart to the nearest station.`,
        then: {
          text: `You transfer fuel and a carefully plotted chart. The purser repeats the coordinates back three times. He asks what's there. You tell him the truth: people, a market, a long way from Lisk. "Better than nothing," he says, which is what everyone says now, about everything.`,
          effects: { fuel: -2, rep: { independent: 1 } },
        },
      },
      {
        text: `Escort them all the way.`,
        then: {
          text: `It takes four jumps at the liner's crawling pace and costs you fuel you will miss later. When the *Homeward Maybe* finally docks, its ninety passengers stand along the observation ring and watch you go. None of them are home. All of them are somewhere.`,
          effects: { fuel: -3, rep: { independent: 2 }, loot: 'low', log: 'Escorted the Homeward Maybe to a station that was not home.' },
        },
      },
      {
        text: `(Choir) Ask {sp:choir} what the Gate did to them.`,
        req: { species: 'choir' },
        then: {
          text: `{sp:choir} listens to the liner's hull through your sensors for a long time. "The Echo passed through them on the way out," they say. "It was trying to put them somewhere safe. It was very tired." They won't say how they know. But they find, in the static, a thread of resonance toward a lane no chart shows, and the liner follows it out.`,
          effects: { rep: { independent: 2 }, reveal: 'map' },
        },
      },
      {
        text: `Take some of the passengers aboard.`,
        random: [
          {
            weight: 1,
            text: `You can take a handful. The purser chooses the sick and the very old, which is the right choice and a terrible one. Among them is a retired ship's hand who insists on working off their passage, and who turns out to be better at it than half your crew.`,
            effects: { crew: 'random', rep: { independent: 1 } },
          },
          {
            weight: 1,
            text: `You can take a handful. The passengers argue; the purser chooses; eight come aboard, crowded into your galley, quiet and grateful. You drop them at the next station with a working dock. Later, you find a ring on the galley table, with no note.`,
            effects: { loot: 'low', rep: { independent: 1 } },
          },
        ],
      },
      {
        text: `Leave them.`,
        then: {
          text: `You leave them a chart, at least; that costs nothing. The liner's weak signal fades behind you, still asking what day it is, as though the answer might somehow put the Gate back where it was.`,
        },
      },
    ],
  },
  {
    id: 'independent.refugee_flotilla',
    title: 'Where To?',
    text: `Thirty-one ships — ferries, ore haulers, a converted pleasure yacht, a children's hospital barge — have gathered at the beacon in a ragged clump, their running lights blinking out of sync. They are the entire surviving population of a sealed system called Orrin's Rest, and they are trying to decide where to go.\n\nTheir elected spokesperson, a harried Loam with a slate in each hand, hails you as the only ship in range that isn't part of the argument. "There are three offers. The Consilium will process us. The Concordat will feed us. A Drift ark will carry us. Nobody will do all three. You've been out there. Tell us what each one costs."`,
    pool: { factions: ['independent', 'consilium', 'concordat', 'drift'], weight: 2, minSector: 2 },
    choices: [
      {
        text: `Recommend the Consilium.`,
        then: {
          text: `You tell them the truth: the Consilium will process them fairly, slowly and separately, scattering families across a dozen habs by species, skill and medical category. Most will survive. Many will never see each other again. The Loam listens, nods, and turns the flotilla coreward. "Slow," she says, "is still alive."`,
          effects: { rep: { consilium: 1 } },
        },
      },
      {
        text: `Recommend the Concordat.`,
        then: {
          text: `You tell them the truth: the Concordat will feed them, house them together and defend them — and draft every one of them between sixteen and sixty within the year. The Loam is quiet a long time. Then the flotilla turns toward the front. "At least," she says, "we'll be together when they call our numbers."`,
          effects: { rep: { concordat: 1 } },
        },
      },
      {
        text: `Recommend the Drift.`,
        then: {
          text: `You tell them the truth: an ark will carry them, feed them and ask nothing — but the ark will never land again, and neither will they, or their children. The Loam laughs, a sound like spores shaking loose. "We never much liked the ground," she says, and the flotilla turns to meet the long burn.`,
          effects: { rep: { drift: 1 } },
        },
      },
      {
        text: `(Loam) Let {sp:loam} talk with their spokesperson.`,
        req: { species: 'loam' },
        then: {
          text: `{sp:loam} and the spokesperson talk on a slow channel for a long while, two colonies of memory comparing notes. When they're done, the flotilla does something nobody offered: it splits. The old go coreward; the young go to the ark; nobody goes to the front. "We'll keep in touch," the spokesperson says. "We remember things. It's what we do."`,
          effects: { rep: { independent: 2 }, log: "Orrin's Rest chose two futures instead of one." },
        },
      },
      {
        text: `Tell them you don't know.`,
        then: {
          text: `"Nobody does," the Loam says. "That's the trouble with the end of the world. No one's done it before." She thanks you anyway, and the flotilla goes back to arguing. When you jump, thirty-one ships are still deciding what kind of future to have, in the dark between offers.`,
        },
      },
    ],
  },
  {
    id: 'independent.wandering_trader',
    title: 'The Wandering Tam',
    speaker: { name: 'Third Tam', species: 'sapien', faction: 'independent' },
    text: `The *Wandering Tam* is a trading barge that has been six different ships, welded together over sixty years by a Sapien called Tam who is not, she'll tell you, the original Tam. "Third Tam. The first two died. Business doesn't."\n\nHer holds are a museum of the Collapse: crates from sealed systems, currencies that no longer exist, a whole bay of umbrellas from a world whose Gate shut the week after they were made. "Everything's for sale," she says. "I take any money that still spends, and some that doesn't, for sentimental reasons." A small Graven follows her everywhere, polishing things. She introduces it as her business partner.`,
    pool: { factions: ['independent', 'consilium', 'concordat', 'verge', 'drift', 'blackvein'], weight: 3 },
    choices: [
      {
        text: `Browse Tam's holds.`,
        then: {
          text: `Tam walks you through her holds like a curator, telling you where everything came from and who isn't there to want it any more. The prices are fair. The stories are free. You leave with more than you meant to buy, and a small umbrella you never meant to buy at all.`,
          store: { faction: 'independent' },
        },
      },
      {
        text: `(Graven) Let {sp:graven} meet her business partner.`,
        req: { species: 'graven' },
        then: {
          text: `{sp:graven} and Tam's partner regard each other in silence for a long time: two Vyrnari servitors, woken ten thousand years too late. Then they go off together to the bilges and come back four hours later having rebuilt Tam's entire drive manifold. Tam is so moved she gives you a crate of salvage and her best prices.`,
          effects: { loot: 'mid' },
          store: { faction: 'independent' },
        },
      },
      {
        text: `Sell her a keepsake from a sealed system.`,
        then: {
          text: `You hand over a trinket from somewhere that has gone dark — a coin, a ration tin, a postcard. Tam turns it over in her fingers for a long moment and pays you more than it's worth. "Somebody will want to remember," she says. "Eventually, everyone does."`,
          effects: { loot: 'low' },
        },
      },
      {
        text: `Ask about the umbrellas.`,
        then: {
          text: `"Lisk-Under," Tam says. "Rained nine months a year. Lovely umbrellas. Gate shut, factory shut, and everyone who'd want one is on the other side." She hands you one. "Take it. Nobody here will ever need it, so it might as well be you." {crew} carries it everywhere for the rest of the voyage.`,
          effects: { log: 'Acquired an umbrella from Lisk-Under, where it rained nine months a year.' },
        },
      },
    ],
  },
  {
    id: 'independent.hiring_board',
    title: 'The Hiring Board',
    text: `The beacon's free station has a hiring board, a real one, cork and pins, plastered with handwritten notices. *DECKHAND — WILL WORK FOR PASSAGE.* *GUNNER, FORMER CONCORDAT, NO QUESTIONS.* *ENGINEER. ANY SHIP. ANY DIRECTION. PLEASE.*\n\nSince the Gates began to fail, everyone is stranded somewhere. Three of the people who pinned those notices are sitting under the board right now, watching you read: a Cindral with a burn-scarred shell, a Seren glowing faintly with nerves, and something squat and bronze that is either a Graven or a very well-dressed boiler.`,
    pool: { factions: ['independent', 'verge', 'blackvein', 'drift', 'consilium'], weight: 3 },
    choices: [
      {
        text: `Hire the Cindral gunner.`,
        req: { scrap: 30 },
        then: {
          text: `The Cindral's name is Ember-of-Nothing, which they chose themselves after leaving the Concordat. They smell faintly of hot slag and laugh at everything. On their first day aboard they set fire to the galley on purpose, to show you they could put it out with their bare hands. They can.`,
          effects: { scrap: -30, crew: { species: 'cindral', name: 'Ember-of-Nothing' } },
        },
      },
      {
        text: `Hire the Seren.`,
        req: { scrap: 30 },
        then: {
          text: `The Seren drifts aboard in a column of warm light and immediately heals a cut on {crew}'s thumb that {crew} hadn't noticed. Their name is Tidewarm. They will not fight. They are very clear about this, and equally clear that they'll stand between you and anything that does.`,
          effects: { scrap: -30, crew: { species: 'seren', name: 'Tidewarm' } },
        },
      },
      {
        text: `Hire the Graven.`,
        req: { scrap: 30 },
        then: {
          text: `The Graven has no name, only a maintenance designation in a script nobody alive can read. It follows you aboard, walks straight to your most damaged system, and begins repairing it with a patience older than languages. It will not touch the helm or the guns. It doesn't explain why.`,
          effects: { scrap: -30, crew: 'graven' },
        },
      },
      {
        text: `(Yssari) Have {sp:yssari} vet the candidates.`,
        req: { species: 'yssari' },
        then: {
          text: `{sp:yssari} talks to each candidate for a few minutes. "The Cindral's lying about deserting — they were discharged for setting fires. The Seren's lying about having references. The Graven can't lie." A hesitation. "The Cindral's also lying about not being afraid. Hire them. They need it most." You do, and the Cindral, grinning, waives their fee.`,
          effects: { crew: { species: 'cindral', name: 'Ember-of-Nothing' } },
        },
      },
      {
        text: `Pin up a notice of your own.`,
        then: {
          text: `You pin up a notice — *SHIP. HEADING ONWARD. ROOM FOR ONE.* — and by the time you've refuelled it has been answered by a quiet stranger with one bag and a long story they don't want to tell. They sign on for passage and a share, and they're good at what they do.`,
          effects: { crew: 'random' },
        },
      },
    ],
  },
  {
    id: 'independent.gate_engineer',
    title: 'Two Points Make a Line',
    speaker: { name: 'Quill-Who-Listens', species: 'ferran', faction: 'independent' },
    text: `A cramped survey tug is parked as close to the beacon's dying Gate as anything sane would go. Its owner, a Ferran engineer with a crack running down one crystalline cheek, hails you with the slow, courteous patience of her species.\n\n"I am Quill-Who-Listens. I measure Gates. This one will close in four to nine days." She says this the way other people say *it might rain*. "I need a second ship to hold position across the aperture while I take a reading. Two points make a line. I have been trying to draw this line for eleven years." A pause. "The aperture sometimes does things to hulls. I will pay."`,
    pool: { factions: ['independent', 'consilium', 'verge', 'choral'], weight: 2, minSector: 2 },
    choices: [
      {
        text: `Hold position for her.`,
        random: [
          {
            weight: 2,
            text: `You hold position for six hours while the aperture shimmers and moans. Nothing happens to your hull. Quill-Who-Listens takes her reading, says "Ah" very softly, and then nothing for a long time. She pays you, and installs a copy of her own Gate-harmonic scanners. "For when your Gates begin to sing," she says.`,
            effects: { loot: 'low', augment: 'helix_scanners' },
          },
          {
            weight: 1,
            text: `Four hours in, the aperture flexes — there is no other word for it — and something passes through your ship without touching anything. Every system flickers. {crew} says they heard their mother's voice. Quill-Who-Listens gets her reading. She pays well, and does not ask what {crew} heard.`,
            effects: { damageSystem: 'random', loot: 'mid' },
          },
        ],
      },
      {
        text: `(Echo Lens) Offer her your Echo Lens recordings instead.`,
        req: { system: 'echolens' },
        then: {
          text: `Your Echo Lens has been recording the Gate since you arrived. Quill-Who-Listens studies the readings and goes perfectly, crystallinely still. "This is the line," she says. "Eleven years." She doesn't explain what it shows. She sends you everything she has: a Helix scanner array and a chart of every Gate she has measured, with the dates she believes they'll close.`,
          effects: { augment: 'helix_scanners', reveal: 'map' },
        },
      },
      {
        text: `(Ferran) Let {sp:ferran} hold the second instrument by hand.`,
        req: { species: 'ferran' },
        then: {
          text: `{sp:ferran} goes out onto your hull and holds her second instrument by hand, in vacuum, against the aperture's shimmer, for six hours. Ferran don't mind vacuum. Ferran don't mind waiting. Quill-Who-Listens is so moved she speaks with {sp:ferran} for an hour in Vol-Karran's deep, slow tongue, and then pays you double.`,
          effects: { loot: 'high' },
        },
      },
      {
        text: `Decline. Nobody sane goes near a dying Gate.`,
        then: {
          text: `"No," she agrees, "nobody sane does." She goes back to her instruments, alone, one point on a line that needs two. When you jump she is still there, measuring, the Gate's thin light playing over her cracked face like water.`,
        },
      },
    ],
  },
  {
    id: 'independent.last_call',
    title: 'Last Call at the Halfway House',
    text: `The Halfway House was a bar for Gate traffic: a ring of booths around a viewport looking straight into the aperture. The Gate sealed six months ago. The bar is still open.\n\n"Last call," says the bartender, an Argonite polishing a glass with a rag that is mostly holes, "has been going on for about six months." The regulars are still here: a Verge clerk with no toll to collect, a Concordat deserter, two Black Vein smugglers, a Choral pilgrim who keeps waiting for the Gate to open. Nobody fights. There's nothing left to fight over. Everyone is waiting for somebody to say it's over, so that they can go.`,
    pool: { factions: ['independent', 'consilium', 'concordat', 'verge', 'blackvein', 'drift'], weight: 2, once: true },
    choices: [
      {
        text: `Buy a round for the house.`,
        req: { scrap: 15 },
        then: {
          text: `You buy a round. The regulars raise their glasses to you, and then, since you're new and you've paid, they tell you everything: which beacons are dark, which stores still stock, which pickets take bribes, where the deserter buried his commission. It's the best-informed room in the sector, and the saddest.`,
          effects: { scrap: -15, reveal: 'map' },
        },
      },
      {
        text: `Ask the Choral pilgrim what she's waiting for.`,
        then: {
          text: `"It sang when it closed," she says. "Everyone heard — even the clerk. It sang like something putting down a heavy load." She holds her glass very carefully. "I want to hear it again. I want to ask what it was carrying." She gives you a Choral token from her pocket. "Take this further than I can."`,
          effects: { augment: 'echo_charm', log: 'A pilgrim at the Halfway House said the Gate sang when it closed.' },
        },
      },
      {
        text: `(Argonite) Let {sp:argonite} have a word with the bartender.`,
        req: { species: 'argonite' },
        then: {
          text: `{sp:argonite} and the bartender exchange the minimal, mineral nods of Argonites everywhere. The bartender pours them something that is, as far as you can tell, liquid metal. They drink in silence. On the way out, the bartender presses a crate of salvaged plating into {sp:argonite}'s arms. "For the road," they say. "Someone should still be on one."`,
          effects: { loot: 'mid' },
        },
      },
      {
        text: `Call it.`,
        then: {
          text: `You stand, tap a glass, and say it: "The Gate isn't opening. Go home. Wherever home is now." The room goes silent. Then, one by one, the regulars finish their drinks, pay their tabs and leave. The bartender turns the sign round and thanks you for doing what nobody else would. Only the pilgrim stays, watching the dark aperture.`,
          effects: { rep: { independent: 1 }, log: 'Called last call at the Halfway House, six months late.' },
          choices: [
            {
              text: `Offer the pilgrim passage.`,
              random: [
                {
                  weight: 1,
                  text: `She looks at you, then at the aperture, then at you again. "If it isn't going to sing here," she says slowly, "maybe it's singing somewhere else." She picks up her bag. Her name is Ama Hollis. She hums under her breath on your bridge, always the same few notes, and never says where she learned them.`,
                  effects: { crew: { species: 'sapien', name: 'Ama Hollis' } },
                },
                {
                  weight: 1,
                  text: `"Someone should be here when it opens," she says, "or doesn't." She thanks you, and means it, and turns back to the viewport. The bartender pours her one more drink, on the house, and then sits down beside her to wait. Neither of them watches you go.`,
                },
              ],
            },
            {
              text: `Leave her to her vigil.`,
              then: {
                text: `You leave her where she is: one small figure in a ring of empty booths, facing a door that has closed. As you undock you see the bartender bring her a blanket, and then, after a moment's thought, sit down beside her. Somebody, it seems, has decided to wait with her.`,
              },
            },
          ],
        },
      },
    ],
  },
];

export default events;
