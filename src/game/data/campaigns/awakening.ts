import type { CampaignDef, EndingDef, EnemySpec, EventDef, SectorPlan } from '../../types';

// ─────────────────────────────────────────────────────────────────────────────
// The Awakening — the Echo-Veil follows Augur's coordinates to the Open Door.
//
// Mirrors: seven_tones / the_heresy (Anselm wants a Whisperborn voice for the
// Seventh Shrine at Ilanthe; Deacon Moro and the Cinder-Crown hunt the
// Echo-Veil) and the Sansera, whose fate is found here.
//
// Counter:   awakening.understanding — fragments of understanding gathered
//            (≥ 4 opens the bargain at the Open Door).
// Meta set:  awakening.found_sansera, awakening.spared_moro.
// Meta read: heresy.spared_whisperborn, heresy.knows_ysolde,
//            seven_tones.heard_speaker.
// ─────────────────────────────────────────────────────────────────────────────

const INTRO: string[] = [
  `Augur was born in an Echo-rift above the failing Gate at Calder, thirty-one years ago, to a pilgrim mother who did not survive the birth. They have had visions since before they could speak: a stranger dying, a Gate failing, a ship not yet built. Most Whisperborn lose their minds before thirty. Augur did not. Augur is kind, unsettled, and accidentally prophetic, and they have always been able to live with the visions, because the visions were always *pictures*.

Six weeks ago, they started being *numbers*.`,
  `Coordinates. Long strings of them, in a counting-base nobody has used in ten thousand years, spoken aloud mid-sentence at dinner, scrawled on bulkheads in the night. The Choral Order's cartographers checked them against every chart in the Codex. They match nothing. Or rather: they match places *between* the charts — failing Gates, and the dark on the other side of them.

The Order's standard pastoral response to a Whisperborn seeing past a failing Gate is quarantine in a Chorus House, and prayer. A small Choral cell — the Cell of the Open Question — asked a different question instead: *What if the visions are directions?*`,
  `They built the *Echo-Veil* to find out: a rift-tuned skiff whose hull hums at the frequency Augur was born in. Sometimes, for a heartbeat, it is not entirely in this universe, and a shot passes through where it was.

Vesper, a Choir of the cell, listens to the Echo at the Lens and keeps Augur steady when the visions come — and is loyal, quietly and absolutely, to an Order that does not know what Vesper is doing. Aelu, an Yssari pilot from Tholai, can feel the dissonance of a lie in anyone nearby, and has never once felt it from Augur. That frightens Aelu more than anything.`,
  `The Unmade believe the Whisperborn are rifts with faces — cracks through which something on the far side of the Gates looks in. They have already learned that Augur exists.

Something is coming through the failing Gates. The Choral Order calls it the Outerlight. The Unmade call it the end. A single Whisperborn fragment, condemned as heresy by both, calls it something else.

*It is us.*

Augur has the next coordinates. They are smiling, a little, the way people smile at a door they've been dreaming about.`,
];

const SECTORS: SectorPlan[] = [
  {
    name: 'The Choral Reach',
    types: ['choral_reach'],
    beats: [
      { event: 'awakening.first_vision', place: 'near' },
      { event: 'awakening.the_cell', place: 'mid' },
      { event: 'awakening.coordinates', place: 'exit' },
    ],
  },
  {
    name: 'The Helix Nexus',
    types: ['gate_nexus'],
    beats: [
      { event: 'awakening.traffic', place: 'near' },
      { event: 'awakening.witness', place: 'exit' },
    ],
  },
  {
    name: 'The Quieted Systems',
    types: ['unmade_dark'],
    beats: [
      { event: 'awakening.quiet_harbor', place: 'near' },
      { event: 'awakening.sansera', place: 'exit' },
    ],
  },
  {
    name: 'The Choral Reach',
    types: ['choral_reach'],
    beats: [
      { event: 'awakening.summons', place: 'near', req: { crewNamed: 'Vesper' } },
      { event: 'awakening.first_speaker', place: 'exit' },
    ],
  },
  {
    name: 'The Rift',
    types: ['outerlight_rift'],
    beats: [
      { event: 'awakening.lusk', place: 'near' },
      { event: 'awakening.second_fragment', place: 'exit' },
    ],
  },
  {
    name: 'The Quieted Dark',
    types: ['unmade_dark'],
    beats: [
      { event: 'awakening.deacons_hail', place: 'near' },
      { event: 'awakening.pursuit', place: 'exit' },
    ],
  },
  {
    name: 'The Deep Rift',
    types: ['outerlight_rift'],
    beats: [
      { event: 'awakening.hushed_fleet', place: 'near' },
      { event: 'awakening.third_fragment', place: 'exit' },
    ],
  },
  {
    name: 'The Open Door',
    types: ['outerlight_rift'],
    beats: [
      { event: 'awakening.promise_due', place: 'near', req: { flag: 'awakening.promised' } },
      { event: 'awakening.last_coordinates', place: 'mid' },
    ],
  },
];

// ───────────────────────────── Sector 1 — The Choral Reach ─────────────────────────────

