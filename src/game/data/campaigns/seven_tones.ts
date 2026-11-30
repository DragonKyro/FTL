import type { CampaignDef, EndingDef, EnemySpec, EventDef, Outcome, SectorPlan } from '../../types';

// ─────────────────────────────────────────────────────────────────────────────
// The Seven Tones — the Antiphon's pilgrimage.
//
// Mirrors: the_heresy (the Cinder-Crown is sent to burn the same Vesperine
// Shrine; Deacon Moro is its deacon) and awakening (Anselm wants a Whisperborn
// voice for the same Seventh Shrine at Ilanthe).
//
// Counters:  seven_tones.ilse_toll — shrines Cantor Ilse has sung (≥ 5 and the
//            sixth takes her); seven_tones.shrines — shrines re-sung;
//            seven_tones.voices — willing voices gathered for a chorus.
// Meta set:  seven_tones.spared_moro, seven_tones.heard_speaker.
// Meta read: heresy.vesperine_evacuated, heresy.spared_whisperborn,
//            heresy.knows_ysolde.
// ─────────────────────────────────────────────────────────────────────────────

const INTRO: string[] = [
  `The commission arrives the way the Order sends everything that matters: by hand, in a cedar box, carried by a novice who has walked three decks to give it to you and will not meet your eyes.

Inside is a strip of vellum with seven words on it, one for each of the First-Tone Shrines, and the seal of the *Hymnal* — the cathedral-ship of First-Speaker Anselm Vauré. Beneath the seal, in his own careful hand: *Sing them in order, Captain, and the Gates will heal.*`,
  `For forty years the Helix Gates have been going quiet. Three hundred of them now, from the Inner Spiral to the Outer Verge. Colonies starve behind them. Fleets vanish into them. Sometimes, in the last hour before a Gate seals, something shines through that is not light, and the ships that see it come home wrong.

The Choral Order has listened to the Echo — the dead Vyrnari, thinking — for six hundred years. It believes the Vyrnari are calling for help. It believes the Seven Shrines are the answer.`,
  `Your ship is the *Antiphon*: a pilgrim hull built around a spire of tuned crystal, the Lens, through which a Choir can hear the Echo clearly enough to steer by. Your voice is Cantor Ilse, who has heard the dead since she was four and has never once been afraid of them. Aurel, Halene and quietly certain that their people descend from the Vyrnari, keeps the reactor humming. Calla, a Seren healer who will not strike a living thing, keeps everyone else alive.

The Unmade — the heretics who say the Vyrnari closed the Gates on purpose — have already learned where you are going.`,
  `The First-Speaker's commission says nothing about what a shrine costs to sing.

Ilse says that is because it costs nothing. "A shrine is a door left ajar," she tells you, the night before you sail. "I put my voice through it, and the Gate remembers how to be a Gate. That's all."

She believes it. So, for now, do you.`,
];

const SECTORS: SectorPlan[] = [
  {
    name: 'The Choral Reach',
    types: ['choral_reach'],
    beats: [
      { event: 'seven_tones.commission', place: 'near' },
      { event: 'seven_tones.ribbon_market', place: 'mid' },
      { event: 'seven_tones.vesperine', place: 'exit' },
    ],
  },
  {
    name: 'The Pilgrim Road',
    types: ['choral_reach', 'creche_worlds'],
    beats: [
      { event: 'seven_tones.what_the_bell_took', place: 'near', req: { crewNamed: 'Calla' } },
      { event: 'seven_tones.derelict', place: 'exit' },
    ],
  },
  {
    name: 'The Tollway',
    types: ['verge_tollway'],
    beats: [
      { event: 'seven_tones.pamphleteer', place: 'near' },
      { event: 'seven_tones.hands', place: 'mid', req: { crewNamed: 'Ilse' } },
      { event: 'seven_tones.tolls', place: 'exit' },
    ],
  },
  {
    name: 'Tholai',
    types: ['creche_worlds'],
    beats: [
      { event: 'seven_tones.volunteer', place: 'near' },
      { event: 'seven_tones.elders_map', place: 'exit' },
    ],
  },
  {
    name: 'The Quieted Systems',
    types: ['unmade_dark'],
    beats: [
      { event: 'seven_tones.shrine_four', place: 'near' },
      { event: 'seven_tones.shrine_five', place: 'far' },
      { event: 'seven_tones.speaker', place: 'exit' },
    ],
  },
  {
    name: 'The Quarantine',
    types: ['warden_quarantine'],
    beats: [
      { event: 'seven_tones.quarantine', place: 'near' },
      { event: 'seven_tones.linnet_vision', place: 'mid', req: { flag: 'seven_tones.whisperborn', crewNamed: 'Linnet' } },
      { event: 'seven_tones.shrine_six', place: 'exit' },
    ],
  },
  {
    name: 'The Helix Nexus',
    types: ['gate_nexus'],
    beats: [
      { event: 'seven_tones.prison_hulk', place: 'near' },
      { event: 'seven_tones.order_splits', place: 'exit' },
    ],
  },
  {
    name: 'Ilanthe',
    types: ['choral_reach'],
    beats: [
      { event: 'seven_tones.return_vesperine', place: 'near' },
      { event: 'seven_tones.last_night', place: 'mid' },
    ],
  },
];

// ───────────────────────────── Sector 1 — The Choral Reach ─────────────────────────────

