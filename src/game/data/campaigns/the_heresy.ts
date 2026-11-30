import type { CampaignDef, EndingDef, EnemySpec, EventDef, SectorPlan } from '../../types';

// ─────────────────────────────────────────────────────────────────────────────
// The Heresy — the Cinder-Crown's mission.
//
// Mirrors: seven_tones (the Cinder-Crown bombs the same Vesperine Shrine the
// Antiphon defends; the Whisperborn child Linnet hides on the same derelict
// Lantern of Oss; the Antiphon itself is met at the Nexus) and awakening
// (Deacon Moro later hunts the Echo-Veil).
//
// Crew can refuse orders and leave: Wane (Ombrel) will not kill innocents;
// Pyre (Cindral) will not abandon the doctrine.
//
// Meta set:  heresy.vesperine_evacuated, heresy.spared_whisperborn,
//            heresy.knows_ysolde, heresy.spared_antiphon.
// Meta read: seven_tones.spared_moro, seven_tones.heard_speaker,
//            awakening.spared_moro.
// ─────────────────────────────────────────────────────────────────────────────

const INTRO: string[] = [
  `Unmade crews burn their ship's name off the hull before their first mission and paint the scar gold. The *Cinder-Crown* has three scars already, from three crews before yours. Nobody remembers what it was called before the first. That is the point.

Tonight it gets a fourth.`,
  `The Unmade are heretics. They were Choral once — they listen to the same Echo, the same dead Vyrnari thinking in the dark beneath subspace. But where the Order hears a plea for help, the Unmade hear a warning: *stop*. The Vyrnari closed the doors on purpose, they say, to keep something out. Every Gate the Order re-sings is a key turning in a lock that should stay shut.

So the Unmade kill Gates. They bomb shrines. They hunt the Whisperborn, whom they believe are rifts with faces. They are, by every faction's law, terrorists. They may be right.`,
  `Your deacon is Moro: a Sapien in his fifties, soft-spoken, scrupulously kind, with a cantor's tuning ring he turns on his finger when he thinks nobody is looking. He was Choral, once. He left eight years ago, after someone he loved sang a shrine and did not come back. He does not talk about it.

Pyre is Cindral — a slow-burning ember in a shell of slag, for whom fire is not destruction but honesty. Wane is Ombrel, only partly in this world, who walks through walls and has never once raised their voice.`,
  `The orders come from Archdeacon Imrah Sol, in the Quieted Systems. First-Speaker Anselm Vauré has sent a pilgrim ship to re-sing the Seven First-Tone Shrines. The first is Vesperine.

"Burn the bell," the Archdeacon says. "Stop the pilgrimage. Close the doors the Vyrnari died to close."

"And if the crew won't?" you ask.

"Then they'll leave," says Sol. "That's allowed. We are not the Order. We don't make anyone sing."`,
];

const SECTORS: SectorPlan[] = [
  {
    name: 'The Quieted Systems',
    types: ['unmade_dark'],
    beats: [
      { event: 'the_heresy.scarring', place: 'near' },
      { event: 'the_heresy.seln', place: 'mid' },
      { event: 'the_heresy.first_silence', place: 'exit' },
    ],
  },
  {
    name: 'The Choral Reach',
    types: ['choral_reach'],
    beats: [
      { event: 'the_heresy.pilgrim_barge', place: 'near' },
      { event: 'the_heresy.vesperine', place: 'exit' },
    ],
  },
  {
    name: 'The Pilgrim Road',
    types: ['choral_reach', 'creche_worlds'],
    beats: [
      { event: 'the_heresy.hospital', place: 'near' },
      { event: 'the_heresy.whisperborn', place: 'exit' },
    ],
  },
  {
    name: 'The Tollway',
    types: ['verge_tollway'],
    beats: [
      { event: 'the_heresy.bounty', place: 'near' },
      { event: 'the_heresy.restoration', place: 'exit' },
    ],
  },
  {
    name: 'The Deep Quiet',
    types: ['unmade_dark'],
    beats: [
      { event: 'the_heresy.long_silence', place: 'near' },
      { event: 'the_heresy.hollow_speaker', place: 'exit' },
    ],
  },
  {
    name: 'The Helix Nexus',
    types: ['gate_nexus'],
    beats: [
      { event: 'the_heresy.gate_dies', place: 'near' },
      { event: 'the_heresy.pilgrims', place: 'exit' },
    ],
  },
  {
    name: 'The Inner Reach',
    types: ['choral_reach'],
    beats: [
      { event: 'the_heresy.elias', place: 'near' },
      { event: 'the_heresy.last_shrine', place: 'exit' },
    ],
  },
  {
    name: 'Ilanthe',
    types: ['choral_reach'],
    beats: [
      { event: 'the_heresy.trigger', place: 'near' },
      { event: 'the_heresy.moro_night', place: 'mid' },
    ],
  },
];

const ANTIPHON_AT_VESPERINE: EnemySpec = { faction: 'choral', template: 'gunship', name: 'Antiphon', strength: 0, flee: true, crew: ['choir', 'halene', 'seren'] };

// ───────────────────────────── Sector 1 — The Quieted Systems ─────────────────────────────

const S1: EventDef[] = [
  {
    id: 'the_heresy.scarring',
    title: 'The Scarring',
    speaker: { name: 'Archdeacon Imrah Sol', species: 'sapien', faction: 'unmade' },
    text: `The rite is held in the dead Gate's anchor dock at Cairn, by candlelight, because there is no other light in the Quieted Systems worth having. Two hundred Unmade stand in silence along the gantries. Archdeacon Imrah Sol — tall, grey-cropped, a burn scar of her own across one cheek — holds the brand.

Each of the crew gives something to the brazier before the hull is scarred. A name. A token. Something from the life before. Pyre gives a shard of their own slag shell. Wane gives a letter, unread. Deacon Moro gives a cantor's tuning ring, and his hand shakes when he lets it go, and he will not say whose it was.

Sol turns to you. "Captain. What do you give the fire?"`,
    choices: [
      {
        text: 'Give it the commission or the badge that brought you here.',
        then: {
          text: `It curls and blackens. Sol nods, satisfied, and lays the brand on the Cinder-Crown's hull, and the fourth scar hisses gold in the candlelight. Two hundred voices say *and may the door stay shut* together, very softly. It is the most peaceful thing you have heard in years.`,
          effects: { rep: { unmade: 1 }, flag: 'the_heresy.gave_past', log: 'The Cinder-Crown took its fourth scar.' },
        },
      },
      {
        text: 'Give it nothing. Your past stays yours.',
        then: {
          text: `A murmur along the gantries. Sol raises her hand, and it stops. "That is allowed," she says. "Silence can't be forced. That's the Order's way, not ours." She lays the brand on the hull anyway. Moro catches your eye afterwards and gives you a small, approving nod.`,
          effects: { flag: 'the_heresy.kept_past' },
        },
      },
      {
        text: '(Cindral) Ask Pyre to lay the scar with their own hands.',
        req: { crewNamed: 'Pyre', species: 'cindral' },
        then: {
          text: `{sp:cindral} doesn't take the brand. They press both burning palms flat against the hull, and the metal glows, and runs, and sets in a scar the shape of their hands. "Fire's honest," Pyre says. "It only takes what's there." The congregation is silent with awe. Sol, for the first time, smiles.`,
          effects: { rep: { unmade: 2 }, mods: { fireChance: 0.05 }, flag: 'the_heresy.pyre_scar' },
        },
      },
      {
        text: '(Ombrel) Ask Wane to carry the scar through to the inside of the hull.',
        req: { crewNamed: 'Wane', species: 'ombrel' },
        then: {
          text: `{sp:ombrel} steps half into the hull plating, drifting out of phase, and when Sol lays the brand on the outside, Wane lays a hand on the same spot from within. The scar goes all the way through. "So it's on both sides," Wane says quietly. "So we can't pretend we're not wearing it."`,
          effects: { rep: { unmade: 1 }, mods: { evasion: 2 }, flag: 'the_heresy.wane_scar' },
        },
      },
    ],
  },
  {
    id: 'the_heresy.seln',
    title: 'Seln',
    speaker: { name: 'Hearth-keeper Ottoline Brask', species: 'sapien', faction: 'unmade' },
    text: `Seln's Gate was killed nine years ago, by an Unmade crew a lot like yours. Three thousand people live behind it now, under domes on a cold moon, growing beans and listening to a slow radio. Hearth-keeper Ottoline Brask feeds you dinner. It is the best meal you have had in a year.

Afterwards her grandson Jory corners you by the airlock. He is sixteen, all elbows. He has never seen a stranger before tonight.

"Take me with you," he says. "Just to the next living system. I want to see a Gate before you kill them all. One. That's all. Gran says no. Gran says the quiet is a gift." His voice cracks. "It's a gift I didn't get to choose."`,
    choices: [
      {
        text: 'Take him.',
        then: {
          text: `Ottoline finds out an hour after you jump. Her message is three words long, and none of them are a blessing. Jory reads it, and cries, and then goes to the viewport and stays there for six hours watching stars that are moving for the first time in his life.

Moro sits with him. "I was sixteen once," the deacon says. "I wanted to see everything too."`,
          effects: { crew: { species: 'sapien', name: 'Jory Brask' }, rep: { unmade: -1 }, flag: 'the_heresy.took_jory', log: 'Carried Jory Brask out of Seln against his grandmother\'s wishes.' },
        },
      },
      {
        text: 'Refuse. His grandmother is right.',
        then: {
          text: `Jory doesn't argue. He just nods, as if he expected it, and walks back into the domes. Ottoline loads your hold with seed and dried beans and says, "Thank you. He'll hate me for a year. Then he'll grow beans." She sounds as if she is trying to convince herself.`,
          effects: { loot: 'low', rep: { unmade: 1 }, flag: 'the_heresy.refused_jory' },
        },
      },
      {
        text: '(Ombrel) Let Wane talk to him first.',
        req: { crewNamed: 'Wane', species: 'ombrel' },
        then: {
          text: `{sp:ombrel} and Jory sit on the airlock floor until dawn. Wane tells him what the living Gates are like: the queues, the tolls, the hulks of refugees, the light some captains see in the last hour before a Gate fails. When Wane finishes, Jory is quiet for a long time.

"I'll stay a year," he says. "Then I'll decide. Will you come back?" Wane promises. Wane does not make promises lightly.`,
          effects: { flag: 'the_heresy.wane_promised', rep: { unmade: 1 }, loot: 'low' },
        },
      },
    ],
  },
  {
    id: 'the_heresy.first_silence',
    title: 'First Silence',
    speaker: { name: 'Archdeacon Imrah Sol', species: 'sapien', faction: 'unmade' },
    text: `The first order is small. At Tessel, a minor Gate keeps a Verge mining hamlet called Carrow's Drop fed: nine hundred miners and their families, one grain convoy a week. The Gate's guidance beacon is a chain of six buoys. Kill the buoys and no convoy can find the throat; the Gate rests, and stops wearing.

"Our listeners say Tessel is one of the thin ones," Sol says over a crackling channel. "One of the doors closest to breaking. If it fails *open*, the light comes through, and then there will be no Carrow's Drop to feed." She pauses. "We'll ship them seed. We'll teach them the quiet, the way we taught Seln."

A Verge customs cutter sits beside the buoy chain, bored, on watch.`,
    choices: [
      {
        text: 'Kill the buoys. Now.',
        then: {
          text: `The first buoy goes dark with a soft electronic sigh. The customs cutter wakes up fast — faster than anything that bored has a right to — and comes about with its guns warming and its captain swearing on every channel.`,
          fight: { faction: 'verge', template: 'fighter', name: 'Net Thirty', strength: 0, surrender: true },
          win: { text: `Six buoys, six small dark stars. Somewhere below, Carrow's Drop will notice when Thursday's convoy doesn't come. Moro watches the last buoy die and says a prayer under his breath for the miners. It is the Choral one. He catches himself and says the Unmade one instead.`, effects: { flag: 'the_heresy.silenced_tessel', rep: { unmade: 2, verge: -1 } } },
          surrender: { text: `The cutter's pilot yields and asks you, quite reasonably, what you think the miners are going to eat. You kill the buoys anyway. Moro says a prayer for them. It is the Choral one, and he doesn't correct himself.`, effects: { flag: 'the_heresy.silenced_tessel', rep: { unmade: 2, verge: -1 } } },
        },
      },
      {
        text: 'Warn Carrow\'s Drop first. Give them a week to leave.',
        then: {
          text: `Nine hundred people evacuate through the Gate in six days: forty jumps, every one of them, Moro notes quietly, a hand on the very door you came to rest. Then you kill the buoys over an empty town.

Sol's rebuke is mild and somehow worse than shouting. "You made the door work harder to spare their feelings. Think about what that means."`,
          effects: { flag: ['the_heresy.silenced_tessel', 'the_heresy.warned_tessel'], rep: { unmade: -1 } },
        },
      },
      {
        text: '(Breach Spike) Spike the buoy chain to drift out of tune over a month.',
        req: { system: 'hacking' },
        then: {
          text: `The Breach Spike slides into the lead buoy's guidance core like a splinter under a nail. It will drift a fraction of a degree a day. In a month no convoy will find the throat — and in that month Carrow's Drop will have time to choose: leave, or learn to grow beans.

The customs cutter never notices. Sol, when you report, says only: "Clever. Cleverness isn't faith. But it's not nothing."`,
          effects: { flag: ['the_heresy.silenced_tessel', 'the_heresy.spiked_tessel'], rep: { unmade: 1 } },
        },
      },
      {
        text: 'Refuse. You didn\'t take the scar to starve miners.',
        then: {
          text: `Sol listens to your refusal without interrupting. "Then don't," she says. "Someone else will, next month, with less care than you. Go to Vesperine. Show me what you *will* do."

{crew} doesn't meet your eyes for the rest of the day.`,
          effects: { flag: 'the_heresy.refused_tessel', rep: { unmade: -2 } },
        },
      },
    ],
  },
];