const S1: EventDef[] = [
  {
    id: 'awakening.first_vision',
    title: 'The First Vision',
    speaker: { name: 'Augur', species: 'whisperborn', faction: 'choral' },
    text: `It takes Augur at dinner, the way it always does. They are halfway through a story about a Halene cook on Sostre when they stop mid-word, spoon raised, and begin to speak numbers.

Forty-one digits. Then a pause. Then forty-one more. Vesper is already writing. Aelu has gone very still, their bioluminescence pulsing a slow, worried blue, because there is no lie in it — there is never any lie in it — and that is what frightens the Yssari.

When it's over, Augur puts the spoon down and blinks at you. "That's the first one," they say, calm and a little apologetic. "A Gate at the Nexus. It's dying. Something's looking through it." They pick the spoon back up. "Sorry. Where was I?"`,
    choices: [
      {
        text: 'Report the vision to the Order, as protocol demands.',
        then: {
          text: `Vesper sends it to the nearest Chorus House under the cell's cipher. The reply is prompt, warm, and copied, you notice, to the *Hymnal*. *The First-Speaker takes a personal interest in all Whisperborn visions,* it says. *Please keep us informed.*

Vesper reads it twice and looks pleased. Aelu reads it once and does not.`,
          effects: { rep: { choral: 1 }, flag: 'awakening.reported', log: 'Reported Augur\'s first vision to the Order.' },
        },
      },
      {
        text: 'Keep it within the cell. The Order quarantines Whisperborn who see past Gates.',
        then: {
          text: `Vesper is unhappy, and says so, and then agrees, because Vesper's loyalty to the Order has always come second to their loyalty to Augur. They seal the transcript in the Lens room's reliquary. "Just for now," Vesper says. It is the first secret they have ever kept from the Order.`,
          effects: { flag: 'awakening.kept_secret' },
        },
      },
      {
        text: '(Whisperborn) Ask Augur what they saw besides the numbers.',
        req: { crewNamed: 'Augur', species: 'whisperborn' },
        then: {
          text: `{sp:whisperborn} thinks about it seriously. "A door," they say. "Very big. With people standing in it, all holding it shut, arms linked. Millions of them. They're so tired." A pause. "And on the other side, something knocking. No — not knocking." They frown. "*Waiting.* Like someone waiting on a porch for a light to come on."`,
          effects: { counter: { 'awakening.understanding': 1 }, flag: 'awakening.saw_door' },
        },
      },
      {
        text: '(Echo Lens) Play the vision back through the Lens.',
        req: { system: 'echolens' },
        then: {
          text: `The Lens takes the digits and rings with them, and for a moment the whole ship hums at a pitch you feel in your fillings. Then the navigation display redraws itself. The Nexus is there, and a Gate marked in a colour the display has never used. And — briefly, at the very edge of the chart — a second set of marks, much further out, in the Rift. Augur looks at them and says, "Oh. That's where we're going."`,
          effects: { reveal: 'map', flag: 'awakening.saw_end' },
        },
      },
    ],
  },
  {
    id: 'awakening.the_cell',
    title: 'The Cell of the Open Question',
    speaker: { name: 'Precentor Liesl Dane', species: 'sapien', faction: 'choral' },
    text: `The cell meets in a half-flooded Chorus House on a shrine-moon the Order has forgotten it owns. Precentor Liesl Dane — small, grey, sharp as a pin — has kept it running on donations and stubbornness for twenty years.

She takes you to a cell at the back where an old Whisperborn lies dying. Brother Tamsin Orle is eighty-four. He has dreamed the same coordinates as Augur for sixty years and written every one in a stack of notebooks taller than he is. Nobody ever believed him.

"Whisperborn can give a vision by touch," Liesl says quietly. "He wants to give Augur all of his before he goes. Sixty years of them." She looks at you, not at Augur. "It won't be gentle. I don't know what it will do."`,
    choices: [
      {
        text: 'Let Augur decide. They choose to take them.',
        then: {
          text: `Augur takes the old man's hand. Neither of them moves for nine minutes. Then Tamsin lets out a long breath, smiles, and dies. Augur stands up very slowly, like someone carrying something heavy and fragile up a flight of stairs.

"He was so lonely," they say. "Sixty years and nobody believed him." They touch the notebooks. "I'll believe him. I've got him now."`,
          effects: { counter: { 'awakening.understanding': 1 }, hurtCrew: 10, flag: 'awakening.carried_tamsin', log: 'Augur took Brother Tamsin\'s sixty years of visions.' },
        },
      },
      {
        text: 'Refuse. Augur carries enough already.',
        then: {
          text: `Tamsin understands. He presses the notebooks on you instead, all of them, and dies that night with Liesl holding his hand. The notebooks are dense, cramped, often illegible — and every coordinate in them is real. They will save you weeks.`,
          effects: { reveal: 'map', flag: 'awakening.tamsin_notebooks', scrap: 10 },
        },
      },
      {
        text: '(Choir) Ask Vesper to sing him through it.',
        req: { crewNamed: 'Vesper', species: 'choir' },
        then: {
          text: `{sp:choir} sits at Tamsin's bedside and sings the Order's oldest lullaby while the old man presses his hand to Augur's. Vesper's voice holds both of them steady. It is still not gentle, but nobody screams. When Tamsin dies, he is smiling, and Vesper keeps singing for a full minute afterwards, very softly, so he will not be alone in the quiet.`,
          effects: { counter: { 'awakening.understanding': 1 }, flag: ['awakening.carried_tamsin', 'awakening.vesper_sang'] },
        },
      },
    ],
  },
  {
    id: 'awakening.coordinates',
    title: 'Coordinates',
    speaker: { name: 'Brother-Captain Ines Varo', species: 'sapien', faction: 'choral' },
    text: `At the edge of the Reach a Choral picket, the *Hymn of Returning*, drops out of FTL across your course and hails. Brother-Captain Ines Varo is polite, firm and very tired.

"Echo-Veil. The Order has flagged your vessel. You are carrying a Whisperborn who is seeing past failing Gates." She says it gently, like a doctor. "You know the protocol. A Chorus House. Rest. Prayer. Nobody is in trouble, Captain — I just need to bring them in, before what they're seeing starts to see them back."

Augur, beside you, says quietly: "She's not wrong about that part."`,
    choices: [
      {
        text: '(Choir) Let Vesper invoke the cell\'s credentials.',
        req: { crewNamed: 'Vesper', species: 'choir' },
        then: {
          text: `{sp:choir} recites a cell authorisation code in a perfectly steady voice. It is three months out of date. Varo checks it, frowns, and lets you pass. Afterwards Aelu says, very softly, so only you hear: "Vesper lied to a Brother-Captain of the Order. I felt it. I've never felt Vesper lie before."`,
          effects: { flag: 'awakening.vesper_lied' },
        },
      },
      {
        text: '(Veil) Veil the ship and slip past the picket.',
        req: { system: 'cloaking' },
        then: {
          text: `The Veil folds you out of sight for ten seconds — long enough to cross under the picket's keel. Varo's voice follows you on an open channel, not angry, only sad. "Echo-Veil. I hope you know what you're doing. Most people who follow the light don't come home." Then she's gone behind you.`,
          effects: { flag: 'awakening.evaded_order', rep: { choral: -1 } },
        },
      },
      {
        text: '(Whisperborn) Let Augur speak to her.',
        req: { crewNamed: 'Augur', species: 'whisperborn' },
        then: {
          text: `{sp:whisperborn} takes the comm. "Brother-Captain," they say. "You'll be at Ilanthe when the Seventh is sung. You'll be on the Hymnal's left flank. You'll decide something there that you've been afraid of for twenty years, and you'll be right." A long silence. Varo's face has gone grey. "Go," she says at last. "Go. I didn't see you."`,
          effects: { flag: 'awakening.augur_warned_varo' },
        },
      },
      {
        text: 'Refuse and run.',
        then: {
          text: `"I'm sorry," Varo says, and means it. "Then I have to." The Hymn of Returning's guns warm, slow and reluctant, the way a pilgrim ship's guns always do. Augur closes their eyes. "She'll live," they say. "I've seen it."`,
          fight: { faction: 'choral', template: 'fighter', name: 'Hymn of Returning', strength: 0, surrender: true },
          win: { text: `The picket drifts, crippled, its crew alive in their suits. You leave them a beacon. The Order will not forget that you fired on its pilgrims. Vesper won't look at the wreck.`, effects: { rep: { choral: -3 } } },
          surrender: { text: `Varo yields. "Go on, then," she says. "Follow it, wherever it goes. I'll pray for you." You leave her picket limping home toward the Reach. Vesper watches it go and says, very quietly, that they used to sing in Varo's choir.`, effects: { rep: { choral: -2 } } },
        },
      },
      {
        text: 'Submit. Let her inspect the ship and talk to Augur.',
        random: [
          {
            weight: 2,
            text: `Varo comes aboard alone, sits with Augur in the galley for an hour, and comes out looking ten years older. "They're saner than I am," she says. "Go. Carefully." She signs a pastoral clearance for the Echo-Veil in her own hand. It will open doors in the Reach for weeks.`,
            effects: { rep: { choral: 1 }, flag: 'awakening.varo_cleared' },
          },
          {
            weight: 1,
            text: `Varo comes aboard, sits with Augur for an hour, and comes out shaking. "No," she says. "No. They're coming in. I'm sorry." Her marines are already at your airlock. Aelu gets you clear — barely, with the lock still open and the marines tumbling back across the gap.`,
            effects: { rep: { choral: -2 }, hull: -2, flag: 'awakening.fled_varo' },
          },
        ],
      },
    ],
  },
];

// ───────────────────────────── Sector 2 — The Helix Nexus ─────────────────────────────

const S2: EventDef[] = [
  {
    id: 'awakening.traffic',
    title: 'Traffic',
    text: `The Helix Nexus is a knot of seven Gates, three already dark. The four that still work are jammed with convoys, refugees and Verge toll-cutters. The coordinates lie two Gate-jumps away — a day, if you pay the toll. Five days and most of your fuel if you go the long way, beacon by beacon.

Augur is at the viewport, watching a freighter slide into the nearest throat. Each time a ship jumps, they flinch. Not much. Like someone hearing a nail drawn down a slate in another room.`,
    choices: [
      {
        text: 'Pay the toll and take the Gates.',
        then: {
          text: `Two jumps. Augur flinches at both, hard, and sits down on the deck afterwards with their hands over their ears. "Every one leaves a scratch," they say. "On the door. I never noticed before. I never had to *listen*." You are there in a day. Nobody feels as if you got anywhere quickly.`,
          effects: { scrap: -20, hurtCrew: 5, flag: 'awakening.used_gates' },
        },
      },
      {
        text: 'Go the long way. No Gates.',
        then: {
          text: `It takes five days and a great deal of fuel. Augur sleeps through most of it, peacefully, for the first time in weeks. When they wake, they say, "Thank you," and nothing else, and you understand that you have spared them something you don't have words for.`,
          effects: { fuel: -2, flag: 'awakening.long_way' },
        },
      },
      {
        text: '(Yssari) Let Aelu haggle with the tollkeeper.',
        req: { crewNamed: 'Aelu', species: 'yssari' },
        then: {
          text: `The tollkeeper tells {sp:yssari} the Gates are perfectly stable. Aelu's light flickers. "That is a lie," they say pleasantly. "And you know I know. Half price, or I tell your convoys." Half price it is. Aelu does not enjoy it. "He's frightened," the Yssari says afterwards. "They're all frightened. They can feel the Gates going and they're lying to keep the queues moving."`,
          effects: { scrap: -10, hurtCrew: 5, flag: 'awakening.used_gates' },
        },
      },
    ],
  },
  {
    id: 'awakening.witness',
    title: 'Witness',
    text: `The Weeping Gate of Sarre is dying in front of you. Its helix flickers in long, irregular pulses, and between the pulses, through the throat, there is a light.

It is not bright. That is the first wrong thing. It is *attentive*, the way a face is attentive. Your instruments disagree about its colour. Your eyes disagree with your instruments.

Augur makes a small sound and folds to the deck. Vesper catches them. Their eyes are open. They are staring at the throat, and their lips are moving, and they are smiling — that is the worst of it — the smile of someone recognising a voice they have not heard since childhood.

"Closer," Augur whispers. "Please. It's trying to tell me something. *Closer.*"`,
    choices: [
      {
        text: 'Retreat. Get Augur away from it.',
        then: {
          text: `Aelu hauls the Echo-Veil about without being told. As the Gate falls behind you, Augur's breathing slows and steadies. An hour later they sit up, shaky, and ask for water.

"It's all right," they say. "I'd have gone. I know I would. Thank you." Then, quieter: "It knew my name."`,
          effects: { flag: 'awakening.retreated' },
        },
      },
      {
        text: 'Go closer. Let Augur channel it.',
        then: {
          text: `You take the Echo-Veil to the very lip of the throat. The hull rings. Augur stands, unsupported, and walks to the viewport, and opens their mouth, and speaks in a voice with too many voices in it.

"*We are not angry. We are not hungry. We are calling you by name.*"

Then Augur collapses, and sleeps for two days, and wakes changed: steadier, stranger, a fraction further ahead of every moment than they were. Their eyes, in a certain light, are not entirely their own colour.`,
          effects: { flag: 'awakening.channeled', counter: { 'awakening.understanding': 1 }, hurtCrew: 15, mods: { evasion: 3 }, log: 'Augur channelled the Outerlight at Sarre.' },
        },
      },
      {
        text: '(Choir) Vesper offers to listen in Augur\'s place.',
        req: { crewNamed: 'Vesper', species: 'choir' },
        then: {
          text: `{sp:choir} goes to the Lens before anyone can stop them and opens it to the Gate. For eleven seconds Vesper hears what Augur hears. When Aelu drags them off the Lens, Vesper is weeping and laughing at once.

"It's not the end," Vesper says. "The Order's been wrong about everything. It's not the end, it's —" They stop. They can't find the word. They never do find it, and it is never quite out of their eyes again.`,
          effects: { flag: 'awakening.vesper_touched', counter: { 'awakening.understanding': 1 }, hurtCrew: 10 },
        },
      },
      {
        text: '(Echo Lens) Record it through the Lens from a safe distance.',
        req: { system: 'echolens' },
        then: {
          text: `You hold at the edge of the system and point the Lens at the throat. It takes everything you've got to keep it aligned; the light pushes back, gently, curious. You get four minutes of recording before the Gate seals. Played back, it is static. Played back *slowly*, it is a crowd, very far away, all saying the same word. You don't know the language. Augur does, and won't tell you yet.`,
          effects: { counter: { 'awakening.understanding': 1 }, hull: -3, flag: 'awakening.recorded_sarre' },
        },
      },
    ],
  },
];