const S1: EventDef[] = [
  {
    id: 'seven_tones.commission',
    title: 'The Commission',
    speaker: { name: 'First-Speaker Anselm Vauré', species: 'sapien', faction: 'choral' },
    text: `The *Hymnal* hangs above the shrine-world of Sostre like a second moon, all white buttresses and singing spires. First-Speaker Anselm Vauré receives you in person, which he does not do for anyone.

He is older than his portraits and kinder than his sermons. He takes Ilse's hands in both of his. "You are the best ear the Order has had in a generation," he tells her. Then, to you: "Seven shrines, Captain. Vesperine first; the rest will be revealed as you go. The Unmade will try to stop you. Do not let them."

Something in the way he says *revealed* makes Calla's light dim a shade. Anselm notices, and smiles at the Seren as if at a frightened child.`,
    choices: [
      {
        text: 'Accept the commission with the Order\'s blessing.',
        then: {
          text: `He blesses the ship himself, walking the length of the Antiphon with a censer of cold incense, touching every bulkhead. His novices load crates you did not ask for: medicine, sealant, a reliquary of tuning-pins.

"Bring her home," Anselm says at the airlock, meaning Ilse. It is the only time he looks less than certain.`,
          effects: { rep: { choral: 1 }, scrap: 20, missiles: 2, flag: 'seven_tones.blessed', log: 'Accepted First-Speaker Vauré\'s commission to sing the Seven Shrines.' },
        },
      },
      {
        text: 'Ask what "revealed as you go" means. What aren\'t you being told?',
        then: {
          text: `Anselm's smile does not move. "The Codex Inscribed reveals the Shrines in order, because the Shrines must be sung in order. An elder on Tholai keeps the latter four. You will meet her when you are ready."

"And if we're never ready?"

"Then the Gates go dark, Captain, and we will have been wrong together." He says it lightly. Behind him a novice drops a censer and does not pick it up.`,
          effects: { reveal: 'map', flag: 'seven_tones.asked_anselm' },
        },
      },
      {
        text: '(Choir) Let Cantor Ilse listen to the Hymnal\'s great Lens while you talk.',
        req: { crewNamed: 'Ilse', species: 'choir' },
        then: {
          text: `{sp:choir} stands beneath the Hymnal's Lens with her eyes shut while you make polite conversation. When you leave, she is quiet for a long time.

"It's so loud in there," she says at last. "Like standing inside a bell. And under it — I don't know. Someone humming who doesn't want to be heard." She shakes her head. "He can't hear any of it, you know. The First-Speaker. He's not Choir. He's never heard a single voice." She sounds, for the first time, slightly afraid of him.`,
          effects: { flag: 'seven_tones.ilse_doubt', augment: 'helix_scanners' },
        },
      },
      {
        text: '(Seren) Ask Calla why their light dimmed.',
        req: { crewNamed: 'Calla', species: 'seren' },
        then: {
          text: `{sp:seren} drifts beside you in the long corridor out of the Hymnal, their column of warmth pulled tight.

"He grieves," the Seren says. "Very deeply, and for a long time. Thirty years, perhaps. He wears it like a vestment so nobody will see that it is a wound." A pause. "People who grieve like that are very good at asking others to give things up."`,
          effects: { flag: 'seven_tones.calla_wary', rep: { choral: 1 } },
        },
      },
    ],
  },
  {
    id: 'seven_tones.ribbon_market',
    title: 'The Ribbon Market',
    text: `Every pilgrim lane in the Reach has one: a raft of tethered barges where the faithful sell prayer-ribbons, tuning-pins and fried river-eel to each other on the way to somewhere holy. This one is called the Ribbon Market, and it is buzzing with a rumour that a scarred Unmade cutter has been seen near Vesperine.

A pilgrim family hails you. Their barge's drive is cracked. They have three children and a grandmother who has been walking toward Vesperine for eleven years, and they would very much like a tow.

The market's provost, a nervous Halene, has a different request: the Unmade rumour is driving pilgrims away, and he would pay well for an escort to clear the lane.`,
    choices: [
      {
        text: 'Tow the family\'s barge to Vesperine.',
        then: {
          text: `It costs fuel and a day. The grandmother spends most of it in the Lens room with Ilse, the two of them humming the same hymn in slightly different keys. When you cut the tow at Vesperine's outer buoy, she presses a faded blue ribbon into your hand.

"For the bell," she says. "Tie it on for me if I don't make it up the stairs."`,
          effects: { fuel: -1, rep: { choral: 1 }, flag: 'seven_tones.ribbon', log: 'Towed a pilgrim family to Vesperine.' },
        },
      },
      {
        text: 'Take the provost\'s escort contract and sweep the lane.',
        random: [
          {
            weight: 2,
            text: `You sweep the lane twice and find nothing but a Black Vein scavenger who flees at the sight of your Lens. The provost pays, and the market's mood lifts. Behind you, the pilgrim family is still waiting for someone with time to spare.`,
            effects: { loot: 'mid' },
          },
          {
            weight: 1,
            text: `On the second sweep a cutter with its name burned off drops out of a dust bank — not the Cinder-Crown, but one of its sisters, a picket sent to watch the lane. It sees your Lens and comes about.`,
            fight: { faction: 'unmade', template: 'scout', strength: -1, surrender: true },
            win: { text: `The picket breaks apart in a blizzard of paper: its hold was full of pamphlets, and for an hour the whole lane glitters with them. *They tell you to listen.* The provost pays double, and asks you very nicely not to read any.`, effects: { scrap: 15 } },
          },
        ],
      },
      {
        text: '(Halene) Let Aurel patch the barge\'s drive from your own reactor spares.',
        req: { crewNamed: 'Aurel', species: 'halene' },
        then: {
          text: `{sp:halene} lays their long silver hands on the cracked drive coupling and holds them there, and the coupling warms, and holds. "It isn't magic," Aurel says, embarrassed by the children staring. "I'm just a battery with opinions."

The family limps on under its own power. The provost, impressed, pays you for the inspiration.`,
          effects: { scrap: 10, rep: { choral: 1 }, flag: 'seven_tones.ribbon' },
        },
      },
    ],
  },
  {
    id: 'seven_tones.vesperine',
    title: 'Vesperine',
    speaker: { name: 'Abbess Corisande', species: 'sapien', faction: 'choral' },
    text: `Vesperine is a dead white moon with a bell-tower on its night side: Vyrnari ceramic, three hundred metres tall, older than every language spoken in the Reach. The bell at its top has no clapper. It rings only when a Choir sings to it. Pilgrims have tied so many ribbons to its railings that from orbit the tower looks furred.

It is on fire.

A scarred cutter — three gold burn-scars where a name should be — is making slow, careful passes, dropping silence-charges on the tower's base. Abbess Corisande's voice comes over every channel at once: "Antiphon! There are forty pilgrims and nine children in the undercroft. Please. *Please.*"

On the cutter's hull, your sensors read a transponder that has been deliberately burned to a single word: CINDER-CROWN.`,
    choices: [
      {
        text: 'Engage the Cinder-Crown. Drive it off the shrine.',
        then: {
          text: `You put the Antiphon between the scarred cutter and the tower. On an open channel, a man's voice — gentle, tired — says, "Pilgrim, turn away. I don't want to hurt you. I only want the bell."`,
          fight: { faction: 'unmade', template: 'bomber', name: 'Cinder-Crown', strength: 0, surrender: true, crew: ['sapien', 'cindral', 'ombrel'] },
          win: { next: 'seven_tones.vesperine_sung' },
          surrender: {
            text: `The cutter's guns go cold. The gentle voice again: "This is Deacon Moro of the Cinder-Crown. We yield. Do what you want with us. Only — the bell. Please understand what you're about to do with it."`,
            choices: [
              {
                text: 'Let the deacon go. Tell him to carry a message: the shrine is defended.',
                then: {
                  text: `Moro is quiet for a moment. "You're kind," he says, "and you're wrong, and I hope I'm the one who's wrong instead." The Cinder-Crown limps into the dark. Ilse watches it go with an expression you can't read.`,
                  effects: { flag: 'seven_tones.spared_moro', meta: 'seven_tones.spared_moro', rep: { unmade: 1 } },
                  next: 'seven_tones.vesperine_sung',
                },
              },
              {
                text: 'Hold the Cinder-Crown for the Order\'s wardens.',
                then: {
                  text: `A Choral cutter arrives within the hour to take the Cinder-Crown under tow. Through the viewport you watch Deacon Moro being led across, hands bound in prayer-cord. He looks up at the burning tower the whole way, his lips moving.`,
                  effects: { flag: 'seven_tones.moro_held', rep: { choral: 2, unmade: -1 }, scrap: 15 },
                  next: 'seven_tones.vesperine_sung',
                },
              },
            ],
          },
          fled: {
            text: `You break off. The Cinder-Crown finishes its work in the quiet afterwards. When you return, the tower is a white stump and the undercroft is a grave with nine small coats folded at the door.`,
            effects: { flag: 'seven_tones.vesperine_lost', rep: { choral: -2 } },
            next: 'seven_tones.vesperine_ruin',
          },
        },
      },
      {
        text: '(Echo Lens) Read the cutter\'s drop pattern through the Lens and intercept the charges.',
        req: { system: 'echolens' },
        then: {
          text: `Through the Lens the Cinder-Crown's bombing run is a melody, and melodies repeat. You slide the Antiphon under the third charge before it falls and take it on your own shields. The hull screams. The tower does not.

The Cinder-Crown's gunner swears, audibly, on an open channel. Then they come for you instead.`,
          effects: { hull: -3 },
          fight: { faction: 'unmade', template: 'bomber', name: 'Cinder-Crown', strength: -1, surrender: true, crew: ['sapien', 'cindral', 'ombrel'] },
          win: { next: 'seven_tones.vesperine_sung' },
          surrender: {
            text: `Deacon Moro yields. "Go on, then," he says. "Sing it. I'll pray you're right." You let the scarred cutter go; there is no brig aboard a pilgrim ship. Through the Lens, Ilse watches it limp away with an expression you can't read.`,
            effects: { flag: 'seven_tones.spared_moro', meta: 'seven_tones.spared_moro' },
            next: 'seven_tones.vesperine_sung',
          },
        },
      },
      {
        text: '(Choir) Have Ilse sing the bell awake now, under fire.',
        req: { crewNamed: 'Ilse', species: 'choir' },
        random: [
          {
            weight: 2,
            text: `{sp:choir} opens the Lens and sings. The bell answers from three hundred metres up, a note so deep it is felt in the teeth. On the Cinder-Crown, somebody hears it — really hears it — and the bombing run falters, and stops.

"Oh," says the gentle voice on the open channel. Just that. Then the scarred cutter turns and jumps.`,
            effects: { flag: ['seven_tones.vesperine_held', 'seven_tones.sang_under_fire'], counter: { 'seven_tones.ilse_toll': 1, 'seven_tones.shrines': 1 }, rep: { choral: 2 } },
            next: 'seven_tones.vesperine_after',
          },
          {
            weight: 1,
            text: `{sp:choir} sings, and the bell answers, and on the Cinder-Crown somebody decides that a bell that can be heard from orbit has to be silenced faster. The cutter turns its guns on the Antiphon.`,
            fight: { faction: 'unmade', template: 'bomber', name: 'Cinder-Crown', strength: 0, surrender: true, crew: ['sapien', 'cindral', 'ombrel'] },
            win: { next: 'seven_tones.vesperine_sung' },
            surrender: {
              text: `"We yield," says the deacon, and his voice is shaking. "Echo keep you, we yield. Only — think about what the bell costs her." You let the scarred cutter go. There is no brig aboard a pilgrim ship, and you have a bell to finish.`,
              effects: { flag: 'seven_tones.spared_moro', meta: 'seven_tones.spared_moro' },
              next: 'seven_tones.vesperine_sung',
            },
          },
        ],
      },
      {
        text: 'Forget the tower. Get the pilgrims and children out of the undercroft.',
        then: {
          text: `You land on the moon's night side under falling ash and run the pilgrims up your ramp in fours. Calla carries two children at once in a cradle of light. Abbess Corisande comes last, carrying the shrine's register.

Above you, the Cinder-Crown finishes its work unhindered. When it leaves, the tower is a white stump. Everyone in the undercroft is alive.`,
          effects: { flag: ['seven_tones.vesperine_lost', 'seven_tones.saved_pilgrims'], rep: { choral: 1 }, crew: { species: 'halene', name: 'Novice Bren' }, log: 'Saved Vesperine\'s pilgrims; the shrine-tower fell.' },
          next: 'seven_tones.vesperine_ruin',
        },
      },
    ],
  },
  {
    id: 'seven_tones.vesperine_sung',
    title: 'The First Tone',
    text: `The fires on the tower's base gutter out. Abbess Corisande leads the pilgrims up out of the undercroft, coughing, singing already.

Ilse climbs the three hundred metres of stair alone, which is the rite. You watch through the Lens. At the top she puts both hands on the clapperless bell and sings the First Tone — a note the Codex says no living throat was built to make. Hers makes it.

The bell rings. Across the Reach, every Choir aboard every ship stops what they are doing and turns toward Vesperine. The Gate at the edge of the system, which has been stuttering for a year, steadies like a held breath.

When Ilse comes down, she is smiling, and she is crying, and she cannot say why.`,
    choices: [
      {
        text: 'Ask the Abbess for the shrine\'s blessing on the voyage.',
        req: { notMeta: 'heresy.vesperine_evacuated' },
        then: {
          text: `Corisande ties a ribbon to the Antiphon's Lens-spire with her own hands. "There," she says. "Now every shrine will know you've been to the first." The pilgrims stock your hold with what little they have.`,
          effects: { flag: 'seven_tones.vesperine_held', counter: { 'seven_tones.ilse_toll': 1, 'seven_tones.shrines': 1 }, rep: { choral: 2 }, loot: 'low' },
        },
      },
      {
        text: 'Ask the Abbess whether the Unmade have ever come before.',
        req: { meta: 'heresy.vesperine_evacuated' },
        then: {
          text: `"Once," Corisande says, surprising you. "Years ago — or it feels like years. A scarred ship hailed us an hour before the bombs and begged us to run. We ran. The bell burned anyway." She frowns at the unburned tower as if it is the dream. "I don't know why I remember it so clearly. Perhaps I'm only tired."

She ties a ribbon to your Lens-spire, all the same.`,
          effects: { flag: 'seven_tones.vesperine_held', counter: { 'seven_tones.ilse_toll': 1, 'seven_tones.shrines': 1 }, rep: { choral: 2 }, loot: 'low' },
        },
      },
      {
        text: '(Choir) Ask Ilse what she heard at the top of the stairs.',
        req: { crewNamed: 'Ilse', species: 'choir' },
        then: {
          text: `"Everyone," {sp:choir} says. "Thousands of them, all at once, and all of them so *glad* to hear a living voice." She wipes her face. "And then the door closed again, and I was on the stairs, and I was — lighter. Like I'd put something down."

She laughs. "Probably just the climb."`,
          effects: { flag: ['seven_tones.vesperine_held', 'seven_tones.ilse_lighter'], counter: { 'seven_tones.ilse_toll': 1, 'seven_tones.shrines': 1 }, rep: { choral: 1 } },
        },
      },
    ],
  },
  {
    id: 'seven_tones.vesperine_after',
    title: 'The Bell Rings',
    text: `The bell is still ringing when the Cinder-Crown jumps. It rings for an hour — far longer than any bell should — and the pilgrims come up out of the undercroft singing along to it.

Ilse sits on the Lens-room floor with her back against the spire and her eyes closed. "That's one," she says. "One of seven. I sang it from orbit, Captain. Nobody's done that since the Vyrnari." She opens her eyes. "I can't remember the name of the street I grew up on. Isn't that funny? I could a minute ago."`,
    choices: [
      {
        text: 'Tell her she\'s exhausted. Make her sleep.',
        then: {
          text: `She sleeps fourteen hours. When she wakes she remembers the street — or says she does. Abbess Corisande ties a ribbon to the Antiphon's spire, and the pilgrims fill your hold.`,
          effects: { loot: 'low', rep: { choral: 1 } },
        },
      },
      {
        text: 'Write down what she just said. Date it.',
        then: {
          text: `You write it in the margin of the ship's log: *After Vesperine — I. forgot her street.* It feels like a betrayal to write it, and a worse one not to. Ilse watches you do it and doesn't object.`,
          effects: { flag: 'seven_tones.kept_record', loot: 'low' },
        },
      },
    ],
  },
  {
    id: 'seven_tones.vesperine_ruin',
    title: 'A Broken Bell',
    text: `The tower is a stump of white ceramic, cracked to the root. The bell lies in the ash at its foot, split almost in two, ribbons still tied to its rim.

Abbess Corisande stands beside it with the register clutched to her chest. "It's still a shrine," she says, as if daring you to disagree. "The Codex says the First Tone lives in the stone, not the tower. A broken bell still rings."

Ilse kneels in the ash and puts her hands on the cracked bronze.`,
    choices: [
      {
        text: 'Let Ilse try to sing the broken bell.',
        then: {
          text: `It takes her three hours. The note that comes out of the bell is cracked, doubled, wrong — and then, at the very end, right. The Gate at the system's edge steadies. Barely.

Ilse has to be carried back to the ship. She keeps asking Calla what her mother's name was.`,
          effects: { counter: { 'seven_tones.ilse_toll': 1, 'seven_tones.shrines': 1 }, hurtCrew: 10, rep: { choral: 1 }, flag: 'seven_tones.broken_bell' },
        },
      },
      {
        text: 'Leave it. Shrine I is lost; carry the pilgrims to safety and go on.',
        then: {
          text: `You fly the survivors to a Chorus House on the pilgrim lane. The Abbess writes to the Hymnal that Vesperine has fallen. The reply comes back within the day, in Anselm's own hand: *Continue. The First Tone will forgive.*

Ilse reads it twice and says nothing.`,
          effects: { rep: { choral: -1 }, scrap: 15, flag: 'seven_tones.skipped_first' },
        },
      },
    ],
  },
];

// ───────────────────────────── Sector 2 — The Pilgrim Road ─────────────────────────────