// ───────────────────────────── Sector 2 — The Choral Reach ─────────────────────────────

const S2: EventDef[] = [
  {
    id: 'the_heresy.pilgrim_barge',
    title: 'The Pilgrim Barge',
    text: `A pilgrim barge drifts on the lane to Vesperine with its drive cracked: a family of six, three children and a grandmother who, the father explains over the comm, has been walking toward Vesperine for eleven years.

Then their sensors resolve your hull, and the four gold scars on it, and the channel goes silent. When it opens again it is the grandmother, steady and bright-eyed. "Well," she says. "You're the scarred ship. Are you going to kill us, or help? We'd like to know which, so we can pray properly."`,
    choices: [
      {
        text: 'Tow them. The Unmade aren\'t monsters.',
        then: {
          text: `Moro insists on taking the line himself. The grandmother spends the tow on the comm with him, two old Choral voices trading hymns in slightly different keys. When you cut the line at Vesperine's outer buoy, she says, "Deacon. If I don't make it up the stairs, tie a ribbon on the bell for me."

Moro says he will. Then he goes to his cabin and doesn't come out until Vesperine.`,
          effects: { fuel: -1, rep: { choral: 1 }, flag: 'the_heresy.towed_pilgrims' },
        },
      },
      {
        text: 'Leave them. They\'re on the lane; someone will come.',
        then: {
          text: `You pass them without a word. In the viewport the barge's hand-lamp blinks after you for a long time — not a distress code, you realise eventually, but a Choral blessing, repeated over and over. Wane watches it until it is out of sight.`,
          effects: { flag: 'the_heresy.passed_pilgrims' },
        },
      },
      {
        text: 'Take their supplies. The mission needs them more than a pilgrimage does.',
        then: {
          text: `Pyre goes across with an empty crate and comes back with a full one. The family doesn't resist; they just sing while it happens. Wane refuses to touch anything from the crate. Moro eats nothing that night. The supplies are, admittedly, very useful.`,
          effects: { loot: 'mid', missiles: 2, rep: { choral: -1 }, flag: 'the_heresy.robbed_pilgrims' },
        },
      },
      {
        text: '(Ombrel) Have Wane slip aboard unseen and leave a drive coupling on their table.',
        req: { crewNamed: 'Wane', species: 'ombrel' },
        then: {
          text: `{sp:ombrel} drifts across through the barge's hull, sets a spare drive coupling on the family's galley table beside a bowl of fried eel, and drifts back. Twenty minutes later the barge limps on under its own power. Over an open channel the grandmother says, to nobody in particular, "Thank you, ghost." Wane is pleased for days.`,
          effects: { droneParts: -1, rep: { choral: 1 }, flag: 'the_heresy.helped_pilgrims' },
        },
      },
    ],
  },
  {
    id: 'the_heresy.vesperine',
    title: 'Vesperine',
    speaker: { name: 'Abbess Corisande', species: 'sapien', faction: 'choral' },
    text: `Vesperine is a dead white moon with a bell-tower on its night side: Vyrnari ceramic, three hundred metres tall. The bell at the top has no clapper. It rings only when a Choir sings to it. Pilgrims have tied so many ribbons to its railings that from orbit the tower looks furred.

Your sensors count forty-nine heat signatures in the undercroft at its base. Nine of them are small.

A pilgrim ship with a listening Lens — the *Antiphon*, Sol's intelligence says, the very ship that carries the First-Speaker's commission — is two jumps out and closing. When it arrives, its cantor will climb those stairs and sing the First Tone, and the first of the Seven doors will turn in its lock.

"Bombs are loaded," Pyre reports. Wane says nothing at all.`,
    choices: [
      {
        text: 'Bomb the tower now, before the Antiphon arrives.',
        then: { next: 'the_heresy.vesperine_now' },
      },
      {
        text: 'Hail the Abbess. Give them one hour to get everyone out.',
        then: {
          text: `"This is the Cinder-Crown," Moro says on every channel, voice shaking only slightly. "Abbess Corisande, you have one hour. Take your people and go. We will not fire on the undercroft until it is empty."

The Abbess's answer is a long silence, then: "Thank you. I'll pray for you." The pilgrims begin to run. Fifty minutes later, the Antiphon drops out of FTL and comes straight for you.`,
          effects: { flag: 'the_heresy.vesperine_evacuated', meta: 'heresy.vesperine_evacuated', rep: { choral: 1 } },
          fight: ANTIPHON_AT_VESPERINE,
          win: {
            text: `The Antiphon does not die. At the last moment its FTL catches and it jumps, venting atmosphere, Lens-spire cracked. You turn back to the empty tower. The bombs fall. Three hundred metres of Vyrnari ceramic come down slowly, like something kneeling. Every ribbon burns.`,
            effects: { flag: 'the_heresy.vesperine_burned', rep: { unmade: 2 }, log: 'Vesperine burned — empty.' },
          },
          fled: {
            text: `You break off. Behind you, through the long-range scope, a small figure climbs three hundred metres of stair. Then the bell rings, and every Choir in the Reach turns toward it, and the first door turns in its lock. Pyre doesn't speak to you for a day.`,
            effects: { flag: 'the_heresy.vesperine_stands', rep: { unmade: -2 } },
          },
        },
      },
      {
        text: '(Ombrel) Send Wane into the tower to crack the bell from inside.',
        req: { crewNamed: 'Wane', species: 'ombrel' },
        then: {
          text: `{sp:ombrel} drifts down through the moon's crust and up through three hundred metres of ceramic, and lays both hands on the clapperless bell, and shifts it — only a hair — out of phase with itself. A hairline crack runs round the rim. The bell will never ring true again.

Nobody in the undercroft ever knows you were there. The Antiphon arrives to find a perfect tower and a broken bell, and by then you are gone.`,
          effects: { flag: 'the_heresy.vesperine_cracked', rep: { unmade: 1 }, log: 'Cracked Vesperine\'s bell without a death.' },
        },
      },
      {
        text: 'Refuse the order. Turn the ship around.',
        then: { next: 'the_heresy.vesperine_refused' },
      },
    ],
  },
  {
    id: 'the_heresy.vesperine_now',
    title: 'Bombs Away',
    text: `"There are children in the undercroft," Wane says. It is the first time you have heard the Ombrel raise their voice. "The tower falls on them. You know it does."

"The tower falls on all of us if the door opens," Pyre answers. Embers drift off their shoulders. "The Vyrnari gave up everything. We can give up this."

Moro has his eyes shut. His lips are moving. You can't tell which prayer.`,
    choices: [
      {
        text: 'Drop the bombs.',
        req: { crewNamed: 'Wane', species: 'ombrel' },
        then: {
          text: `The charges fall. The tower comes down. Wane goes to the airlock and stands there, flickering half out of phase, until you reach the next station; then they step through the wall and are gone. They leave nothing behind but the letter they refused to burn at the Scarring, still unread, on your chair.

Then the Antiphon arrives.`,
          effects: { flag: ['the_heresy.vesperine_burned', 'the_heresy.vesperine_massacre', 'the_heresy.wane_left'], loseCrewNamed: 'Wane', rep: { unmade: 3, choral: -2 }, log: 'Vesperine burned with the pilgrims inside. Wane left the ship.' },
          fight: ANTIPHON_AT_VESPERINE,
          win: { text: `The Antiphon does not die. At the last moment its FTL catches and it jumps, burning, its Lens-spire cracked. It will not forget you. Neither will anyone else in the Reach, once the dust on Vesperine settles and the counting starts.` },
        },
      },
      {
        text: 'Drop the bombs.',
        req: { not: { crewNamed: 'Wane' } },
        then: {
          text: `The charges fall. The tower comes down on the undercroft. Moro finishes his prayer and opens his eyes and looks at the dust for a long time. "There," he says. "There. It's done." He does not sound like a man who has done anything.

Then the Antiphon arrives.`,
          effects: { flag: ['the_heresy.vesperine_burned', 'the_heresy.vesperine_massacre'], rep: { unmade: 3, choral: -2 } },
          fight: ANTIPHON_AT_VESPERINE,
          win: { text: `The Antiphon does not die. At the last moment its FTL catches and it jumps, burning, its Lens-spire cracked. It will not forget you. Moro watches the place where it was for a long time, his lips still moving.` },
        },
      },
      {
        text: 'Wane is right. Hail the Abbess instead.',
        then: {
          text: `Wane lets out a breath. Moro opens his eyes. You give Vesperine one hour, and the pilgrims run. Pyre says nothing, which from Pyre is a speech. Fifty minutes later, the Antiphon arrives, coming straight for you.`,
          effects: { flag: 'the_heresy.vesperine_evacuated', meta: 'heresy.vesperine_evacuated' },
          fight: ANTIPHON_AT_VESPERINE,
          win: { text: `The Antiphon does not die; at the last moment it jumps, burning, its Lens-spire cracked. Then the bombs fall on the empty tower, and three hundred metres of Vyrnari ceramic come down slowly, like something kneeling. Every ribbon burns.`, effects: { flag: 'the_heresy.vesperine_burned', rep: { unmade: 2 } } },
          fled: { text: `You break off. Behind you, through the long-range scope, a small figure climbs three hundred metres of stair, and the bell rings, and every Choir in the Reach turns toward it. The first door turns in its lock.`, effects: { flag: 'the_heresy.vesperine_stands', rep: { unmade: -2 } } },
        },
      },
    ],
  },
  {
    id: 'the_heresy.vesperine_refused',
    title: 'The Order Refused',
    text: `You bring the Cinder-Crown about with the bombs still in their racks. Behind you, Vesperine's bell-tower stands untouched, furred with ribbons.

Pyre is standing in the hatch to the bridge, glowing faintly orange. "Then what are we *for*?" they ask. It isn't rhetorical. It is the most frightened you have ever heard the Cindral. "The Vyrnari gave up everything. We can't give up one bell?"

Moro looks between the two of you, and turns his ring, and waits.`,
    choices: [
      {
        text: 'Tell Pyre they\'re free to go. That\'s the Unmade way.',
        req: { crewNamed: 'Pyre', species: 'cindral' },
        then: {
          text: `Pyre nods slowly, embers settling. "It is," they say. "That's the worst of it. You're more Unmade than I am, and you won't burn a bell." At the next station they step off with their few belongings in a fireproof sack and don't look back.

Sol's message arrives an hour later: *Noted.*`,
          effects: { flag: ['the_heresy.vesperine_stands', 'the_heresy.refused_vesperine', 'the_heresy.pyre_left'], loseCrewNamed: 'Pyre', rep: { unmade: -3 }, log: 'Refused to burn Vesperine. Pyre left the ship.' },
        },
      },
      {
        text: 'Tell Pyre there are other ways to stop a pilgrimage.',
        then: {
          text: `"Name one," Pyre says. You can't yet. But Moro says, quietly, "The Antiphon has six more shrines to sing. We'll meet it again." Pyre glows a long moment, then turns and goes below. They stay. For now.

Sol's message arrives an hour later: *Noted.*`,
          effects: { flag: ['the_heresy.vesperine_stands', 'the_heresy.refused_vesperine'], rep: { unmade: -2 } },
        },
      },
    ],
  },
];

