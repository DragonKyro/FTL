import type { EventDef } from '../../types';

// The Verdantis. Garden-world purists who believe the bodies the Vyrnari gave
// us are sacred. Their gardens are genuinely beautiful and their rules are
// genuinely cruel, and they know it, mostly. Loam are their elders; Spliced
// and Hollow are turned away at the airlock. They will not raise a hand to
// a Warden — which, it turns out, rarely wants them anyway.

const events: EventDef[] = [
  // ───────────────────────────── peaceful ─────────────────────────────
  {
    id: 'verdantis.canopy_rest',
    title: 'Canopy Rest',
    speaker: { name: 'Gardener Wend', species: 'loam', faction: 'verdantis' },
    text: `A grown ship the size of a forest drifts across the lane, its hull a lattice of living bark, its canopy open to the light of a nearby star. A garden-keeper's voice invites passing crews to rest beneath it. "Breathe something that wasn't recycled," it says. "Walk on soil. Sleep under leaves. It's free."

There is one condition, delivered with the same warm courtesy: the canopy is for unaltered bodies only. "No grafts. No machines in the flesh. We mean no insult. The garden is very old and very particular, and so are we."

The air the canopy sends down the docking line smells of rain.`,
    pool: { factions: ['verdantis'], weight: 3 },
    choices: [
      {
        text: 'Accept. Everyone off the ship.',
        req: { noSpecies: ['spliced', 'hollow'] },
        then: {
          text: `Your crew spend a day lying in moss under trees older than the Consilium, eating fruit off the branch, sleeping in the warm green dark. It does something for them no medbay can. When you leave, the garden-keeper sends you off with sap for your seals and a basket of the most expensive fruit in the galaxy, given away like it's nothing.`,
          effects: { hull: 3, loot: 'low', rep: { verdantis: 1 } },
        },
      },
      {
        text: '(Spliced) Go, and leave {sp:spliced} aboard.',
        req: { species: 'spliced' },
        then: {
          text: `{sp:spliced} says it's fine. {sp:spliced} says so at least four times. The rest of you rest under the canopy, and it's beautiful, and every so often someone looks back at the ship's single lit porthole and enjoys it a little less. The garden-keeper notices. It sends a basket of fruit to the ship, addressed to {sp:spliced}, which might be kindness or an apology or neither.`,
          effects: { hull: 3, rep: { verdantis: 1, splice: -1 } },
        },
      },
      {
        text: '(Loam) {sp:loam} greets the garden as kin.',
        req: { species: 'loam' },
        then: {
          text: `The moment {sp:loam} steps onto the soil, the canopy shivers. Branches lean in. The garden-keeper, a Loam colony grown into the shape of an old woman, comes down from the high boughs to touch foreheads with them. They talk for an hour in spore and silence. {sp:loam} comes back carrying a cutting of living resin. "For the walls," they say. "She says the ship is too dry."`,
          effects: { augment: 'living_sap', rep: { verdantis: 1 } },
        },
      },
      {
        text: '(Ferran) {sp:ferran} offers to reset the crystal trellises.',
        req: { species: 'ferran' },
        then: {
          text: `{sp:ferran} spends a slow, contented day resetting the canopy's quartz trellises, which have been creeping out of true for decades. The garden's Drevant pruners watch in reverent silence; Vol-Karran crystal is sacred here, and a Ferran's hands on it doubly so. You leave with a hold full of produce and a crate of hull-resin, and {sp:ferran} hums for days.`,
          effects: { hull: 5, loot: 'mid' },
        },
      },
      {
        text: "We'll pass. We don't leave crew behind.",
        then: {
          text: `The garden-keeper accepts this without argument. "Loyalty is a good root," it says. "Go well." As you pull away, the canopy releases a cloud of something golden into the dark behind you. Your sensors say it's pollen. It follows you for a long time before it thins.`,
        },
      },
    ],
  },

  {
    id: 'verdantis.root_of_silence',
    title: 'The Root of Silence Passes',
    speaker: { name: 'Boughspeaker Thale', faction: 'verdantis' },
    text: `The purifier-ark *Root of Silence* is passing through the system: a grown ship the size of a moon, its hull a single living root coaxed over three centuries into the shape of a fortress. Every ship in the lane has gone quiet to let it by.

Boughspeaker Thale is speaking on the open garden band, as she does wherever she goes. Her voice is old and soft and tender. She is talking about a garden on Ilmen that burned last month. She does not say who set the fire. She says that a garden which cannot defend itself is only a meal.

At the end she asks for volunteers to carry seedlings to Ilmen. Then she asks for volunteers for "the other work." She doesn't say what that is, either.`,
    pool: { factions: ['verdantis'], weight: 2, minSector: 2, once: true },
    choices: [
      {
        text: 'Volunteer to carry seedlings.',
        then: {
          text: `A crate of seedlings comes across on a tether, each in its own wet clay cup, each labelled with the name of whoever planted its parent. You carry them to Ilmen, where the burned ground is still warm. The gardeners who meet you have the fixed, hollow look of people who have stopped forgiving anyone.`,
          effects: { fuel: -1, rep: { verdantis: 2 }, loot: 'low' },
        },
      },
      {
        text: 'Ask what "the other work" is.',
        then: {
          text: `A junior bough-tender answers you privately, fast and nervous. "The Halls," she says. "The Splice Halls, out on the Verge. The Boughspeaker says they burned Ilmen. Some of us aren't sure. Nobody asks her twice." She cuts the channel before you can ask anything else. Your logs record the conversation. Later, you find you'd rather they hadn't.`,
          effects: { codex: 'verdantis' },
        },
      },
      {
        text: '(Spliced) {sp:spliced} wants to answer her on the open band.',
        req: { species: 'spliced' },
        then: {
          text: `{sp:spliced} keys the band and says, quite calmly, that they've lived in a Hall all their life and nobody they know has ever burned a garden. The band goes silent. Then Thale answers, gently, kindly, as if to a child: "I believe that you believe it." Every Verdantis ship in the lane turns its sensors toward you and leaves them there.`,
          effects: { rep: { verdantis: -2, splice: 1 } },
        },
      },
      {
        text: 'Tell her about the seed-cutter, and the grafted hand that saved it.',
        req: { flag: 'verdantis.grafted_hands' },
        then: {
          text: `You tell her on the open band: a dying gardener, a Spliced medic, a captain who stepped aside. Thale is silent for a long, long time. "A garden is not changed by one strange flower," she says at last. "But I will remember that it bloomed." The ark moves on. It does not, you notice, change course.`,
          effects: { rep: { verdantis: 1 }, codex: 'verdantis' },
        },
      },
      {
        text: 'Keep your head down until she is gone.',
        then: {
          text: `You hold station with the rest of the lane until the *Root of Silence* has passed. It takes three hours. For most of them, it blots out the star. When it's gone, the other captains start talking again, a little too loudly, about nothing at all.`,
        },
      },
    ],
  },

  {
    id: 'verdantis.seed_vault',
    title: 'The Seed Vault Dispute',
    text: `Two Verdantis ships hover over a ruined Crèche World, arguing. Between them, on a tether, floats a seed vault.

The vault, its owners say, holds this world's original ecosystem as the Vyrnari made it: recovered from an archive, sequenced, ready to plant. The first ship's Bough wants to seed it today and give the dead world back its first garden. The second calls that bio-modification by another name. "We don't *know* what the Vyrnari planted. We'd be inventing it and calling it holy."

They have agreed to let a neutral ship decide who keeps the vault. You are, apparently, neutral.`,
    pool: { factions: ['verdantis'], weight: 2 },
    choices: [
      {
        text: 'Give it to the restorers. Plant it.',
        then: {
          text: `The restorers seed the dead world from orbit in a long golden rain. Nothing grows yet, and nothing will for years, but the restorer Bough weeps openly on the channel. The other Bough says, tightly, that they'll pray it grows the right thing. They both pay you: one in gratitude and one, you suspect, to stop you telling anyone.`,
          effects: { rep: { verdantis: 1 }, loot: 'mid' },
        },
      },
      {
        text: 'Give it to the preservers. Keep it sealed.',
        then: {
          text: `The preservers take the vault into their hold and seal it, to be studied for another century. The restorer Bough says nothing at all, which is worse than shouting. "You've kept it pure," the preserver tells you, "by keeping it a seed." The dead world turns beneath you, brown and patient.`,
          effects: { rep: { verdantis: 1 }, loot: 'mid' },
        },
      },
      {
        text: "(Drevant) Have {sp:drevant} read the vault's signature.",
        req: { species: 'drevant' },
        then: {
          text: `{sp:drevant} lays three hands on the vault's casing and reads its heat and charge the way others read print. Their mask tilts. "This was sequenced recently," they say. "Outer Verge lab signature. These seeds came out of a Splice Hall." Both Boughs go silent. After a while they agree to say nothing to anyone, ever, and pay you very well to agree too.`,
          effects: { loot: 'high', rep: { verdantis: -1 }, codex: 'verdantis' },
        },
      },
      {
        text: '(Loam) Ask {sp:loam} what the colony memory says.',
        req: { species: 'loam' },
        then: {
          text: `{sp:loam} closes their eyes, if those are eyes, and goes back through two centuries of borrowed memory. "Nothing grew here," they say at last. "Nothing the Vyrnari planted, anyway. It was a garden of stones, and they liked it that way." Both Boughs stare at your Loam. Then, very slowly, they both begin to laugh.`,
          effects: { rep: { verdantis: 2 }, loot: 'low' },
        },
      },
    ],
  },

  {
    id: 'verdantis.the_unlit',
    title: 'The Vow of the Unlit',
    text: `A small Verdantis hermit-ship is moored at the beacon, hull dark. Its crew are Yssari of the Unlit, the sect that holds telepathy itself to be a graft — a change the Vyrnari never meant — and has vowed never to use it again. They speak with hands and slates. They have painted over their own bioluminescence.

A young Yssari is waiting in the hermit-ship's airlock, holding a slate that says, in shaky letters: *PLEASE. I WANT TO GLOW.*

The elder behind her has a slate too. It says: *SHE MADE A VOW. SHE WAS NINE.*`,
    pool: { factions: ['verdantis'], weight: 2, once: true },
    choices: [
      {
        text: 'Take her with you.',
        then: {
          text: `The elder doesn't stop her. The Verdantis hold nobody against their will; they only make leaving very hard. She steps across with a bag and her slate, and in your corridor, under your ugly lights, scrubs the paint off her arms with her sleeve. Underneath she's a pale, uncertain blue. It gets brighter every day.`,
          effects: { crew: { species: 'yssari', name: 'Tellemai' }, rep: { verdantis: -1 } },
        },
      },
      {
        text: '(Yssari) Let {sp:yssari} speak to the elder, the old way.',
        req: { species: 'yssari' },
        then: {
          text: `{sp:yssari} asks the elder's permission with their hands and gets a curt nod. Then they *glow*: a slow cascade of colour, the old speech of Tholai, the thing the elder vowed never to see again. The elder watches every flicker. At the end, very slowly, the old Yssari rubs a thumb across their own painted wrist and looks at the faint light underneath. They let the girl choose. She chooses you.`,
          effects: { crew: { species: 'yssari', name: 'Tellemai' }, rep: { verdantis: 1 }, codex: 'yssari' },
        },
      },
      {
        text: 'Offer to carry letters between her and the Tholai schools instead.',
        then: {
          text: `A compromise nobody loves: she stays, but she'll write to the schools on Tholai, and they'll write back, and in five years she can choose again with more than a slate to choose with. The elder writes *ACCEPTABLE*. The girl writes *THANK YOU*, and underlines it twice. You carry the first letter out yourself.`,
          effects: { rep: { verdantis: 1 }, loot: 'low' },
        },
      },
      {
        text: "It's not our place. Leave them be.",
        then: {
          text: `You close the airlock link. The girl doesn't cry, or doesn't let you see it. As the hermit-ship pulls away, a single point of blue light appears in one of its dark portholes and holds steady until you lose it among the stars. It might have been a lamp.`,
          effects: { rep: { verdantis: 1 } },
        },
      },
    ],
  },

  {
    id: 'verdantis.produce_barge',
    title: 'The Produce Barge',
    speaker: { name: 'Quartermaster Ilse Fernhallow', species: 'sapien', faction: 'verdantis' },
    text: `A Verdantis produce barge is open for trade, its holds full of the most prestigious cuisine in the galaxy: Pellrun truffle-fruit, Tholai sea-melon, fifteen teas grown under three different suns. Consilium aristocrats pay a year's wages for a crate. The barge's quartermaster will sell you one for considerably less, if you look like you'll actually eat it.

The barge also carries, discreetly, a few grown things that are not food: hull-resins, living sealants, the odd spore-gun. "For gardeners," the quartermaster says. "Gardens have pests."`,
    pool: { factions: ['verdantis'], weight: 2 },
    choices: [
      {
        text: 'Trade.',
        then: {
          text: `The quartermaster walks you through the holds herself, handing you samples until you can't feel your tongue. "Everything here is exactly what it was made to be," she says. "Including the prices." You leave with a list of foods you can't afford and a strong opinion about sea-melon.`,
          store: true,
        },
      },
      {
        text: "Ask after the garden-friend's discount. The Boughs know you.",
        req: { repMin: { verdantis: 4 } },
        then: {
          text: `The quartermaster checks the Boughs' ledger and her whole manner softens. "Oh, you're one of ours," she says, and before you can protest she has pressed a living graft into your hands: weave seeds, warm as a small animal. "Plant them in your hull. They'll keep you whole. Don't tell the purists it was me."`,
          effects: { augment: 'weave_seeds' },
          store: true,
        },
      },
      {
        text: '(Spliced) {sp:spliced} wants to come shopping too.',
        req: { species: 'spliced' },
        then: {
          text: `The quartermaster sees {sp:spliced} at the airlock and goes rigid. Then, carefully, she says that the barge's rules forbid altered bodies aboard — but not trade through the hatch. She serves {sp:spliced} through it, scrupulously polite, and slips an extra sea-melon into their bag when she thinks nobody's looking. Everybody is looking.`,
          store: true,
        },
      },
      {
        text: '(Sporecaster) Ask about fresh bloom-sacs for your Sporecaster.',
        req: { weapon: 'sporecaster' },
        then: {
          text: `"Ah," says the quartermaster, delighted. "A gardener." She refits your Sporecaster's bloom-sacs with a fresh strain free of charge, and explains at some length which spores work best against Splice hulls. You decide not to ask how she knows. She throws in a crate of preserved fruit "for the crew who load it".`,
          effects: { rep: { verdantis: 1 }, loot: 'low' },
          store: true,
        },
      },
    ],
  },

  // ───────────────────────────── distress ─────────────────────────────
  {
    id: 'verdantis.seed_cutter',
    title: "The Seed-Cutter's Wounded",
    text: `A Verdantis seed-cutter, hull scorched, is broadcasting a distress call on a narrow garden band. A pressure accident: three wounded, one badly. Their healer was among the dead.

You answer. The cutter's captain, a young Sapien in a woven-bark vest, is relieved for exactly as long as it takes them to scan your manifest.

"Your medic," they say. "Is any of your crew grafted? Spliced? Anything artificial in the body?" A pause. "I'm sorry. We can't. We would rather — " They stop. Behind them, someone is making a sound you don't want to hear. "We have rules," the captain says, and you can see they're no longer sure whose rules they are.`,
    pool: { factions: ['verdantis'], kind: 'distress', weight: 2, once: true },
    choices: [
      {
        text: 'Send an unaltered crewmate across with a medkit.',
        random: [
          {
            weight: 2,
            text: `{crew} goes across with a medkit and steady hands and works for three hours in a cabin that smells of crushed leaves and blood. Two of the wounded will be fine. The third is a Loam elder whose colony is badly torn, and {crew} can only stabilise them. "They'll regrow," the captain says, crying with relief. "They'll regrow."`,
            effects: { rep: { verdantis: 2 }, loot: 'mid' },
          },
          {
            weight: 1,
            text: `{crew} does what a medkit and a cramped deck allow. It isn't enough. The youngest of the wounded, a Ferran, cracks right through before morning. The captain thanks you anyway, formally, in the old garden words. They mean it. That's somehow worse.`,
            effects: { rep: { verdantis: 1 }, loot: 'low' },
          },
        ],
      },
      {
        text: '(Spliced) {sp:spliced} is your best medic. Send them anyway.',
        req: { species: 'spliced' },
        then: {
          text: `{sp:spliced} is already suited up. "They can refuse me to my face," they say. On the cutter's deck the captain blocks the inner hatch with their own body. Behind them, the dying one has gone quiet.`,
          choices: [
            {
              text: '"Let them through. Now."',
              random: [
                {
                  text: `The captain looks at {sp:spliced}, at the hatch, at their dying crewmate, and steps aside. {sp:spliced} works for four hours. Everybody lives. The captain speaks to no one for the rest of the day, and then, at the airlock, takes {sp:spliced}'s grafted hand in both of theirs and doesn't let go for a long time.`,
                  effects: { rep: { verdantis: 1, splice: 1 }, loot: 'mid', flag: 'verdantis.grafted_hands' },
                },
                {
                  text: `The captain won't move. {sp:spliced} stands at the hatch arguing for twenty minutes, and then there's nothing left to argue about. The captain thanks you for coming. They sound as if they've been hollowed out with a spoon. {sp:spliced} says nothing all the way back, and doesn't eat that night.`,
                  effects: { rep: { verdantis: -1, splice: 1 }, flag: 'verdantis.turned_away' },
                },
              ],
            },
            {
              text: 'Respect their rule. Bring {sp:spliced} back.',
              then: {
                text: `{sp:spliced} comes back without arguing and sits in the galley staring at their hands, the grafted one and the other one. Later the cutter sends a short message: their wounded died at 0340, peacefully, unaltered, among their own. It's signed with a blessing. {sp:spliced} deletes it before anyone else can read it.`,
                effects: { rep: { verdantis: 1 }, flag: 'verdantis.turned_away' },
              },
            },
          ],
        },
      },
      {
        text: '(Medbay) Offer your medbay. They would have to come aboard.',
        req: { system: 'medbay' },
        then: {
          text: `A long silence while they think about it: a machine-healed body is still an unaltered body, but only just. Then the captain carries the dying one across personally. Your medbay knits them whole. "We'll call it a miracle," the captain says, half laughing, half sobbing. "The Boughs like miracles. They're very strict about grafts."`,
          effects: { rep: { verdantis: 2 }, loot: 'mid' },
        },
      },
      {
        text: '(Seren) Send {sp:seren}. Their light heals without tools.',
        req: { species: 'seren' },
        then: {
          text: `{sp:seren} floats onto the cutter's deck in a column of warm light and simply stays, beside the wounded, for a night and a day. No tools. No grafts. Nothing the rules can object to. By morning the Loam elder is regrowing and the captain is calling {sp:seren} a saint of the old garden, which embarrasses everyone involved.`,
          effects: { rep: { verdantis: 2 }, loot: 'mid', codex: 'seren' },
        },
      },
    ],
  },

  // ───────────────────────────── hostile ─────────────────────────────
  {
    id: 'verdantis.thornward',
    title: 'Thornward Inspection',
    speaker: { name: 'Thornkeeper Aldous Brake', species: 'sapien', faction: 'verdantis' },
    text: `A Verdantis picket hangs at the edge of the Garden system, its hull bristling with grown spines, its gunports ringed with living thorn. A Thornward: the gardens' answer to the question of what to do when politeness fails.

"Inspection," says the Thornkeeper, a lean Sapien with soil under his fingernails and a sidearm carved from bone. "This system is a sanctuary. We scan for graft-taint: Spliced flesh, Lattice machinery, modified seed. Submit, or turn around. We don't do a third option."

His scan beam is already crawling over your hull. The readout on his side is turning a deepening, disapproving red.`,
    pool: { factions: ['verdantis'], weight: 3, hostile: true },
    choices: [
      {
        text: 'Submit to the scan.',
        random: [
          {
            weight: 2,
            text: `The scan passes over your hull, your crew, your hold. The Thornkeeper reads the results with his lips moving. "Clean enough," he grunts at last, as though it disappoints him. He waves you through and, grudgingly, sends a garden-pass that will smooth your welcome further in.`,
            effects: { rep: { verdantis: 1 }, loot: 'low' },
          },
          {
            weight: 1,
            text: `The scan finds something: an off-world compound in your oxygen scrubbers, a synthetic membrane, an excuse. "Taint," the Thornkeeper says, sounding almost happy. "Purge it, or we purge it for you."`,
            choices: [
              {
                text: 'Let them burn out the scrubbers.',
                then: {
                  text: `Two Thornward gardeners come aboard with a torch and a prayer and burn your scrubber filters to ash, very thoroughly, with great reverence. Your air tastes of smoke for days. The Thornkeeper blesses your ship on the way out, and seems to mean it, which is the least comforting thing he's done.`,
                  effects: { damageSystem: 'oxygen', rep: { verdantis: 1 } },
                },
              },
              {
                text: 'Nobody touches my ship.',
                then: {
                  text: `"Then the garden will," says the Thornkeeper. His spines flex. His thorn-ringed gunports open with a wet crack. Somewhere on his bridge, someone begins the pruning prayer, the one gardeners say before cutting away something diseased.`,
                  effects: { rep: { verdantis: -1 } },
                  fight: { template: 'fighter', strength: 0, surrender: true },
                  win: {
                    text: `The Thornward's hull splits along its grown seams and bleeds sap into the dark. It will regrow, given a century. You salvage what you can from a ship that is mostly wood, and feel obscurely ashamed doing it.`,
                    effects: { loot: 'mid' },
                  },
                  surrender: {
                    text: `The Thornkeeper strikes his thorns. "You can pass," he says through his teeth. "The garden will remember you." He sends a fine's worth of produce and seed as tribute. You get the feeling it will.`,
                    effects: { loot: 'mid', rep: { verdantis: -1 } },
                  },
                },
              },
            ],
          },
        ],
      },
      {
        text: 'Turn around.',
        req: { fuel: 2 },
        then: {
          text: `You come about and burn for the nearest beacon outside the sanctuary. It costs fuel and a day. The Thornkeeper watches you go with his arms folded, in exactly the posture of a man who has turned away a hundred ships and would be glad to turn away a hundred more.`,
          effects: { fuel: -1 },
        },
      },
      {
        text: '(Weave Seeds) Let his scan find the living graft in your hull.',
        req: { augment: 'weave_seeds' },
        then: {
          text: `His scan hits the Verdantis weave growing through your hull plates and stops dead. His face changes completely. "Who grafted you?" he asks, and when you tell him, he laughs, delighted. "Then you're half garden already." He lowers his guns and sends you through with a blessing and a basket of first-fruit.`,
          effects: { rep: { verdantis: 2 }, loot: 'low' },
        },
      },
      {
        text: '(Loam) Let {sp:loam} vouch for the ship.',
        req: { species: 'loam' },
        then: {
          text: `{sp:loam} takes the comm and recites the long greeting of Pellrun, the one with forty-one clauses about soil. The Thornkeeper stands to attention for all of it. By the end he is visibly ashamed of his sidearm. "Elder," he says. "Forgive the thorns." You are not scanned. You are, in fact, escorted, and given the garden's charts.`,
          effects: { rep: { verdantis: 2 }, reveal: 'map' },
        },
      },
      {
        text: "Refuse. You're not a garden.",
        then: {
          text: `"No," the Thornkeeper agrees, "you're a weed." His spines flex. His gunports open. He doesn't raise his voice; gardeners never do, he explains, as his weapons come to bear. You don't shout at a weed. You just pull it.`,
          effects: { rep: { verdantis: -1 } },
          fight: { template: 'fighter', strength: 0, surrender: true },
          win: {
            text: `The Thornward's hull splits along its grown seams and bleeds sap into the dark. It will regrow, given a century. You salvage what you can from a ship that is mostly wood, and feel obscurely ashamed doing it.`,
            effects: { loot: 'mid' },
          },
          surrender: {
            text: `The Thornkeeper strikes his thorns. "You can pass," he says through his teeth. "The garden will remember you." He sends a fine's worth of produce and seed as tribute. You get the feeling it will.`,
            effects: { loot: 'mid', rep: { verdantis: -1 } },
          },
        },
      },
    ],
  },

  {
    id: 'verdantis.accused_of_harvest',
    title: 'Accused of Harvest',
    text: `A Verdantis militia ship comes at you out of a gas giant's rings with its spore-guns hot. "Harvester," its captain spits. "You were seen over Sedge Hollow. Three of our gardeners woke up with sample-needles in their arms and no memory of the night. *Three.*"

You have never been to Sedge Hollow.

Somebody has, though. Your sensors catch it now: a faint trail of ion exhaust leading off into the rings. A fast Splice-built hull running dark, the kind rogue surgeon-captains use to take samples nobody agreed to give.`,
    pool: { factions: ['verdantis'], weight: 2, hostile: true },
    choices: [
      {
        text: 'Point them at the real harvester.',
        then: {
          text: `You send the trail data across. The militia captain studies it in hostile silence. "If you're lying, we'll come back for you," she says. "If you're not, you're coming with us." Together you follow the trail into the rings and find the harvester crouched behind an ice-moon, still loading its samples.`,
          fight: { faction: 'splice', template: 'scout', strength: 0, surrender: true, flee: true },
          win: {
            text: `The harvester's sample vault survives the wreck: two hundred vials, each labelled with a gardener's name. The militia captain holds one up to the light for a long time. "Thank you," she says, and it plainly costs her. The Boughs send a reward, and their pardon, which you didn't need.`,
            effects: { rep: { verdantis: 2, splice: -1 }, loot: 'mid' },
          },
          surrender: {
            text: `The harvester surrenders its vault and its surgeon, a twitchy Spliced with Argonite gills who insists the samples were going to cure something. Maybe they were. The militia take the vault, and the surgeon, and you take the reward.`,
            effects: { rep: { verdantis: 2 }, loot: 'mid' },
          },
          fled: {
            text: `The harvester slips away into the rings with its stolen vials. The militia captain's silence is very loud. She doesn't fire on you, which, you suppose, counts as thanks. It's the most she has to offer.`,
            effects: { rep: { verdantis: 1 } },
          },
        },
      },
      {
        text: '(Yssari) Have {sp:yssari} swear to your innocence, the courtroom way.',
        req: { species: 'yssari' },
        then: {
          text: `{sp:yssari} has spent half their life in Consilium courts. They lay out your flight logs and their own sworn reading, colour by colour, like a barrister. The militia captain checks with her own Yssari gardener, who flickers a slow, unhappy blue: true. "Then who?" she says. You give her the trail. She goes without you, and sends a garden-pass by way of apology.`,
          effects: { rep: { verdantis: 1 }, loot: 'low' },
        },
      },
      {
        text: '(Cloaking) Vanish into the rings.',
        req: { system: 'cloaking' },
        then: {
          text: `You veil the ship and slide into the ring-shadow. The militia ship sweeps the ice for an hour, broadcasting increasingly specific threats, then gives up. You're safe. You're also, now, the harvester who vanished, and the garden band will be saying so for a month.`,
          effects: { rep: { verdantis: -1 } },
        },
      },
      {
        text: 'Fight your way out.',
        then: {
          text: `"Harvesters always run," the captain says, and opens fire. Spore-rounds burst against your shields in clouds of green. Deep in the rings behind her, the real harvester's exhaust trail is already fading, and nobody but you is looking at it.`,
          effects: { rep: { verdantis: -2 } },
          fight: { template: 'gunship', strength: 0, surrender: true },
          win: {
            text: `The militia ship drifts into the rings, burning green. Somewhere out in the ice, the real harvester is laughing at both of you. You take what salvage you can and leave before the next militia ship arrives to find a second crime.`,
            effects: { loot: 'mid' },
          },
          surrender: {
            text: `The captain yields, furious. "Take what you want," she says. "You always do." You take her stores and send her the harvester's trail anyway. She doesn't acknowledge it. You hope she reads it.`,
            effects: { loot: 'mid' },
          },
        },
      },
    ],
  },

  {
    id: 'verdantis.bloom_quarantine',
    title: 'Bloom Quarantine',
    text: `You pass through a drifting golden haze on the approach to the beacon, and every alarm in your oxygen bay goes off at once.

Spores. The Garden world below is in seasonal bloom, and the bloom has reached orbit. A Verdantis warship rises out of the haze to meet you, grown hull bristling.

"You've touched the bloom," its captain says, not unkindly. "It grows only here. If it reaches another world it could choke everything that isn't Pellrun-born. You'll burn your scrubbers clean before you leave. All of them. Or we'll do it for you, and we're less careful."

Your oxygen system is, at present, breathing perfectly well.`,
    pool: { factions: ['verdantis'], weight: 2, hostile: true },
    choices: [
      {
        text: 'Burn the scrubbers clean.',
        then: {
          text: `You flush your oxygen system with superheated air until it smells of scorched metal. The bloom dies in your vents. The captain watches your readings like a nurse and nods when it's done. "Thank you," she says. "Most people argue." The garden sends up a crate of fresh scrubber seals, which is almost an apology.`,
          effects: { damageSystem: 'oxygen', rep: { verdantis: 1 }, loot: 'low' },
        },
      },
      {
        text: '(Loam) Let {sp:loam} taste the spores.',
        req: { species: 'loam' },
        then: {
          text: `{sp:loam} breathes in the bloom from a vent and holds it a moment, considering, like a wine-taster. "Benign," they announce. "It wants Pellrun soil. It would starve anywhere else inside a week." The captain argues, then defers, then laughs. A Loam's word on spores is the end of the matter here.`,
          effects: { rep: { verdantis: 1 }, loot: 'low' },
        },
      },
      {
        text: '(Douser drone) Send your firefighting drone through the vents.',
        req: { droneKind: 'firefighter' },
        then: {
          text: `Your drone crawls through every vent on the ship, smothering spores in suppressant foam. It takes six hours and a drone part's worth of foam, but the scrubbers survive. The captain scans you twice more, just to be sure, and seems faintly disappointed not to have burned anything.`,
          effects: { droneParts: -1, rep: { verdantis: 1 } },
        },
      },
      {
        text: 'Refuse. Your air is fine.',
        then: {
          text: `"It is now," the captain says. "Give the spores a week." Her gunports open with a wet crack. "I'm sorry," she adds, and sounds it. "I have children down there. So does everyone on this ship."`,
          effects: { rep: { verdantis: -1 } },
          fight: { template: 'gunship', strength: 0, surrender: true },
          win: {
            text: `The garden warship sinks back into the golden haze, burning slowly. You jump out with the bloom still in your vents. A week later every air filter aboard is furred with golden mould. It smells wonderful. It takes three days to scrape out.`,
            effects: { loot: 'mid', damageSystem: 'oxygen' },
          },
          surrender: {
            text: `The captain surrenders, then begs you to burn the scrubbers anyway. "Please," she says. "Not for us. For whoever's next." You take the salvage she offers. What you do about the spores is your business, and, she makes clear, your conscience.`,
            effects: { loot: 'mid' },
          },
        },
      },
    ],
  },

  {
    id: 'verdantis.the_garden_kneels',
    title: 'The Garden Will Not Fight',
    text: `A Verdantis garden-ship sits perfectly still in the lane, engines cold, while a Warden unfolds itself from the dark beyond the dead Gate. Pale stone. Pale light. Very large, and getting larger.

The garden-ship's crew are not fleeing. They kneel in their canopy, in rows, singing a slow Verdantis hymn of welcome. The Wardens are the Vyrnari's own, their captain explains on the band; the gardens will never raise a hand to them. Not even now. *Especially* now.

The Warden's light is sweeping the lane like a searchlight. It passes over the garden-ship. It does not stop there.

It stops on you.`,
    pool: { factions: ['verdantis'], weight: 1, minSector: 3, hostile: true },
    choices: [
      {
        text: 'Stand and fight.',
        then: {
          text: `The Warden's light settles on your hull and stays. Behind you, the Verdantis go on singing. Their hymn doesn't change key, or tempo, or falter at all. It is a welcome, and they mean it, and it isn't for you.`,
          fight: { faction: 'wardens', template: 'auto', strength: 0 },
          win: {
            text: `The Warden breaks apart into slow, glowing shards that drift through the garden-ship's canopy like seeds. The gardeners stop singing. They look at the shards, then at you, and don't know what to feel. Neither do you. Their captain sends over salvage they will not touch themselves.`,
            effects: { loot: 'high', rep: { verdantis: -1 } },
          },
        },
      },
      {
        text: 'Run. It wants you, not them.',
        then: {
          text: `You burn hard for the jump point and the Warden's light follows all the way, unhurried, patient as erosion. It doesn't pursue past the beacon. When you look back, the garden-ship is still there, untouched, still kneeling, still singing to something that never wanted them at all.`,
          effects: { fuel: -1 },
        },
      },
      {
        text: '(Graven) {sp:graven} is walking toward the comm.',
        req: { species: 'graven' },
        then: {
          text: `{sp:graven} plants its bronze feet before the comm and emits a long string of tones. The Warden's light stutters. It hangs on your hull, considering, for nine endless seconds. Then it slides away, and the Warden folds back into the dark. "It asked what we carry," {sp:graven} says. "I said: only people." The Verdantis are still singing. They think it was the hymn.`,
          effects: { codex: 'wardens', rep: { verdantis: 1 } },
        },
      },
      {
        text: '(Cloaking) Veil the ship and let the Warden lose interest.',
        req: { system: 'cloaking' },
        then: {
          text: `You veil. The Warden's light passes over the place you were and hesitates, puzzled, for a long time. Then it sweeps the garden-ship, the planet, the dead Gate — and goes back to sleep. Whatever it wanted here, it wanted from ships that jump. The gardeners never stop singing.`,
          effects: { rep: { verdantis: 1 } },
        },
      },
    ],
  },
];

export default events;