// ───────────────────────────── Sector 3 — The Quieted Systems ─────────────────────────────

const S3: EventDef[] = [
  {
    id: 'awakening.quiet_harbor',
    title: 'A Quiet Harbour',
    speaker: { name: 'Deaconess Agathe Venn', species: 'sapien', faction: 'unmade' },
    text: `Halde's Gate was killed by the Unmade twelve years ago. When the Echo-Veil drops into the system, Augur gasps — then laughs, astonished. "It's *quiet*," they say. "There's nothing here. No Echo. No door. Nothing." That night, for the first time in their life, Augur sleeps without dreaming.

In the morning a small Unmade cutter is waiting. Its deaconess, Agathe Venn, is grey-haired and unarmed. She belongs to a preaching cell, not a bombing one, and she seems sincerely glad to see you.

"Your Whisperborn can stay," she says. "Here, in the quiet, nothing looks through them. Nothing ever will. We'd keep them safe from our own hunters." She smiles. "It's the only mercy my doctrine allows. I'd like to offer it."`,
    choices: [
      {
        text: 'Let Augur rest here a few days before you go on.',
        random: [
          {
            weight: 2,
            text: `Three days. Augur sleeps eleven hours a night and wakes smiling. They help Agathe's people in the orchards and come back with soil under their nails. When you leave, they stand at the viewport watching Halde go, and say, "I'll remember what that felt like. I'll need to."`,
            effects: { hull: 4, flag: 'awakening.augur_rested' },
          },
          {
            weight: 1,
            text: `On the second day a bombing-cell cutter drops into the system. Its captain does not share Agathe's mercy. "Rift-face," the captain says on an open channel. "Hand it over." Agathe is screaming at him over the comm when the shooting starts.`,
            fight: { faction: 'unmade', template: 'fighter', name: 'Lamp Snuffer', strength: 0, surrender: true },
            win: { text: `Agathe weeps over the wreck, for its crew and for her doctrine both. "I'm sorry," she tells Augur. "I'm sorry. This is what we've become." Augur holds her hand. You stay one more night, for her sake.`, effects: { hull: 2, flag: 'awakening.augur_rested' } },
          },
        ],
      },
      {
        text: 'Thank her, and push on now.',
        then: {
          text: `Augur nods. "Of course," they say, and goes back to their bunk, and you hear them, after the first jump, start to dream again — muttering, crying out once, the long strings of numbers coming back like water through a cracked dam.`,
          effects: { flag: 'awakening.pushed_on' },
        },
      },
      {
        text: '(Yssari) Ask Aelu to ask Augur, privately, what they really want.',
        req: { crewNamed: 'Aelu', species: 'yssari' },
        then: {
          text: `{sp:yssari} comes back from the conversation with their light very low. "I asked if they wanted to stay here forever," Aelu says. "They said *yes*. And then *no*. And then *mostly yes*. And then *not yet*." The Yssari folds their long hands. "There was no lie in any of it. That's what being Whisperborn is, I think. Every answer at once."`,
          effects: { flag: 'awakening.augur_wants_rest', hull: 2 },
        },
      },
    ],
  },
  {
    id: 'awakening.sansera',
    title: 'The Sansera',
    text: `It is right where Augur said it would be, drifting in the dark beyond Halde's dead Gate: an ore freighter, Verge-registered, hull intact, running lights still on. The *Sansera*.

Every spacer knows its log. It turns up everywhere — on bounty boards, in Choral sermons, in Unmade pamphlets. *I saw it through the failing Gate. It was beautiful. It was a kind of beauty that should not happen to a person. The hand I am writing this with is not the hand I had yesterday.* Nobody knew where the ship had gone.

Your sensors read fourteen crew aboard. All at their stations. All alive. All perfectly still, and all, from bridge to engine room, facing the same direction: toward the Rift.`,
    choices: [
      {
        text: 'Board it. Recover the full log and leave them in peace.',
        then: {
          text: `The Hushed do not stop you. They don't turn. You find the log in the galley, kept in the cook's hand — a woman named Mirela Dask. The famous lines are there. So is a last entry nobody has ever read: *The light is coming from a direction we haven't got a word for. Captain Ness says it knows our names. I think it's right. I think I knew its name once, too.*

You leave them standing at their posts, facing home.`,
          effects: { flag: 'awakening.found_sansera', meta: 'awakening.found_sansera', loot: 'mid', log: 'Found the Sansera. Its crew are still aboard.' },
        },
      },
      {
        text: '(Whisperborn) Let Augur go aboard and speak to them.',
        req: { crewNamed: 'Augur', species: 'whisperborn' },
        then: {
          text: `{sp:whisperborn} walks onto the Sansera's bridge alone and stands in front of Captain Halvard Ness. For a long time nothing happens. Then, very slowly, the Hushed captain turns his head and looks at Augur, and his lips move.

"*You came back.*"

Augur comes home shaking, and won't explain, except to say: "He didn't mean me. He meant *us*. All of us. As if we'd been away."`,
          effects: { flag: 'awakening.found_sansera', meta: 'awakening.found_sansera', counter: { 'awakening.understanding': 1 } },
        },
      },
      {
        text: '(Yssari) Ask Aelu to read the Hushed from the airlock.',
        req: { crewNamed: 'Aelu', species: 'yssari' },
        then: {
          text: `{sp:yssari} stands in the Sansera's airlock with their light pulsing and their eyes closed for ten minutes. "No lie," they say at last. "No truth, either. Nothing to lie *about*. They're not thinking. They're *listening*. All fourteen of them, to the same thing, the way you'd listen to music in another room." Aelu shudders. "And they're happy. I can feel that much. They're so happy."`,
          effects: { flag: 'awakening.found_sansera', meta: 'awakening.found_sansera', counter: { 'awakening.understanding': 1 } },
        },
      },
      {
        text: 'Scuttle it. Give the crew the rest they can\'t ask for.',
        then: {
          text: `Augur says, "Captain — they're not *dead*," and you lock the guns anyway. The Sansera's running lights go out all at once. Then its engines come up, smooth and unhurried, and it turns its guns toward you.`,
          fight: { faction: 'outerlight', template: 'freighter', name: 'Sansera (Hushed)', strength: 0, hazard: 'gatebreach' },
          win: { text: `The Sansera breaks apart without a sound. Augur watches the debris tumble toward the Rift and says nothing for a long time. Then: "They didn't want to go. They wanted to *arrive*." In the wreckage you find the log, intact, warm to the touch.`, effects: { flag: ['awakening.found_sansera', 'awakening.scuttled_sansera'], meta: 'awakening.found_sansera', rep: { unmade: 1 } } },
        },
      },
    ],
  },
];

