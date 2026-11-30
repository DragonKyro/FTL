import type { ChoiceDef, EventDef } from '../../types';

// The Outerlight. It does not speak, does not threaten, does not explain.
// It is beautiful, and it is welcoming, and that is the horror. Hushed ships,
// light that arrives before it leaves, survivors who are fine, just fine.

/** What to do with Ilsabet Corran, the cook who came back. */
const ilsabetChoices: ChoiceDef[] = [
  {
    text: 'Take her aboard as a passenger.',
    then: {
      text: `Ilsabet takes the spare bunk and cooks for everyone, and she is very good at it. She never complains. She never seems to sleep. Some nights you find her at a viewport, looking back the way you came, smiling at nothing in particular. She always says goodnight when she notices you.`,
      effects: { flag: 'outerlight.passenger' },
    },
  },
  {
    text: 'Give her supplies and set her pod for the nearest Chorus House.',
    then: {
      text: `The Choral Order's answer to anyone who has seen the Outerlight is simple: quarantine, and prayer. Ilsabet accepts this with perfect calm. "They're kind people," she says, climbing back into the pod. "They're so frightened. I wish I could tell them there's nothing to be frightened of."`,
      effects: { rep: { choral: 1 } },
    },
  },
];

/** What to do with four hundred letters from the Aubrecht. */
const letterChoices: ChoiceDef[] = [
  {
    text: 'Deliver them.',
    then: {
      text: `You deliver letters for weeks, at every beacon along your route. Families weep and thank you and press money into your hands. Some of them, you learn much later, sell everything they own and book passage toward the Gate the *Aubrecht* went to hold. Nobody hears from them again either.`,
      effects: { loot: 'mid', rep: { concordat: 1 } },
    },
  },
  {
    text: 'Burn them.',
    then: {
      text: `The letters burn very slowly, as if reluctant. Four hundred families will go on not knowing what happened to their sons and daughters and spouses. Not knowing is a kind of hope. You decide, watching the last page curl, that it is the better kind. You hope you are right.`,
      effects: { log: 'Burned four hundred letters from the crew of the Aubrecht, undelivered.' },
    },
  },
  {
    text: 'Hand them to the Concordat and let the military decide.',
    then: {
      text: `A Concordat officer reads one, goes white, and signs for the whole drone. "Thank you, Captain. You did right." You never learn what right means to the Concordat. The families are informed that their loved ones died with honour holding the Gate. Perhaps, in a sense, they did.`,
      effects: { loot: 'low', rep: { concordat: 2 } },
    },
  },
];

