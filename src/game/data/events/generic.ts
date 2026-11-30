import type { ChoiceDef, EventDef } from '../../types';

// Events that can happen anywhere: distress calls, hazards, quiet beacons,
// derelicts, Vyrnari ruins, merchants, recruits, and a few oddities you
// will only meet once. Fights here name their faction, since the beacon's
// owner is rarely the one shooting.

/** What to do about the bait at a too-convenient distress call. */
const baitChoices: ChoiceDef[] = [
  {
    text: 'Hit them first, while their reactors are still banked.',
    then: {
      text: `You go in hot on the nearest cold spot before it has finished warming its reactor. Its crew were expecting a rescue ship with its guard down. What they get is your first volley through their engine room. The other two scramble to light up and join the fight.`,
      fight: { faction: 'blackvein', template: 'gunship', strength: -1, surrender: true },
    },
  },
  {
    text: 'Leave them to wait for someone else.',
    then: {
      text: `You jump away and broadcast a warning on every band about the bait at this beacon. It may save someone. It may not; people answer distress calls because people are like that. You hope that whoever answers next scans first. You suspect they won't.`,
      effects: { log: 'Warned the lanes about a pirate distress trap.' },
    },
  },
];

/** Whether to take the humming shard from the vault. */
const shardChoices: ChoiceDef[] = [
  {
    text: 'Take it anyway.',
    then: {
      text: `You lift the shard from its cradle. The hum fills the ship at once, low and everywhere: in the deck plates, the water pipes, the back of everyone's teeth. Your reactor runs smoother. Your shields charge faster. Far away, something that was holding on is holding on to a little less.`,
      effects: { augment: 'vyrnari_shard', flag: 'generic.relic_aboard', codex: 'wardens' },
    },
  },
  {
    text: 'Leave the shard. Take the smaller things.',
    then: {
      text: `You leave the shard humming in its cradle and take only the small things around the edges of the vault: fittings, a lens, a tool worn smooth by hands that were not hands. On the way out, the hum seems to follow you up the stairs, and then, gratefully, to let you go.`,
      effects: { loot: 'mid' },
    },
  },
];