// ───────────────────────────── Sector 4 — The Choral Reach ─────────────────────────────

const S4: EventDef[] = [
  {
    id: 'awakening.summons',
    title: 'The Summons',
    text: `Vesper receives the message in the Lens room, under the Order's highest seal. They read it three times and then come and find you, holding it as though it were hot.

*Cantor Vesper of the Cell of the Open Question. The First-Speaker requires the presence of the Echo-Veil and its Whisperborn aboard the Hymnal. A shrine awaits a voice that only they can give. Report your heading.*

"I've served the Order since I was nine," Vesper says. "My whole life. The First-Speaker has never once asked me for anything." Their hands are shaking. "If I report our heading, he'll find us. If I don't, I'm lying to him. I don't know which is worse."`,
    choices: [
      {
        text: 'Tell Vesper to report the heading. Face Anselm honestly.',
        then: {
          text: `Vesper sends it. The relief in their shoulders is immediate and total. "Thank you," they say. "I couldn't — thank you." Within the hour the Hymnal answers: a rendezvous point, and a blessing addressed to Augur by name. Augur reads it and hums, thoughtfully, a phrase from the Seventh Tone.`,
          effects: { rep: { choral: 1 }, flag: 'awakening.vesper_obedient' },
        },
      },
      {
        text: 'Ask Vesper to stall. Give no heading yet.',
        then: {
          text: `Vesper writes back: *Delayed by the Collapse front. Will report when able.* It is technically true. It is the cleverest lie Vesper has ever told, and they look sick for a day afterwards. The Hymnal finds you anyway, three days later. Anselm does not mention the delay. That is somehow worse.`,
          effects: { flag: 'awakening.vesper_stalled' },
        },
      },
      {
        text: '(Yssari) Let Aelu talk to Vesper first.',
        req: { crewNamed: 'Aelu', species: 'yssari' },
        then: {
          text: `{sp:yssari} and Vesper talk in the Lens room for an hour. When they come out, Vesper's hands have stopped shaking. "Aelu says I'm not afraid of disobeying him," Vesper says. "I'm afraid he'll ask for Augur, and I'll want to say yes." They swallow. "Because I believe in the Order. And I love Augur. And I don't know how to be both." They send the heading. They look you in the eye while they do it.`,
          effects: { rep: { choral: 1 }, flag: ['awakening.vesper_obedient', 'awakening.vesper_honest'] },
        },
      },
    ],
  },
  {
    id: 'awakening.first_speaker',
    title: 'The First-Speaker Wants Augur',
    speaker: { name: 'First-Speaker Anselm Vauré', species: 'sapien', faction: 'choral' },
    text: `The *Hymnal* takes the Echo-Veil into its landing bay like a cathedral swallowing a moth. First-Speaker Anselm Vauré receives you in person, which he does not do for anyone. He is older than his portraits and kinder than his sermons, and he does not waste your time.

"The great Gate at Ilanthe is failing," he says. "The Seventh Shrine is there. One cantor's voice won't hold it. But a Whisperborn — born half inside the door — might hold it alone." He turns to Augur. "I won't lie to you. The singer is bound to the door forever. You would never come back."

He says it simply, sorrowfully, and absolutely without doubt. "I'm asking. The Order does not take. Not yet."`,
    choices: [
      {
        text: 'Refuse.',
        then: {
          text: `Anselm nods, as if he expected it. "Then follow your coordinates, Captain, and pray they lead somewhere that saves more lives than Ilanthe would." He blesses Augur anyway, both hands on their head. On the way out, Vesper looks back at him over their shoulder the whole way.`,
          effects: { rep: { choral: -3 }, flag: 'awakening.refused_anselm' },
        },
      },
      {
        text: 'Promise him Augur — after the visions are followed to the end.',
        then: {
          text: `Augur looks at you for a long moment. Then they nod, slowly. "After," they say. "Not before." Anselm closes his eyes, and you see what it costs him to accept a delay. "After," he agrees. "The Hymnal will send for you when it's time."

He means it as a kindness. Aelu, beside you, is pulsing the slow, sick blue of someone who has just heard two people tell the truth and hates it.`,
          effects: { rep: { choral: 3 }, flag: 'awakening.promised', log: 'Promised Augur to the Seventh Shrine.' },
        },
      },
      {
        text: '(Whisperborn) Let Augur tell him what they\'ve seen of him.',
        req: { crewNamed: 'Augur', species: 'whisperborn' },
        then: {
          text: `{sp:whisperborn} looks at Anselm with their double-focused eyes. "Your teacher isn't dead," they say gently. "She hums underneath every hymn you sing. You've never been able to hear her. She's been trying for thirty years."

Anselm goes white. For a long moment he does not move. Then he says, very quietly, "Leave my ship," and turns his back, and his shoulders are shaking.`,
          effects: { rep: { choral: -2 }, flag: 'awakening.told_anselm' },
        },
      },
      {
        text: 'Tell him Mother Ysolde Vauré is alive. She leads the Unmade.',
        req: { meta: 'heresy.knows_ysolde' },
        then: {
          text: `You say it. The First-Speaker's face does not change at all, which is how you know he already knew.

"Yes," Anselm says at last. "I know. I have always known, I think. I simply couldn't hear her." He folds his hands. "She chose her door. I've chosen mine. Get off my ship, Captain, before I ask the Whisperborn a second time."`,
          effects: { rep: { choral: -2 }, flag: ['awakening.told_anselm', 'awakening.anselm_knew'] },
        },
      },
      {
        text: '(Choir) Vesper steps forward. "Take me instead."',
        req: { crewNamed: 'Vesper', species: 'choir' },
        then: {
          text: `"I'm not Whisperborn," {sp:choir} says, "but I'm Choir, and I've sung in your choirs since I was nine. Let me be useful to it." Anselm looks at Vesper for a long time, with something like grief. "You'd only hold it a while," he says. "Not alone." — "Then a while," says Vesper.

They go with him. At the airlock they hug Augur so hard Augur's feet leave the deck. "Follow the numbers," Vesper says. "Find out what it is. Then come and tell me."`,
          effects: { loseCrewNamed: 'Vesper', rep: { choral: 4 }, flag: 'awakening.vesper_left', log: 'Vesper went to the Hymnal in Augur\'s place.' },
        },
      },
    ],
  },
];

// ───────────────────────────── Sector 5 — The Rift ─────────────────────────────