// ───────────────────────────── Sector 3 — The Pilgrim Road ─────────────────────────────

const S3: EventDef[] = [
  {
    id: 'the_heresy.hospital',
    title: 'Listener\'s Mercy',
    speaker: { name: 'Sister-Surgeon Lisse', species: 'seren', faction: 'choral' },
    text: `The Choral hospital-ship *Listener's Mercy* hails you before you can decide whether to hail it. "Scarred ship. You're venting atmosphere from two seams. Dock at bay four."

Choral hospitals refuse no one. It is the Order's oldest vow, and the one the Unmade find hardest to forgive, because it is the one they cannot argue with.

The surgeon who meets you at the lock is a Seren named Lisse, floating in a column of warm light. They look at the gold scars on your hull, and then at Moro, and their light does not change at all. "Bring your wounded," they say. "We'll talk about the rest afterwards, if you like. Or not."`,
    choices: [
      {
        text: 'Accept their care.',
        then: {
          text: `The Mercy's tenders patch your hull while Lisse moves from one of your crew to the next, unhurried, healing everything they can reach. Nobody asks about Vesperine. Nobody has to. When you undock, there is a crate of medicine in your hold that you did not request, and a note: *For whoever you meet next.*`,
          effects: { hull: 8, rep: { choral: 1 }, flag: 'the_heresy.healed_by_order' },
        },
      },
      {
        text: 'Accept — and let Moro speak to the surgeon alone.',
        then: {
          text: `Moro is in with Lisse for an hour. When he comes out his eyes are red, and he is holding his empty ring-finger as if the ring were still there.

"I told them about Elias," he says. "My husband. He was a cantor. Eight years ago the First-Speaker tested the shrine rite at Corvel and Elias sang it, and never spoke again, and died within the year. The Order called it an ascension." He looks at you. "The Seren said they were sorry. Nobody from the Order has ever said they were sorry."`,
          effects: { hull: 8, flag: ['the_heresy.moro_confessed', 'the_heresy.knows_elias'] },
        },
      },
      {
        text: 'Raid their medical stores. Mercy is a luxury the mission can\'t afford.',
        then: {
          text: `Lisse does not resist. The Seren simply floats aside and lets you take what you want, and the stillness of it is worse than any fight. Moro stands in the corridor the whole time with his hands at his sides. "This isn't the Unmade," he says, to no one. "This is just stealing."`,
          effects: { loot: 'mid', hull: 3, rep: { choral: -2 }, flag: 'the_heresy.robbed_hospital' },
        },
      },
      {
        text: 'Refuse. You don\'t take charity from the people you\'re fighting.',
        then: {
          text: `"That's your right," Lisse says, and means it. You patch the seams yourselves, badly, in the next system over. Wane mentions, at dinner, that the Seren had their light dimmed the whole time you were talking — not with anger. With grief.`,
          effects: { hull: 2, flag: 'the_heresy.refused_mercy' },
        },
      },
    ],
  },
  {
    id: 'the_heresy.whisperborn',
    title: 'The Whisperborn',
    speaker: { name: 'Archdeacon Imrah Sol', species: 'sapien', faction: 'unmade' },
    text: `A preaching cell — not yours — burned the Chorus House on Merrin last month. Most of its Whisperborn were taken. One escaped: a girl of eleven called Linnet, who stole a shuttle and ran.

"The Whisperborn are rifts with faces," Sol says. "Every one is a crack the light can look through. Find her." The doctrine is very old and very clear. You have never seen Sol's face do what it does when she says it.

The shuttle's trail ends at a derelict: the *Lantern of Oss*, a mobile shrine gutted a decade ago — Shrine II of the Seven, the Codex says. One warm body aboard, small, behind a chapel door welded shut from the inside.

Moro is already suiting up. His hands are perfectly steady. That frightens you more than if they shook.`,
    choices: [
      {
        text: 'Cut through the welds.',
        then: {
          text: `The welds take ten minutes. On the far side, a small girl is sitting cross-legged on the chapel floor with her back to the altar, waiting for you. She does not look surprised.`,
          next: 'the_heresy.linnet_found',
        },
      },
      {
        text: '(Ombrel) Send Wane through the wall to speak to her first.',
        req: { crewNamed: 'Wane', species: 'ombrel' },
        then: {
          text: `{sp:ombrel} drifts through the chapel wall and sits down a careful distance away. You hear them over the suit channel, talking softly. Then the child's voice, very clear: "Tell the gentle one I know about Elias. Tell him he'll hear him again at the last shrine." Moro stops moving. The welds come away from inside.`,
          effects: { flag: 'the_heresy.linnet_prophecy' },
          next: 'the_heresy.linnet_found',
        },
      },
      {
        text: '(Breach Spike) Spike the Lantern\'s old door controls and open the chapel cleanly.',
        req: { system: 'hacking' },
        then: {
          text: `The Lantern's systems are three centuries old and very polite; the Breach Spike asks, and the chapel door simply opens, welds and all, with a groan of tearing metal. Inside, a small girl jumps to her feet, then — seeing Moro — sits back down again, as if she has decided something.`,
          next: 'the_heresy.linnet_found',
        },
      },
    ],
  },
  {
    id: 'the_heresy.linnet_found',
    title: 'Linnet',
    speaker: { name: 'Linnet', species: 'whisperborn', faction: 'choral' },
    text: `Her eyes have the faint double-focus of all Whisperborn — looking at you and at something slightly to your left. She has been living on ration bars for nineteen days.

"You're the scarred ship," she says. "I dreamed you." She looks at Moro. "You're the gentle one. You're so sad. It's about the shrine at Corvel." Moro's breath catches. Linnet goes on, matter-of-fact: "A pilgrim ship with a listening Lens is coming. It'll be here in four days. Its cantor sings the Second Tone here, and it hurts her a little."

Moro has not moved. The doctrine says she is a crack the light looks through. She is eleven years old and holding her own elbows.`,
    choices: [
      {
        text: 'Follow the doctrine. End it here.',
        req: { crewNamed: 'Wane', species: 'ombrel' },
        then: {
          text: `It is done quickly. Moro cannot; you see that he cannot, and so it is not Moro. Afterwards he sits on the chapel floor and does not get up for an hour.

Wane steps through the Lantern's hull and out into the dark, and is gone, and never comes back. They leave no letter this time.`,
          effects: { flag: ['the_heresy.killed_whisperborn', 'the_heresy.wane_left'], loseCrewNamed: 'Wane', rep: { unmade: 3, choral: -3 }, log: 'Killed the Whisperborn child. Wane left the ship.' },
        },
      },
      {
        text: 'Follow the doctrine. End it here.',
        req: { not: { crewNamed: 'Wane' } },
        then: {
          text: `It is done quickly, and it is not Moro who does it, because Moro cannot. Afterwards he sits on the chapel floor for an hour, turning a ring that isn't there. When he finally stands, he says, "That's the price, then. That's what the door costs." He says it as if he is trying out the shape of the words, and doesn't like how they fit.`,
          effects: { flag: 'the_heresy.killed_whisperborn', rep: { unmade: 3, choral: -3 } },
        },
      },
      {
        text: 'Take her to Archdeacon Sol. Let the Hollow Speaker decide.',
        then: {
          text: `Linnet comes without a fuss. "It's okay," she tells Moro, patting his hand. "The lady with no heartbeat will be kind to me. She's kind to all of us. Nobody knows." She won't explain.

Sol's courier collects her two days later. Moro watches the courier jump, and turns to you. "What did she mean," he asks, "*nobody knows*?"`,
          effects: { flag: 'the_heresy.captured_whisperborn', rep: { unmade: 2 } },
        },
      },
      {
        text: 'Keep her aboard. Tell Sol she escaped.',
        then: {
          text: `Sol, over the comm, listens to your lie in silence. "Escaped," she repeats. "Very well." She knows. You can hear her know, and decide not to know.

Linnet takes the bunk nobody wanted. Pyre glows at her suspiciously for a day, then teaches her a Cindral counting-game played with embers. Moro sits outside her door at night, like a man keeping vigil.`,
          effects: { crew: { species: 'whisperborn', name: 'Linnet' }, flag: 'the_heresy.linnet_aboard', rep: { unmade: -1 }, log: 'Lied to the Archdeacon; Linnet stays aboard.' },
        },
      },
      {
        text: 'Let her go. Tell her to wait for the pilgrim ship.',
        then: {
          text: `Moro is the one who says it. He goes into the chapel alone and stands there a long time. Then: "Stay on the Lantern. A pilgrim ship with a listening Lens is coming. Go with them." He walks out without looking back.

Sol, when you report the trail went cold, says nothing for a long time. Then: "Good," very quietly, and closes the channel before you can ask what she meant.`,
          effects: { flag: 'the_heresy.spared_whisperborn', meta: 'heresy.spared_whisperborn', rep: { unmade: -2 }, log: 'Let the Whisperborn child go.' },
        },
      },
    ],
  },
];

