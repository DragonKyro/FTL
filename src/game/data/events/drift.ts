import type { EventDef } from '../../types';

// Drift Communes — random pool. Arks older than the Consilium that never touch
// a planet, run by Assemblies of everyone, egalitarian inside and wary outside.
// The Collapse cannot strand them, and they are not ready for what that means.

const events: EventDef[] = [
  // ───────────────────────────── hostile ─────────────────────────────
  {
    id: 'drift.exclusion_zone',
    title: 'Forty Thousand Kilometres',
    text: `The ark *Wayless* hangs at the beacon like a cathedral built inside an iceberg: a kilometre of patched hull and frost-glazed habitat rings, older than most planets' histories. Its outer picket hails you before you've finished decelerating.\n\n"Planet-ship. You are inside forty thousand kilometres of *Wayless*. Assembly law sets the line at forty thousand. Turn about." The voice is young, flat and frightened, in the way of someone who has been told what outsiders do. "The last ship that crossed the line brought a fever that killed nine hundred of us. That was a hundred years ago. We remember it like last week. Please turn about."\n\nYou're low on fuel, and the *Wayless* is the only thing here that sells any.`,
    pool: { factions: ['drift'], weight: 3, hostile: true },
    choices: [
      {
        text: `Turn about, and wait at the line.`,
        then: {
          text: `You burn back to the forty-thousand-kilometre line and wait. Eventually a single cargo drone comes out from the ark, leaves a fuel cell floating at the line like a dish left on a doorstep, and goes home without waiting for payment. You leave payment anyway. It's still there when you jump.`,
          effects: { fuel: 1, scrap: -10, rep: { drift: 1 } },
        },
      },
      {
        text: `(Hollow) Let {sp:hollow} make the request.`,
        req: { species: 'hollow' },
        then: {
          text: `{sp:hollow} opens a channel and introduces themselves: synthetic, sterile, carrying nothing that breathes. A long pause. Then an older voice: "A Hollow may cross." {sp:hollow} takes your shuttle in alone and comes back with fuel, a sack of fresh ark-grown fruit, and an offer of work as a long-burn pilot, which they politely decline.`,
          effects: { fuel: 2, rep: { drift: 1 } },
        },
      },
      {
        text: `(Yssari) Let {sp:yssari} answer the picket in light.`,
        req: { species: 'yssari' },
        then: {
          text: `{sp:yssari} answers through your forward running lights: a slow, careful pulse. A pause. Then the picket answers in kind; it's crewed by Yssari too. The conversation that follows is fast and bright and full of jokes you'll never get. When it ends, the picket escorts you in to the line, and a little past it, and the *Wayless* market opens its doors.`,
          effects: { rep: { drift: 1 } },
          store: { faction: 'drift' },
        },
      },
      {
        text: `Cross the line anyway.`,
        then: {
          text: `You keep coming. The picket's voice cracks. "Planet-ship, I am ordered to fire—" and then it does, because it was ordered to and because it is terrified. Behind it, slowly, the *Wayless*'s old defensive batteries begin to wake, one by one, like an animal remembering it has teeth.`,
          effects: { rep: { drift: -2 } },
          fight: { template: 'fighter', strength: 0, flee: true },
          win: {
            text: `The picket falls back, damaged, and the *Wayless* doesn't fire. It closes every port and goes dark and silent until you leave, like a house with all its curtains drawn. You salvage what you can from the picket. Nobody comes out to stop you.`,
            effects: { loot: 'low' },
          },
          fled: {
            text: `The picket breaks off and runs for the ark, its young pilot sobbing on an open channel. The *Wayless* closes every port. You buy nothing, and leave feeling like a story they will be telling their children for the next hundred years.`,
          },
        },
      },
    ],
  },
  {
    id: 'drift.pirate_commune',
    title: 'By Assembly Vote',
    text: `The ark that intercepts you has a jolly red stripe along its hull and a dozen small, fast ships nested in its docking rings like wasps in a hive. Its name, *Slow Mercy*, is the most ironic thing you have seen all week.\n\n"Hello, outsider!" A cheerful grey-haired Sapien woman, apron over her flight suit. "You've entered the cruising waters of the *Slow Mercy*. By Assembly vote — four thousand one hundred to three thousand nine hundred and six, very close, you'd have liked the minority — we levy a quarter of every passing cargo." She beams. "Or our Assembly can vote on taking all of it. We're very democratic. It's quite slow."`,
    pool: { factions: ['drift'], weight: 2, hostile: true, maxSector: 6 },
    choices: [
      {
        text: `Pay the Assembly's share.`,
        then: {
          text: `You pay. The woman reads you the vote tally again, with obvious pride. "The minority wanted to give you a fruit basket," she adds. "They're sending it anyway. We respect our minorities." A small drone delivers a basket of hydroponic fruit with a handwritten note: *Sorry about the majority.*`,
          effects: { scrap: -25, rep: { drift: 1 } },
        },
      },
      {
        text: `Ask to address the Assembly.`,
        random: [
          {
            weight: 1,
            text: `To your surprise, she says yes. You get three minutes on the ark's public channel, in front of eight thousand people eating dinner, and argue that piracy is beneath them. There's a revote. You win by nineteen. The woman is delighted. "Democracy!" she says, and waves you through.`,
            effects: { rep: { drift: 1 } },
          },
          {
            weight: 1,
            text: `To your surprise, she says yes. You get three minutes on the ark's public channel, in front of eight thousand people eating dinner, and argue that piracy is beneath them. There's a revote. You lose by eleven. You pay. The minority sends a fruit basket, which helps a little.`,
            effects: { scrap: -25 },
          },
        ],
      },
      {
        text: `(Ion weapon) Ion their nested raiders before they launch.`,
        req: { weaponFamily: 'ion' },
        then: {
          text: `You put one precise ion volley into the docking rings, and every nested raider goes dark in its cradle at once. A stunned silence. Then the woman laughs. "Well! That's a motion I didn't see on the agenda." The Assembly votes, very quickly, to waive your levy, and to ask you how you did that.`,
        },
      },
      {
        text: `Refuse. Let them vote on that.`,
        then: {
          text: `"Oh, they will," she says, and they do: you watch the tally climb on an open channel, faster than you'd expect. Motion carried. The nested raiders peel out of the docking rings in a buzzing cloud, and the jolly red stripe suddenly looks a good deal less jolly.`,
          effects: { rep: { drift: -1 } },
          fight: { template: 'gunship', strength: 0, surrender: true },
          win: {
            text: `The raiders scatter back to their nest. The Assembly holds an emergency session, audible on the open channel, and votes by a wide margin to leave you alone. The minority sends a fruit basket. Under the fruit is a crate of very good parts.`,
            effects: { loot: 'mid' },
          },
          surrender: {
            text: `The *Slow Mercy*'s Assembly votes to surrender, by nearly two thousand. The woman reads the tally to you herself, a little sheepishly. "Democracy," she says. "It's slow, but it does get there." Their stores transfer with a fruit basket balanced on top.`,
            effects: { loot: 'mid' },
          },
        },
      },
    ],
  },
  {
    id: 'drift.envoy',
    title: 'The Envoy',
    speaker: { name: 'Envoy Saoirse Vael', species: 'halene', faction: 'drift' },
    text: `Two arks share this beacon and do not acknowledge each other. The *Hearthsong* flies Choral blue and plays the Echo through hull speakers you can hear on every band. The *Unlit* flies nothing at all, and has painted over every light on its hull.\n\nThe *Hearthsong*'s Assembly hails you. Their envoy is a Halene elder with a shaking voice and a sealed letter. "Our grandparents and theirs were one ark, once. Then the Echo divided us. Sixty years of inter-ark killings." She holds up the letter. "They will not let a Choral ship within range. They might let *you*. Carry me across. Let me give them this. Let one of us say sorry first."`,
    pool: { factions: ['drift'], weight: 2, hostile: true, minSector: 3, once: true },
    choices: [
      {
        text: `Carry the envoy across.`,
        then: {
          text: `You take the envoy aboard and cross the gulf between the two arks at a careful crawl. Halfway there, the *Unlit* opens fire — not warning shots. Its gunners have waited sixty years for a Choral ship to try exactly this, and they do not believe you are anything else.`,
          fight: { template: 'gunship', strength: 1, surrender: true },
          win: {
            text: `The *Unlit*'s picket falls back. In the silence afterwards, the ark sends one short message: *Send her. Alone.* The envoy goes across in a pod. She doesn't come back. A day later, the *Unlit* relights a single light on its hull, and holds it.`,
            effects: { rep: { drift: 1, choral: 1 }, loot: 'mid', log: 'Carried an envoy between the Hearthsong and the Unlit. One light came back on.' },
          },
          surrender: {
            text: `The *Unlit*'s picket surrenders, and its pilot, an angry young Sapien, demands to know what you're carrying. The envoy tells him herself over your open channel. He listens. Then he escorts her across personally, without another word. Neither ark tells you how it ends.`,
            effects: { rep: { drift: 1, choral: 1 }, loot: 'low', log: 'Carried an envoy between the Hearthsong and the Unlit.' },
          },
        },
      },
      {
        text: `(Veil) Cloak, and carry her right to their airlock.`,
        req: { system: 'cloaking' },
        then: {
          text: `You cross the gulf cloaked, slow and silent, and decloak a hundred metres from the *Unlit*'s main lock — close enough that firing on you would scorch their own hull. A long, long pause. Then the lock opens. The envoy goes in alone. You never learn what's said. A day later, the *Unlit* relights a single light on its hull.`,
          effects: { rep: { drift: 2, choral: 1 }, log: 'Carried an envoy between the Hearthsong and the Unlit. One light came back on.' },
        },
      },
      {
        text: `(Ward Projector) Raise your ward and take her across under fire.`,
        req: { system: 'ward' },
        then: {
          text: `You take the envoy across with your ward blazing. The *Unlit* fires at you for nine minutes straight, and every shot breaks on the ward like rain on glass. At last, perhaps out of sheer curiosity, they stop. The lock opens. The envoy goes in. A day later, the *Unlit* relights a single light on its hull.`,
          effects: { rep: { drift: 2, choral: 1 }, log: 'Carried an envoy between the Hearthsong and the Unlit. One light came back on.' },
        },
      },
      {
        text: `Decline. Sixty years isn't yours to fix.`,
        then: {
          text: `The envoy nods, the letter trembling in her hand. "No," she says. "It's mine. I only hoped I wouldn't have to do it alone." As you jump, a single small pod leaves the *Hearthsong* and starts across the gulf toward the dark ark. You don't stay to see whether the *Unlit* fires.`,
        },
      },
    ],
  },
  {
    id: 'drift.verge_sanction',
    title: 'Individual Sanctions',
    text: `A Verge enforcement cutter is trying to seize a Drift ark, and it is going badly. The ark, *Never Landed*, voted last year to run cargo for the Black Vein. The Council of Ledgers has "individually sanctioned" it — so every other ark at this beacon has come to stand beside it in solidarity: five huge, slow, ancient hulls in a ring, guns cold, saying nothing at all.\n\n"Neutral vessel," the Verge officer hails you, sweating. "You are hereby offered a recovery contract on the sanctioned ark. Disable its drive. A tenth of the assessed value is yours." Behind him you hear someone say, quietly, *sir, they're all turning toward us.*`,
    pool: { factions: ['drift'], weight: 2, hostile: true, minSector: 2 },
    choices: [
      {
        text: `Take the contract and hit the sanctioned ark.`,
        then: {
          text: `You line up on *Never Landed*'s drive. The five other arks, as one, light their guns — and turn them on you, not the cutter. The Verge officer makes a small despairing noise. The nearest ark's picket ships are already launching toward you in a tight, practised wedge.`,
          effects: { rep: { drift: -2, verge: 1 } },
          fight: { template: 'gunship', strength: 1, surrender: true },
          win: {
            text: `The picket falls back. The arks don't fire their own great guns, though they could. They simply close ranks around *Never Landed* and wait, patient as ice, until the Verge cutter gives up and goes home. The officer pays you a tenth of nothing, and apologises.`,
            effects: { loot: 'low' },
          },
          surrender: {
            text: `The picket ships surrender, and the arks' joint Assembly sends you a message signed by forty thousand people: *Leave.* The Verge officer doesn't pay you either. "The contract specifies the *sanctioned* ark," he says miserably. "You disabled the wrong ones."`,
            effects: { loot: 'low' },
          },
        },
      },
      {
        text: `Stand with the arks.`,
        then: {
          text: `You bring {ship} into the ring beside the arks and go silent, guns cold, like them. The Verge officer stares at the six of you for a long moment, swears, and opens fire on the smallest target — which is you — because his contract says that somebody has to pay.`,
          effects: { rep: { drift: 2, verge: -1 } },
          fight: { faction: 'verge', template: 'fighter', strength: 0, surrender: true },
          win: {
            text: `The cutter breaks off and runs. The arks' joint Assembly, forty thousand people voting across six hulls, grants you the freedom of every ark at this beacon, which turns out to mean fuel, food and a very long dinner.`,
            effects: { fuel: 2, loot: 'mid' },
          },
          surrender: {
            text: `The Verge officer surrenders and, with visible relief, files the sanction as "unenforceable in practice". The arks' Assembly sends fuel and an invitation to dinner. Dinner on a Drift ark, you discover, lasts about nine hours and involves a great deal of singing.`,
            effects: { fuel: 2, loot: 'low' },
          },
        },
      },
      {
        text: `(Grav Anchor) Anchor the cutter until everyone calms down.`,
        req: { system: 'gravanchor' },
        then: {
          text: `Your anchor bites into the cutter and it stops dead, drive howling. You hail everyone at once and explain that nobody is going anywhere until they've talked. It takes three hours. The cutter leaves with a written promise from *Never Landed* to stop running Vein cargo through Verge lanes — which everyone understands to mean *where you can see*. Everybody calls it a win.`,
          effects: { rep: { drift: 1, verge: 1 } },
        },
      },
      {
        text: `Leave before it starts.`,
        then: {
          text: `You jump before anyone decides which side you're on. Behind you, six arks and one sweating Verge officer settle into a standoff that could last a week, because the arks have nowhere better to be and all the time in the world to be there.`,
        },
      },
    ],
  },

  // ───────────────────────────── peaceful ─────────────────────────────
  {
    id: 'drift.long_burn_ride',
    title: 'Riding the Long Burn',
    text: `The ark *Ninth Generation* is taking riders. Small ships dock to its long hull like remoras on a whale and ride along through the slow dark, for a fraction of any Verge toll, on the ark's schedule, to wherever the ark is going next. Its passenger steward, a Loam with a slate and infinite patience, explains the terms.\n\n"You may trade at the market ring. You may sleep in the guest decks. You may not touch the hydroponics, argue with children, or bring anything that burns." A pause. "Most riders find it restful. Some find it unbearable. We have never been able to predict which."`,
    pool: { factions: ['drift'], weight: 3 },
    choices: [
      {
        text: `Trade at the market ring.`,
        then: {
          text: `The market ring is a loop of stalls run by people who have never stood on a planet and never intend to. They trade in labour-hours, fuel and favours as often as scrap, and they regard your money with polite curiosity, like a seashell. Everything is well made. Everything is built to last.`,
          store: { faction: 'drift' },
        },
      },
      {
        text: `Ride the long burn for a while.`,
        then: {
          text: `You dock and ride along for what turns out to be eleven days. It is very quiet. The children stare at you. On the ninth day {crew} is discovered teaching a class on planetary weather to a crowd of fascinated eight-year-olds. When you undock, your tanks are full and you feel a strange reluctance to leave.`,
          effects: { fuel: 3, scrap: -10, rep: { drift: 1 } },
        },
      },
      {
        text: `(Loam) Let {sp:loam} visit the steward's colony-kin.`,
        req: { species: 'loam' },
        then: {
          text: `{sp:loam} disappears into the ark's fungal gardens with the steward for a day, and comes back moving more slowly and smelling of rain. "My colony and theirs shared a garden four hundred years ago," they say. "They remembered me." The ark gives you living sap for your walls, and fills your tanks without asking for anything.`,
          effects: { augment: 'living_sap', fuel: 2 },
        },
      },
      {
        text: `Decline. You keep your own schedule.`,
        then: {
          text: `"Planet people always do," says the steward, without malice. "You live so fast. It must be very tiring." The *Ninth Generation* moves on at its own pace, which is the pace of things that intend to outlast you, and almost certainly will.`,
        },
      },
    ],
  },
  {
    id: 'drift.long_burn_compact',
    title: 'The Long-Burn Compact',
    speaker: { name: 'Assemblywoman Orla Fenwright', species: 'sapien', faction: 'drift' },
    text: `A Drift tug pulls alongside, and its pilot, a broad-shouldered assemblywoman with frost in her eyebrows, holds up a document printed on actual paper.\n\n"The Long-Burn Compact. Sign it, and any Drift ark or tug will give you safe passage, berth and fuel at Commune rates." She taps it. "In return, you swear not to pay a Verge toll while the Compact stands. Not one. You go around. You take the slow way. You let them see an empty lane." A shrug. "It's a lot to ask of planet-people. Most don't sign. The ones who do, we remember for three generations."`,
    pool: { factions: ['drift'], weight: 2, once: true },
    choices: [
      {
        text: `Sign the Compact.`,
        then: {
          text: `You sign. The assemblywoman countersigns with an inked thumbprint, rolls up the paper and tucks a copy into your hatch. "There. Now you're a little bit Drift. Don't let it go to your head; it takes about a hundred years to sink in." She fills your tanks before she leaves, as the Compact promises.`,
          effects: { flag: 'drift.compact_signed', rep: { drift: 2, verge: -1 }, fuel: 2, log: 'Signed the Long-Burn Compact. No Verge tolls.' },
        },
      },
      {
        text: `Ask what happens if you break it.`,
        then: {
          text: `"Nothing," she says. "No fines. No hunters. We just stop telling stories about you." She considers this. "That's the worst thing a Commune can do to anyone. Ask the Verge; they've been out of our stories for three hundred years, and they still haven't worked out why it hurts."`,
          choices: [
            {
              text: `Sign the Compact.`,
              then: {
                text: `You sign. The assemblywoman countersigns with an inked thumbprint and tucks a copy into your hatch. "Good. You asked the right question first. That's very Drift of you." She fills your tanks before she leaves, as the Compact promises, and tells you the names of three arks who'll be glad to see you.`,
                effects: { flag: 'drift.compact_signed', rep: { drift: 2, verge: -1 }, fuel: 2, log: 'Signed the Long-Burn Compact. No Verge tolls.' },
              },
            },
            {
              text: `Decline, respectfully.`,
              then: {
                text: `"Respectfully," she repeats, and seems to like the word. She rolls the paper back up. "The offer stands. It always has. Arks are patient." She leaves you a little fuel anyway, unasked, because that's what arks do for people they might one day tell stories about.`,
                effects: { fuel: 1 },
              },
            },
          ],
        },
      },
      {
        text: `Decline.`,
        then: {
          text: `"Most do," says the assemblywoman. "Tolls are fast. Arks are slow. I understand it; I just don't admire it." She rolls the paper back up with great care, as though it might be needed again soon, and leaves without another word.`,
        },
      },
    ],
  },
  {
    id: 'drift.quiet_accountant',
    title: 'The Quiet Accountant',
    text: `The ark *The Drift Abides* is doing well — suspiciously well, for an ark. New hull plating. New hydroponics. A school ring that wasn't there a year ago. The Assembly credits its new treasurer: a soft-spoken Sapien called Mister Calloway, who arrived as a rider two years ago and simply never left.\n\nCalloway invites you to tea in the accounts office, where every ledger is beautifully kept. "I help where I can," he says. "The ark took me in when I had nowhere else." He's charming. He's generous. And his ledgers balance in a very particular thirteen-column cadence that {crew} has seen once before, in a briefing about a House that officially no longer exists.`,
    pool: { factions: ['drift'], weight: 2, minSector: 3, once: true },
    choices: [
      {
        text: `Tell the Assembly what you suspect.`,
        then: {
          text: `You tell the Assembly, in full session, eight thousand people in a ring around you. Calloway doesn't deny it. He simply asks them to vote. "I've made you richer," he says. "I've built you a school. Who else has?" The Assembly votes. He stays, by four hundred. They thank you for your honesty and do not invite you back.`,
          effects: { rep: { drift: -1 }, log: 'Told an ark its treasurer was Andrachen. They kept him.' },
        },
      },
      {
        text: `(Mhirsa) Let {sp:mhirsa} meet Mister Calloway.`,
        req: { species: 'mhirsa' },
        then: {
          text: `{sp:mhirsa} walks into the accounts office and looks at Calloway, and Calloway goes still in the specific way of a man who has seen that face in a ledger. Nobody says anything. {sp:mhirsa} doesn't need to. By morning Calloway has resigned "for reasons of health" and is gone on the first tug. The Assembly never learns why. The Compact does.`,
          effects: { rep: { mhirsa: 2 }, log: 'An Andrachen Auditor left an ark the morning after meeting your Mhirsa crewmate.' },
        },
      },
      {
        text: `(Andrachen evidence) Match his ledgers to the Concordat lading numbers you saw.`,
        req: { flag: 'concordat.andrachen_evidence' },
        then: {
          text: `The lading numbers from those Concordat crates are in Calloway's ledgers, line for line: same escrow account, same gilded-hand front. You show him. He reads it, sighs, and closes the book. "The Concordat, the Verge, this ark. It's all one ledger, Captain. It always was." He's gone by morning. He leaves the school ring behind. You suspect he'd say that was the point.`,
          effects: { rep: { drift: 1, mhirsa: 1 }, log: 'Traced one Andrachen ledger from a Concordat freighter to a Drift ark.' },
        },
      },
      {
        text: `Accept his tea and say nothing.`,
        then: {
          text: `You drink his tea, which is excellent, and say nothing. Calloway walks you to the dock himself and presses a small, heavy envelope into your hand "for your discretion, which I can see is admirable". You open it on your bridge. It's a great deal of scrap. It is also, you realise, a receipt.`,
          effects: { loot: 'mid', log: 'Took an Andrachen envelope for your discretion.' },
        },
      },
      {
        text: `Tip off the Mhirsa Compact.`,
        then: {
          text: `You send a quiet message to a Compact relay. Within a week a Yokebreaker ship arrives and demands Calloway's expulsion. The Assembly refuses — outsiders do not tell an ark whom to keep — and the standoff lasts a month. Calloway eventually leaves on his own. Nobody on the ark forgives you.`,
          effects: { rep: { mhirsa: 1, drift: -2 } },
        },
      },
    ],
  },
  {
    id: 'drift.ground_question',
    title: 'The Ground Question',
    text: `A young Sapien is waiting at your airlock when you dock with the ark *Hearth*, a bag at his feet and his whole face set like a door. Behind him, an old woman — his grandmother, by the look of her — is shouting at him in the ark's clipped dialect.\n\n"I want to see a sky," he tells you. "A real one, with weather. I want to stand on something that isn't moving. I'm twenty. I've never been past the outer ring." His grandmother cuts in, hoarse. "We built the arks so nobody would ever be stranded. Every planet is a trap. The Gates are proving it. You'll die on a rock with no way off."\n\nThey both turn to look at you.`,
    pool: { factions: ['drift'], weight: 2 },
    choices: [
      {
        text: `Take him aboard.`,
        then: {
          text: `He shoulders his bag and walks past his grandmother onto your ship without looking back, which is how you know what it costs him. His name is Piet Hallorann. For three jumps he spends every spare minute at a viewport. On the fourth, he asks you, very quietly, what rain smells like.`,
          effects: { crew: { species: 'sapien', name: 'Piet Hallorann' }, rep: { drift: -1 } },
        },
      },
      {
        text: `(Loam) Ask {sp:loam} to speak to them both.`,
        req: { species: 'loam' },
        then: {
          text: `{sp:loam} sits with the grandmother and the grandson for an hour and tells them, slowly, about a colony that lived in one garden for two hundred years and then sent a single spore away on the wind. "We remember both," {sp:loam} says, "the staying and the going." At the end, the grandmother walks him to your airlock herself, and asks you to bring him back one day.`,
          effects: { crew: { species: 'sapien', name: 'Piet Hallorann' }, rep: { drift: 1 } },
        },
      },
      {
        text: `Side with his grandmother.`,
        then: {
          text: `You tell him the truth as you see it: the Gates are failing, the worlds are getting smaller, and the arks are the only thing that hasn't changed. He stares at you as if you'd slapped him. His grandmother takes his bag, gently, and leads him back inside. As the lock closes you hear him crying. You hear her, too.`,
          effects: { rep: { drift: 1 } },
        },
      },
      {
        text: `Stay out of it.`,
        then: {
          text: `You tell them it isn't your decision, which is true and useless. The young man looks at you a long time, then picks up his bag and walks back into the ark without looking at his grandmother either. You suspect neither of them will mention it again, and neither will ever stop thinking about it.`,
        },
      },
    ],
  },
  {
    id: 'drift.hollow_pilots',
    title: 'Pilots Wanted',
    text: `The ark *Patience* is recruiting. A notice runs on every open band at the beacon, warm and slightly desperate: *LONG-BURN PILOTS WANTED. HOLLOW PREFERRED. NO LIFE SUPPORT REQUIRED. FULL ASSEMBLY RIGHTS. FOREVER, IF YOU LIKE.*\n\nThe recruiter who hails you is an elderly Drevant with a heat-mask painted in the ark's colours. "A long burn is forty years between stars. Breathing pilots get old. Hollow don't." He hesitates. "We'd make anyone welcome. But a Hollow could be *home* here. Nobody on this ark would ever call them traitor, or abomination, or equipment."`,
    pool: { factions: ['drift'], weight: 2 },
    choices: [
      {
        text: `(Hollow) Tell {sp:hollow} the choice is theirs.`,
        req: { species: 'hollow' },
        then: {
          text: `{sp:hollow} listens to the whole offer without moving. Then they ask the recruiter a single question: "Would I be crew, or would I be part of the ship?" The Drevant considers it honestly, for a long time. "Crew," he says. "Always crew. Even when you're the only one awake."`,
          choices: [
            {
              text: `Let them go, with your blessing.`,
              then: {
                text: `{sp:hollow} packs nothing, because they own nothing, and shakes your hand with great care. "Forty years between stars," they say. "I'll think of you at about year twelve." The *Patience*'s Assembly sends thanks: a full tank, a crate of parts, and a navigator's chart of the whole sector.`,
                effects: { loseCrew: 'hollow', fuel: 3, loot: 'mid', reveal: 'map', log: 'A Hollow crewmate left to pilot an ark across forty years of dark.' },
              },
            },
            {
              text: `Ask them to stay.`,
              then: {
                text: `{sp:hollow} is quiet a long moment. Then they decline the offer, politely, for now. "I've only just got a body," they say. "I'd like to see where it goes first." The recruiter nods, unoffended, and sends a ration crate "for when you change your mind". You notice {sp:hollow} keeps the notice's frequency saved.`,
                effects: { loot: 'low' },
              },
            },
          ],
        },
      },
      {
        text: `Ask about the forty years.`,
        then: {
          text: `"You'd be surprised how fast forty years goes," the Drevant says, "when you're always arriving somewhere." He tells you about the last long burn: the births, the deaths, the year the hydroponics failed and the year they flowered. Then he sends you their chart of this sector, "for planet-people, who are always in a hurry".`,
          effects: { reveal: 'map' },
        },
      },
      {
        text: `Wish them luck.`,
        then: {
          text: `You wish them luck. The notice keeps running behind you on every band as you jump: an ark at the edge of the light, asking anyone who doesn't need to breathe to come and live forever in the dark between stars.`,
        },
      },
    ],
  },
  {
    id: 'drift.ark_failing',
    title: 'Common Table',
    text: `The distress call isn't official. It's coming from a children's study-net aboard the ark *Common Table*, on a band nobody uses, in a careful, frightened voice. "Hello. We're not meant to call outsiders. The Assembly voted. But the air recyclers on rings four to nine stopped, and the grown-ups say they'll fix it and they haven't, and it's getting hard to think."\n\nYour sensors confirm it: the ark's atmosphere is souring ring by ring. Its engineers are working. They're losing. And the Assembly, by a narrow vote, has refused outside help — because the last time an ark let outsiders aboard to fix something, the outsiders kept the ark.`,
    pool: { factions: ['drift', 'independent'], kind: 'distress', weight: 2, minSector: 2, once: true },
    choices: [
      {
        text: `(Graven) Send {sp:graven} in through a maintenance hatch.`,
        req: { species: 'graven' },
        then: {
          text: `{sp:graven} needs no air, asks no questions, and was built ten thousand years ago to fix exactly this kind of thing. They cycle through an unwatched maintenance hatch and vanish. Six hours later the recyclers on rings four to nine cough back to life. {sp:graven} returns smelling of ozone. The child on the study-net says thank you forty times.`,
          effects: { rep: { drift: 2 }, log: 'Fixed the Common Table\'s air without the Assembly ever knowing.' },
        },
      },
      {
        text: `(Drevant) Have {sp:drevant} diagnose the fault over the child's channel.`,
        req: { species: 'drevant' },
        then: {
          text: `{sp:drevant} listens to the recyclers' fault-hum over the child's channel and diagnoses it in four minutes: a cascading sensor fault, not a mechanical one. The engineers have been fixing the wrong thing. {sp:drevant} talks the child through relaying the fix, step by careful step, to a grown-up who will listen. The recyclers restart.`,
          effects: { rep: { drift: 2 }, log: 'Talked a child through saving the Common Table.' },
        },
      },
      {
        text: `Dock, and offer help openly.`,
        random: [
          {
            weight: 1,
            text: `The Assembly hears you on an emergency channel and votes again. This time, by sixty, they let you in. Your crew work eleven hours beside ark engineers who won't meet your eye — and then, around hour nine, start to. When the recyclers restart, the Assembly grants you fuel, food, and the freedom of the ark.`,
            effects: { fuel: 2, rep: { drift: 2 }, loot: 'low' },
          },
          {
            weight: 1,
            text: `The Assembly hears you out and votes again: no. Its pickets move to block you, apologetic and unyielding. You leave a crate of spare filters floating at the line and hope someone fetches it. Three days later, the *Common Table*'s air is breathable again. Nobody ever tells you whether the filters helped.`,
            effects: { scrap: -10, rep: { drift: 1 } },
          },
        ],
      },
      {
        text: `Leave it to the ark.`,
        then: {
          text: `Arks are proud and arks are old, and this one has survived worse. You tell the child the grown-ups will fix it, and hope you're right. The study-net goes quiet as you jump and stays quiet, and you never learn whether that means the air came back, or something else entirely.`,
        },
      },
    ],
  },
];

export default events;