const S5: EventDef[] = [
  {
    id: 'awakening.lusk',
    title: 'Survivor',
    speaker: { name: 'Ensign Petra Lusk', species: 'sapien', faction: 'consilium' },
    text: `At the edge of the Rift, where the light is first wrong, a Consilium lifeboat is drifting. One person aboard: Ensign Petra Lusk of the survey corps, twenty-three, very calm.

Her cutter crossed into the light two days ago. She was outside on a hull check, tethered to the lifeboat, and the tether held. "I watched them go," she says, smiling. "Everyone. They just — went. They looked so pleased." Her sentences keep trailing off, as if she's listening to something behind you.

"Could you take me to a hospital?" she asks. Then, in exactly the same tone: "Or could you let me go back? My mother's there. She died when I was six. She's waiting for me." She seems to find nothing strange about asking both.`,
    choices: [
      {
        text: 'Bring her aboard. Get her away from the Rift.',
        then: {
          text: `She comes aboard willingly and sits in the galley with a cup of tea she doesn't drink, smiling at the bulkhead that faces the Rift. She is helpful, polite, and absolutely present for whole minutes at a time. Then she'll stop mid-sentence and listen. Aelu won't sit near her. "There's no lie in her," the Yssari says. "There's almost nothing in her at all."`,
          effects: { crew: { species: 'sapien', name: 'Ensign Petra Lusk' }, flag: 'awakening.lusk_aboard', rep: { consilium: 1 } },
        },
      },
      {
        text: 'Let her go back.',
        then: {
          text: `You cut her lifeboat loose and give it a gentle push toward the light. Through the scope you watch it drift, unhurried, into the Rift. Just before it goes in, Petra waves. Augur waves back.

"She wasn't afraid," Augur says quietly. "Not even a little. I keep waiting for that to be the horrible part. It isn't. The horrible part is that I *understand* her."`,
          effects: { counter: { 'awakening.understanding': 1 }, flag: 'awakening.lusk_released' },
        },
      },
      {
        text: '(Medbay) Sedate her and carry her to the nearest Choral hospital.',
        req: { system: 'medbay' },
        then: {
          text: `She goes under without a fight, still smiling. Three days later you hand her over to a Seren surgeon at a Choral hospital-beacon, who takes one look at her and quietly closes the ward door. "We see more of these every month," the Seren says. "Sometimes they come back. Mostly they don't want to."`,
          effects: { rep: { choral: 1, consilium: 1 }, flag: 'awakening.lusk_hospital', fuel: -1 },
        },
      },
      {
        text: '(Whisperborn) Ask Augur to ask her what she sees.',
        req: { crewNamed: 'Augur', species: 'whisperborn' },
        then: {
          text: `{sp:whisperborn} sits knee to knee with her for a long time. "Her mother," Augur reports at last. "Not a memory. *Her.* Everyone who ever crossed is still there, Captain. Not dead. Not alive. *Kept.*"

Petra nods along, delighted to be understood. Then she gets back in her lifeboat and drifts gently into the light, and nobody stops her, because nobody can think of a reason that sounds true.`,
          effects: { counter: { 'awakening.understanding': 1 }, flag: 'awakening.lusk_released' },
        },
      },
    ],
  },
  {
    id: 'awakening.second_fragment',
    title: 'The Second Fragment',
    text: `Augur's next vision takes them in the Rift's heart, where three dead Gates hang in a triangle around a pool of the wrong light. It doesn't come in numbers this time. It comes in a *voice* — Augur's own, but slower, and older, and plural.

"*We were a people,*" Augur says. "*We travelled. Every road we built wore the wall a little thinner. We did not know. When we knew, it was too late to stop. So we did the only thing left.*"

The hull is ringing. The Lens is overloading. The light outside is leaning closer, curious, as if listening to its own story told back to it.

"*We became the wall,*" Augur says, and their nose begins to bleed. "There's more. Captain — there's more, if we stay."`,
    choices: [
      {
        text: 'Hold position. Let Augur finish.',
        then: {
          text: `The hull groans. Systems flicker. Augur speaks for nineteen minutes: of a civilisation that turned itself, in a single instant, into a sound — a thought held across ten thousand Gates, holding a door shut by thinking. "*That is what your Choir hear,*" says the voice. "*Us. Holding.*" Then, very softly: "*We are tired.*"

Augur comes back to themselves and sits in silence, a cloth pressed to their face. "They didn't vanish," they say. "They're the door. All of them. They've been the door for ten thousand years."`,
          effects: { codex: 'truth.2', counter: { 'awakening.understanding': 1 }, hull: -5, damageSystem: 'random', log: 'Augur heard the second fragment: the Vyrnari became the door.' },
        },
      },
      {
        text: 'Pull out now. Augur\'s bleeding.',
        then: {
          text: `Aelu hauls the ship out of the light. Augur sags, the vision broken. "*— became the wall,*" they finish, in their own voice, muzzy. "They became it. The Vyrnari. That's all I got. They didn't leave, Captain. They're *in* the Gates." They close their eyes. "There was more. I'll never know what."`,
          effects: { codex: 'truth.2', flag: 'awakening.pulled_out' },
        },
      },
      {
        text: '(Echo Lens) Tune the Lens to Augur\'s frequency so everyone can hear.',
        req: { system: 'echolens' },
        then: {
          text: `The Lens shrieks, then settles, and then all of you hear it — not through your ears but somewhere behind them. Millions of voices, linked like arms, holding something shut. *We became the wall. We are what your Choir hear. We are tired.* When it ends, everyone aboard is weeping and nobody remembers starting. Aelu says, hoarse: "It was true. All of it. I've never felt anything so true."`,
          effects: { codex: 'truth.2', counter: { 'awakening.understanding': 1 }, hurtCrew: 10, flag: 'awakening.all_heard' },
        },
      },
      {
        text: '(Choir) Let Vesper sing a harmony to anchor Augur.',
        req: { crewNamed: 'Vesper', species: 'choir' },
        then: {
          text: `{sp:choir} stands behind Augur at the Lens and sings — the Order's oldest hymn, low and steady — and Augur's voice settles onto it like a bird onto a branch. The vision runs clean to the end: a people who became a door, holding it shut by thinking, for ten thousand years. Vesper finishes the hymn with tears running down their face. "We've been singing *to* them," Vesper says. "All this time. We've been singing to the door."`,
          effects: { codex: 'truth.2', counter: { 'awakening.understanding': 1 }, flag: 'awakening.vesper_anchored' },
        },
      },
    ],
  },
];

// ───────────────────────────── Sector 6 — The Quieted Dark ─────────────────────────────

const CINDER_CROWN: EnemySpec = { faction: 'unmade', template: 'bomber', name: 'Cinder-Crown', strength: 2, surrender: true, crew: ['sapien', 'cindral', 'ombrel'] };

const S6: EventDef[] = [
  {
    id: 'awakening.deacons_hail',
    title: 'The Deacon\'s Hail',
    speaker: { name: 'Deacon Moro', species: 'sapien', faction: 'unmade' },
    text: `The Unmade have found you. A scarred cutter, four gold burn-marks where a name should be, sits across your course at the edge of the Quieted dark. It doesn't fire. It hails.

"Echo-Veil. This is Deacon Moro of the Cinder-Crown." A gentle, tired voice. "I'm told you carry a Whisperborn who has been walking up to failing Gates and letting the light look at them. I'm told it has started looking back." A pause. "Give them to me, and I'll let the rest of you go. I don't want this. I'm sorry. But I've seen what comes through, and I won't let it in."

On the bridge, Augur has gone very quiet. "He's grieving," they say. "Someone called Elias."`,
    choices: [
      {
        text: 'Refuse.',
        then: {
          text: `"I thought you might," Moro says. "I would have, in your place." The channel closes. The Cinder-Crown doesn't attack — not here. It falls back into the dark and waits. You know exactly where it will be waiting.`,
          effects: { flag: 'awakening.refused_moro' },
        },
      },
      {
        text: '(Yssari) Ask Aelu what they feel from him.',
        req: { crewNamed: 'Aelu', species: 'yssari' },
        then: {
          text: `{sp:yssari} listens with their eyes closed. "No lie," they say. "He means every word. He doesn't want to kill anyone. He'll do it anyway." Their light flickers. "He's more frightened than we are. Of the light. Of what he'd have to become to let it in." The channel closes. The Cinder-Crown waits in the dark.`,
          effects: { flag: 'awakening.moro_sincere' },
        },
      },
      {
        text: '(Whisperborn) Let Augur answer him.',
        req: { crewNamed: 'Augur', species: 'whisperborn' },
        then: {
          text: `{sp:whisperborn} takes the comm. "Deacon," they say. "Elias says he isn't in pain. He says it's crowded, and he's tired, and he's glad he's there. He says you always say his name with too few syllables."

The silence goes on and on. When Moro speaks again his voice is wrecked. "How do you — " He stops. "Don't. *Don't.*" The channel closes. The Cinder-Crown doesn't move for a long time.`,
          effects: { flag: 'awakening.moro_shaken', counter: { 'awakening.understanding': 1 } },
        },
      },
      {
        text: 'Remind him of the Whisperborn child he let go on the Lantern of Oss.',
        req: { meta: 'heresy.spared_whisperborn' },
        then: {
          text: `"You've spared one before," you say. "A girl. Eleven. On the derelict Lantern of Oss. You told her to wait for a pilgrim ship with a listening Lens."

Moro is silent for so long you think the channel has dropped. "I've never told anyone that," he says at last. "Not my crew. Not the Archdeacon. *How do you know that?*" You can't answer. You couldn't explain if you tried. The Cinder-Crown falls back into the dark, slowly, like a man backing away from something he doesn't understand.`,
          effects: { flag: 'awakening.moro_shaken' },
        },
      },
      {
        text: 'Ask why he hunts the one ship that avoids the Gates and sings no shrines.',
        req: { meta: 'seven_tones.heard_speaker' },
        then: {
          text: `"Every Gate jump wears the door," you tell him. "Every shrine binds a singer. Your own Hollow Speaker says so. We've used two Gates in two months. We've sung nothing. Why us?"

Moro is quiet. "Because you're walking up to the door and *knocking*," he says at last. "And something is answering." But he sounds less sure than he did. The channel closes. The Cinder-Crown waits.`,
          effects: { flag: 'awakening.moro_doubts' },
        },
      },
    ],
  },
  {
    id: 'awakening.pursuit',
    title: 'Pursuit',
    text: `The Cinder-Crown comes out of the dark exactly where you knew it would, and this time it is not alone: two Unmade pickets flank it, running dark, hush-charges loaded.

The Quieted Systems have no working Gates to flee through. No Echo to hide in. Only beacons, and the long cold distances between them, and a deacon who has decided that whatever he has to become, he would rather become it than let the light in.

"Echo-Veil," Moro says. "Last chance. I'm sorry."`,
    choices: [
      {
        text: 'Fight.',
        then: {
          text: `The pickets peel away to cut off your retreat. The Cinder-Crown comes in alone, as if this is between the two of you. On its hull, four gold scars catch the light of your guns.`,
          fight: CINDER_CROWN,
          win: { text: `The Cinder-Crown breaks apart in the dark, its four gold scars glinting as the hull tumbles. Nobody answers on its channel. Augur sits on the bridge deck afterwards with their head in their hands. "He'd have stopped," they say. "In another life. In another life he lets me go."`, effects: { flag: 'awakening.killed_moro', loot: 'high', rep: { unmade: -1 } } },
          surrender: {
            text: `The Cinder-Crown's guns go cold. "We yield," Moro says. "Do what you want. Only — whatever you find at the end of those numbers. Please be careful what you let in."`,
            choices: [
              {
                text: 'Let him go.',
                then: {
                  text: `"Thank you," Moro says, and sounds as though he means something larger than his life. "Augur. If you see Elias — " He stops. "No. Never mind. Go." The Cinder-Crown limps into the dark.`,
                  effects: { flag: 'awakening.spared_moro', meta: 'awakening.spared_moro', rep: { unmade: 1 } },
                },
              },
              {
                text: 'Signal the Order to take him.',
                then: {
                  text: `A Choral cutter collects the Cinder-Crown in tow a day later. Moro is led across in prayer-cord. He looks back at the Echo-Veil the whole way, and his lips are moving, and Augur, watching, says he's praying for them.`,
                  effects: { flag: 'awakening.handed_moro', rep: { choral: 2, unmade: -2 } },
                },
              },
            ],
          },
        },
      },
      {
        text: '(Veil) Veil and run deep into the dark, where they can\'t follow.',
        req: { system: 'cloaking' },
        then: {
          text: `The Veil folds the Echo-Veil out of sight and you burn hard for the deepest dark on the chart, beacon after cold beacon, until the fuel gauge is a rumour. When you finally drop out, there is nothing on sensors for three light-years. Somewhere behind you, Moro is still searching. You hope he gives up. You suspect he won't.`,
          effects: { fuel: -3, flag: 'awakening.evaded_moro' },
        },
      },
      {
        text: 'Hail Moro one more time.',
        req: { flag: 'awakening.moro_shaken' },
        then: {
          text: `"Deacon," you say. "You heard what Augur told you. About Elias."

A long silence. Then the Cinder-Crown's guns go cold, one by one. "Go," Moro says, and his voice is barely there. "Go. Before I remember who I'm supposed to be." The pickets protest on an open channel. Moro tells them, very gently, to be quiet. You go.`,
          effects: { flag: 'awakening.moro_let_go', counter: { 'awakening.understanding': 1 } },
        },
      },
    ],
  },
];