// ───────────────────────────── Sector 4 — The Tollway ─────────────────────────────

const S4: EventDef[] = [
  {
    id: 'the_heresy.bounty',
    title: 'Bounty Paper',
    text: `At the Brennock free-port, your scars are on every bounty board — four gold marks, rendered lovingly by a Verge clerk with an eye for detail. The price is large. The Verge pays very well for Unmade.

Before you can undock, a privateer called *Collateral* slides across your bow: Verge licence, Black Vein crew, the worst of both. "Cinder-Crown," its captain says cheerfully. "Nothing personal. Your scars are worth a new hull. Come quietly and nobody gets burned. Pun intended."`,
    choices: [
      {
        text: 'Fight your way out.',
        then: {
          fight: { faction: 'verge', template: 'gunship', name: 'Collateral', strength: 1, surrender: true },
          win: { text: `The Collateral breaks apart against Brennock's docking ring. Moro murmurs the Unmade rite for the dead over its crew, and means it, which the dockhands watching find very hard to understand.`, effects: { rep: { verge: -2 } } },
          surrender: { text: `The privateer's captain yields with a theatrical sigh and offers you his bounty file as a souvenir. It includes Sol's real name. You burn it, one page at a time, while the privateer's captain watches with professional disappointment.`, effects: { rep: { verge: -1 } } },
        },
      },
      {
        text: '(Breach Spike) Spike the privateer\'s FTL drive and leave them sitting there.',
        req: { system: 'hacking' },
        then: {
          text: `The spike goes in before the Collateral's captain finishes his pun. Its FTL coil dies with a sad little whine. You undock and burn for the jump point while he swears at you on every frequency. "It's just *business*," he shouts. "You people are so *dramatic*."`,
          effects: { flag: 'the_heresy.spiked_privateer' },
        },
      },
      {
        text: '(Ombrel) Have Wane walk into the port registry and change whose scars are on the board.',
        req: { crewNamed: 'Wane', species: 'ombrel' },
        then: {
          text: `{sp:ombrel} is gone for twenty minutes. When they come back, every bounty board in Brennock is showing the Collateral's own transponder. The privateer's crew notice about the same time port security does. You leave during the ensuing argument.`,
          effects: { rep: { verge: -1 }, loot: 'low', flag: 'the_heresy.swapped_bounty' },
        },
      },
      {
        text: 'Pay him off. (40 scrap)',
        req: { scrap: 40 },
        then: {
          text: `"See? Business." The captain counts your scrap. "If anyone asks, you were a Splice clinic ship. Very convincing scars. Body-art." He waves you off. Moro laughs, for the first time in a week, at the look on your face.`,
          effects: { scrap: -40 },
        },
      },
    ],
  },
  {
    id: 'the_heresy.restoration',
    title: 'Restoration',
    text: `Merrow Gate is dying, and the Verge has decided to save it. The Gate-Mending Consortium has built a platform in its throat: three hundred workers and a vast humming lattice of tuned crystal they call the Tuning Engine. It runs on a leased coprocessor of uncertain origin and a recording of the Third Tone, bought, the brochures say, *from a shrine at Fairhaven*.

It works. The Gate is steadier than it has been in years. Through your own instruments you can see how: the Engine does not sing to the door. It *leans on it*, drawing on the Echo itself to hold the throat open.

Sol's orders are to destroy it. But as you arrive, something pale and enormous unfolds from the dark beside a dead Gate three systems over and turns, slowly, toward Merrow. A Warden. It is coming for the Engine.`,
    choices: [
      {
        text: 'Destroy the Engine yourselves, before the Warden gets here.',
        then: {
          text: `You broadcast a two-minute warning on every channel. Three hundred workers run for the lifeboats, some still in their hard-hats. The Consortium's guard-ship does not run. It is called the *Surety*, and it has been waiting a long time for someone like you.`,
          fight: { faction: 'verge', template: 'cruiser', name: 'Surety', strength: 2, surrender: true },
          win: { next: 'the_heresy.engine_falls' },
          surrender: { text: `The Surety yields, its captain cursing you in three languages. The last lifeboats are clear. You put two hush-charges into the Tuning Engine's heart, and it dies the way it lived — singing a note it stole.`, next: 'the_heresy.engine_falls' },
        },
      },
      {
        text: 'Stand aside. Let the Warden do the Vyrnari\'s work.',
        req: { crewNamed: 'Wane', species: 'ombrel' },
        then: {
          text: `The Warden arrives in silence and cuts the platform in half with a single line of light. Three hundred workers. Moro watches with his hands pressed together. "It's holy," he whispers. "It's their own servant, finishing their work." He doesn't sound sure.

Wane is already at the airlock. "I've seen enough holy," they say, and step through the hull, and are gone.`,
          effects: { flag: ['the_heresy.engine_destroyed', 'the_heresy.let_warden', 'the_heresy.wane_left'], loseCrewNamed: 'Wane', rep: { unmade: 2, verge: -1 } },
        },
      },
      {
        text: 'Stand aside. Let the Warden do the Vyrnari\'s work.',
        req: { not: { crewNamed: 'Wane' } },
        then: {
          text: `The Warden arrives in silence and cuts the platform in half with a single line of light. Three hundred workers. Moro watches with his hands pressed together. "It's holy," he whispers. "It's their own servant, finishing their work." Then, after a long time: "Why does it look like it's grieving?"`,
          effects: { flag: ['the_heresy.engine_destroyed', 'the_heresy.let_warden'], rep: { unmade: 2, verge: -1 } },
        },
      },
      {
        text: 'Put the Cinder-Crown between the Warden and the workers.',
        then: {
          text: `"We're Unmade," somebody says flatly. "That's a *Warden*. We are defending a *Verge Gate-mending platform*." But everyone goes to the guns. The Warden's first line of light has already crippled the Engine; its second is for you.`,
          fight: { faction: 'wardens', template: 'cruiser', name: 'Warden of the Fourth Seal', strength: 2, flee: true, hazard: 'gatebreach' },
          win: {
            text: `The Warden stops mid-volley and turns away, as Wardens do, without reason. Behind you three hundred lifeboats are falling clear of the dead Engine. The Verge's foreman sends you a single line: *We'll pull your bounty. All of it.* Moro reads it twice. "We fought a Warden," he says, "for the Verge." He laughs until he has to sit down.`,
            effects: { flag: ['the_heresy.engine_destroyed', 'the_heresy.saved_workers'], rep: { verge: 3, unmade: -1 }, loot: 'high' },
          },
        },
      },
      {
        text: '(Breach Spike) Spike the Engine so it stops leaning on the door — and fails slowly.',
        req: { system: 'hacking' },
        then: {
          text: `The spike finds the Engine's leased coprocessor and asks it, very firmly, to stop. The humming changes key. The Engine lets go of the Echo; the Gate's throat starts, gently, to close.

And the Warden, halfway across the system, pauses. Hangs there. Then turns back toward the dark, as if whatever it was hunting has stopped being there to hunt. The workers will have a month to pack. Merrow will be quiet by spring.`,
          effects: { flag: ['the_heresy.engine_destroyed', 'the_heresy.spiked_engine', 'the_heresy.warden_turned'], rep: { unmade: 1 }, loot: 'mid' },
        },
      },
    ],
  },
  {
    id: 'the_heresy.engine_falls',
    title: 'The Engine Falls',
    text: `The Tuning Engine dies singing. Its crystal lattice shatters in sequence, each spar ringing a fraction of the Third Tone as it goes, until the whole throat of Merrow Gate is full of falling glass and a dying chord.

The Warden arrives two minutes later. It hangs over the wreckage for a long time, utterly still. Then — and you will think about this for the rest of your life — it turns its pale, featureless bulk toward the Cinder-Crown and *dips*, very slightly, the way a person nods.

Then it is gone.`,
    choices: [
      {
        text: 'Let Moro mark it in the log as a sign.',
        then: {
          text: `Moro writes it in his own hand: *The Warden acknowledged us.* Then he sits looking at the sentence for a long while. "It went for the Engine, not the Gate," he says. "Not the ships. Only the thing that was drawing on the Echo. Like a body going after an infection." He frowns. "Like it was protecting something we can't see."`,
          effects: { flag: ['the_heresy.engine_destroyed', 'the_heresy.warden_nodded'], rep: { unmade: 2, verge: -3 }, loot: 'mid' },
        },
      },
      {
        text: 'Get out before the Verge sends something bigger.',
        then: {
          text: `You jump before the Consortium's lifeboats have finished launching. The Verge's bounty on your scars doubles by morning. Sol sends congratulations, and something new: an invitation. The Hollow Speaker wishes to meet the Cinder-Crown's crew in person.`,
          effects: { flag: ['the_heresy.engine_destroyed', 'the_heresy.speaker_invited'], rep: { unmade: 3, verge: -3 } },
        },
      },
    ],
  },
];

// ───────────────────────────── Sector 5 — The Deep Quiet ─────────────────────────────

const YSOLDE = { name: 'The Hollow Speaker', faction: 'unmade' as const };