const S2: EventDef[] = [
  {
    id: 'seven_tones.what_the_bell_took',
    title: 'What the Bell Took',
    text: `Two days out from Vesperine, Calla asks to see you privately, which the Seren has never done before.

"Ilse's field is different," they say. Seren feel the bodies around them the way you feel warmth: as a constant, quiet sense. "Not sick. Not injured. *Less.* As if someone took a little of the colour out of her." Their light flickers. "She sang beautifully. I don't think a shrine should take something away to make a sound like that."

Down the corridor, Ilse is in the galley, laughing at something Aurel said, absolutely herself.`,
    choices: [
      {
        text: 'Tell Ilse what Calla felt.',
        then: {
          text: `Ilse listens, and nods, and thanks Calla — then goes to the Lens room and does not come out for an evening. When she does, she says, "If it takes a little, I have a little to give. The Gates have been starving for forty years." She means it. That is the frightening part.`,
          effects: { flag: 'seven_tones.ilse_warned' },
        },
      },
      {
        text: 'Write to the Hymnal and ask what the rite costs a singer.',
        then: {
          text: `The answer comes from a junior archivist, not from Anselm: *The rite asks of the singer only devotion. The Codex is clear. Blessings on your road.*

Calla reads it over your shoulder. "That is a sentence written by someone who was told what to write," the Seren says.`,
          effects: { flag: 'seven_tones.asked_cost', rep: { choral: -1 } },
        },
      },
      {
        text: 'Say nothing. One shrine is not a pattern.',
        then: {
          text: `Calla dims, and accepts it, and goes back to the medbay. That night you hear Ilse singing the First Tone softly to herself in the Lens room, over and over, as if checking she still knows it.`,
          effects: { flag: 'seven_tones.kept_silent' },
        },
      },
      {
        text: '(Medbay) Run every scan the medbay has on Ilse.',
        req: { system: 'medbay' },
        then: {
          text: `The scans show nothing. Perfect health. But Calla notices that the scans from before Vesperine show something the new ones do not: a faint Echo-trace in Ilse's neural record, the signature every Choir carries from birth. It has thinned by a seventh.

"A seventh," Aurel repeats, very quietly.`,
          effects: { flag: ['seven_tones.ilse_warned', 'seven_tones.seventh_measured'] },
        },
      },
    ],
  },
  {
    id: 'seven_tones.derelict',
    title: 'The Derelict Shrine',
    text: `Shrine II is not a place. It is a ship: the *Lantern of Oss*, a mobile shrine built by the Order three centuries ago to carry the Second Tone between the Crèche Worlds. Somebody gutted it a decade ago. It drifts on a slow tumble, dark, hull open to space in four places.

Your sensors find one warm body aboard. Small. Hiding in the shrine-chapel at the heart of the wreck, behind a door welded shut from the inside.

Ilse goes to the Lens and comes back pale. "There's a Whisperborn on that ship," she says. "A child. She's been dreaming about us. She knew the Antiphon's name before we were close enough to broadcast it."`,
    choices: [
      {
        text: 'Board the Lantern. Find the child, then sing the shrine.',
        then: { next: 'seven_tones.linnet' },
      },
      {
        text: '(Ombrel) Send someone through the welded door instead of cutting it.',
        req: { species: 'ombrel' },
        then: {
          text: `{sp:ombrel} slips through the bulkhead like a draught and sits down on the chapel floor, cross-legged, a careful distance from the child. They talk for an hour about nothing. Then the child cuts her own welds.`,
          effects: { flag: 'seven_tones.gentle_boarding' },
          next: 'seven_tones.linnet',
        },
      },
      {
        text: '(Seren) Let Calla go first. Nobody is afraid of a Seren.',
        req: { crewNamed: 'Calla', species: 'seren' },
        then: {
          text: `{sp:seren} drifts down the Lantern's dark spine like a lamp. Through the chapel door you hear a child's voice say, "You're the warm one. I dreamed you." The welds come away from the inside, one by one.`,
          effects: { flag: 'seven_tones.gentle_boarding' },
          next: 'seven_tones.linnet',
        },
      },
    ],
  },
  {
    id: 'seven_tones.linnet',
    title: 'Linnet',
    speaker: { name: 'Linnet', species: 'whisperborn', faction: 'choral' },
    text: `Her name is Linnet. She is eleven. Her eyes have the faint double-focus of all Whisperborn — as if looking at you and at something slightly to your left. She has been living on the Lantern for nineteen days on ration bars and condensation.

"The Chorus House on Merrin burned," she says. "The scarred ships came for the Whisperborn. I ran." She looks at Ilse. "I dreamed you'd sing the Second Tone here and it would hurt you a little. I'm sorry. I didn't know who to tell."

The Order's protocol is clear: Whisperborn are to be delivered to a Chorus House for sheltering. The nearest one that hasn't burned is two sectors back. Linnet is holding the hem of Calla's light like a sleeve.`,
    choices: [
      {
        text: 'She stays aboard. The Antiphon is as safe as anywhere now.',
        then: {
          text: `Linnet takes the bunk nobody wanted, beside the Lens room, and is asleep within minutes for the first time in nineteen days. Aurel rigs a curtain. Calla stays nearby all night.

Ilse sings the Second Tone in the Lantern's ruined chapel alone. It does hurt her a little. Linnet, asleep, says "sorry" in her dream.`,
          effects: { crew: { species: 'whisperborn', name: 'Linnet' }, flag: 'seven_tones.whisperborn', counter: { 'seven_tones.ilse_toll': 1, 'seven_tones.shrines': 1 }, rep: { choral: -1 }, log: 'Took the Whisperborn child Linnet aboard against Order protocol.' },
        },
      },
      {
        text: 'Follow protocol. Signal the Order to collect her.',
        then: {
          text: `A Choral courier arrives within the day: two kind cantors and a cot with clean sheets. Linnet goes with them without a fuss, which is somehow worse. At the airlock she turns to Ilse.

"It's going to want all of you at the end," she says. "The last one. Don't let him tell you it's beautiful."

Ilse sings the Second Tone in the empty chapel. Her hands shake afterwards.`,
          effects: { flag: 'seven_tones.linnet_to_order', counter: { 'seven_tones.ilse_toll': 1, 'seven_tones.shrines': 1 }, rep: { choral: 2 }, loot: 'mid' },
        },
      },
      {
        text: 'Ask Linnet how she escaped the scarred ships.',
        req: { meta: 'heresy.spared_whisperborn' },
        then: {
          text: `"One of them let me go," Linnet says. "A dark ship with gold scars. A man with a gentle voice came into the chapel where I was hiding and he stood there a long time. Then he said, *Stay on the Lantern. A pilgrim ship with a listening Lens is coming.* And he left." She frowns. "He knew you were coming before I did."

She asks to stay with you. You don't have the heart to refuse.`,
          effects: { crew: { species: 'whisperborn', name: 'Linnet' }, flag: ['seven_tones.whisperborn', 'seven_tones.knows_moro_mercy'], counter: { 'seven_tones.ilse_toll': 1, 'seven_tones.shrines': 1 }, rep: { unmade: 1 } },
        },
      },
      {
        text: '(Choir) Let Ilse ask Linnet what else she dreamed.',
        req: { crewNamed: 'Ilse', species: 'choir' },
        then: {
          text: `Linnet and {sp:choir} sit knee to knee in the dark chapel, two Echo-listeners speaking the shorthand of people who hear the dead. Afterwards Ilse is very quiet.

"She says there's a woman with no heartbeat who used to lead the Order," Ilse reports. "She says the woman is waiting for us in the Quieted Systems, and that she'll tell the truth, and that it'll be the worst thing we ever hear." Linnet stays aboard. Ilse insists.`,
          effects: { crew: { species: 'whisperborn', name: 'Linnet' }, flag: ['seven_tones.whisperborn', 'seven_tones.linnet_prophecy'], counter: { 'seven_tones.ilse_toll': 1, 'seven_tones.shrines': 1 } },
        },
      },
    ],
  },
];

// ───────────────────────────── Sector 3 — The Tollway ─────────────────────────────

const S3: EventDef[] = [
  {
    id: 'seven_tones.pamphleteer',
    title: 'The Pamphleteer',
    speaker: { name: 'Hollin Mar', species: 'sapien', faction: 'unmade' },
    text: `The free-port at Brennock Gate is all neon and customs queues. On the promenade, under a Verge sign promising *Fair Tolls, Fair Passage*, a thin man in grey is handing out pamphlets. Nobody stops him. The Unmade's preaching cells and bombing cells loathe each other, and the Verge knows which kind is which.

The pamphlet's cover reads: *They tell you to listen. They don't tell you what listening costs.*

He sees the ribbon on your Lens-spire and comes straight to your berth. "Antiphon," he says pleasantly. "My name is Hollin Mar. I'm not here to hurt you. I'm here to ask your cantor one question, and then I'll go."`,
    choices: [
      {
        text: 'Let him ask his question.',
        then: {
          text: `Hollin Mar looks past you at Ilse. "Cantor. After your first shrine — what did you forget?"

Ilse opens her mouth to say *nothing*, and doesn't. The silence goes on too long. Hollin nods, sadly, as if he has heard that silence many times. "That's all," he says. "I'm sorry." He leaves a pamphlet on the ramp and walks away.`,
          effects: { flag: 'seven_tones.heard_pamphlet', rep: { unmade: 1 } },
        },
      },
      {
        text: 'Call port security. The Verge pays bounties on Unmade.',
        then: {
          text: `Two customs officers walk him off the promenade. He doesn't resist. As they pass, he says to Ilse, quite gently, "Count what you've lost, Cantor. Count it every night." The bounty is generous. Ilse doesn't look at the scrap when you divide it.`,
          effects: { scrap: 35, rep: { verge: 1, unmade: -1 }, flag: 'seven_tones.turned_in_preacher' },
        },
      },
      {
        text: '(Choir) Let Ilse answer him herself.',
        req: { crewNamed: 'Ilse', species: 'choir' },
        then: {
          text: `"I forgot my street," {sp:choir} says, chin up. "I forgot my mother's name for an hour. And I heard ten thousand voices say thank you. You've never heard one of them, have you, Hollin Mar?"

The preacher bows his head. "No. I only buried the people who did." He gives her the pamphlet anyway. She keeps it.`,
          effects: { flag: ['seven_tones.heard_pamphlet', 'seven_tones.ilse_defiant'] },
        },
      },
      {
        text: 'Take the pamphlet. Send him on his way.',
        then: {
          text: `He goes without argument. The pamphlet is beautifully argued and unbearable to finish: the Vyrnari closed the doors to save us, and every hymn the Order sings is a hand on the latch. Someone leaves it in the galley. Over the next week, every member of the crew reads it, and nobody admits to it.`,
          effects: { flag: 'seven_tones.heard_pamphlet' },
        },
      },
    ],
  },
  {
    id: 'seven_tones.hands',
    title: 'Ilse\'s Hands',
    text: `You find a tuning-pin on the Lens-room floor. Then another. Ilse is sitting under the spire with a reliquary in her lap, trying to set the pins for the Third Tone, and her hands will not stop shaking.

"It's nothing," she says, before you can speak. "It's the Tollway. The Echo's thin out here, all this Verge machinery. I'm out of practice." She drops a third pin. Calla, in the doorway, says nothing at all, which is how you know it is something.

"Don't give it to someone else," Ilse says, without looking up. "Please. Shrine III is mine. I've been preparing for it since I was nine."`,
    choices: [
      {
        text: 'Promise her she\'ll sing Shrine III.',
        then: {
          text: `She lets out a breath she seems to have been holding since Vesperine. "Thank you." You help her set the pins; your hands are steady enough for both of you. Calla watches the two of you work and dims, slowly, like a lamp being turned down for the night.`,
          effects: { flag: 'seven_tones.promised_ilse' },
        },
      },
      {
        text: 'Tell her someone else should sing the next one.',
        then: {
          text: `Ilse goes very still. "Who? Aurel? Calla can't sing a note." Then, more quietly: "You think it's taking something." You tell her what Calla felt, what the medbay may or may not have seen. She listens to all of it. "Then let it," she says at last. But she does not argue when you put Aurel's name in the log beside *Shrine III*.`,
          effects: { flag: ['seven_tones.ilse_rested', 'seven_tones.ilse_warned'] },
        },
      },
      {
        text: '(Seren) Ask Calla to hold Ilse\'s field while she practises.',
        req: { crewNamed: 'Calla', species: 'seren' },
        then: {
          text: `{sp:seren} settles beside the cantor and lets their light spread over her like a blanket. Ilse's hands steady. She sets every pin perfectly. Afterwards Calla is grey and exhausted.

"I can hold her together," the Seren tells you later. "I cannot give back what the shrines take. Nobody can. Please understand the difference."`,
          effects: { flag: ['seven_tones.calla_holds', 'seven_tones.ilse_warned'], mods: { crewHeal: 10 } },
        },
      },
      {
        text: '(Halene) Aurel offers to share the pins with her — two singers, one rite.',
        req: { crewNamed: 'Aurel', species: 'halene' },
        then: {
          text: `"The Codex doesn't forbid it," {sp:halene} says. "It just doesn't mention it. Which, in my experience, means someone once tried it and didn't write it down." Ilse laughs for the first time in days. They practise the Third Tone together until the spire rings in two keys at once.`,
          effects: { flag: 'seven_tones.duet', counter: { 'seven_tones.voices': 1 } },
        },
      },
    ],
  },
  {
    id: 'seven_tones.tolls',
    title: 'Shrine of Tolls',
    speaker: { name: 'Toll-Master Quillon Ardent', species: 'sapien', faction: 'verge' },
    text: `Shrine III is a Vyrnari obelisk, black and faintly warm, standing in the core of Fairhaven Exchange — a Verge toll station built directly around it two centuries ago because the obelisk kept the local Gate's harmonics unusually stable. The Verge put a counting-house on top of it.

Toll-Master Quillon Ardent receives you in an office lined with ledgers. "Access to the core is restricted," he says. "Not for piety. For accounting. That stone is the only reason my Gate still works, and I won't have pilgrims poking it."

He steeples his fingers. "However. Sixty scrap covers the inconvenience. Or — I'm told your cantor can sing the Third Tone. The Verge would pay handsomely for a recording."`,
    choices: [
      {
        text: 'Pay the toll. (60 scrap)',
        req: { scrap: 60 },
        then: {
          text: `Ardent counts it twice and stamps a chit. "A pleasure doing business with the faithful." A clerk walks you down nine decks of counting-floors to a quiet room where the obelisk stands, ringed by velvet rope.`,
          effects: { scrap: -60, rep: { verge: 1 } },
          next: 'seven_tones.third_tone',
        },
      },
      {
        text: 'Sell him the recording. Let the Verge have the Tone.',
        then: {
          text: `Ardent's recording team is efficient and polite. They wire the obelisk room with microphones. "The Gate-Mending Consortium has been trying to tune a resonator to the shrine frequencies for years," he says, delighted. "Imagine: a Gate sung back by machine, on schedule, for a fee."

Ilse looks at you as if you've sold a relative. Perhaps you have.`,
          effects: { scrap: 40, rep: { verge: 2, choral: -1 }, flag: 'seven_tones.sold_tone', log: 'Sold a recording of the Third Tone to the Verge.' },
          next: 'seven_tones.third_tone',
        },
      },
      {
        text: '(Veil) Veil the Antiphon, dock at a maintenance lock, and walk in.',
        req: { system: 'cloaking' },
        then: {
          text: `The Veil holds for eleven seconds — long enough to kiss a maintenance airlock nobody watches. You walk through nine decks of counting-floors in pilgrim robes, and nobody looks twice at another tired believer. The obelisk room's velvet rope is not alarmed. The Verge never imagined anyone would want in for free.`,
          effects: { flag: 'seven_tones.snuck_tolls' },
          next: 'seven_tones.third_tone',
        },
      },
      {
        text: '(Ombrel) Send someone through the walls to open the core from inside.',
        req: { species: 'ombrel' },
        then: {
          text: `{sp:ombrel} walks straight through Fairhaven's hull plating and nine decks of ledger-vaults, unseen by sensors that were never built to see them. Twenty minutes later a service hatch in the core quietly unlocks itself.`,
          effects: { flag: 'seven_tones.snuck_tolls' },
          next: 'seven_tones.third_tone',
        },
      },
      {
        text: 'Refuse. Take the core by force.',
        then: {
          text: `Ardent sighs and presses a button. "The Verge doesn't run warships, Captain. We rent them." A privateer cutter detaches from the station's underside, guns warming. Ilse, at the Lens, says quietly, "The stone doesn't care who owns the room."`,
          fight: { faction: 'verge', template: 'gunship', name: 'Fair Margin', strength: 1, surrender: true },
          win: { text: `The privateer breaks apart against Fairhaven's docking ring. The station opens the core to you without further discussion, and closes its stores to you forever. Toll-Master Ardent watches from his office window, already drafting the invoice.`, effects: { rep: { verge: -3 } }, next: 'seven_tones.third_tone' },
          surrender: { text: `The privateer's captain yields with professional speed, and Ardent, recalculating, opens the core. "Consider it a donation to the faith," he says through his teeth. "I'll be claiming it against tax." A clerk walks you down to the obelisk.`, effects: { rep: { verge: -2 } }, next: 'seven_tones.third_tone' },
        },
      },
    ],
  },
  {
    id: 'seven_tones.third_tone',
    title: 'The Third Tone',
    text: `The obelisk is warm to the touch, like something asleep. Around it, through the counting-house walls, you can hear the station's tally-machines clicking and the distant thrum of the Gate.

The Third Tone is lower than the First, and longer. The Codex says it must be held for the length of one breath of a Vyrnari, which the Codex does not define. Ilse thinks it means about four minutes.

Someone has to stand at the stone and sing it.`,
    choices: [
      {
        text: 'Ilse sings, as she always has.',
        req: { crewNamed: 'Ilse', species: 'choir', notFlag: 'seven_tones.ilse_rested' },
        then: {
          text: `{sp:choir} holds the note for four minutes and eleven seconds. Every tally-machine on Fairhaven stops at once. When the note ends, the Gate outside is humming in perfect pitch for the first time in a decade, and Ilse has to sit down on the floor.

"What's the name of this ship?" she asks, and then, "No — I know. I know. Antiphon."`,
          effects: { counter: { 'seven_tones.ilse_toll': 1, 'seven_tones.shrines': 1 }, rep: { choral: 1 } },
        },
      },
      {
        text: '(Halene) Aurel sings it.',
        req: { crewNamed: 'Aurel', species: 'halene' },
        then: {
          text: `{sp:halene} is not Choir, and their voice is thin and dry, and the obelisk does not care. It drinks the note anyway. Halfway through, every light on Fairhaven dims — Aurel's body is pouring its strange current into the stone along with the sound.

When they finish, they are grey to the lips. "Well," Aurel says. "That's one way to find out if we're descended from them." They do not explain what they found out.`,
          effects: { counter: { 'seven_tones.shrines': 1, 'seven_tones.aurel_toll': 1 }, flag: 'seven_tones.aurel_sang', hurtCrew: 5 },
        },
      },
      {
        text: 'Sing it together, all of you — Ilse leading.',
        req: { any: [{ flag: 'seven_tones.duet' }, { flag: 'seven_tones.ilse_warned' }] },
        then: {
          text: `It is not beautiful. Calla's voice is a hum, yours is worse, and Aurel keeps drifting sharp. But the obelisk takes all of it, and when the Gate steadies, nobody has to sit down on the floor. Everybody is a little dizzy. Everybody has misplaced something small — a word, a birthday, a song from childhood.

"A little from each," Ilse says, wondering. "Not all from one."`,
          effects: { counter: { 'seven_tones.shrines': 1, 'seven_tones.voices': 1 }, hurtCrew: 12, flag: 'seven_tones.shared_third' },
        },
      },
      {
        text: '(Whisperborn) Linnet asks to sing it.',
        req: { crewNamed: 'Linnet', species: 'whisperborn', flag: 'seven_tones.whisperborn' },
        then: {
          text: `Linnet's voice is a child's voice, high and wavering, and the obelisk rings like a struck glass. She sings it in two minutes instead of four — "I saw the end of it," she explains — and the Gate outside steadies all the same.

Afterwards she sits on your knee and asks if she was good. Then she asks who you are.`,
          effects: { counter: { 'seven_tones.shrines': 1 }, flag: 'seven_tones.linnet_sang' },
        },
      },
      {
        text: 'Sing it yourself. Badly.',
        then: {
          text: `You are no Choir. Your voice cracks twice. The obelisk takes the note anyway, patient as a tollkeeper, and the Gate outside steadies a fraction.

On the way back to the ship you realise you cannot remember the face of the first person you ever loved. You remember that there was one. That is all.`,
          effects: { counter: { 'seven_tones.shrines': 1, 'seven_tones.voices': 1 }, flag: 'seven_tones.captain_sang' },
        },
      },
    ],
  },
];