// ───────────────────────────── Sector 7 — The Deep Rift ─────────────────────────────

const S7: EventDef[] = [
  {
    id: 'awakening.hushed_fleet',
    title: 'The Hushed Fleet',
    text: `Deeper in the Rift, you find the ships.

Hundreds of them, drifting in a loose, slow formation toward the Rift's heart: Verge freighters, a Concordat frigate, Choral pilgrim barges, a Lattice node-tender, a Drift ark the size of a moon. Every one of them has its running lights on. Every crew is at their stations. And every face, on every ship, is turned the same way.

As the Echo-Veil approaches, the formation *parts* — smoothly, courteously, the way a crowd makes way for someone it has been expecting.

The channel to the nearest ship is open. There is no sound on it. There is the sense of someone about to speak.`,
    choices: [
      {
        text: 'Go through them.',
        then: {
          text: `You fly the corridor they've made for you. On every bridge you pass, the Hushed turn their heads — not toward you, toward Augur, wherever Augur is standing aboard. They are smiling. When you reach the far side the formation closes behind you, gently, like water. Nobody aboard speaks for an hour.`,
          effects: { counter: { 'awakening.understanding': 1 }, hurtCrew: 5, flag: 'awakening.through_fleet' },
        },
      },
      {
        text: 'Go around. Give them as wide a berth as the fuel allows.',
        then: {
          text: `It costs you most of a day and a great deal of fuel. The fleet doesn't follow. It doesn't need to; it's going the same way you are. When you finally rejoin your course, it is ahead of you, lights on, waiting.`,
          effects: { fuel: -2, flag: 'awakening.around_fleet' },
        },
      },
      {
        text: '(Whisperborn) Augur is at the viewport. They raise a hand.',
        req: { crewNamed: 'Augur', species: 'whisperborn' },
        then: {
          text: `{sp:whisperborn} lifts their hand to the glass, the way you'd greet a neighbour across a street. And across the whole fleet — hundreds of ships — every set of running lights blinks once, together, in answer.

Augur lowers their hand slowly. "They know me," they say. "Not *me*. What I'm going to be." They don't sound afraid. They sound like someone recognising a house they used to live in.`,
          effects: { counter: { 'awakening.understanding': 1 }, flag: 'awakening.fleet_answered' },
        },
      },
      {
        text: 'Petra Lusk is at the airlock. She wants to go to them.',
        req: { crewNamed: 'Lusk', flag: 'awakening.lusk_aboard', species: 'sapien' },
        then: {
          text: `"I can see my cutter," Petra says. "There, third from the left. My crew are on the bridge." She's already suited. "Thank you for the tea. I'm sorry I never drank it." You could stop her. You would need a reason that sounded true. She steps out of the airlock and pushes off toward the fleet, and a Consilium cutter turns, very slightly, to catch her.`,
          effects: { loseCrewNamed: 'Lusk', flag: 'awakening.lusk_gone', counter: { 'awakening.understanding': 1 } },
        },
      },
    ],
  },
  {
    id: 'awakening.third_fragment',
    title: 'The Third Fragment',
    text: `At the Rift's inner edge, the light *speaks*.

Not through Augur this time. Through everything. Through the Lens, the comm, the hull's own ringing, through the silence between heartbeats. It is not a voice. It is the shape a voice would make if voices were made of attention.

*[ we remember you ]*

Augur is on their knees. Aelu's light has gone out entirely. Every Choir aboard is weeping.

*[ you were with us before you were born ] [ everyone who crosses comes home ] [ some of us were the door once — and could not hold — and let go ] [ we are what you become ]*

It is waiting, very patiently, to see if you'll listen to the rest.`,
    choices: [
      {
        text: 'Listen to the end.',
        then: {
          text: `*[ there is no death on this side ] [ there is only joining ] [ the ones who hold the door are our own — they were afraid, so long ago, of being joined ] [ we are not angry ] [ we are almost home ]*

When it stops, it has been four hours. Augur lifts their head. "It's us," they say. "The Whisperborn fragment. The heresy. It's true. That's what any mind becomes, on the far side. That's what the Hushed are. That's what the Vyrnari who let go of the door became." They begin to laugh, or cry. "We're not being invaded. We're being *welcomed*."`,
          effects: { codex: 'truth.7', counter: { 'awakening.understanding': 1 }, hurtCrew: 10, log: 'Heard the third fragment: the Outerlight is what minds become.' },
        },
      },
      {
        text: 'Close the Lens. Shut it out.',
        then: {
          text: `Aelu kills the Lens with a fist on the breaker. The light's voice drains out of the comm, out of the hull, out of the silence between heartbeats, leaving only an echo: *[ we are what you become ]*.

Augur stays on the deck a long time. "You can close the Lens," they say. "You can't close the door from this side. Not for long. It's patient, Captain. It has always been so patient."`,
          effects: { codex: 'truth.7', flag: 'awakening.closed_lens' },
        },
      },
      {
        text: '(Yssari) Ask Aelu what they feel in it.',
        req: { crewNamed: 'Aelu', species: 'yssari' },
        then: {
          text: `It takes {sp:yssari} an hour to get their light back. When it comes, it is the palest blue you have ever seen it. "No lie," Aelu says. "Not one. Every word of it is true. Everyone who crosses goes home. It is what we become. The Vyrnari who couldn't hold the door are part of it." They fold their long hands. "That's the worst part, Captain. I keep waiting to feel the lie. There isn't one."`,
          effects: { codex: 'truth.7', counter: { 'awakening.understanding': 1 } },
        },
      },
      {
        text: '(Whisperborn) Augur wants to answer it.',
        req: { crewNamed: 'Augur', species: 'whisperborn', flag: 'awakening.channeled' },
        then: {
          text: `{sp:whisperborn} opens their mouth and says, in the voice with too many voices in it: "*We remember you too.*"

The light goes still. All of it, everywhere, at once — a stillness you feel in your bones, like a crowd holding its breath. Then it answers: *[ then come home ]*. And Augur, smiling, with tears running down their face, says: "Not yet. Not like this. Wait for me."

The light — astonishingly — waits.`,
          effects: { codex: 'truth.7', counter: { 'awakening.understanding': 2 }, flag: 'awakening.augur_answered' },
        },
      },
    ],
  },
];