const S5: EventDef[] = [
  {
    id: 'the_heresy.long_silence',
    title: 'The Long Silence',
    text: `Aster's Rest has been quiet for twenty years. Its Gate was the first the Unmade ever killed on purpose, and the people who stayed behind it are the Unmade's proof: four thousand souls, terraced orchards, a school, a slow radio, children who sing the closing hymn at bedtime and mean it.

A woman named Ines Ferro is waiting at your airlock with her son. Tam is seven. His lungs are failing — a Crèche-world illness, slow and certain. A Splice clinic two living Gates away could graft him new ones. Unmade law is simple: those who leave the quiet through a Gate do not come back.

"I'm not asking to come back," Ines says. "I'm asking for him to grow up."`,
    choices: [
      {
        text: 'Take them to the edge of the quiet, where a clinic ship can collect them.',
        then: {
          text: `It is a two-day detour and an open breach of the law you were scarred into. Tam spends it at the viewport with Moro, counting stars. At the rendezvous a Splice clinic ship, all bright paint and grafted antlers, takes them aboard. Ines does not look back at Aster's Rest. Tam does, the whole way.

"Elias would have done this," Moro says. "Without even asking." He sounds proud and frightened at once.`,
          effects: { fuel: -2, rep: { unmade: -2 }, flag: 'the_heresy.carried_family', log: 'Broke the law of the quiet to carry a sick child out.' },
        },
      },
      {
        text: 'Refuse. If the quiet bends for one child, it bends for everyone.',
        then: {
          text: `Ines nods, as if she knew. "Then I'll teach him the hymn properly," she says, "so he can sing it at the end." She walks Tam back up the orchard path. Watching them go, Moro says, very quietly, "That's what it costs. Somebody has to pay it, or it isn't a door. It's a curtain." He doesn't sound as if he believes it any more.`,
          effects: { rep: { unmade: 1 }, flag: 'the_heresy.refused_family' },
        },
      },
      {
        text: '(Medbay) Treat Tam aboard. Buy him time inside the quiet.',
        req: { system: 'medbay' },
        then: {
          text: `It takes most of your medical stores and a day in the medbay. When it's done, Tam can breathe — not well, but enough. "A year," you tell Ines. "Maybe two. Maybe more, if someone brings medicine." She holds your hand very hard.

Moro writes the boy's name in the back of his prayer book, under a list you have never been allowed to read.`,
          effects: { scrap: -25, droneParts: -1, rep: { unmade: 1 }, flag: 'the_heresy.treated_tam' },
        },
      },
    ],
  },
  {
    id: 'the_heresy.hollow_speaker',
    title: 'The Hollow Speaker',
    speaker: YSOLDE,
    text: `The Speaker's hall is the anchor station of the oldest dead Gate in the Quieted Systems — the one Hellion Cas-Mehlen walked into sixty years ago, the day the Unmade were born. Candles on every gantry. A hundred Unmade in silence.

The Hollow Speaker is tall and grey-robed and very still. When she lowers her hood, the hall does not gasp, because the hall has seen her face before. You have not.

It is ceramic. White, smooth, beautifully made — a Hollow's synthetic face, with a Choral cantor's tattoo lines etched faintly into the brow. Her eyes are lenses. Her voice is a cathedral choir played back a fraction too slow.

Beside you, Deacon Moro has stopped breathing. "Mother Ysolde," he whispers. "She ordained me. She *died*. Thirty years ago. I sang at her funeral."`,
    choices: [
      {
        text: '"Why didn\'t you tell anyone?"',
        then: {
          text: `"Because a Hollow would never be believed by the Unmade, and a dead First-Speaker would never be forgiven by the Order," says Ysolde Vauré. "Thirty years ago I uploaded into the Lattice to hear the Echo clearly. I heard it. The Vyrnari are holding the door — *they are the door* — and every jump through a Gate costs them. Every shrine re-sung adds a living voice to hold it, and binds that voice forever." The lenses turn to Moro. "I tried to tell my son. Anselm. He never could hear the dead."`,
          effects: { codex: 'truth.4', meta: 'heresy.knows_ysolde', flag: 'the_heresy.met_ysolde' },
          next: 'the_heresy.moro_reacts',
        },
      },
      {
        text: 'Kneel, as the hall is kneeling.',
        then: {
          text: `"Don't," Ysolde says, quite sharply. "I am not holy. I'm only early." She lifts you up with a cool ceramic hand. "Here is the whole of it. Every Gate jump wears the door. The Order's shrines patch it — truly, they do — by binding a living voice into it, forever. And my son wants the great Gate at Ilanthe open for his fleets. He'll bind forty Unmade to do it. Archdeacon Sol among them. They took her a week ago."`,
          effects: { codex: 'truth.4', meta: 'heresy.knows_ysolde', flag: ['the_heresy.met_ysolde', 'the_heresy.knelt'], rep: { unmade: 1 } },
          next: 'the_heresy.moro_reacts',
        },
      },
      {
        text: '(Breach Spike) Spike her chassis and read its registry.',
        req: { system: 'hacking' },
        then: {
          text: `The spike comes back in a heartbeat: *Lattice chassis, Yorin-Sa pattern, thirty-one years in service. Occupant: one mind, re-embodied.* Ysolde laughs, a lovely sound badly reproduced. "Yes. I'm what they say. A machine wearing a dead woman." Then, gently: "The dead woman heard the truth, Captain. Every Gate jump wears the door. Every shrine binds its singer forever. That doesn't change because of what I'm made of."`,
          effects: { codex: 'truth.4', meta: 'heresy.knows_ysolde', flag: ['the_heresy.met_ysolde', 'the_heresy.read_registry'] },
          next: 'the_heresy.moro_reacts',
        },
      },
      {
        text: 'Linnet is here. Sitting at the Speaker\'s feet.',
        req: { flag: 'the_heresy.captured_whisperborn' },
        then: {
          text: `So are six other Whisperborn, all children, all alive, all well fed. Linnet waves at Moro. "I told you she'd be kind."

"The doctrine about them is wrong," Ysolde says. "I've known it for thirty years. They aren't cracks for the light — they're people born half inside the door. So I have Sol bring them to me, and I hide them, and the Unmade think they're dead." Her lenses dim. "I've lied to everyone. About everything except the one thing that matters: the Gates are a door, every jump wears it, and every shrine binds a singer forever."`,
          effects: { codex: 'truth.4', meta: 'heresy.knows_ysolde', flag: ['the_heresy.met_ysolde', 'the_heresy.whisperborn_sheltered'], rep: { unmade: 1 } },
          next: 'the_heresy.moro_reacts',
        },
      },
      {
        text: 'Ask whether anyone from the Order has ever listened to her.',
        req: { meta: 'seven_tones.heard_speaker' },
        then: {
          text: `"Once," Ysolde says, surprised. "A cantor on a pilgrim ship with a listening Lens. She listened for ten whole minutes. I showed her the Gates she'd healed, and the traffic through them, and the voices falling." The lenses whir. "She sang the next shrine anyway. She'd chosen. I respected her more than anyone I have met in thirty years." A pause. "Every jump wears the door, Captain. Every shrine binds. Choose knowing that, and I'll respect you too."`,
          effects: { codex: 'truth.4', meta: 'heresy.knows_ysolde', flag: 'the_heresy.met_ysolde' },
          next: 'the_heresy.moro_reacts',
        },
      },
    ],
  },
  {
    id: 'the_heresy.moro_reacts',
    title: 'The Deacon',
    text: `Moro is staring at the woman who ordained him.

"You knew," he says. "Thirty years ago, you knew what the shrines did. Before Corvel. Before Elias." His voice is very quiet. "You could have told the Order. You could have told *him*."

"I told Anselm," says Ysolde. "He couldn't hear me. He never could." She does not apologise. She does not look away.

Moro turns, slowly, to you. He looks like a man standing on a floor that is no longer there.`,
    choices: [
      {
        text: 'Go to him. Let him grieve.',
        then: {
          text: `He doesn't weep. He sits down on the gantry, very carefully, like someone much older, and you sit beside him. After a long time he says, "I hated the Order because it lied about what it cost. And the Unmade were the ones who told the truth. And she's — " He stops. "There are no clean hands anywhere, are there?"

"No," says Ysolde, behind you. "There never were. That's why I needed you."`,
          effects: { flag: 'the_heresy.moro_broken', rep: { unmade: -1 }, log: 'Deacon Moro broke at the Hollow Speaker\'s truth.' },
        },
      },
      {
        text: 'Let him say what he needs to say.',
        then: {
          text: `Moro stands up straight. "Then it doesn't matter who you are," he tells her, every word level. "It matters that you're right. Elias is in the door because of the Order's lie. I won't let them put anyone else there." He turns to you. "We finish it, Captain. All of it. Ilanthe too."

Ysolde inclines her ceramic head. "That's what I hoped one of you would say," she says. "I'm sorry it was you."`,
          effects: { flag: 'the_heresy.moro_hardened', rep: { unmade: 2 }, log: 'Deacon Moro hardened at the Hollow Speaker\'s truth.' },
        },
      },
      {
        text: '(Cindral) Pyre has started to glow. Let them speak.',
        req: { crewNamed: 'Pyre', species: 'cindral' },
        then: {
          text: `"A Hollow," {sp:cindral} says. Their embers are white. "A machine in a dead woman. Leading the Unmade." Then, unexpectedly, they laugh — a crackle like a log settling. "Fire doesn't care what the fuel was. If the door's real, it's real." They put a hot hand on Moro's shoulder, very gently. "Grieve later, Deacon. We've got a Gate to close."

Moro looks at the hand on his shoulder for a long moment. Then he nods.`,
          effects: { flag: ['the_heresy.moro_hardened', 'the_heresy.pyre_steady'], rep: { unmade: 2 } },
        },
      },
    ],
  },
];

// ───────────────────────────── Sector 6 — The Helix Nexus ─────────────────────────────

const ANTIPHON_AT_NEXUS: EnemySpec = { faction: 'choral', template: 'gunship', name: 'Antiphon', strength: 1, surrender: true, crew: ['choir', 'halene', 'seren'] };