// ───────────────────────────── Sector 4 — Tholai ─────────────────────────────

const S4: EventDef[] = [
  {
    id: 'seven_tones.volunteer',
    title: 'The Volunteer',
    speaker: { name: 'Brother Teodor', species: 'sapien', faction: 'choral' },
    text: `A pilgrim barge in Tholai's shallows signals you with a hand-lamp, which is how you know it is serious. A broad, quiet Sapien in a deacon's grey climbs aboard without being invited and sits down on your galley bench as if he has been walking toward it for years.

"Brother Teodor," he says. "From Merrin. The Gate there sealed in spring. My wife and my sons were on the other side of it, visiting her mother." He folds his hands. "I'm told the Antiphon is singing the shrines. I'm told it's costing your cantor. I'm not Choir, but I can carry a tune. Let me pay some of it."

He says it the way other men ask for a drink.`,
    choices: [
      {
        text: 'Take him aboard. Every voice matters.',
        then: {
          text: `Teodor stows a single bag and spends his first evening scrubbing the galley, which nobody asked him to do. Ilse sits with him late into the night. In the morning she says, "He doesn't want to die. He wants to be useful. Those look similar from outside." You hope she's right.`,
          effects: { crew: { species: 'sapien', name: 'Brother Teodor' }, flag: 'seven_tones.teodor', counter: { 'seven_tones.voices': 1 }, log: 'Brother Teodor of Merrin joined as a volunteer voice.' },
        },
      },
      {
        text: 'Refuse. Grief isn\'t consent.',
        then: {
          text: `He doesn't argue. He thanks you for the tea and climbs back down to his barge. "If you change your mind," he says, "I'll be at every shrine you go to. I'm not hard to find." It is not a threat. It is worse: it is a promise.`,
          effects: { flag: 'seven_tones.refused_teodor', rep: { choral: -1 } },
        },
      },
      {
        text: '(Seren) Ask Calla what they feel in him.',
        req: { crewNamed: 'Calla', species: 'seren' },
        then: {
          text: `{sp:seren} rests near Teodor for a long minute. Then, to you, in the corridor: "A great deal of pain, and no despair. He is not looking for a door out. He is looking for something to hold up." The Seren's light steadies. "I would take him. I would watch him."

You take him.`,
          effects: { crew: { species: 'sapien', name: 'Brother Teodor' }, flag: ['seven_tones.teodor', 'seven_tones.teodor_vouched'], counter: { 'seven_tones.voices': 1 } },
        },
      },
    ],
  },
  {
    id: 'seven_tones.elders_map',
    title: 'The Elder\'s Map',
    speaker: { name: 'Elder Isaven', species: 'yssari', faction: 'choral' },
    text: `The Chorus House on Tholai is half underwater, its lower halls flooded on purpose so the Yssari keepers can swim the archives. Elder Isaven is a hundred and forty, blind, her bioluminescence faded to a slow grey pulse. She keeps the Codex's sealed annex: the last four shrines.

She gives them to you without ceremony. Seln, in the Quieted Systems. Harrow, the Ash Shrine, which the Unmade burned. A spire in the Quarantine where the Wardens sleep. Ilanthe, the great Gate, last of all.

Then she turns her blind face toward Ilse. "You've sung three," she says. "Have they told you yet what that costs? No. Of course not." She lifts a sheet of etched shell from the water. "Here is the oldest line in the annex. It is not a hymn. It is a confession. *We are the door.*"`,
    choices: [
      {
        text: 'Ask her plainly what happens to a singer.',
        then: {
          text: `"Every shrine keeps a little of the voice that wakes it," Isaven says. "That is how a shrine holds — the voice stays in the stone, and joins the others there. Sing seven, and nothing is left to come home." Her pulse slows. "Eight years ago Anselm tested the rite at a minor shrine on Corvel. A cantor named Elias Moro sang it. He never spoke again, and he died within the year, and the Order called it an ascension. Elias had a husband. The husband did not agree."`,
          effects: { codex: 'truth.2', flag: ['seven_tones.cost_known', 'seven_tones.knows_elias'], log: 'Learned what the shrines cost their singers.' },
        },
      },
      {
        text: 'Ask whether the cost can be shared.',
        then: {
          text: `For the first time, Isaven smiles. "Ah. Someone has been thinking." She swims a slow circle. "The oldest rites were choirs. Forty voices, a hundred, each giving a little to the stone, none giving everything. The Order stopped teaching it three centuries ago. Too slow. Too many people to persuade." She presses the shell into your hands. "Persuade them anyway."`,
          effects: { codex: 'truth.2', flag: ['seven_tones.cost_known', 'seven_tones.chorus_idea'], counter: { 'seven_tones.voices': 1 } },
        },
      },
      {
        text: '(Choir) Let Ilse read the shell herself.',
        req: { crewNamed: 'Ilse', species: 'choir' },
        then: {
          text: `{sp:choir} runs her fingers over the etched lines and goes white. "It's not a confession," she whispers. "It's a *roll call*. These are names. They became the door, Captain. All of them. The Vyrnari didn't leave — they're the thing I've been singing to." She laughs, horribly. "And every time I sing, I'm taking my place in the line."

She does not cry. You almost wish she would.`,
          effects: { codex: 'truth.2', flag: ['seven_tones.cost_known', 'seven_tones.ilse_knows'] },
        },
      },
      {
        text: '(Whisperborn) Linnet has gone very quiet. Ask her why.',
        req: { crewNamed: 'Linnet', species: 'whisperborn', flag: 'seven_tones.whisperborn' },
        then: {
          text: `"I told you," Linnet says. "On the Lantern. I said it would want all of her at the end." She holds Isaven's cold hand. "The old lady's right. They're the door. They're so tired of being the door." She turns her double-focused eyes on you. "I could help hold it. I'm mostly door already. That's what Whisperborn are."`,
          effects: { codex: 'truth.2', flag: ['seven_tones.cost_known', 'seven_tones.linnet_offers'] },
        },
      },
    ],
  },
];

// ───────────────────────────── Sector 5 — The Quieted Systems ─────────────────────────────