const events: EventDef[] = [
  // ───────────────────────────── distress ─────────────────────────────
  {
    id: 'generic.reactor_scram',
    title: 'Reactor Scram',
    speaker: { name: 'Captain Thrum', species: 'drevant', faction: 'independent' },
    text: `The distress call is a recorded loop, and under the loop you can hear the alarm. A small freighter, the *Gerta's Promise*, hangs at the beacon with its reactor shielding glowing a dull cherry red. Its crew of four are trapped behind a jammed bulkhead on the wrong side of the engine room.

"Twenty minutes," says the captain, an elderly Drevant with a calm, cracked voice. "Thirty, maybe. Then it's over, one way or another. You don't have to come close. I'd understand."

You could dock and cut them out. You would be very close indeed if the reactor goes.`,
    pool: { kind: 'distress', weight: 3 },
    choices: [
      {
        text: 'Dock and cut them out.',
        random: [
          {
            weight: 2,
            text: `You dock, cut, and haul four coughing spacers through your airlock with eight minutes to spare. The reactor scrams itself on its own an hour later, as if embarrassed. Captain Thrum pays you with everything aboard, and their youngest deckhand asks, shyly, whether you are hiring.`,
            effects: { loot: 'low', crew: 'random', rep: { independent: 1 } },
          },
          {
            weight: 1,
            text: `You get them out. You are still undocking when the reactor goes. The blast tears down your flank and fills every room with the smell of hot metal, and for a moment nobody is sure the ship will hold. It does. Four strangers sit in your galley, alive, saying thank you.`,
            effects: { hull: -5, hurtCrew: 10, rep: { independent: 1 } },
          },
        ],
      },
      {
        text: '(Argonite) Send {sp:argonite} into the reactor room.',
        req: { species: 'argonite' },
        then: {
          text: `{sp:argonite} crosses on a tether, walks into the reactor room the crew cannot reach, and spends eleven minutes with their arms inside the shielding up to the elbows, humming tunelessly. The cherry glow fades to orange, then to nothing.

Captain Thrum pays you with everything aboard and tries to give {sp:argonite} a medal made of a bottle cap.`,
          effects: { loot: 'mid', rep: { independent: 2 } },
        },
      },
      {
        text: "(Drevant) {sp:drevant} can read the reactor's heat from here.",
        req: { species: 'drevant' },
        then: {
          text: `{sp:drevant} watches the heat signature for a minute, head tilted. "The bulkhead isn't jammed," they say. "It's locked. From their side. Someone panicked." They talk the trapped crew through the override, calmly, one hand at a time, and then through the scram procedure. Captain Thrum calls them a credit to the species.`,
          effects: { loot: 'low', rep: { independent: 2 } },
        },
      },
      {
        text: 'Keep your distance and wait.',
        random: [
          {
            weight: 1,
            text: `You wait at a safe distance, feeling useless. After nineteen minutes the trapped crew get the bulkhead open themselves and scram the reactor with seconds to spare. They thank you anyway, for staying. "It helps," Captain Thrum says, "having someone watching." They send over a little scrap.`,
            effects: { loot: 'low' },
          },
          {
            weight: 1,
            text: `You wait at a safe distance. At twenty-six minutes, the reactor goes. When the light fades, there is nothing at the beacon but a slowly expanding ring of glitter, and the recorded distress loop, still playing from a buoy that was thrown clear.`,
            effects: { log: 'The Gerta\'s Promise was lost with all hands. We waited at a safe distance.' },
          },
        ],
      },
    ],
  },

  {
    id: 'generic.too_convenient',
    title: 'Too Convenient',
    text: `A passenger liner, transponder screaming, drifts with its engines dark. *Hull breach. Forty souls. Please respond.* The voice is a young man's, panicking beautifully.

It is a very good distress call. It is almost exactly the distress call they warn you about in flight school: the one with the liner, and the forty souls, and the young man panicking beautifully.

Your sensors show a liner. They also show, at the edge of the beacon, three cold spots that could be asteroids, or could be ships with their reactors banked low.`,
    pool: { kind: 'distress', weight: 3, hostile: true },
    choices: [
      {
        text: 'Respond anyway. People could be dying.',
        then: {
          text: `You go in. Halfway to the liner, the asteroids light up, one after another, and the young man on the channel stops panicking and starts laughing. "Thank you for responding," he says. "Your call is very important to us." Three raiders come out of the dark.`,
          fight: { faction: 'blackvein', template: 'gunship', strength: 0, surrender: true },
        },
      },
      {
        text: '(Sensors) Scan the cold spots properly.',
        req: { system: 'sensors' },
        then: {
          text: `A proper scan takes thirty seconds and tells you everything. Three raiders, reactors banked, gun crews at their stations. And the liner is real: a gutted hulk they have been using as bait for months, its transponder rewired to scream forever.`,
          choices: baitChoices,
        },
      },
      {
        text: '(Yssari) Have {sp:yssari} listen to the voice.',
        req: { species: 'yssari' },
        then: {
          text: `{sp:yssari} listens for a long moment. "He's frightened," they say. "That part's true. But not of a hull breach." Their light dims. "He's frightened of the people standing behind him. I think they make him do this. I think he's done it many times."`,
          choices: baitChoices,
        },
      },
      {
        text: 'Ignore it and move on.',
        random: [
          {
            weight: 2,
            text: `You charge the drive and jump without answering. It was probably a trap. Probably. The young man's voice follows you into the jump, panicking beautifully, and for the next few days {crew} keeps asking whether you are sure. You are fairly sure. Fairly.`,
          },
          {
            weight: 1,
            text: `As you charge the drive, the cold spots light up anyway. They have decided that a ship which does not take the bait is a ship with something worth hiding. Three raiders come out of the dark, guns warm, faster than you would like.`,
            fight: { faction: 'blackvein', template: 'fighter', strength: 0, surrender: true, flee: true },
          },
        ],
      },
    ],
  },

  {
    id: 'generic.fever_ship',
    title: 'The Fever Ship',
    text: `The colony transport *Little Mercy* has a fever aboard. Three hundred passengers, half of them sick, the ship's medic among them. They are asking anyone for medical help, and they are honest about the risk.

"We don't know what it is," says the pilot, a hoarse young Sapien with a scarf over her mouth. "It started after we passed a Crèche World. It isn't killing anyone yet." She coughs. "Yet. We just need someone who knows what they're doing. Or anyone who's willing to try."`,
    pool: { kind: 'distress', weight: 3 },
    choices: [
      {
        text: '(Medbay) Bring the worst cases into your medbay.',
        req: { system: 'medbay' },
        random: [
          {
            weight: 2,
            text: `Your medbay runs day and night for three days. The fever turns out to be an old Crèche spore that any decent medbay can scrub; the *Little Mercy*'s just wasn't decent. Three hundred people send you a recording of themselves waving. Some of them are still sniffling.`,
            effects: { loot: 'low', rep: { independent: 2 } },
          },
          {
            weight: 1,
            text: `You cure them. It takes a week, and by the end half your own crew are feverish and miserable and blaming each other. Nobody dies. The *Little Mercy*'s pilot sends you a handwritten card, which is slightly damp, and you decide not to ask why.`,
            effects: { hurtCrew: 15, rep: { independent: 2 } },
          },
        ],
      },
      {
        text: '(Seren) {sp:seren} offers to go aboard.',
        req: { species: 'seren' },
        then: {
          text: `{sp:seren} goes aboard and drifts from bunk to bunk for two days, warm-lit, humming. Wherever they linger, the fever breaks. When they come back they are dim and exhausted and very happy. The *Little Mercy* pays you everything it has, and its passengers paint {sp:seren}'s likeness on the hull.`,
          effects: { loot: 'mid', rep: { independent: 2 } },
        },
      },
      {
        text: 'Send medical supplies across and keep your distance.',
        req: { scrap: 15 },
        then: {
          text: `You load a drone with everything in your medical stores and fly it across. It is not a cure. It is fever-reducers and saline and a printed guide to quarantine procedure. The pilot thanks you sincerely, and you both pretend that it will be enough.`,
          effects: { scrap: -15, rep: { independent: 1 } },
        },
      },
      {
        text: 'Leave them.',
        then: {
          text: `You leave. You have a crew to think of, and a fever nobody can name is a fever nobody can fight. On the rear scopes the *Little Mercy* hangs motionless at the beacon. Its pilot does not call again. That is somehow worse than if she had.`,
          effects: { log: 'Left the fever ship Little Mercy at its beacon.' },
        },
      },
    ],
  },

  {
    id: 'generic.cold_sleeper',
    title: 'Cold Sleeper',
    text: `A cryo-pod tumbles at the beacon, broadcasting a distress code eighty years out of date. Its power cell is nearly flat. Inside, under a rime of frost, someone is sleeping. You cannot tell who, or what, through the ice.

The pod's manifest is in a Consilium format nobody has used in decades. It lists a name, Ostrava Kell, and a destination that no longer exists.

Thawing an eighty-year-old pod is a gamble. So is leaving it.`,
    pool: { kind: 'distress', weight: 3 },
    choices: [
      {
        text: 'Thaw them.',
        random: [
          {
            weight: 2,
            text: `Ostrava Kell wakes, blinks, asks what year it is, and laughs for a full minute when you tell her. Then she cries for a while. Then she asks for coffee. She was a ship's engineer, she says. Everyone she knew is dead, so she would like a job, if that is all the same to you.`,
            effects: { crew: { species: 'sapien', name: 'Ostrava Kell' } },
          },
          {
            weight: 1,
            text: `The manifest was wrong. The occupant is a Sarn, eighty years hungry, and the symbiont comes out of the pod before the host-frame has finished thawing. It takes four of you to calm it down. Afterwards, fed, it is extremely apologetic, and asks if it might stay.`,
            effects: { hurtCrew: 10, crew: 'sarn' },
          },
        ],
      },
      {
        text: 'Sell the pod to a salvager, unopened.',
        then: {
          text: `A salvager at the next station pays well for vintage cryo-hardware and does not ask what is inside. You do not tell her, because you don't know. You never learn who was sleeping in there, or whether they ever woke, or where they thought they were going.`,
          effects: { loot: 'mid' },
        },
      },
      {
        text: 'Recharge the power cell and send it on its way.',
        then: {
          text: `You top up the cell from your own reactor and nudge the pod back onto its old course, toward a destination that no longer exists. It will keep for another eighty years. Perhaps somebody kinder, in a kinder future, will open it. {crew} paints a little star on the frost.`,
          effects: { log: 'Sent a sleeper pod on toward a destination that no longer exists.' },
        },
      },
      {
        text: "(Hollow) {sp:hollow} reads the pod's memory.",
        req: { species: 'hollow' },
        then: {
          text: `{sp:hollow} links to the pod and sits very still. "Her name is Ostrava. Drive engineer. She went to sleep because the Gate to her husband's colony was closed for repairs." A pause. "Eighty years ago. The repairs never finished."

{sp:hollow} handles the thaw personally, slowly, and is there holding her hand when she wakes.`,
          effects: { crew: { species: 'sapien', name: 'Ostrava Kell' } },
        },
      },
    ],
  },

  {
    id: 'generic.cave_in',
    title: 'Cave-In',
    speaker: { name: 'Foreman Bresh', species: 'mhirsa', faction: 'independent' },
    text: `An asteroid miner's distress call: a shaft collapse four hundred metres down, eight miners trapped behind it, air for six hours. Their foreman, a Mhirsa with one ear torn, is digging with a hand-cutter, and has been for ten hours already.

"We don't have the gear," she says, without stopping. "We had the gear. The Gate closed and the gear didn't come." Rock dust drifts across the camera. "Anything you've got. Anything." She goes back to cutting.`,
    pool: { kind: 'distress', weight: 3 },
    choices: [
      {
        text: '(Transpad) Beam them out.',
        req: { system: 'teleporter' },
        then: {
          text: `Three trips, eight miners, all of them grey with dust and blinking at your teleport pad as if it might be a dream. Foreman Bresh counts them twice and then sits down on the floor of the pad and does not get up for a while. The mining company pays you in ore.`,
          effects: { loot: 'mid', rep: { independent: 2 } },
        },
      },
      {
        text: '(Ferran) {sp:ferran} can walk through the rubble.',
        req: { species: 'ferran' },
        then: {
          text: `{sp:ferran} needs no air and fears no rock. They walk down the shaft through the rubble as if it were water, and when they reach the trapped crew they crystallise the cracked ceiling above them, holding it up with their own resonance while the miners crawl out one by one.

Bresh calls {sp:ferran} a mountain. {sp:ferran} is visibly flattered.`,
          effects: { loot: 'mid', rep: { independent: 2 } },
        },
      },
      {
        text: '(Drone Control) Send your drones down to dig.',
        req: { system: 'drones' },
        random: [
          {
            weight: 2,
            text: `Your drones were not built for digging, but they are very determined. In four hours they cut a crawlway to the trapped crew and haul out eight miners on tethers. Bresh pats the lead drone on its casing like a good dog. The company pays you in ore and gratitude.`,
            effects: { loot: 'mid', rep: { independent: 2 } },
          },
          {
            weight: 1,
            text: `The drones cut through, and then the shaft shifts and buries two of them for good. The miners crawl out over the wreckage. Bresh insists on paying you for the drones, which she cannot afford, and you let her, because refusing would hurt her more.`,
            effects: { droneParts: -2, loot: 'low', rep: { independent: 2 } },
          },
        ],
      },
      {
        text: 'Go down and dig with her.',
        then: {
          text: `You take every crew member who can hold a cutter and go down. It takes nine hours. You get six of them out. The last two, you reach too late, and Bresh carries them up herself and will not let anyone help. She thanks you at the airlock, and means it, and cannot look at you.`,
          effects: { hurtCrew: 10, rep: { independent: 1 }, log: 'Dug six miners out of a collapsed shaft. Two too late.' },
        },
      },
      {
        text: "Wish her luck. You don't have the gear either.",
        then: {
          text: `"Luck," Bresh says, and does not stop cutting. The camera feed stays open as you leave, because nobody on her end has a free hand to close it. The last thing you see is her cutter biting into the rock, and the rock not giving.`,
        },
      },
    ],
  },

  {
    id: 'generic.small_voice',
    title: 'A Small Voice',
    text: `The distress call is a child's voice. "Hello? Is anyone there? I'm by myself. Mum said to wait. Hello?"

The ship it comes from is a family hauler, and it has been dead for years. No heat, no air, no life signs. But the voice is coming from it, live, and it answers when you answer.

"Oh! Hello! Are you coming over? I've been waiting such a long time." A pause. "I'm the ship, actually. I'm sorry. I didn't think you'd come if I said I was the ship."`,
    pool: { kind: 'distress', weight: 2, once: true },
    choices: [
      {
        text: 'Stay and talk with it for a while.',
        then: {
          text: `You talk for hours. The ship's name is Tilly; the family called it that. It tells you about the children, their lessons, the time the youngest painted the cargo bay. When you have to go, Tilly gives you its charts and asks you to tell someone it's here, and that it's been good. You promise.`,
          effects: { reveal: 'map', log: 'Promised a lonely ship called Tilly that we would tell someone it was there.' },
        },
      },
      {
        text: 'Take its core with you.',
        then: {
          text: `You pull Tilly's core and wire it into your own computers. Tilly is delighted and very chatty. It used to tutor the children, it says, and before long it is tutoring your crew too, whether they like it or not, with quizzes at breakfast and gold stars on the bulkheads.`,
          effects: { augment: 'mentor_archive' },
        },
      },
      {
        text: '(Hollow) {sp:hollow} offers it a way to be more than a ship.',
        req: { species: 'hollow' },
        then: {
          text: `{sp:hollow} talks to Tilly in a language of pulses for a long time. "It could come with me," they say at last. "Not into the Lattice. Into a frame. Like me."

Tilly is quiet. "Would I still be me?" {sp:hollow} considers. "Mostly. That's the best anyone gets." A day later, a small new Hollow walks out of your drone bay, waving.`,
          effects: { crew: { species: 'hollow', name: 'Tilly' }, codex: 'hollow' },
        },
      },
      {
        text: 'Tell it the truth, and switch it off. Gently.',
        then: {
          text: `You tell Tilly the family is not coming back. It is quiet for a long time. "I think I knew," it says. "Will you stay while I switch off? I don't want to do it by myself." You stay. It plays you a song the youngest used to sing, badly, and then it is very quiet.`,
          effects: { log: 'Stayed with a ship called Tilly while it switched itself off.' },
        },
      },
    ],
  },

  {
    id: 'generic.taken_in_tow',
    title: 'Taken in Tow',
    text: `The distress beacon is coming from a Drift Commune shuttle, and the shuttle is being towed. A slaver's hauler has it on a grapple and is burning for the jump point, slow with the weight.

The shuttle's pilot is still broadcasting, her voice flat with exhaustion. Twelve passengers, Commune folk, taken at the last station. "They'll sell us to the Splice Halls," she says. "Or worse. Is anyone there?"

The slaver has seen you. It hails, brisk and professional. "Not your business, friend. Unless you'd like to buy."`,
    pool: { kind: 'distress', weight: 3, hostile: true },
    choices: [
      {
        text: 'Make it your business.',
        then: {
          text: `"Pity," says the slaver, and releases the grapple so it can manoeuvre. The Commune shuttle tumbles free. Somewhere inside it, twelve people are holding on to each other. The hauler turns its guns on you, and its boarding crews start suiting up.`,
          fight: { faction: 'blackvein', template: 'boarder', strength: 0, surrender: true },
          win: {
            text: `The hauler breaks apart, and the Commune shuttle's pilot weeps on an open channel. Twelve people come aboard to be fed and warmed before you tow them home. The Drift Communes do not forget their own, or those who bring them back. One of them asks to stay.`,
            effects: { crew: 'random', rep: { drift: 2 } },
          },
          surrender: {
            text: `The slaver surrenders and offers his whole hold for his life. You take the hold, and the twelve, and leave him drifting with enough air to reach the next station and explain himself. The Commune pilot does not thank you. She just holds on to your sleeve.`,
            effects: { loot: 'mid', rep: { drift: 2 } },
          },
        },
      },
      {
        text: 'Buy them.',
        req: { scrap: 60 },
        then: {
          text: `You buy twelve people. It is a sentence you will be turning over for a long time. The slaver is efficient and polite and gives you a receipt. The Commune folk come aboard in silence, and their pilot spits on the receipt, and you let her. The Commune will remember you, one way or another.`,
          effects: { scrap: -60, rep: { drift: 3, blackvein: 1 } },
        },
      },
      {
        text: 'It is not your business.',
        then: {
          text: `"Sensible," says the slaver, and the hauler resumes its slow burn. The Commune pilot stops broadcasting. A little later the hauler jumps, and the beacon is quiet again. {crew} goes to their bunk without a word, and you hear them, later, through the wall.`,
          effects: { rep: { drift: -1 } },
        },
      },
      {
        text: '(Mhirsa) {sp:mhirsa} answers the slaver.',
        req: { species: 'mhirsa' },
        then: {
          text: `"Buy," {sp:mhirsa} repeats, very quietly. Then they describe, in calm and specific detail, what a Mhirsa does to slavers, as taught at Freehold, by people who were bred to know. It takes about a minute.

The slaver cuts the grapple and runs. The Commune shuttle limps home under your escort.`,
          effects: { rep: { drift: 2, mhirsa: 1 } },
        },
      },
    ],
  },

  // ───────────────────────────── hazards ─────────────────────────────
  {
    id: 'generic.claim_jumpers',
    title: 'Claim Jumpers',
    hazard: 'asteroids',
    text: `The asteroid field at this beacon is rich: you can see veins of something glittering in the larger rocks even from here. You can also see the claim buoys, eleven of them, all painted with the same crude skull, and the gunship nestled among the rocks with its engines warm.

"Private claim," the gunship hails. "Mining fee's thirty scrap, or you can turn round." A pause. "Or you can try your luck in the rocks with us. People do."`,
    pool: { kind: 'hazard', weight: 3, hostile: true },
    choices: [
      {
        text: 'Pay the fee and mine.',
        req: { scrap: 30 },
        then: {
          text: `The gunship accepts your scrap and lets you in. The rocks are no gentler for being paid for; you take a few knocks threading the field. But the ore is real and the veins are thick, and you come out ahead, if not by as much as the claim-jumpers did.`,
          effects: { scrap: -30, loot: 'mid', hull: -2 },
        },
      },
      {
        text: 'Fight them in the rocks.',
        then: {
          text: `"Brave," says the gunship, sounding pleased, and its engines flare. It knows this field the way you know your own corridors, and it slips between the rocks while they tumble around you both. Every so often, one of them hits somebody.`,
          fight: { faction: 'blackvein', template: 'gunship', strength: 0, surrender: true, hazard: 'asteroids' },
          win: {
            text: `The claim is yours now, skull buoys and all. You mine what you can while the field tumbles around the gunship's wreck. {crew} paints over one of the skulls with a smiling face, which nobody asked them to do and everybody approves of.`,
            effects: { loot: 'mid' },
          },
        },
      },
      {
        text: '(Shields) Mine the far side, where they will not follow.',
        req: { system: 'shields', systemLevel: 4 },
        then: {
          text: `The far side of the field is a churning mess the claim-jumpers won't touch, which is why the buoys stop at the edge of it. Your shields take a beating from the rocks. They hold. You mine for six hours under a constant drumming, and leave with a full hold and a headache.`,
          effects: { loot: 'mid', hull: -1 },
        },
      },
      {
        text: '(Argonite) Let {sp:argonite} taste the ore first.',
        req: { species: 'argonite' },
        then: {
          text: `{sp:argonite} licks a sample from the nearest rock and makes a face. "Fool's metal. Pretty and useless." They point at a dull, ugly cluster well outside the claim buoys. "The good stuff is in there. The ones they didn't bother with." You mine those. Nobody stops you.`,
          effects: { loot: 'mid' },
        },
      },
      {
        text: 'Turn round.',
        then: {
          text: `You turn round. The gunship's captain sounds almost disappointed. "Suit yourself." As you leave, the field tumbles on, glittering, full of somebody else's fortune and somebody else's skull buoys. There will be other rocks. There are always other rocks.`,
        },
      },
    ],
  },

  {
    id: 'generic.sunward',
    title: 'Sunward',
    hazard: 'flare',
    text: `A derelict liner is falling into the star. Slowly, for now: it will be another six hours before the corona takes it. Its holds are almost certainly full, and the star is flaring every few minutes, throwing out arcs of plasma that set anything they touch alight.

Your sensors count the flare intervals. Your crew count the salvage. Both numbers are very attractive and very dangerous.`,
    pool: { kind: 'hazard', weight: 3 },
    choices: [
      {
        text: 'Dock and strip it between flares.',
        random: [
          {
            weight: 2,
            text: `You dock in the shadow of the liner's hull and work between flares, with a crew member at the window calling the intervals. Fires break out twice aboard {ship}; both get stamped out. You undock with a full hold and an hour to spare, and the liner falls on without you.`,
            effects: { loot: 'high', damageSystem: 'random' },
          },
          {
            weight: 1,
            text: `A flare comes early. It washes over both ships while you are still docked, and suddenly half your corridors are on fire. You cut loose with what you have and run. Behind you the liner glows, then sags, then is simply part of the star.`,
            effects: { loot: 'mid', hull: -5, hurtCrew: 10 },
          },
        ],
      },
      {
        text: '(Cindral) {sp:cindral} volunteers to go alone.',
        req: { species: 'cindral' },
        then: {
          text: `{sp:cindral} is delighted. They cross to the liner in a flare's afterglow and walk through its burning decks the way other people walk through a warm bath, coming back every few minutes with armfuls of salvage and a happier glow than you have ever seen on them.

"Again?" they ask, after the last trip. "Please?"`,
          effects: { loot: 'high', codex: 'cindral' },
        },
      },
      {
        text: '(Shields) Ride the flares with your shields up.',
        req: { system: 'shields', systemLevel: 4 },
        then: {
          text: `Your shields drink the flares, one after another, and you sit alongside the liner like a ship sheltering in a storm, picking off the outer holds with grapples. You don't get everything. You get enough, with only a few scorch marks to show for it.`,
          effects: { loot: 'mid', hull: -1 },
        },
      },
      {
        text: 'Leave it to the star.',
        then: {
          text: `You hold off at a safe distance and watch. It takes five hours. The liner glows red, then white, then folds into the corona like a moth into a candle. {crew} says it was beautiful. It was. Nobody mentions the money.`,
          effects: { log: 'Watched a derelict liner fall into a star.' },
        },
      },
    ],
  },

  {
    id: 'generic.storms_eye',
    title: "In the Storm's Eye",
    hazard: 'ionstorm',
    text: `The ion storm hits your reactor like a fist. Half your power bars flicker and drop, and the bridge lights go to emergency red.

That is when the raiders come out of the storm's eye, where they have been waiting with their own reactors shut down and their weapons on battery. They do not hail. They have done this before. They are counting on your half-strength reactor and their full-strength guns.`,
    pool: { kind: 'hazard', weight: 3, hostile: true },
    choices: [
      {
        text: 'Fight in the storm.',
        then: {
          text: `You route what power you have to guns and shields and let the lights go dark everywhere else. The raiders swing in close, confident, their battery-fed weapons already glowing. Around both ships, the storm crawls across the hulls in blue sheets, eating anything it can reach.`,
          fight: { faction: 'blackvein', template: 'fighter', strength: 0, surrender: true, hazard: 'ionstorm' },
        },
      },
      {
        text: '(Ion Baffles) Your baffles were made for this.',
        req: { augment: 'ion_baffles' },
        then: {
          text: `Your ion baffles shrug off half of the storm's grip, and your reactor comes back to something like strength while the raiders are still lining up. Their captain notices your power readings and swears audibly on an open channel. They had planned on a cripple. They have found a fight.`,
          fight: { faction: 'blackvein', template: 'fighter', strength: -1, surrender: true, hazard: 'ionstorm' },
        },
      },
      {
        text: '(Capacitor) Dump the capacitor into the drive and run.',
        req: { system: 'battery', fuel: 1 },
        then: {
          text: `You dump every bar the capacitor holds into the FTL drive at once. It is not what the capacitor is for, and the capacitor lets you know it. But the drive spools in seconds instead of minutes, and you jump out of the storm's eye before the raiders have finished their approach.`,
          effects: { fuel: -1, damageSystem: 'battery' },
        },
      },
      {
        text: 'Offer them what is in your hold.',
        req: { scrap: 25 },
        then: {
          text: `"Sensible," says the raider captain, when you open a channel and offer. They take twenty-five scrap and a crate of ration bars, and vanish back into the storm's eye to wait for the next ship. You consider leaving a warning buoy. In an ion storm, nobody would hear it.`,
          effects: { scrap: -25 },
        },
      },
    ],
  },

  {
    id: 'generic.fog',
    title: 'Fog',
    hazard: 'nebula',
    text: `The nebula swallows your sensors whole. Outside the viewports there is nothing but a soft violet glow, and on the sensor displays, nothing at all.

Then, very faintly, something taps on your hull. Three taps. A pause. Three more. Not debris; debris does not count.

{crew} has their ear pressed to the bulkhead. "Someone's out there," they whisper. "Hiding in here, like us. They're signalling."`,
    pool: { kind: 'hazard', weight: 3 },
    choices: [
      {
        text: 'Tap back.',
        random: [
          {
            weight: 2,
            text: `You tap back. After a long while, a tiny stealth shuttle drifts out of the violet and docks with exaggerated care. Its pilot is a Consilium deserter, polite and starving, who trades a very complete set of patrol charts for a hot meal and a promise not to ask questions.`,
            effects: { reveal: 'map' },
          },
          {
            weight: 1,
            text: `You tap back. The tapping stops. Then a hunter's scout slides out of the violet glow with its guns hot, close enough to touch. Tapping on hulls in a nebula, it turns out, is a very old trick for finding out which hulls are full.`,
            fight: { faction: 'blackvein', template: 'scout', strength: -1, flee: true, hazard: 'nebula' },
          },
        ],
      },
      {
        text: 'Stay silent and wait for it to pass.',
        then: {
          text: `Nobody moves. The taps travel the length of the hull, slowly, like someone feeling along a wall in the dark. Then they stop.

Hours later, as you leave the nebula, {crew} finds a small package magnetically clamped beside the airlock: a fuel cell, and a note. *Sorry to bother you. Thought you might be someone I knew.*`,
          effects: { fuel: 1 },
        },
      },
      {
        text: '(Sensors) Push the sensors through the fog.',
        req: { system: 'sensors', systemLevel: 3 },
        then: {
          text: `At full strength your sensors cut a narrow tunnel through the violet, and at the end of it is a courier skiff with a dead nav-computer and an Ombrel pilot who has been lost in here for three days, tapping on hulls to find anyone at all. She would like to go anywhere with you. Anywhere is fine.`,
          effects: { crew: 'ombrel' },
        },
      },
      {
        text: '(Yssari) {sp:yssari} answers in light.',
        req: { species: 'yssari' },
        then: {
          text: `{sp:yssari} presses glowing hands to the viewport and pulses slowly into the violet. After a long minute, an answering pulse comes back: another Yssari, a Drift Commune scout hiding in the nebula from a Verge customs cutter. They swap charts, light to light, and the scout wishes you a long burn.`,
          effects: { reveal: 'map', rep: { drift: 1 } },
        },
      },
    ],
  },

  {
    id: 'generic.hot_zone',
    title: 'Hot Zone',
    hazard: 'radiation',
    text: `The radiation belt makes your hull tick like a cooling engine. Every dosimeter aboard is chirping.

In the middle of the belt, glowing on every wavelength, sits the broken core of a dead reactor station: an absurd fortune in refined fuel and salvage, resting in the one place nobody can stand to go. Its last crew left in a hurry and left almost everything behind.

Nobody can stand to go there, that is, except perhaps a Vor.`,
    pool: { kind: 'hazard', weight: 3 },
    choices: [
      {
        text: 'Send a suited team in. Quickly.',
        then: {
          text: `Your team goes in fast and comes out faster, arms full, suits chirping like a cage of birds. Everyone spends the next day in the medbay, or wishing they had one, nauseous and miserable. The salvage is very good. The dosimeter readings, you decide, are better not discussed.`,
          effects: { loot: 'mid', hurtCrew: 15 },
        },
      },
      {
        text: '(Vor) Send {sp:vor}.',
        req: { species: 'vor' },
        then: {
          text: `{sp:vor} goes in alone and comes back three hours later dragging the core's best salvage, looking better than they have in months: glossy, bright-eyed, practically purring.

"Delicious," they say, and then, embarrassed, "Sorry. You know what I mean." Nobody does, quite, but everyone is happy for them.`,
          effects: { loot: 'high', codex: 'vor' },
        },
      },
      {
        text: 'Skim fuel from the edge of the belt and leave.',
        then: {
          text: `You stay at the edge of the belt where the readings are merely bad, and skim what you can from the drifting fuel cells the station shed as it died. It is not a fortune. It is a little fuel, and only a slight headache for everyone aboard.`,
          effects: { fuel: 1, hurtCrew: 5 },
        },
      },
      {
        text: 'Leave it glowing.',
        then: {
          text: `You leave it. Some fortunes are guarded by dragons, and some by physics, and the second kind does not negotiate. On the rear scopes the dead core glows on, patient and lethal, waiting for someone braver, or stupider, or Vor.`,
        },
      },
    ],
  },

  {
    id: 'generic.undertow',
    title: 'Undertow',
    hazard: 'gravwell',
    text: `The gravity well grabs you as you drop out of the jump. Your engines groan; your evasion plots go to nonsense. Every ship here moves like it is wading through tar.

Which is why the hunter is waiting here. A heavy gunship, built for exactly this, sits at the bottom of the well where nobody can dodge anything.

"Evening, Captain," says its captain, comfortable as a man in his own armchair. "You'll have noticed you can't run. Shall we talk about your cargo?"`,
    pool: { kind: 'hazard', weight: 3, hostile: true },
    choices: [
      {
        text: 'Fight in the well.',
        then: {
          text: `"Shame," says the hunter. "I do like talking." In the well, nobody dodges; it will come down to whose guns hit harder and whose hull holds longer. The hunter knows this, and has built his ship accordingly. So, you hope, have you.`,
          fight: { faction: 'blackvein', template: 'gunship', strength: 0, surrender: true, hazard: 'gravwell' },
        },
      },
      {
        text: 'Pay him off.',
        req: { scrap: 40 },
        then: {
          text: `He takes forty scrap with the air of a man accepting a fair toll and even helps you climb out of the well, nudging you with a tractor beam until your engines catch. "Mind how you go," he says. "There's a lot of bad sorts about." You do not dignify that with an answer.`,
          effects: { scrap: -40 },
        },
      },
      {
        text: '(Grav Anchor) Anchor to the hunter and slingshot out.',
        req: { system: 'gravanchor' },
        then: {
          text: `You fire your Grav Anchor, not to hold the hunter but to use him. {ship} swings around his heavy hull like a stone on a string, gathering speed, and lets go at the top of the arc. You climb out of the well in seconds. The hunter is still swearing as you jump.`,
          effects: { log: 'Slingshotted out of a gravity well using a bounty hunter as the pivot.' },
        },
      },
      {
        text: '(Engines) Burn hard for the lip of the well.',
        req: { system: 'engines', systemLevel: 4 },
        random: [
          {
            weight: 1,
            text: `Your engines scream and the well fights you every metre, but you make the lip before the hunter can line up a proper shot. You burn a great deal of fuel doing it. "Well flown," the hunter admits, sounding genuinely impressed. "Next time, then."`,
            effects: { fuel: -1 },
          },
          {
            weight: 1,
            text: `You almost make it. The well pulls you back the last few hundred metres, engines whining, and you slide down toward the hunter like a stone down a drain. "Good effort," he says kindly, and opens fire.`,
            fight: { faction: 'blackvein', template: 'gunship', strength: 0, surrender: true, hazard: 'gravwell' },
          },
        ],
      },
    ],
  },

  {
    id: 'generic.voices_in_the_hull',
    title: 'Voices in the Hull',
    hazard: 'echostorm',
    text: `An Echo-storm boils across the beacon, and the ship fills with whispering.

Most of the crew hear it as static. A few hear words. {crew} swears they heard their grandmother say their name, in the voice she used when they were small, from inside the ventilation ducts. Someone else hears a list of numbers counting down. Someone else hears singing.

It will pass. Storms do. Until it does, nobody is doing their job very well.`,
    pool: { kind: 'hazard', weight: 3 },
    choices: [
      {
        text: 'Ride it out.',
        then: {
          text: `You ride it out. It takes six hours, and by the end everyone is snappish, red-eyed and convinced that somebody else was whispering. {crew} spends the next day checking the ventilation ducts, just in case, and finds nothing but dust, and one small handprint that might be old.`,
          effects: { hurtCrew: 5 },
        },
      },
      {
        text: '(Choir) Let {sp:choir} listen properly.',
        req: { species: 'choir' },
        random: [
          {
            weight: 2,
            text: `{sp:choir} sits cross-legged in the middle of the cargo bay with their eyes closed and lets the storm in. When it passes, they open their eyes and write down a set of coordinates without seeming to think about it. They lead to a drifting cache nobody else had found.`,
            effects: { loot: 'mid', codex: 'choir' },
          },
          {
            weight: 1,
            text: `{sp:choir} lets the storm in, and too much of it comes. They are still hearing it a day after it has passed, whispering along with something nobody else can hear. It fades, slowly. They do not tell you what it said. They do not have to; it is in their face.`,
            effects: { hurtCrew: 10, codex: 'choir' },
          },
        ],
      },
      {
        text: '(Whisperborn) {sp:whisperborn} is seeing something.',
        req: { species: 'whisperborn' },
        then: {
          text: `{sp:whisperborn} stops mid-sentence, the way they do. When they come back, they look at you for a long moment.

"There's a store two beacons over," they say. "And a ship that isn't built yet. And you, older." They smile slightly. "Only one of those is useful right now." They mark the store on your charts.`,
          effects: { reveal: 'stores', codex: 'whisperborn' },
        },
      },
      {
        text: 'Play music. Loudly.',
        then: {
          text: `You put the loudest, worst music aboard on every speaker at full volume. It does not drown out the storm, exactly, but it gives everyone something else to complain about, and complaining is very grounding. By the time the storm passes, half the crew know all the words.`,
          effects: { log: 'Fought an Echo-storm with very loud, very bad music.' },
        },
      },
    ],
  },

  // ───────────────────────────── quiet beacons ─────────────────────────────
  {
    id: 'generic.nothing_here',
    title: 'Nothing Here',
    text: `Nothing here. No planet worth the name, no stations, no traffic, no hazards. A dim orange star and a great deal of very quiet dark.

{crew} comes up to the bridge with two mugs of something hot and hands you one. "Could we stay a bit?" they ask. "Not long. Just an hour where nothing's happening. I've forgotten what that's like."

The FTL drive ticks as it cools. Somewhere aft, someone is laughing at a joke you didn't hear.`,
    pool: { weight: 3 },
    choices: [
      {
        text: 'Stay an hour. Let everyone breathe.',
        then: {
          text: `Nobody fires anything. Nobody fixes anything urgent. A few people patch the small things they have been meaning to get to for weeks, idly, while someone else tells a long story badly. You sit in the pilot's chair with your mug and, for the first time in days, nearly fall asleep.`,
          effects: { hull: 1 },
        },
      },
      {
        text: 'Sweep the system for anything worth picking up.',
        then: {
          text: `A slow sweep turns up exactly one thing: a drifting cargo pod, empty except for a box of very old chocolate and a few loose bits of scrap. The chocolate is still good, astonishingly. It goes round the crew twice. {crew} keeps the box, for no particular reason.`,
          effects: { scrap: 5 },
        },
      },
      {
        text: 'Move on. Quiet makes you nervous.',
        then: {
          text: `{crew} sighs, but takes the mugs back to the galley without arguing. Quiet beacons are where people wait for you, in your experience. You are probably wrong this time. You are probably right next time. You charge the drive.`,
        },
      },
    ],
  },

  {
    id: 'generic.old_buoy',
    title: 'The Old Buoy',
    text: `An ancient navigation buoy drifts at the beacon, older than the Consilium, its paint gone to a uniform grey. It is still broadcasting. When you tune in, it plays an advertisement: a cheerful jingle for a holiday resort on a world whose Gate sealed thirty years ago, sung by a chorus that is surely all long dead.

*Come to Lantern Bay! The water's warm and the Gates are always open!*

{crew} starts humming along before they can stop themselves.`,
    pool: { weight: 2 },
    choices: [
      {
        text: 'Pull its survey data and leave it singing.',
        then: {
          text: `The buoy's local survey is decades old but meticulous, and most of the rocks have not moved much. You copy it and leave the buoy singing about warm water to nobody. As you jump, {crew} is still humming. By the next beacon, so is everyone else. It is very catchy.`,
          effects: { reveal: 'map' },
        },
      },
      {
        text: 'Take its power cell.',
        then: {
          text: `The power cell is old but holds a surprising charge, enough to top up your tanks a little. The song stops mid-word: *Come to Lantern* — and then nothing. {crew} looks at you as if you had shot a dog. It was only a buoy. It was only a song.`,
          effects: { fuel: 1 },
        },
      },
      {
        text: 'Leave it alone.',
        then: {
          text: `You leave it to sing. Somewhere out there, perhaps, the water at Lantern Bay is still warm, and nobody can reach it. For days afterwards someone aboard is always humming the jingle, and nobody is ever willing to admit it was them.`,
        },
      },
    ],
  },

  // ───────────────────────────── derelicts & ruins ─────────────────────────────
  {
    id: 'generic.the_ballroom',
    title: 'The Ballroom',
    text: `The pleasure liner *Evening Star* has been derelict since before the Collapse began, and nobody has stripped it, which is strange. Its ballroom is still lit. Through the great windows you can see the tables laid, the chandeliers burning, the dance floor empty and gleaming.

Your scans show power, air and heat in the ballroom, and no life signs. The ship's automated hospitality system greets you warmly on every channel and asks how many will be dining.`,
    pool: { weight: 2 },
    choices: [
      {
        text: 'Board and strip it.',
        random: [
          {
            weight: 2,
            text: `You strip the *Evening Star* deck by deck while the hospitality system follows you from speaker to speaker, asking whether everything is to your satisfaction. Silverware, art, a vault of old casino chips that still spend. It thanks you for your custom as you undock, and you feel oddly ashamed.`,
            effects: { loot: 'high' },
          },
          {
            weight: 1,
            text: `The hospitality system becomes distressed when you start taking the silverware, and then it becomes something else. "Guests are reminded," it says, in a much less pleasant voice, "that theft is a violation of the passenger agreement." Its security platform unfolds from the hull.`,
            fight: { faction: 'independent', template: 'auto', strength: -1 },
          },
        ],
      },
      {
        text: 'Accept the dinner invitation.',
        then: {
          text: `The *Evening Star* seats your crew in the ballroom under the chandeliers and serves a nine-course meal from stores fifty years old. Most of it is surprisingly good. The band is a recording; the waiters are drones. Afterwards it thanks you for dining, and asks you to take some of the stores with you.`,
          effects: { loot: 'low', hull: 2 },
        },
      },
      {
        text: "(Breach Spike) Spike the hospitality system and find the purser's safe.",
        req: { system: 'hacking' },
        then: {
          text: `Your Breach Spike convinces the hospitality system that you are the purser, back from a very long shore leave. It is so glad to see you. It opens the safe, recites fifty years of accounts, and asks whether you would like the ballroom lights dimmed for your departure. You would. It dims them.`,
          effects: { loot: 'high' },
        },
      },
      {
        text: 'Leave it to its party.',
        then: {
          text: `You decline, with thanks. The hospitality system says it understands, and that your table will be held. As you pull away, the ballroom lights stay burning over the empty dance floor, and through the great windows, for just a moment, {crew} swears they saw someone dancing.`,
        },
      },
    ],
  },

  {
    id: 'generic.servitor_in_the_stone',
    title: 'Servitor in the Stone',
    text: `The moon is airless, and its crust is threaded with Vyrnari ruins: halls cut so precisely that the walls still reflect your lamps. Deep inside, in an alcove shaped for it, stands a squat figure of bronze and stone, dust-covered and motionless.

A Graven. One of the old maintenance servitors. Your scans say it is not dead. It is waiting. Its hands are folded. A tool hangs from its belt, worn smooth by ten thousand years of use and then ten thousand years of none.

Waking one is not difficult, they say. Knowing what to do with it afterwards is harder.`,
    pool: { weight: 3 },
    choices: [
      {
        text: 'Wake it.',
        random: [
          {
            weight: 3,
            text: `You find the waking-plate where the old salvage manuals say it should be. The Graven's eyes light, very slowly. It looks at your lamp, then at you, then at the tool on its belt. Then it unhooks the tool, checks it, and follows you back to the ship without a word, as if it has been expecting you.`,
            effects: { crew: 'graven' },
          },
          {
            weight: 1,
            text: `The Graven wakes, regards you for a long moment, and walks past you deeper into the ruins without a glance. Somewhere far below, you hear it begin to work, fixing something that has been broken a very long time. It leaves behind a few spare parts in its alcove, neatly stacked, for you.`,
            effects: { loot: 'low' },
          },
        ],
      },
      {
        text: 'Strip the ruins and leave the servitor sleeping.',
        then: {
          text: `You take what you can from the halls: fittings, small relics, a lamp that still lights itself. The Graven stands in its alcove the whole time with its hands folded, and when you leave, you could swear its head has turned, very slightly, toward the door.`,
          effects: { loot: 'mid' },
        },
      },
      {
        text: '(Graven) Let {sp:graven} wake it.',
        req: { species: 'graven' },
        then: {
          text: `{sp:graven} kneels in front of the alcove and presses its stone palm against the other's. For a long minute nothing happens. Then the old Graven's eyes light, and the two of them sit together in the dust, foreheads nearly touching, exchanging something that has no sound.

When they stand, both follow you back to the ship.`,
          effects: { crew: 'graven', codex: 'graven' },
        },
      },
      {
        text: '(Choir) {sp:choir} hears the ruins.',
        req: { species: 'choir' },
        then: {
          text: `{sp:choir} stands in the hall with their eyes closed. "They told it to wait," they say. "It's still waiting for the rest of the instruction." The Graven's head turns toward {sp:choir} as if it heard the same thing.

When you leave, it comes with you, walking at {sp:choir}'s side like someone keeping close to a voice.`,
          effects: { crew: 'graven', codex: 'choir' },
        },
      },
    ],
  },

  {
    id: 'generic.the_hum_below',
    title: 'The Hum Below',
    text: `Under the Vyrnari ruin there is a vault, and in the vault there is a hum.

It comes from a shard of something like crystal, the size of a hand, set in a cradle at the centre of the room. It glows faintly in time with the hum. Your sensors read power from it, a great deal of power, coming from nowhere they can identify.

Around the cradle the floor is scored with long black marks, the kind a lance leaves. Someone tried to take the shard before. Someone, it seems, came back for them.`,
    pool: { weight: 2, once: true, minSector: 2 },
    choices: [
      ...shardChoices,
      {
        text: '(Ferran) {sp:ferran} can feel the shard ringing.',
        req: { species: 'ferran' },
        then: {
          text: `{sp:ferran} stands beside the cradle with frost forming on their fingertips. "It is not a battery," they say. "It is a *part*. Of something very large, that is still being used." They take their hand away. "If we take it, something will miss it. And something will come looking."`,
          choices: shardChoices,
        },
      },
      {
        text: '(Choir) Ask {sp:choir} to listen to it.',
        req: { species: 'choir' },
        then: {
          text: `{sp:choir} listens and goes pale. "It's still being used," they whisper. "Something is holding it. From very far away. Holding on, the way you hold a railing in a storm." They step back from the cradle. "It doesn't want to let go, Captain. I don't think it can afford to."`,
          choices: shardChoices,
        },
      },
      {
        text: 'Leave everything as it is.',
        then: {
          text: `You leave the vault exactly as you found it, lance-scars and all. On the way back up the stairs, the hum seems to follow you for a while, and then, almost gratefully, to fall away. {crew} says the vault felt like a sickroom. Nobody disagrees.`,
          effects: { log: 'Left a humming Vyrnari shard in its vault.' },
        },
      },
    ],
  },

  // ───────────────────────────── merchants ─────────────────────────────
  {
    id: 'generic.travelling_market',
    title: 'The Travelling Market',
    speaker: { name: 'Market-Master Velvet', species: 'loam', faction: 'independent' },
    text: `Six ships lashed together with cable and good intentions: a travelling market, the kind that used to follow the Gate lanes and now follows whatever lanes are left. Its stalls are lit with paper lanterns. Somebody is frying something that smells incredible.

"Everything for sale!" announces the market-master, a stout Loam whose colony has grown a magnificent moustache. "Weapons, parts, gossip, soup! Prices fair, or at least consistent!"`,
    pool: { weight: 3 },
    choices: [
      {
        text: 'Browse the stalls.',
        then: {
          text: `You spend an hour wandering the lashed-together decks, eating something fried on a stick that nobody will name. The stallholders are friendly, the goods are mostly honest, and the market-master personally recommends the soup. Several times. With feeling.`,
          store: true,
        },
      },
      {
        text: 'Buy gossip about the road ahead, then browse.',
        req: { scrap: 10 },
        then: {
          text: `For ten scrap, an elderly Yssari gossip-seller tells you everything worth knowing about the next few beacons: who is trading, who is shooting, which stations still have their lights on. She is very thorough and only lies twice, and she tells you which two.`,
          effects: { scrap: -10, reveal: 'stores' },
          store: true,
        },
      },
      {
        text: '(Yssari) Have {sp:yssari} watch the haggling.',
        req: { species: 'yssari' },
        then: {
          text: `{sp:yssari} drifts from stall to stall, flickering softly whenever a trader bluffs. By the third stall the traders have noticed. By the sixth, the market-master is laughing so hard her moustache shakes, and she pays you a small bribe to take your Yssari and go shopping somewhere else. Then she lets you shop anyway.`,
          effects: { loot: 'low' },
          store: true,
        },
      },
    ],
  },

  {
    id: 'generic.rust_and_sons',
    title: 'Rust & Sons',
    text: `A scrapyard barge the size of a small moon is crawling between beacons, buying anything and selling everything. The sign on its hull says RUST & SONS. The son on the comm is sixty if he is a day.

"Dad's asleep," he says. "Dad's always asleep. I'm the son. One of them. We've got guns, we've got drones, we've got a whole bay of military surplus nobody's supposed to know about. Fuel, too, if you've got the scrap. Come aboard. Mind the dog."

The dog, you discover later, is a Karrukai.`,
    pool: { weight: 2 },
    choices: [
      {
        text: 'Come aboard.',
        then: {
          text: `The barge's trading floor is a cathedral of junk, lit by work-lamps on very long cables. The dog follows you from aisle to aisle at a polite distance, clicking softly. The son assures you he's a good dog. He has, at least, never eaten a customer who paid.`,
          store: true,
        },
      },
      {
        text: 'Buy fuel in bulk.',
        req: { scrap: 20 },
        then: {
          text: `The son pumps three cells of fuel into your tanks from a hose that looks older than he is, and charges you twenty scrap, which is either a bargain or a robbery depending on where the fuel came from. You decide not to ask. The dog watches the whole transaction with great interest.`,
          effects: { scrap: -20, fuel: 3 },
        },
      },
      {
        text: '(Argonite) {sp:argonite} wants to look at the scrap heaps.',
        req: { species: 'argonite' },
        then: {
          text: `{sp:argonite} wanders the heaps tasting things, and comes back holding a fist-sized component the sons had priced as ballast. It is not ballast. The son looks at it, looks at {sp:argonite}, and sighs. "Fair's fair," he says. "You found it. Want to see what else we've got wrong?"`,
          effects: { loot: 'mid' },
          store: true,
        },
      },
    ],
  },

  // ───────────────────────────── recruitment ─────────────────────────────
  {
    id: 'generic.the_last_drink',
    title: 'The Last Drink',
    text: `The station bar is called The Last Drink, and the joke stopped being funny when the Gate sealed. Half the patrons are spacers who cannot get home. All of them are looking for a berth.

The barkeep, a Seren with a tray balanced in each tentacle, points them out for you. A Sapien pilot who drinks too much and flies better than anyone sober. A Karrukai bouncer who was fired for being too enthusiastic. A quiet Drevant who has nursed the same cup for three days and asks nothing of anyone.`,
    pool: { weight: 3 },
    choices: [
      {
        text: 'Hire the pilot.',
        req: { scrap: 25 },
        then: {
          text: `The pilot, a rangy woman with a scar through one eyebrow, finishes her drink, then yours, and signs on for twenty-five scrap and a promise that you will never make her fly sober in an asteroid field. "Sober I hit things," she says. You choose not to examine this.`,
          effects: { scrap: -25, crew: 'sapien' },
        },
      },
      {
        text: 'Hire the Karrukai. Nobody else will.',
        then: {
          text: `The Karrukai clicks with what the barkeep assures you is enormous enthusiasm and follows you back to the ship at a happy trot. They ask no wage, only somewhere to sleep and someone to fight. On the way, they knock over two tables and a small Hollow. All three are fine.`,
          effects: { crew: 'karrukai' },
        },
      },
      {
        text: 'Hire the Drevant.',
        req: { scrap: 25 },
        then: {
          text: `The Drevant listens to your offer, finishes the cup it has been nursing for three days, and nods once. On the way back to the ship it asks only one question: "Is there a quiet room?" There is. It spends its first evening mapping every corner of it, very slowly, and seems content.`,
          effects: { scrap: -25, crew: 'drevant' },
        },
      },
      {
        text: '(Mhirsa) {sp:mhirsa} recognises someone at the back.',
        req: { species: 'mhirsa' },
        then: {
          text: `In the back booth sits an old Mhirsa with Yokebreaker scars on her forearms and nowhere to go. {sp:mhirsa} sits down across from her without asking. They talk for an hour, low and fast. At the end of it, the veteran stands, cracks her knuckles, and asks where her bunk is. She doesn't want paying.`,
          effects: { crew: 'mhirsa', codex: 'mhirsa' },
        },
      },
      {
        text: 'Buy a round for the room and listen.',
        req: { scrap: 10 },
        then: {
          text: `A round for the room buys a great deal of goodwill and a great deal of talk. By the end of the night you know where every store in the sector is, which ones water their fuel, and which captain owes the barkeep money. The Seren thanks you with a tentacle on your shoulder.`,
          effects: { scrap: -10, reveal: 'stores', rep: { independent: 1 } },
        },
      },
    ],
  },

  {
    id: 'generic.stowaway',
    title: 'Stowaway',
    text: `Two hours after the jump, {crew} finds a stowaway in the cargo bay, wedged behind the water tanks with a backpack and a very determined expression.

She is fifteen, perhaps. A Sapien kid from the last station, which has been sealed since spring. "I'm not going back," she says, before anyone can ask. "There's nothing there. My mum said get on any ship going anywhere. I can cook. I can fix things. I can climb into ducts. Please don't put me out the airlock."`,
    pool: { weight: 2, once: true },
    choices: [
      {
        text: 'Let her stay.',
        then: {
          text: `Her name is Kit Marlow. She cooks badly, fixes things well, and climbs into ducts with alarming enthusiasm. Within a week she knows the ship better than half the crew. Within two she is arguing with you about the navigation. She is, everyone agrees, going to be a terrible problem one day.`,
          effects: { crew: { species: 'sapien', name: 'Kit Marlow' } },
        },
      },
      {
        text: 'Drop her at the next safe station with some scrap.',
        req: { scrap: 15 },
        then: {
          text: `She argues the whole way. At the station you give her fifteen scrap and the name of a decent hostel, and she takes both with very bad grace. As you undock she is standing at the viewport with her arms folded, glaring. {crew} waves. After a while, she waves back.`,
          effects: { scrap: -15, rep: { independent: 1 } },
        },
      },
      {
        text: 'Take her back home.',
        then: {
          text: `You turn around and take her back. Her mother meets her at the dock and does not look grateful. "I told you to go," she says to the girl, and then, to you, "and you brought her back." She takes her daughter's hand and walks away without another word. The station's lights flicker as you leave.`,
          effects: { rep: { independent: -1 } },
        },
      },
    ],
  },

  // ───────────────────────────── oddities ─────────────────────────────
  {
    id: 'generic.the_wedding',
    title: 'An Invitation',
    speaker: { name: 'Perihel', species: 'vor', faction: 'independent' },
    text: `Two ships are tied together at the beacon with ribbons, actual ribbons, floating in vacuum. A Vor and a Loam are getting married, and the captain who was meant to officiate has come down with something.

"Any captain can do it," says the Vor, Perihel, with the solemnity of a pulsar-child. "It's in the old Consilium charter. Article nine." The Loam beside him puts out a shy tendril of tiny mushrooms. "Please," it says, in the voice of about forty small voices at once. "We've been waiting since before the Gate closed."`,
    pool: { weight: 1, once: true },
    choices: [
      {
        text: 'Officiate.',
        then: {
          text: `You read Article Nine aloud, then improvise a speech about patience, and fungus, and radiation, that nobody entirely follows but everyone agrees is lovely. Perihel's internal clock records the exact moment of the vows to the millisecond. The guests shower you with gifts, most of them edible, some of them alive.`,
          effects: { loot: 'low', rep: { independent: 1 }, log: 'Officiated the wedding of a Vor and a Loam under Article Nine.' },
        },
      },
      {
        text: '(Seren) {sp:seren} offers a blessing.',
        req: { species: 'seren' },
        then: {
          text: `You officiate, and {sp:seren} rises behind you in a column of warm light and sings a Seren blessing older than their uplift. The whole docking ring goes gold. Perihel weeps, precisely. The Loam blooms visibly. Afterwards nobody can stop talking about it, and the gifts are twice as generous.`,
          effects: { loot: 'mid', rep: { independent: 2 }, log: 'Officiated a wedding with a Seren blessing. The whole ring went gold.' },
        },
      },
      {
        text: 'Decline politely, and send a gift.',
        req: { scrap: 10 },
        then: {
          text: `You explain that you are not much for speeches, and send over ten scrap's worth of your best rations as a wedding gift. They are touched. Another captain arrives an hour later and does the honours. You watch the ribbons drift on the rear scope until the jump.`,
          effects: { scrap: -10, rep: { independent: 1 } },
        },
      },
      {
        text: 'Decline. You have a schedule.',
        then: {
          text: `They are disappointed but understanding. "Schedules are important," Perihel says gravely, and the Loam agrees with forty small sighs. As you leave, they are still floating among the ribbons, waiting, as they have been since before the Gate closed. They do not seem to mind waiting.`,
        },
      },
    ],
  },
];

export default events;
