import type { EventDef } from '../../types';

// The Choral Order. Pacifist listeners with hospitals, shrines and a great
// deal of faith — and a hard-line wing that has started carrying guns. Choir
// and Whisperborn crew hear what the Order hears; Halene are treated like
// relatives of the Builders. The Echo is real here, and it sounds tired.

const events: EventDef[] = [
  // ───────────────────────────── peaceful ─────────────────────────────
  {
    id: 'choral.wayside_shrine',
    title: 'Wayside Shrine',
    speaker: { name: 'Cantor Hesper Lune', species: 'halene', faction: 'choral' },
    text: `A Chorus House wayside shrine hangs off a moonlet the size of a cathedral: one dome, one listening dish, one bell nobody has rung in a century. The dish is pointed at nothing in particular.

The cantor who keeps it, an old Halene with frost-white fingers, hails before you've finished braking. "You're welcome to the quiet," she says. "Such as it is. The Echo's been restless this month. We have tea, a patch-bay, and a listening chair, if anyone aboard can use one. We ask nothing. People give anyway. It's very awkward."

Behind her, a pilgrim's laundry is drying on the bell rope.`,
    pool: { factions: ['choral'], weight: 3 },
    choices: [
      {
        text: 'Use the patch-bay and leave a donation.',
        req: { scrap: 10 },
        then: {
          text: `Two novices with welding torches and terrible singing voices patch your outer plating while you drink something that tastes of smoked flowers. The cantor takes the scrap without counting it and drops it in a box marked HOSPITAL in six languages. "It goes further than you'd think," she says. "Most things do, out here."`,
          effects: { scrap: -10, hull: 4, rep: { choral: 1 } },
        },
      },
      {
        text: '(Choir) Let {sp:choir} take the listening chair.',
        req: { species: 'choir' },
        random: [
          {
            weight: 2,
            text: `{sp:choir} sits for an hour with the dish humming over their head. When they come back, their silver pupils are wide and steady. "It isn't words," they say. "It's like hearing someone breathe in the next room. Breathing carefully. Like it hurts." The cantor writes that down, word for word, and gives you her charts in thanks.`,
            effects: { reveal: 'map', codex: 'choral', rep: { choral: 1 } },
          },
          {
            weight: 1,
            text: `{sp:choir} lasts eleven minutes before the cantor hauls them out of the chair by the collar. They're shaking, and their nose is bleeding. "Too loud today," the cantor says, pressing a cloth into their hand. "My fault. I should have tried the chair myself." She sends you off with a crate of hospital supplies and a blessing that sounds a lot like an apology.`,
            effects: { loot: 'low' },
          },
        ],
      },
      {
        text: '(Whisperborn) {sp:whisperborn} is staring at the bell.',
        req: { species: 'whisperborn' },
        then: {
          text: `{sp:whisperborn} drifts to the airlock and stops, one hand on the frame. "Somebody rings it," they say. "Not yet. Later. A long time later, when there's no one here." The cantor goes very quiet, then very kind, and gives your Whisperborn a bell-shaped token from the altar. "Then it's yours to carry until then," she says. Nobody aboard knows what that means. Everybody pretends to.`,
          effects: { augment: 'echo_charm', rep: { choral: 1 } },
        },
      },
      {
        text: "Hand over Thread Seventeen's sealed query.",
        req: { flag: 'lattice.carried_query', notFlag: 'choral.query_delivered' },
        then: {
          text: `The cantor turns the Lattice data-shell over in her hands like a stone with a fossil in it. "A machine asking a shrine a question," she says. "First time for everything." She plugs it into the dish. For a moment the bell rope stops swaying. Then she pulls the shell out, seals a reply inside it, and will not tell you what she heard, or what she said.`,
          effects: { flag: 'choral.query_delivered', rep: { choral: 1, lattice: 1 }, loot: 'mid' },
        },
      },
      {
        text: 'Thank her and move on.',
        then: {
          text: `You thank her and keep your distance. She waves you off with the smile of someone who has seen ships do much worse things than leave. The bell does not ring. The laundry, presumably, eventually dries.`,
        },
      },
    ],
  },

  {
    id: 'choral.anselm_sermon',
    title: "The First-Speaker's Hour",
    text: `Every Choral relay in the sector is carrying the same broadcast: First-Speaker Anselm Vauré, recorded aboard the cathedral-ship *Hymnal*, preaching the Seven Shrines.

He is very good. His voice is warm, unhurried, entirely without doubt. *The Vyrnari are calling. We have only to answer in the right order, at the right places, with the right voices.* Pilgrim skiffs have gathered at the relay to hear it together, hulls touching like shoulders.

One skiff is broadcasting something else on a narrow band: an old cantor, reading aloud the names of pilgrims who went into Warden space looking for the Shrines and never came back. It is a long list. She has been reading for six hours.`,
    pool: { factions: ['choral'], weight: 2, once: true },
    choices: [
      {
        text: 'Listen with the pilgrims, and leave an offering.',
        req: { scrap: 15 },
        then: {
          text: `You drift in among the skiffs and let the sermon fill the ship. It is hard not to be moved; he believes it so completely that belief starts to feel like a place you could live. When it ends, a pilgrim ship passes you a basket of supplies on a tether, as if you'd done something. Perhaps you have.`,
          effects: { scrap: -15, rep: { choral: 2 }, loot: 'low' },
        },
      },
      {
        text: 'Hail the old cantor reading the names.',
        then: {
          text: `"I'm not against him," she says, barely pausing between names. "I sat in his classes. He's a good man, and he has never once been wrong in his life, and that's the trouble." She sends you her charts: every place a Shrine-seeker died, marked in red. It is, incidentally, an excellent map of where the Wardens are awake. The relay's moderators log your hail.`,
          effects: { reveal: 'map', rep: { choral: -1 } },
        },
      },
      {
        text: '(Choir) Ask {sp:choir} to listen under the sermon.',
        req: { species: 'choir' },
        then: {
          text: `{sp:choir} closes their eyes and tunes past Anselm's voice to the carrier wave, where the Echo always bleeds through on Choral bands. They listen a long time. "He says they're calling," they say at last. "They are. But he makes it sound like a summons. It sounds more like someone very tired, asking for the door to be held." They don't want to talk about it after that.`,
          effects: { codex: 'choral' },
        },
      },
      {
        text: '(Yssari) Have {sp:yssari} read the sermon for false notes.',
        req: { species: 'yssari' },
        then: {
          text: `{sp:yssari} spent years in Consilium courts, listening to testimony. Their skin flickers through three slow colours. "No dissonance in him at all. Every word, he means." A fourth colour, uneasy. "There is a cut in the recording, though. Two seconds, between *voices* and *answer*. Something was said there, and taken out. He didn't do the cutting. I don't think he knows."`,
          effects: { codex: 'choral' },
        },
      },
      {
        text: "Keep flying. Sermons don't patch hulls.",
        then: {
          text: `You leave the relay behind with the sermon still playing on every band. It follows you for three light-minutes, warm and certain. Then it is only static, and then the static has something in it too, and then you switch the comm off.`,
        },
      },
    ],
  },

  {
    id: 'choral.pilgrim_escort',
    title: 'Pilgrims Without Escort',
    speaker: { name: 'Elder Osk Tahrenne', species: 'drevant', faction: 'choral' },
    text: `A string of nine pilgrim skiffs, roped together hull to hull like beads, is crawling toward a shrine two jumps out. Their chartered escort took the fee and left at the last beacon, when the Unmade were sighted.

The pilgrims' elder, a Drevant with a heat-mask painted gold, asks without much hope. "We can pay a little. We can pray a lot. The shrine is the Listening Steps at Arrevan; it has stood nine thousand years. I would like to see it before somebody does something to it."

Their hulls are thin. Their engines are worse. If the Unmade come, they will not get away.`,
    pool: { factions: ['choral'], weight: 2, maxSector: 6 },
    choices: [
      {
        text: 'Escort them. Slowly.',
        random: [
          {
            weight: 2,
            text: `Two jumps at pilgrim speed. Nothing finds you but a dust squall and the elder's choir, who sing the whole way in a key that makes the hull tick. At the Listening Steps they press offerings on you until you have to refuse them physically.`,
            effects: { fuel: -1, rep: { choral: 2 }, loot: 'mid' },
          },
          {
            weight: 1,
            text: `Halfway there, an Unmade bomber drops out of FTL directly ahead, its scarred hull glowing dully. It doesn't hail. It doesn't need to: it is lining up on the skiffs, not on you.`,
            fight: { faction: 'unmade', template: 'bomber', strength: 0 },
            win: {
              text: `The bomber dies in silence. The pilgrims finish the journey singing something new, which the elder says they will be singing about you for years, which is somehow worse than the bomber. At the Steps they empty their offering box into your hold.`,
              effects: { rep: { choral: 2, unmade: -1 }, loot: 'mid' },
            },
          },
        ],
      },
      {
        text: '(Echo Lens) Use the listening array to scout the route.',
        req: { system: 'echolens' },
        then: {
          text: `Your Echo Lens picks it out three beacons ahead: a cold hull waiting in the dark beside the pilgrim lane, the Echo bending around it like water around a stone. You take the skiffs the long way round. The elder doesn't ask how you knew. He just bows, three hands folded, and pays you in prayer-cord and scrap.`,
          effects: { fuel: -1, rep: { choral: 2 }, loot: 'low' },
        },
      },
      {
        text: '(Decoy drone) Fly ghost-hulls around the string to spook ambushers.',
        req: { droneKind: 'decoy' },
        then: {
          text: `Your decoy projects three more warships around the pilgrim string, bristling and entirely imaginary. Nobody ambushes a fleet. The pilgrims, who cannot tell the difference, are deeply impressed by the size of your navy, and you see no reason to correct them.`,
          effects: { droneParts: -1, rep: { choral: 2 }, loot: 'low' },
        },
      },
      {
        text: 'Give them fuel and wish them luck.',
        req: { fuel: 3 },
        then: {
          text: `You pass two cells of fuel down the tether and watch them go, nine fragile hulls threading into the dark. The elder sends a short blessing that sounds as if it were written for exactly this kind of goodbye. You never learn whether they arrived. You decide to believe they did.`,
          effects: { fuel: -2, rep: { choral: 1 } },
        },
      },
      {
        text: "We can't take on passengers.",
        then: {
          text: `The elder nods. "No one can, lately," he says, without bitterness, and the skiff-string turns its blunt noses back toward the lane. You watch them crawl away until they are a single bright bead, and then you lose them against the stars.`,
        },
      },
    ],
  },

  {
    id: 'choral.sung_gate',
    title: 'The Singer in the Gate',
    speaker: { name: 'Tobiah Wren', species: 'sapien', faction: 'choral' },
    text: `There is a Helix Gate here that should be dead. Its neighbours went dark years ago. This one still turns, slowly, its ring lit soft gold, and under its hum there is a voice.

A maintenance station hangs beside it, kept by one tired man. "My sister re-sang it," he says. "Twenty-two years ago. The Order gave her the rite and a blessing. She went into the ring to sing it back, and the Gate woke up, and she didn't come out." He looks at the ring. "She didn't leave, either. You can hear her, if you listen. She was louder, the first year."

The Gate is open. It goes somewhere you need to go.`,
    pool: { factions: ['choral'], weight: 1, minSector: 4, once: true },
    choices: [
      {
        text: 'Take the Gate. Thank her as you pass.',
        then: {
          text: `You pass through the ring and for one long moment the voice is all around the ship, close and warm: a woman singing a single phrase over and over, as if afraid she'll forget it. Then you're through. Your navigator says you came out further along than the charts allow, with fuel to spare. Nobody argues.`,
          effects: { fuel: 2, rep: { choral: 1 } },
        },
      },
      {
        text: '(Choir) Let {sp:choir} sing back to her.',
        req: { species: 'choir' },
        then: {
          text: `{sp:choir} stands at the station viewport and answers her phrase with the next line of the hymn. The voice in the Gate stops. Then it sings the line back, and again, and then, very faintly, asks a question in a language {sp:choir} only half knows. "She wants to know how long it's been," they say. They tell her. They don't tell you her answer. Her brother presses her rite-book into your hands and goes to sit alone.`,
          effects: { codex: 'choral', loot: 'mid' },
        },
      },
      {
        text: '(Whisperborn) {sp:whisperborn} is already at the airlock.',
        req: { species: 'whisperborn' },
        then: {
          text: `{sp:whisperborn} presses both palms to the airlock glass and says, conversationally, "She isn't alone in there." The brother turns very slowly. "There are so many of them," your Whisperborn goes on, smiling, unafraid. "All holding hands. She's the newest. She's the only one who still remembers a face." They won't say anything else for the rest of the day.`,
          effects: { codex: 'whisperborn' },
        },
      },
      {
        text: 'Ask what the Order promised him.',
        then: {
          text: `"That it was an honour," he says. "That the Gate would hold, and when the rite was finished she'd come home and they'd make her a saint." He gestures at the dead Gates on his sensors, one after another. "Twenty-two years. I keep the coffee warm." He gives you a supply crate because he has too many, now, and nobody else stops.`,
          effects: { loot: 'low' },
        },
      },
    ],
  },

  {
    id: 'choral.chorus_market',
    title: 'Chorus House Market',
    speaker: { name: 'Quartermaster Ide Saval', species: 'choir', faction: 'choral' },
    text: `A Chorus House station turns slowly at the edge of the system, its outer ring given over to a market on rest-days. Today is a rest-day. Pilgrims barter prayer-cords for ration bars; a Halene novice sells hymn-books in nine languages; a Graven automaton older than the station sweeps the same corridor it has swept for two hundred years and sometimes, without being asked, fixes things.

The quartermaster is a cheerful Choir with one silver eye and one artificial one. "Everything's for sale except the bell," she says. "And the Graven. He isn't ours. He came with the building."`,
    pool: { factions: ['choral'], weight: 2 },
    choices: [
      {
        text: 'Browse the market.',
        then: {
          text: `The quartermaster walks you through the stalls herself, pointing out which charms actually work and which are merely pretty. "Both kinds sell," she says. "Faith is a broad market." The Graven sweeps past you twice and straightens a crooked sign on the way.`,
          store: true,
        },
      },
      {
        text: "Ask for the pilgrims' price. The Order knows your name.",
        req: { repMin: { choral: 4 } },
        then: {
          text: `She checks your ship against the Order's ledger and her silver eye widens. "Oh, you're *that* ship," she says, and drags a dusty crate out from under the counter. Inside, wrapped in old vestments, is a Choral resonance cannon that has been waiting for the right captain. "Don't argue. It's been blessed. It would be rude."`,
          effects: { weapon: 'chorale_pulse' },
          store: true,
        },
      },
      {
        text: '(Graven) Introduce {sp:graven} to the old automaton.',
        req: { species: 'graven' },
        then: {
          text: `The two Graven stand face to face in the corridor for nine full minutes, visors flickering, saying nothing anyone can hear. Then the station's Graven sets down its broom, opens a wall panel nobody knew was there, and hands {sp:graven} a part. The quartermaster has worked here thirty years. "I didn't know that panel opened," she says faintly.`,
          effects: { loot: 'mid', codex: 'graven' },
          store: true,
        },
      },
      {
        text: '(Cindral) {sp:cindral} wants to buy a hymn-book.',
        req: { species: 'cindral' },
        then: {
          text: `The Halene novice sees {sp:cindral}'s smouldering shell and freezes; the Unmade crew their ships with Cindral, and every novice knows it. Then she swallows, and sells them the hymn-book anyway, and asks shyly whether embers can sing. {sp:cindral} demonstrates. It sounds like a kettle with opinions. The quartermaster laughs so hard she knocks ten percent off everything.`,
          effects: { rep: { choral: 1 } },
          store: true,
        },
      },
      {
        text: 'Move on.',
        then: {
          text: `You don't stop. As you pull away, the station's bell stays silent, as promised, and the market's lights dim one stall at a time toward evening prayer. Somewhere on the outer ring, you're fairly sure, the Graven is fixing something nobody asked it to.`,
        },
      },
    ],
  },

  // ───────────────────────────── distress ─────────────────────────────
  {
    id: 'choral.whisperborn_courier',
    title: 'A Courier for the Gathering House',
    speaker: { name: 'Ilvy Marr', species: 'whisperborn', faction: 'choral' },
    text: `The distress beacon belongs to a Choral courier with a blown drive and two people aboard: an exhausted pilot, and a Whisperborn woman of perhaps twenty with her wrists bandaged against her own nails.

"We were taking her to the Gathering House at Sel," the pilot says. "They keep the visions. Write them down. Study them. It's safe there. The Unmade can't get in."

The Whisperborn leans into the camera. Her eyes are not quite on you; they rarely are, with her kind. "They write *everything* down," she says. "Every time I see. They're kind about it. They hold your hand while you scream so they can time it." A breath. "Please. I'd rather take my chances with you."`,
    pool: { factions: ['choral'], kind: 'distress', weight: 2, once: true },
    choices: [
      {
        text: 'Take them both to the Gathering House, as the Order asked.',
        then: {
          text: `The Gathering House at Sel is clean and quiet and full of soft-voiced scholars who thank you warmly and take her by the elbow. She doesn't fight. At the door she looks back and says, to nobody, "Third beacon after the red star. Don't stop there." A scholar writes it down. The Order's gratitude reaches your account within the hour.`,
          effects: { rep: { choral: 2 }, loot: 'mid', flag: 'choral.delivered_whisperborn' },
        },
      },
      {
        text: 'She comes with us. The pilot can go where he likes.',
        then: {
          text: `The pilot argues, then pleads, then gives up and takes your spare drive coupling and a course for the nearest Chorus House. Ilvy steps aboard with one small bag and sits down in the corridor with her back against the hull, listening to the engines. "Oh," she says. "It's loud in here. Good loud."`,
          effects: { crew: { species: 'whisperborn', name: 'Ilvy Marr' }, rep: { choral: -1 }, flag: 'choral.sheltered_whisperborn' },
        },
      },
      {
        text: '(Choir) Ask {sp:choir} to sit with her first.',
        req: { species: 'choir' },
        then: {
          text: `{sp:choir} sits with her on the courier's cold deck for an hour. When they come back, they look older. "The House isn't cruel," they say. "It's just very, very interested. She's right that interested isn't the same as safe."`,
          choices: [
            {
              text: 'Then she chooses for herself.',
              then: {
                text: `She chooses you. {sp:choir} helps her pack, and writes a letter to the Gathering House in the Order's formal script, explaining that she was never theirs to collect. The pilot agrees to carry it. Ilvy reads it over his shoulder and laughs for the first time. "That's very rude," she says. "Good."`,
                effects: { crew: { species: 'whisperborn', name: 'Ilvy Marr' }, flag: 'choral.sheltered_whisperborn', codex: 'whisperborn' },
              },
            },
            {
              text: 'Take her to the House, with a promise to check on her.',
              then: {
                text: `{sp:choir} goes with her to the House door and tells the scholars, in the voice novices are taught to fear, that she is to be asked before anything is written down. Every time. The scholars agree, flustered. Ilvy squeezes {sp:choir}'s hand on the threshold. The Order's thanks arrive later, along with a note asking who taught your Choir that voice.`,
                effects: { rep: { choral: 2 }, loot: 'mid', flag: 'choral.delivered_whisperborn' },
              },
            },
          ],
        },
      },
      {
        text: '(Medbay) Treat them both before anyone decides anything.',
        req: { system: 'medbay' },
        then: {
          text: `Your medbay closes her wounds and his drive-burns, and while the machines hum the two of them talk properly for the first time. When they come out, the pilot says, "She can go where she wants. I'll tell the House she was never aboard." She chooses to stay on the courier with him. They send you off with everything spare they own.`,
          effects: { rep: { choral: 1 }, loot: 'mid', codex: 'whisperborn' },
        },
      },
    ],
  },

  // ───────────────────────────── hostile ─────────────────────────────
  {
    id: 'choral.hospital_siege',
    title: 'We Refuse No One',
    speaker: { name: 'Healer Ondraal', species: 'seren', faction: 'choral' },
    text: `A Choral hospital-station: white hull, six docking arms, a sign in every language reading WE REFUSE NO ONE. They meant it. Two days ago they took in an Unmade defector with burns over half his body, and now a scarred Unmade gunship is holding station off the docking ring with its weapons warm.

"They want him back," says the healer, a Seren floating in a column of their own light. "Or they want him quiet. I don't think they've decided which. We don't fight. We told them that. They said that was the point."

The Unmade ship hails you too. "Pass on, traveller. This is a family matter."`,
    pool: { factions: ['choral'], weight: 3, hostile: true },
    choices: [
      {
        text: 'Put your ship between them and the hospital.',
        then: {
          text: `You slide across the docking ring with shields up. For a long moment nobody fires. Then the Unmade captain says, very softly, "Then you are family now too," and their weapons come up.`,
          fight: { faction: 'unmade', template: 'gunship', strength: 0, surrender: true },
          win: {
            text: `The gunship breaks apart in silence; Unmade hulls carry no beacons. The hospital opens its arms to your wounded without being asked, and the healer sends over a crate of salvage the station had been saving for someone who deserved it. "We don't fight," they say. "But we are allowed to be grateful."`,
            effects: { rep: { choral: 2, unmade: -1 }, hull: 3 },
          },
          surrender: {
            text: `The Unmade captain offers terms in a flat voice: they'll leave the defector alone, and leave you their salvage, if you let them go. "He'll be found anyway," the captain says. "Everyone is, in the end. That is rather the point of us."`,
            effects: { rep: { choral: 1 }, loot: 'mid' },
          },
        },
      },
      {
        text: '(Teleporter) Beam the defector aboard and run.',
        req: { system: 'teleporter' },
        random: [
          {
            weight: 2,
            text: `Your teleporter crew snatch him straight out of his hospital bed, sheets and all. He wakes on your deck, burned and furious and then, slowly, crying. "I'll work," he says. "I'll do anything. Just don't take me back to the quiet." The gunship works out what happened ten seconds too late.`,
            effects: { crew: { species: 'sapien', name: 'Halvard Seln' }, rep: { choral: 1, unmade: -2 } },
          },
          {
            weight: 1,
            text: `You get him aboard. The Unmade gunship gets your drive signature. It comes for you before your FTL can spool, its captain reciting something that might be scripture or might be a casualty list.`,
            effects: { crew: { species: 'sapien', name: 'Halvard Seln' }, rep: { unmade: -2 } },
            fight: { faction: 'unmade', template: 'gunship', strength: 0 },
            win: {
              text: `The gunship goes dark. Halvard watches it die through a porthole with his bandaged hands pressed flat against the glass. "I knew him," he says. "The captain. He taught me to read." He doesn't say anything else for a day. The hospital sends their thanks, and their medicines.`,
              effects: { rep: { choral: 1 }, loot: 'low' },
            },
          },
        ],
      },
      {
        text: 'Ask the defector what he wants.',
        then: {
          text: `The healer patches you through to his bed. He's younger than you expected, his ritual scars half hidden under burn gel. "I wanted to stop hearing it," he says. "They promised the quiet would come if we closed enough doors. It didn't. I don't know what I want. I know I don't want anyone else to die for me."`,
          choices: [
            {
              text: 'Then go back to them, before they fire on a hospital.',
              then: {
                text: `He goes. He walks into the Unmade airlock on his own feet, and the gunship leaves without firing a shot. The healer watches it go and says nothing for a long time. "We refuse no one," they say at last. "That includes the ones who refuse to be saved. I hate it."`,
                effects: { rep: { choral: -1, unmade: 1 } },
              },
            },
            {
              text: 'Nobody is dying for anyone today. Shields up.',
              then: {
                text: `You tell the gunship he stays. Its captain sighs, a long tired breath over the open channel. "Everyone always thinks they're the exception," he says, and fires. Behind you, through the hospital's open docking ring, you can see the healer's light gathering the wounded into the innermost ward.`,
                fight: { faction: 'unmade', template: 'gunship', strength: 0, surrender: true },
                win: {
                  text: `The gunship breaks up across the docking ring's lights. The defector asks to see the wreck, and the healer lets him, and he stands at the viewport saying names under his breath. The hospital pays you in medicine and salvage and a promise that your crew will always have a bed here.`,
                  effects: { rep: { choral: 2, unmade: -1 }, loot: 'mid' },
                },
                surrender: {
                  text: `The Unmade captain yields and asks, of all things, whether the boy is in pain. The healer tells him the truth. He's quiet a while, then sends over his ship's spare stores. "For his burns," he says, and leaves.`,
                  effects: { rep: { choral: 1 }, loot: 'mid' },
                },
              },
            },
          ],
        },
      },
      {
        text: "This isn't your fight. Leave.",
        then: {
          text: `You break off and jump. The hospital's last transmission catches you at the edge of the system, quiet and polite: a list of the medicines they have to spare, in case you ever need them. It doesn't mention the gunship. It doesn't have to.`,
          effects: { rep: { choral: -1 } },
        },
      },
    ],
  },

  {
    id: 'choral.the_vigilant',
    title: 'The Vigilant',
    speaker: { name: 'Brother-Captain Idrenne Vosk', species: 'sapien', faction: 'choral' },
    text: `A Choral ship hails you with its gunports open, which Choral ships are not supposed to have. Its hull bears the seven-tone sigil, and under it, freshly stencilled, a word the Order has never used: VIGILANT.

"Routine inspection," says its captain, a broad Sapien woman with a cantor's collar and a sidearm. "The First-Speaker forbids us to take up arms against the Unmade. The First-Speaker is aboard the *Hymnal*, a long way from here, and the Unmade bombed a school in this system last month. So we inspect. Open your holds and your manifest, and we'll bless you on your way."`,
    pool: { factions: ['choral'], weight: 3, hostile: true },
    choices: [
      {
        text: 'Open the holds and let them look.',
        req: { notFlag: 'unmade.took_pamphlet' },
        random: [
          {
            weight: 3,
            text: `Two armed novices walk your corridors, apologising to everyone they pass. They find nothing, because there's nothing to find, and the captain is as good as her word: a blessing over the comm, a packet of navigation hymns, and a warning about where the Unmade were last seen.`,
            effects: { rep: { choral: 1 }, loot: 'low' },
          },
          {
            weight: 1,
            text: `The novices are thorough. Too thorough: they take a bulkhead apart looking for a hidden compartment and find only your wiring. The captain apologises, more or less. "Better a bruised ship than a bombed school," she says. You'd like to see her make that trade with her own ship.`,
            effects: { damageSystem: 'random' },
          },
        ],
      },
      {
        text: 'Open the holds. (The Unmade pamphlet is still in the galley.)',
        req: { flag: 'unmade.took_pamphlet' },
        then: {
          text: `The novice who finds the pamphlet holds it up between two fingers like something dead. *They tell you to listen. They don't tell you what listening costs.* The captain reads the first line aloud, then the second, and then she stops being polite.`,
          effects: { rep: { choral: -1 } },
          fight: { template: 'fighter', strength: 0, surrender: true },
          win: {
            text: `The Vigilant ship goes dark with its sigil still lit. You find the pamphlet afterwards, crumpled on your galley floor where the novice dropped it, and read it again, and wonder which side of this it's on.`,
            effects: { loot: 'mid' },
          },
          surrender: {
            text: `The captain stands down. "A pamphlet isn't a bomb," she admits, through her teeth. "But it's where the bombs start." She transfers a fine's worth of scrap as apology and keeps the pamphlet as evidence.`,
            effects: { loot: 'mid' },
          },
        },
      },
      {
        text: 'Refuse. They have no authority here.',
        then: {
          text: `"No," the captain agrees, "we don't." She sounds almost relieved to have the argument over. "Authority was the First-Speaker's job. This is ours." Her novices take their stations with the stiff, frightened precision of people who learned to fire a gun last month.`,
          effects: { rep: { choral: -1 } },
          fight: { template: 'fighter', strength: 0, surrender: true },
          win: {
            text: `The Vigilant ship goes dark with its sigil still glowing. Somewhere aboard, someone is singing. You take what you can from the debris and report the incident to the nearest Chorus House, which thanks you in a tone suggesting it already knew.`,
            effects: { loot: 'mid' },
          },
          surrender: {
            text: `The captain offers to stand down, "for today," and transfers a fine's worth of scrap. "Report me to the *Hymnal* if you like," she says. "Ask him what he'd have done, with the school still smoking."`,
            effects: { loot: 'mid' },
          },
        },
      },
      {
        text: '(Choir) Have {sp:choir} answer with the Codex response-verse.',
        req: { species: 'choir' },
        then: {
          text: `{sp:choir} keys the comm and sings eight bars of the Codex Inscribed's oldest response, the one novices learn first and forget last. The Vigilant bridge goes quiet. The captain wipes her eyes with the back of her gun hand. "Go on," she says. "Go with the Tones. Pray for us, if you've got any of that left."`,
          effects: { rep: { choral: 1 }, loot: 'low' },
        },
      },
      {
        text: '(Halene) Let {sp:halene} speak to them.',
        req: { species: 'halene' },
        then: {
          text: `The captain's whole posture changes when {sp:halene}'s silver face fills her screen; the Order treats Halene the way some families treat a grandparent's portrait. "Cousin of the Builders," she says, and lowers her eyes. {sp:halene} looks deeply uncomfortable and asks her, as politely as possible, to stop pointing guns at people. She does. For today.`,
          effects: { rep: { choral: 1 } },
        },
      },
    ],
  },

  {
    id: 'choral.one_note',
    title: 'One Note, Held',
    text: `A Choral listening-ship is drifting across the lane with its comm array locked open, broadcasting a single sung tone on every band. It has been holding that note for nineteen hours. The ship's log, which it is also broadcasting, says the cantor began singing when the Echo "got loud", and the rest of the crew joined in to keep him company.

None of them have stopped. When a freighter tried to hail them this morning, the listening-ship turned and fired on it until the hail stopped.

The note is beautiful. It is very slightly off-key. You can feel it in your back teeth.`,
    pool: { factions: ['choral'], weight: 2, hostile: true },
    choices: [
      {
        text: 'Hail them anyway.',
        then: {
          text: `You open the channel. The tone falters for half a breath, and then every voice aboard the listening-ship screams at once, in perfect harmony, and its guns swing toward you.`,
          fight: { template: 'gunship', strength: 0, surrender: true },
          win: {
            text: `When the last of its weapons go quiet, so does the note. Your boarders find the crew collapsed at their stations, alive, hoarse, staring. One grips your sleeve and whispers, "It was so tired. We were helping it hold." You tow the ship to the nearest Chorus House, which pays well for it.`,
            effects: { rep: { choral: 1 } },
          },
          surrender: {
            text: `Somebody aboard manages to stop singing long enough to beg. You take the ship's spare stores as the price of not firing again, and a promise to steer for the nearest hospital. They are still humming as they go.`,
            effects: { loot: 'mid' },
          },
        },
      },
      {
        text: '(Choir) Have {sp:choir} sing the resolving note.',
        req: { species: 'choir' },
        then: {
          text: `{sp:choir} listens for a long minute, then sings the note a half-step down: the one that resolves it, the one every Choir child learns to end a listening. The listening-ship's voices waver. Wobble. Follow. One by one they slide onto the true note, and then, finally, into silence. The cantor's first words in nineteen hours are "thank you". His second are "please don't tell the Order how long it took."`,
          effects: { rep: { choral: 2 }, loot: 'mid' },
        },
      },
      {
        text: '(Ion) Smother their weapons with ion fire and board.',
        req: { weaponFamily: 'ion' },
        then: {
          text: `You keep your volleys blue and non-lethal, drowning their systems in ion until the guns stop tracking. Then you go in. The note never wavers once, not even as their lights begin to flicker and fail.`,
          fight: { template: 'gunship', strength: -1, surrender: true },
          win: {
            text: `Your boarders carry the crew out one by one, still humming, none of them dead. The cantor's hands are clenched so tight around the comm grip it takes two people to open them. The Order's hospital at the next beacon sends thanks and, more usefully, a crate of charge-coils.`,
            effects: { rep: { choral: 2 }, loot: 'mid' },
          },
          surrender: {
            text: `Someone aboard claws free of the song long enough to yield. You leave them with sedatives from your own stores and a course for the nearest hospital, and take their spare parts as payment for the medicine.`,
            effects: { rep: { choral: 1 }, loot: 'low' },
          },
        },
      },
      {
        text: '(Hacking) Spike their broadcast array and break the loop.',
        req: { system: 'hacking' },
        then: {
          text: `Your hacking drone lands on their comm mast and chokes the broadcast. Without the sound of each other, the crew falter; on the leaking internal channel you hear them start asking one another what day it is. The listening-ship powers down its weapons. Someone aboard begins to cry with relief, and then everyone does.`,
          effects: { rep: { choral: 1 }, loot: 'low' },
        },
      },
      {
        text: 'Give it a wide berth.',
        then: {
          text: `You burn a long arc around the listening-ship, and the note follows you all the way to the jump point, faint and patient. Three of your crew ask to sleep with the comm off tonight. Nobody hums anything for a week.`,
          effects: { fuel: -1 },
        },
      },
    ],
  },

  {
    id: 'choral.paid_by_the_threat',
    title: 'Paid by the Threat',
    text: `A Choral reliquary barge is crossing the system under escort: a chartered gunship, independent, its hull stencilled with Choral sigils that don't quite cover the old ones. The Order hires its protection now. The protection is paid by the threat neutralised.

The gunship turns toward you before you've finished your approach. "Unidentified vessel, you are a credible Unmade threat," its captain says, cheerfully. "Power down and prepare to be searched, or be neutralised. Your choice."

On another channel, the archivist aboard the barge is apologising frantically to everyone: the escort, the barge's crew, and you.`,
    pool: { factions: ['choral'], weight: 2, hostile: true },
    choices: [
      {
        text: 'Power down. Let them search.',
        random: [
          {
            weight: 2,
            text: `The escort's boarders turn your ship over, find nothing, and charge you a "clearance fee" for their trouble. The archivist sends a mortified apology and a reliquary blessing, which is worth slightly less than the fee and is, she promises, entered in the Order's records under your ship's name.`,
            effects: { scrap: -10, rep: { choral: 1 } },
          },
          {
            weight: 1,
            text: `The search finds your weapons, which every ship has, and the escort captain decides that is evidence. "Neutralising," he announces, with deep satisfaction. On the other channel, the archivist makes a small, despairing noise and begins, audibly, to take notes.`,
            fight: { template: 'gunship', strength: 0, surrender: true },
            win: {
              text: `The escort's wreck spins away. The archivist cancels its contract on the spot, citing a breach of terms, witnessed, and pays you what the Order owed him. "A credible threat," she says, reading his last report. "Honestly."`,
              effects: { rep: { choral: 1 }, loot: 'mid' },
            },
            surrender: {
              text: `The escort captain yields with ill grace and pays you a fine to make the incident go away. The archivist enters it in the Order's records anyway, in very small, very precise handwriting.`,
              effects: { loot: 'mid' },
            },
          },
        ],
      },
      {
        text: 'Hail the archivist directly.',
        then: {
          text: `The archivist, a nervous Yssari with ink-stained webbing, swims into frame. "They're contracted for the whole crossing," she says. "I can't cancel unless they breach terms. Firing on an innocent ship would be a breach. So if you could possibly *survive* being fired on, that would be enormously helpful to me personally."`,
          choices: [
            {
              text: 'Fine. Let him shoot first.',
              then: {
                text: `You hold course with your shields up and your weapons cold, and wait. It takes the escort captain about four seconds to oblige. On the barge, the archivist says "witnessed" into her recorder, very clearly, twice.`,
                fight: { template: 'gunship', strength: 0, surrender: true },
                win: {
                  text: `The escort's wreck tumbles away and the archivist cancels the contract with open joy. "Breach of terms!" she cries. "Witnessed!" The barge's reward is generous, and comes with a better word for you in the Order's records than the escort ever earned.`,
                  effects: { rep: { choral: 2 }, loot: 'mid' },
                },
                surrender: {
                  text: `The escort surrenders and, under the archivist's withering supervision, refunds the Order's whole fee into your account by way of compensation. She says it's irregular. She doesn't sound sorry. He sounds very sorry indeed.`,
                  effects: { rep: { choral: 2 }, loot: 'mid' },
                },
              },
            },
            {
              text: "Not worth it. We'll go around.",
              then: {
                text: `You swing wide of the barge and its escort, which costs you fuel and an afternoon. The archivist sends a little animated hymn-card as thanks for your patience. The escort captain sends nothing, but follows your progress the whole way with his targeting lasers, just to make a point.`,
                effects: { fuel: -1 },
              },
            },
          ],
        },
      },
      {
        text: '(Sensors) Transmit your full sensor logs as proof.',
        req: { system: 'sensors', systemLevel: 2 },
        then: {
          text: `Your sensor logs are boring, detailed and very obviously not Unmade. The archivist reads them aloud on the open channel, line by line, until the escort captain has no excuse left that doesn't involve shooting a ship in front of a witness. He breaks off, sulking. The archivist sends you her route charts out of sheer relief.`,
          effects: { reveal: 'map', rep: { choral: 1 } },
        },
      },
      {
        text: 'Shields up. Neutralise *this*.',
        then: {
          text: `"Excellent," says the escort captain, who is paid by the threat. His gunship swings broadside with the eagerness of a man watching his fee double. On the barge, the archivist puts her webbed hands over her face and, very quietly, starts to pray for everyone involved.`,
          effects: { rep: { choral: -1 } },
          fight: { template: 'gunship', strength: 0, surrender: true },
          win: {
            text: `The escort is no more. The archivist, after a long and complicated pause, thanks you, then lodges a formal complaint about you with the Order, then thanks you again. The barge's crew quietly pass you salvage from a wreck they're too pacifist to touch.`,
            effects: { loot: 'mid' },
          },
          surrender: {
            text: `The escort captain yields, outraged, and pays you to leave him alone. The archivist watches the whole thing with her webbed hands over her face, and afterwards sends a note: *I am not allowed to say thank you. Thank you.*`,
            effects: { loot: 'mid' },
          },
        },
      },
    ],
  },
];

export default events;
