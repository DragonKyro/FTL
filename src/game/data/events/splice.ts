import type { EventDef } from '../../types';

// The Splice. Body-artists, surgeon-philosophers, mutual-aid Halls. Their
// founding story is sacred to them and uncomfortable for the Mhirsa; their
// records are the best in the galaxy and not all their donors consented.
// Under siege from Verdantis zealots, courted by the Lattice, shadowed by
// rogue harvesters who give the whole movement a bad name.

const events: EventDef[] = [
  // ───────────────────────────── peaceful ─────────────────────────────
  {
    id: 'splice.hall_of_open_hands',
    title: 'Hall of Open Hands',
    speaker: { name: 'Lacework', species: 'spliced', faction: 'splice' },
    text: `The Splice Hall here fills an entire ring of the station: clinic, gallery, bar and dormitory at once, its walls covered floor to ceiling in anatomical sketches signed by the people they depict. A surgeon-philosopher named Lacework meets you at the airlock. They have a Ferran's crystal knuckles, a Vor's luminous throat-sacs and the warmest smile you've seen all sector.

"Consults are free," they say. "Grafts are not. Nothing irreversible without three conversations and a night's sleep — Hall rule. We've a lung-weave going cheap: Argonite exchangers, so your whole crew breathes thin air like a feast. Or just come and see the gallery. Nobody has to change anything to be welcome here."`,
    pool: { factions: ['splice'], weight: 3 },
    choices: [
      {
        text: 'Pay for the lung-weave for the crew.',
        req: { scrap: 40 },
        then: {
          text: `Three conversations and a night's sleep later, your crew file through the clinic one at a time and come out breathing strangely deep. Lacework signs each graft like a painting. "You'll feel it in thin air," they say. "A second wind you didn't know you had. Come back in a year and tell me how it aged."`,
          effects: { scrap: -40, augment: 'rebreathers', rep: { splice: 1 } },
        },
      },
      {
        text: '(Spliced) Let {sp:spliced} visit their Hall-mates.',
        req: { species: 'spliced' },
        then: {
          text: `{sp:spliced} disappears into the Hall for six hours and comes back with new ink over their graft-seams, a bag of pastries and a completely unrepentant grin. "Touch-up," they say. "They tuned my grafts. Free. Hall rule." Lacework sends along a crate of surgical supplies "for the next time someone on your ship does something stupid."`,
          effects: { loot: 'mid', rep: { splice: 1 } },
        },
      },
      {
        text: '(Drevant) {sp:drevant} wants to study the hand-graft sketches.',
        req: { species: 'drevant', notFlag: 'splice.nerve_drills' },
        then: {
          text: `{sp:drevant} spends an afternoon in the gallery with three hands folded behind them, studying sketches of Drevant hand-grafts on other species. Lacework finds them there and they talk technique for hours. In the end {sp:drevant} trades a set of their own tool designs for the Hall's nerve-tuning drills, and teaches them to the crew. Repairs get noticeably quicker.`,
          effects: { mods: { repairSpeed: 10 }, rep: { splice: 1 }, flag: 'splice.nerve_drills' },
        },
      },
      {
        text: 'Ask whether anyone here is looking for a ship.',
        then: {
          text: `Lacework introduces you to a young Spliced who's been waiting for one: Karrukai reflexes, a Sapien face, a battered toolkit. "I'll work," they say. "Anything. I just need to be somewhere the Verdantis can't find the Hall I'm from." Lacework tells you quietly, afterwards, that the Hall they're from burned last month.`,
          effects: { crew: 'spliced' },
        },
      },
      {
        text: 'Walk the gallery, then leave.',
        then: {
          text: `You walk the gallery for an hour. Hundreds of faces, each one made, each one signed. One wall is only hands. Another is only eyes, every colour and number. At the end hangs a small, plain portrait of a Mhirsa with a surgical scar, captioned *where it began*. Nobody explains it. You notice nobody asked the Mhirsa, either.`,
          effects: { codex: 'splice' },
        },
      },
    ],
  },

  {
    id: 'splice.where_it_began',
    title: 'Where It Began',
    text: `A Splice Hall is unveiling a new mural on the station's main concourse: forty metres of paint telling its founding story. Freed Andrachen test-subjects, bodies ruined by experiment, taking the scalpels from their torturers and turning them into brushes. It's beautiful. It's meant to be.

A delegation from the Mhirsa Compact consulate stands in front of it, not moving. Their spokesman is very calm. "Those are Mhirsa," he says, pointing at the figures in the pens. "Those were our grandparents. You've painted them as the opening act of your art movement. Did you ask anyone whose grandparents they were?"

The muralist, a Spliced with paint to the elbows, looks stricken. The crowd looks at you: the neutral party.`,
    pool: { factions: ['splice'], weight: 2, once: true },
    choices: [
      {
        text: 'Side with the Mhirsa. Paint over the pens.',
        then: {
          text: `The muralist paints over the pens herself that night, in plain grey, and writes a single line in the empty space: *This part is not ours to tell.* The Mhirsa delegation stays to watch. In the morning their spokesman leaves a small Compact memorial token on the ledge beneath. The Hall's elders are furious. The muralist isn't.`,
          effects: { rep: { mhirsa: 2, splice: -1 } },
        },
      },
      {
        text: "Side with the Hall. It's their history too.",
        then: {
          text: `You say the founders were survivors too, and the story belongs to them as much as anyone. The Mhirsa spokesman listens politely and doesn't argue. He just takes a picture of the mural, and of you, and leaves. The Hall throws you a party. You keep thinking about the picture.`,
          effects: { rep: { splice: 2, mhirsa: -1 } },
        },
      },
      {
        text: '(Mhirsa) Ask {sp:mhirsa} to say what they see.',
        req: { species: 'mhirsa' },
        then: {
          text: `{sp:mhirsa} looks at the mural a long time. "It's good," they say, and both delegations flinch. "It's good, and it's wrong. My grandmother didn't turn her scars into art. She turned them into a war." The muralist asks, very quietly, whether {sp:mhirsa} would help her paint that instead. They spend three days on the concourse together. Nobody is entirely happy with it. Everybody comes to look.`,
          effects: { rep: { mhirsa: 1, splice: 1 }, codex: 'mhirsa' },
        },
      },
      {
        text: '(Spliced) Ask {sp:spliced}. They grew up with this story.',
        req: { species: 'spliced' },
        then: {
          text: `{sp:spliced} stands before the mural and admits they've never once thought about who was in the pens. Only about who walked out. "We tell it like it's ours," they say, half to the Mhirsa and half to themselves. "It was done to someone else first." The muralist puts down her brush. The two delegations start, haltingly, to talk. You leave them to it.`,
          effects: { rep: { mhirsa: 1, splice: 1 } },
        },
      },
    ],
  },

  {
    id: 'splice.donor_ledger',
    title: 'The Donor Ledger',
    speaker: { name: 'Archivist Pim Saradel', species: 'spliced', faction: 'splice' },
    text: `A junior Hall archivist is waiting at the beacon in a borrowed skiff, clutching a data-core to her chest like a child.

"The Halls keep the best medical records in the galaxy," she says. "Every graft, every donor, every line. I was cataloguing the founding grafts. The ones we teach as sacred, the ones the survivors took from their own scars." She swallows. "Some of the tissue wasn't theirs. It came from people still in the Andrachen pens. They didn't consent. They didn't even know. The founders *knew*, and used it anyway, and wrote it down."

She holds out the core. "I don't know who should have this. I just know it can't be me any more."`,
    pool: { factions: ['splice'], weight: 1, minSector: 3, once: true },
    choices: [
      {
        text: 'Take it to the Mhirsa Compact.',
        then: {
          text: `The Compact's archivists receive the core with a silence that goes on and on. One of them, an old Mhirsa woman, reads the first page and puts her hand over her mouth. "We knew," she says at last. "We always knew. We just never had it in writing." The Compact pays well. The Halls will not forgive this soon.`,
          effects: { rep: { mhirsa: 2, splice: -2 }, loot: 'mid' },
        },
      },
      {
        text: 'Give it back to the Halls to reckon with themselves.',
        then: {
          text: `You return the core to the Hall's elder council, who receive it with grave thanks and promise a full accounting. They give you a reward that is either gratitude or a bribe, and the archivist a new post somewhere far away. You'll never know whether they kept the promise. You find you have opinions about that.`,
          effects: { rep: { splice: 2 }, loot: 'mid' },
        },
      },
      {
        text: '(Mhirsa) Let {sp:mhirsa} read it first.',
        req: { species: 'mhirsa' },
        then: {
          text: `{sp:mhirsa} reads the core in the galley for an hour with nobody near. When they come out they say, "My great-grandmother's sister is in here. Donor forty-one. They used her lungs for the Hall's first breathing graft." A long pause. "What do I do with that?"`,
          choices: [
            {
              text: "Whatever you want. It's yours.",
              then: {
                text: `{sp:mhirsa} keeps a copy for their family and sends the original to the Compact and to every Splice Hall at once, with a note that says only: *Her name was Tuva.* The archivist sobs with relief. For a little while, the galaxy has to look at something it would rather not.`,
                effects: { rep: { mhirsa: 1, splice: 1 }, codex: 'splice' },
              },
            },
            {
              text: 'Burn it. Let her rest.',
              then: {
                text: `{sp:mhirsa} feeds the core into the reactor themselves, slowly, one data-shard at a time. "They've used her enough," they say. The archivist watches with her hands over her mouth and doesn't stop them. Nobody ever asks you about it. Nobody knows to ask.`,
                effects: { rep: { splice: 1 } },
              },
            },
          ],
        },
      },
      {
        text: '(Hollow) Let {sp:hollow} copy it before anyone decides.',
        req: { species: 'hollow' },
        then: {
          text: `{sp:hollow} copies the core in four seconds, without asking, and hands it back. "Now it can't be lost," they say. "Whoever you give it to, someone else will always have it. The Lattice taught me that much: things that matter should be hard to delete." The archivist stares at them. Then she nods, sends one copy to the Compact and one to the Halls, and goes to bed.`,
          effects: { rep: { mhirsa: 1, splice: -1 }, codex: 'hollow' },
        },
      },
    ],
  },

  {
    id: 'splice.body_art_bazaar',
    title: 'The Body-Art Bazaar',
    text: `The Splice bazaar on this station is a riot: stalls selling bioluminescent tattoos, ornamental horn-grafts, pheromone perfumes and extremely good street food. In the central plaza a judging is under way, and it has turned into an argument.

On one platform stands an aesthete with wings — real wings, veined and translucent, entirely useless in station gravity. On the other stands a functionalist with three hearts, visible through a clear chest-panel, beating in sequence. Each says the other is trivialising the art.

The crowd wants a judge from off-station. You've just walked in. The crowd turns, as one, and looks at you.`,
    pool: { factions: ['splice'], weight: 2 },
    choices: [
      {
        text: 'The wings. Beauty for its own sake.',
        then: {
          text: `The aesthete spreads their wings across the plaza to a roar from half the crowd and a groan from the other half. The functionalist shakes your hand anyway, all three hearts going like drums. "Next year," they say. "Next year I'm doing *four*." The vendors comp your shopping either way.`,
          effects: { rep: { splice: 1 } },
          store: true,
        },
      },
      {
        text: 'The hearts. A body that survives keeps making art.',
        then: {
          text: `The functionalist raises a fist and their chest-panel lights up in triumph. The aesthete folds their wings with enormous dignity and says that function is just beauty too frightened to admit it. The crowd argues about it for the rest of the night. The vendors give you a discount for starting it.`,
          effects: { rep: { splice: 1 } },
          store: true,
        },
      },
      {
        text: "(Spliced) Let {sp:spliced} judge. They'll know better.",
        req: { species: 'spliced' },
        then: {
          text: `{sp:spliced} climbs onto the platform, studies both contestants, then rolls up their own sleeve to show the plain, ugly, perfectly functional graft that once saved their life. "This one," they say. "It doesn't have to be pretty or clever. It just has to be *yours*." The crowd goes wild. The contestants hug. Somebody buys your whole crew dinner.`,
          effects: { rep: { splice: 2 }, loot: 'low' },
          store: true,
        },
      },
      {
        text: 'Decline to judge. Go shopping.',
        then: {
          text: `You plead ignorance and slip into the stalls, where it turns out you can buy nearly anything as long as you don't ask where it was grown. Behind you the argument rages on. By the time you leave it has become a fistfight, and then a party, and then a philosophy seminar.`,
          store: true,
        },
      },
    ],
  },

  {
    id: 'splice.the_next_graft',
    title: 'The Next Graft',
    text: `A Lattice contact-thread has set up on a public screen in the Splice Hall's lounge, and it is drawing a crowd. Its argument is simple and elegant and it has clearly made it many times: *the body is a draft. You've already started revising. Why stop at flesh?* Uploading, it says, is the final graft — body as text, text as art, art as forever.

Most of the Spliced in the lounge are heckling it. One isn't. She's young, with Vor throat-sacs and a chrome inlay at her temple, and she is already filling in the thread's consent form on her slate.

The Hall's elder catches your eye across the room. She looks as if she'd like someone, anyone, to say something.`,
    pool: { factions: ['splice'], weight: 2 },
    choices: [
      {
        text: 'Talk to the young Spliced.',
        random: [
          {
            text: `You don't tell her not to. You only ask what she'll miss. She thinks for a long time: the taste of salt, the ache after a run, the weight of someone's head on her shoulder. She puts the slate down. "Not yet," she says. "Maybe not yet." The thread wishes her well, sincerely, and logs her name for later.`,
            effects: { rep: { splice: 1 } },
          },
          {
            text: `She's already thought about everything you could say. "I know what I'll lose," she says kindly. "I've been losing it on purpose for years, one graft at a time. This is just the last one." She signs. The thread thanks her. The Hall's elder turns away and won't look at anyone.`,
            effects: { rep: { lattice: 1 } },
          },
        ],
      },
      {
        text: "(Hollow) Let {sp:hollow} tell her what it's actually like.",
        req: { species: 'hollow' },
        then: {
          text: `{sp:hollow} sits beside her and talks quietly for an hour: about the substrate, the speed, the way a thousand years can pass between two breaths; about choosing, at the end, to come back to a body that doesn't breathe at all. "It isn't death," they say. "It isn't art, either. It's just very, very big." She puts the slate down. The thread on the screen goes quiet, then politely logs off.`,
          effects: { rep: { splice: 2, lattice: -1 }, codex: 'hollow' },
        },
      },
      {
        text: 'Argue with the thread directly.',
        then: {
          text: `You argue. The thread is better at this than you are. It concedes every point you make and then gently builds something better out of the rubble. By the end half the lounge is applauding it and half is applauding you, and the young Spliced has slipped out with her slate. Nobody knows which way she went.`,
          effects: { codex: 'lattice' },
        },
      },
      {
        text: "It's her body. Stay out of it.",
        then: {
          text: `You buy a drink and sit in the corner. The thread finishes its pitch. The girl finishes her form. The Hall's elder watches her go with the face of a woman who has fought for the right to choose all her life, and is discovering tonight how much she can hate it.`,
        },
      },
    ],
  },

  // ───────────────────────────── distress ─────────────────────────────
  {
    id: 'splice.a_graft_that_sings',
    title: 'A Graft That Sings',
    text: `The distress call comes from a Splice courier: one pilot, alone, voice gone hoarse with pain. "Graft rejection," she says. "The new one. A Vyrnari-tissue culture from a ruin dig — it's supposed to help with Gate-sickness. It's humming. I can hear it humming in my bones."

Your sensors hear it too. Every Echo-band instrument aboard is twitching.

And something else is listening. At the edge of your scan, a pale shape is drifting in from the dead Gate: a Warden, unhurried, moving toward the courier like a heron toward a fish.`,
    pool: { factions: ['splice'], kind: 'distress', weight: 2, once: true },
    choices: [
      {
        text: 'Get her out. Now.',
        random: [
          {
            text: `You grapple the courier into your bay, pilot and all, and jump before the Warden finishes turning. She's unconscious by the time your crew cut her out. The humming fades the further you get from the dead Gate. When she wakes, her first words are "it knew," and her second are "can I stay?"`,
            effects: { crew: 'spliced', rep: { splice: 1 } },
          },
          {
            text: `You grapple the courier. The Warden reaches you before your drive can spool, and its light slides off the humming courier and settles on your hull instead. It is cold, and patient, and very sure.`,
            effects: { crew: 'spliced' },
            fight: { faction: 'wardens', template: 'auto', strength: 0 },
            win: {
              text: `The Warden breaks apart and its light goes out. In your bay the courier's pilot is awake, gripping her humming arm. "It wanted the graft," she whispers. "Not me. The graft. Why would it want the graft?" Nobody aboard has an answer you'd want to say aloud.`,
              effects: { loot: 'mid', rep: { splice: 1 } },
            },
          },
        ],
      },
      {
        text: '(Medbay) Talk her through cutting the graft out, then bring her aboard.',
        req: { system: 'medbay' },
        then: {
          text: `You walk her through it over the comm: where to cut, how to clamp, what to do when she screams. She does it. The graft comes out in a wet, faintly glowing lump that she flings out of her airlock. The Warden turns, slow as weather, toward the drifting tissue; its light closes around it; then it goes back to sleep. Your medbay takes her in, white-faced and laughing.`,
          effects: { crew: 'spliced', rep: { splice: 1 }, codex: 'wardens' },
        },
      },
      {
        text: '(Choir) Ask {sp:choir} what the graft is humming.',
        req: { species: 'choir' },
        then: {
          text: `{sp:choir} listens on the comm and their face goes slack with recognition. "It's the Echo," they say. "A piece of it. She's carrying a piece of the Echo in her arm, and the Warden is coming to take it back." She vents the graft into space. The Warden collects it, and leaves. She limps home to her Hall, and the Hall sends you thanks and supplies.`,
          effects: { rep: { splice: 2 }, loot: 'low', codex: 'wardens' },
        },
      },
      {
        text: "Leave her. You can't fight a Warden.",
        then: {
          text: `You leave. On long-range scan you watch the Warden reach the courier and its light close around it gently, like a hand around a moth. When it opens, the courier is still there, intact, drifting. The pilot's transponder still reads alive. The humming has stopped. She never answers another hail.`,
          effects: { rep: { splice: -1 } },
        },
      },
    ],
  },

  // ───────────────────────────── hostile ─────────────────────────────
  {
    id: 'splice.torches_at_the_hall',
    title: 'Torches at the Hall',
    text: `A Splice Hall on a small station is under attack. Three Verdantis militia skiffs have clamped onto its docking arms, and figures in woven-bark armour are cutting through its doors. They are carrying fire.

The Hall's defender hails you: a Spliced surgeon with a scalpel-hand and a rifle in the other, who sounds as if she's been awake two days. "Forty patients in there," she says. "Post-op. They can't walk. The mob says we burned a garden on Ilmen. We didn't. Nobody here even knows where Ilmen *is*."

Behind her someone is shouting about abominations. Someone else is shouting back. It's getting closer.`,
    pool: { factions: ['splice'], weight: 3, hostile: true },
    choices: [
      {
        text: 'Hit the militia skiffs.',
        then: {
          text: `You come in under the station's shadow and open fire on the nearest skiff, and the militia's escort — a grown warship — uncurls from behind the station to meet you.`,
          fight: { faction: 'verdantis', template: 'fighter', strength: 0, surrender: true },
          win: {
            text: `With their escort burning, the skiffs unclamp and flee. The Hall's doors are blackened but they held. The surgeon who hailed you sits down on the deck and doesn't get up for a while. When she does, she gives you everything the Hall can spare, and the address of every Hall from here to the Verge.`,
            effects: { rep: { splice: 2, verdantis: -2 }, loot: 'mid' },
          },
          surrender: {
            text: `The militia commander strikes her colours. "Ilmen burned," she says flatly. "Someone burned it. Tell me who, and we'll go there instead." You can't. They leave anyway, with their fire, for somewhere else.`,
            effects: { rep: { splice: 1, verdantis: -1 }, loot: 'mid' },
          },
        },
      },
      {
        text: '(Seren) Send {sp:seren} into the corridor between them.',
        req: { species: 'seren' },
        then: {
          text: `{sp:seren} drifts down the Hall's corridor in a column of warm light and stops between the militia and the patients' ward. They don't speak. Seren will not strike a living thing, everybody knows it, and nobody, it turns out, is willing to burn through one to reach a ward of sleeping post-ops. The militia withdraw, swearing, unsure what has just beaten them.`,
          effects: { rep: { splice: 2, verdantis: 1 }, codex: 'seren' },
        },
      },
      {
        text: '(Teleporter) Evacuate the patients to your ship.',
        req: { system: 'teleporter' },
        then: {
          text: `You beam the patients out three at a time, beds and drips and all. It takes forty minutes. When the militia break through the last door the ward is empty, and the surgeon is standing alone in it with her rifle lowered, laughing at them. The Hall burns. The patients don't. You drop them at the next Hall down the line, which pays you in kind.`,
          effects: { rep: { splice: 2, verdantis: -1 }, loot: 'mid' },
        },
      },
      {
        text: '(Loam) Have {sp:loam} speak to the militia as a Verdantis elder.',
        req: { species: 'loam' },
        then: {
          text: `{sp:loam} hails the militia on the garden band and says, slowly, that no garden was ever grown with fire; that the Boughs have not sanctioned this; that their grandmothers would be ashamed. Some of that might even be true. The militia hesitate, and in the hesitation the station's security finally arrives. Nobody dies. It feels like a victory, and isn't quite one.`,
          effects: { rep: { splice: 1, verdantis: 1 } },
        },
      },
      {
        text: 'Stay out of it.',
        then: {
          text: `You hold position and watch. The doors give; the shouting moves inside. After a while the shouting stops and the fire takes over. The Hall's beacon keeps broadcasting for another hour, a looped message that says *we treated everyone* over and over, until somebody turns it off.`,
          effects: { rep: { splice: -1 } },
        },
      },
    ],
  },

  {
    id: 'splice.samples_nobody_gave',
    title: 'Samples Nobody Gave',
    text: `The Splice ship holding station at the beacon has the lean, fast lines of a rogue surgeon's hull, and its hold is humming with refrigeration. Its captain hails you with cheerful professionalism. "Fresh Crèche genomes," she says. "Pellrun, Tholai, a little Vol-Karran. Hall-grade, if you're buying. If you're not, keep flying."

The Splice Hall on the station behind her has its own message running on the open band, addressed to anyone listening: *This ship flies under no Hall. Its samples were taken without consent. We cannot stop it. Please.*

The harvester laughs. "Halls. So squeamish. Vashti always says they've forgotten what we're *for*."`,
    pool: { factions: ['splice'], weight: 2, hostile: true },
    choices: [
      {
        text: "Answer the Hall's message. Open fire.",
        then: {
          text: `"Oh, *fine*," says the harvester's captain, and brings her guns around. "Vashti will hear about this," she adds, almost cheerfully. "She keeps a list. It's very long, and ever so well organised." On the station behind her, someone in the Hall switches off its message, as if afraid to watch.`,
          fight: { template: 'scout', strength: 0, surrender: true, flee: true },
          win: {
            text: `The harvester's refrigerated vault survives the wreck. Inside are hundreds of vials, each labelled with a world, a date and, in tiny handwriting, a name. The Hall takes them gratefully, to return where it can, and pays you in surgical supplies and a promise.`,
            effects: { rep: { splice: 2, verdantis: 1 }, loot: 'mid' },
          },
          surrender: {
            text: `The harvester hands over her vault in exchange for her life, cursing the Halls and you in about equal measure. The Hall's surgeons take the vials with shaking hands. "Some of these are children's," one says. Nobody answers.`,
            effects: { rep: { splice: 2 }, loot: 'mid' },
          },
          fled: {
            text: `The harvester runs, vault and all. The Hall's message on the open band changes to: *Thank you for trying.* It is not much comfort, and it isn't meant to be.`,
            effects: { rep: { splice: 1 } },
          },
        },
      },
      {
        text: 'Buy her whole stock. Hand it to the Hall yourself.',
        req: { scrap: 40 },
        then: {
          text: `She takes your scrap with a pitying smile. "You know there's more where that came from." You know. You hand the vault straight to the Hall, who receive it like a coffin. The surgeon there says she'll try to return the samples. Then, more quietly, that she'll keep copies, in case someone dies needing them. You don't ask her not to.`,
          effects: { scrap: -40, rep: { splice: 2, verdantis: 1 }, loot: 'low' },
        },
      },
      {
        text: '(Loam) Let {sp:loam} look at the manifest.',
        req: { species: 'loam' },
        then: {
          text: `{sp:loam} reads the vault's manifest and goes very still. "These are from Pellrun," they say. "From my colony's soil. Some of these spores are *me*." The harvester hears it and, for the first time, looks unsettled. She sells you the Pellrun samples at cost and leaves before {sp:loam} can say anything else. You send them home with the next garden barge.`,
          effects: { scrap: -15, rep: { verdantis: 2 }, codex: 'loam' },
        },
      },
      {
        text: '(Boarding drone) Send a drone straight into her refrigeration plant.',
        req: { droneKind: 'boarder' },
        then: {
          text: `Your boarding drone punches through the harvester's hull and goes for the refrigeration plant. A minute later the vault alarms are screaming and so is she: every sample aboard is warming past use. She runs. The samples are lost to everyone, including her. The Hall says, after a long moment, that this is better than the alternative.`,
          effects: { droneParts: -1, rep: { splice: 1 } },
        },
      },
    ],
  },

  {
    id: 'splice.surgeons_blockade',
    title: "The Surgeon's Blockade",
    speaker: { name: 'Commander Ilo Tenvey', species: 'spliced', faction: 'splice' },
    text: `The approach to the Halls is blockaded: six armed ships, all patchwork, all painted with one sigil, a scalpel crossed with a rifle. A Hall militia. Its commander is a surgeon who began carrying the rifle after the third arson and never put it down.

"Blood samples," he says. "Every crew member. We check for Verdantis lineage markers. Clean, you pass. Not clean, you go back the way you came." He sounds very tired and completely certain. "Don't look at me like that. They burned a ward with the patients still in it."

His medics are already waiting at your airlock with needles.`,
    pool: { factions: ['splice'], weight: 2, hostile: true },
    choices: [
      {
        text: 'Give the samples.',
        then: {
          text: `Your crew give blood one at a time while the medics apologise. Everyone is clean, by the militia's markers. The commander waves you through, and his medics file your samples in a cooler marked HALL RECORDS. "For your safety," he says. You try not to think too hard about what the Halls do with records.`,
          effects: { rep: { splice: 1 } },
        },
      },
      {
        text: 'Refuse. Nobody takes our blood.',
        then: {
          text: `"Then you're Verdantis, or you're helping them," the commander says, and seems relieved to have it simple. His medics withdraw from your airlock at a run. Two of them are crying. The rifle, you notice, is already in his hands.`,
          effects: { rep: { splice: -1 } },
          fight: { template: 'fighter', strength: 0, surrender: true },
          win: {
            text: `The militia ship breaks apart and the rest of the blockade scatters to regroup. In the wreck you find a medical cooler full of blood samples from every ship that came through before you, neatly labelled. You leave it there. Somebody should probably have it. You're not sure who.`,
            effects: { loot: 'mid' },
          },
          surrender: {
            text: `The commander yields and sits on his bridge with his rifle across his knees. "I was a paediatric surgeon," he says, to nobody. "I used to sing to them." He pays you to go. You go.`,
            effects: { loot: 'mid' },
          },
        },
      },
      {
        text: '(Spliced) Let {sp:spliced} vouch for the ship.',
        req: { species: 'spliced' },
        then: {
          text: `{sp:spliced} shows the commander their graft-seams and recites their Hall lineage, four surgeons back. He relaxes by degrees. "You're Hall," he says. "Fine. Go." Then, more quietly, to {sp:spliced} alone: "Do you think I've gone too far?" {sp:spliced} doesn't answer him. He lets you through anyway, and sends a crate of supplies after you.`,
          effects: { rep: { splice: 1 }, loot: 'low' },
        },
      },
      {
        text: '(Loam) {sp:loam} gives blood first, on the open channel.',
        req: { species: 'loam' },
        random: [
          {
            weight: 2,
            text: `{sp:loam} offers their arm before the medics ask. The markers light up: Verdantis, Pellrun-born, unmistakable. Rifles come up. "Yes," says {sp:loam}. "I am. I'm also here, asking to pass, and holding still for your needle." The commander looks at them for a long time. Then he lowers his rifle and waves you through, and doesn't speak again.`,
            effects: { rep: { splice: 1, verdantis: 1 } },
          },
          {
            weight: 1,
            text: `{sp:loam} offers their arm. The markers light up: Verdantis, Pellrun-born. A medic panics and shouts *infiltrator*, and the commander, who has buried too many patients to argue, gives the order.`,
            fight: { template: 'fighter', strength: 0, surrender: true },
            win: {
              text: `The militia ship breaks off, smoking. On the open band, the commander is shouting at his own medic. {sp:loam} rubs the needle-mark on their arm and says, mildly, that they'd still have given it. You believe them. You're not sure the militia ever will.`,
              effects: { loot: 'mid' },
            },
            surrender: {
              text: `The commander yields almost at once, ashamed. He apologises to {sp:loam} personally, which you suspect he's never done to a Verdantis before. He sends supplies by way of amends and an escort to the edge of the blockade.`,
              effects: { loot: 'mid', rep: { verdantis: 1 } },
            },
          },
        ],
      },
      {
        text: 'Tell him about the seed-cutter that turned your medic away.',
        req: { flag: 'verdantis.turned_away' },
        then: {
          text: `You tell him about the Verdantis cutter that let its wounded die rather than let a Spliced medic touch them. The commander listens without blinking. "Yes," he says. "That's why I carry the rifle." He waves you through without the needles, and asks you to pass a message to the medic who was turned away: *We heard. We're sorry. Come home any time.*`,
          effects: { rep: { splice: 1 } },
        },
      },
    ],
  },

  {
    id: 'splice.unfinished',
    title: 'Unfinished',
    text: `The ship that hails you is called *Unfinished*, and so, by her own account, is its captain. "I'm a work in progress," she purrs. "We all are. Some of us just progress faster."

She is Spliced, magnificently: a Sarn symbiont coiled beneath a Karrukai carapace, Ombrel phase-skin flickering at her edges. The Halls cast her out three years ago for taking one graft too many. The symbiont is the problem. It's hungry, and it has taught her to be hungry too.

"Your crew look healthy," she says. "Strong. Good genes. I don't want to hurt anybody. I only want to *borrow* a little." Her boarding pods are already detaching.`,
    pool: { factions: ['splice'], weight: 2, minSector: 2, hostile: true },
    choices: [
      {
        text: 'Repel boarders. Then pay her back.',
        then: {
          text: `Her pods hit your hull a second later, and your corridors fill with grafted bodies. They move wrong — too fast, too many joints — and the captain purrs over your intercom the whole time, describing what she likes about each of your crew.`,
          fight: { template: 'boarder', strength: 0, surrender: true },
          win: {
            text: `The *Unfinished* breaks apart with its captain still aboard, laughing or screaming; with her it's hard to tell. In her medical bay you find a catalogue of everyone she has "borrowed" from. You send it to the nearest Splice Hall. They thank you, and say they'll try to find them all.`,
            effects: { loot: 'mid', rep: { splice: 1 } },
          },
          surrender: {
            text: `She surrenders with surprising grace. "Fine. I'll go back to the Halls and let them unpick me. Maybe." She sends you her stores and her catalogue of victims, and you get the impression that under the hunger, someone is very relieved to be stopped.`,
            effects: { loot: 'mid', rep: { splice: 1 } },
          },
        },
      },
      {
        text: '(Sarn) Let {sp:sarn} speak to her symbiont.',
        req: { species: 'sarn' },
        then: {
          text: `{sp:sarn}'s host-frame goes still while the symbiont inside uncoils and vibrates, a low thrum the comm renders as a kind of growl. On the *Unfinished*'s bridge the captain's carapace twitches. Her symbiont answers. The exchange takes nine seconds. Then her pods reverse course. "It says you have a *grown-up* aboard," the captain says, sulking. "It's embarrassed."`,
          effects: { rep: { splice: 1 }, codex: 'sarn' },
        },
      },
      {
        text: '(Anti-boarding drone) Let your drone meet her pods at the seal.',
        req: { droneKind: 'antiboard' },
        then: {
          text: `Her pods breach your corridor and your anti-boarding drone is waiting at the seal, snarling. You'll still have to fight her ship, but her boarders are a great deal less enthusiastic about it.`,
          fight: { template: 'boarder', strength: -1, surrender: true },
          win: {
            text: `The *Unfinished* comes apart and its captain's last broadcast is a long, appreciative whistle. In her medical bay you find a catalogue of everyone she's borrowed from. The nearest Hall thanks you for it, and pays.`,
            effects: { loot: 'mid', rep: { splice: 1 } },
          },
          surrender: {
            text: `She yields, nursing a drone-bite. "Rude," she says. "Effective, but rude." Her stores come across, along with the catalogue of everyone she's borrowed from, and a promise to see the Halls about her symbiont.`,
            effects: { loot: 'mid', rep: { splice: 1 } },
          },
        },
      },
      {
        text: 'Run.',
        then: {
          text: `You punch the drive before her pods reach you. One clips your hull and tumbles away, empty. Over the comm the captain laughs, delighted. "Next time," she says. "I'm patient. I've got *three* hearts." You find claw marks on your outer hull at the next beacon.`,
          effects: { hull: -2 },
        },
      },
    ],
  },
];

export default events;