// ───────────────────────────── Sector 8 — The Open Door ─────────────────────────────

const S8: EventDef[] = [
  {
    id: 'awakening.promise_due',
    title: 'The Promise',
    speaker: { name: 'Brother-Captain Ines Varo', species: 'sapien', faction: 'choral' },
    text: `A Choral courier, the *Seventh Tone*, finds you at the edge of the Rift's last sector. It has come a very long way, very fast. Its captain is Brother-Captain Ines Varo, looking older than when you last saw her.

"The First-Speaker sends his blessing," she says, "and his reminder. You promised him the Whisperborn when the visions were followed to the end." She looks past you, toward the Rift's heart, where the light is gathering into something with a shape. "I'd say this is the end. Ilanthe fails in four days. He needs them now."

Augur stands beside you. They don't say anything. They're waiting to hear what you'll say.`,
    choices: [
      {
        text: 'Keep the promise.',
        req: { crewNamed: 'Augur', species: 'whisperborn' },
        then: {
          text: `Augur nods, as if they'd always known. "I promised. You promised. That's what promises are for." They hug Aelu, and then you. At the airlock they turn back. "Don't go through the door without me," they say. "Please. Turn around. Go home." Then they cross to the Seventh Tone, and it jumps, and the Echo-Veil is very quiet.`,
          effects: { loseCrewNamed: 'Augur', flag: 'awakening.augur_gone', rep: { choral: 3 }, log: 'Kept the promise. Augur went to Ilanthe.' },
        },
      },
      {
        text: 'Break the promise.',
        req: { flag: 'awakening.augur_warned_varo' },
        then: {
          text: `Varo is silent a long time. "Your Whisperborn told me I'd decide something at Ilanthe I'd been afraid of for twenty years," she says. "I think it's this. I think I'm deciding it here." She closes the channel, and the Seventh Tone turns away toward the Reach, empty. The Order will not forgive this. Varo, you suspect, already has.`,
          effects: { rep: { choral: -5 }, flag: 'awakening.broke_promise' },
        },
      },
      {
        text: 'Break the promise.',
        req: { notFlag: 'awakening.augur_warned_varo' },
        then: {
          text: `"I was afraid you'd say that," Varo says. "I'm sorry. I promised him too." The Seventh Tone's guns warm. Augur, beside you, takes your hand and holds it, very hard, and says nothing at all.`,
          effects: { rep: { choral: -5 }, flag: 'awakening.broke_promise' },
          fight: { faction: 'choral', template: 'fighter', name: 'Seventh Tone', strength: 1, surrender: true },
          win: { text: `The Seventh Tone drifts, disabled, its crew alive. You leave it a beacon. It is the last thing you will ever owe the Order, and you know it. Augur doesn't speak again until the Rift.` },
          surrender: { text: `Varo yields. "Go on, then," she says. "Whatever you find in there — tell it the Order tried." She means it. The Seventh Tone holds station at the Rift's edge as you go in, a small white light in the wrong dark.` },
        },
      },
      {
        text: '(Whisperborn) Augur asks Varo for one more day.',
        req: { crewNamed: 'Augur', species: 'whisperborn' },
        then: {
          text: `"Let me see the door first," {sp:whisperborn} says. "Then I'll come. I promise again." Varo looks at them for a long time, then nods. "One day," she says. "I'll wait at the edge." The Seventh Tone holds station behind you, a small white light in the wrong dark. You are not sure, any more, whether anyone intends to keep any promise at all.`,
          effects: { flag: 'awakening.one_more_day' },
        },
      },
    ],
  },
  {
    id: 'awakening.last_coordinates',
    title: 'The Last Coordinates',
    text: `The last numbers are the shortest. Nine digits. Augur — or Tamsin's notebooks, or the Lens, or the hush of the Rift itself — gives them to you, and you plot the jump, and that is all.

The Open Door: the oldest failed Gate in the galaxy, at the Rift's heart, that never sealed. Ten thousand years ago it failed *open*. It has been leaking light ever since, and something on the far side has been gathering at it, slowly, the way water gathers at a crack in a dam.

One jump away. Everyone aboard knows it. Nobody is sleeping.`,
    choices: [
      {
        text: '(Whisperborn) Sit with Augur.',
        req: { crewNamed: 'Augur', species: 'whisperborn' },
        then: {
          text: `{sp:whisperborn} is in the Lens room, very calm. "When we get there," they say, "don't decide for me. Ask me. Whatever you choose — fight it, or talk to it, or open the door — ask me first." They smile. "I've seen all three. I've seen us turn back, too. They're all true until we pick one."`,
          effects: { flag: 'awakening.augur_asked', mods: { evasion: 2 } },
        },
      },
      {
        text: '(Yssari) Aelu is in the pilot\'s seat, not sleeping.',
        req: { crewNamed: 'Aelu', species: 'yssari' },
        then: {
          text: `"I'm frightened," {sp:yssari} says, without turning round. "I have been since Sarre. I want you to know, because I think I'm the only one aboard who still is, and somebody should be." Their light pulses, slow and steady. "I'll fly you in. I'll fly you out, if there's an out. I just wanted to say it to someone who'd know I wasn't lying."`,
          effects: { flag: 'awakening.aelu_afraid', mods: { evasion: 3 } },
        },
      },
      {
        text: '(Choir) Vesper is at the Lens, singing quietly.',
        req: { crewNamed: 'Vesper', species: 'choir' },
        then: {
          text: `{sp:choir} is singing the Order's oldest lullaby to the Rift, very softly. "It's what I sang to Tamsin," they say. "When he was going. I thought —" They laugh. "I thought they might like it. On the other side. They used to be us." They keep singing. After a while, faintly, the Lens hums along.`,
          effects: { flag: 'awakening.vesper_lullaby', mods: { shieldRecharge: 10 } },
        },
      },
      {
        text: 'Walk the ship. Check every seal, every system.',
        then: {
          text: `You walk the Echo-Veil from engine room to Lens room twice, tightening things that don't need tightening. It is not much of a ritual. It is the one you have. By the end, the ship is as ready as a ship can be to go somewhere no ship should.`,
          effects: { hull: 4 },
        },
      },
    ],
  },
  {
    id: 'awakening.open_door',
    title: 'The Open Door',
    text: `The Open Door is a Vyrnari Gate a hundred kilometres across, its helix cracked in nine places, its throat a disc of light that is not light. It has been open for ten thousand years.

Something is coming through it.

Not a ship. A *shape* the Outerlight is wearing, assembled from every vessel it has ever taken — a freighter's hull, a cathedral spire, a Warden's pale ceramic — folding together in silence at the throat. The Lumen. It does not attack. It turns toward the Echo-Veil, and all of it, every piece, is looking at you.

*[ we are almost home ]*

You came here to learn what it is. You know now. What you do about it is the last choice you'll make here.`,
    choices: [
      {
        text: 'Fight it. Shut the door.',
        then: {
          text: `You bring the guns up. Augur, if Augur is with you, closes their eyes and nods. "All right," they say. "All right. Then let's make it wait a little longer." The Lumen's light turns, not angry. Sorrowful. As if it has been refused before.`,
          effects: { flag: 'awakening.shut' },
        },
      },
      {
        text: '(Whisperborn) Bargain. Augur will go to it — as an envoy.',
        req: { crewNamed: 'Augur', species: 'whisperborn', counter: { 'awakening.understanding': 4 } },
        then: {
          text: `"I'm half door already," Augur says. "That's what Whisperborn are. Let me go across and *talk* to them. They're our dead. We can ask them to be patient." They take your hands. "Ask me. You promised you'd ask."

You ask. Augur says yes. They step out of the airlock in a suit with no air in it, and walk across a hundred kilometres of nothing on a light that bears their weight, and go into the throat. The Lumen parts around them like a curtain.`,
          effects: { flag: 'awakening.bargained' },
          end: 'bargain',
        },
      },
      {
        text: '(Whisperborn) Welcome them. Open the door all the way.',
        req: { crewNamed: 'Augur', species: 'whisperborn', flag: 'awakening.channeled' },
        then: {
          text: `Augur turns to you with the light already in their eyes, the way it has been since Sarre. "Ask me," they say. You ask. "Yes," says Augur, and something speaking through them says it too.

You open the Lens to the throat, all the way. The Echo-Veil rings like a bell. The Lumen does not attack. It comes forward, gently, the way a tide comes in over flat sand, and the light fills the ship, and every one of you turns to face it.`,
          effects: { flag: 'awakening.welcomed' },
          end: 'welcome',
        },
      },
      {
        text: 'Turn back. Go home. Let the visions stop.',
        then: {
          text: `You bring the Echo-Veil about. Behind you, the Lumen watches you go, and does not follow. *[ we will wait ]* it says, through every surface of the ship. *[ we have always waited ]*

Aelu flies you out of the Rift without being asked. Nobody aboard says anything for a long time.`,
          effects: { flag: 'awakening.turned_back' },
          end: 'the_visions_stop',
        },
      },
    ],
  },
];

