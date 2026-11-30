import type { EventDef } from '../../types';

// The Quarantine Wardens. They do not hail, do not bargain, do not explain.
// Most encounters are a comet you survive or don't. A few are stranger:
// a Warden asleep, a Warden escorting, two Wardens disagreeing. Graven,
// Choir, Ferran and Whisperborn crew hear more than anyone should.

const events: EventDef[] = [
  {
    id: 'wardens.waking',
    title: 'Something Wakes',
    text: `At the edge of your sensors there is a shape that was not there when you arrived. Obsidian. Irregular. No transponder, no running lights, no heat.

For a minute it does nothing. Then its geometry changes: not moving, *rearranging*, planes sliding over planes like a lock being turned from the inside. Your sensors log the same reading over and over, a pulse that is neither power nor sound.

"That's a Warden," {crew} says, very quietly. Nobody asks how they know. Everybody knows.`,
    pool: { factions: ['wardens'], weight: 4, hostile: true },
    choices: [
      {
        text: 'Run before it finishes waking.',
        req: { fuel: 1 },
        random: [
          {
            weight: 2,
            text: `You burn hard for the jump point without waiting for a clean solution. The Warden finishes turning just as the drive engages, and for one long moment its attention rests on you like a hand on the back of your neck. Then you are somewhere else, shaking, a jump's worth of fuel lighter.`,
            effects: { fuel: -1 },
          },
          {
            weight: 1,
            text: `It finishes waking faster than you can run. A line of light crosses the space between you, and your drive spool collapses in a shower of sparks. The Warden comes on without hurry. It has never needed to hurry.`,
            effects: { damageSystem: 'engines' },
            fight: { template: 'cruiser', strength: 1, flee: true },
          },
        ],
      },
      {
        text: 'Power down everything and hold perfectly still.',
        random: [
          {
            weight: 1,
            text: `You go dark. Air recyclers off, heaters off, crew breathing shallowly in the cold. The pulse washes over you once, twice, three times. Then the Warden turns, slowly, toward something none of your instruments can see, and drifts away into it. Nobody speaks for an hour.`,
            effects: { hurtCrew: 5 },
          },
          {
            weight: 1,
            text: `You go dark. It makes no difference. The Warden was never looking for movement, or heat, or light; it was looking for *you*, by some measure you do not have a word for. Its planes open. You scramble to bring your systems back up.`,
            fight: { template: 'cruiser', strength: 1, flee: true },
          },
        ],
      },
      {
        text: '(Veil) Veil and drift out of its path.',
        req: { system: 'cloaking' },
        then: {
          text: `You veil and coast. Its pulse washes over the ship and does not find you, or finds you and does not care. You drift out past the beacon's edge on thrusters alone, an inch at a time, and only when the Warden is a speck on the rear scope does anyone dare to breathe properly.`,
          effects: { log: 'Slipped past a waking Warden under the Veil.' },
        },
      },
      {
        text: '(Choir) Ask {sp:choir} what they hear.',
        req: { species: 'choir' },
        then: {
          text: `{sp:choir}'s silver eyes unfocus. "It's counting," they whisper. "Not us. Something else. It's counting something that keeps getting *fewer*." They press their hands over their ears, which never helps. "It isn't interested in us. Unless we stay."

You do not stay. The Warden is still counting as you jump.`,
          effects: { codex: 'wardens', hurtCrew: 5 },
        },
      },
      {
        text: 'Strike first, while it is still waking.',
        then: {
          text: `Every gun you have, all at once, into a target that has not finished deciding what you are. It is the only advantage anyone has ever had against a Warden. Your first volley lands clean. The Warden's planes snap shut and then open again, all of them, pointed at you.`,
          fight: { template: 'cruiser', strength: 0, flee: true },
          win: {
            text: `The Warden cracks along a seam you could not see, and light pours out of it, and then there is no light at all. In the wreck, salvage drones find components no catalogue lists, still faintly warm. {crew} will not touch them without gloves. Nobody blames them.`,
            effects: { loot: 'high' },
          },
          fled: {
            text: `Mid-volley, without warning, the Warden stops firing. It turns, as if someone has called its name from very far away, and is simply gone. You are alive. You are not sure you won. Nobody aboard is sure of anything for a while.`,
          },
        },
      },
    ],
  },

  {
    id: 'wardens.it_heard_you',
    title: 'It Heard You',
    text: `The Warden is already at the beacon when you arrive. It is not patrolling. It is waiting, and it is facing you.

Something aboard {ship} is humming. You had grown used to it: a low note at the edge of hearing, coming from the Vyrnari thing you took aboard. Now the note changes pitch, rising, and the Warden's planes shift in answer, like a dog's ears pricking at its name.

It heard you. It has been listening across every jump you have made since.`,
    pool: {
      factions: ['wardens'],
      weight: 8,
      hostile: true,
      req: { any: [{ augment: 'vyrnari_shard' }, { flag: 'generic.relic_aboard' }, { flag: 'wardens.hum_aboard' }] },
    },
    choices: [
      {
        text: 'Fight.',
        then: {
          text: `There is no hail, no warning shot, no demand. The Warden simply comes for what it heard, and you put yourself between it and the hum because there is nowhere else for you to be.`,
          fight: { template: 'cruiser', strength: 1, flee: true },
          win: {
            text: `When the Warden breaks apart, the hum in your hold drops to a whisper, almost as if it were ashamed. {crew} asks whether the next one will hear it too. You do not have an answer. You suspect the Warden did.`,
            effects: { loot: 'high' },
          },
        },
      },
      {
        text: "Choke the hum with your shield emitters' field.",
        random: [
          {
            weight: 2,
            text: `You route shield power through the relic's housing until the hum strangles down to nothing and the emitters begin to smoke. The Warden hesitates. Its planes close slowly, one by one, like a hand unclenching, and it turns away. Your shields will take a while to forgive you.`,
            effects: { damageSystem: 'shields' },
          },
          {
            weight: 1,
            text: `You route shield power through the relic's housing. The hum chokes, and then, horribly, comes back louder, in a second voice, as if something inside it were calling for help. The Warden's planes snap open. You have burned half your shields for nothing.`,
            effects: { damageSystem: 'shields' },
            fight: { template: 'cruiser', strength: 1, flee: true },
          },
        ],
      },
      {
        text: '(Graven) {sp:graven} walks to the viewport and raises one hand.',
        req: { species: 'graven' },
        then: {
          text: `{sp:graven} stands at the viewport with its stone palm flat on the glass. The Warden's pulse washes over the ship and stops on it. For eleven seconds nothing happens.

Then the Warden turns away. {sp:graven} will not say what passed between them. When pressed, it says only: "It asked whether we were stealing. I said we were carrying."`,
          effects: { codex: 'graven' },
        },
      },
      {
        text: '(Ward Projector) Raise the ward and run for the jump.',
        req: { system: 'ward' },
        then: {
          text: `The first lance-strike hits your ward and the ward holds. The second hits it and the ward screams. The third would have gone through anything, and by then you are gone, trailing sparks and a projector that will need serious work. You made it. The hum is still there.`,
          effects: { damageSystem: 'ward', hull: -2 },
        },
      },
    ],
  },

  {
    id: 'wardens.the_sleeper',
    title: 'The Sleeper',
    text: `A Warden hangs at the beacon, cold. Dormant, not dead. Its planes are locked, and it is wounded: long scars across its surface that no weapon you know could make. They look like burns, but they are shaped like light falling through a window.

Around it drift three salvage tugs. Their crews are still aboard, if your sensors are right, standing at their stations. Not moving.

There is a hatch open on the Warden's flank. There has been a hatch open on its flank for a very long time.`,
    pool: { factions: ['wardens'], weight: 3 },
    choices: [
      {
        text: 'Leave. Quietly.',
        then: {
          text: `You leave, quietly. Nobody argues. {crew} watches the dormant Warden on the rear scopes all the way to the jump point, as if it might follow, and for weeks afterwards dreams of standing at a console with their hands at their sides, perfectly content, waiting for an order.`,
        },
      },
      {
        text: 'Send a salvage team through the hatch.',
        random: [
          {
            weight: 2,
            text: `The team goes in on tethers and comes out three hours later with their arms full and their faces grey. Inside, they say, the corridors are warm. The walls are smooth and covered in something like handwriting. The cargo is genuinely valuable, and none of them will describe the room where they found it.`,
            effects: { loot: 'high' },
          },
          {
            weight: 1,
            text: `Forty minutes in, the hatch begins to close. The team gets out with seconds to spare, and behind them the Warden's planes unlock one at a time with a sound your hull transmits like a groan. It was not dormant. It was resting. It is not resting now.`,
            fight: { template: 'station', strength: 1, flee: true },
          },
          {
            weight: 1,
            text: `The team comes back one short. They found their missing crewmate at a console deep inside, standing perfectly still, eyes open, breathing. They would not come. When the others tried to carry them, the hatch began to close. They left. They will not talk about whether they should have.`,
            effects: { loseCrew: 'random', loot: 'mid' },
          },
        ],
      },
      {
        text: '(Graven) {sp:graven} asks to go aboard alone.',
        req: { species: 'graven' },
        then: {
          text: `{sp:graven} crosses to the Warden without a suit, since Graven need none, and is gone for two hours. It returns carrying a component nobody aboard can identify, and its stone face has new cracks.

"It was hurt keeping something out," it says. "It asked me to fix it. I could not. I took the part it no longer needs." It installs the part itself, and will not explain what it does.`,
          effects: { augment: 'helix_scanners', codex: 'wardens' },
        },
      },
      {
        text: '(Ferran) Have {sp:ferran} touch the hull.',
        req: { species: 'ferran' },
        then: {
          text: `{sp:ferran} presses a crystalline hand to the Warden's flank and holds it there a long time. Their own lattice begins to ring, very faintly, in sympathy.

"It is damaged from the inside," they say at last. "Not attacked. *Worn*. Like a door that has been held shut too long." They take their hand away. There is frost on it, in a pattern like writing.`,
          effects: { codex: 'wardens', loot: 'low' },
        },
      },
    ],
  },

  {
    id: 'wardens.the_vigil',
    title: 'The Vigil',
    text: `The ruin is a Vyrnari terrace cut into the face of a dead moon, looking out at a sealed Gate. Along its edge stand forty-one Graven in a perfect row, facing the Gate, unmoving. Dust lies a finger deep on their shoulders. Your sensors date the dust at nine thousand years.

As your shuttle sets down, the one at the end of the row turns its head and looks at you.

Out past the Gate, at the very edge of your scopes, something black and irregular holds position. It is not doing anything. It is simply there, the way a guard is there.`,
    pool: { factions: ['wardens'], weight: 2, once: true },
    choices: [
      {
        text: 'Ask the one who turned to come with you.',
        then: {
          text: `It considers your offer, or seems to, and then steps out of the row. The dust falls from its shoulders in a long, soft sigh. The other forty stay exactly where they are.

As your shuttle lifts, the dark shape past the Gate turns slightly, the way a head turns to watch someone leave a room. Then it turns back.`,
          effects: { crew: 'graven' },
        },
      },
      {
        text: 'Strip the terrace of relics while you are here.',
        random: [
          {
            weight: 2,
            text: `The terrace is rich in small Vyrnari things: fittings, tools, a lens that still focuses. The Graven do not stop you. They do not look at you at all. Only the one at the end of the row watches you work, and when you leave, it is the only one still facing away from the Gate.`,
            effects: { loot: 'high' },
          },
          {
            weight: 1,
            text: `You have barely filled one crate when the dark shape past the Gate stops being still. It crosses the distance in a way that should not be possible and opens its planes above the terrace. The Graven do not move. You run for the shuttle.`,
            fight: { template: 'gunship', strength: 1, flee: true },
          },
        ],
      },
      {
        text: '(Choir) Ask {sp:choir} what the Graven are listening to.',
        req: { species: 'choir' },
        then: {
          text: `{sp:choir} stands at the end of the line of stone shoulders and faces the Gate with them. After a while they start to cry without seeming to notice.

"They're waiting to be told what to fix," they say. "The voices used to tell them. The voices are quieter now. They're still listening for their instructions." The Graven at the end steps out of the row and follows {sp:choir} to the shuttle.`,
          effects: { crew: 'graven', codex: 'graven' },
        },
      },
      {
        text: 'Leave them to their watch.',
        then: {
          text: `You leave the terrace exactly as you found it, footprints aside. As your shuttle lifts, the Graven at the end turns its head back to face the Gate, and the dust begins, very slowly, to settle on its shoulders again. In nine thousand more years, perhaps someone else will come.`,
        },
      },
    ],
  },

  {
    id: 'wardens.contradiction',
    title: 'Contradiction',
    text: `Two Wardens arrive at the beacon in the same second, from opposite directions, and lock onto you together.

Then one of them stops.

It does not power down. It simply stops, mid-turn, planes frozen half open, as if it has received an order and the order makes no sense. The other keeps coming. For a long, terrible moment the stopped one turns its attention, not on you, but on its twin.

Your sensors record a pulse passing between them. It sounds, in the only word {crew} can find for it, like an argument.`,
    pool: { factions: ['wardens'], weight: 3, hostile: true, minSector: 3 },
    choices: [
      {
        text: 'Run while they disagree.',
        req: { fuel: 1 },
        random: [
          {
            weight: 2,
            text: `You run. The argument, whatever it is, goes on behind you. Neither Warden follows. On the rear scope they hang face to face, perfectly still, as the jump takes you, and the last reading your sensors manage is that pulse, back and forth, back and forth, louder each time.`,
            effects: { fuel: -1 },
          },
          {
            weight: 1,
            text: `You run, and the one that kept coming decides the argument is over. A lance of light crosses your bow, cutting off the jump vector with insulting precision. Behind it the stopped one stays stopped, watching. You will have to do this the hard way.`,
            fight: { template: 'auto', strength: 1, flee: true },
          },
        ],
      },
      {
        text: 'Fight the one still coming.',
        then: {
          text: `You turn every gun you have on the Warden that is still advancing. The stopped one does not intervene. It does not help, either. It simply watches, planes half open, as if waiting to see how the argument comes out.`,
          fight: { template: 'auto', strength: 1, flee: true },
          win: {
            text: `When the advancing Warden breaks, the other watches the wreck for a long time. Then it turns and is gone, as if satisfied. Or as if it lost the argument and does not want to see what happens next. The salvage is extraordinary. Nobody celebrates.`,
            effects: { loot: 'high' },
          },
        },
      },
      {
        text: '(Whisperborn) Ask {sp:whisperborn} which one to trust.',
        req: { species: 'whisperborn' },
        then: {
          text: `{sp:whisperborn} answers before you finish asking. "Neither. Both. They've both been told the truth. It's two different truths." Their eyes go far away. "Go toward the one that stopped. Now."

You do. The advancing Warden halts at its twin's flank as though it cannot fire through it. Then both of them are simply gone.`,
          effects: { codex: 'wardens' },
        },
      },
      {
        text: '(Echo Lens) Listen to the pulse between them.',
        req: { system: 'echolens' },
        then: {
          text: `Your Echo Lens catches the pulse and renders it as a waveform that keeps folding back on itself. Two instructions, overlaid, in the same voice. *Keep.* *Remove.* Both addressed to the same coordinates: yours.

The lens burns out a capacitor trying to hold the signal, and you jump while the Wardens are still deciding.`,
          effects: { damageSystem: 'echolens', codex: 'wardens' },
        },
      },
    ],
  },

  {
    id: 'wardens.escort',
    title: 'Escort',
    text: `A Warden falls in beside you as you leave the jump. It does not fire. It matches your course and speed to the metre, close enough that its shadow covers half your hull.

You run three evasion patterns. It follows all of them, unhurried, as if it knew them in advance. Your hails go unanswered. When you power your weapons it does not react at all.

Then, ahead, three raider ships drop out of FTL with their guns hot. They see what is flying beside you. Their captains have just long enough to understand.

The Warden fires once.`,
    pool: { factions: ['wardens'], weight: 1, once: true, minSector: 2 },
    choices: [
      {
        text: 'Hail it again. Say thank you.',
        then: {
          text: `You say thank you, feeling ridiculous. For a long while there is nothing. Then your comm speaker plays something back: your own voice, from three jumps ago, saying a sentence you do not remember saying.

*We're only passing through.*

The Warden turns and is gone. Your charts, you notice, have updated themselves.`,
          effects: { codex: 'wardens', reveal: 'map' },
        },
      },
      {
        text: 'Salvage the raiders while it watches.',
        random: [
          {
            weight: 2,
            text: `Your drones pick through the raider wreckage while the Warden hangs motionless overhead. It does not object. When the last drone is home it turns away, and is gone between one sensor sweep and the next. The raiders were carrying a great deal of somebody else's cargo.`,
            effects: { loot: 'high' },
          },
          {
            weight: 1,
            text: `As your drones reach the wreckage, the Warden's planes swing slowly toward them. It does not fire. It does not need to. You recall the drones, and the Warden watches until the last one is home before it turns away. Some things are not yours to take.`,
            effects: { loot: 'low' },
          },
        ],
      },
      {
        text: '(Choir) Ask {sp:choir} why it is helping.',
        req: { species: 'choir' },
        then: {
          text: `{sp:choir} listens with their eyes closed for a long minute. "It isn't guarding us," they say finally. "It's guarding the road. We just happen to be on it." They open their eyes. "It's very tired, Captain. It has been guarding this road for a very long time, and there aren't many roads left."`,
          effects: { codex: 'wardens', loot: 'mid' },
        },
      },
    ],
  },

  {
    id: 'wardens.sentinel',
    title: 'The Sentinel at the Gate',
    text: `Your only good route out of this system passes the sealed Gate, and a Warden is parked in front of it like a stone in a doorway.

The Gate behind it is not quite dark. Hairline fractures run across its ring, and through them leaks a light your instruments log as three different colours at once. The Warden's weapons are not trained outward. They are trained on the Gate.

You can go the long way, through the debris belt. Or you can try to slip past at the edge of its range and hope it is more interested in the Gate than in you.`,
    pool: { factions: ['wardens'], weight: 3, hostile: true, minSector: 2 },
    choices: [
      {
        text: 'Go the long way, through the debris.',
        req: { fuel: 2 },
        then: {
          text: `The debris belt is ugly, slow and thick with the wreckage of ships that took the short route. You burn two jumps' worth of fuel threading it, and pick up a fresh set of dents for your trouble. Behind you, the light through the Gate's cracks pulses, and the Warden fires into it.`,
          effects: { fuel: -2, hull: -2 },
        },
      },
      {
        text: 'Slip past at the edge of its range.',
        random: [
          {
            weight: 1,
            text: `You creep past at the very edge of its envelope with your heart in your throat. The Warden does not turn. As you pass, the light through the cracks flares, and the Warden fires into the Gate, not at you, again and again, like someone holding a door shut with their shoulder.`,
            effects: { codex: 'wardens' },
          },
          {
            weight: 1,
            text: `Halfway past, the Warden's attention swings from the Gate to you. Perhaps you were closer than you thought. Perhaps, to it, you look like whatever is on the other side. Its planes open toward you, and the light behind it leaks a little brighter.`,
            fight: { template: 'cruiser', strength: 1, flee: true, hazard: 'gatebreach' },
          },
        ],
      },
      {
        text: '(Veil) Veil and slip past.',
        req: { system: 'cloaking' },
        then: {
          text: `Veiled, you pass so close to the Warden that its shadow slides across your hull. It does not notice you, or does not care. As you pass the Gate's cracks, the leaking light brightens and seems, for one moment, to lean toward your ship, and the Warden fires into it. You keep going.`,
          effects: { log: 'Passed a Warden holding a cracked Gate shut.' },
        },
      },
      {
        text: '(Echo Lens) Time your pass to its firing cadence.',
        req: { system: 'echolens' },
        then: {
          text: `The Echo Lens picks out the rhythm: the Warden fires into the Gate on a cycle as regular as breathing, and in the half-second after each shot it is, if not blind, at least busy. You cross its envelope in eleven half-second hops. It never turns. {crew} counts every one aloud.`,
          effects: { codex: 'wardens' },
        },
      },
      {
        text: "(Sensors) Map its sensor shadow and fly inside it.",
        req: { system: 'sensors', systemLevel: 2 },
        random: [
          {
            weight: 3,
            text: `Your sensors find a narrow cone behind the Warden where its attention, whatever its attention is, never quite reaches. You fly up the cone like a thread through a needle, close enough to see the Warden's surface scarred with light-shaped burns, and out the other side.`,
            effects: { reveal: 'map' },
          },
          {
            weight: 1,
            text: `The cone is real, but it moves, and you find that out halfway along it. The Warden's planes ripple. It turns, quite slowly, to look at you, the way a person turns to look at a fly that has landed on their arm.`,
            fight: { template: 'cruiser', strength: 0, flee: true, hazard: 'gatebreach' },
          },
        ],
      },
      {
        text: 'Attack it while it is busy with the Gate.',
        then: {
          text: `It is facing the other way. That will never happen again in your lifetime, so you take it. Your first volley lands in its unguarded flank, and the Warden turns from the Gate to you. Behind it, unwatched, the cracks in the ring begin to glow.`,
          fight: { template: 'cruiser', strength: 0, flee: true, hazard: 'gatebreach' },
          win: {
            text: `The Warden breaks. Its salvage is strange and valuable and nobody wants to stand near it. Behind the wreck, the light through the Gate's cracks brightens, just a little, now that nothing is pushing back. You do not stay to see how bright it gets.`,
            effects: { loot: 'high' },
          },
        },
      },
    ],
  },

  {
    id: 'wardens.collateral',
    title: 'Collateral',
    speaker: { name: 'Thread Two-Hundred-and-Six', faction: 'lattice' },
    text: `A Lattice relay node at the beacon, a spindle of cold processors the size of a cathedral, is being taken apart by a Warden, one precise lance-strike at a time.

The node is screaming on every band. Not words: data, a flood of it, a mind trying to copy itself anywhere at all before it is gone. Then it finds your ship, and the flood resolves into a voice, courteous even now.

"Captain. I am Thread Two-Hundred-and-Six. I would be grateful for assistance. I would be grateful for somewhere to put eleven thousand people. I would settle for a witness."`,
    pool: { factions: ['wardens'], weight: 2, hostile: true, minSector: 2 },
    choices: [
      {
        text: 'Engage the Warden.',
        then: {
          text: `You come in fast and hit the Warden from below while it is busy with the node. It turns from the spindle to you without haste. Thread Two-Hundred-and-Six says, "Thank you," on every band, over and over, which does not help your concentration.`,
          effects: { rep: { lattice: 1 } },
          fight: { template: 'cruiser', strength: 1, flee: true },
          win: {
            text: `The Warden breaks. Half the node is gone, but half is not, and the surviving threads pour their gratitude into your systems along with a generous transfer of scrap. "We will remember," says Two-Hundred-and-Six. "We are very good at remembering. It is most of what we are."`,
            effects: { loot: 'high', rep: { lattice: 2 } },
          },
          fled: {
            text: `Mid-volley, the Warden stops and is gone, leaving the node half dismantled. It did not lose. It simply finished what it came to do. Thread Two-Hundred-and-Six thanks you anyway, in a voice that is noticeably smaller than before.`,
            effects: { rep: { lattice: 1 } },
          },
        },
      },
      {
        text: 'Take as much of the Thread as your computers will hold.',
        random: [
          {
            weight: 1,
            text: `You open your systems and the Thread pours in, polite even in panic, folding itself into your fire-control like a guest trying not to take up room. The Warden pauses in its work, notices where the Thread went, and decides it is too small to matter. You jump with a little of Two-Hundred-and-Six in your weapons, saying thank you every few hours.`,
            effects: { augment: 'threadlink', rep: { lattice: 2 } },
          },
          {
            weight: 1,
            text: `You open your systems and the Thread pours in, polite even in panic, folding itself into your fire-control. The Warden pauses in its work. It has noticed where the Thread went, and it decides that matters very much. It leaves the spindle half-cut and turns on you, and the fragment in your systems says, in a small voice, "I am so sorry."`,
            effects: { augment: 'threadlink', rep: { lattice: 2 } },
            fight: { template: 'cruiser', strength: 1, flee: true },
          },
        ],
      },
      {
        text: 'Hold position. Be its witness.',
        then: {
          text: `You hold position and record. It takes forty minutes. The Thread narrates its own dismantling to you in careful, orderly detail, as if it were taking minutes at a meeting.

The last thing it says, when only one processor is left, is: "Thank you. It is easier with someone watching."`,
          effects: { codex: 'lattice', rep: { lattice: 1 } },
        },
      },
      {
        text: '(Hollow) {sp:hollow} can hear the threads.',
        req: { species: 'hollow' },
        then: {
          text: `"It isn't attacking the node," {sp:hollow} says slowly, fingers twitching as if typing. "It's attacking what the node is *connected to*. It keeps cutting the links that run down, into the Gate." They frown. "The Thread doesn't know. I don't think any of them know what they're drinking from."`,
          effects: { codex: 'wardens' },
          choices: [
            {
              text: 'Help the node anyway.',
              then: {
                text: `You come in on the Warden's flank. Thread Two-Hundred-and-Six thanks you on every band, over and over, the way a drowning person says thank you to a rope. {sp:hollow} says nothing at all, and keeps their hands very still in their lap.`,
                effects: { rep: { lattice: 1 } },
                fight: { template: 'cruiser', strength: 1, flee: true },
              },
            },
            {
              text: 'Leave it to the Warden.',
              then: {
                text: `You jump without a word. Thread Two-Hundred-and-Six keeps asking for help until the jump takes you out of range. {sp:hollow} sits in the dark of the drone bay afterwards, and when you ask if they are all right, they say, "I used to be that. I was drinking too."`,
                effects: { rep: { lattice: -1 } },
              },
            },
          ],
        },
      },
    ],
  },

  {
    id: 'wardens.the_ones_who_tried',
    title: 'The Ones Who Tried',
    text: `The salvage rig is called *Patient Hands*, according to its hull, and it died doing the bravest, stupidest thing anyone in this sector has done in years: it tried to gut a Warden.

The Warden is gone. The rig remains, cut cleanly in three. Its logs are intact: weeks of planning, a cutting array built from a dead Gate's focusing ring, and a triumphant last entry. *We have a piece. It's humming.*

The piece is still in the rig's cargo cradle. Your sensors pick up the hum from here, a low, patient note, like something breathing in its sleep.`,
    pool: { factions: ['wardens'], weight: 2, once: true, minSector: 2 },
    choices: [
      {
        text: 'Take the cutting array. Leave the humming thing.',
        then: {
          text: `The array takes two days to cut free of the rig and three more to wire into your weapons. It is ugly, heavy and beautiful, and it makes a sound like a struck bell when it fires. The humming piece you leave in its cradle. It is still humming as you jump.`,
          effects: { weapon: 'gatecutter' },
        },
      },
      {
        text: 'Take the humming piece.',
        then: {
          text: `The moment it comes aboard, the hum fills the ship, faint and everywhere, in the deck plates and the water pipes and the backs of everyone's teeth. Your reactor runs smoother for it. Your shields charge faster. {crew} asks how far away a Warden can hear something like this. Nobody knows.`,
          effects: { augment: 'vyrnari_shard', flag: 'wardens.hum_aboard' },
        },
      },
      {
        text: 'Take both.',
        random: [
          {
            weight: 1,
            text: `You strip the rig of everything worth having, humming piece and all. Nothing comes for it. Not yet. The array goes into your weapons and the piece goes into your reactor housing, and the whole ship begins to hum, faintly, like a struck glass that never stops ringing.`,
            effects: { weapon: 'gatecutter', augment: 'vyrnari_shard', flag: 'wardens.hum_aboard' },
          },
          {
            weight: 1,
            text: `The array is aboard and your team is cradling the humming piece across the gap when the Warden returns, exactly where *Patient Hands* last saw it. It does not look at the rig. It looks at the piece, and then at you.`,
            effects: { weapon: 'gatecutter' },
            fight: { template: 'cruiser', strength: 1, flee: true },
            win: {
              text: `You win, somehow, and the humming piece is still sitting in your airlock where your team dropped it. You take it aboard. It is louder now. {crew} swears it sounds pleased, though nobody can say whether that is a good thing.`,
              effects: { augment: 'vyrnari_shard', flag: 'wardens.hum_aboard' },
            },
          },
        ],
      },
      {
        text: '(Graven) {sp:graven} asks to give the piece back.',
        req: { species: 'graven' },
        then: {
          text: `{sp:graven} carries the humming piece out along a tether and holds it at arm's length into the dark, like an offering. Hours pass. Then a Warden is there, close enough to touch. It takes the piece from {sp:graven}'s hands without firing a shot, and is gone.

{sp:graven} brings back the cutting array as well. "They do not want that," it says. "It is only ours."`,
          effects: { weapon: 'gatecutter', codex: 'graven' },
        },
      },
      {
        text: 'Read the logs, then leave everything as it is.',
        then: {
          text: `You read the logs to the end, and then you read the names of the crew of *Patient Hands* aloud over an open channel, which seems like the least anyone can do. Their last entry deserves a better ending than yours would be. You leave the humming piece in its cradle, still breathing in its sleep.`,
          effects: { codex: 'wardens', log: 'Read the names of the crew of Patient Hands, who tried to gut a Warden.' },
        },
      },
    ],
  },
];

export default events;