const S5: EventDef[] = [
  {
    id: 'seven_tones.shrine_four',
    title: 'The Quieted Shrine',
    speaker: { name: 'Hearth-keeper Ottoline Brask', species: 'sapien', faction: 'unmade' },
    text: `Seln's Gate was killed nine years ago — not by the Collapse, but by the Unmade, deliberately, with a cutter full of hush-charges. Three thousand people live behind it now, in domed gardens on a cold moon, listening to a slow radio that only reaches the next system.

Shrine IV stands in the dead Gate's anchor station: a Vyrnari plinth under a skin of frost. Hearth-keeper Ottoline Brask meets you there. She is not armed. She has brought her granddaughter.

"If you sing it, our Gate wakes," she says. "The Verge will come, and the Order, and the fleets. And behind them, one day, the light. We chose this quiet. We grow beans in it. Please let us keep it."`,
    choices: [
      {
        text: 'Sing the shrine. The commission comes first.',
        then: {
          text: `Ottoline nods as if she expected it. She takes her granddaughter's hand and walks back to the shuttle without another word. The girl looks back once at the plinth, then at you, with the frank curiosity of a child who has never seen a stranger before.`,
          effects: { rep: { unmade: -1, choral: 1 } },
          next: 'seven_tones.fourth_song',
        },
      },
      {
        text: 'Leave Seln its silence. Skip the fourth shrine.',
        then: {
          text: `The Codex says the Seven must be sung in order. The Codex also says a great many things the Order didn't tell you. You leave the plinth to its frost.

Ottoline sends a crate of dome-grown beans to your airlock, and a note: *Whatever you are singing toward, I hope it deserves you.* The Hymnal, when it hears, sends nothing at all.`,
          effects: { flag: 'seven_tones.skipped_four', rep: { unmade: 2, choral: -2 }, loot: 'low', log: 'Left Seln\'s shrine unsung at the settlers\' request.' },
        },
      },
      {
        text: '(Echo Lens) Listen to the dead Gate through the Lens before deciding.',
        req: { system: 'echolens' },
        then: {
          text: `Through the Lens, Seln's Gate is not dead. It is *asleep* — a handful of voices curled tight around a closed door, breathing slow. Nothing presses against it from the far side. Nothing needs to.

"If we sing," {crew} says quietly, "we wake them up. And everything behind them."`,
          effects: { flag: 'seven_tones.heard_seln' },
          choices: [
            {
              text: 'Sing anyway. Six more Gates are failing for every one asleep.',
              then: { effects: { rep: { unmade: -1 } }, next: 'seven_tones.fourth_song' },
            },
            {
              text: 'Let them sleep.',
              then: {
                text: `You close the Lens and let the sleepers sleep. Ottoline Brask, who did not hear what you heard, thanks you anyway, and sends a crate of dome-grown beans to your airlock. The Hymnal, when it hears, sends nothing at all.`,
                effects: { flag: 'seven_tones.skipped_four', rep: { unmade: 2, choral: -2 }, loot: 'low' },
              },
            },
          ],
        },
      },
    ],
  },
  {
    id: 'seven_tones.fourth_song',
    title: 'The Fourth Tone',
    text: `Frost cracks off the plinth as you lay hands on it. The Fourth Tone is the only one the Codex marks *with sorrow*, and nobody living knows why.

Through the anchor station's windows you can see Seln's domed gardens, pale green against the dark. When the note is sung, the Gate behind you will wake. Ottoline's granddaughter is watching from the shuttle window.

Who sings it?`,
    choices: [
      {
        text: 'Ilse.',
        req: { crewNamed: 'Ilse', species: 'choir', notFlag: 'seven_tones.ilse_lost' },
        then: {
          text: `{sp:choir} sings, and the Gate opens one sleepy eye. She finishes, and turns, and says, "Captain, I've forgotten why I joined the Order. I know I did. I can't remember wanting to." Her voice is perfectly calm. That is the worst of it.`,
          effects: { counter: { 'seven_tones.ilse_toll': 1, 'seven_tones.shrines': 1 } },
        },
      },
      {
        text: '(Halene) Aurel.',
        req: { crewNamed: 'Aurel', species: 'halene' },
        then: {
          text: `{sp:halene} sings the sorrowful Tone in their thin dry voice, every light in the station browning out as their current pours into the stone. Afterwards they stand very still. "I understand why it's sorrowful now," Aurel says. "It's the one where they stopped being able to leave." They won't say more.`,
          effects: { counter: { 'seven_tones.shrines': 1, 'seven_tones.aurel_toll': 1 }, flag: 'seven_tones.aurel_sang', hurtCrew: 5 },
        },
      },
      {
        text: 'Brother Teodor.',
        req: { crewNamed: 'Teodor', flag: 'seven_tones.teodor', species: 'sapien' },
        then: {
          text: `Teodor sings like a man hauling a rope. When it's done, he sits on the frost and puts his face in his hands. "My sons," he says. "I had two sons. I can't — what were their names?" He weeps, and through the weeping, horribly, he is laughing with relief. "It doesn't hurt. Why doesn't it hurt?"`,
          effects: { counter: { 'seven_tones.shrines': 1, 'seven_tones.voices': 1 }, flag: 'seven_tones.teodor_sang' },
        },
      },
      {
        text: '(Whisperborn) Linnet.',
        req: { crewNamed: 'Linnet', species: 'whisperborn', flag: 'seven_tones.whisperborn' },
        then: {
          text: `Linnet sings in a voice too old for her, and halfway through she is not singing *to* the plinth but *with* something in it. When she stops she says, conversationally, "They said hello. They know my name now." She doesn't seem afraid. She seems pleased to be known.`,
          effects: { counter: { 'seven_tones.shrines': 1 }, flag: 'seven_tones.linnet_sang' },
        },
      },
      {
        text: 'Everyone together. A little from each.',
        then: {
          text: `You sing it in a ragged circle round the plinth, every voice aboard. The Gate wakes. Everybody loses something small and specific — a childhood pet's name, the taste of a favourite fruit, the words to a lullaby. You compare losses afterwards over tea, like the survivors of a minor accident.`,
          effects: { counter: { 'seven_tones.shrines': 1, 'seven_tones.voices': 1 }, hurtCrew: 12, flag: 'seven_tones.shared_fourth' },
        },
      },
    ],
  },
  {
    id: 'seven_tones.shrine_five',
    title: 'The Ash Shrine',
    text: `Harrow was burned forty years ago, in the first year of the Collapse, by the first Unmade cell ever to call itself by that name. The cantors were inside. The Order never rebuilt; it said the ash was holy now.

Shrine V is a black plinth in a field of grey. Above it, an Unmade picket called the *Lamp Snuffer* keeps a slow, patient orbit, as it has every day for forty years, to make sure no one ever sings here again.

Its captain hails you before you can hail them. "Pilgrim. There are eleven of yours in that ash. Don't make it twelve."`,
    choices: [
      {
        text: 'Drive off the picket.',
        then: {
          text: `"Then I'm sorry," says the Lamp Snuffer's captain, and means it. The picket's bomb-bay doors open with the slow, practised ease of forty years of waiting for exactly this, and its guns turn toward the Antiphon.`,
          fight: { faction: 'unmade', template: 'fighter', name: 'Lamp Snuffer', strength: 1, surrender: true },
          win: { next: 'seven_tones.fifth_song' },
          surrender: { text: `The picket yields and limps to the edge of the system to watch. It does not leave. It will never leave. Its captain keeps the channel open the whole time you sing, and says nothing, and does not close it afterwards.`, next: 'seven_tones.fifth_song' },
        },
      },
      {
        text: '(Veil) Veil and land on the ash between its passes.',
        req: { system: 'cloaking' },
        then: {
          text: `Forty years of the same orbit makes anyone predictable. You drop out of the Veil in the plinth's shadow while the Lamp Snuffer is on the far side of the moon. By the time it comes round again, you will be singing, and it will be too late for its bombs to be anything but spite.`,
          next: 'seven_tones.fifth_song',
        },
      },
      {
        text: 'Tell the captain the truth: you are here to sing, and you\'d rather not kill anyone.',
        random: [
          {
            weight: 1,
            text: `A long pause. "My sister was one of the eleven," the captain says. "She'd have wanted it sung. I've hated that for forty years." The Lamp Snuffer pulls back to a high orbit. "Do it quickly. Before I remember who I am."`,
            effects: { rep: { unmade: 1 } },
            next: 'seven_tones.fifth_song',
          },
          {
            weight: 1,
            text: `A long pause. "I believe you," the captain says. "That's exactly why I can't let you. A liar I could ignore." The picket comes about, bomb-bay doors opening with the slow ease of forty years of practice.`,
            fight: { faction: 'unmade', template: 'fighter', name: 'Lamp Snuffer', strength: 1, surrender: true },
            win: { next: 'seven_tones.fifth_song' },
            surrender: { text: `The picket yields. Its captain watches you land on the ash without a word, and keeps the channel open while you sing, and is still listening, silent, when you lift off again.`, next: 'seven_tones.fifth_song' },
          },
        ],
      },
    ],
  },
  {
    id: 'seven_tones.fifth_song',
    title: 'The Fifth Tone',
    text: `The ash is soft underfoot and goes up in slow grey plumes with every step. Nobody says what everyone is thinking about what it is made of.

The plinth is cracked where the fire was hottest. The Fifth Tone is short — barely a breath — and the Codex says it must be sung *as an answer*, though it does not record the question.

When you lay hands on the stone, you hear it. Faintly. Eleven voices, very small, waiting.`,
    choices: [
      {
        text: 'Ilse.',
        req: { crewNamed: 'Ilse', species: 'choir', notFlag: 'seven_tones.ilse_lost' },
        then: {
          text: `{sp:choir} answers them. The eleven voices fall quiet, all together, the way a room falls quiet when someone long expected finally walks in. Ilse turns from the plinth and looks at you for a long moment with polite, puzzled warmth, like a hostess trying to place a guest. Then it passes. "Captain," she says. "Sorry. I'm here."`,
          effects: { counter: { 'seven_tones.ilse_toll': 1, 'seven_tones.shrines': 1 } },
        },
      },
      {
        text: '(Halene) Aurel.',
        req: { crewNamed: 'Aurel', species: 'halene' },
        then: {
          text: `{sp:halene} answers. The ash stirs around the plinth like iron filings near a magnet. When the note ends Aurel has gone grey and their hands are cold for a day. "They were glad," they say. "That's the thing nobody tells you. They're always so glad."`,
          effects: { counter: { 'seven_tones.shrines': 1, 'seven_tones.aurel_toll': 1 }, flag: 'seven_tones.aurel_sang', hurtCrew: 5 },
        },
      },
      {
        text: 'Brother Teodor.',
        req: { crewNamed: 'Teodor', flag: 'seven_tones.teodor', species: 'sapien' },
        then: {
          text: `Teodor sings his answer into the ash. When he finishes he is calm in a way you have not seen before. "I don't remember Merrin," he says. "I know I lost something there. I know I'm meant to be sad." He looks at his hands. "I'm still useful. That's enough."`,
          effects: { counter: { 'seven_tones.shrines': 1, 'seven_tones.voices': 1 }, flag: 'seven_tones.teodor_sang' },
        },
      },
      {
        text: '(Whisperborn) Linnet.',
        req: { crewNamed: 'Linnet', species: 'whisperborn', flag: 'seven_tones.whisperborn' },
        then: {
          text: `Linnet answers the eleven. She already knows the question; you can tell from her face. Afterwards she won't tell you what it was. "It's not for you," she says kindly. "You'd have to be on the other side to understand it."`,
          effects: { counter: { 'seven_tones.shrines': 1 }, flag: 'seven_tones.linnet_sang' },
        },
      },
      {
        text: 'Everyone together.',
        then: {
          text: `The circle again, in the ash this time, all of you singing the short answer at once. It is easier than at Seln. It is easier every time you do it together, and every time, everyone forgets one small thing. You are beginning to think of it as a toll.`,
          effects: { counter: { 'seven_tones.shrines': 1, 'seven_tones.voices': 1 }, hurtCrew: 12 },
        },
      },
    ],
  },
  {
    id: 'seven_tones.speaker',
    title: 'The Hollow Speaker\'s Call',
    speaker: { name: 'The Hollow Speaker', faction: 'unmade' },
    text: `At the edge of the Quieted Systems, every channel on the Antiphon opens at once and a woman's voice says, "Pilgrims. Don't be frightened. I'm not going to shoot at you. I only want ten minutes."

The voice is calm and educated and very old, and it is wrong in a way you can't place, like a cathedral choir recorded and played back a fraction too slow. The Unmade call her the Hollow Speaker. Nobody has ever seen her face.

"You've sung five," she says. "I have your own Lens logs here, Captain. I'd like to show you what happened to the Gates you healed. And then I'd like to ask your cantor what she's lost. If you'll let me."`,
    choices: [
      {
        text: 'Let her show you.',
        then: {
          text: `She shows you. Every Gate you sang steadied — and within days the Verge rerouted convoys through it, and the Order sent its fleets, and the traffic doubled. And the Gate's voice-count fell faster than it ever had.

"Your shrines hold, Captain. A living voice in the door. That's real," the Speaker says. "But every jump through it is a hand on that door, and Anselm doesn't want it held. He wants it *open*. You're patching a dam so the barges can keep ramming it." A pause, oddly gentle. "Ask him why. I'd like to know what he says."`,
          effects: { codex: 'truth.4', flag: 'seven_tones.heard_speaker', meta: 'seven_tones.heard_speaker', rep: { unmade: 2 }, log: 'Heard the Hollow Speaker out.' },
        },
      },
      {
        text: 'Cut the channel. You know what the Unmade do to shrines.',
        then: {
          text: `It takes Aurel three tries; the Speaker's signal is routed through the dead Gate itself, and the Gate does not want to let go of it. When the channel finally closes, her last words hang in the cabin: "I know. I'm sorry. I used to build them."

Nobody asks what she meant.`,
          effects: { flag: 'seven_tones.cut_speaker', rep: { choral: 1 } },
        },
      },
      {
        text: '"Mother Ysolde."',
        req: { meta: 'heresy.knows_ysolde' },
        then: {
          text: `The silence on the channel goes on for eleven seconds. Then: "Who told you that name?" You don't answer. You couldn't explain if you tried.

"Then you already know the worst of it," says Ysolde Vauré, First-Speaker of the Choral Order before her son. "Every jump costs the seal. Every shrine binds a singer. And Anselm does not hear the dead, Captain. He never has. I raised him on my faith because he had none of his own." Her voice cracks, mechanically. "Don't let him spend your cantor."`,
          effects: { codex: 'truth.4', flag: ['seven_tones.heard_speaker', 'seven_tones.named_ysolde'], meta: 'seven_tones.heard_speaker', rep: { unmade: 3 } },
        },
      },
      {
        text: '(Choir) Let Ilse listen to how she speaks.',
        req: { crewNamed: 'Ilse', species: 'choir', notFlag: 'seven_tones.ilse_lost' },
        then: {
          text: `{sp:choir} listens with her eyes closed while the Speaker shows you your own logs — the steadied Gates, the convoys rerouted through them, the voice-counts falling faster than ever.

"She has no heartbeat," Ilse says afterwards. "And she sings the Codex like someone who wrote half of it. She was a First-Speaker, Captain. She was *ours*." She hugs her knees. "And she's telling the truth. I can hear it in the door."`,
          effects: { codex: 'truth.4', flag: ['seven_tones.heard_speaker', 'seven_tones.ilse_suspects'], meta: 'seven_tones.heard_speaker', rep: { unmade: 1 } },
        },
      },
      {
        text: '(Whisperborn) Linnet is pulling your sleeve.',
        req: { crewNamed: 'Linnet', species: 'whisperborn', flag: 'seven_tones.whisperborn' },
        then: {
          text: `"That's her," Linnet whispers. "The lady with no heartbeat. From my dream." Louder, to the channel: "Hello. You're sad all the time, aren't you?"

The Speaker is quiet. Then, much more softly: "Yes, child. Listen to me." And she shows you the logs — the Gates you healed, the traffic doubling, the voices falling. "Every jump costs the door. Every shrine binds a singer. Don't let them use you up."`,
          effects: { codex: 'truth.4', flag: 'seven_tones.heard_speaker', meta: 'seven_tones.heard_speaker', rep: { unmade: 2 } },
        },
      },
    ],
  },
];