const S6: EventDef[] = [
  {
    id: 'the_heresy.gate_dies',
    title: 'A Gate Dies',
    text: `You are two jumps into the Helix Nexus when Saint Ostry's Gate begins to die.

It is not quiet. The helix flickers in long irregular pulses, and between the pulses, through the throat, there is a light. It is not bright. It is *attentive*. Your instruments disagree about its colour. Your eyes disagree with your instruments.

A Verge freighter, the *Ledger of Hours*, was halfway through the throat when the flicker started. Its captain is on every channel. "There's light — it's — oh. Oh. It's —" Then silence. On your scope, the freighter's engines cut out, and it begins, gently, to turn toward the light.`,
    choices: [
      {
        text: 'Tow the freighter clear before it crosses.',
        random: [
          {
            weight: 2,
            text: `You get a line on it at the very edge of the throat and haul. Something pulls back, and then — politely — lets go. The freighter's eleven crew are alive and sitting very still in their seats, smiling, and none of them will speak. You drop them at a Choral hospital. You do not ask what happens next.`,
            effects: { hurtCrew: 10, rep: { verge: 1 }, flag: 'the_heresy.towed_ledger' },
          },
          {
            weight: 1,
            text: `You get a line on it — and the freighter's guns come round. Its crew are at their stations. Their faces are calm, and their eyes are full of that light.`,
            fight: { faction: 'outerlight', template: 'freighter', name: 'Former Vessel', strength: 0, hazard: 'gatebreach' },
            win: { text: `The freighter breaks apart without a sound. Moro says the rite for the dead, and stops halfway through, unsure if it applies. The light in the throat watches the debris fall toward it, and seems — very gently — to gather it in.`, effects: { flag: 'the_heresy.fought_light' } },
          },
        ],
      },
      {
        text: 'Hold position and watch. This is what you\'re fighting.',
        then: {
          text: `The Ledger of Hours crosses. There is no flash. It simply goes into the light, the way a swimmer goes under, and does not come out. Then the Gate seals with a sound you feel in your back teeth.

"That," says Moro, very quietly, "is what the Vyrnari gave up everything to keep out. Remember it." He is shaking. So are you.`,
          effects: { flag: 'the_heresy.watched_crossing', rep: { unmade: 1 } },
        },
      },
      {
        text: '(Cindral) Pyre is staring into the throat. Let them look.',
        req: { crewNamed: 'Pyre', species: 'cindral' },
        then: {
          text: `{sp:cindral} stands at the viewport with their embers burning white, and looks into the light for nine seconds, which is eight more than is safe. When they turn away, they are smiling in a way you have never seen.

"It's warm," Pyre says. "It's not a monster. It's a *hearth*. Everyone's there, Captain. Everyone who ever crossed. The Vyrnari who didn't make it into the door." They sit down hard. "Some of the Unmade say it's the Vyrnari coming home. I never believed them."`,
          effects: { flag: 'the_heresy.pyre_drawn', hurtCrew: 5 },
        },
      },
      {
        text: 'Fire on the freighter before the light takes it.',
        then: {
          text: `Nobody aboard says anything as you lock on. The Ledger of Hours breaks apart at the edge of the throat, and the light behind it seems — you will swear to this later — to *notice*, and draw back, and wait.

Moro does not speak to you until the next sector. When he does, it is only to say: "You might have been right. I'll never know, and neither will you."`,
          effects: { flag: 'the_heresy.denied_light', rep: { unmade: 2, verge: -2 } },
        },
      },
    ],
  },
  {
    id: 'the_heresy.pilgrims',
    title: 'The Pilgrims',
    text: `The Antiphon is crossing the Nexus toward Ilanthe, alone.

It is battered. Its Lens-spire has been patched with shrine-ceramic. Your sensors read its crew: a Choir, faint and flickering in the Echo like a candle in a draught, and a handful of others. It has sung six of the Seven. One more, and the great Gate opens for the Order's fleets.

It sees you. It doesn't run. It holds course, steady and slow, as if it has decided that whatever you are going to do, it would rather you did it to its face.

Moro is at your shoulder. He does not say anything. He doesn't have to.`,
    choices: [
      {
        text: 'Stop it. Here. Now.',
        then: {
          text: `You open fire. On an open channel, a woman's voice — thin, very clear — begins to sing. It is the First Tone, and she sings it all the way through the fight.`,
          fight: ANTIPHON_AT_NEXUS,
          win: { text: `The Antiphon breaks apart in the Nexus, its Lens-spire tumbling end over end into the dark. The singing stops. Moro says the rite for the dead in both versions, Choral and Unmade, one after the other, and you let him.`, effects: { flag: 'the_heresy.stopped_antiphon', rep: { unmade: 3, choral: -2 }, log: 'Destroyed the Antiphon at the Nexus.' } },
          surrender: {
            text: `The Antiphon's guns go cold. The cantor's voice, thin and very clear: "We yield. What will you do with us?" A pause. "Whatever it is, Deacon, I think I'd understand. I've sung six. I know what you're afraid of."`,
            choices: [
              {
                text: 'Take their Lens crystal. Without it, they can\'t sing the Seventh.',
                then: {
                  text: `You cut the crystal from the spire yourself while the pilgrims watch. The cantor doesn't protest. "Thank you," she says, which none of you understand until much later. The Antiphon turns for home.`,
                  effects: { flag: ['the_heresy.stopped_antiphon', 'the_heresy.took_lens'], rep: { unmade: 2 }, augment: 'echo_charm' },
                },
              },
              {
                text: 'Let them go.',
                then: {
                  text: `The Antiphon limps on toward Ilanthe, its patched Lens-spire catching the light. Moro watches it go. "Six," he says, to no one. "She's sung six. I wonder what she has left to give the seventh." You will see it again.`,
                  effects: { flag: 'the_heresy.spared_antiphon', meta: 'heresy.spared_antiphon' },
                },
              },
            ],
          },
        },
      },
      {
        text: 'Let it pass.',
        then: {
          text: `You hold your fire. The Antiphon slides past close enough to see its viewports, and in one of them a slight figure in Choral grey raises a hand. Moro raises his back.

Nobody aboard says anything. There has been a great deal of that lately.`,
          effects: { flag: 'the_heresy.spared_antiphon', meta: 'heresy.spared_antiphon', rep: { unmade: -2 } },
        },
      },
      {
        text: 'Hail the cantor.',
        then: {
          text: `Her name is Ilse. Her voice is faint, as if coming from further away than the next ship. "I know what it costs," she says, before you can tell her. "I've known since Tholai. I'm mostly gone already, Deacon. I'd like to finish."

Moro closes his eyes. "My husband said that," he says. "At Corvel."`,
          choices: [
            {
              text: 'Let her finish.',
              then: {
                text: `"Thank you," Ilse says. "Pray for me. Either way." The Antiphon goes on toward Ilanthe. Moro watches it until it is out of sight, turning his empty ring-finger. "Either way," he repeats, as if trying out the words.`,
                effects: { flag: 'the_heresy.spared_antiphon', meta: 'heresy.spared_antiphon', rep: { unmade: -1 } },
              },
            },
            {
              text: 'Tell her you can\'t.',
              then: {
                text: `"I know," Ilse says. "It's all right. I understand you. I think I'd do the same, if I'd lost someone to a door." She begins to sing the First Tone, and Moro, very quietly, begins to sing it with her as the guns come round.`,
                fight: ANTIPHON_AT_NEXUS,
                win: { text: `The Antiphon breaks apart. The singing stops in the middle of a phrase. Moro does not say the rite this time. He can't. He sits on the deck with his hands over his ears long after there is nothing left to hear.`, effects: { flag: 'the_heresy.stopped_antiphon', rep: { unmade: 3 } } },
                surrender: { text: `The Antiphon yields, and you take its Lens crystal, and send it home. "Thank you," Ilse says, and you don't understand why. Later, Moro does. "She didn't want to sing the seventh," he says. "She'd have done it anyway. You gave her a way out she couldn't give herself."`, effects: { flag: ['the_heresy.stopped_antiphon', 'the_heresy.took_lens'], rep: { unmade: 2 } } },
              },
            },
          ],
        },
      },
      {
        text: 'Moro wants to speak to the cantor.',
        req: { meta: 'seven_tones.spared_moro' },
        then: {
          text: `Cantor Ilse looks at Moro across the channel for a long time. "I know your face," she says slowly. "I've dreamed it. Over a burning bell." She frowns, puzzled, like someone reaching for a word. "In the dream I let you go."

Moro's hands are trembling. "Then let me return it," he says, and nods to you, and you hold your fire.`,
          effects: { flag: ['the_heresy.spared_antiphon', 'the_heresy.dream_returned'], meta: 'heresy.spared_antiphon' },
        },
      },
      {
        text: '(Breach Spike) Spike their FTL drive. Delay them, don\'t kill them.',
        req: { system: 'hacking' },
        then: {
          text: `The spike lodges in the Antiphon's drive coil. It will take them a week to dig it out. Ilanthe's Gate fails in nine days — and the Hymnal, you suspect, will not wait for them.

"Clever," Moro says. He doesn't say whether he means it as praise.`,
          effects: { flag: ['the_heresy.spared_antiphon', 'the_heresy.delayed_antiphon'], meta: 'heresy.spared_antiphon', rep: { unmade: 1 } },
        },
      },
    ],
  },
];

// ───────────────────────────── Sector 7 — The Inner Reach ─────────────────────────────

const REQUIEM: EnemySpec = { faction: 'choral', template: 'cruiser', name: 'Requiem for Doors', strength: 2, surrender: true, hazard: 'echostorm' };

