import type { EventDef } from '../../types';

// The Unmade. Choral heretics who hear the same Echo and hear a warning in
// it: close the doors, all of them, and live in the quiet. Preachers and
// bombers who despise each other; scarred civilian hulls; a leader nobody has
// met. Their arguments should be hard to dismiss — they are partly right.

const events: EventDef[] = [
  // ───────────────────────────── peaceful ─────────────────────────────
  {
    id: 'unmade.tea_with_a_heretic',
    title: 'Tea with a Heretic',
    speaker: { name: 'Preacher Amund Hesk', species: 'sapien', faction: 'unmade' },
    text: `The ship hailing you is a converted ore-tug with ritual scars cut across its hull in long, careful lines. It is broadcasting a pamphlet on loop. It is also, according to its hail, offering tea.

"I'm not a bomber," says the preacher, a soft-spoken Sapien with burn-scar rings around both wrists. "The bombers and I don't speak. I just ask people one question, and then they can go. Here it is: every time you jump a Gate, have you ever asked your Choir what it sounds like *behind* you?"

He smiles apologetically. "That's it. That's the question. The tea is real, by the way. It's very good tea."`,
    pool: { factions: ['unmade'], weight: 3 },
    choices: [
      {
        text: 'Accept the tea. Hear him out.',
        then: {
          text: `His argument is patient and terrible and very hard to put down. The Vyrnari didn't vanish, he says; they *closed the door*, and every jump leans on it. He doesn't shout. He doesn't ask you to do anything. At the end he presses a printed pamphlet into your hand. "Keep it or burn it," he says. "Just don't pretend you never heard it."`,
          effects: { flag: 'unmade.took_pamphlet', codex: 'unmade', rep: { unmade: 1 } },
        },
      },
      {
        text: '(Choir) Let {sp:choir} answer his question.',
        req: { species: 'choir' },
        random: [
          {
            text: `{sp:choir} meets his eyes on the screen. "Behind a jump? It sounds like a door closing. Every time. But I think you're wrong about who's on the other side of it." The preacher hears out the whole argument without interrupting once, then bows. "You hear it too," he says. "We only disagree about what it means. That's more than most people give me." He sends over a tin of the tea.`,
            effects: { rep: { unmade: 1 }, loot: 'low' },
          },
          {
            text: `{sp:choir} starts to answer and stops. They stand with their mouth open a long moment, listening to something nobody else can hear. "It's quieter," they say at last, to no one. "After a jump. For a second. Like someone letting out a breath they'd been holding." The preacher doesn't gloat. He just looks very sad, and very sure.`,
            effects: { codex: 'unmade' },
          },
        ],
      },
      {
        text: '(Whisperborn) {sp:whisperborn} wants to speak to him.',
        req: { species: 'whisperborn' },
        then: {
          text: `The preacher's smile vanishes when {sp:whisperborn} appears on the screen. For a moment his hand moves toward something off-camera. Then he takes it back and folds it with the other. "My brothers would ask me to do something now," he says carefully. "I won't. I don't do that. But go quickly, and don't come back this way." Before the channel closes he sends one more thing: the patrol pattern of the hunter cell in this sector.`,
          effects: { reveal: 'map', rep: { unmade: -1 } },
        },
      },
      {
        text: 'Argue with him.',
        then: {
          text: `You make your case: the Gates feed worlds, carry medicine, bring people home. He agrees with all of it. "Yes," he says. "And we'll lose that. I know what I'm asking. I'm asking it anyway." He says it so gently that you only notice afterwards that he never once tried to win.`,
          effects: { codex: 'unmade' },
        },
      },
      {
        text: 'Close the channel.',
        then: {
          text: `You cut the hail. The ore-tug doesn't follow. It just goes on broadcasting its pamphlet into the dark behind you, the same quiet voice reading the same quiet question, until distance turns it into static and then into nothing.`,
        },
      },
    ],
  },

  {
    id: 'unmade.oath_of_the_closed_door',
    title: 'The Oath of the Closed Door',
    speaker: { name: 'Deacon Sorrow-of-Duskmere', species: 'ombrel', faction: 'unmade' },
    text: `An Unmade picket holds the approach to a Gate they killed last year. Its ring hangs dark and dead, scarred with the same long grooves as their hulls. The picket doesn't fire. It sends a deacon to talk.

The deacon is an Ombrel, half out of phase with their own bridge, so the walls show faintly through them. "Passage is free," they say. "We ask only one thing of travellers. Swear the Oath: that you will not pass through a Helix Gate again. Not one. Not ever. Some swear and mean it. Some swear and don't. We know which. We remember."

As a courtesy, they offer fuel to whoever swears. Quite a lot of fuel.`,
    pool: { factions: ['unmade'], weight: 2, once: true },
    choices: [
      {
        text: 'Swear the Oath. Take the fuel.',
        then: {
          text: `You put your hand on the deacon's scarred lectern and say the words. They're shorter than you expected: *I will not open what they closed.* The deacon's eyes are very steady. "Thank you," they say, and the fuel arrives within the hour. Nobody mentions that your whole route runs through Gates. Nobody has to.`,
          effects: { fuel: 3, rep: { unmade: 2 }, flag: 'unmade.swore_oath' },
        },
      },
      {
        text: 'Refuse politely.',
        then: {
          text: `"Of course," says the deacon, without offence. "Most do. Go safely. Go the long way, if you can." The picket parts to let you through. As you pass the dead ring every instrument aboard goes quiet for one long second, as if listening to something on the far side.`,
          effects: { codex: 'unmade' },
        },
      },
      {
        text: '(Choir) Ask {sp:choir} whether the dead Gate sounds different.',
        req: { species: 'choir' },
        then: {
          text: `{sp:choir} rests their forehead on the viewport glass. "It isn't silent," they say. "Everyone says dead Gates are silent. It's resting. Like a hand that's been gripping something for a long time, and finally got to let go." The deacon hears every word on the open channel and bows, very low, to your Choir. They send the fuel anyway, without the Oath.`,
          effects: { fuel: 2, rep: { unmade: 1 }, codex: 'unmade' },
        },
      },
      {
        text: '(Ombrel) {sp:ombrel} recognises the deacon\'s dialect.',
        req: { species: 'ombrel' },
        then: {
          text: `{sp:ombrel} and the deacon talk for a while in the drifting half-phrases of Duskmere, voices fading in and out like a bad signal. Afterwards {sp:ombrel} says quietly, "They're from my mother's town. They sealed this Gate with their own family on the far side." The deacon sends fuel and a map of the safe lanes, and asks {sp:ombrel} to carry their name home.`,
          effects: { fuel: 2, reveal: 'map' },
        },
      },
    ],
  },

  {
    id: 'unmade.quiet_house',
    title: 'The Quiet House',
    speaker: { name: 'Keeper Maelis', species: 'choir', faction: 'unmade' },
    text: `A small station hangs in a system whose Gate the Unmade killed long ago. Every wall of it is lined with grey dampening foam, and the sign at its airlock says, in seven languages: HERE IT IS QUIET.

The keeper is an old Choir whose silver eyes have faded to the colour of rainwater. "We're Unmade," she says, "in the sense that we agree with them. We don't bomb anything. We take in Choir who can't bear the Echo any more. There are more every year. It's getting louder out there. Or more desperate."

She looks past you, into your ship. "Anyone aboard who needs a night of silence is welcome. Anyone who needs longer is welcome too."`,
    pool: { factions: ['unmade'], weight: 2, once: true },
    choices: [
      {
        text: '(Choir) Let {sp:choir} have a night of silence.',
        req: { species: 'choir' },
        then: {
          text: `{sp:choir} sleeps for fourteen hours in a grey room with no sound in it at all. When they come back aboard they're steadier than you've ever seen them, and slightly ashamed of it. "I'd forgotten what my own thoughts sound like," they say. "They're very boring. I liked it."`,
          effects: { rep: { unmade: 1 }, codex: 'choir' },
        },
      },
      {
        text: '(Choir) {sp:choir} asks, very quietly, if they can stay.',
        req: { species: 'choir' },
        then: {
          text: `You see it on {sp:choir}'s face before they say it: the first real rest of their life, and the terror of going back. They pack in silence. At the airlock they hug everyone, even the ones they never liked. The keeper loads your hold with everything the House can spare. "We'll look after them," she says. "Out there they'd have burned out by forty. In here they might get old."`,
          effects: { loseCrew: 'choir', rep: { unmade: 2 }, loot: 'mid' },
        },
      },
      {
        text: '(Whisperborn) Bring {sp:whisperborn} inside.',
        req: { species: 'whisperborn' },
        then: {
          text: `The keeper meets {sp:whisperborn} at the airlock and they look at each other a long time. "They tell us to fear your kind," she says. "I never could." In the grey quiet, your Whisperborn sleeps without dreaming for the first time in their life. When they wake, they cry, and say it was the best and loneliest night they've ever had.`,
          effects: { codex: 'whisperborn', rep: { unmade: 1 } },
        },
      },
      {
        text: 'Ask her why it is getting louder.',
        then: {
          text: `"The Order says they're calling for help," the keeper says. "The deacons say they're warning us off. I've listened for seventy years." She taps her temple. "I think both are right. And I think whoever is calling is very, very tired. That's all." She gives you a crate of foam and spare parts, and the most honest answer you've had all voyage.`,
          effects: { loot: 'low', codex: 'unmade' },
        },
      },
      {
        text: 'Thank her and go.',
        then: {
          text: `You thank her and cast off. As the Quiet House falls behind, your comm picks up a single line on its band, repeated every few minutes for whoever is listening: *If it gets too loud, come back. The door is open. It's the only one we keep that way.*`,
        },
      },
    ],
  },

  {
    id: 'unmade.letters_before_silence',
    title: 'Letters Before the Silence',
    text: `A Drift ark has parked itself in a system with no working Gate, and its Assembly has voted, four to one, to join the Long Silence: no Gates, no jumps, no news, ever again. They'll live on what they grow. Their children will never know there was anywhere else.

They are mostly calm about it. Some are radiant. A few, you notice, are not.

The Assembly's speaker asks a favour. "Before we go quiet, people want to send letters out. Last words to family on the Gate worlds. We'll pay in what we won't need any more." She gestures at a cargo bay full of drive spares, navigation charts and fuel, all of it now useless to them.`,
    pool: { factions: ['unmade'], weight: 2, once: true },
    choices: [
      {
        text: 'Carry their letters out.',
        then: {
          text: `The letters come aboard in a single sealed crate, hundreds of them, handwritten on Commune paper that smells of hydroponic mint. The Assembly fills your bay with the things they've decided not to need. As you leave, the ark shuts down its long-range array, and the last thing it sends is a children's choir, small and off-key, singing goodbye.`,
          effects: { fuel: 2, loot: 'mid', rep: { unmade: 1, drift: 1 } },
        },
      },
      {
        text: "Talk to the ones who aren't calm.",
        then: {
          text: `They find you first: a teenage boy and his grandmother, who voted against and lost. "I don't want to live in a jar," the boy says. "I don't want him to," his grandmother says. The Assembly's speaker sees them talking to you, and her face doesn't change at all, which is its own kind of answer.`,
          choices: [
            {
              text: 'Offer them both passage out.',
              then: {
                text: `The Assembly lets them go — nobody can be made to stay, by Commune law — but nobody comes to say goodbye. The boy watches the ark until it's a speck. His grandmother doesn't watch at all. She asks where she can sleep, then where the galley is, and then she takes it over.`,
                effects: { crew: 'sapien', rep: { unmade: -1 } },
              },
            },
            {
              text: 'Tell them the Assembly voted. It is their home.',
              then: {
                text: `The boy's face closes like a door. His grandmother just nods, as if she'd expected nothing else, and steers him back toward the grow-decks with one hand on his shoulder. The Assembly's speaker thanks you, sincerely, for respecting the vote. It doesn't feel like respect. It feels like leaving.`,
                effects: { rep: { unmade: 1, drift: 1 } },
              },
            },
          ],
        },
      },
      {
        text: '(Loam) {sp:loam} offers to help seed their grow-decks.',
        req: { species: 'loam' },
        then: {
          text: `{sp:loam} spends a day on the ark's grow-decks, sinking threads into tired soil and coaxing it back. When they return they say the soil remembers a planet the ark left four centuries ago. "They'll be fine," they say. "Silence is good for roots." The Assembly fills your bay with seed-stock and fuel, and carves {sp:loam}'s name on the founders' wall, as a joke that isn't a joke.`,
          effects: { fuel: 2, loot: 'mid', rep: { drift: 1 } },
        },
      },
      {
        text: '(Choir) Ask {sp:choir} how the Echo sounds here.',
        req: { species: 'choir' },
        then: {
          text: `"Quiet," {sp:choir} says. "It's quieter where the Gates are dead. Not empty. Just not straining." The Assembly's speaker hears this and nods slowly, like someone hearing words for a thing she's known a long time. She gives your Choir a sprig of mint from the grow-decks, as if they were a pilgrim, and pays you for nothing at all.`,
          effects: { fuel: 1, codex: 'unmade' },
        },
      },
    ],
  },

  {
    id: 'unmade.the_speakers_voice',
    title: 'Who Is the Hollow Speaker?',
    text: `Two Unmade cells are arguing on an open band, which they never do. It has been going on for six hours. Somebody has stopped caring who hears.

The argument is about the Hollow Speaker. One cell says the Speaker is a fraud, a Ninth Bureau plant to keep the Unmade pointed at shrines and away from the real enemy. The other says the Speaker is the voice of the Vyrnari, returned. Both play the same recording over and over as evidence: three minutes of a sermon in a woman's voice, worn and patient, speaking about doors.

You could record it. Everyone wants to know who the Hollow Speaker is. Some people would pay.`,
    pool: { factions: ['unmade'], weight: 1, minSector: 4, once: true },
    choices: [
      {
        text: 'Record it and sell it to the Choral Order.',
        then: {
          text: `A Chorus House factor buys the recording for more than you asked and much less than she'd have paid. She listens to the first thirty seconds in front of you and goes pale. "That cadence," she says. "Nobody has taught it that way in thirty years." She won't say any more, and pays you extra to stop asking.`,
          effects: { loot: 'mid', rep: { choral: 1, unmade: -1 } },
        },
      },
      {
        text: '(Choir) Ask {sp:choir} to listen closely.',
        req: { species: 'choir' },
        then: {
          text: `{sp:choir} listens three times with their eyes shut. "She was Order," they say. "High Order. That's old seminary phrasing — the way they taught it aboard the *Hymnal*, a long time ago." A pause. "And something under the voice is too smooth. Like it was copied, very carefully, from someone who used to be there." They look troubled. "Like she went somewhere, and came back."`,
          effects: { codex: 'unmade' },
        },
      },
      {
        text: '(Hollow) Let {sp:hollow} analyse the recording.',
        req: { species: 'hollow' },
        then: {
          text: `{sp:hollow} plays the recording at a hundred times speed, then at a hundredth. "No breath noise," they say finally. "None at all. She pauses where breaths would go, out of habit, but there's nothing there." They're quiet a moment. "I did that too, for the first year after I left. You keep breathing for an audience."`,
          effects: { codex: 'hollow' },
        },
      },
      {
        text: 'Stay out of it.',
        then: {
          text: `You leave them to it. Behind you the argument goes on, voices rising and falling, the same three minutes of sermon looping underneath like a heartbeat. *A door is not a wall,* the woman says, again and again. *A door is a promise someone made to hold it.*`,
        },
      },
    ],
  },

  // ───────────────────────────── distress ─────────────────────────────
  {
    id: 'unmade.after_the_sealing',
    title: 'After the Sealing',
    text: `The distress call is on an Unmade band, which is unusual. The Unmade don't call for help. They consider it a kind of cowardice.

The ship is a scarred cutter drifting beside a Gate that died very recently; its ring is still cooling. Its crew sealed the Gate from close range. Something came back out through the ring before it closed — not much, a little light, the wrong colour — and now half the crew lie very still in their bunks, eyes open, breathing, not answering.

"Anyone," says the captain, a Cindral whose embers have dimmed to grey. "Anyone at all. Even you. I don't know what's wrong with them. They're smiling."`,
    pool: { factions: ['unmade'], kind: 'distress', weight: 2 },
    choices: [
      {
        text: '(Medbay) Bring the stricken crew into your medbay.',
        req: { system: 'medbay' },
        random: [
          {
            weight: 2,
            text: `Your medbay can find nothing wrong with them. Hearts fine; brains fine. They simply don't answer. Then, one by one over six hours, they blink and come back, confused, hungry, and very quiet about where they've been. The captain doesn't thank you; the Unmade don't. She gives you their spare stores, and her name, which they never give.`,
            effects: { rep: { unmade: 2 }, loot: 'mid' },
          },
          {
            weight: 1,
            text: `Two of them come back. One doesn't: he simply stops breathing, peacefully, still smiling, while your medbay sings alarms over him. The captain sits with his body until it's cold. Then she asks if one of her crew can travel with you. "She can't stay where it happened," she says.`,
            effects: { crew: 'cindral', rep: { unmade: 1 } },
          },
        ],
      },
      {
        text: 'Tow them clear of the Gate.',
        req: { fuel: 2 },
        then: {
          text: `You tow the cutter well clear of the cooling ring. It seems to help, though nobody can say why. By the time you drop the line, two of the silent crew have begun to weep, which the captain counts as an improvement. She sends what they can spare, and a warning: "Don't sit near dying Gates. They're not empty when they die."`,
          effects: { fuel: -1, rep: { unmade: 1 }, loot: 'low' },
        },
      },
      {
        text: '(Whisperborn) {sp:whisperborn} wants to see them.',
        req: { species: 'whisperborn' },
        then: {
          text: `{sp:whisperborn} walks into the cutter's bunkroom and sits down among the smiling crew as if visiting old friends. They hold one woman's hand for a long time. When they come back, they say only, "They're not hurt. They're homesick. For somewhere they've never been." The captain stares at your Whisperborn — the thing her faith says to kill — and doesn't.`,
          effects: { rep: { unmade: 1 }, codex: 'whisperborn', loot: 'low' },
        },
      },
      {
        text: "Strip the cutter for parts. They'd do the same.",
        then: {
          text: `You wait. It doesn't take long; their life support was failing anyway. When the last of the crew stop answering, you go aboard and take what's useful. The silent ones are still smiling. You try not to look at their faces. You fail. Somebody, somewhere, logs your transponder near the wreck.`,
          effects: { loot: 'mid', rep: { unmade: -2 } },
        },
      },
      {
        text: 'Leave them.',
        then: {
          text: `You turn away. The captain doesn't call again; the Unmade only ask once. On long-range scan you watch the cutter drift slowly back toward the cooling ring, as though something were pulling it home.`,
        },
      },
    ],
  },

  // ───────────────────────────── hostile ─────────────────────────────
  {
    id: 'unmade.last_hour_of_a_shrine',
    title: 'The Last Hour of a Shrine',
    text: `A Choral shrine sits on a tidally locked rock, its bell-dome lit for evening prayer. Above it, an Unmade bomber holds position, its scarred hull dull as old bone, bomb-bay open.

"The shrine dies in one hour," its captain broadcasts on every band, calm and courteous. "We do not kill pilgrims. We give them an hour. They are using it to pray, which is their right, and also very foolish."

On the surface, forty-odd pilgrims have linked arms around the bell. A child is among them. The countdown is running on the open channel. The bomber's captain sounds tired.`,
    pool: { factions: ['unmade'], weight: 3, hostile: true },
    choices: [
      {
        text: 'Engage the bomber.',
        then: {
          text: `You come in hot. The bomber's captain sighs audibly on the open channel. "Then it will be you instead of the bell," he says, "and the bell will still be next."`,
          fight: { template: 'bomber', strength: 0, surrender: true },
          win: {
            text: `The bomber comes apart above the dome and burns all the way down, a long scar across the evening. The pilgrims ring the bell for you: a cracked, heavy sound that carries for kilometres in the thin air. They send up what little they have, and their thanks, which is more.`,
            effects: { rep: { choral: 2, unmade: -2 }, loot: 'mid' },
          },
          surrender: {
            text: `The captain offers to withdraw. "The shrine will be here next year," he says. "So will we." You take his spare stores and his word, which, to your surprise, you believe.`,
            effects: { rep: { choral: 1, unmade: -1 }, loot: 'mid' },
          },
        },
      },
      {
        text: 'Negotiate: let us evacuate the pilgrims first.',
        random: [
          {
            weight: 2,
            text: `"Done," says the captain at once, sounding almost grateful. You ferry them up in three trips; the child holds your hand the whole way. Then you watch the bell-dome go up in silent white. On the open channel, very quietly, your crew hear the Unmade captain weeping. The pilgrims don't thank you. They only look at you.`,
            effects: { rep: { unmade: 1 }, loot: 'low' },
          },
          {
            weight: 1,
            text: `The pilgrims refuse to go. They link arms tighter, and the oldest calls up that she'll leave when the bell does. The countdown keeps running. The bomber captain says "I'm sorry," and you believe him, and you realise you'll have to stop him after all.`,
            fight: { template: 'bomber', strength: 0, surrender: true },
            win: {
              text: `The bomber falls in pieces beyond the horizon. The pilgrims never stopped praying; they don't stop now. Afterwards the oldest of them radios up to say that the bell was cast nine thousand years ago and has never once been rung for a stranger. Tonight it is.`,
              effects: { rep: { choral: 2, unmade: -2 }, loot: 'mid' },
            },
            surrender: {
              text: `The captain yields. He asks you to tell the old woman that he's sorry. You do. She says she'll pray for him, and seems to mean it, which you suspect he'll find worse than anything you could have done.`,
              effects: { rep: { choral: 1, unmade: -1 }, loot: 'mid' },
            },
          },
        ],
      },
      {
        text: '(Teleporter) Beam the pilgrims off the rock yourself.',
        req: { system: 'teleporter' },
        then: {
          text: `Your teleporter cycles until it smokes. Pilgrims appear in your corridors in threes and fours, still praying, some still holding hands with people now on a different deck. The last group arrives carrying the bell's clapper, which an old man has somehow unbolted. The bomber does its work. One of the pilgrims, a Seren, simply stays aboard afterwards, glowing gently in the galley.`,
          effects: { crew: 'seren', rep: { choral: 1 } },
        },
      },
      {
        text: '(Choir) Have {sp:choir} ask the captain what he hears.',
        req: { species: 'choir' },
        then: {
          text: `{sp:choir} asks him, simply, what the Echo sounds like over this shrine. A long silence. "Like a man shouting through a wall," he says at last. "Like it hurts him to be heard." {sp:choir} says, "Yes. And you think if you knock the wall down, he'll stop hurting?" The countdown stops at nineteen minutes. The bomber closes its bay and leaves without another word.`,
          effects: { rep: { choral: 2 }, codex: 'unmade' },
        },
      },
      {
        text: 'Leave. It was never your shrine.',
        then: {
          text: `You jump before the hour is up. The crew don't speak to you much for the rest of the day. Later, scanning the sector, you see the shrine's beacon go dark at exactly the time the captain promised. He was, at least, a man of his word.`,
          effects: { rep: { unmade: 1, choral: -1 } },
        },
      },
    ],
  },

  {
    id: 'unmade.rift_child_hunt',
    title: "The Hunters' Pod",
    text: `A lifepod is tumbling through the debris field, transponder screaming. An Unmade hunter-ship is closing on it, its hull carved with the long vertical scars the cells use to mark a *rift-child* hunt.

The pod's occupant is broadcasting too: a Whisperborn, voice thin and calm. "They're going to cut me open to see if the light comes out," they say, almost conversationally. "It doesn't, by the way. I've checked."

The hunter-ship hails you. "Stand clear. This is not a person. This is a door with a face on it, and we are closing it."

You are a little closer to the pod than they are.`,
    pool: { factions: ['unmade'], weight: 2, hostile: true },
    choices: [
      {
        text: 'Race them to the pod.',
        random: [
          {
            weight: 2,
            text: `You get the grapple on the pod a breath before their boarding claws. The hunter-ship doesn't bother with words after that. It comes about with boarding tubes extended like reaching fingers, its crew chanting on the open band.`,
            effects: { crew: 'whisperborn', rep: { unmade: -2, choral: 1 } },
            fight: { template: 'boarder', strength: 0 },
            win: {
              text: `The hunter-ship breaks off, burning. The Whisperborn climbs out of the pod, looks around your deck with polite interest, and says, "Oh, I know this room. I saw it last year. Is it all right if I sit there?" It is. They do.`,
              effects: { loot: 'low' },
            },
          },
          {
            weight: 1,
            text: `Their claws hit the pod a second before your grapple. They are already hauling it into their bay when you open fire. Inside the pod, the Whisperborn has stopped broadcasting. Somehow that's worse than screaming would have been.`,
            fight: { template: 'boarder', strength: 0, surrender: true },
            win: {
              text: `You cut the pod free of the burning hunter-ship and drag it aboard. The Whisperborn inside has a black eye and a split lip and is laughing, slightly hysterically. "You came," they say. "I didn't see that. I don't see everything."`,
              effects: { crew: 'whisperborn', rep: { choral: 1, unmade: -2 } },
            },
            surrender: {
              text: `The hunters release the pod and offer terms. You take the pod. You take their spare stores too, because they offered, and because the Whisperborn inside asks you to, in a small vicious voice you won't forget.`,
              effects: { crew: 'whisperborn', loot: 'low', rep: { unmade: -1 } },
            },
          },
        ],
      },
      {
        text: '(Engines) Full burn. Scoop the pod and jump.',
        req: { system: 'engines', systemLevel: 3 },
        then: {
          text: `You throw everything into the engines, scoop the pod on the fly and jump before the hunters have finished their warning. The Whisperborn unbuckles, wobbles across your deck and kisses the nearest bulkhead. "Fast," they say. "I like fast. Fast is hard to see coming."`,
          effects: { crew: 'whisperborn', rep: { unmade: -1 } },
        },
      },
      {
        text: '(Whisperborn) Let {sp:whisperborn} talk to the pod.',
        req: { species: 'whisperborn' },
        then: {
          text: `{sp:whisperborn} puts their mouth to the comm and hums three notes. The pod's occupant hums them back. "Drift left," your Whisperborn says, and the pod fires its last thruster exactly as the hunter's claws close on empty space. You scoop it up in the confusion. The two Whisperborn don't speak when they meet. They just sit together, very close, like people warming their hands at the same fire.`,
          effects: { crew: 'whisperborn', rep: { unmade: -1 } },
        },
      },
      {
        text: '(Whisperborn) Ilvy says she knows that hunter-ship.',
        req: { species: 'whisperborn', flag: 'choral.sheltered_whisperborn' },
        then: {
          text: `"That's the ship that was waiting outside Sel," says {sp:whisperborn}. "The Gathering House never told my pilot. I saw it." She keys the comm before you can stop her and tells the hunter captain how he dies, in detail, with the date. There is a very long silence. Then the hunter-ship breaks off, and you collect the pod in peace.`,
          effects: { crew: 'whisperborn', rep: { unmade: -1 }, codex: 'whisperborn' },
        },
      },
      {
        text: 'Let them have it.',
        then: {
          text: `You hold position and watch the hunter-ship take the pod into its bay. The Whisperborn's transmission keeps going until the bay doors close. The last thing they say is "it's all right, I knew," which is somehow the worst thing anyone has ever said to you. The hunters send their thanks. They mean it.`,
          effects: { rep: { unmade: 2, choral: -2 } },
        },
      },
    ],
  },

  {
    id: 'unmade.ramming_speed',
    title: 'A Hull Like a Prayer',
    text: `The ship coming at you was a passenger liner once. You can still see the observation deck under the scars: long ritual grooves cut into the hull, packed with something that glows dully, like coals.

It isn't firing. It's accelerating, on a straight line drawn through the middle of your ship.

The voice on the channel is young and shaking and very determined. "You jumped the Mereth Gate yesterday," it says. "It died this morning. That's on you. That's on all of you. We're going to make it *mean* something."

Ramming speed in ninety seconds.`,
    pool: { factions: ['unmade'], weight: 2, minSector: 2, hostile: true },
    choices: [
      {
        text: 'Evasive manoeuvres, then shoot back.',
        random: [
          {
            weight: 2,
            text: `You throw the ship sideways and the liner screams past close enough to scrape paint. It comes about in a long, ugly arc, firing now, its whole crew singing on the open channel.`,
            fight: { template: 'cruiser', strength: 0, surrender: true },
            win: {
              text: `The liner breaks up slowly, section by section. In the wreck of the bridge you find the young voice's owner, alive, scarred, bewildered to be alive. You leave her in an escape pod with a beacon. Her pamphlets you leave in the wreck.`,
              effects: { loot: 'mid', rep: { unmade: -1 } },
            },
            surrender: {
              text: `The liner's engines die and the singing stops. "We can't even do this right," the young voice says, and starts to cry. You take the salvage they offer and point them toward the nearest Chorus House, which will take anyone. Even them.`,
              effects: { loot: 'mid' },
            },
          },
          {
            weight: 1,
            text: `Not fast enough. The liner clips your stern with a shriek of metal and spins away, and then it comes about, firing, its crew still singing. Every damage alarm on your bridge joins the chorus.`,
            effects: { hull: -4 },
            fight: { template: 'cruiser', strength: 0, surrender: true },
            win: {
              text: `The liner comes apart around its own scars. Your crew patch the stern in silence. Nobody wants to say what everybody's thinking: that you did jump the Mereth Gate, and that it did die this morning.`,
              effects: { loot: 'mid', rep: { unmade: -1 } },
            },
            surrender: {
              text: `The liner yields, its prow crumpled from the collision. Its young captain asks you, quite seriously, whether you feel anything at all about the Gate. You give her an honest answer and take her salvage, and she seems to find the first more useful.`,
              effects: { loot: 'mid' },
            },
          },
        ],
      },
      {
        text: '(Engines) Let it come, then simply not be there.',
        req: { system: 'engines', systemLevel: 3 },
        then: {
          text: `You hold course until the last second and then you aren't there. The liner overshoots into the dark, its engines too big and too old to turn tight. By the time it comes about you're a long way off, and it doesn't follow. The young voice is still shouting about the Mereth Gate when you jump.`,
        },
      },
      {
        text: '(Ward) Brace on the ward and let it hit.',
        req: { system: 'ward' },
        then: {
          text: `The liner hits your ward like a fist into a pillow, and keeps going for a metre, and then stops, its prow folding up like paper. You feel it through the deck plates but the hull holds. The liner drifts away crippled, still singing, until the singing turns into coughing. You salvage what falls off it.`,
          effects: { hull: -1, loot: 'mid', rep: { unmade: -1 } },
        },
      },
      {
        text: '(Cindral) Let {sp:cindral} talk to them.',
        req: { species: 'cindral' },
        then: {
          text: `{sp:cindral} opens the channel and says something in the ember-tongue of Ashkarra, then, in plain speech: "I carved the same scars once. On my own shell. They don't make it mean anything. They just itch." The liner's acceleration falters. Then it stops. After a while the young voice asks, very small, what they're supposed to do now. {sp:cindral} tells them.`,
          effects: { rep: { unmade: 1 }, loot: 'low', codex: 'cindral' },
        },
      },
    ],
  },

  {
    id: 'unmade.charges_on_the_relay',
    title: 'Charges on the Relay',
    text: `The Gate here still works, barely. Its relay buoy, the old Vyrnari beacon that keeps the ring in tune, is crawling with figures in scarred pressure suits. They are fixing charges to it with great care.

A refugee convoy is queued at the ring: eleven ships, half of them overloaded, waiting their turn through a Gate that cycles once every forty minutes.

The saboteur in charge hails you on a suit channel. She's out of breath. "Ten minutes," she says. "After that nothing goes through here ever again. Those ships can go the long way. It's the long way or the Outerlight, eventually, for everyone. We're just choosing for them."`,
    pool: { factions: ['unmade'], weight: 2, hostile: true },
    choices: [
      {
        text: 'Stop them. Fire on the work-skiff.',
        then: {
          text: `You open fire on the saboteurs' skiff, and the Unmade cutter hiding in the buoy's shadow comes out to meet you. On the suit channel the saboteur keeps working, faster now, breathing ragged, as if the charges might still beat you.`,
          fight: { template: 'fighter', strength: 0, surrender: true },
          win: {
            text: `The charges stay unarmed. The convoy goes through, one ship every forty minutes, the last eight hours later. Each flashes its running lights at you as it enters the ring. The Verge station on the far side will charge them a toll. That isn't your problem. Today.`,
            effects: { rep: { unmade: -2, verge: 1 }, loot: 'mid' },
          },
          surrender: {
            text: `The cutter yields and the suited figures abandon the buoy, leaving their charges behind like a confession. The saboteur's last words on the channel are, "Fine. Watch it die slowly instead." You take what the cutter offers. The convoy starts through.`,
            effects: { rep: { unmade: -1 }, loot: 'mid' },
          },
        },
      },
      {
        text: '(Hacking) Spike the detonators from here.',
        req: { system: 'hacking' },
        then: {
          text: `Your hacking spike slides into the charges' trigger mesh and turns every detonator into an expensive paperweight. The saboteur notices when her countdown stops. She doesn't swear. She just floats there a while, one hand on the buoy. "The next one," she says, "you won't be here for." Then she and her crew go home. The convoy sends you a share of their fuel.`,
          effects: { rep: { unmade: -1 }, fuel: 1, loot: 'low' },
        },
      },
      {
        text: '(Yssari) Ask {sp:yssari} what they hear in her voice.',
        req: { species: 'yssari' },
        then: {
          text: `"She's terrified," says {sp:yssari}. "Not of us. Of being right." You ask the saboteur, gently, what happens to the convoy if she's wrong. A long silence on the suit channel. Then she unclips the first charge herself, and the second, and asks whether your ship has room for one more. It does.`,
          effects: { crew: { species: 'sapien', name: 'Maud Ennick' }, rep: { unmade: -1 } },
        },
      },
      {
        text: "It's their Gate to kill. Let it happen.",
        then: {
          text: `You watch. The charges bloom soft and silent and the relay buoy tumbles away, dark. The ring flickers, dims, and goes still mid-cycle, with three convoy ships still queued. They turn, slowly, for the long way. On the Echo bands, for a moment, there's a sound like someone setting down a very heavy door.`,
          effects: { rep: { unmade: 2, verge: -1 } },
        },
      },
    ],
  },

  {
    id: 'unmade.oathbreaker',
    title: 'Oathbreaker',
    speaker: { name: 'Deacon Sorrow-of-Duskmere', species: 'ombrel', faction: 'unmade' },
    text: `An Unmade cutter drops out of FTL directly ahead and hails before its drive has cooled.

"You swore," says the voice. It's the deacon's, or one very like it. "At the dead ring. You put your hand on the lectern and said the words. Then you went through a Gate. We felt it."

A pause. "We don't blame you for fearing the long way. We blame you for lying to us."

The cutter's weapons are not powered. Not yet. "There is penance," the deacon says. "Or there is the other thing."`,
    pool: { factions: ['unmade'], weight: 4, once: true, hostile: true, req: { flag: 'unmade.swore_oath' } },
    choices: [
      {
        text: 'Accept penance.',
        req: { fuel: 4 },
        then: {
          text: `The penance is fuel: everything above what you need for two jumps, vented into the void while they watch. It is a strange, wasteful, oddly solemn thing to see. "Now you have a reason to go slowly," the deacon says. "That's all we ever wanted from anyone."`,
          effects: { fuel: -3, rep: { unmade: 1 }, unflag: 'unmade.swore_oath' },
        },
      },
      {
        text: 'We needed the Gate. Fight, if you must.',
        then: {
          text: `"We must," the deacon agrees, sorrowfully. Their half-phased hands move over the cutter's controls without quite touching them, and the weapons wake one by one. "We'll remember that you chose this," they say. "We remember everything. It's the only gift we have left."`,
          effects: { rep: { unmade: -2 }, unflag: 'unmade.swore_oath' },
          fight: { template: 'fighter', strength: 1, surrender: true },
          win: {
            text: `The cutter breaks apart. In the wreckage you find the deacon's lectern, scarred and intact, with your handprint still faintly visible in the soot where you swore. Nobody aboard wants to keep it. Nobody wants to throw it out, either.`,
            effects: { loot: 'mid' },
          },
          surrender: {
            text: `The deacon yields without bitterness. "We'll remember both," they say. "The oath and this." They send over their stores and turn for home, and you realise that being remembered by the Unmade is not the same thing as being forgiven.`,
            effects: { loot: 'mid' },
          },
        },
      },
      {
        text: '(Choir) Have {sp:choir} tell them how the Gate sounded as you passed.',
        req: { species: 'choir' },
        then: {
          text: `{sp:choir} tells them the truth: that the Gate groaned as you crossed it, like an old beam taking weight, and that they've dreamed about it since. The deacon listens to all of it. "Then you know," they say. "Then you'll carry it. That's penance enough." The cutter turns away. Your Choir doesn't sleep well for a while.`,
          effects: { rep: { unmade: 1 }, unflag: 'unmade.swore_oath' },
        },
      },
      {
        text: '(Cloaking) Veil the ship mid-sentence.',
        req: { system: 'cloaking' },
        then: {
          text: `You veil. The deacon keeps talking for a while to the place where you used to be, patiently, the way you'd talk to someone who had stepped out of the room. Then the cutter turns and begins to search. It will be searching for a long time. You suspect it won't be the last one.`,
        },
      },
    ],
  },

  {
    id: 'unmade.offerings_to_the_watcher',
    title: 'Offerings to the Watcher',
    text: `An Unmade cell has found a Warden.

It hangs in the dark beyond a dead Gate, a vast pale shape of stone and light, dormant or nearly. The cell's three scarred ships have arranged themselves around it in a careful triangle and are broadcasting hymns at it. Their deacon has already gone across in a suit. You can see her, a speck on the Warden's hull, laying something down: a bundle of broken Choral relics, in offering.

"It knows us," the deacon says on the open band, voice ecstatic. "It knows we are doing its work."

The Warden's light is getting brighter.`,
    pool: { factions: ['unmade'], weight: 1, minSector: 5, once: true, hostile: true },
    choices: [
      {
        text: 'Warn them off. Loudly.',
        random: [
          {
            text: `They don't listen. They don't need to. The Warden opens like an eye, and the light that comes out of it takes the deacon and the nearest cell-ship in the same instant. Then it turns toward everyone else.`,
            fight: { faction: 'wardens', template: 'auto', strength: 0 },
            win: {
              text: `The Warden breaks into slow, glowing shards that drift through the wreck of the triangle. The two surviving cell-ships hail you with a single question, over and over: *Why did it do that? We were doing its work.* You don't have an answer. You take what salvage you can and leave them asking.`,
              effects: { loot: 'high' },
            },
          },
          {
            text: `The deacon looks up at your ship, then down at the Warden's waking light, and something in her faith breaks just enough. She kicks off the hull. The cell-ships scatter, scooping her up on the run, and the Warden wakes to an empty sky. It hangs there a long time, deciding. Then it dims. The cell sends you one word: *Why?*`,
            effects: { rep: { unmade: 1 } },
          },
        ],
      },
      {
        text: 'Get out before it wakes.',
        then: {
          text: `You jump while the Warden is still deciding. The last thing on your sensors is the light swelling to fill the triangle of ships, and the hymns going on and on, and then not. The Unmade will call them martyrs. The Choral Order will call them fools. Neither will be entirely wrong.`,
        },
      },
      {
        text: '(Graven) {sp:graven} has gone very still.',
        req: { species: 'graven' },
        then: {
          text: `{sp:graven}'s visor flickers in a pattern you've never seen. It walks to the comm, unbidden, and emits a burst of tones like a bell rung backwards. The Warden stops brightening. It holds, wavering, as if listening. "It asked what we were," {sp:graven} says. "I told it we were nothing. Nothing that drinks." The Warden dims. On its hull, the deacon is weeping.`,
          effects: { codex: 'wardens', rep: { unmade: 1 } },
        },
      },
    ],
  },
];

export default events;