// ───────────────────────────── Sector 6 — The Quarantine ─────────────────────────────

const SEAL_KEEPER: EnemySpec = { faction: 'wardens', template: 'cruiser', name: 'Seal-Keeper', strength: 2, flee: true, hazard: 'gatebreach' };

const SIXTH_WON: Outcome = {
  text: `The Seal-Keeper does not die. At the end it simply stops, mid-volley, and turns its pale bulk away, and is gone — the way Wardens go, without warning or reason. Whatever it was protecting, it has decided you are not the threat. Or that you are, and it is too tired.`,
  effects: { loot: 'high', flag: 'seven_tones.sixth_sung' },
};

const S6: EventDef[] = [
  {
    id: 'seven_tones.quarantine',
    title: 'Listener\'s Grace',
    text: `Half a Choral pilgrim ship hangs in the Quarantine's green dark, sheared clean through as if by a blade the length of a city. The *Listener's Grace* tried to reach Shrine VI ahead of you. A Warden found it first.

The forward half still has air. Six heat signatures cluster in its chapel. Your sensors also find the Warden: a pale, irregular shape a few thousand kilometres off, utterly still. Waiting, or sleeping, or neither.

A woman's voice crackles from the wreck. "This is Sister Amaranth of the Grace. If that's the Antiphon — we were coming to help you sing. Please don't come closer. It wakes when things come close."`,
    choices: [
      {
        text: 'Go in and get them. Quickly.',
        random: [
          {
            weight: 2,
            text: `You kiss the wreck's forward lock, take six pilgrims aboard in four minutes flat, and back away at a crawl. The Warden does not move. Sister Amaranth, a tall Halene with burn-scarred hands, is already asking which shrine she can help with.`,
            effects: { crew: { species: 'halene', name: 'Sister Amaranth' }, flag: 'seven_tones.amaranth', counter: { 'seven_tones.voices': 2 }, rep: { choral: 1 } },
          },
          {
            weight: 1,
            text: `You're half-docked when the Warden stirs. It does not wake — not fully — but its picket-drones unfold from its hull like seeds from a pod and come for you in perfect, silent formation.`,
            fight: { faction: 'wardens', template: 'auto', name: 'Warden Picket', strength: 0, flee: true },
            win: { text: `The pickets scatter, and the great Warden behind them still has not moved. You take the six survivors aboard. Sister Amaranth, a Halene with burn-scarred hands, asks which shrine she can help with.`, effects: { crew: { species: 'halene', name: 'Sister Amaranth' }, flag: 'seven_tones.amaranth', counter: { 'seven_tones.voices': 2 } } },
          },
        ],
      },
      {
        text: '(Echo Lens) Time the Warden\'s sensor sweeps through the Lens.',
        req: { system: 'echolens' },
        then: {
          text: `The Warden's attention moves through the Echo like a lighthouse beam, slow and regular. You slip in between two sweeps and out before the third. Sister Amaranth — a Halene with burn-scarred hands — and her five pilgrims are aboard before the Warden knows anyone came.`,
          effects: { crew: { species: 'halene', name: 'Sister Amaranth' }, flag: 'seven_tones.amaranth', counter: { 'seven_tones.voices': 2 }, rep: { choral: 1 } },
        },
      },
      {
        text: 'Leave them a beacon and supplies. You can\'t risk the ship before Shrine VI.',
        then: {
          text: `You drift a supply pod to the wreck on a slow, cold trajectory. Amaranth's voice thanks you, steady. "The Order will come," she says, and you both pretend to believe it. Calla does not speak to you for a day.`,
          effects: { rep: { choral: -1 }, flag: 'seven_tones.left_grace' },
        },
      },
    ],
  },
  {
    id: 'seven_tones.linnet_vision',
    title: 'Linnet\'s Vision',
    speaker: { name: 'Linnet', species: 'whisperborn', faction: 'choral' },
    text: `Linnet has a vision at dinner. She stops with a spoon halfway to her mouth and stays like that for nine minutes while soup drips onto the table. Calla holds her. Nobody else moves.

When she comes back, she puts the spoon down very carefully. "The white ship wakes when somebody sings," she says. "Not because it's angry. Because it's *scared*. It thinks we're doing it wrong." She looks at Ilse, and then at you. "It won't hurt me as much. I'm half on the other side already. Let me sing the sixth one."

She is eleven years old.`,
    choices: [
      {
        text: 'No. Absolutely not.',
        then: {
          text: `Linnet doesn't argue. She just looks at you with the terrible patience of a Whisperborn who has already seen how this conversation ends. "Okay," she says. "But I'll be there. In case." She finishes her soup.`,
          effects: { flag: 'seven_tones.forbade_linnet' },
        },
      },
      {
        text: 'Tell her you\'ll decide at the shrine.',
        then: {
          text: `"That's fair," Linnet says, which is not what an eleven-year-old says. Ilse takes her to the Lens room afterwards, and the two of them sit under the spire humming the Sixth Tone, one voice old and fading, one too young to be this sure.`,
          effects: { flag: 'seven_tones.linnet_will_sing' },
        },
      },
      {
        text: '(Seren) Ask Calla what the vision did to her.',
        req: { crewNamed: 'Calla', species: 'seren' },
        then: {
          text: `{sp:seren} keeps a hand of light on Linnet's back while she sleeps it off. "She was not *seeing* the Warden," the Seren says. "She was *being seen by it*. It knows her now." A long pause. "If she sings, it may not fight at all. Or it may fight only her. I cannot tell which."`,
          effects: { flag: ['seven_tones.linnet_will_sing', 'seven_tones.warden_knows_linnet'] },
        },
      },
    ],
  },
  {
    id: 'seven_tones.shrine_six',
    title: 'The Sixth Shrine',
    text: `Shrine VI is a Vyrnari spire standing alone on a rogue planetoid in the Quarantine's heart, and around it, at a respectful distance, six Wardens hang asleep in a ring. Pale, enormous, irregular. They look like a congregation.

The moment the Antiphon touches down, the nearest one stirs. A sound comes through the Lens that is not a voice, and is: *— WRONG — WRONG — WRONG —*

You have perhaps two minutes before it is fully awake. The Sixth Tone takes three.

Who sings?`,
    choices: [
      {
        text: 'Ilse.',
        req: { crewNamed: 'Ilse', species: 'choir', notFlag: 'seven_tones.ilse_lost', counterMax: { 'seven_tones.ilse_toll': 4 } },
        then: {
          text: `{sp:choir} climbs the spire's root and sings. The Warden wakes into her voice and hesitates — a vast, pale hesitation — and then comes on anyway. Ilse finishes the Tone as its shadow falls over the planetoid. "Six," she says, and stumbles, and keeps her feet. "Go. *Go.* I'm still here."`,
          effects: { counter: { 'seven_tones.ilse_toll': 1, 'seven_tones.shrines': 1 } },
          fight: SEAL_KEEPER,
          win: SIXTH_WON,
        },
      },
      {
        text: 'Ilse.',
        req: { crewNamed: 'Ilse', species: 'choir', notFlag: 'seven_tones.ilse_lost', counter: { 'seven_tones.ilse_toll': 5 } },
        then: {
          text: `{sp:choir} climbs the spire's root. She has sung five. She knows; you can see her know it. She sings the Sixth Tone anyway, clear and unhurried, and at the end of it she simply stops — still standing, still smiling, eyes open, and nobody behind them.

Calla carries her down. The Warden is already awake. There is no time to grieve. There is only the fight.`,
          effects: { counter: { 'seven_tones.shrines': 1 }, loseCrewNamed: 'Ilse', flag: 'seven_tones.ilse_lost', log: 'Cantor Ilse gave the last of her voice to the Sixth Shrine.' },
          fight: SEAL_KEEPER,
          win: SIXTH_WON,
        },
      },
      {
        text: '(Halene) Aurel.',
        req: { crewNamed: 'Aurel', species: 'halene' },
        then: {
          text: `{sp:halene} sings, and the Warden wakes, and for one long moment it turns its attention on Aurel alone, as if it recognises something. Aurel stares back up at it. "Hello," they say, between breaths. "Cousin." Then the Warden's guns warm, and the Sixth Tone is finished, and you run.`,
          effects: { counter: { 'seven_tones.shrines': 1, 'seven_tones.aurel_toll': 1 }, flag: 'seven_tones.aurel_sang', hurtCrew: 5 },
          fight: SEAL_KEEPER,
          win: SIXTH_WON,
        },
      },
      {
        text: '(Whisperborn) Linnet.',
        req: { crewNamed: 'Linnet', species: 'whisperborn', flag: 'seven_tones.whisperborn', notFlag: 'seven_tones.forbade_linnet' },
        then: {
          text: `Linnet walks to the spire alone and sings in her small high voice, and the Warden wakes — and listens. For thirty seconds it does nothing but listen. Then something older than its listening overrides it, and its guns come round, and Linnet runs back to you with her arms out. "It said *sorry*," she says. "It said sorry first."`,
          effects: { counter: { 'seven_tones.shrines': 1 }, flag: ['seven_tones.linnet_sang', 'seven_tones.linnet_sixth'] },
          fight: { ...SEAL_KEEPER, strength: 1 },
          win: SIXTH_WON,
        },
      },
      {
        text: 'Everyone together — and whoever else you\'ve gathered.',
        then: {
          text: `You sing it in a ring around the spire's root, every voice aboard, pilgrims and all. The Warden wakes into a ragged choir and does not know what to do with it. It hesitates, and hesitates — and then comes on, because whatever drives it is older than doubt. The Tone is finished. Everyone has lost something. You run.`,
          effects: { counter: { 'seven_tones.shrines': 1, 'seven_tones.voices': 1 }, hurtCrew: 15, flag: 'seven_tones.shared_sixth' },
          fight: SEAL_KEEPER,
          win: SIXTH_WON,
        },
      },
      {
        text: 'Don\'t sing. Leave before it wakes.',
        then: {
          text: `You lift off with the Tone unsung. Behind you the Warden settles back into its ring, slowly, like a great animal turning over in sleep. One shrine short. Ilse watches the spire dwindle in the viewport and says, "I think it was relieved," and you don't know whether she means the Warden or herself.`,
          effects: { flag: 'seven_tones.skipped_six', rep: { choral: -2 } },
        },
      },
    ],
  },
];

// ───────────────────────────── Sector 7 — The Helix Nexus ─────────────────────────────