const S7: EventDef[] = [
  {
    id: 'the_heresy.elias',
    title: 'Static',
    text: `This deep in the Choral Reach the Echo is so loud that even the comm static has a cadence. One of the crew says it sounds like a crowd in another room. Another says it sounds like a fire.

At 03:00 ship-time Moro comes onto the bridge in his nightshirt, barefoot, with a face you have never seen on him. "It's saying my name," he says. "The static. In his voice." He holds out his hand as if to show you something and there is nothing in it. "Elias always said *Moro* like it had three syllables. Nobody else does that. Nobody."

The comm speaker hisses softly. Under the hiss, if you listen, there is a rhythm like breathing.`,
    choices: [
      {
        text: 'Let Moro listen. Turn the speaker up.',
        then: {
          text: `You sit with him until dawn while the static murmurs. Fragments: his name. A laugh. *Crowded.* *Not alone.* And once, very clearly, a sentence Moro repeats aloud as if reading it off a wall: "The door is made of people, and we're tired, and I'm glad I'm here."

Moro weeps without making a sound. "They were all real," he whispers. "Every voice the Order ever catalogued. They're the door. They *became* the door."`,
          effects: { codex: 'truth.2', flag: 'the_heresy.moro_heard_elias', log: 'Moro heard Elias in the Echo.' },
        },
      },
      {
        text: 'Shut the speaker off. He can\'t bear this before Ilanthe.',
        then: {
          text: `The silence afterwards is total. Moro stands there with his empty hand still out. Then he lowers it. "Thank you," he says. "I think. I'll never know if that was kind." He goes back to his cabin. You hear him, through the bulkhead, humming a Choral hymn he left behind eight years ago.`,
          effects: { flag: 'the_heresy.shut_elias' },
        },
      },
      {
        text: '(Whisperborn) Ask Linnet to listen for him.',
        req: { crewNamed: 'Linnet', species: 'whisperborn', flag: 'the_heresy.linnet_aboard' },
        then: {
          text: `Linnet climbs into Moro's lap and listens to the static with her eyes shut. "He says hello," she reports. "He says the door is made of people. All of them. The Vyrnari and the singers and him." She opens her eyes. "He says don't burn the last shrine, Moro. He says that's where everyone is."

Moro holds her and says nothing for a long time.`,
          effects: { codex: 'truth.2', flag: ['the_heresy.moro_heard_elias', 'the_heresy.elias_plea'] },
        },
      },
      {
        text: '(Ombrel) Wane offers to slip out of phase and listen from inside the static.',
        req: { crewNamed: 'Wane', species: 'ombrel' },
        then: {
          text: `{sp:ombrel} fades until they are barely a shadow on the bridge. When they come back, they are shivering. "It's a roll call," Wane says. "Names. Millions of them. Vyrnari names, and then ours, at the end — singers, a few hundred. All holding the same thing shut." They look at Moro. "Elias is near the end of the list. He's holding very hard."`,
          effects: { codex: 'truth.2', flag: 'the_heresy.moro_heard_elias' },
        },
      },
    ],
  },
  {
    id: 'the_heresy.last_shrine',
    title: 'The Last Shrine',
    text: `The *Hymnal* comes out of the Reach's light toward Ilanthe like a cathedral under sail: white buttresses, singing spires, the Seventh Shrine's great tuning fork slung beneath its keel. Your sensors read the prisoner decks. Forty Unmade in prayer-cord. One of them is Archdeacon Imrah Sol.

Its escort peels away to meet you: the hymn-cutter *Requiem for Doors*, guns warming, its captain's voice cold on every channel. "Heretics. Turn back, or be sung to silence."

Moro looks at you across the bridge. "Before we fight," he says. "Tell me what we're fighting *for*, Captain. To burn the last shrine? Or —" He doesn't finish. He doesn't have to. Everyone aboard has been thinking it since the Speaker's hall.`,
    choices: [
      {
        text: 'Stay faithful. Burn the Seventh, whatever it costs.',
        then: {
          text: `"Then that's what we do," Moro says, and if his voice shakes, it is only once. Below decks, the guns are already warming. You turn the Cinder-Crown toward the Requiem.`,
          effects: { flag: 'the_heresy.faithful', rep: { unmade: 2 } },
          fight: REQUIEM,
          win: { text: `The Requiem for Doors breaks apart, ringing like a struck bell. Ahead, the Hymnal does not slow. It does not even turn to look. Moro watches it come on, white and certain, and grips the back of your chair.`, effects: { loot: 'mid' } },
          surrender: { text: `The Requiem's captain yields and, unexpectedly, weeps. "We were only ever trying to save people," he says. "Same as you." You let him limp away. Moro watches the cutter go. "Everyone always is," he says. "That's the trouble."` },
        },
      },
      {
        text: 'Apostatise. The Unmade are wrong too. Free the captives and let the willing sing.',
        then: {
          effects: { flag: 'the_heresy.apostate', rep: { unmade: -4 }, log: 'Renounced the Unmade doctrine before Ilanthe.' },
          next: 'the_heresy.apostasy',
        },
      },
      {
        text: 'Moro says he wants to sing it himself.',
        req: { flag: 'the_heresy.moro_broken', crewNamed: 'Moro' },
        then: {
          text: `"Elias is in that door," Moro says. "Holding. Tired. I can't burn it with him inside. And I can't let Anselm force forty people into it who don't want to go." He turns his ring that isn't there. "So let me go instead. Willingly. That's the difference, isn't it? That's the only difference there's ever been."`,
          effects: { flag: ['the_heresy.apostate', 'the_heresy.moro_will_sing'], rep: { unmade: -4 }, log: 'Moro asked to sing the Seventh Shrine himself.' },
          next: 'the_heresy.apostasy',
        },
      },
    ],
  },
  {
    id: 'the_heresy.apostasy',
    title: 'Apostasy',
    text: `The word goes round the ship in minutes. *Apostate.* The Cinder-Crown has renounced the doctrine it was scarred into, in sight of the Hymnal, with the Requiem for Doors bearing down.

The Unmade channel fills with voices — some furious, some stunned, one, very faint, from the Hymnal's prisoner deck, that might be Sol's, saying only: *Good. Good. Finally.*

The Requiem's guns are warming. And someone aboard has to decide whether they're still part of this crew.`,
    choices: [
      {
        text: '(Cindral) Pyre is at the airlock. Let them go.',
        req: { crewNamed: 'Pyre', species: 'cindral' },
        then: {
          text: `"I believed it," {sp:cindral} says. "All of it. That's what I'm *for*." Their embers are low and grey. "You're probably right. That's the worst part." They take a lifeboat toward an Unmade cutter at the edge of the system, and you let them. Then you turn to the Requiem, a crew short.`,
          effects: { loseCrewNamed: 'Pyre', flag: 'the_heresy.pyre_left' },
          fight: REQUIEM,
          win: { text: `The Requiem for Doors breaks apart, ringing like a struck bell, one crew short of the ship that started this voyage. Ahead, the Hymnal holds its course for Ilanthe's throat. On its prisoner deck, forty people are waiting to see what you are.`, effects: { loot: 'mid' } },
          surrender: { text: `The Requiem yields, and its captain asks, bewildered, which side you are on. "The prisoners'," Moro says. "The ones nobody asked." The captain is silent a long moment. Then he powers down his guns and lets you pass.` },
        },
      },
      {
        text: '(Cindral) Ask Pyre to stay for one more fight. Just this one.',
        req: { crewNamed: 'Pyre', species: 'cindral' },
        then: {
          text: `Pyre is quiet a long moment. "One fight," they say. "Because I like you. Not because you're right." They go to the guns, and the Cinder-Crown has never shot straighter.`,
          effects: { flag: 'the_heresy.pyre_stayed' },
          fight: REQUIEM,
          win: { text: `The Requiem for Doors breaks apart. Pyre powers down the guns without a word and goes below. Later you find them in the engine room, embers low, sitting in the dark beside the drive. They don't want to talk. They don't leave.`, effects: { loot: 'mid' } },
          surrender: { text: `The Requiem yields, its captain bewildered. Pyre powers down the guns without a word and goes below, and you find them later in the engine room, embers low, sitting in the dark. They don't want to talk. They don't leave.` },
        },
      },
      {
        text: 'There\'s no one left aboard to argue. Fight.',
        req: { not: { crewNamed: 'Pyre' } },
        then: {
          text: `Nobody argues. The few of you that are left go to your stations in silence, and the Cinder-Crown turns its four gold scars toward the Requiem for Doors. Moro, at his station, is humming.`,
          fight: REQUIEM,
          win: { text: `The Requiem for Doors breaks apart, ringing like a struck bell. Ahead, the Hymnal holds its course for Ilanthe's throat. The bridge is very quiet. Whatever the Cinder-Crown is now, it is no longer what it was scarred to be.`, effects: { loot: 'mid' } },
          surrender: { text: `The Requiem yields. Its captain asks which side you're on. Nobody aboard has a good answer. "The side that asks," Moro says at last, which isn't one either, and the captain lets you pass.` },
        },
      },
    ],
  },
];

// ───────────────────────────── Sector 8 — Ilanthe ─────────────────────────────

const S8: EventDef[] = [
  {
    id: 'the_heresy.trigger',
    title: 'Last Resort',
    speaker: { name: 'Brother Cass Ondry', species: 'sapien', faction: 'unmade' },
    text: `A cutter with no scars at all — the Unmade's highest honour, or their deepest shame; you've never been sure which — slides out of an asteroid's shadow and matches your course. Its captain is a young man with Archdeacon Sol's eyes.

"Brother Cass Ondry. Sol's nephew." He doesn't waste time. "A year ago the Archdeacon planted a Gatefall torpedo in Ilanthe's throat. In case. If it fires while the Gate is open, the Gate fails *open*. Whatever's on the far side comes through. The Order's hymn ends forever." He swallows. "So does a lot else, maybe. She called it the last door. She's on the Hymnal now. I can't do it. Here's the trigger."`,
    choices: [
      {
        text: 'Take the trigger.',
        then: {
          text: `He passes it across in a sealed case: a slim cylinder, warm to the touch, and the firing codes for something lodged in Ilanthe's throat. "She'd want it to be someone who knew what they were doing," Cass says. "Do you?"

You don't answer. He nods as if you had.`,
          effects: { flag: 'the_heresy.has_trigger', weapon: 'gatefall_torpedo', missiles: 2 },
        },
      },
      {
        text: '(Cindral) Pyre steps forward to take it.',
        req: { crewNamed: 'Pyre', species: 'cindral', flag: 'the_heresy.pyre_drawn' },
        then: {
          text: `{sp:cindral} takes the case before you can speak. Their embers have been white since Saint Ostry's Gate. "I've seen it," they tell Cass. "The light. It isn't the end. It's everyone." They turn to you. "If it comes to that, Captain — I'll fire it. You won't have to."`,
          effects: { flag: ['the_heresy.has_trigger', 'the_heresy.pyre_trigger'], weapon: 'gatefall_torpedo', missiles: 2 },
        },
      },
      {
        text: 'Refuse it. Some doors shouldn\'t be opened by anyone.',
        then: {
          text: `Cass looks relieved, and then ashamed of being relieved. "Then I'll keep it," he says. "And I won't use it. I think." He gives you two missiles instead, and a handful of hush-charges, and the Unmade blessing. *May the door stay shut.* He says it like a question.`,
          effects: { flag: 'the_heresy.refused_trigger', missiles: 3 },
        },
      },
    ],
  },
  {
    id: 'the_heresy.moro_night',
    title: 'The Deacon\'s Last Night',
    text: `Ilanthe is a day away. The Hymnal's light is already visible, a white star rising in the viewport.

Moro is in the galley, making tea nobody will drink. He has his prayer book open on the table — the list in the back, the one you were never allowed to read. He doesn't close it when you come in. It is names. Pages of names. Tam Ferro is near the end, and Linnet, and the miners of Carrow's Drop, and Ilse of the Antiphon, and, at the very top, in old faded ink: *Elias.*

"Everyone I've ever prayed for," Moro says. "I don't know any more what I'm praying they get."`,
    choices: [
      {
        text: 'Ask him about Elias.',
        then: {
          text: `"He sang in the shower," Moro says. "Terribly. A cantor of the Order, the purest voice on Sostre, and in the shower he sang like a drain." He smiles. "When the First-Speaker asked for a volunteer at Corvel, Elias put his hand up before anyone else. I asked him why. He said, *Because someone has to, and I'd rather it was someone who wanted to.*" The smile goes. "I've been angry at him for eight years for being right."`,
          effects: { flag: 'the_heresy.heard_elias_story', mods: { evasion: 2 } },
        },
      },
      {
        text: 'Moro has had a dream about a rift-tuned skiff.',
        req: { meta: 'awakening.spared_moro' },
        then: {
          text: `"I dreamed I hunted a Whisperborn ship," Moro says, puzzled. "A rift-skiff. I lost. They spared me. And the Whisperborn — a strange one, very calm — told me Elias wasn't in pain." He turns his cup. "It felt like a memory. I've never hunted anyone in my life, not like that." He looks at you. "Do you think we get more than one life, Captain? To get it right?"`,
          effects: { flag: 'the_heresy.dream_skiff', mods: { evasion: 2 } },
        },
      },
      {
        text: '(Whisperborn) Linnet has fallen asleep against Moro\'s arm.',
        req: { crewNamed: 'Linnet', species: 'whisperborn', flag: 'the_heresy.linnet_aboard' },
        then: {
          text: `Moro doesn't move for an hour, so as not to wake her. When she stirs, she mumbles, "It's all right, Moro. Whatever you do. He's not angry." Then she's asleep again. Moro sits very still in the galley until dawn with a sleeping Whisperborn on his arm, the thing his doctrine told him to destroy, and looks more at peace than you have ever seen him.`,
          effects: { flag: 'the_heresy.moro_at_peace', mods: { crewHeal: 10 } },
        },
      },
      {
        text: 'Drink the tea with him. Say nothing.',
        then: {
          text: `You drink it. It's terrible — he's put too much in, distracted. Neither of you mentions it. Around three in the morning Moro closes the prayer book, carefully, and puts it in his breast pocket over his heart, and says, "Thank you, Captain. Whatever happens."`,
          effects: { flag: 'the_heresy.shared_tea' },
        },
      },
    ],
  },
  {
    id: 'the_heresy.amen',
    title: 'Amen',
    speaker: { name: 'First-Speaker Anselm Vauré', species: 'sapien', faction: 'choral' },
    text: `Ilanthe's Gate is forty kilometres of Vyrnari helix, pulsing slow and irregular like a failing heart. The Seventh Shrine is a ring of white stone in its throat. The Hymnal is easing into position above it, its great tuning fork lowering, its forty prisoners being led out in prayer-cord.

Through the gaps between the pulses, on the far side of the Gate, there is a light that is not light. Waiting.

Anselm Vauré hails you himself. He is older than his portraits. "Deacon Moro. I remember you — you sang the responses at my teacher's funeral." He sounds almost fond. "Child, the Vyrnari are calling. Will you not let us answer?"`,
    choices: [
      {
        text: 'Burn the Seventh Shrine. Close the door for good.',
        req: { notFlag: 'the_heresy.apostate' },
        then: {
          text: `"No," says Moro, on every channel. "We won't let you answer. We'll close it, First-Speaker. All the way. The way they wanted." Anselm sighs — a long, tired, human sound. "Then may they forgive us both," he says, and the Hymnal's guns come round.`,
          effects: { flag: 'the_heresy.burned_seventh' },
        },
      },
      {
        text: 'Free the captives. Let only the willing sing.',
        req: { flag: 'the_heresy.apostate' },
        then: {
          text: `"Let the prisoners go, First-Speaker," you say. "If the door needs voices, let it have ones that choose." Anselm is silent. Then: "There's no time to persuade a choir, Captain. There never is." The Hymnal's guns come round. Behind you, Moro has started, very quietly, to warm up his voice.`,
          effects: { flag: 'the_heresy.apostate_end' },
        },
      },
      {
        text: 'Fire the Gatefall. Open the last door.',
        req: { flag: 'the_heresy.has_trigger' },
        then: {
          text: `The torpedo in Ilanthe's throat answers its codes at once, as if it has been waiting. There is no explosion. The Gate's pulse simply *stops*, mid-beat — and then opens, all the way, the way an eye opens.

The light comes through. It is not bright. It is attentive. It fills the throat, and the Hymnal, and the Cinder-Crown, and on the Hymnal's prisoner deck forty Unmade turn toward it with their faces wet and shining. Anselm Vauré, at last, hears the dead.`,
          effects: { flag: 'the_heresy.welcomed' },
          end: 'last_door',
        },
      },
      {
        text: 'Tell him his teacher is alive. Then fight.',
        req: { flag: 'the_heresy.met_ysolde' },
        then: {
          text: `"Mother Ysolde is alive," you tell him. "She's the Hollow Speaker. She's been trying to tell you the truth for thirty years."

The silence goes on and on. When Anselm speaks again, his voice is different — younger. "I know," he says. "I've always known. I could never hear her." Then, steadier: "She made her choice. I'll make mine." The Hymnal's guns come round.`,
          effects: { flag: 'the_heresy.told_anselm' },
        },
      },
    ],
  },
];