const events: EventDef[] = [
  {
    id: 'outerlight.sansera_log',
    title: "The Sansera's Log",
    text: `A black-box buoy tumbles slowly at the beacon, broadcasting on a loop. Its transponder reads *SANSERA — FREIGHTER — FLIGHT RECORDER*.

You know the name. Everyone does. Copies of the *Sansera*'s last log have passed from ship to ship for a year, traded in bars, played at wakes, argued over in Chorus Houses. This is the original.

The buoy is still recording, which it should not be. Its timestamp is running forward. Its last entry keeps getting longer.

The audio starts the moment your comms lock on. A tired voice, a captain's voice: "Day one-forty. Approaching the Gate. There's something wrong with the light."`,
    pool: { factions: ['outerlight'], weight: 4, once: true },
    choices: [
      {
        text: 'Play the whole log.',
        then: {
          text: `You listen to all of it. Cargo manifests. A crew birthday. A complaint about the coffee. Then the Gate, and the light, and the captain's voice slowing, as if every word had to be carried a long way.

*I saw it through the failing Gate. It was beautiful. It was a kind of beauty that should not happen to a person. The hand I am writing this with is not the hand I had yesterday.*

Then eleven minutes of quiet breathing. Then, faintly, someone humming.`,
          effects: { codex: 'outerlight', flag: 'outerlight.heard_sansera', hurtCrew: 5 },
        },
      },
      {
        text: 'Copy it and sell the copies.',
        then: {
          text: `Your copies sell in the first bar you find, and the second, and the third. People want to hear it. People always want to hear it. One buyer, an old Choral cantor, listens in front of you with her eyes shut, then pays double and asks you to destroy the rest. You don't.`,
          effects: { loot: 'mid', flag: 'outerlight.heard_sansera' },
        },
      },
      {
        text: '(Choir) Let {sp:choir} listen beneath the recording.',
        req: { species: 'choir' },
        then: {
          text: `{sp:choir} listens with their eyes closed, and halfway through, stops the playback.

"There's a second voice," they say. "Under the captain's. Very quiet. It isn't speaking. It's *listening*. To the captain. The whole time." They are shaking. "It was so glad to hear him. And now it's listening to us."

You destroy the buoy. It does not help as much as you hoped.`,
          effects: { codex: 'outerlight', flag: 'outerlight.heard_sansera' },
        },
      },
      {
        text: '(Whisperborn) {sp:whisperborn} is already in the doorway.',
        req: { species: 'whisperborn' },
        then: {
          text: `"Don't," says {sp:whisperborn}. Then, more softly: "Or do. It doesn't hurt. That's the problem. It doesn't hurt at all."

They take the headset from you and listen to the last eleven minutes alone. Afterwards they only say: "He wasn't afraid. By the end. I wish he'd been afraid." They do not explain how they know how it ends.`,
          effects: { codex: 'outerlight', flag: 'outerlight.heard_sansera' },
        },
      },
      {
        text: 'Destroy the buoy without listening.',
        then: {
          text: `Two shots and the buoy goes quiet. {crew} lets out a long breath. Somewhere a copy of the log is playing in a bar, and another in a Chorus House, and another on a ship much like yours. You have silenced the original. It does not feel like enough. It may not have been the original.`,
          effects: { log: 'Destroyed the Sansera flight recorder unheard.' },
        },
      },
    ],
  },

  {
    id: 'outerlight.former_vessel',
    title: 'Former Vessel',
    text: `A courier drifts toward you with its engines cold. Its transponder sends a registry you can check: the *Merrow's Due*, reported missing four months ago at a failing Gate. Nine crew.

They are all aboard. You can see them through the viewports: nine figures at their stations, perfectly composed, turned toward your ship. None of them blink.

They do not answer your hails. As you watch, the courier's weapon mounts begin to glow, with a light that reaches your sensors a moment before it leaves the guns.`,
    pool: { factions: ['outerlight'], weight: 4, hostile: true },
    choices: [
      {
        text: 'Open fire before it does.',
        then: {
          text: `You fire first. The courier does not evade. It does not need to; your first volley passes through the space where it will be in a second, as if it has already decided where to be. Its nine crew watch you through the viewports the whole time, with an expression you will later describe as fond.`,
          fight: { template: 'scout', strength: 0 },
          win: {
            text: `When the courier breaks apart, the nine figures do not struggle. They drift out into the dark still facing your ship, perfectly composed, until your scopes lose them. {crew} logs the names from the registry and sends them on to the next Consilium relay. Somebody should know.`,
            effects: { loot: 'mid' },
          },
        },
      },
      {
        text: 'Hail them by name, from the registry.',
        random: [
          {
            weight: 1,
            text: `You read out the names. On the ninth, the courier's guns dim. It turns, slowly, and drifts back toward the Gate it came from, like someone walking home in no particular hurry. One of the figures at the helm raises a hand as it goes. It might be a wave.`,
            effects: { codex: 'hushed' },
          },
          {
            weight: 2,
            text: `You read out the names. On the fifth, the woman at the helm turns her head as if hearing something very far away. For a moment her mouth works. Then the light in the guns blooms, and her face smooths back into calm, and the courier comes on.`,
            effects: { codex: 'hushed' },
            fight: { template: 'scout', strength: 0 },
          },
        ],
      },
      {
        text: 'Run.',
        req: { fuel: 1 },
        then: {
          text: `You jump without a firing solution, which costs you fuel and a little dignity. The courier does not follow. On the rear scope, as the jump takes you, nine figures watch you go. One of them, {crew} insists afterwards, was smiling. Nobody else saw it. Nobody argues.`,
          effects: { fuel: -1 },
        },
      },
      {
        text: '(Whisperborn) Ask {sp:whisperborn} where it will shoot.',
        req: { species: 'whisperborn' },
        then: {
          text: `{sp:whisperborn} does not look at the viewport. "Third volley, port side. Then the engines. Then it will stop trying." They pause. "Don't look at them for long, Captain. They aren't attacking. Not the way you mean. They're waving." Forewarned, you bring the guns around.`,
          fight: { template: 'scout', strength: -1 },
        },
      },
      {
        text: 'Ilsabet is standing at the viewport.',
        req: { flag: 'outerlight.passenger' },
        then: {
          text: `Your passenger presses her palm to the glass. The nine figures turn to her, all at once. Nobody moves.

Then the courier's guns dim, and it drifts away toward the Gate it came from. "They're fine," Ilsabet says. "They wanted you to know they're fine." She does not seem to notice that she is crying.`,
          effects: { codex: 'hushed' },
        },
      },
    ],
  },

  {
    id: 'outerlight.wrong_light',
    title: 'Wrong Light',
    text: `The beacon's star is the wrong colour.

Not a colour you can name. A colour your instruments disagree about, each one confidently reporting a different wavelength. The light reaches your sensors a fraction of a second before it leaves the star. Your navigation computer flags this as an error and then, after a pause, quietly stops flagging it.

On the bridge, {crew} is standing at the viewport with one hand pressed flat against the glass. They have been there some time. When you say their name, they smile without turning. "It's very beautiful," they say. "Have you looked?"`,
    pool: { factions: ['outerlight'], weight: 3 },
    choices: [
      {
        text: 'Shutter every viewport and pull them away from the glass.',
        then: {
          text: `You slam the shutters down and {crew} blinks, as if waking. They do not remember standing there. They remember the light very clearly. For the next few days they hum while they work, a tune none of you know, and stop when anyone asks them what it is.`,
          effects: { log: 'Shuttered the viewports at a beacon where the starlight arrived early.' },
        },
      },
      {
        text: 'Study it. Turn every sensor you have on that star.',
        random: [
          {
            weight: 2,
            text: `Six hours of data, recorded with the shutters down and nobody looking directly. The readings make no sense and will sell to the Concordat's technical bureau for a very good price, because nothing else they have makes sense either. {crew} keeps drifting back toward the shuttered viewport.`,
            effects: { loot: 'mid', codex: 'outerlight' },
          },
          {
            weight: 1,
            text: `The sensor sweep runs for six hours. When it finishes, the night shift is one person short. Their station is warm. Their coffee is still steaming. The airlock log shows nothing at all. The sensors show the star, very bright, and very slightly closer than it was.`,
            effects: { loot: 'mid', loseCrew: 'random' },
          },
        ],
      },
      {
        text: '(Choir) {sp:choir} will not go near the viewports.',
        req: { species: 'choir' },
        then: {
          text: `"Something is paying attention," {sp:choir} says through chattering teeth. "Not to the ship. To *us*. One at a time. Like someone reading names off a list." They grip your sleeve. "It's pleased with what it's reading, Captain. That's what frightens me." You jump with the shutters down.`,
          effects: { codex: 'outerlight' },
        },
      },
      {
        text: "(Sensors) Run the light through the sensor array's filters.",
        req: { system: 'sensors', systemLevel: 2 },
        then: {
          text: `Filtered, the star resolves into something your sensors can almost describe: not light, but an absence shaped like light, a hole the exact shape of brightness. The data will be worth a fortune to someone. Nobody aboard wants to look at the rendered image twice, and {crew} deletes the preview from the bridge display.`,
          effects: { loot: 'mid', codex: 'outerlight' },
        },
      },
    ],
  },

  {
    id: 'outerlight.the_one_who_came_back',
    title: 'The One Who Came Back',
    speaker: { name: 'Ilsabet Corran', species: 'sapien', faction: 'independent' },
    text: `The lifepod's occupant is awake, lucid, and very polite. Her name is Ilsabet Corran. She was the cook aboard the *Fennick*, a grain hauler that went to watch a Gate die.

"We wanted to see it," she says, sipping the tea you have given her. "Everyone said it was beautiful." She smiles. "It was."

She remembers the light perfectly: the angle, the not-colour, how it felt on her skin. She does not remember the names of her children. She mentions this without distress, the way you might mention a misplaced glove. "I'm sure they're fine," she says. "Everyone's fine, in the end."`,
    pool: { factions: ['outerlight'], weight: 3, once: true },
    choices: [
      ...ilsabetChoices,
      {
        text: '(Yssari) Ask {sp:yssari} to sit with her.',
        req: { species: 'yssari' },
        then: {
          text: `{sp:yssari} sits with Ilsabet for an hour and comes back puzzled and pale. "Nothing," they say. "No dissonance at all. Not about the light. Not when she says her children are fine. Not when she says she's happy." They hesitate. "Everybody has *some*, Captain. Everybody. It's how I know they're people."`,
          effects: { codex: 'hushed' },
          choices: ilsabetChoices,
        },
      },
      {
        text: '(Seren) {sp:seren} offers to tend her.',
        req: { species: 'seren' },
        then: {
          text: `{sp:seren}'s light settles around Ilsabet like a blanket. For a long time nothing happens. Then she begins, slowly, to cry.

"Maren," she says. "And Tobiah. My children are Maren and Tobiah." She holds on to {sp:seren}'s light like a railing. "Why did I forget? It was so beautiful. Why did I *want* to forget?" She asks you, very quietly, to take her to a Chorus House. You do.`,
          effects: { rep: { choral: 1 }, log: 'Took Ilsabet Corran, who came back, to a Chorus House. She remembered her children.' },
        },
      },
    ],
  },

  {
    id: 'outerlight.status_nominal',
    title: 'Status: Nominal',
    text: `The mining station's transponder is cheerful. *STATUS NOMINAL*, it says, every forty seconds. *ALL CREW ACCOUNTED FOR. NO ASSISTANCE REQUIRED.*

It is not a recording. Each repetition is slightly different. The voice grows warmer, more natural, the pauses more human. After ten minutes it sounds like someone you have known all your life.

The station's docking lights blink on in a welcoming sequence. Your scans find forty heat signatures inside, standing in the corridors. All of them are facing the dock.`,
    pool: { factions: ['outerlight'], weight: 3, hostile: true },
    choices: [
      {
        text: 'Dock and look for survivors.',
        random: [
          {
            weight: 1,
            text: `Two of them are still themselves: a frightened mechanic and her apprentice, hiding in a coolant duct where the light could not reach. They have been there eleven days, listening to the voice get better. You get them aboard as the forty figures turn, all together, toward the sound of your airlock. At the next port the mechanic leaves without a word. Her apprentice stays.`,
            effects: { crew: 'random' },
          },
          {
            weight: 2,
            text: `The moment your airlock opens, the forty figures begin to walk toward it. Not running. Walking, calmly, with their arms slightly open, as if to greet you. Your boarding team gets the door shut with three of them already in the lock. The station's weapons wake up.`,
            fight: { template: 'station', strength: 0 },
          },
        ],
      },
      {
        text: 'Destroy the station from range.',
        then: {
          text: `It does not try to stop you at first. The welcoming lights keep blinking while your first volley lands. Only when the hull begins to buckle do its defences wake, and even then the transponder keeps on, every forty seconds, reassuring you that no assistance is required.`,
          fight: { template: 'station', strength: 0 },
          win: {
            text: `The station breaks apart. *STATUS NOMINAL*, the transponder says, one last time, in a voice that sounds very much like {crew}'s. Then nothing. {crew} goes to their bunk and does not come out for the rest of the shift, and nobody asks them to.`,
            effects: { loot: 'mid' },
          },
        },
      },
      {
        text: 'Leave, and log the station as lost.',
        then: {
          text: `You mark the beacon as lost on every chart you have, with a warning in three languages. You do not know whether anyone reads warnings like that any more. As you jump, the transponder is still talking, and for one moment, before the jump takes you, it calls {ship} by name.`,
          effects: { log: 'Logged a Hushed mining station. It knew the ship by name.' },
        },
      },
      {
        text: '(Breach Spike) Spike the transponder and listen underneath.',
        req: { system: 'hacking' },
        then: {
          text: `Under the cheerful voice are forty channels, one per crew member, each carrying a single sustained tone. Together they make a chord. As you listen, a forty-first tone joins it, from your own spike, routed back through your systems. You cut the link. Not quickly enough to stop wanting to hear it again.

The spike did map the station's defences, at least.`,
          effects: { codex: 'hushed', damageSystem: 'hacking' },
          fight: { template: 'station', strength: -1 },
        },
      },
    ],
  },

  {
    id: 'outerlight.headcount',
    title: 'Headcount',
    text: `After the jump, the life-support log reports one more person aboard than there should be.

You count. {crew} counts. Everyone counts, twice, then three times. The numbers always come out right. The log disagrees. Somebody is breathing your air, eating a little of your food, and leaving the galley tidier than anyone ever has.

Nobody has seen them. Except, {crew} says carefully, that the engine-room camera recorded someone at four in the morning fixing a coolant leak nobody had reported. The footage is fine everywhere except where the person is. There, it simply is not anything.`,
    pool: { factions: ['outerlight'], weight: 2, once: true, minSector: 2 },
    choices: [
      {
        text: 'Let them stay.',
        then: {
          text: `You leave a plate in the galley. In the morning it has been washed and put away. Systems that rattled for months go quiet. Repairs nobody made appear in the maintenance log in tidy, slightly old-fashioned notation.

The life-support count never goes back down. The crew stop mentioning it, the way you stop mentioning a draught.`,
          effects: { mods: { repairSpeed: 10 }, flag: 'outerlight.guest' },
        },
      },
      {
        text: 'Purge the ship. Vent every room in turn.',
        then: {
          text: `You evacuate the crew room by room and vent each one to vacuum, then refill it. It takes all night and leaves everyone cold, light-headed and short-tempered. When it is done, the life-support count is correct.

In the engine room, the coolant leak somebody fixed is leaking again.`,
          effects: { hurtCrew: 10 },
        },
      },
      {
        text: '(Yssari) Ask {sp:yssari} to sit in the engine room overnight.',
        req: { species: 'yssari' },
        then: {
          text: `{sp:yssari} comes out at dawn, very quiet. "Someone was there. I felt them. They weren't lying, because they weren't saying anything. But they were *glad*. Glad to be useful. Glad to be on a ship again." A long pause. "They remembered being on ships, Captain. A long time ago."`,
          effects: { codex: 'outerlight', mods: { repairSpeed: 10 }, flag: 'outerlight.guest' },
        },
      },
      {
        text: '(Whisperborn) Ask {sp:whisperborn} who it is.',
        req: { species: 'whisperborn' },
        then: {
          text: `{sp:whisperborn} laughs, which is not the answer you expected. "It's no one," they say. "It's everyone. It's only helping."

Then the laugh goes out of them. "It's what you would be, Captain. If you stood at the window long enough." They go to the galley and leave a second plate out, beside the first.`,
          effects: { codex: 'outerlight', mods: { repairSpeed: 10 }, flag: 'outerlight.guest' },
        },
      },
    ],
  },

  {
    id: 'outerlight.bloom',
    title: 'Bloom',
    text: `The Gate at this beacon is dying, and it is not dying quietly. Its ring is opening segment by segment, peeling back like petals, and through the gap pours a light your instruments refuse to measure.

A refugee convoy is strung out between you and the jump point: six slow haulers, overloaded, crawling. Behind them, out of the bloom, ships are emerging. No transponders. No running lights. Hulls you recognise from the registry of the missing, moving in perfect, unhurried formation.

The lead hauler hails you, voice cracking. "Please. We need twenty minutes."`,
    pool: { factions: ['outerlight'], weight: 3, hostile: true, minSector: 3 },
    choices: [
      {
        text: 'Turn and hold the line for twenty minutes.',
        then: {
          text: `You bring {ship} about and put yourself between the haulers and the bloom. The Hushed ships do not change course or speed. They simply widen their formation to include you, the way a crowd makes room for one more.`,
          effects: { rep: { independent: 1 } },
          fight: { template: 'carrier', strength: 1, hazard: 'gatebreach' },
          win: {
            text: `The last hauler jumps clear at minute twenty-three. Their captains send you a single shared message, signed by six crews and nine hundred passengers, and a transfer of everything they could spare. It is not much. It is a great deal. Behind you, the bloom goes on opening.`,
            effects: { loot: 'mid', rep: { independent: 2 } },
          },
        },
      },
      {
        text: 'Run with the convoy and hope.',
        random: [
          {
            weight: 1,
            text: `You fall in with the haulers and burn for the jump point together, slow and terrified. The Hushed ships come on without hurry, and then, inexplicably, stop, hanging at the bloom's edge as if listening to something. All six haulers make it out. Nobody knows why.`,
            effects: { rep: { independent: 1 } },
          },
          {
            weight: 1,
            text: `Four of the haulers make it out. You hear the other two go quiet, not screaming, just quiet, one after the other, like lamps turned down. A stray lance of light catches your stern on the way out. You do not look back. {crew} does.`,
            effects: { hull: -3, log: 'Two refugee haulers went quiet at a blooming Gate.' },
          },
        ],
      },
      {
        text: 'Run alone.',
        req: { fuel: 1 },
        then: {
          text: `You jump, burning fuel you will miss later. Behind you the convoy is still calling. You do not hear what happens to them. You make very sure not to. At the next beacon, {crew} asks to be relieved of watch for the rest of the day, and you let them.`,
          effects: { fuel: -1, rep: { independent: -2 } },
        },
      },
      {
        text: "(Echo Lens) Time the bloom's pulses so the convoy can jump between them.",
        req: { system: 'echolens' },
        then: {
          text: `The Echo Lens catches the bloom's rhythm: it breathes, every forty seconds, and between breaths the Hushed ships slow as if listening. You call the timing to the convoy, hauler by hauler. All six get out.

When you jump last, the bloom exhales, and your lens burns out a capacitor trying to hold the sound.`,
          effects: { rep: { independent: 2 }, damageSystem: 'echolens', loot: 'low' },
        },
      },
    ],
  },

  {
    id: 'outerlight.letters_home',
    title: 'Letters Home',
    text: `A small courier drone hails you on a civilian band, dutiful and battered. It carries mail: four hundred letters, addressed to families in systems along your route.

All four hundred are from the crew of the *Aubrecht*, a Concordat troopship that went to hold a failing Gate eight months ago and has not been heard from since.

{crew} opens one, because someone had to. It is written in a careful, loving hand. It describes the light. It says the writer is well, better than well. It says there is room for everyone. It ends: *Come and see. You'll understand when you see.*`,
    pool: { factions: ['outerlight'], weight: 2 },
    choices: [
      ...letterChoices,
      {
        text: '(Choir) Have {sp:choir} read one aloud.',
        req: { species: 'choir' },
        then: {
          text: `{sp:choir} reads the first line and stops. "It's true," they say. "All of it. They are well. There is room." They put the letter down very carefully, as if it might wake. "The Echo is never this *warm*. The Echo is always so tired. That is how I know this isn't the Echo."`,
          effects: { codex: 'outerlight' },
          choices: letterChoices,
        },
      },
    ],
  },

  {
    id: 'outerlight.pilgrims_return',
    title: 'The Pilgrims Return',
    text: `A Choral pilgrim ship comes out of the dark singing. You hear it before you see it: a hymn on every band, beautiful, in a key the Choral Order does not use. Its transponder names it the *Lantern of Seven*, with eighty pilgrims bound for a First-Tone shrine near a failing Gate.

They reached the Gate, it seems. They are coming back.

As the hymn plays, your crew begin to slow. {crew} puts down a tool mid-repair and simply listens, mouth slightly open. The pilgrim ship angles toward you, unhurried, its gunports glowing with the wrong light.`,
    pool: { factions: ['outerlight'], weight: 3, hostile: true, minSector: 2 },
    choices: [
      {
        text: 'Cut the comms and fight.',
        then: {
          text: `You kill every receiver on the ship and the silence lands like a slap. {crew} blinks, picks the tool back up, and stares at it as if they have never seen one before. The *Lantern of Seven* keeps coming. Through the hull, faintly, you can still feel the hymn.`,
          fight: { template: 'cruiser', strength: 0 },
          win: {
            text: `When the *Lantern* breaks apart, the hymn stops mid-note on every band at once. Nobody aboard says anything for a while. Later you find {crew} trying to hum the melody, and failing, and trying again. You ask them to stop. They do, eventually.`,
            effects: { loot: 'mid' },
          },
        },
      },
      {
        text: '(Choir) {sp:choir} sings against it.',
        req: { species: 'choir' },
        then: {
          text: `{sp:choir} stands at the comm and sings an old Choral counter-hymn, the one taught to children against nightmares. It is thin against eighty voices, but it is *yours*, and one by one your crew wake up. The pilgrims' song falters, then swells. They are coming anyway. At least you are awake for it.`,
          effects: { codex: 'choir' },
          fight: { template: 'cruiser', strength: -1 },
        },
      },
      {
        text: '(Hollow) {sp:hollow} does not seem to hear anything.',
        req: { species: 'hollow' },
        then: {
          text: `"Is something wrong?" asks {sp:hollow}, puzzled, as the rest of the bridge stares into space. They take the helm without waiting for an answer and fly {ship} out of the pilgrim ship's path and into the jump.

On the far side, everyone wakes at once. {sp:hollow} is still puzzled. "It was just static," they say. "Pretty static."`,
          effects: { codex: 'hollow' },
        },
      },
      {
        text: 'Let the hymn play. Just for a moment.',
        random: [
          {
            weight: 1,
            text: `For one moment everyone aboard is very happy. Then the hymn ends, and the *Lantern of Seven* turns gently away and drifts back toward its Gate, as if it had only come to sing to you. Everyone feels rested. Nobody can remember the tune, and everyone is relieved.`,
            effects: { codex: 'outerlight' },
          },
          {
            weight: 1,
            text: `When you come back to yourself, the pilgrim ship is gone, and so is one of your crew. Their suit is missing from its locker. Their station is tidy. The airlock log shows a cycle at the exact moment the hymn ended. On the comm, very faintly, there is one more voice in the chorus.`,
            effects: { loseCrew: 'random' },
          },
          {
            weight: 1,
            text: `{crew} slaps you, hard. You are ten seconds from collision and the pilgrim ship's gunports are blazing. You do not remember the last four minutes. Neither does anyone else. Something has been using them.`,
            effects: { hull: -2 },
            fight: { template: 'cruiser', strength: 1 },
          },
        ],
      },
    ],
  },
];

export default events;