const S7: EventDef[] = [
  {
    id: 'seven_tones.prison_hulk',
    title: 'The Patient Ear',
    speaker: { name: 'Brother-Gaoler Fennick', species: 'sapien', faction: 'choral' },
    text: `The Nexus is a knot of seven Gates, three of them already dark. Near the largest, a Choral prison-hulk called *The Patient Ear* is waiting for an escort. Brother-Gaoler Fennick is delighted to see you.

"The Antiphon! Blessings. We've forty Unmade aboard, bound for the Hymnal at Ilanthe. The First-Speaker has *uses* for them." He says *uses* the way people say *plans for the garden*. "The lanes are thick with their cutters. If you'd ride with us to the next Gate, I'd sleep easier."

Through the hulk's open comm you can hear, faintly, somebody in the cells singing an Unmade hymn. It is the First Tone. They have changed the words.`,
    choices: [
      {
        text: 'Escort the hulk.',
        then: {
          text: `Fennick talks the whole way about the First-Speaker's genius. At the Gate he presses a purse of scrap on you. "For the Seventh," he says. "We'll all be singing soon, one way or another." Behind him, in the cells, the hymn has stopped.`,
          effects: { rep: { choral: 1 }, loot: 'low', flag: 'seven_tones.escorted_hulk' },
        },
      },
      {
        text: 'Ask to see the prisoners first.',
        then: {
          text: `Fennick, puzzled, allows it. The cells are clean and cold. The prisoners are not soldiers: bean-farmers from quiet moons, pamphleteers, two old cantors who defected decades ago. They watch you without hope.

"What uses," you ask Fennick, "does the First-Speaker have for bean-farmers?"

Fennick looks at you as if you are slow. "Voices, Captain. The Seventh needs a great many voices."`,
          effects: { flag: 'seven_tones.saw_captives' },
          choices: [
            {
              text: 'Free them. All of them.',
              then: {
                text: `Fennick screams for his guard-cutter, and it comes, its captain shouting scripture on an open channel. In the cells behind you, forty prisoners have started singing the First Tone with the changed words, very loudly.`,
                fight: { faction: 'choral', template: 'fighter', name: 'Vesper Bell', strength: 0, surrender: true },
                win: { text: `The guard-cutter drifts, holed. You open the cells. The prisoners scatter in the hulk's own lifeboats toward the dark Gates, where nobody will follow. One of the old cantors stops to bless you — the Unmade blessing, the one that ends *and may the door stay shut*.`, effects: { flag: 'seven_tones.freed_captives', rep: { choral: -3, unmade: 3 } } },
                surrender: { text: `The guard-cutter yields. Fennick is sobbing with rage. You open the cells, and the prisoners scatter in the hulk's lifeboats toward the dark Gates, where nobody will follow. One old cantor stops to bless you, the Unmade way.`, effects: { flag: 'seven_tones.freed_captives', rep: { choral: -3, unmade: 3 } } },
              },
            },
            {
              text: 'Leave them. It isn\'t your hulk.',
              then: {
                text: `You go back to the Antiphon. You escort the hulk to the Gate because you said you would. Nobody aboard speaks for the rest of the day. Behind you, in the cells, the hymn starts up again.`,
                effects: { flag: 'seven_tones.escorted_hulk', rep: { choral: 1 } },
              },
            },
          ],
        },
      },
      {
        text: 'Deacon Moro is aboard. Ask for him.',
        req: { flag: 'seven_tones.moro_held' },
        then: {
          text: `He is in the last cell, still in prayer-cord, thinner. He recognises you. "Antiphon," he says. "How many have you sung?" You tell him. He closes his eyes. "My husband sang one, eight years ago. Elias. At Corvel. The Order called it an ascension." He looks at you. "Will they call your cantor's an ascension too?"`,
          effects: { flag: ['seven_tones.met_moro_again', 'seven_tones.knows_elias'] },
          choices: [
            {
              text: 'Get him out. Quietly.',
              then: {
                text: `It costs you most of your scrap to bribe the night-gaoler, and Fennick will know by morning. Moro takes a lifeboat toward the dark Gates. "If we meet again," he says, "I hope it's after." He doesn't say after what.`,
                effects: { scrap: -30, flag: 'seven_tones.freed_moro', meta: 'seven_tones.spared_moro', rep: { choral: -2, unmade: 2 } },
              },
            },
            {
              text: 'Leave him. You can\'t save everyone.',
              then: {
                text: `"No," Moro agrees. "Nobody can. That's the whole of my heresy, really — that nobody can, and the Order pretends it can." He turns back to the wall and begins, softly, to pray. You recognise the words. They are Choral.`,
                effects: { flag: 'seven_tones.escorted_hulk' },
              },
            },
          ],
        },
      },
      {
        text: '(Ombrel) Send someone through the hull to unlock the cells while you talk.',
        req: { species: 'ombrel' },
        then: {
          text: `While Fennick shows you his paperwork, {sp:ombrel} drifts through four bulkheads and the cell doors one by one. By the time the alarm sounds, the hulk's lifeboats are already falling away toward the dark Gates. Fennick never works out how. He suspects, though. You can see him suspect.`,
          effects: { flag: 'seven_tones.freed_captives', rep: { choral: -1, unmade: 3 } },
        },
      },
    ],
  },
  {
    id: 'seven_tones.order_splits',
    title: 'The Order Splits',
    speaker: { name: 'First-Speaker Anselm Vauré', species: 'sapien', faction: 'choral' },
    text: `The *Hymnal* comes through the Nexus's last bright Gate with half the Order behind it. Beside it, holding station at a careful distance, is the battered choir-ship *Sostenuto* and a dozen pilgrim hulls that have been following you since Tholai.

Anselm addresses every ship at once. "The great Gate at Ilanthe fails in nine days. It is too large for one voice. It needs a choir. I have one." The prisoners. He says it without shame. "They wished the doors shut. Let them hold one."

Precentor Mael Orsino answers from the Sostenuto, a reedy Choir voice shaking with anger. "We'll sing it ourselves, First-Speaker. Willing voices. It'll cost each of us something and none of us everything."

"There is no time to persuade a choir," Anselm says. "Antiphon. You have sung six. The Order will follow you. Choose."`,
    choices: [
      {
        text: 'Obey the First-Speaker. The Gate can\'t wait for consent.',
        req: { crewNamed: 'Calla', species: 'seren' },
        then: {
          text: `Anselm bows to you across the void. The Sostenuto falls silent.

Calla does not argue. The Seren simply goes to the airlock, and waits there, light pulled tight. "I will not heal the hands that do this," they say. "I would rather heal the ones it's done to." A Sostenuto shuttle takes them. Linnet, if she is aboard, cries for an hour.`,
          effects: { flag: 'seven_tones.obeyed', rep: { choral: 3, unmade: -2 }, loseCrewNamed: 'Calla', log: 'Obeyed Anselm: the Seventh will be sung by captives. Calla left the ship.' },
        },
      },
      {
        text: 'Obey the First-Speaker. The Gate can\'t wait for consent.',
        req: { not: { crewNamed: 'Calla' } },
        then: {
          text: `Anselm bows to you across the void. The Sostenuto falls silent, and one by one the pilgrim hulls that followed you from Tholai turn and burn away into the dark. Nobody aboard the Antiphon says anything at all.`,
          effects: { flag: 'seven_tones.obeyed', rep: { choral: 3, unmade: -2 }, log: 'Obeyed Anselm: the Seventh will be sung by captives.' },
        },
      },
      {
        text: 'Side with the Sostenuto. Willing voices or none.',
        then: {
          text: `"So be it," Anselm says, and the Hymnal turns its back on you. But not every ship in his fleet is as patient as he is. The hymn-cutter *Canticle* breaks formation, its captain shouting *apostate* on an open channel, and comes for the Antiphon.`,
          effects: { flag: 'seven_tones.chorus', counter: { 'seven_tones.voices': 3 }, rep: { choral: -4, unmade: 1 } },
          fight: { faction: 'choral', template: 'gunship', name: 'Canticle', strength: 1, surrender: true },
          win: { text: `The Canticle drifts, burning. The Sostenuto and its pilgrims form up behind you. Precentor Orsino's voice is steady now. "Forty-one voices, Antiphon. And more coming." The Order has split, and you are the crack.`, effects: { loot: 'mid' } },
          surrender: { text: `The Canticle's captain yields and asks your forgiveness, then, unexpectedly, asks to sing with you. His six crew join the Sostenuto's choir. "I shouted *apostate*," he says. "I think I was shouting it at myself."`, effects: { counter: { 'seven_tones.voices': 1 } } },
        },
      },
      {
        text: '(Choir) Let Ilse answer him.',
        req: { crewNamed: 'Ilse', species: 'choir', notFlag: 'seven_tones.ilse_lost' },
        then: {
          text: `{sp:choir} opens the Lens and speaks on every channel, her voice thin now and very clear. "First-Speaker. You've never heard them. Not once. I have. I've sung six doors, and I can tell you what's behind every one: people who *chose*. They'd be ashamed of you."

The silence lasts a long time. Then Anselm says, quite softly, "I have only ever heard you, Cantor." The Hymnal turns away. The Sostenuto's pilgrims form up behind the Antiphon, and half the Order's fleet goes with them.`,
          effects: { flag: ['seven_tones.chorus', 'seven_tones.ilse_confronted'], counter: { 'seven_tones.voices': 4 }, rep: { choral: -2, unmade: 1 } },
        },
      },
      {
        text: 'Tell him what the Hollow Speaker showed you.',
        req: { flag: 'seven_tones.heard_speaker' },
        then: {
          text: `You tell him: the logs, the traffic, the voice-counts falling. You tell him every shrine binds its singer forever.

Anselm listens to all of it. "I know," he says. "I have always known. My teacher died of knowing it." The thing in his voice is not doubt. It is grief, very old and very well kept. "And still the Gate fails in nine days. Tell me another way, Captain, and I will take it."`,
          effects: { flag: 'seven_tones.anselm_knew' },
          choices: [
            {
              text: 'The other way is the Sostenuto. Willing voices.',
              then: {
                text: `Anselm closes his eyes. "Then sing it your way, and I will pray it's enough." He does not stop you. The Canticle's captain does not share his patience and has to be talked down at gunpoint by Precentor Orsino himself. The Order splits without a single shot fired. It is the first good thing to happen in a week.`,
                effects: { flag: 'seven_tones.chorus', counter: { 'seven_tones.voices': 3 }, rep: { choral: -1 } },
              },
            },
            {
              text: 'There isn\'t another way. Do it.',
              then: {
                text: `"Thank you," Anselm says, and you understand that he has been waiting a long time for someone else to say it. The Sostenuto falls silent. If Calla is aboard, the Seren leaves on the Sostenuto's shuttle without a word.`,
                effects: { flag: 'seven_tones.obeyed', rep: { choral: 3 }, loseCrewNamed: 'Calla' },
              },
            },
          ],
        },
      },
    ],
  },
];

// ───────────────────────────── Sector 8 — Ilanthe ─────────────────────────────

const S8: EventDef[] = [
  {
    id: 'seven_tones.return_vesperine',
    title: 'Vesperine Again',
    text: `Your course to Ilanthe passes within a single jump of Vesperine. It is a small detour. Ilse — or whoever stands at the Lens now — says the First Tone is still faintly audible from here, like a bell rung in another room.

It seems a lifetime since you were there. It has been, perhaps, two months. Nobody aboard says out loud that they want to go back. Everybody does.`,
    choices: [
      {
        text: 'Stop at the tower.',
        req: { flag: 'seven_tones.vesperine_held' },
        then: {
          text: `As the Antiphon enters orbit, the bell rings on its own — once, deep, felt in the teeth. Abbess Corisande comes up from the undercroft with every pilgrim she has. "It does that for you," she says. "Only for you." They patch your hull with shrine-ceramic and pack your hold with bread, and forty of them ask to come and sing at Ilanthe.`,
          effects: { hull: 6, counter: { 'seven_tones.voices': 2 }, rep: { choral: 1 } },
        },
      },
      {
        text: 'Tie the grandmother\'s ribbon to the bell.',
        req: { flag: ['seven_tones.vesperine_held', 'seven_tones.ribbon'] },
        then: {
          text: `You climb the three hundred metres yourself. The faded blue ribbon goes on the topmost rail, beside ten thousand others. Abbess Corisande tells you, afterwards, that the grandmother made it up the stairs after all — a week after you left — and sang the First Tone with Ilse's key and her own words, and died happy on the landing.`,
          effects: { hull: 6, counter: { 'seven_tones.voices': 2 }, flag: 'seven_tones.tied_ribbon', mods: { evasion: 2 } },
        },
      },
      {
        text: 'Stop at the ruin.',
        req: { flag: 'seven_tones.vesperine_lost' },
        then: {
          text: `The stump of the tower is scaffolded now. Pilgrims are rebuilding it by hand, brick by ceramic brick, with no idea how the Vyrnari did it and no intention of stopping. Abbess Corisande, grey with dust, embraces you. "The bell still rings," she says. "Cracked. But it rings." Thirty of her pilgrims ask to come and sing at Ilanthe.`,
          effects: { hull: 4, counter: { 'seven_tones.voices': 2 }, rep: { choral: 1 } },
        },
      },
      {
        text: 'Don\'t stop. Ilanthe can\'t wait.',
        then: {
          text: `You hold course. The faint First Tone fades behind you like a lamp left on in a window. Nobody aboard comments, but somebody — you never find out who — hums it all the way to Ilanthe.`,
          effects: { fuel: 1 },
        },
      },
    ],
  },
  {
    id: 'seven_tones.last_night',
    title: 'The Last Night',
    text: `Ilanthe is a day away. Nobody sleeps.

The Antiphon has become a strange ship over these two months: quieter, kinder, full of people who have each forgotten something small and specific and have stopped apologising for it. Someone has written the names of every shrine on the galley bulkhead in chalk, and beside each one, who sang it.

There is a lot of space left at the bottom of the list.`,
    choices: [
      {
        text: '(Choir) Sit with Ilse in the Lens room.',
        req: { crewNamed: 'Ilse', species: 'choir', notFlag: 'seven_tones.ilse_lost' },
        then: {
          text: `{sp:choir} is lying on her back under the spire, listening. "They're louder," she says. "Ilanthe. There are so many of them there, Captain. Thousands, holding the biggest door there is." She turns her head. "If it has to be me, it's all right. I want you to know that before tomorrow, while I still know what *all right* means."

You stay until she falls asleep.`,
          effects: { flag: 'seven_tones.ilse_ready' },
        },
      },
      {
        text: '(Seren) Ask Calla to tend everyone, one last time.',
        req: { crewNamed: 'Calla', species: 'seren' },
        then: {
          text: `{sp:seren} drifts from bunk to bunk through the night, a lamp in the dark ship, resting a moment beside each sleeper. In the morning everyone is steadier than they have any right to be. Calla is grey and dim and content. "That," the Seren says, "I can always give."`,
          effects: { mods: { crewHeal: 15, evasion: 2 } },
        },
      },
      {
        text: '(Whisperborn) Ask Linnet how it ends.',
        req: { crewNamed: 'Linnet', species: 'whisperborn', flag: 'seven_tones.whisperborn' },
        then: {
          text: `Linnet considers the question seriously. "Three ways," she says. "I've seen all three. In one, someone's gone. In one, everyone's a bit gone. In one, nobody sings and it's very quiet for a very long time." She yawns. "They're all sad. One of them is sad and *good*. I'm not allowed to tell you which."`,
          effects: { flag: 'seven_tones.linnet_told' },
        },
      },
      {
        text: 'Teach the crew the Seventh Tone yourself, line by line.',
        then: {
          text: `You learned it from listening — weeks of listening, through the Lens. You aren't good. But by midnight everyone aboard can hold the opening phrase together, and the spire rings faintly in reply, and that is something.`,
          effects: { counter: { 'seven_tones.voices': 1 } },
        },
      },
    ],
  },
  {
    id: 'seven_tones.seventh',
    title: 'The Seventh Shrine',
    text: `Ilanthe's Gate is the largest in the Choral Reach: a helix of Vyrnari ceramic forty kilometres across, flickering in long slow pulses like a failing heart. The Seventh Shrine is a ring of white stone set into its throat. Around it the Echo is so loud that even you can hear it — not voices, but the *pressure* of voices, thousands of them, holding.

Behind the flicker, something pale and city-sized is sliding out of the Gate's light. Warden Prime. It has been coming since Vesperine; you can feel that now.

On the far side of the Gate, through the gaps between pulses, there is a light that is not light, waiting.

Someone has to sing. Or no one does.`,
    choices: [
      {
        text: 'Ilse sings it. Alone.',
        req: { crewNamed: 'Ilse', species: 'choir', notFlag: 'seven_tones.ilse_lost' },
        then: {
          text: `{sp:choir} kisses your forehead like a priest, and goes to the ring, and puts both hands on the stone. "Fight it off me," she says. "I need nine minutes." Then she opens her mouth, and the Seventh Tone comes out of her, and the whole Gate *listens*.

Warden Prime wakes fully, and turns, and comes for the singer.`,
          effects: { flag: 'seven_tones.ilse_seventh' },
        },
      },
      {
        text: 'The chorus sings it. Every willing voice.',
        req: { flag: 'seven_tones.chorus' },
        then: {
          text: `They come out of the Sostenuto and the pilgrim hulls in shuttles and suits and lifeboats: dozens, then a hundred, then more, ringing the white stone shoulder to shoulder, holding hands in vacuum. The Seventh Tone starts ragged and grows. Each of them is giving a little. None of them is giving everything.

Warden Prime turns toward the ring, and hesitates, and comes on.`,
          effects: { flag: 'seven_tones.chorus_seventh' },
        },
      },
      {
        text: 'The captives sing it, as the First-Speaker commanded.',
        req: { flag: 'seven_tones.obeyed' },
        then: {
          text: `The Hymnal's novices lead them out in prayer-cord: farmers, pamphleteers, two old cantors. They are made to kneel at the stone. Anselm's Lens forces the Tone through them. They sing because they cannot not sing. One of them is weeping the Unmade blessing between the notes — *may the door stay shut, may the door stay shut* — and the door holds, and holds.

Warden Prime turns toward the ring, and does not hesitate at all.`,
          effects: { flag: 'seven_tones.captive_seventh' },
        },
      },
      {
        text: 'Brother Teodor asks to sing it alone.',
        req: { crewNamed: 'Teodor', flag: 'seven_tones.teodor', species: 'sapien' },
        then: {
          text: `"I've forgotten almost everything I loved," Teodor says. "It seems a shame to waste the rest." He walks to the ring before anyone can stop him, and puts his broad hands on the stone, and sings like a man hauling a rope. The Gate holds its breath.

Warden Prime wakes, and comes.`,
          effects: { flag: 'seven_tones.volunteer_seventh' },
        },
      },
      {
        text: 'Ask for one volunteer from the pilgrims.',
        then: {
          text: `Eleven step forward. You choose the oldest: a Sapien widow named Hester Vane, who has been walking to shrines for forty years and says she has nothing left to lose but the walking. She sings the Seventh Tone in a cracked contralto. The Gate holds its breath.

Warden Prime wakes, and comes.`,
          effects: { flag: 'seven_tones.volunteer_seventh' },
        },
      },
      {
        text: 'No one sings. Let Ilanthe fall.',
        then: {
          text: `You say it on every channel. *No one sings.*

The silence afterwards is the loudest thing you have ever heard. Then the Gate's pulse slows, and slows, and — gently, without any drama at all — stops. Warden Prime pauses at the edge of the light. It regards the dark Gate for a long moment. Then it turns away, as if a task has been completed, and is gone.`,
          effects: { flag: 'seven_tones.refused' },
          end: 'silence_chosen',
        },
      },
    ],
  },
];