// ───────────────────────────── Endings ─────────────────────────────

const ENDINGS: EndingDef[] = [
  {
    id: 'last_door',
    title: 'The Last Door',
    req: { flag: 'the_heresy.welcomed' },
    tone: 'dark',
    text: [
      `Ilanthe does not close. It opens, all the way, for the first time in ten thousand years, and the light comes through like a tide coming in over flat sand: not fast, not violent, simply everywhere at once.

There is no battle. The Hymnal's guns fall silent mid-volley. On its prisoner deck, forty Unmade in prayer-cord turn their faces toward the throat and begin, with great joy, to weep. On its bridge, First-Speaker Anselm Vauré — who has never once in his life heard a voice from the Echo — hears all of them at once.`,
      `The Cinder-Crown is the last ship out of the Reach that still has its crew. You do not know why the light let you go. Moro thinks it was courtesy. Pyre, if Pyre is still with you, says it was gratitude, and will not look away from the aft viewport for days.

Behind you, the Choral Reach goes quiet. Not dark: quiet. The ships are all still there, every one, holding station, their crews at their posts, smiling. Every shrine-world. Every pilgrim lane. The Hushed do not suffer. They simply stop being anyone in particular.`,
      `The Unmade split for the last time. Some call you the betrayer of everything the Vyrnari died for. Some — a growing number — say the Vyrnari never wanted to stay in the door at all, and that you let them home.

The light spreads a system a month. It is in no hurry. In the Quieted Systems, the old killed Gates hold it back a while longer, and the people of Seln and Aster's Rest grow beans and listen to their slow radios and watch the far stars go soft, one by one.

Moro prays every night from the list in the back of his book. He no longer knows what he is praying they get. He prays anyway. Someone should.`,
    ],
  },
  {
    id: 'apostate',
    title: 'Apostate',
    req: { flag: 'the_heresy.apostate_end' },
    tone: 'strange',
    text: [
      `The Hymnal breaks against Ilanthe's light, and its great tuning fork tears loose and falls, ringing, into the Gate's throat, where it lodges against the white stone of the Seventh Shrine and goes on ringing.

The prisoner decks open. Forty Unmade drift out in suits and lifeboats, Archdeacon Imrah Sol first among them, her prayer-cord still trailing. The Order's novices do not stop them. Most of the novices are weeping. Some of them have put down their censers and are simply watching to see what happens next.`,
      `What happens next is that Deacon Moro walks to the white stone.

He doesn't ask permission. He puts both hands on the ring, beside the ringing fork, and begins to sing the Seventh Tone in the voice he left behind eight years ago — a cantor's voice, rusty, unafraid. And after a while, Archdeacon Sol drifts down beside him and puts her hands on the stone too. She has never sung in her life. She sings.

Eleven of the forty prisoners join them. Then a novice. Then three. No one is forced. Everyone gives a little. Moro gives everything, because he wants to, and when the Tone ends he is still standing with his hands on the stone, and his face is turned toward a voice only he can hear, and he is smiling.`,
      `Ilanthe holds. Not open — the singers saw to that. Held shut, by choice, by Unmade and Choral voices together, and sung so firmly closed that no convoy will pass through it again.

The Unmade call it heresy. The Order calls it heresy. A Hollow in a grey robe arrives at the shrine a week later and stands with her ceramic hand on the stone for a long time, beside a grey-haired man in a First-Speaker's vestments who cannot hear anything at all, and neither of them speaks.`,
      `You keep the Cinder-Crown. You paint over the fourth scar — not to hide it, but to add something: a fifth mark, silver, the shape of a hand on stone. Other ships start doing the same. You never planned it. Nobody did.

Moro's prayer book is on your bridge now. You have added one name to the end of the list. Some nights, through the comm static, you think you hear him say it back to you, with too many syllables, the way someone once said his.`,
    ],
  },
  {
    id: 'silence',
    title: 'Silence',
    req: { flag: 'the_heresy.burned_seventh' },
    tone: 'bittersweet',
    text: [
      `The Hymnal breaks against Ilanthe's light. Its lifeboats scatter like seeds. The Cinder-Crown goes in through the debris and puts every hush-charge it has into the white stone ring of the Seventh Shrine, and the ring cracks, and the great Gate of the Choral Reach shudders once and closes for good.

There is no light from beyond. Only dark, and then stars, the ordinary kind, and then nothing at all where the Gate used to be.`,
      `The Choral Reach goes quiet over the next year. One by one, without the great Gate to steady them, the lesser Gates follow. Pilgrims are stranded. Shrine-worlds become islands. The Order breaks into a hundred Chorus Houses that can no longer reach one another, each one learning, slowly and resentfully, to grow its own food.

It is, by every measure the Unmade use, a victory. The door is shut. Nobody else will be bound to it. Nothing will come through.`,
      `The prisoners from the Hymnal's decks find their way home to the Quieted Systems. Archdeacon Imrah Sol is among them. She sends you no thanks. She sends you a sack of Seln beans and a note: *It is done. I find I don't know what to do now.*

Moro goes back to Aster's Rest and teaches at the school there. He teaches the children the closing hymn, and how to read, and — though it is not on any curriculum — what the Choral responses used to sound like, so that someone will remember. On the anniversary of Ilanthe he walks into the orchard alone and stands very still, listening to a silence that has someone in it. He does not tell anyone what he hears.`,
    ],
  },
  {
    id: 'unsung',
    title: 'Unsung',
    tone: 'bittersweet',
    text: [
      `The Hymnal breaks against Ilanthe's light. Its tuning fork falls, ringing, into the throat. Its prisoners spill out in lifeboats in every direction. Nobody burns the shrine. Nobody sings it. In the confusion, nobody quite decides anything at all.

A week later, Ilanthe's Gate fails on its own — quietly, without light, like an old man falling asleep in his chair. It does not open. It simply stops.`,
      `The Order calls it a martyrdom and the Unmade call it a sign, and both are lying, a little, to make it mean something. The truth is smaller: the door was tired, and nobody gave it anyone, and it closed.

First-Speaker Anselm Vauré survives in a lifeboat. A grey-robed Hollow comes to collect him from the Choral hospital where he recovers. Nobody knows where they go. You hear, much later, that a ceramic-faced woman and an old man who cannot hear the dead have been seen at Corvel, sitting together beside a minor shrine, not speaking.`,
      `The Cinder-Crown keeps flying. Its four scars are still gold. You are not sure, any more, what they mean, or whether they mean what they did when they were burned.

Moro reads his list every night. It is longer now. At the very top, in old faded ink, is *Elias*. At the very bottom, in new ink, in his careful hand: *everyone who was not asked.*`,
    ],
  },
];

// ───────────────────────────── Campaign ─────────────────────────────

const campaign: CampaignDef = {
  id: 'the_heresy',
  ship: 'cinder_crown',
  title: 'The Heresy',
  tagline: 'Close the doors the Vyrnari died to close — and find out who is holding them.',
  faction: 'unmade',
  difficulty: 4,
  themes: 'Doctrine against mercy: the Unmade against the Choral Order, the right cause and the wrong hands, and a crew that can say no.',
  intro: INTRO,
  rules: { bannedStores: ['choral'], startRep: { choral: -8, unmade: 4 } },
  sectors: SECTORS,
  finale: {
    preEvent: 'the_heresy.amen',
    bosses: [
      {
        req: { flag: 'the_heresy.apostate_end' },
        boss: 'hymnal',
        intro: 'The Hymnal turns its spires toward you, its prisoner decks still sealed. Somewhere aboard, forty voices are waiting to find out whether anyone will ever ask them.',
      },
      {
        boss: 'hymnal',
        intro: 'The Hymnal turns its spires toward you, singing. Anselm Vauré: "Child, the Vyrnari are calling. Will you not let us answer?"',
      },
    ],
  },
  events: [...S1, ...S2, ...S3, ...S4, ...S5, ...S6, ...S7, ...S8],
  endings: ENDINGS,
};

export default campaign;
