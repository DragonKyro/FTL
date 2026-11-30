import type { ChoiceDef, EventDef } from '../../types';

// Dark beacons: systems swallowed by the Collapse front. Gates dying in real
// time, sealed colonies, stranded people, Echo-storms, and things coming back
// through the rings. Everyone here is desperate, and most of them are right.

/** Ilsabet Corran's last request. */
const ilsabetLeaves: ChoiceDef[] = [
  {
    text: 'Let her go.',
    then: {
      text: `You cycle the airlock for her. She thanks everyone by name, every one of them, and steps out into the dark without a suit. She does not drift. She walks, as if there were a floor, toward the light in the ring. Your sensors lose her at four hundred metres.

Afterwards nobody can remember what she cooked. Only that it was very good.`,
      effects: { unflag: 'outerlight.passenger', codex: 'outerlight', log: 'Ilsabet Corran asked to get off at a dead Gate. We let her.' },
    },
  },
  {
    text: 'Refuse. Lock the airlock.',
    then: {
      text: `"Oh," she says, without any disappointment at all. "That's all right. There'll be another stop." She goes back to the galley and makes tea for everyone, and it is the best tea any of you have ever had.

She will ask again. You both know it.`,
    },
  },
];

const events: EventDef[] = [
  {
    id: 'collapse.last_ferry',
    title: 'The Last Ferry',
    speaker: { name: 'Ferry-Captain Hesketh', species: 'sapien', faction: 'independent' },
    text: `The Gate here died forty minutes ago. You can tell by the ferry: a battered civilian barge with nine hundred people aboard, parked exactly where the approach lane used to begin. Its captain is still broadcasting her boarding pass to a ring of dark metal that will never answer.

When she sees you she switches channels. Her name is Hesketh. She has run this ferry for thirty-one years.

"We can make the long burn to Tessary," she says. "Eleven weeks, sublight. We have food for nine. We have fuel for none." She does not ask. She just tells you the numbers, the way you would tell them to a doctor.`,
    pool: { kind: 'dark', weight: 3 },
    choices: [
      {
        text: 'Give them two fuel.',
        req: { fuel: 2 },
        then: {
          text: `You transfer the fuel. Hesketh watches the gauge climb and says nothing for a long moment. "That's Tessary," she says finally. "That's nine hundred people in Tessary." Her passengers send you a recording of themselves cheering, very badly synchronised. You will want that fuel later. You know it already.`,
          effects: { fuel: -2, rep: { independent: 2 } },
        },
      },
      {
        text: 'Take as many aboard as you can carry.',
        then: {
          text: `You can carry eleven, crammed into the cargo bay and the corridors. Hesketh chooses them herself: the youngest, mostly, and one old Ferran who refuses to go and is overruled. At the next station they scatter, all except one, who asks very politely whether you are hiring.`,
          effects: { crew: 'random', rep: { independent: 1 } },
        },
      },
      {
        text: '(Argonite) {sp:argonite} offers to rebuild their drive.',
        req: { species: 'argonite' },
        then: {
          text: `{sp:argonite} spends nine hours in the ferry's engine room, tasting the drive plating and muttering. When they come back they are filthy and pleased. "Ran rich. Always has. Thirty-one years." The ferry's fuel use drops by a third. Tessary is still eleven weeks away, but now they can reach it.`,
          effects: { rep: { independent: 2 }, codex: 'argonite' },
        },
      },
      {
        text: 'Wish them luck.',
        then: {
          text: `Hesketh nods as if she expected nothing else, and perhaps she didn't. "Luck," she says. "Yes. We'll take that too." As you leave, she switches back to the old channel and resumes broadcasting her boarding pass to the dead Gate. Just in case.`,
        },
      },
    ],
  },

  {
    id: 'collapse.last_hour',
    title: 'The Last Hour',
    hazard: 'gatebreach',
    text: `You arrive in time to watch a Gate die.

It takes about an hour. The great ring's segments go dark one at a time, clockwise, like the hand of a clock. Between them, through gaps that should be empty, comes a thin, wrong light. Ships are still trying to go through. A few make it, and the ring flickers each time, as if wincing.

The Verge toll station beside it is evacuating in an orderly panic. Its toll-master, in an immaculate uniform, is still on the channel, still charging. "Gate's open forty more minutes, Captain. Standard rate. Last chance."`,
    pool: { kind: 'dark', weight: 3 },
    choices: [
      {
        text: 'Help evacuate the toll station.',
        then: {
          text: `You take nine of the station's crew aboard while stray light from the ring makes your systems twitch. The last one out is the toll-master, who brings the ledger with him and will not let go of it. "Someone has to keep the accounts," he says, "for when it opens again." Nobody tells him.`,
          effects: { rep: { verge: 2 }, hull: -2, loot: 'low' },
        },
      },
      {
        text: 'Loot the toll vault while everyone is busy leaving.',
        random: [
          {
            weight: 2,
            text: `Nobody stops you. Nobody has time. The vault is full of forty years of tolls, and you take what you can carry while the Gate goes dark segment by segment behind you. It is a great deal of money. The Verge will hear about it. The Verge hears about everything.`,
            effects: { loot: 'high', rep: { verge: -2 } },
          },
          {
            weight: 1,
            text: `The station's pickets have not left yet, and they are very interested in the vault. A Verge cutter swings toward you with its guns live, while behind it the dying ring throws stray light across both ships. "Thief," the toll-master says, almost sadly. "Even now."`,
            effects: { rep: { verge: -2 } },
            fight: { faction: 'verge', template: 'gunship', strength: 0, surrender: true, hazard: 'gatebreach' },
          },
        ],
      },
      {
        text: '(Choir) Ask {sp:choir} what the Gate sounds like.',
        req: { species: 'choir' },
        then: {
          text: `{sp:choir} listens with their forehead pressed to the bulkhead. "Voices," they say. "Going out one by one. Like a choir where people keep leaving the stage." Their voice cracks. "The last ones are saying sorry. Over and over. Sorry, sorry, sorry." They stay there until the final segment goes dark.`,
          effects: { codex: 'choir' },
        },
      },
      {
        text: "(Halene) {sp:halene} can feel the Gate's power ebbing.",
        req: { species: 'halene' },
        then: {
          text: `{sp:halene} kneels with both palms on the deck. "It isn't running out," they say. "It's being let go. Like someone loosening their grip." They draw a long, shaking breath. "Some of it is just falling. I can catch it. Hold still."

The reactor surges and settles one bar higher. {sp:halene} sleeps for a day.`,
          effects: { reactor: 1, codex: 'halene' },
        },
      },
      {
        text: 'Watch until it is done.',
        then: {
          text: `You watch. The last segment goes dark. The wrong light lingers a moment in the empty ring, then folds itself away like a hand withdrawn. On the channel, the toll-master's voice: "Gate closed. Thank you for travelling with the Mercatile Verge." Then nothing, on any band, for a very long time.`,
          effects: { log: 'Watched a Helix Gate die. It took about an hour.' },
        },
      },
    ],
  },

  {
    id: 'collapse.behind_the_seal',
    title: 'Behind the Seal',
    speaker: { name: 'Governor Ama Okonkwo-Reyes', species: 'sapien', faction: 'independent' },
    text: `Thessaly Down has been sealed for ninety-four days. Its Gate went dark during a harvest festival, and the decorations are still up in the orbital port: paper lanterns, faded now, strung along the docking ring.

Governor Ama Okonkwo-Reyes meets you herself. She is tired, precise, and slightly too cheerful. Rationing is working, she says. Morale is good. The colony is more or less self-sufficient. They mainly need news, medicine, and someone to carry letters out.

Behind her, a queue of people holding envelopes stretches the length of the dock.`,
    pool: { kind: 'dark', weight: 3 },
    choices: [
      {
        text: 'Carry the letters out.',
        then: {
          text: `You take two thousand letters, some of them thick as books. People pay with what they have: a jar of honey, a hand-knitted scarf, a little scrap. Somewhere beyond the seal, a mother will learn her son is alive, and that he has a new dog, and that he is sorry about the argument.`,
          effects: { loot: 'low', rep: { independent: 1 } },
        },
      },
      {
        text: 'Sell them supplies, at sealed-system prices.',
        then: {
          text: `The Governor pays without haggling, which tells you everything about how much she needs it. Your hold empties and your accounts fill. Nobody on the dock says anything to you as you leave. Several of them, you notice, are wearing coats far too thin for the cold.`,
          effects: { loot: 'mid', rep: { independent: -1 } },
        },
      },
      {
        text: '(Yssari) Have {sp:yssari} listen to the Governor.',
        req: { species: 'yssari' },
        then: {
          text: `"Morale is good," {sp:yssari} repeats softly, afterwards. "That's the lie. The food is fine; she isn't lying about the food." Their light dims. "She's lying about the children. They've stopped playing. They sit in the corridors and look at the Gate."`,
          choices: [
            {
              text: 'Leave them your medical stores and spare parts.',
              req: { scrap: 20 },
              then: {
                text: `You strip your own stores down to the bone and leave everything at the Governor's office with no note. She finds you at the airlock anyway and does not say thank you, because she knows that if she starts talking she will not stop. She just holds your hand for a while.`,
                effects: { scrap: -20, rep: { independent: 2 } },
              },
            },
            {
              text: 'Carry the letters, and promise to tell someone.',
              then: {
                text: `You take the letters. You promise. The Governor smiles the too-cheerful smile and thanks you, and you both know there is nobody to tell. Still, you write it in the log at every beacon after this: *Thessaly Down. Sealed. The children have stopped playing.*`,
                effects: { loot: 'low', rep: { independent: 1 }, log: 'Thessaly Down. Sealed. The children have stopped playing.' },
              },
            },
          ],
        },
      },
      {
        text: "(Seren) {sp:seren} asks to visit the children's ward.",
        req: { species: 'seren' },
        then: {
          text: `{sp:seren} spends a full day in the colony's school, doing nothing in particular: floating, glowing warmly, humming. By afternoon the children are following the light around the halls in a long, giggling line. By evening they are playing tag in the corridors again.

The Governor watches from a doorway and does not try to look cheerful at all.`,
          effects: { rep: { independent: 2 }, log: 'The children of Thessaly Down played tag again.' },
        },
      },
    ],
  },

  {
    id: 'collapse.neighbours',
    title: 'Neighbours',
    text: `The ship that hails you is a converted ore-hauler with guns welded to its cargo arms. Its captain is a Karrukai with a cracked carapace and a translator box that gives her the voice of an elderly schoolteacher.

"Fuel," says the translator, politely. "All of it. Your missiles too. We are from Pell's Landing, two systems back. The Gate closed. The Consilium did not come." A pause, a click. "We were farmers. We are learning to be something else. Please do not make us practise on you."

Behind her, two more converted haulers drop out of the dark.`,
    pool: { kind: 'dark', weight: 3, hostile: true },
    choices: [
      {
        text: 'Fight.',
        then: {
          text: `"Then we practise," says the translator, still polite, and the welded guns swing round. They are not good at this. They are very determined. Each of the three haulers fires a little better than the last, as if they are learning as they go.`,
          fight: { faction: 'independent', template: 'freighter', strength: 0, surrender: true },
          win: {
            text: `Among the wreckage your drones find seed stock, children's toys, and a farm's worth of ploughshares that were never beaten into anything. {crew} brings one of the toys aboard and puts it on a shelf in the galley, and nobody moves it, and nobody talks about it.`,
          },
          surrender: {
            text: `The Karrukai surrenders. "We are not good at this yet," the translator says, as her crew hands over what they took from the last ship. "We will get better. Everyone does." She clicks something the box does not translate, and they limp away toward the next system.`,
            effects: { loot: 'low' },
          },
        },
      },
      {
        text: 'Give them two fuel and wish them well.',
        req: { fuel: 2 },
        then: {
          text: `"Thank you," says the translator, and the Karrukai clicks something the box doesn't render. They turn toward the next system. You hope the next ship they meet is as generous. You suspect it won't be, and you suspect that by then, they will be ready.`,
          effects: { fuel: -2, rep: { independent: 1 } },
        },
      },
      {
        text: '(Karrukai) {sp:karrukai} answers in click and scent.',
        req: { species: 'karrukai' },
        then: {
          text: `{sp:karrukai} clicks at the screen for a long time, mandibles flared. Slowly, the raider captain's lower.

"She says you are a hard ship with a soft captain," {sp:karrukai} reports, as far as Karrukai report anything. "She says that is the worst kind to rob." The haulers withdraw. {sp:karrukai} seems very pleased with the compliment.`,
          effects: { codex: 'karrukai' },
        },
      },
      {
        text: "(Sensors) Read their reactors before you answer.",
        req: { system: 'sensors' },
        then: {
          text: `Your sensors tell you what the translator box does not: all three haulers are running on fumes. Their reactors are cold-starting on every cycle. They could not chase you if they tried. They can barely hold position.`,
          choices: [
            {
              text: 'Leave them where they are.',
              then: {
                text: `You simply leave. They cannot follow, and they know it, and they do not waste the fuel trying. On the rear scope the three haulers hang in a sad little triangle, and the last thing you hear is the translator, still polite, wishing you a safe voyage.`,
              },
            },
            {
              text: 'Leave them one fuel anyway.',
              req: { fuel: 1 },
              then: {
                text: `You drop a single fuel cell where they can reach it and leave before they can say anything. It will not get them far. It will get them to the next system, where there might be a ship less generous than you, or more. The translator says thank you anyway, very politely.`,
                effects: { fuel: -1, rep: { independent: 1 } },
              },
            },
          ],
        },
      },
    ],
  },

  {
    id: 'collapse.the_storm_sings',
    title: 'The Storm Sings',
    hazard: 'echostorm',
    text: `The Echo-storm hits as you arrive, and for a moment every speaker on the ship plays the same impossible chord.

Then it settles into something worse: voices. Not words, not quite. A pressure of attention, thousands of minds murmuring just past the edge of hearing, all very far away and very tired. The lights flicker in time with it. {crew} has both hands over their ears, which does not help, because the sound is not coming in through their ears.

The storm will pass. The question is what it leaves behind.`,
    pool: { kind: 'dark', weight: 3 },
    choices: [
      {
        text: 'Ride it out. Everyone to quarters.',
        then: {
          text: `It lasts eleven hours. Nobody sleeps; nobody quite stays awake. When it passes, everyone is grey and shaking. Someone has written a line of text across the galley wall in their sleep, in a script nobody aboard can read. You leave it there. Scrubbing it off feels like a bad idea.`,
          effects: { hurtCrew: 10, log: 'Rode out an Echo-storm. Somebody wrote on the galley wall.' },
        },
      },
      {
        text: '(Choir) Let {sp:choir} lead the crew in a counter-chant.',
        req: { species: 'choir' },
        then: {
          text: `{sp:choir} gathers everyone in the galley and teaches them a simple Choral round, four notes, over and over. It gives the mind something to hold. {sp:choir} sings until their voice breaks and keeps going in a whisper.

When the storm passes they sleep for a day. They wake saying it was trying to tell them something, and they almost understood.`,
          effects: { codex: 'choir' },
        },
      },
      {
        text: '(Whisperborn) {sp:whisperborn} has gone very still.',
        req: { species: 'whisperborn' },
        then: {
          text: `{sp:whisperborn} is staring at nothing, lips moving. When they come back, they are already reaching for the navigation console.

"There's a way through," they say. "Past the second moon, the far side of the system. Nobody has charted it." They plot it with steady hands. "It isn't there yet. It will be by the time we arrive."`,
          effects: { reveal: 'map', codex: 'whisperborn' },
        },
      },
      {
        text: '(Echo Lens) Turn the lens into the storm.',
        req: { system: 'echolens' },
        random: [
          {
            weight: 2,
            text: `The lens drinks the storm. For eleven hours it records, filters and stores, and the voices in the crew's heads grow quieter for it, as if the lens were taking the weight. The recordings are worth a great deal to the Choral Order, who will ask very few questions about where you got them.`,
            effects: { loot: 'mid' },
          },
          {
            weight: 1,
            text: `The lens drinks the storm, and the storm notices. The voices focus all at once on the array, like a crowd turning to look at someone who spoke too loudly, and the lens overloads in a shower of sparks. Every speaker on the ship plays the chord again, louder.`,
            effects: { damageSystem: 'echolens', hurtCrew: 5 },
          },
        ],
      },
    ],
  },

  {
    id: 'collapse.the_convoy_returns',
    title: 'The Convoy Returns',
    hazard: 'gatebreach',
    text: `Forty days ago, an evacuation convoy of eleven ships went through this Gate an hour before it sealed. You know because the departure log is still scrolling on the beacon buoy, ship by ship, in cheerful green.

Now the Gate is dark. And the convoy is back.

They are coming out of the dead ring one by one, in exactly the order they left. Their running lights are on. Their transponders are broadcasting arrival notices to a port that evacuated weeks ago. They are in perfect formation, and the formation is turning toward you.`,
    pool: { kind: 'dark', weight: 3, hostile: true, minSector: 3 },
    choices: [
      {
        text: 'Fight your way out.',
        then: {
          text: `You pick the gap between the fourth and fifth ships and drive for it. The convoy does not hurry. It simply flows around you like water around a stone, its stray light flickering across your systems, and its lead ship opens gunports it never had when it left.`,
          fight: { faction: 'outerlight', template: 'carrier', strength: 1, hazard: 'gatebreach' },
          win: {
            text: `The lead ship breaks apart, and the rest of the convoy stops. It hangs there in perfect formation, waiting for an order that will not come. You leave it like that. On every band, the transponders are still announcing their arrival to the empty port.`,
            effects: { loot: 'mid' },
          },
        },
      },
      {
        text: 'Run for the edge of the system.',
        req: { fuel: 1 },
        random: [
          {
            weight: 1,
            text: `You run. The convoy does not change course. It was never coming for you; it was coming home, and you were simply in the way. It flows past toward the empty port without a glance. You burn the fuel anyway. Nobody aboard is willing to sit and watch it dock.`,
            effects: { fuel: -1 },
          },
          {
            weight: 1,
            text: `You run, and the eleventh ship of the convoy is already ahead of you, sitting in your jump lane with its lights on, as if it knew. Perhaps it did. Perhaps it always would have. Its gunports glow with the wrong light.`,
            fight: { faction: 'outerlight', template: 'scout', strength: 0, hazard: 'gatebreach' },
          },
        ],
      },
      {
        text: "You have heard this cadence before. The Sansera's log.",
        req: { flag: 'outerlight.heard_sansera' },
        then: {
          text: `Their transponders pulse in a rhythm you know from the *Sansera* log: the same long pause, the same indrawn breath. In the log it came just before the captain's voice changed. Now you know where the gap is: the half-second when the convoy, like the *Sansera*, stops to listen. You go through it.`,
          effects: { codex: 'outerlight' },
        },
      },
      {
        text: '(Veil) Veil and let them pass.',
        req: { system: 'cloaking' },
        random: [
          {
            weight: 2,
            text: `Veiled, you hold perfectly still as the convoy flows past, close enough to read the names on their hulls. *Wren's Hope. Ninth Daughter. Carry Us.* Through their viewports, passengers are standing at the glass, looking out, smiling. Then they are gone toward the empty port, and you breathe.`,
            effects: { log: 'Watched the evacuation convoy come home.' },
          },
          {
            weight: 1,
            text: `The convoy flows past your veiled hull. All but one. The seventh ship stops beside you. It cannot see you. It waits anyway, patient, with its passengers at the glass, until your veil runs dry. Then it opens its gunports, and in the viewports, everyone waves.`,
            fight: { faction: 'outerlight', template: 'fighter', strength: 0, hazard: 'gatebreach' },
          },
        ],
      },
    ],
  },

  {
    id: 'collapse.the_singer',
    title: 'The Singer',
    hazard: 'echostorm',
    text: `A small Choral pilgrim ship hangs before the sealed Gate, and someone aboard it is singing.

The song is on every band: one voice, an old woman's, steady and unadorned. The Gate's ring is not quite dead. Where the song touches it, a faint green glow crawls along one segment, falters, then crawls again.

"Sister Oriel," says the pilgrim ship's pilot when you hail. He is young and very frightened. "She's been singing for nine hours. She says the Gate is listening. She says she can feel it holding on to her." He swallows. "She says that's good. She says that's how it's supposed to feel."`,
    pool: { kind: 'dark', weight: 2, once: true },
    choices: [
      {
        text: 'Stay and witness.',
        then: {
          text: `You hold position for six more hours. The glow spreads, segment by segment, until a quarter of the ring is softly lit. Then Sister Oriel's voice stops. It does not fade. It simply stops, mid-phrase.

The glow stays. When the pilot goes to her cabin, she is not there. Her seat is still warm.`,
          effects: { rep: { choral: 1 }, codex: 'choral', log: 'Witnessed Sister Oriel sing to a sealed Gate. Her seat was still warm.' },
        },
      },
      {
        text: 'Tell the pilot to make her stop.',
        then: {
          text: `He cuts her comm. Through his open channel you hear her stop mid-note and cry out, not in pain, but like someone woken from a deep sleep. "It was holding me," she says, over and over. "It was holding on and you let go." The glow on the ring fades back to nothing.`,
          effects: { rep: { choral: -1 }, log: 'Stopped Sister Oriel singing to a sealed Gate. She is alive.' },
        },
      },
      {
        text: '(Choir) {sp:choir} wants to join the song.',
        req: { species: 'choir' },
        random: [
          {
            weight: 1,
            text: `Two voices now. The glow spreads twice as fast. Then Sister Oriel's voice stops, and {sp:choir}'s doesn't, and for a terrible minute you think you have lost them. Then they gasp and stop and come back, white and shaking. "It wanted me to stay," they whisper. "It was so *grateful*."`,
            effects: { codex: 'choir', rep: { choral: 1 } },
          },
          {
            weight: 1,
            text: `Two voices now, and the glow spreads twice as fast. Then both voices stop at the same moment, mid-phrase, as if a door had closed on them.

When you reach the comm room, {sp:choir}'s chair is empty and still warm. A quarter of the Gate's ring is softly lit, and stays lit.`,
            effects: { loseCrew: 'choir', rep: { choral: 2 }, log: 'Our Choir sang to a sealed Gate and did not come back.' },
          },
        ],
      },
      {
        text: '(Whisperborn) Ask {sp:whisperborn} what happens when she finishes.',
        req: { species: 'whisperborn' },
        then: {
          text: `"She doesn't finish," {sp:whisperborn} says. "Nobody finishes. That's the point." They rest a hand on the console the way you might rest it on a gravestone. "She'll still be singing in ten thousand years." A pause. "She'll have company. She already does."

You stay until her voice stops. It does, eventually. The glow does not.`,
          effects: { codex: 'whisperborn', rep: { choral: 1 } },
        },
      },
    ],
  },

  {
    id: 'collapse.hairline',
    title: 'Hairline',
    hazard: 'gatebreach',
    text: `The sealed Gate at this beacon has a crack in it. Just one: a hairline fracture across a single segment of the ring, no wider than a finger and sixty kilometres long.

Light is leaking out of it. Not much. A thin, steady seep, like water through a dam. And in the seep, small shapes are drifting out one at a time, the way spores drift from a split pod: scout-sized hulls with no markings, tumbling gently, finding their bearings.

One of them has found its bearings. It is facing you.`,
    pool: { kind: 'dark', weight: 3, hostile: true, minSector: 2 },
    choices: [
      {
        text: 'Destroy it before the others orient.',
        then: {
          text: `You open fire on the oriented one before the rest stop tumbling. It does not dodge so much as arrive somewhere else, unhurried, and its hull begins to glow from inside like a paper lantern. Behind it, the seep from the crack thickens, just slightly, as if something on the other side has noticed.`,
          fight: { faction: 'outerlight', template: 'scout', strength: -1, hazard: 'gatebreach' },
          win: {
            text: `The little hull breaks apart into light and then into nothing. The others, still tumbling, drift back toward the crack as if called home. Your salvage drones find almost nothing in the wreck, and what they do find, nobody wants to keep in the hold for long.`,
            effects: { loot: 'low' },
          },
        },
      },
      {
        text: 'Jump before any more wake up.',
        req: { fuel: 1 },
        then: {
          text: `You burn for the jump point without waiting for a clean solution. Behind you, more small shapes find their bearings, one after another, and turn to watch you go. None of them follow. They do not seem to need to. There will be other ships, and there will be more of them.`,
          effects: { fuel: -1 },
        },
      },
      {
        text: '(Ward Projector) Put the ward over the crack.',
        req: { system: 'ward' },
        then: {
          text: `You cannot seal a Gate. But you can stand in front of it. You bring {ship} in close and spread the ward across the crack, and the seep presses against it like a tide against a sea wall. The small shapes drift back into the light.

For an hour, nothing comes out. Then the ward fails, and you leave.`,
          effects: { damageSystem: 'ward', codex: 'outerlight' },
        },
      },
      {
        text: '(Ferran) {sp:ferran} could crystallise the crack shut.',
        req: { species: 'ferran' },
        then: {
          text: `{sp:ferran} spends two hours on the Gate's surface, pressed against the fracture, resonating until their whole body rings. The crack frosts over with Ferran crystal.

It will not last. Nothing does. But the seep stops, and the shapes that were already out drift lost until your guns find them. {sp:ferran} comes back with new cracks of their own.`,
          effects: { loot: 'low', codex: 'ferran' },
        },
      },
    ],
  },

  {
    id: 'collapse.ghost_lane',
    title: 'Ghost Lane',
    text: `The navigation beacon here never got the message. It is still broadcasting a cheerful lane-guide for the Gate at Corrow, which sealed four months ago, inviting all traffic to approach in an orderly fashion.

They did. Forty-odd ships hang in a neat queue before the dead ring, exactly where the beacon told them to wait. Most are dark. Most have been dark a while. A few still show lights, very dim, the way a house looks when someone is keeping the heat low to make the fuel last.

The beacon chimes again. *Your patience is appreciated.*`,
    pool: { kind: 'dark', weight: 3 },
    choices: [
      {
        text: 'Salvage the dark ships.',
        random: [
          {
            weight: 2,
            text: `The dark ships are cold all the way through, and their holds are full of everything their crews thought they would need on the far side of the Gate. Your drones work down the queue in order. It feels, absurdly, like it would be rude to skip ahead.`,
            effects: { loot: 'mid' },
          },
          {
            weight: 1,
            text: `The third ship is not as dark as it looked. A Loam colony has been living off its hydroponics for four months and would prefer not to be salvaged, thank you. They do, however, offer you a cutting. The cutting introduces itself, and asks whether there is soil aboard.`,
            effects: { crew: 'loam', loot: 'low' },
          },
        ],
      },
      {
        text: 'Check the lit ships for survivors.',
        req: { fuel: 1 },
        then: {
          text: `Eleven people in three ships, rationing air, waiting for the Gate to open because the beacon told them to. They weep when you tell them. You ferry them to the edge of the system, which costs fuel you can't spare, and one of them asks to stay aboard.`,
          effects: { fuel: -1, crew: 'random', rep: { independent: 2 } },
        },
      },
      {
        text: '(Breach Spike) Rewrite the beacon to warn everyone away.',
        req: { system: 'hacking' },
        then: {
          text: `You spike the beacon and change the broadcast. *CORROW GATE SEALED. DO NOT WAIT. NOBODY IS COMING.* It feels cruel. It is probably the kindest thing you will do all week.

On the way out, two of the dim ships start their engines and follow you toward the next system.`,
          effects: { rep: { independent: 1 }, log: 'Rewrote the Corrow lane beacon: nobody is coming.' },
        },
      },
      {
        text: '(Drevant) {sp:drevant} offers to rebuild the beacon properly.',
        req: { species: 'drevant' },
        then: {
          text: `{sp:drevant} spends a day inside the beacon's casing with all three hands busy and the heat-mask pushed up on their forehead. When they come out, it is broadcasting a new guide: the long sublight route to the nearest working Gate, with fuel stops. It also sends a copy to your charts.`,
          effects: { reveal: 'map', rep: { independent: 1 } },
        },
      },
    ],
  },

  {
    id: 'collapse.emergency_articles',
    title: 'Emergency Articles',
    speaker: { name: 'Marshal-Captain Orrin Tesk', species: 'sapien', faction: 'concordat' },
    text: `The garrison at Vaunt's Hold should have pulled out when the Gate sealed. It didn't. A Concordat gunship sits over the colony like a hen over an egg, and its commander has invoked the Emergency Articles.

"Vessel {ship}," says a Marshal-Captain with a voice like gravel in a bucket. "This system is under martial protection. All civilian ships within it are requisitioned for its defence. You will surrender your munitions, fuel, and one crew member with combat training. You will be compensated after the emergency."

You ask when the emergency is expected to end. There is a long pause.`,
    pool: { kind: 'dark', weight: 3, hostile: true },
    choices: [
      {
        text: 'Comply.',
        then: {
          text: `One of your crew volunteers before you have to choose, which is either courage or a kindness to you. They go across with the fuel and the missiles and do not look back. The Marshal-Captain thanks you with real feeling. "Tell them we're still here," he says. "Tell somebody."`,
          effects: { loseCrew: 'random', fuel: -1, missiles: -2, rep: { concordat: 2 } },
        },
      },
      {
        text: 'Offer munitions, but no crew.',
        req: { missiles: 2 },
        then: {
          text: `"Missiles," the Marshal-Captain says. "Well. That's something." He takes them, counts them twice, and lets you go. As you leave, the gunship turns back to the colony and settles over it again, patient and alone. It is the loneliest thing you have seen in a long time.`,
          effects: { missiles: -2, rep: { concordat: 1 } },
        },
      },
      {
        text: 'Refuse.',
        then: {
          text: `"Then I am required to take them," says the Marshal-Captain, and he sounds almost relieved to have an order he understands. The gunship comes about. Below it, the colony's lights flicker, as if the whole planet were holding its breath to see who wins.`,
          effects: { rep: { concordat: -2 } },
          fight: { faction: 'concordat', template: 'gunship', strength: 0, surrender: true },
          surrender: {
            text: `The Marshal-Captain surrenders with his ship burning. "Take what you want," he says. "Leave the colony the rest. That was always the point." You take some of it. You leave the rest, and feel the colony's lights watching you go the whole way out.`,
            effects: { loot: 'low' },
          },
        },
      },
      {
        text: '(Karrukai) {sp:karrukai} remembers being conscripted.',
        req: { species: 'karrukai' },
        then: {
          text: `{sp:karrukai} pushes past you to the comm and clicks at the Marshal-Captain, sharp and fast, displaying an old scar along one foreleg. The man's face changes. "Fourth Shock?" he says. "You were Fourth Shock?" A long silence. "Go on, then. Get them out of here. You've given enough."`,
          effects: { rep: { concordat: 1 }, codex: 'karrukai' },
        },
      },
    ],
  },

  {
    id: 'collapse.witnesses',
    title: 'Witnesses to the Silence',
    speaker: { name: 'Deacon of the Unmade', species: 'sapien', faction: 'unmade' },
    text: `An Unmade ship holds position before a dying Gate. Its hull is scarred with the ritual burns of the order, and its crew have come out onto the hull in suits to watch.

They are not celebrating. They are praying, quietly, hands over their hearts. When they see you, their deacon waves you over with the unhurried courtesy of a mourner at a graveside.

"Come and watch," he says on an open channel. "It's a kindness, this. The kindest thing that will happen in this system for a thousand years. They've held so long. Let them rest."

Behind him, the Gate's last segment flickers.`,
    pool: { kind: 'dark', weight: 2 },
    choices: [
      {
        text: 'Watch with them.',
        then: {
          text: `You watch. The Unmade pray. When the last segment goes dark, the deacon sighs like someone setting down a heavy load, and his crew embrace each other in their suits, awkwardly, helmet against helmet. "Thank you for witnessing," he says. "Most people only ever shout at us."`,
          effects: { codex: 'unmade', rep: { unmade: 1 } },
        },
      },
      {
        text: "Tell them they're killing people.",
        then: {
          text: `"Yes," the deacon says simply. "Some. Fewer than the open Gates will kill if they stay open." He does not sound defensive. He sounds tired. "We've done the arithmetic, Captain. We do it every night. It never comes out kinder." He goes back to his prayers.`,
          effects: { codex: 'unmade' },
        },
      },
      {
        text: 'Attack them while they are out on the hull.',
        then: {
          text: `The deacon sees your gunports open and does not order his crew inside. "Of course," he says. "Someone always does." His people keep praying on the hull as their ship comes about to meet you. It is the most unsettling thing you have ever fired on.`,
          effects: { rep: { unmade: -2, choral: 1 } },
          fight: { faction: 'unmade', template: 'bomber', strength: 0, surrender: true },
          surrender: {
            text: `The deacon surrenders without argument and hands over everything aboard. "It doesn't matter," he says gently. "The Gate is closed. That was the only thing we came to see." He seems to pity you. That is worse than anything he could have said.`,
            effects: { loot: 'mid' },
          },
        },
      },
      {
        text: '(Choir) {sp:choir} is weeping.',
        req: { species: 'choir' },
        then: {
          text: `{sp:choir} listens to the Gate die with tears running down their face. "They're not wrong," they whisper. "It does sound like rest. That's the worst part. It sounds like someone finally being allowed to sleep." They do not look at the Unmade ship again, and they do not speak until the next jump.`,
          effects: { codex: 'unmade' },
        },
      },
    ],
  },

  {
    id: 'collapse.she_asks',
    title: 'Her Stop',
    speaker: { name: 'Ilsabet Corran', species: 'sapien', faction: 'independent' },
    text: `Ilsabet Corran comes to the bridge in her coat. She has tidied her bunk and left the galley spotless and labelled everything in the cold store.

"This is the place," she says, looking out at the dark beacon, at the dead Gate hanging there with its thin, wrong light. "Could you stop here, Captain? Just for a little while. I'd like to get off."

She says it the way someone asks to be let out at their stop. She is smiling. She has been smiling more lately. You realise you cannot remember the last time she slept.`,
    pool: { kind: 'dark', weight: 6, req: { flag: 'outerlight.passenger' } },
    choices: [
      ...ilsabetLeaves,
      {
        text: '(Seren) Ask {sp:seren} to sit with her first.',
        req: { species: 'seren' },
        then: {
          text: `{sp:seren} sits with Ilsabet in the galley for an hour, warm-lit, saying nothing. Slowly, she starts to cry. "Maren," she says. "Tobiah. My children are Maren and Tobiah."

She does not ask to get off again. At the next inhabited system she asks for a Chorus House instead, and you take her there, and she waves until the airlock closes.`,
          effects: { unflag: 'outerlight.passenger', rep: { choral: 1 }, log: 'Ilsabet Corran remembered her children, and chose a Chorus House instead of the light.' },
        },
      },
      {
        text: '(Yssari) Ask {sp:yssari} whether she is still in there.',
        req: { species: 'yssari' },
        then: {
          text: `{sp:yssari} stands beside her for a long minute, light pulsing slowly. Afterwards they take you aside. "There's nothing to read," they say. "She isn't lying. She isn't afraid. She isn't anything, except happy." They look away. "I don't know if that's her, Captain. I don't know if it matters."`,
          choices: ilsabetLeaves,
        },
      },
    ],
  },
];

export default events;