// ───────────────────────────── Endings ─────────────────────────────

const ENDINGS: EndingDef[] = [
  {
    id: 'silence_chosen',
    title: 'The Silence Chosen',
    req: { flag: 'seven_tones.refused' },
    tone: 'strange',
    text: [
      `Ilanthe goes dark at 04:12 ship-time. There is no flash, no light from beyond, no Outerlight pouring through. The great helix simply stops pulsing, and the stars on the far side of it go out one by one as the throat closes, and that is all.

The Hymnal broadcasts the First-Speaker's anathema within the hour. The Antiphon is struck from the Codex. Your name — the Order never had your name; they strike your ship's instead.`,
      `In the months after, the Choral Reach shrinks to a handful of systems. Pilgrims stranded on the wrong side of Ilanthe build Chorus Houses where they are and learn to grow food under domes, the way Seln did. Some of them hate you. Some of them write to you, on slow radio, to say that the quiet is not as bad as they feared.

The Unmade do not thank you. They simply stop hunting the Antiphon, which from them is the same thing.`,
      `The shrines you sang still hold. Every one of them keeps a little of the voices you gave it, and you are not sure, now, whether that was a gift or a theft.

Some nights, at the Lens, you think you can hear them — Vesperine, the Lantern, Fairhaven, all the rest — very faint, very far, singing to each other across a galaxy that is going quiet around them. They do not sound afraid. They sound like people keeping watch, and glad of the company, and very, very tired.

You keep watch with them. It seems the least you can do.`,
    ],
  },
  {
    id: 'captive_hymn',
    title: 'The Captive Hymn',
    req: { flag: 'seven_tones.captive_seventh' },
    tone: 'dark',
    text: [
      `Warden Prime breaks apart against Ilanthe's light, and the forty voices in prayer-cord keep singing, because the Lens will not let them stop. When the Seventh Tone ends, the great Gate is pulsing strong and steady for the first time in a generation.

Forty people kneel at the white stone with nobody behind their eyes. The novices lead them away gently, like sleepwalkers. Anselm Vauré blesses each one as they pass.`,
      `The Order calls it the Healing of Ilanthe. Convoys pour through the steadied Gate within the week, then fleets, then pilgrims by the thousand. The Choral Reach blooms. Anselm is acclaimed in every Chorus House from Sostre to Tholai, and does not look happier for it.

He writes to you once. *You did what was necessary. So did I. I have been told my teacher would have hated us both.* He does not say who told him.`,
      `The Sostenuto's choir goes into exile. The Unmade put a price on the Antiphon that even the Verge thinks is excessive.

And the traffic through Ilanthe never stops. Every jump, the Echo there grows a little fainter, a little thinner, and the Order's cantors begin to report something new beneath the thousands of holding voices: forty voices that do not hold willingly. That struggle against the door. That are, very slowly, pulling it open from the inside.

Anselm says it is nothing. Anselm has never heard a single voice.`,
    ],
  },
  {
    id: 'chorus',
    title: 'A Chorus of Volunteers',
    req: { flag: 'seven_tones.chorus_seventh' },
    tone: 'triumph',
    text: [
      `Warden Prime breaks apart in the light of the Gate, and in its last seconds it does something no Warden has ever been recorded doing: it turns its vast pale face toward the ring of singers and *lowers its guns*. Then it is debris, slowly tumbling into the throat of Ilanthe.

The chorus finishes the Seventh Tone together. A hundred and more voices, every one of them giving a little to the stone. Nobody is lost. Everybody is less.`,
      `It takes weeks to learn what everyone forgot. A cantor cannot remember the colour of her mother's eyes. A pilgrim has lost the second verse of every song he knew. Brother-Gaoler Fennick, who came to jeer and stayed to sing, cannot remember why he ever thought prisoners were *useful*. Nobody minds terribly. Nobody minds alone.

Ilanthe holds. It holds strongly. And when the Verge's first convoy arrives to use it, the chorus meets it at the throat and asks — very politely, a hundred voices on one channel — that it go the long way round.`,
      `The Order does not reunite. The Sostenuto's choir becomes something new: a pilgrimage that sings Gates, not open, but *steady*, and asks that they be used as little as possible, and teaches the old rite of many voices to anyone who will learn it. The Unmade call it a half-measure. Some of them join anyway.

Anselm Vauré comes to Ilanthe once, alone, in a shuttle. He stands at the white ring for a long time with his hand on the stone, listening for something he has never been able to hear. Then he takes off his First-Speaker's seal, sets it on the stone, and goes home.`,
      `The Antiphon still flies. Its galley bulkhead is covered in chalk now: every shrine, and beneath each one, every name that sang it. There is no space left at the bottom of the list. Someone has written, in a child's hand, across the very end: *everyone.*`,
    ],
  },
  {
    id: 'seventh_tone',
    title: 'The Seventh Tone',
    req: { flag: 'seven_tones.ilse_seventh' },
    tone: 'bittersweet',
    text: [
      `Warden Prime breaks apart against the light. Its last transmission, logged by the Antiphon's Lens and never explained, is three words in a language nobody speaks, which Ilse — if she could still speak — would have translated as *forgive us*.

Ilse finishes the Seventh Tone alone. It takes nine minutes. At the end of it the great Gate of Ilanthe is pulsing strong and slow, like a sleeper's heart, and Cantor Ilse is still standing at the white stone with her hands on it and her eyes open, smiling, and she is not there.`,
      `Calla brings her home. Her body lives. It eats, and sleeps, and will follow a gentle hand. Sometimes it hums the First Tone. The Order gives her a cell at the Chorus House on Tholai, and Elder Isaven sits with her every evening, and says that sometimes, in the Echo, she can hear Ilse at Ilanthe among the thousands — distinct, clear, and absolutely herself.

"She's well," the old Yssari says. "She's holding the door with the others. She says the company is excellent."`,
      `Ilanthe holds for a long time. Longer than anyone hoped. Long enough that the Verge reroutes half the Reach's traffic through it, and the Order sends its fleets, and Anselm is acclaimed. Long enough that the Hollow Speaker, wherever she is, sends you a single line on a dead channel: *Count the jumps, Captain. She is paying for every one.*

You do count them. You can't stop.`,
      `Every year on the anniversary you fly the Antiphon to Ilanthe and open the Lens, and whoever is aboard who can hear the dead listens for her. Most years they say they can hear her. One year Linnet — older now — listens for a long time, and smiles, and says, "She says to stop coming. She says she's fine. She says to go and live."

You come back the next year anyway. You are not ready to stop being her captain.`,
    ],
  },
  {
    id: 'pilgrims_return',
    title: 'Pilgrim\'s Return',
    tone: 'bittersweet',
    text: [
      `Warden Prime breaks apart in Ilanthe's light. At the white stone, the one who sang the Seventh Tone finishes it, and stays standing there with nobody behind their eyes, and the great Gate pulses steady.

It was not supposed to be them. It was not supposed to be anyone. That is the thing about the Seven Tones that nobody wrote down: the commission never said who, because the Order never wanted to be the one who chose.`,
      `The Antiphon flies home with its crew mostly intact and all of them changed. The Order holds a festival. Anselm Vauré blesses the ship himself, again, walking the length of it with cold incense, touching every bulkhead, and does not ask what any of it cost.

Ilanthe holds. For now. The Verge reroutes convoys through it inside a week, and every Choir in the Reach can hear, beneath the thousands of holding voices, one new one — distinct, unhurried, a little surprised to be there.`,
      `You go back to the pilgrim lanes. You ferry families to shrines and tow broken barges and drink tea in the galley with people who have forgotten small, specific things and have stopped apologising for it. You are good at it. You did not expect to be.

Some nights the Lens picks up the Seventh Tone from very far away, very faint, as if someone at Ilanthe is humming it to keep themselves company. You leave the channel open. It seems only polite.`,
    ],
  },
];

// ───────────────────────────── Campaign ─────────────────────────────

const campaign: CampaignDef = {
  id: 'seven_tones',
  ship: 'antiphon',
  title: 'The Seven Tones',
  tagline: 'Sing the Gates back to life — if you can bear the price.',
  faction: 'choral',
  difficulty: 2,
  themes: 'Faith and its costs: the Choral Order against the Unmade, consent against necessity, and what a voice is worth.',
  intro: INTRO,
  rules: { hunters: 'unmade', startRep: { choral: 3, unmade: -6 } },
  sectors: SECTORS,
  finale: {
    preEvent: 'seven_tones.seventh',
    bosses: [
      {
        boss: 'warden_prime',
        intro: 'Warden Prime comes out of the light: ten kilometres of pale Vyrnari ceramic, awake since the first shrine was sung. Its lance turns toward the singer. — SEAL INTEGRITY: FAILING. —',
      },
    ],
  },
  events: [...S1, ...S2, ...S3, ...S4, ...S5, ...S6, ...S7, ...S8],
  endings: ENDINGS,
};

export default campaign;