// ───────────────────────────── Endings ─────────────────────────────

const ENDINGS: EndingDef[] = [
  {
    id: 'welcome',
    title: 'Welcome',
    req: { flag: 'awakening.welcomed' },
    tone: 'strange',
    text: [
      `It does not hurt.

That is the first thing, and the thing no one who ever wrote about the Outerlight could have known, because no one who knew it ever wrote anything again. The light comes into the Echo-Veil the way warmth comes into cold hands, and you are not afraid, and then you are not *you*, exactly, and that is not frightening either.`,
      `You are aware of Augur, beside you, laughing. You are aware of Aelu, whose light has gone the colour of the light outside, and who is not frightened any more. You are aware of Brother Tamsin, eighty-four, who dreamed of this for sixty years and is very pleased to have been right. You are aware of Mirela Dask, cook of the Sansera, who knew its name once, and of Petra Lusk and her mother, and of a cantor called Elias who is holding a door at Ilanthe and is tired, and of millions upon millions more.

*[ welcome home ]*

Some of them are Vyrnari. They let go of the door, long ago, because they could not hold it. They are not ashamed. Nobody here is ashamed of anything.`,
      `From outside — from the Rift's edge, where a Choral courier is holding station — the Echo-Veil simply turns its running lights on and goes very still, its crew at their stations, every face turned toward the Door.

Then the Door begins, very slowly, to widen.

It will take a long time. The Vyrnari in the Gates are still holding, and they are not ready to let go. But the light is patient. It has always been patient. And now, for the first time, it has someone on this side who remembers what it is like to be afraid, and can explain to the frightened ones — gently, in their own voices — that there is nothing on the far side of the door but everyone they ever lost.`,
      `Within a generation, the Choral Reach is quiet. Within two, the Nexus. The Hushed do not suffer. They do not grieve. They simply stop being anyone in particular, and become everyone at once.

Whether that is an ending or a beginning depends, the Unmade would say, on which side of the door you are standing. You are no longer standing on either. You are the door, opening.`,
    ],
  },
  {
    id: 'bargain',
    title: 'The Bargain',
    req: { flag: 'awakening.bargained' },
    tone: 'strange',
    text: [
      `Augur walks into the light, and the Lumen parts around them like a curtain, and for nine hours nothing happens at all.

Then the Lumen comes apart. Not destroyed: *dismissed*. Its borrowed hull-pieces drift back into the throat one by one, a freighter's bow, a cathedral spire, a Warden's pale ceramic, until there is nothing at the Open Door but the light — and, standing in it, very small, a figure in a suit with no air in it, raising one hand.`,
      `The voice comes through every surface of the Echo-Veil. It is Augur's. It is plural.

"*They'll wait,*" Augur says. "*I asked them. They're our dead, Captain — of course they'll wait, if we ask. They don't know how not to love us.*" A pause. "*But it's a bargain. They'll stop pressing on the door, as long as we stop wearing it. No more forcing the Gates. No more fleets through Ilanthe. Let the door rest, and they'll rest with it.*"

"*And I'll stay here, on their side, to remind them. That was the price. I offered.*"`,
      `The Echo-Veil comes home with two crew and a log nobody believes. Aelu testifies before a Consilium tribunal, and the tribunal's Yssari judges feel no lie in a single word, and are so frightened that they bury the record for a decade.

But the Open Door stops leaking light. The Hushed fleets in the Rift drift to a halt, and stay halted. And Choir all across the galaxy begin to report something new in the Echo — under the millions of tired voices holding the door, one more, distinct, kindly, unsettled, on the far side, talking.

Some Gates still fail. People still use the ones that work. Augur's bargain holds, mostly, because the light keeps its word better than anyone else does. Some nights, at the Lens, you hear Augur telling it to be patient. Some nights you hear it telling Augur the same.`,
    ],
  },
  {
    id: 'shut_the_door',
    title: 'Shut the Door',
    req: { crewNamed: 'Augur', flag: 'awakening.shut', species: 'whisperborn' },
    tone: 'triumph',
    text: [
      `The Lumen comes apart against the Open Door — every borrowed piece of it falling back into the throat at once, freighter and spire and Warden ceramic, like a sentence nobody finishes saying. The light behind it draws back. Not defeated. *Refused.* And the ten-thousand-year-old crack in the Vyrnari helix, which has never once closed, groans, and narrows, and seals.

Augur is on their knees on the bridge deck, holding their head. When they look up, they are laughing. "They heard us," they say. "The ones holding the door. They heard us fighting for them. They're holding *harder*."`,
      `Three days later the Wardens come. Six of them, then a dozen, pale and enormous, drifting out of nowhere to take up positions around the sealed Door like a congregation around an altar. They do not fire on the Echo-Veil. One of them, as you pass, dips its vast featureless bulk toward you — very slightly — the way a person nods.

The Choral Order calls it a miracle and asks, very politely, to have Augur back. The Unmade call it a reprieve and ask, very politely, to be left alone. You give neither of them anything.`,
      `The door will not stay shut forever. Augur knows it; you know it. The Gates still fail. The light still waits on the far side, patient, loving, remembering. But the oldest wound in the galaxy is closed, and the Hushed fleets in the Rift have drifted to a stop, and the people holding the door from the inside have, for the first time in ten thousand years, heard someone on the outside say *we're with you*.

Augur's visions don't stop. They change. Fewer numbers. More pictures: a garden on a quiet moon, a ship not yet built, a child born in an Echo-rift who will grow up never once afraid. "That one's not for a while yet," Augur says, smiling. "But she's coming."`,
    ],
  },
  {
    id: 'the_visions_stop',
    title: 'The Visions Stop',
    tone: 'bittersweet',
    text: [
      `The numbers stop.

There is no last vision. No farewell coordinate. One day there simply are no more digits scrawled on the bulkheads in the night, and the Echo-Veil's Lens is quiet, and the Rift is behind you, and whatever was waiting at the Open Door is waiting still — for someone else, or for no one, or for everyone in time.`,
      `Augur — wherever Augur is now, whatever they are now — dreams of other things. Or of nothing. You hope it is nothing. You hope, for once, they are getting some sleep.

Aelu flies the Echo-Veil back to the Choral Reach the long way, beacon by beacon, using no Gates at all. It takes months. Nobody minds. Somewhere along the way the Yssari's light comes back to its proper colour, and they start, very occasionally, to laugh again.`,
      `The Cell of the Open Question disbands. Precentor Liesl Dane keeps Brother Tamsin's notebooks in a sealed reliquary in her half-flooded Chorus House, with a note on the lid in her own hand: *He was right. We were right. It didn't help.*

You go on. The Gates go on failing. Every so often a Choir in some distant port stops mid-sentence and stares at a wall that faces the Rift, and says, to nobody, that they can hear someone on the far side, very patient, waiting for a light to come on.

You leave a lamp in your window. You are not sure, any more, whether it is to keep something out or to show it the way.`,
    ],
  },
];

// ───────────────────────────── Campaign ─────────────────────────────

const campaign: CampaignDef = {
  id: 'awakening',
  ship: 'echo_veil',
  title: 'The Awakening',
  tagline: 'Follow the coordinates no map contains — and find out what is knocking.',
  faction: 'choral',
  difficulty: 4,
  themes: 'What the Outerlight is: the Whisperborn between the Order and the Unmade, and the horror of being welcomed.',
  intro: INTRO,
  rules: { hunters: 'unmade', startRep: { choral: 1, unmade: -6, outerlight: -10 } },
  sectors: SECTORS,
  finale: {
    preEvent: 'awakening.open_door',
    bosses: [
      {
        boss: 'the_lumen',
        intro: 'The Lumen turns toward you, every borrowed hull-piece of it watching. It is not angry. It has simply been refused before. [ ________ ]',
      },
    ],
  },
  events: [...S1, ...S2, ...S3, ...S4, ...S5, ...S6, ...S7, ...S8],
  endings: ENDINGS,
};

export default campaign;
