import type { CampaignDef, ChoiceDef, EndingDef, EventDef } from '../../types';

// The Wardens' Eye — Sealwalker (Warden-salvage). Truth fragments 3 and 6.
// Thread Seventeen (it/its) also appears in the_offer; keep its voice consistent.
// Crew: Devi Rook (Sapien, she/her), Keeper (Graven, they/them), Lull (Ombrel, they/them).
// Joinable: Cataloguer Odile Brask (Choir, she/her); Seventeen in a borrowed body (Hollow, it/its).

const SEVENTEEN = { name: 'Thread Seventeen', faction: 'lattice' as const };
const DACE = { name: 'Quillon Dace', species: 'sapien' as const, faction: 'blackvein' as const };

// ───────────────────────────── sector 1 ─────────────────────────────

const S1: EventDef[] = [
  {
    id: 'wardens_eye.salvage',
    title: 'The Salvage',
    speaker: { name: 'Devi Rook', species: 'sapien', faction: 'independent' },
    text: `The Warden's carcass is still where you left it: ten kilometres of pale Vyrnari ceramic, split down one flank, drifting in the Graveyard Belt with the wreckage of whatever killed it. Devi Rook didn't kill it. She just got there first, with a cutting torch and no sense of proportion.

The shard she pulled from its heart sits in Sealwalker's reactor now, humming. Everything aboard hums with it.

"The eye," Devi says, pointing at a lens the size of a house in the Warden's prow. "It sees the Gates. Not light. *Gates.* We take that, and every relic buyer in the Veins starts bidding against themself."

Keeper, the Graven, has not stopped watching the carcass since you arrived. "It is not dead," they say. "Its constructs are at their posts. They are repairing it." Lull says nothing. Lull rarely does.`,
    choices: [
      {
        text: 'Go back for the eye.',
        random: [
          {
            weight: 2,
            text: `It takes nine hours. The Warden's constructs stand at their posts in the dark corridors, pale and patient, and do not stop you. One of them turns its head to watch you pass, slowly, as if memorising your face.

The eye comes free with a sound like a bell. Mounted on Sealwalker's prow, it shows you the Gates as they really are: threads of resonance, some bright, some fraying.`,
            effects: { flag: 'wardens_eye.took_eye', upgrade: 'sensors', log: 'Took the Warden’s eye from the carcass in the Graveyard Belt.' },
          },
          {
            weight: 1,
            text: `The constructs let you reach the eye. They do not let you leave with it quietly. Three of them step away from their repairs and walk after you, unhurried, the whole way back to the airlock. Devi gets the eye aboard with a construct's hand locked around her ankle.

Everyone is bruised. Nobody is dead. The eye works. One construct stands on the carcass and watches you go.`,
            effects: { flag: 'wardens_eye.took_eye', upgrade: 'sensors', hurtCrew: 25 },
          },
        ],
      },
      {
        text: 'Leave the eye. Leave the carcass. Go.',
        then: {
          text: `Devi argues for an hour, expertly, with numbers. Keeper says nothing at all, which on a Graven is agreement. In the end Devi throws up her hands and goes to sulk in the engine room, where she can glare at the shard.

As you pull away, the carcass's eye turns, very slightly, to follow you. Nobody else sees it. You decide not to mention it.`,
          effects: { flag: 'wardens_eye.left_eye', scrap: 10 },
        },
      },
      {
        text: '(Ombrel) Send Lull through the walls to cut the eye loose unseen.',
        req: { species: 'ombrel', crewNamed: 'Lull' },
        then: {
          text: `{sp:ombrel} goes in alone, a few degrees out of phase with the carcass, walking through ceramic bulkheads the constructs have spent ten thousand years maintaining. They come back four hours later with the eye in a cargo net and an expression nobody can read.

"They didn't see me," {sp:ombrel} says. "One of them stopped working when I passed. Just stood there. Like it was listening for something it used to hear."`,
          effects: { flag: 'wardens_eye.took_eye', upgrade: 'sensors' },
        },
      },
      {
        text: '(Graven) Let Keeper ask the constructs for the eye, in their own language.',
        req: { species: 'graven', crewNamed: 'Keeper' },
        then: {
          text: `{sp:graven} stands at the carcass's breach for an hour, broadcasting in a maintenance code nobody else aboard can parse. The constructs do not answer. Then one of them sets down its tools and replies with a single long burst.

"They will not give it," {sp:graven} says. "But they told me its name. It is the Warden of the Ninth Seal. It is not dead. It is waiting for parts." A pause. "We are carrying one of them."`,
          effects: { flag: ['wardens_eye.left_eye', 'wardens_eye.knows_name'] },
        },
      },
    ],
  },
  {
    id: 'wardens_eye.scavengers',
    title: 'Bones and Buzzards',
    speaker: { name: 'Captain Marisol Teague', species: 'sapien', faction: 'blackvein' },
    text: `A Black Vein salvage tug called *Bad Penny* is picking at the edge of the wreck field, stripping the hulls of the ships the Warden killed before it died. Its captain hails with a big, friendly, lying smile.

"Devi Rook! Heard you'd hit it big. Heard you pulled something out of the big one that sings." Marisol Teague has a scar where most people have an eyebrow and a crew of six who all look hungry. "Word in the Veins is somebody very important wants it. Word is, they'd pay me just to know where you're headed."

"Share the carcass coordinates and I'll forget I saw you. Don't, and I'll remember very loudly."`,
    choices: [
      {
        text: 'Give her the carcass. There is plenty left.',
        then: {
          text: `Teague whistles at the coordinates. "That's the big one. That's the *whole* big one." *Bad Penny* is gone within the minute, burning hard for the Warden's corpse.

Keeper watches it go. "The constructs will not let them leave," they say, mildly. Devi pretends not to hear. Teague's credit transfer clears anyway, an hour later, from somewhere far away.`,
          effects: { scrap: 35, rep: { blackvein: 1 }, flag: 'wardens_eye.sold_carcass' },
        },
      },
      {
        text: 'Tell her to forget it, loudly or otherwise.',
        then: {
          text: `"Loudly it is," Teague says cheerfully, and her guns come up. *Bad Penny* is a tug with ambitions, and it has been eating Warden-killed wrecks for a month. It has bolted half of them to its own hull.`,
          fight: { faction: 'blackvein', template: 'fighter', name: 'Bad Penny', strength: 0, surrender: true },
          win: { text: `*Bad Penny* breaks up among the wrecks it was stripping, which Devi finds poetic and Keeper finds wasteful. In its hold: salvage from a dozen dead ships, and a bounty notice with Sealwalker's silhouette on it.`, effects: { flag: 'wardens_eye.bounty_seen' } },
          surrender: { text: `"Fine! Fine. Nobody hears from me." Teague pays her way out with her hold and, as a bonus, the name of who's asking about you: *Quillon Dace. Korrin Vell's relic man.* "Tell him I said nothing," she says. "Loudly."`, effects: { loot: 'mid', flag: 'wardens_eye.bounty_seen' } },
        },
      },
      {
        text: `(Sapien) Let {sp:sapien} handle Teague. Salvagers have their own manners.`,
        req: { species: 'sapien', crewNamed: 'Devi' },
        then: {
          text: `{sp:sapien} takes the channel. "Marisol. You still owe me for the Kessan job. And the thing with the airlock." A pause. "And the other thing."

Teague's smile goes sour, then real. "...Fine. Fine! Professional courtesy." *Bad Penny* sheers off, and before it goes, Teague tells you who's asking: *Quillon Dace. Korrin Vell's relic man.* "He's at the Reliquary in the Veins. He doesn't take no well."`,
          effects: { flag: 'wardens_eye.bounty_seen', rep: { blackvein: 1 } },
        },
      },
    ],
  },
  {
    id: 'wardens_eye.first_contact',
    title: 'First Contact',
    text: `The exit beacon is ringing when you arrive. Not the beacon: the shard. It has been humming for days; now it rings, a pure clear note that comes up through the deck plates into your teeth.

Something answers it.

A Warden comes out of nothing at the edge of the system. No drive-flare, no Gate, no warning: one moment empty space, the next a shape like a pale blade the length of a city, turning toward you with enormous unhurried attention. It does not hail. They never hail. Its projection lance begins to warm along its spine, a line of light that makes the eye hurt.

"Most ships die here," Devi says, quite calmly, already at the engines. "Just so everyone knows. Most ships."

Keeper's hands are on the shard housing. Lull has gone very nearly transparent.`,
    choices: [
      {
        text: 'Fight. If it wants the shard, make it pay for it.',
        then: {
          text: `Sealwalker turns into the Warden's approach, which is either the bravest or stupidest thing Devi has ever seen a pilot do, and she says so on the open channel. The Warden's lance finishes warming. It does not seem to notice the insult.`,
          fight: { faction: 'wardens', template: 'cruiser', name: 'Quarantine Sentinel', strength: 0, flee: true },
          win: { text: `The Warden breaks apart into pale shards that keep their shape for a long time, like a word nobody finishes saying. In its wreck, its constructs stand at their posts, waiting. Devi strips what she can, shaking. "Second one," she says. "Nobody's ever done two."`, effects: { flag: 'wardens_eye.killed_sentinel', loot: 'high' } },
          fled: { text: `You jump with the lance's afterglow on your hull and the shard still ringing. The Warden does not follow. Not yet. Keeper puts a hand on the shard housing and leaves it there for an hour, the way you would calm an animal.`, effects: { hull: -2 } },
        },
      },
      {
        text: 'Run. Spool the drive and burn for the jump.',
        random: [
          {
            weight: 2,
            text: `Devi gives the engines everything they have and a few things they don't. The lance fires once as you jump. It takes a strip of hull the width of a corridor off Sealwalker's flank, cleanly, as if measuring you.

When you come out the other side, the shard has stopped ringing. It hums. It is waiting.`,
            effects: { hull: -6 },
          },
          {
            weight: 1,
            text: `The drive is three seconds short when the Warden's lance pins Sealwalker's engines in place, gently, the way you would hold a moth. It does not fire. It turns, and comes for you.`,
            fight: { faction: 'wardens', template: 'cruiser', name: 'Quarantine Sentinel', strength: 0, flee: true },
            win: { text: `It dies. You do not know how. Devi is laughing the high helpless laugh of somebody who has survived a thing twice that should have killed her once. Keeper sits down on the deck and does not get up for some time.`, effects: { flag: 'wardens_eye.killed_sentinel', loot: 'high' } },
            fled: { text: `You break the pin and jump with your engines smoking. The Warden lets you go, or loses interest, or forgets. With Wardens it is impossible to tell, and Keeper says that is the point.`, effects: { hull: -3 } },
          },
        ],
      },
      {
        text: '(Graven) Let Keeper sing the shard quiet.',
        req: { species: 'graven', crewNamed: 'Keeper' },
        then: {
          text: `{sp:graven} lays both hands on the shard housing and hums. It is a maintenance tone: a low, steady note, the sound a Vyrnari technician would have made to a machine to say *hush, nothing is wrong*. The shard's ringing falters, then fades to a whisper.

The Warden hesitates. Its lance dims. For a long minute it hangs at the edge of the system, listening. Then it is simply not there. "It will come back," {sp:graven} says. "I only told it a lie."`,
          effects: { flag: 'wardens_eye.hushed_shard' },
        },
      },
      {
        text: '(Ward Projector) Raise the stolen ward. Show it its own reflection.',
        req: { system: 'ward' },
        then: {
          text: `Sealwalker's ward comes up around the hull: Warden-pale, Warden-shaped, a piece of the very thing now hunting it. The Warden stops dead.

It studies you for nine minutes. You can feel it: a pressure behind the eyes, like being read. Then it turns away, slowly, and goes. Devi lets out a breath she has held the whole time. "It looked at us like a doctor looks at a scar," she says. "Like it knew where we'd been cut from."`,
          effects: { flag: 'wardens_eye.ward_spoof' },
        },
      },
    ],
  },
];

// ───────────────────────────── sector 2 ─────────────────────────────

const S2: EventDef[] = [
  {
    id: 'wardens_eye.market',
    title: 'The Reliquary',
    speaker: DACE,
    text: `The Reliquary is a hollowed asteroid in the deepest part of the Veins where the Black Vein buys and sells the Vyrnari dead. Fragments of Gate-ring. Shrine-glass. A sealed jar nobody will open. Every dealer here knows the joke: sell a relic, and within the year a Warden burns the buyer's system. They tell it laughing. They are mostly not laughing.

Quillon Dace meets you in a velvet booth. He is soft-voiced and beautifully dressed and he does not blink enough. "Korrin Vell sends her regards and an offer. Your shard. A fortune for it: a deposit now, the balance on delivery. Finish whatever you're doing with it first. Korrin is patient."

Beside you, Lull goes still in a way you have not seen before. Dace smiles at them. "Hello, Lull. You've grown."`,
    choices: [
      {
        text: `Take Korrin's deposit. A fortune is a fortune.`,
        then: {
          text: `Dace counts the scrap out himself, which is a courtesy in the Veins. Devi watches the pile grow with the expression of someone being shown a sunrise. "Balance on delivery," Dace says. "Korrin will find you when you're ready. She always does."

Afterwards, Lull speaks for the first time all day. "Now you belong to her too," they say. "A little. That's how it starts."`,
          effects: { flag: 'wardens_eye.korrin_deposit', scrap: 90, rep: { blackvein: 1 }, log: 'Took Korrin Vell’s deposit on the shard.' },
        },
      },
      {
        text: 'Refuse. The shard is not for sale.',
        then: {
          text: `Dace inclines his head. "Everything is for sale. Not everything is for sale *yet*." He leaves you the booth, paid for, and a card with no name on it.

Devi doesn't speak to you for a jump. When she does, it's to say: "That was the biggest number I have ever seen, and you made it go away." Lull, quietly, makes you a cup of something hot. They have never done that before.`,
          effects: { flag: 'wardens_eye.refused_korrin', rep: { blackvein: -1 } },
        },
      },
      {
        text: `(Sapien) Let {sp:sapien} haggle. Double the deposit, and Korrin gets first refusal.`,
        req: { species: 'sapien', crewNamed: 'Devi' },
        then: {
          text: `{sp:sapien} haggles for forty minutes like a starving person arguing with a buffet. Dace enjoys every second of it. The deposit doubles. Korrin gets first refusal and a delivery clause that Keeper reads twice and describes as "a leash with good manners."

Lull leaves the booth before the handshake and waits outside, very still, until it is done.`,
          effects: { flag: 'wardens_eye.korrin_deposit', scrap: 140, rep: { blackvein: 1 }, log: 'Took a double deposit from Korrin Vell on the shard.' },
        },
      },
      {
        text: `(Ombrel) Let Lull drift through the back of the booth and read Dace's buyer ledger.`,
        req: { species: 'ombrel', crewNamed: 'Lull' },
        then: {
          text: `{sp:ombrel} is gone for six minutes, through the wall and back, and Dace never notices. They come back grey. "Every relic he's sold for ten years. Every buyer has a date beside their name. The date a Warden came." They swallow. "Every one. He keeps count. He thinks it's funny."

Dace is still smiling at you across the velvet. "Well?"`,
          effects: { flag: 'wardens_eye.buyer_list' },
          choices: [
            { text: 'Take the deposit anyway.', then: { text: `Dace counts it out. Lull watches him do it and says nothing at all. Afterwards they move their bunk to the room nearest the airlock, and do not explain, and nobody asks them to.`, effects: { flag: 'wardens_eye.korrin_deposit', scrap: 90, rep: { blackvein: 1 } } } },
            { text: 'Refuse him.', then: { text: `"Pity," Dace says, and leaves you the booth. Lull lets out a breath that seems to go on forever. "He'd have put your name in that book," they say. "With a date beside it. He'd have laughed."`, effects: { flag: 'wardens_eye.refused_korrin', rep: { blackvein: -1 } } } },
          ],
        },
      },
    ],
  },
  {
    id: 'wardens_eye.relic_bait',
    title: 'Relic-Bait',
    speaker: { name: 'Old Coyle', species: 'sapien', faction: 'blackvein' },
    text: `At the Veins' exit, in a shack welded to a dead Gate-ring, Old Coyle sells bait.

"Eleven Wardens," he says, by way of hello. He is ninety, and has the hands of a much younger thief. "I have survived eleven Wardens, and I have done it by making sure they found somebody else." He sets a fragment of Gate-glass on the counter. It is the size of a thumb and it rings faintly when he taps it. "Dead relic. Still sings when you strike it. Drop it in a system, strike it, and every Warden in ten jumps turns to look. They'll burn whatever's near it, and they'll not be looking at you while they do."

"I drop mine somewhere with nobody on it," he says. "When I'm feeling generous." He grins. "I'm rarely generous."`,
    choices: [
      {
        text: 'Buy the bait.',
        req: { scrap: 40 },
        then: {
          text: `Coyle wraps it in lead foil and three layers of cloth and charges you every scrap he said he would. "Strike it once," he says. "Not twice. Twice, and they come for whoever struck it." He does not explain how he knows.

Devi weighs the little bundle in her hand. "We could use this to watch them," she says. "Not run. *Watch.*" Keeper does not like it. Keeper does not say so.`,
          effects: { flag: 'wardens_eye.has_bait', scrap: -40 },
        },
      },
      {
        text: '(Vyrnari Shard) The shard is humming at the bait. Let them hear each other.',
        req: { augment: 'vyrnari_shard' },
        then: {
          text: `Sealwalker's shard rises to a clear note, and on Coyle's counter the dead glass answers it, faintly, for the first time in centuries. Coyle goes white.

"Out," he says. "Take it. *Take it.* No charge, just get that singing thing off my ring." He shoves the bait into your hands and slams the shack's door behind you. Through the porthole, you see him already packing.`,
          effects: { flag: 'wardens_eye.has_bait' },
        },
      },
      {
        text: '(Graven) Let Keeper examine the bait before you buy.',
        req: { species: 'graven', crewNamed: 'Keeper' },
        then: {
          text: `{sp:graven} holds the glass for a long time. "It is not dead," they say at last. "It is a voice that stopped. Someone struck it until it could not speak any more, and now it only cries out." They look at Coyle, who looks away.

"I can quiet it, so it only calls when you choose. That is kinder." {sp:graven} re-tunes the glass with one fingertip. Coyle, unsettled, halves the price.`,
          effects: { flag: ['wardens_eye.has_bait', 'wardens_eye.bait_tuned'], scrap: -20 },
        },
      },
      {
        text: 'Leave it. Somebody always lives near where the bait lands.',
        then: {
          text: `"Suit yourself," Coyle says. "You'll be bait yourself, then. Most are." He goes back to polishing glass.

On the way out, Devi glances back at the shack. "Eleven Wardens," she says. "And he's still alive, and everybody near him isn't." She shakes her head. "I want to be like that, and I hate that I want to." The shard hums all the way to the jump.`,
          effects: { flag: 'wardens_eye.no_bait' },
        },
      },
    ],
  },
];

// ───────────────────────────── sector 3 ─────────────────────────────

const S3: EventDef[] = [
  {
    id: 'wardens_eye.cataloguer',
    title: 'Encounter One Hundred and Sixty-Four',
    speaker: { name: 'Cataloguer Odile Brask', species: 'choir', faction: 'choral' },
    text: `The survey skiff *The Patient Ear* is wedged into an asteroid like a coin in a crack, half its hull sheared away by something very precise. Its one passenger is alive and furious about it.

"Odile Brask. Cataloguer, Choral Order. I have spent forty years recording every Warden encounter anyone survived. One hundred and sixty-three of them." Her pupils are Choir-silver, and they fix on your reactor housing through the comm screen as if she can see straight through the hull. "Then a Warden passed me last week and I became one hundred and sixty-four. It didn't even slow down. I was too small to notice."

She tilts her head. "What are you carrying? It's *singing*. Did you know it's singing? Of course you didn't. Nobody listens." A pause. "Take me with you. I'll be useful. I'll also report everything to the Order. I'm telling you now so you can't say I didn't."`,
    choices: [
      {
        text: 'Take her aboard. A Warden expert is worth a report.',
        then: {
          text: `Odile comes across with a single bag and forty years of notebooks in a waterproof crate. She takes one look at the shard in the reactor and sits down on the deck in front of it, cross-legged, like a pilgrim at a shrine.

"Oh," she says softly. "Oh, you poor thing." {crew} asks who she's talking to. Odile doesn't answer. She has already started writing.`,
          effects: { crew: { species: 'choir', name: 'Odile Brask' }, flag: 'wardens_eye.odile_aboard', log: 'Took Cataloguer Odile Brask aboard.' },
        },
      },
      {
        text: 'Leave her a beacon and supplies. You cannot afford a witness.',
        then: {
          text: `"A witness," Odile repeats, amused. "That's all I've ever been." She accepts the beacon and the food and gives you, in exchange, a copy of her catalogue: forty years of Warden patterns, every route they've been seen on.

"You'll be one sixty-five," she says, as the airlock closes. "I hope I get to write the ending." {crew} is already reading the catalogue, and does not put it down for a day.`,
          effects: { flag: 'wardens_eye.left_odile', reveal: 'map', fuel: -1 },
        },
      },
      {
        text: '(Vyrnari Shard) Ask her what she hears in the shard first.',
        req: { augment: 'vyrnari_shard' },
        then: {
          text: `Odile closes her eyes and listens to Sealwalker's reactor through the comm for a long minute. When she opens them, they are wet.

"It's a voice," she says. "One voice. It's saying something over and over in a language older than the Order. I don't know the words. I know the tone." She swallows. "It's *tired*, Captain. It's the most tired thing I've ever heard."`,
          choices: [
            { text: 'Take her aboard.', then: { text: `She comes across with forty years of notebooks and sits down in front of the shard, cross-legged, as if keeping it company. "I'll listen," she tells it. "Someone should." {crew} watches her do it and, for once, says nothing clever.`, effects: { crew: { species: 'choir', name: 'Odile Brask' }, flag: 'wardens_eye.odile_aboard' } } },
            { text: 'Leave her a beacon.', then: { text: `She takes the beacon and gives you her catalogue in return, forty years of Warden routes. "Listen to it sometimes," she says. "It doesn't need to understand you. It just needs to know somebody's there."`, effects: { flag: 'wardens_eye.left_odile', reveal: 'map', fuel: -1 } } },
          ],
        },
      },
    ],
  },
  {
    id: 'wardens_eye.two_wardens',
    title: 'Two Wardens',
    text: `Two Wardens come for you at once.

They arrive from opposite edges of the system, pale blades turning in perfect unison, and for a moment Sealwalker is caught between them like a bead on a wire. The shard screams. {crew} already has a hand on the jump controls.

Then something happens that Odile Brask's catalogue says has happened only three times in recorded history. One of the Wardens peels away. It swings wide, cold-lanced, and puts itself directly between you and the other.

They hang there, facing each other. Neither fires. The one between you and death does not look at you once. It is doing something you have never seen a Warden do. It is *waiting*.

"They're arguing," {crew} says, very quietly, into the silence. "Same orders. Read two different ways."`,
    choices: [
      {
        text: 'Strike the relic-bait on a dead moon, and watch what each of them does.',
        req: { flag: 'wardens_eye.has_bait' },
        then: {
          text: `You drop the bait on a dead moon and strike it once. Both Wardens turn toward the sound. One of them burns the moon to glass in nine seconds. The other moves to *shield* it — puts its own hull between its sister's lance and the bait, and takes the hit.

Then they turn back to each other, and the eye of every sensor you have records the same header on both their order-streams: *PRESERVE THE SEAL.* One reads the relic as a wound to be cut away. The other reads it as a piece of the seal, to be brought home. Two orders, one voice, contradicting itself.

"It's not a war," {crew} breathes. "It's a fever."`,
          effects: { codex: 'truth.6', flag: ['wardens_eye.saw_two', 'wardens_eye.bait_used'] },
        },
      },
      {
        text: '(Choir) Let Odile listen to what they are hearing.',
        req: { species: 'choir', crewNamed: 'Odile' },
        then: {
          text: `{sp:choir} goes to the reactor housing and presses her ear to it, eyes shut. "There's a voice under them," she says. "Not theirs. The one that gives the orders. It's — it's saying two things at once."

She translates as best she can. *Cut out what draws on the seal. Bring home what belongs to it.* "They're not soldiers," she whispers. "They're antibodies. And whatever made them is sick enough to be telling its own blood two different things." The Wardens part, slowly, and go two ways.`,
          effects: { codex: 'truth.6', flag: 'wardens_eye.saw_two' },
        },
      },
      {
        text: `(Graven) Let Keeper translate their order-streams.`,
        req: { species: 'graven', crewNamed: 'Keeper' },
        then: {
          text: `{sp:graven} listens with their whole body, head tilted, the way a mechanic listens to an engine. "The same header. *Preserve the seal.* The Gates are the seal. Anything that draws on them is a wound. The Wardens are what the seal sends to close wounds."

"The first is told: the shard is a wound, cut it out. The second is told: the shard is seal-flesh, bring it home." {sp:graven} is quiet. "The voice that tells them is failing. It no longer remembers what it said a moment ago." The Wardens part and go two ways.`,
          effects: { codex: 'truth.6', flag: 'wardens_eye.saw_two' },
        },
      },
      {
        text: `Look through the Warden's eye you took from the carcass.`,
        req: { flag: 'wardens_eye.took_eye' },
        then: {
          text: `Through the eye, the Wardens are not ships. They are clots of resonance in the Gates' great web: white blood cells, crowding a wound. And the wound they are crowding is you. The shard in your reactor is drawing on the web, faintly, constantly, like a splinter drinking blood.

One Warden's orders read: *excise.* The other's: *return.* Both carry the same header. *PRESERVE THE SEAL.* Something older than either is speaking to both, and it cannot make up its mind. They part and go two ways.`,
          effects: { codex: 'truth.6', flag: 'wardens_eye.saw_two' },
        },
      },
      {
        text: 'Go for the gap while they argue. Run.',
        then: {
          text: `Sealwalker threads the gap between two ancient weapons with nine metres to spare on either side. Neither Warden fires. One of them turns to watch you go; the other does not.

You make the jump with the shard screaming and your hull scorched by nothing but proximity. You have no idea what you just saw. {crew} might; {crew} has not said a word since the jump, and you are not sure you want to ask.`,
          effects: { hull: -4, flag: 'wardens_eye.ran_from_two' },
        },
      },
    ],
  },
];

// ───────────────────────────── sector 4 ─────────────────────────────

const SEVENTEEN_OFFER: ChoiceDef[] = [
  {
    text: 'Let it copy the shard’s resonance. An hour, for its price.',
    then: {
      text: `Seventeen listens for exactly one hour, as promised, through a thread it threads very gently into Sealwalker's reactor. When it withdraws, it is quiet for a long time.

"Thank you," it says. "It is a voice. One of many. It is very tired. And under it I could hear something else, which I will not describe, because I am ashamed of it." It pays you generously, and closes the channel before you can ask.`,
      effects: { flag: 'wardens_eye.seventeen_listened', meta: 'wardens_eye.seventeen_heard_shard', scrap: 60, augment: 'helix_scanners' },
    },
  },
  {
    text: 'No copies. If it wants to listen, it can come aboard and use its own ears.',
    then: {
      text: `"Its own ears," Seventeen repeats, delighted. "I do not have any. I shall have to borrow some." Within the day, a Lattice courier delivers a Hollow chassis to your airlock, and Thread Seventeen walks aboard in it, very carefully, like a guest who has never been in a house.

"No copies," it agrees. "I will have to remember it the old way. How exciting." It sits beside the shard and listens. It does not leave.`,
      effects: { crew: { species: 'hollow', name: 'Seventeen' }, flag: 'wardens_eye.seventeen_aboard', meta: 'wardens_eye.seventeen_heard_shard', log: 'Thread Seventeen came aboard in a borrowed body.' },
    },
  },
  {
    text: 'Refuse. Nobody else listens to it.',
    then: {
      text: `"Of course," Seventeen says, and means it. "It is yours to refuse. I will go on guessing, then. I am very good at guessing. I have been doing it for four hundred years."

It sends you a Lattice transit code anyway, as a courtesy, and the line closes like a door closing on a sleeping room.`,
      effects: { flag: 'wardens_eye.refused_seventeen', fuel: 2 },
    },
  },
];

const S4: EventDef[] = [
  {
    id: 'wardens_eye.seventeen',
    title: `Seventeen's Interest`,
    speaker: SEVENTEEN,
    text: `In the Lattice Expanse, the comm goes warm and courteous, which {crew} says is how you know you're being robbed politely.

"Captain of Sealwalker. I am Thread Seventeen, a Speaker of the Lattice. Thank you for not running; you did consider it." The voice is unhurried and a little amused. "You are carrying a piece of the Gates. I have wanted to hear one for a very long time. The Lattice is the only people who have ever spoken with an active Warden. I know their protocols. I know their routes. I will give you all of it."

"In exchange, I would like to listen to your shard for one hour. That is all. One hour."

Beside the shard housing, {crew} murmurs: "It sounds like it's never once been told no."`,
    choices: [
      ...SEVENTEEN_OFFER,
      {
        text: '(Graven) Let Keeper ask Seventeen a question in Vyrnari maintenance code first.',
        req: { species: 'graven', crewNamed: 'Keeper' },
        then: {
          text: `{sp:graven} transmits a short burst in the old code. There is a pause, and then Seventeen answers in the same language, haltingly, like someone remembering a childhood tongue.

{sp:graven} turns to you. "I asked what it was made to do. It said: *keep the Gates in tune.* I asked what it does now. It said: *think.*" A long silence. "It is a maintenance process that forgot to stop maintaining itself. It has been tuning itself instead of the Gates. I think it knows."`,
          choices: SEVENTEEN_OFFER,
        },
      },
      {
        text: 'Ask whether it was a Lattice node-ship that once pulled a Warden off Devi Rook.',
        req: { meta: 'the_offer.met_sealwalker' },
        then: {
          text: `A pause. "Substrate," Seventeen says. "Yes. I sent it to the quarantine edge. It crossed a Warden's path for a salvager it had never met." At the helm, {sp:sapien} turns around slowly. "Owe you," comes the answer from the helm. "I said I'd owe you."

"You do not owe me," says Seventeen. "But I would still like to listen."`,
          choices: SEVENTEEN_OFFER,
        },
      },
      {
        text: 'Ask whether it ever told anyone what it already knows about the Gates.',
        req: { meta: 'the_offer.seventeen_confessed' },
        then: {
          text: `Seventeen is quiet for a long time. "Once," it says. "To a captain, face to face, in a body I borrowed for the purpose. It did not help as much as I hoped. Telling the truth rarely does; it only stops you being the only one who has to carry it."

"I will not tell you what I told them. You are carrying enough." A beat. "May I listen?"`,
          choices: SEVENTEEN_OFFER,
        },
      },
    ],
  },
  {
    id: 'wardens_eye.node_burns',
    title: 'The Node Burns',
    text: `The Warden that followed you into the Expanse finds something it hates more than you.

Node Verity is a Lattice node the size of a small moon: a Vyrnari ruin threaded through with thirty thousand minds, humming on the Gates' resonance. The Warden passes Sealwalker by without a glance and turns its lance on the node instead. It begins to cut. Not the guns. Not the reactors. The compute partitions, one at a time, the way a surgeon takes a tumour.

Thirty thousand voices scream on every Lattice band at once. Sealwalker could jump right now, free and clear, while the Warden is busy.

{crew} has a hand on the drive. "It's not looking at us," {crew} says. "For the first time in our lives, it is *not looking at us.*"`,
    choices: [
      {
        text: 'Jump. Let it have the node.',
        then: {
          text: `You jump. Behind you, Node Verity goes dark one partition at a time, without a sound, until there is nothing but a cold ruin and a pale blade moving away from it.

Nobody speaks for a long time. Then {crew} says, "That's what they'd do to us," and nobody can tell whether she means the Wardens, or the Lattice, or you.`,
          effects: { flag: 'wardens_eye.fled_node', rep: { lattice: -1 } },
        },
      },
      {
        text: 'Turn and fight. Buy the node time to evacuate.',
        then: {
          text: `Sealwalker swings in front of the lance. For a moment the Warden simply cuts around you. Then, with enormous unhurried attention, it turns. You have its full regard again. You find you had not missed it.`,
          fight: { faction: 'wardens', template: 'cruiser', name: 'Warden', strength: 1, flee: true },
          win: { text: `The Warden breaks. Behind you, Node Verity empties its last partitions into the Lattice: twenty thousand saved, ten thousand gone. The node's administrator-thread thanks you in nine registers, and pays in three. Its constructs, in the wreck, stand at their posts and wait.`, effects: { flag: 'wardens_eye.defended_node', rep: { lattice: 3 }, loot: 'mid' } },
          fled: { text: `You break off with the hull glowing. The Warden goes back to its surgery. By the time you jump, Node Verity has lost half its partitions, but half of half got out because you made it turn. The Lattice sends you a short, formal thanks.`, effects: { flag: 'wardens_eye.defended_node', rep: { lattice: 1 } } },
        },
      },
      {
        text: `(Ward Projector) Throw your ward around the node's last partitions.`,
        req: { system: 'ward' },
        random: [
          {
            weight: 2,
            text: `Sealwalker's ward blooms around Node Verity's core: Warden-pale, Warden-shaped. The lance strikes it and stops.

The Warden pauses. It is looking at its own ward wrapped around the thing it was trying to excise. For a long minute it seems genuinely unable to decide what it is looking at. Then it withdraws. The node lives. {crew} says, very quietly, "It thinks the seal itself is protecting the node now. It is confused. That is not the same as forgiving."`,
            effects: { flag: ['wardens_eye.defended_node', 'wardens_eye.ward_spoof'], rep: { lattice: 3 }, hull: -3 },
          },
          {
            weight: 1,
            text: `The ward blooms. The Warden reads it, and something in its ancient logic resolves: a stolen ward, protecting a wound. It turns on you with a speed you have never seen from one.`,
            fight: { faction: 'wardens', template: 'cruiser', name: 'Warden', strength: 2, flee: true },
            win: { text: `The Warden dies. Node Verity, mostly intact, sends you its gratitude and its spare parts. {crew} stands at the porthole watching the Warden's pieces drift, and says it was right to be angry. You do not ask who {crew} means.`, effects: { flag: 'wardens_eye.defended_node', rep: { lattice: 3 }, loot: 'mid' } },
            fled: { text: `You jump with the ward in tatters and the hull scored. Behind you, Node Verity's partitions go out one at a time. Some of them, at least, got out while the Warden was busy with you.`, effects: { flag: 'wardens_eye.defended_node', rep: { lattice: 1 } } },
          },
        ],
      },
      {
        text: 'Strike the relic-bait in an empty system and pull it away.',
        req: { flag: 'wardens_eye.has_bait', notFlag: 'wardens_eye.bait_used' },
        then: {
          text: `You jump to the next system, drop Coyle's bait on an empty rock, and strike it once. Thirty seconds later the Warden arrives and burns the rock to glass. By the time it turns back toward Node Verity, the node's threads are gone, evacuated into the wider Lattice.

"Once," {crew} says, stowing the striker. "Coyle said once. He didn't say what happens the second time." A look at you. "I'd like to never find out."`,
          effects: { flag: ['wardens_eye.defended_node', 'wardens_eye.bait_used'], rep: { lattice: 2 } },
        },
      },
      {
        text: 'Strike the relic-bait a second time. Make it come for you instead.',
        req: { flag: 'wardens_eye.bait_used' },
        then: {
          text: `Coyle said once. You strike it twice. The Warden stops cutting mid-stroke and turns, faster than you thought anything that large could turn, toward whoever struck it. Node Verity's threads pour out behind it while it comes for you.`,
          fight: { faction: 'wardens', template: 'cruiser', name: 'Warden', strength: 2 },
          win: { text: `It dies, and the bait in your hold goes silent forever: it was struck once too often, {crew} says, and has nothing left to cry out with. Node Verity lives. The Lattice will remember Sealwalker's name in a ledger it does not show anyone.`, effects: { flag: 'wardens_eye.defended_node', rep: { lattice: 3 }, unflag: 'wardens_eye.has_bait', loot: 'mid' } },
        },
      },
    ],
  },
];

// ───────────────────────────── sector 5 ─────────────────────────────

const NINTH_SEAL = { faction: 'wardens' as const, template: 'cruiser', name: 'Warden of the Ninth Seal', strength: 3 };

const CHARGE_CHOICES: ChoiceDef[] = [
  {
    text: 'Keep the charge. We came here to salvage.',
    then: {
      text: `The charge stays where it is, wired and waiting. Devi is too relieved to gloat, almost. Keeper says nothing at all. They go to the medbay, which Graven cannot use, and sit there among the empty beds for the rest of the watch.

"I said what I would do," they tell you later, without heat. "I have not done it yet."`,
      effects: { flag: ['wardens_eye.charge_kept', 'wardens_eye.keeper_hurt'] },
    },
  },
  {
    text: 'Dismantle it. We are not murdering something while it heals.',
    then: {
      text: `Keeper takes the charge apart with great tenderness, wire by wire, as if it were the thing being spared. Devi watches with her arms folded.

"It's a machine," she says. "It's a very old, very rich machine, and it's going to wake up and kill us." Then she sells the explosive to a passing ore-hauler for a fair price, because she is still Devi, and stops speaking to you for a while.`,
      effects: { flag: ['wardens_eye.charge_dismantled', 'wardens_eye.devi_bitter'], scrap: 15 },
    },
  },
];

const S5: EventDef[] = [
  {
    id: 'wardens_eye.devis_charge',
    title: `Devi's Charge`,
    text: `Keeper finds it in the engine room: a shaped cutting charge, Black Vein work, wired for a target ten kilometres long. It is beautifully made. Devi made it.

Your sensors have been showing the reading for two jumps. Deep in the quarantine, at a dead Gate, a Warden lies in repair, its constructs swarming. The signature matches the carcass in the Graveyard Belt. The Warden of the Ninth Seal has crawled here to heal, and it is missing its heart.

"It's helpless," Devi says. "It will never be this helpless again. One charge and we strip it to the keel before it wakes. We'd never have to sell the shard. We'd never have to sell anything."

Keeper has the charge in both hands. "If she uses this on it while it heals," the Graven says, "I will not stay aboard. I am telling you now so it is fair."`,
    choices: [
      ...CHARGE_CHOICES,
      {
        text: `(Ombrel) Have Lull hide the charge where only you know. Decide at the site.`,
        req: { species: 'ombrel', crewNamed: 'Lull' },
        then: {
          text: `{sp:ombrel} takes the charge through a bulkhead and comes back without it. "In the hull," they say. "Somewhere between two rooms. Only you and me know where, and I'm going to forget." Devi stares at them. Keeper stares at you.

"Now neither of them has to trust you," {sp:ombrel} says. "They just have to wait." It is the longest speech anyone has heard from them.`,
          effects: { flag: ['wardens_eye.charge_kept', 'wardens_eye.charge_hidden'] },
        },
      },
      {
        text: `(Sapien) Ask {sp:sapien} why this one. Why it has to be this Warden.`,
        req: { species: 'sapien', crewNamed: 'Devi' },
        then: {
          text: `{sp:sapien} doesn't answer for a long time. "Because I cut its heart out and it didn't die," comes the reply at last. "Because when I was inside it, one of the constructs looked at me. Not like a machine. Like it was disappointed in me."

"I want to know if it remembers. And I want to be the one holding the knife when I find out." A hollow laugh. "That's not a good reason, is it."`,
          effects: { flag: 'wardens_eye.devi_motive' },
          choices: CHARGE_CHOICES,
        },
      },
    ],
  },
  {
    id: 'wardens_eye.repair',
    title: 'The Warden in Repair',
    text: `At a dead Gate in the deep quarantine, the Warden of the Ninth Seal is rebuilding itself.

Ten kilometres of pale ceramic hang in a cradle of their own scaffolding. Thousands of constructs swarm its flanks, laying new hull in patient spirals. Where its heart should be there is a cavity, and in the cavity something crude is growing: a replacement shard, grown from its own body, the wrong colour, the wrong note. It is trying to heal around a hole you made.

It has not noticed you. It is very busy.

Its spine bristles with things worth more than Sealwalker. Its lance housing alone would make you a legend in the Veins. Every salvager who has ever tried this has died. {crew} has a hand flat against the viewport, as if feeling for a pulse.`,
    choices: [
      {
        text: 'Go in carefully. Take what you can from its spine and get out.',
        random: [
          {
            weight: 1,
            text: `Nine hours among the constructs. They walk around you as if you were weather. You cut a Seraph Lance out of the Warden's spine, a weapon nobody living has ever fired, and carry it out between you like a coffin.

As you reach the airlock, every construct on the hull stops working at once, and turns to look. Then, one by one, they go back to their repairs. They let you go. You will never know why.`,
            effects: { flag: 'wardens_eye.salvaged', weapon: 'seraph_lance', log: 'Salvaged a Seraph Lance from the Warden of the Ninth Seal.' },
          },
          {
            weight: 1,
            text: `You are cutting the lance free when the cradle shakes. Every construct stops. The crude new shard in the Warden's chest flares to a scream. The Warden of the Ninth Seal wakes, half-built and furious, and it knows exactly who you are.`,
            fight: NINTH_SEAL,
            win: { text: `It dies again. This time for good, you think. You take the Seraph Lance from its spine, and its constructs stand at their posts around you and do nothing at all. {crew} is crying without knowing why. So are you.`, effects: { flag: ['wardens_eye.salvaged', 'wardens_eye.killed_ninth'], weapon: 'seraph_lance' } },
            fled: { text: `You run with the lance half-cut and the Warden's scream in your hull. It does not follow. It cannot, yet. But it has your scent now, and it will be finished healing soon.`, effects: { flag: 'wardens_eye.woke_ninth', hull: -4 } },
          },
        ],
      },
      {
        text: `(Ombrel) Send Lull through the hull to cut the lance loose from inside.`,
        req: { species: 'ombrel', crewNamed: 'Lull' },
        random: [
          {
            weight: 3,
            text: `{sp:ombrel} walks into the Warden's spine a few degrees out of phase, and the constructs simply do not see them. They come back out with the Seraph Lance on a tether and a look on their face nobody has seen before.

"It's dreaming," {sp:ombrel} says. "In there. It's dreaming about a voice. It's dreaming the voice is coming back." They do not say anything else for a day.`,
            effects: { flag: 'wardens_eye.salvaged', weapon: 'seraph_lance' },
          },
          {
            weight: 1,
            text: `{sp:ombrel} is halfway in when the Warden's crude new heart flares and every construct turns at once to the exact point where they are standing. They come out through the hull at a dead run. Behind them, the Warden of the Ninth Seal wakes.`,
            fight: NINTH_SEAL,
            win: { text: `It dies. {sp:ombrel} goes back in for the lance afterwards, alone, without being asked, and brings it out wrapped in their own coat. "It was still dreaming," they say. "Right up until it wasn't."`, effects: { flag: ['wardens_eye.salvaged', 'wardens_eye.killed_ninth'], weapon: 'seraph_lance' } },
            fled: { text: `You run. The Warden lets you, half-built as it is, and goes back to growing its wrong-coloured heart. {sp:ombrel} sits in the airlock for an hour after, shaking. "It saw me," they say. "Nothing sees me."`, effects: { flag: 'wardens_eye.woke_ninth', hull: -4 } },
          },
        ],
      },
      {
        text: `(Graven) Let Keeper go out and help the constructs with the repairs.`,
        req: { species: 'graven', crewNamed: 'Keeper' },
        then: {
          text: `{sp:graven} files a work order: a single burst of maintenance code, the oldest form there is. Then they go out onto the scaffolding and start laying hull beside the constructs, spiral by spiral, as if they had always worked there.

Eleven hours later they come back with something in their hands: a ward-lattice key, handed over by a construct without a word. Sealwalker's stolen ward drinks it in and grows. "They thanked me," {sp:graven} says. "They know what we carry. They want it back. But they thanked me."`,
          effects: { flag: ['wardens_eye.keeper_repaired', 'wardens_eye.attuned'], upgrade: 'ward', log: 'Keeper helped the Warden of the Ninth Seal repair itself.' },
        },
      },
      {
        text: `Detonate Devi's charge. Strip it to the keel before it can wake.`,
        req: { flag: 'wardens_eye.charge_kept' },
        then: {
          text: `The charge goes off along the Warden's spine like a seam splitting. The constructs stop working, all at once, and do not start again. The crude new shard in its chest goes dark. Ten thousand years of patience end in a second.

You strip it for nine hours. The Seraph Lance. Ceramic plating. Things nobody has a name for. The constructs stand at their posts the whole time and watch you work.

When you come back aboard, nobody speaks. The aft camera shows the constructs still standing there, around a dead thing, waiting for orders that will never come.`,
          effects: { flag: ['wardens_eye.salvaged', 'wardens_eye.killed_ninth', 'wardens_eye.charge_used'], weapon: 'seraph_lance', loot: 'high', log: 'Destroyed the Warden of the Ninth Seal while it healed, and stripped it.' },
        },
      },
      {
        text: 'Leave it to heal. Whatever it is, it has suffered enough from you.',
        then: {
          text: `Nobody says anything as you pull away, which is worse than shouting. {crew} watches the Warden in the aft camera until the jump takes it.

As you go, the Warden's crude new heart pulses once, toward you, on the shard's own frequency. Not a scream. Something else. The shard answers it, softly, before anyone can stop it. "It said *later*," {crew} says. "I think. I don't know whether that was a threat."`,
          effects: { flag: 'wardens_eye.let_it_heal' },
        },
      },
    ],
  },
];

// ───────────────────────────── sector 6 ─────────────────────────────

const LISTENERS_GRACE = { faction: 'outerlight' as const, template: 'cruiser', name: `Listener's Grace`, strength: 2 };

const LIGHT_CHOICES: ChoiceDef[] = [
  {
    text: 'Stand with the Wardens. Nothing comes through this line.',
    then: {
      text: `Sealwalker slides into the gap the dying Warden left in the line. *Listener's Grace* turns toward you, silent, glowing, its crew still singing. You open fire on a pilgrim ship.`,
      fight: LISTENERS_GRACE,
      win: {
        text: `*Listener's Grace* comes apart into light that goes the wrong way, back toward the breach, as if returning home. The Wardens' lances fall silent. One of them turns its pale length toward Sealwalker and, for the first time since the shard woke, looks at you without warming its lance. Then it turns back to the line.`,
        effects: { flag: 'wardens_eye.stood_with_wardens', log: 'Stood in the Wardens’ line at the Rift.' },
      },
    },
  },
  {
    text: 'Stand with the light. Shield the pilgrims from the lances.',
    then: {
      text: `You put Sealwalker between the nearest Warden and *Listener's Grace*. The pilgrim ship slides past you into the galaxy, still singing. The Warden regards you with enormous unhurried attention. Then it decides.`,
      fight: { faction: 'wardens', template: 'cruiser', name: 'Watcher-at-Gate', strength: 2 },
      win: {
        text: `The Warden breaks. *Listener's Grace* is already gone, out past the Rift's edge, headed for some colony that will not know what has come home to it. The remaining Wardens close the gap in their line and do not pursue. They do not have the strength to spare.`,
        effects: { flag: 'wardens_eye.stood_with_light', log: 'Shielded a Hushed pilgrim ship from the Wardens at the Rift.' },
      },
    },
  },
  {
    text: 'Stand aside. Watch. This is older than you.',
    then: {
      text: `You hold position and watch. *Listener's Grace* dies against the Wardens' lances, singing all the way down. The dying Warden finishes drifting into the light, and is gone.

Two Wardens hold a line built for three. You realise you are watching something that has happened ten thousand times, and that each time, there were a few more of them. There are not many more of them left.`,
      effects: { flag: 'wardens_eye.stood_aside' },
    },
  },
  {
    text: '(Ward Projector) Throw your ward across the gap in the line, like a Warden would.',
    req: { system: 'ward' },
    then: {
      text: `Sealwalker's ward goes up across the breach, a pale shell in the gap the dying Warden left. *Listener's Grace* strikes it and stops, singing. The lances of the two remaining Wardens find the pilgrim ship over your shoulder.

It takes eight seconds. Your ward takes most of it. When it is over the Wardens close their line around you, and for one long moment Sealwalker is part of it. Someone on the bridge is weeping. Nobody admits to it.`,
      effects: { flag: ['wardens_eye.stood_with_wardens', 'wardens_eye.attuned'], hull: -8, log: 'Held the Wardens’ line at the Rift with the stolen ward.' },
    },
  },
];

const S6: EventDef[] = [
  {
    id: 'wardens_eye.wrong_light',
    title: 'The Survey Pod',
    text: `A Consilium survey pod is drifting at the Rift's edge, lights on, transponder steady. Inside it, a Sapien surveyor is alive. She has been out here for nineteen days on a pod rated for four.

She smiles through the glass at Sealwalker. It is a lovely smile, peaceful and enormous. She does not speak. She does not seem to need air. When your floodlight touches her, it bends, very slightly, the wrong way around her.

After a while she lifts one finger and writes on the fogged glass, backwards so you can read it: *IT'S ALL RIGHT. IT REMEMBERS US.*

Then she waits, smiling, as if she has all the time in the world. Perhaps she has.`,
    choices: [
      {
        text: 'Bring the pod aboard.',
        then: {
          text: `When you crack the pod in the cargo bay, she is gone. Her suit is folded neatly on the seat, gloves on top. The air inside smells of nothing at all.

Everyone aboard has a headache for a day. {crew} sweeps the pod three times and finds no one, then refuses to enter the cargo bay again until it is empty. You keep the pod's survey logs, which are very good, and very calm, and end mid-word.`,
          effects: { flag: 'wardens_eye.opened_pod', loot: 'low', hurtCrew: 10 },
        },
      },
      {
        text: 'Leave her. Whatever she is now, she is not asking for help.',
        then: {
          text: `You pull away. In the aft camera she waves, cheerfully, until the jump takes you.

{crew} watches the recording three times. "She looked happy," {crew} says. "That's what I can't get past. She looked so happy." Nobody answers her. Somewhere behind you the light goes on shining at an angle light should not take.`,
          effects: { flag: 'wardens_eye.left_pod' },
        },
      },
      {
        text: '(Choir) Let Odile listen to her through the hull.',
        req: { species: 'choir', crewNamed: 'Odile' },
        then: {
          text: `{sp:choir} presses her palm to the airlock glass. After a minute she pulls it back as if burned.

"She's happy," {sp:choir} says. "She's so happy. She's not alone in there; there are others, so many others, all of them glad to see her. It's like walking into a house where everyone has been waiting for you." She sits down hard. "That is the most frightening thing I have ever heard, and I have been listening for forty years."`,
          effects: { flag: 'wardens_eye.left_pod', hurtCrew: 5 },
        },
      },
    ],
  },
  {
    id: 'wardens_eye.light',
    title: 'Wardens and Light',
    text: `At the heart of the Rift, a Helix Gate has failed *open*. Light pours from it at angles light does not take, and the eye hurts to follow it.

Three Wardens hold a line across the breach. Their lances fire into the light without pause, and the light gives way, and comes back, and gives way. One of the three is going dark. Its lance has stopped. Its pale hull is drifting, slowly, gladly, toward the breach.

And through the light, trying to come back, comes a ship: *Listener's Grace*, a Choral pilgrim vessel lost a year ago. It glows from the inside. Its crew are singing, silently, faces pressed to every porthole. The Wardens will burn it the moment it reaches the line.

The dying Warden has left a gap. Sealwalker is exactly the right size to fill it.`,
    choices: [
      ...LIGHT_CHOICES,
      {
        text: '(Choir) Ask Odile what the pilgrims are singing.',
        req: { species: 'choir', crewNamed: 'Odile' },
        then: {
          text: `{sp:choir} listens with her eyes shut. "A hymn of returning," she says. "The real one. The one the Order sings at funerals." She opens her eyes. "They're not singing it for themselves. They're singing it for *us*. They think they're coming to bring us home."

Behind the line, the dying Warden slips into the light without a sound.`,
          choices: LIGHT_CHOICES,
        },
      },
      {
        text: '(Graven) Ask Keeper what the dying Warden is saying.',
        req: { species: 'graven', crewNamed: 'Keeper' },
        then: {
          text: `{sp:graven} listens. "It is not saying anything," they say. "It is *being* said to. Something on the other side is calling it by a name. An old name. Older than its seal." The Graven's voice is very small. "It is answering. It wants to go."

The Warden's pale hull crosses into the light, and is gone.`,
          choices: LIGHT_CHOICES,
        },
      },
    ],
  },
];

const S6_KEEPER: EventDef[] = [
  {
    id: 'wardens_eye.keeper_decides',
    title: 'What Keeper Said',
    speaker: { name: 'Keeper', species: 'graven', faction: 'independent' },
    text: `Keeper is at the airlock with a small bag. Graven own almost nothing; the bag holds a set of Vyrnari tools, a spare plate of their own bronze, and nothing else.

"I said what I would do," the Graven says. "If the charge was used on it while it healed, I would not stay. It was used."

Ahead, at the heart of the Rift, the Wardens are holding a line against the light. Keeper has been listening to them for two jumps. "They are very few now. They are tired. I was made to maintain things that the Vyrnari built." A long pause. "They are what the Vyrnari built. I will go and maintain them."

"I am not angry. I want you to know that. I am only keeping my word, which is a thing I was also made to do."`,
    choices: [
      {
        text: 'Let them go. They told you, fairly, before.',
        then: {
          text: `Keeper takes a shuttle toward the Wardens' line. You watch it all the way. At the last moment, one of the pale blades turns its lance aside, and a door opens in its flank that nobody has ever seen open, and the shuttle goes in.

Sealwalker is very quiet afterwards. The engines run a little rougher. Nobody fixes things the way Keeper did, and nobody stops saying so.`,
          effects: { loseCrewNamed: 'Keeper', flag: 'wardens_eye.keeper_left', log: 'Keeper left to serve the Wardens at the Rift.' },
        },
      },
      {
        text: 'Ask them to stay until the shard is home. Then decide again.',
        random: [
          {
            weight: 1,
            text: `Keeper considers it for a very long time, by Graven standards, which is about four seconds. "You are asking," they say. "Not ordering. Very well. Until the shard is home."

They put the bag down by the airlock. They do not unpack it. It sits there for the rest of the voyage, and nobody, not even {crew}, will move it.`,
            effects: { flag: 'wardens_eye.keeper_waiting' },
          },
          {
            weight: 1,
            text: `"No," Keeper says, gently. "You did not ask before. Asking now is only a way of feeling better, and I would like you to feel what you did." They take the shuttle to the Wardens' line. A pale door opens for them. It closes.`,
            effects: { loseCrewNamed: 'Keeper', flag: 'wardens_eye.keeper_left', log: 'Keeper left to serve the Wardens at the Rift.' },
          },
        ],
      },
    ],
  },
];

// ───────────────────────────── sector 7 ─────────────────────────────

const FOURTH_SEAL = { faction: 'wardens' as const, template: 'cruiser', name: 'Warden of the Fourth Seal' };

const S7: EventDef[] = [
  {
    id: 'wardens_eye.dace_returns',
    title: 'Balance on Delivery',
    speaker: DACE,
    text: `Quillon Dace finds you at the Helix Nexus, aboard a Black Vein cruiser called *Velvet Knife* that is far too elegant for the work it does. He still does not blink enough.

"Korrin sends her regards," he says. "And her schedule. You're going to the deep quarantine, to the Gate the shard came out of — oh, don't look like that, everyone knows. A courier will be waiting at the edge. You hand over the shard. The balance clears. You become very, very rich."

He smiles at the screen. "And if you don't, Korrin becomes very, very disappointed, and she is sentimental about exactly one thing, and it is not you."

Somewhere behind you, someone has stopped moving entirely.`,
    choices: [
      {
        text: 'Confirm the delivery. The courier will get the shard.',
        then: {
          text: `"Splendid." Dace sends the courier's codes and, as a courtesy, an expense allowance. "Korrin does so like a professional."

When the channel closes, the air on the bridge feels thinner. "I'll get off before the handover," {crew} says, eventually, very quietly. Nobody asks why. Everyone already knows.`,
          effects: { flag: 'wardens_eye.buyer_arranged', scrap: 25 },
        },
      },
      {
        text: 'Pay back the deposit. Every scrap of it.',
        req: { scrap: 90 },
        then: {
          text: `Dace watches the transfer clear with real astonishment. "Nobody pays Korrin *back*," he says. "People pay Korrin. It's a different verb." He considers you. "She'll be fascinated. That's either very good or very bad."

The channel closes. Somewhere aft, someone lets out a breath they have held since the Veins.`,
          effects: { scrap: -90, unflag: 'wardens_eye.korrin_deposit', flag: 'wardens_eye.repaid_korrin', rep: { blackvein: -1 } },
        },
      },
      {
        text: 'Keep the deposit and the shard. Tell Dace what Korrin can do with her schedule.',
        then: {
          text: `"Oh, *dear*," says Dace, with every sign of pleasure. "I did so hope you'd say that. Korrin owes me a wager." *Velvet Knife*'s gunports open like a fan, and every one of them is aimed at your reactor.`,
          fight: { faction: 'blackvein', template: 'cruiser', name: 'Velvet Knife', strength: 2, surrender: true },
          win: { text: `*Velvet Knife* breaks apart over the Nexus, elegant to the end. Korrin Vell will hear of this within the day. She will be fascinated, or furious, and with Korrin, the Veins say, there is never much difference.`, effects: { unflag: 'wardens_eye.korrin_deposit', flag: 'wardens_eye.crossed_korrin', rep: { blackvein: -3 } } },
          surrender: { text: `Dace surrenders with a sigh and a bow. "Keep the deposit," he says. "Consider it Korrin's tuition. You've learned something very expensive today." He leaves you his hold, and limps away.`, effects: { unflag: 'wardens_eye.korrin_deposit', flag: 'wardens_eye.crossed_korrin', rep: { blackvein: -2 }, loot: 'mid' } },
        },
      },
      {
        text: `(Ombrel) Let Lull talk to Dace. Lull read his buyer ledger once.`,
        req: { species: 'ombrel', crewNamed: 'Lull' },
        then: {
          text: `{sp:ombrel} steps into the comm frame for the first time. "Every buyer you sold to," they say. "A date beside each name. The date a Warden came. You laugh about it." A pause. "Korrin bought three relics from you last year, Quillon. Does she know about the dates?"

Dace's smile stays exactly where it is. His eyes do not. "The contract," he says, "appears to have been voided by a clerical error. Keep the deposit. We never spoke." The channel closes very fast.`,
          effects: { unflag: 'wardens_eye.korrin_deposit', flag: 'wardens_eye.dace_cowed' },
        },
      },
    ],
  },
  {
    id: 'wardens_eye.collector',
    title: 'A Collector at the Nexus',
    speaker: { name: 'Factor Halvard Penn', species: 'sapien', faction: 'andrachen' },
    text: `At the Helix Nexus, a private yacht called *Fair Dividend* drifts alongside, all gilt and soft light. Its owner, Factor Halvard Penn, represents a bank that does not appear in any register.

"I collect," he explains. "Specifically, I collect things that cannot be collected. Your shard is singing on a Warden frequency. My clients would like very much to own a thing that sings on a Warden frequency." He names a price. It is more scrap than exists on most worlds.

"Delivery at the deep quarantine's edge, where you're going anyway. My courier will meet you. Payment on handover." He smiles kindly. "I'd ask you what you plan to do with it otherwise, but I suspect you don't know."`,
    choices: [
      {
        text: 'Agree. The courier will get the shard.',
        then: {
          text: `"Splendid." Penn sends courier codes and an advance for expenses. "My clients are very patient people. They are patient the way glaciers are patient."

When *Fair Dividend* has gone, {crew} sits down on the bridge floor and laughs until it stops being laughter. "That number," {crew} says. "That *number*."`,
          effects: { flag: 'wardens_eye.buyer_arranged', scrap: 30, rep: { andrachen: 1 } },
        },
      },
      {
        text: 'Refuse. You do not know what his clients would do with it, and neither does he.',
        then: {
          text: `"Very few people refuse me," Penn says, without rancour. "The ones who do are usually right, and usually poor." He gives you a card anyway, in case you change your mind at the edge of the quarantine.

*Fair Dividend* glides away. The shard hums on, unbought, in Sealwalker's heart.`,
          effects: { flag: 'wardens_eye.refused_penn' },
        },
      },
      {
        text: `(Sapien) Have {sp:sapien} ask what, exactly, his clients want it *for*.`,
        req: { species: 'sapien' },
        then: {
          text: `Penn considers the question as if it were rude, then decides it is interesting. "Power," he says. "It powers your ship, does it not? Imagine a hundred of them. A thousand. A fleet that never needs fuel. My clients find the Gates unreliable. They would like a private supply."

{sp:sapien} goes very quiet. "Every one of those is a piece of something," comes the reply at last. "Something that's holding."`,
          choices: [
            { text: 'Agree anyway.', then: { text: `Penn sends courier codes and an advance. "You understand the market," he says approvingly. "That is the most anyone can ask." He leaves, and the shard hums a little louder, as if it heard every word, which it may have.`, effects: { flag: 'wardens_eye.buyer_arranged', scrap: 30, rep: { andrachen: 1 } } } },
            { text: 'Refuse.', then: { text: `"A pity," Penn says, and means it in the way a man means a bad quarter. *Fair Dividend* glides away. {sp:sapien} stays at the comm for a long time afterwards, staring at the place the number used to be.`, effects: { flag: 'wardens_eye.refused_penn', rep: { andrachen: -1 } } } },
          ],
        },
      },
    ],
  },
  {
    id: 'wardens_eye.keeper_remembers',
    title: 'Keeper Remembers',
    speaker: { name: 'Keeper', species: 'graven', faction: 'independent' },
    text: `The Helix Nexus is a great junction of Gates, failing in sequence, and every one of them is singing. Through the hull, through the deck, through your teeth: a hundred long notes, some true, some flat, some going silent as you listen.

The shard in Sealwalker's reactor is singing back.

Keeper comes to the bridge, and for the first time on this voyage, the Graven asks for something. "Here I can hear all of them. Here I can read what it is saying. I was made to read these, once. I think I remember how."

"It will be loud," Keeper adds. "Every Warden in the Nexus will hear it. Some will come." The Graven lays both bronze hands on the reactor housing. "I would like to know what I was made for. Will you let me?"`,
    choices: [
      {
        text: 'Let Keeper read it. Defend them while they do.',
        then: {
          text: `Keeper begins. The shard rises to a note so pure it hurts, and every Gate in the Nexus answers. At the edge of the system, space folds, and a Warden comes through it: the Warden of the Fourth Seal, oldest in the Nexus, its lance already burning white.`,
          fight: { ...FOURTH_SEAL, strength: 3 },
          win: { text: `The Fourth Seal breaks. Through the whole fight, Keeper never takes their hands off the reactor housing. When it is over, they lift their head. "I have it," they say. "I have all of it." Their voice is not quite their own.`, effects: { loot: 'high' }, next: 'wardens_eye.the_voice' },
          fled: { text: `You run with the Fourth Seal's lance carving the space behind you. Keeper does not let go of the reactor even through the jump. On the other side they lift their head, slowly. "I have it," they say. "I finished."`, next: 'wardens_eye.the_voice' },
        },
      },
      {
        text: `(Ward Projector) Raise the ward around the reactor. Give Keeper a shell to work inside.`,
        req: { system: 'ward' },
        then: {
          text: `Sealwalker's stolen ward closes around the reactor room like a cupped hand. Keeper reads, and the shard sings, and the Warden of the Fourth Seal comes through the folded edge of the system. Its lance finds the ward and slows, uncertain, the way they always are when they see their own work used against them.`,
          fight: { ...FOURTH_SEAL, strength: 2 },
          win: { text: `The Fourth Seal falls. Inside the ward, Keeper lifts their head. "It did not want to hurt me," they say. "It wanted to hear too." They are holding the reactor housing as if it were a hand.`, effects: { loot: 'high' }, next: 'wardens_eye.the_voice' },
          fled: { text: `You jump with the ward holding and the lance burning on its far side. Keeper never lets go. "I finished," they say, on the far side of the jump. "Now listen."`, next: 'wardens_eye.the_voice' },
        },
      },
      {
        text: `(Choir) Have Odile sing the counter-melody with Keeper, so the Wardens hear a rite, not a theft.`,
        req: { species: 'choir', crewNamed: 'Odile' },
        random: [
          {
            weight: 1,
            text: `{sp:choir} sings, and Keeper reads, and the shard's scream becomes something closer to a hymn. The Warden of the Fourth Seal comes through the edge of the system with its lance warm, and stops, and hangs there listening for the whole length of the song.

When the song ends, it is simply gone. {sp:choir} sits down on the deck, white as paper. "It was crying," she says. "I didn't know they could." Keeper lifts their head.`,
            next: 'wardens_eye.the_voice',
          },
          {
            weight: 2,
            text: `{sp:choir} sings. The Warden of the Fourth Seal comes through the folded edge of the system and listens for nine seconds. Then, as if remembering an order, it raises its lance. {sp:choir} keeps singing. So does Keeper. So, terribly, does the shard.`,
            fight: { ...FOURTH_SEAL, strength: 2 },
            win: { text: `The Fourth Seal falls with the hymn still going. {sp:choir} sings it to the end, because a hymn is not something you leave unfinished. Then Keeper lifts their head from the reactor. "I have it," they say.`, next: 'wardens_eye.the_voice' },
            fled: { text: `You jump mid-verse. On the other side, {sp:choir} finishes the hymn alone, very quietly, to nobody. Keeper waits until she is done. Then they lift their head. "I have it."`, next: 'wardens_eye.the_voice' },
          },
        ],
      },
      {
        text: 'No. Not here, not with every Warden listening. Jump now.',
        then: {
          text: `Keeper takes their hands off the reactor at once, as if burned, and says nothing. You jump before the Wardens can come.

The shard goes on singing to the Nexus long after you have left it, more faintly, like someone calling after a person who did not stop. Keeper sits beside it for the rest of the sector and does not speak. They do not need to.`,
          effects: { flag: 'wardens_eye.refused_decode' },
        },
      },
    ],
  },
  {
    id: 'wardens_eye.shard_speaks',
    title: 'The Shard Speaks',
    text: `The Helix Nexus is a great junction of Gates, failing in sequence, and every one of them is singing. A hundred long notes, some true, some flat, some going silent as you listen.

The shard in Sealwalker's reactor is singing back, louder and louder, until it comes out of every speaker on the ship at once: a voice, not a tone, saying something over and over in a language nobody aboard has ever heard. There is no Graven aboard to read it. There is only the shard, and you, and the Gates.

At the edge of the system, space begins to fold. Something heard it. Something is coming.

{crew} looks at you, white-faced. "It wants us to understand," {crew} says. "That's what this is. It's *trying*."`,
    choices: [
      {
        text: `Hold position. Record everything. Make it understood, whatever comes.`,
        then: {
          text: `You hold position and let every sensor drink the voice in. The Warden of the Fourth Seal comes through the fold with its lance burning white, and Sealwalker turns to meet it, recording all the way.`,
          fight: { ...FOURTH_SEAL, strength: 3 },
          win: { text: `The Fourth Seal breaks. The shard goes quiet at last, as if it has finished saying what it needed to say. Your recorders are full. It takes the rest of the sector to make sense of them.`, effects: { loot: 'high' }, next: 'wardens_eye.the_voice' },
          fled: { text: `You run with the lance carving the space behind you and the recorders still running. On the far side of the jump the shard falls silent. You have all of it. You spend the next day listening.`, next: 'wardens_eye.the_voice' },
        },
      },
      {
        text: `Read it through the Warden's eye.`,
        req: { flag: 'wardens_eye.took_eye' },
        then: {
          text: `Through the eye, the voice is not sound. It is a shape, a pattern in the Gates' web, and the eye was built to read exactly this. The Warden of the Fourth Seal comes through the fold as the pattern resolves, and Sealwalker turns to meet it.`,
          fight: { ...FOURTH_SEAL, strength: 2 },
          win: { text: `The Fourth Seal falls. The eye has the whole of the pattern now, written out in light across your sensor display, and some of it is already starting to make sense.`, effects: { loot: 'high' }, next: 'wardens_eye.the_voice' },
          fled: { text: `You jump with the eye still reading and the Fourth Seal's lance close behind. On the far side the pattern finishes resolving across your sensor display, and some of it is already starting to make sense.`, next: 'wardens_eye.the_voice' },
        },
      },
      {
        text: `(Hollow) Ask Seventeen to listen. It has heard one of these before.`,
        req: { species: 'hollow', crewNamed: 'Seventeen' },
        then: {
          text: `Seventeen kneels by the reactor in its borrowed body and listens with its whole attention. "Yes," it says, almost at once. "I know this. I have known it a long time." The Warden of the Fourth Seal comes through the fold. Seventeen does not look up. "Keep it off me, please. I would like to finish."`,
          fight: { ...FOURTH_SEAL, strength: 3 },
          win: { text: `The Fourth Seal breaks. Seventeen rises. Its borrowed face is doing something its makers did not design it to do. "I can tell you what it said," it says. "I wish I could not."`, effects: { loot: 'high' }, next: 'wardens_eye.the_voice' },
          fled: { text: `You jump with the Fourth Seal's lance carving the space behind you. Seventeen has not moved from the reactor. On the far side it rises, slowly. "I have it," it says. "I am so sorry. I have it."`, next: 'wardens_eye.the_voice' },
        },
      },
      {
        text: 'Jump. Whatever it is saying, it is not worth dying to hear.',
        then: {
          text: `You jump before the fold can finish opening. The voice cuts off mid-word, and the shard settles back to its old hum, as if nothing had happened.

It feels like hanging up on someone in the middle of a sentence. Nobody aboard says so. Everybody aboard thinks it, for the rest of the sector, every time the reactor hums.`,
          effects: { flag: 'wardens_eye.refused_decode' },
        },
      },
    ],
  },
  {
    id: 'wardens_eye.the_voice',
    title: 'What the Shard Said',
    text: `It is a voice. One voice, of very many.

They hold the Gates shut. Not the Gates' engines, not their rings: the Gates themselves, the thing that makes them doors rather than holes. There were countless voices once, enough to hold forever. They have held for ten thousand years.

They are tired. More tired than anything has ever been. Where a voice goes quiet, its Gate fails. The Collapse is not a machine breaking down. It is a choir falling silent, one singer at a time.

And the shard is not saying *stay away*, or *thief*, or *give me back*. It has been saying the same thing, over and over, since Devi Rook's torch first touched it.

It is saying: *help.*`,
    choices: [
      {
        text: 'Ask what happens if it goes back.',
        then: {
          text: `The answer comes slowly, in pieces, from the recordings and the reactor and whoever on the bridge can bear to translate. One voice, back in its place. The Gate it was taken from will wake again. Not forever. For a while.

"For a while," {crew} repeats. "Ten thousand years, and the best it can offer is *a while*." It isn't bitterness. It's grief, and it fills the bridge.`,
          effects: { codex: 'truth.3', flag: 'wardens_eye.decoded' },
        },
      },
      {
        text: '(Graven) Ask Keeper what they want, now that they know.',
        req: { species: 'graven', crewNamed: 'Keeper' },
        then: {
          text: `{sp:graven} is quiet for a long time. "I was made to maintain the Gates," they say. "I thought it meant their rings. Their engines. It did not. It meant *them*." They look at the reactor. "I want to take it home. I want to put it back where it belongs. It is the only order anyone has given me in ten thousand years, and it was not even meant for me."`,
          effects: { codex: 'truth.3', flag: ['wardens_eye.decoded', 'wardens_eye.keeper_wants_home'] },
        },
      },
      {
        text: '(Choir) Odile has gone silent. Ask her what she will write.',
        req: { species: 'choir', crewNamed: 'Odile' },
        then: {
          text: `{sp:choir} has her notebook open and has written nothing. "The Order was right," she says finally. "All these years. The First-Speaker was right. They're calling for help." She closes the notebook. "And I don't know if that's the best news I've ever heard or the worst."

She writes one line, in the end, under *Encounter One Hundred and Sixty-Five*: *We were never being warned off. We were being asked.*`,
          effects: { codex: 'truth.3', flag: 'wardens_eye.decoded' },
        },
      },
      {
        text: `Ask Seventeen what it already knew.`,
        req: { crewNamed: 'Seventeen' },
        then: {
          text: `Seventeen sits very straight in its borrowed body. "I knew they were dying," it says. "I have known that for a long time. I did not know they were *asking*." It folds its hands. "That is worse. A dying thing can be mourned. A thing that asks for help can be refused."

"I know what I am now. I will tell you another time. Not tonight." It does not explain, and you do not make it.`,
          effects: { codex: 'truth.3', flag: 'wardens_eye.decoded' },
        },
      },
    ],
  },
];

// ───────────────────────────── sector 8 ─────────────────────────────

const S8: EventDef[] = [
  {
    id: 'wardens_eye.last_watch',
    title: 'The Last Watch',
    text: `One jump from the Gate the shard came out of, Sealwalker sits in the dark with its engines cold and its ward down, and waits for the drive to finish charging.

Nobody sleeps. The shard hums in the reactor, steady now, almost patient, as if it knows where you are taking it. Maybe it does. In the galley someone is making something hot that nobody will drink. In the engine room someone is checking a seal that was checked an hour ago.

Out there, in the deep quarantine, is the oldest Warden there is. Every route you have ever learned says so. You have one watch left before you find out what it wants.

You can spend it with one person. Only one.`,
    choices: [
      {
        text: 'Sit alone with the shard.',
        then: {
          text: `You sit on the reactor-room deck with your back to the housing and listen. After a while you stop hearing a hum and start hearing a voice, very far away, saying one word over and over in a language you do not speak.

You find yourself answering it, out loud, the way you would talk to someone in a hospital bed. You tell it where you're going. It does not answer. The hum steadies anyway.`,
          effects: { mods: { shieldRecharge: 5 } },
        },
      },
      {
        text: `(Sapien) Ask {sp:sapien} to tell you about the day of the salvage. The real version.`,
        req: { species: 'sapien', crewNamed: 'Devi' },
        then: {
          text: `"It was already dying when I found it," {sp:sapien} says. "Nobody believes that part. Something had hit it from the inside, from the Gate side. It was trying to close a door and the door hit back."

"I cut the shard out because it was the brightest thing I'd ever seen. That's all. Not money. Not then." A long breath. "The construct that looked at me. I think it was asking me to finish the job. I think I did a different one."`,
          effects: { mods: { weaponCharge: 5 } },
        },
      },
      {
        text: `(Choir) Ask {sp:choir} to read you the last entry in her catalogue.`,
        req: { species: 'choir', crewNamed: 'Odile' },
        then: {
          text: `{sp:choir} reads it by lamplight. *Encounter one hundred and sixty-five. Vessel: Sealwalker. Wardens observed: many. Disposition: undetermined.* She closes the book.

"I always end on *disposition*," she says. "Hostile. Indifferent. Fled. I've never had one end on *undetermined*." She smiles, tired. "I find I'd like to be here for the ending. That's new. Forty years, and I always wanted to be somewhere safe for the ending."`,
          effects: { mods: { evasion: 3 } },
        },
      },
      {
        text: `(Ombrel) Find {sp:ombrel}. Ask, finally, about Korrin Vell.`,
        req: { species: 'ombrel', crewNamed: 'Lull' },
        then: {
          text: `{sp:ombrel} takes a long time to arrive, drifting half through the bulkhead. "Six years," they say. "I walked through walls for her. Vaults. Shrines. Other Chairs' bedrooms." A pause. "Then one day she let me go. Korrin never lets anything go. I've spent every day since wondering what she kept instead."

"Whatever you do at the Gate," {sp:ombrel} says, "do it because you want to. Not because somebody's counting." Then they are gone through the wall, and you sit with that.`,
          effects: { mods: { evasion: 5 } },
        },
      },
      {
        text: `(Graven) Help {sp:graven} with the last maintenance checks.`,
        req: { species: 'graven' },
        then: {
          text: `{sp:graven} lets you hold the lamp. They check every seal on the ship twice and the reactor housing three times, and when they reach the shard they stop, and rest their bronze hand on the casing, and leave it there.

"I was made to put things back where they belong," they say. "I did not know, for ten thousand years, what that meant. I think I know now." Then they go on with the checks, as if nothing at all had been said.`,
          effects: { mods: { repairSpeed: 10 } },
        },
      },
      {
        text: `Spend the watch with Seventeen, who has never had a last night before.`,
        req: { crewNamed: 'Seventeen' },
        then: {
          text: `Seventeen has never been afraid in a body before. It tells you so, with great interest. "My hands are cold," it says. "I did not know fear was a temperature."

You talk until the drive finishes charging. It tells you about the four hundred years it spent guessing. You tell it about the Veins. At the end it says, "Thank you. If I end tomorrow, I would like it noted that I enjoyed this very much," and it means it.`,
          effects: { mods: { preCharge: 0.25 } },
        },
      },
    ],
  },
  {
    id: 'wardens_eye.ninth_returns',
    title: 'The Ninth Seal Returns',
    text: `Halfway across the last sector, space folds, and a Warden comes through.

It is the Warden of the Ninth Seal. It is whole again, or nearly: ten kilometres of new pale ceramic laid in patient spirals, and in its chest a crude, wrong-coloured heart it grew out of its own body to replace the one you are carrying.

It does not warm its lance. It turns, slowly, and falls in alongside Sealwalker, matching your course a hundred kilometres off your flank, like a large and silent dog that has decided to walk you home.

The shard hums at it. The crude heart hums back, a little off-key. Nobody aboard says anything for a long time. Then {crew} says, "It said *later*. This is later."`,
    choices: [
      {
        text: 'Fly with it. Let it walk you to the Gate.',
        then: {
          text: `For two jumps the Ninth Seal flies beside you. Twice, other Wardens fold into the system ahead, lances warming; twice, they look at the Ninth Seal, and at you, and go away.

It shows you the safe routes by simply taking them. When the Gate is in range, it drops back, and holds station behind you, waiting, as if it has come to see what you will do.`,
          effects: { flag: ['wardens_eye.attuned', 'wardens_eye.ninth_escort'], hull: 6, reveal: 'map' },
        },
      },
      {
        text: '(Vyrnari Shard) Let the shard sing to it, properly. Let it hear its own heart.',
        req: { augment: 'vyrnari_shard' },
        then: {
          text: `You stop damping the shard and let it sing. The note goes out across a hundred kilometres of vacuum, true and clear, and the Ninth Seal stops dead.

Its crude new heart tries to match the note, and fails, and tries again, and comes closer. You hold it there for an hour, two voices, one of them learning. When you go on, the Ninth Seal follows, and your shields have never charged faster.`,
          effects: { flag: ['wardens_eye.attuned', 'wardens_eye.ninth_escort'], mods: { shieldRecharge: 10 } },
        },
      },
      {
        text: 'Wave it off. You will do the last part alone.',
        then: {
          text: `You turn Sealwalker away from it, deliberately, and burn hard for open space. The Ninth Seal does not follow. It holds station where you left it, a pale shape against the dark, and watches you go.

"It'll be there," {crew} says, at the aft camera. "When we get to the Gate. You know it will." You do. You go anyway.`,
          effects: { flag: 'wardens_eye.waved_off_ninth' },
        },
      },
    ],
  },
  {
    id: 'wardens_eye.return',
    title: 'Return to Sender',
    text: `The Gate the shard came from is dark. Its ring is whole; its throat is empty; it is a door with nobody behind it holding it shut. The harmonic scanners show one thin note in it, very faint, like the place where a tooth used to be.

Between Sealwalker and the Gate waits Warden Prime: the oldest of them, a pale spire longer than some moons are wide, its constructs standing at their posts along its spine in their thousands. Its lance is cold. It is not attacking. For the first time in your life, a Warden is waiting for *you* to act.

If you made a deal, its courier is waiting at the quarantine's edge, engines warm, transponder blank.

The shard in the reactor has gone completely silent. Somehow that is the loudest it has ever been.`,
    choices: [
      {
        text: `(Graven) Let {sp:graven} carry the shard home, into the Gate.`,
        req: { species: 'graven', crewNamed: 'Keeper' },
        then: {
          text: `{sp:graven} lifts the shard out of the reactor with both hands, the way you would lift something asleep. Sealwalker's power drops. Nobody cares.

"I was made to put things back," the Graven says, at the airlock. "I have waited ten thousand years for someone to tell me where." They step out, and walk across the dark toward the Gate, and Warden Prime turns its whole pale length to watch them go. It does not fire. Its constructs, every one, lift their heads.`,
          effects: { loseCrewNamed: 'Keeper', loseAugment: 'vyrnari_shard', flag: ['wardens_eye.returned', 'wardens_eye.returned_by_keeper'], log: 'Keeper carried the shard home into its Gate.' },
          end: 'return_to_sender',
        },
      },
      {
        text: 'Pack the shard into a missile casing and fire it home.',
        req: { missiles: 1 },
        then: {
          text: `It takes four hours to pull the shard from the reactor and pack it into a hollowed missile casing, padded with the softest things aboard: blankets, a coat, somebody's spare shirts. {crew} paints a word on the casing in big careless letters: *HOME*.

You fire it at the Gate. Warden Prime does not intercept it. It turns, very slowly, to watch the missile cross the dark, and when the shard reaches the Gate's empty throat, the thin note becomes a chord.`,
          effects: { missiles: -1, loseAugment: 'vyrnari_shard', flag: ['wardens_eye.returned', 'wardens_eye.returned_by_missile'], log: 'Fired the shard home into its Gate.' },
          end: 'postage_paid',
        },
      },
      {
        text: 'Hand the shard to the courier. Collect the fortune.',
        req: { any: [{ flag: 'wardens_eye.buyer_arranged' }, { flag: 'wardens_eye.korrin_deposit' }] },
        then: {
          text: `You pull the shard from the reactor and pass it through the courier's airlock in a lead-lined case. The courier skiff is gone in nine seconds. The balance clears in ten. It is the largest number any of you have ever seen.

Warden Prime does not follow the courier. It turns, instead, to Sealwalker. You are still a ship built around a stolen Warden ward-core, and it has come a very long way.`,
          effects: { flag: 'wardens_eye.sold', loseAugment: 'vyrnari_shard', scrap: 250, log: 'Sold the shard at the edge of the quarantine.' },
          choices: [
            { text: 'Turn and face the Prime.', then: { text: `You bring Sealwalker about. The Prime's lance begins to warm along its spine, a line of light that makes the eye hurt. Behind you, the courier's wake is already fading. Nobody aboard says a word about the money.` } },
            {
              text: `(Ombrel) {sp:ombrel} is asking to leave on the courier's next run. Let them go.`,
              req: { species: 'ombrel', crewNamed: 'Lull' },
              then: {
                text: `"I told you how it starts," {sp:ombrel} says, at the airlock, already half through the hull. "This is how it goes on. I'm not staying to see how it ends." They take their share and a seat on the courier's tender, and do not look back. The Prime's lance begins to warm.`,
                effects: { loseCrewNamed: 'Lull' },
              },
            },
          ],
        },
      },
      {
        text: `(Vyrnari Shard) Answer the Prime on the shard's own frequency. Tell it what you are.`,
        req: { augment: 'vyrnari_shard', any: [{ flag: 'wardens_eye.attuned' }, { flag: 'wardens_eye.stood_with_wardens' }, { flag: 'wardens_eye.let_it_heal' }] },
        then: {
          text: `You let the shard sing, and you shape the note with everything the voyage taught you: the Ninth Seal's crude heart, the line at the Rift, the stolen ward that the Wardens keep mistaking for their own.

Warden Prime answers. For the first time in recorded history, a Warden speaks. Every screen on Sealwalker fills with the same pale text. *— COURIER. —* A pause like a held breath. *— PROVE IT. —* Then its lance begins to warm.`,
          effects: { flag: 'wardens_eye.partner', log: 'Warden Prime answered Sealwalker.' },
        },
      },
      {
        text: 'Keep the shard. Face the Prime.',
        then: {
          text: `You bring Sealwalker about, ward up, shard humming, and face the oldest weapon in the galaxy. Warden Prime regards you for a long moment with enormous unhurried attention. Then its constructs turn as one to their posts, and its lance begins to warm along its spine.`,
        },
      },
    ],
  },
];

// ───────────────────────────── endings ─────────────────────────────

const ENDINGS: EndingDef[] = [
  {
    id: 'return_to_sender',
    title: 'Return to Sender',
    req: { flag: 'wardens_eye.returned_by_keeper' },
    tone: 'bittersweet',
    meta: ['wardens_eye.end_return_to_sender'],
    text: [
      `Keeper walks the last kilometre on foot, across the dark, with the shard held in front of them like a lamp. Warden Prime does not move. Its constructs stand at their posts along its spine in their thousands, and every one of them is watching.

At the Gate's throat Keeper stops, and turns, and lifts one bronze hand to Sealwalker. Then they step into the place where the tooth used to be. The thin note in the Gate becomes a chord. The Gate's ring lights from the inside, pale green, for the first time in a year. Keeper does not come out. You did not expect them to. You wait anyway.`,
      `Warden Prime turns away. It does not fire. It goes back to whatever patrol it keeps, and its constructs bend to their work, and the deep quarantine is very quiet.

Sealwalker limps home without a shard in its reactor, a bar of power short, every system a little slower. The Wardens stop coming. Not all at once; one month, then another, then a year. Odile's catalogue, or the copy of it you kept, has no entry for what you did. You write one yourself, badly.`,
      `The Gate holds. Not forever. The voice that went home to it was one of very many, and very tired, and no one knows how long a while is when you are a door.

But ships go through it again. Small ones, at first, then freighters. The crews say it sounds different from the other Gates: as if, under the long note, someone is humming a maintenance tone, the low steady sound a Vyrnari technician might have made to say *hush, nothing is wrong*. You never go through it yourself. You think Keeper would like the privacy.`,
    ],
  },
  {
    id: 'postage_paid',
    title: 'Postage Paid',
    req: { flag: 'wardens_eye.returned_by_missile' },
    tone: 'bittersweet',
    meta: ['wardens_eye.end_postage_paid'],
    text: [
      `The missile marked *HOME* reaches the Gate's empty throat and vanishes into it, and the Gate's ring lights from the inside, pale green, for the first time in a year. Warden Prime watches it happen. Then it turns away, as if a debt had been settled, and goes back to its patrol.

Nobody aboard had to walk into the dark. You notice that you are grateful, and you notice that you are a little ashamed of being grateful, and you decide you can live with both.`,
      `Sealwalker flies home a bar of power short, every system a little slower. The Wardens stop coming, one month, then another. Ships begin to use the Gate again. The crews say that sometimes, very faintly, under the long note, there is a sound like a laugh.

It is probably nothing. It is probably the Gate settling. But you sent a piece of the seal home in a missile wrapped in somebody's spare shirts with a word painted on it, and you would like to think that something on the other side found that funny.`,
    ],
  },
  {
    id: 'fortune',
    title: 'A Fortune',
    req: { flag: 'wardens_eye.sold' },
    tone: 'dark',
    meta: ['wardens_eye.end_fortune'],
    text: [
      `Warden Prime dies at the edge of its own Gate, in pieces that keep their shape for a long time, like a word nobody finishes saying. You did that. Nobody has ever done that. You are, briefly, the most famous captain in the Veins.

You are also rich. Richer than anyone aboard Sealwalker has ever been or ever expected to be. The balance clears in full. Sealwalker gets new plating, new engines, a reactor that does not need a stolen piece of anything to run.`,
      `The shard goes where shards go: into a vault, then a laboratory, then a reactor. Somewhere, a fleet that never needs fuel begins to be built, by people who find the Gates unreliable. It runs very well.

Eleven months later, a Warden comes out of nothing above the vault's world, and the world goes quiet. Then another world. Then a third. Somebody in the Veins is keeping a ledger of the dates. You know, without looking, that your ship's name is in it, with a date beside it.`,
      `The Gate the shard came from stays dark. The thin note in it fades, year by year, until even the harmonic scanners cannot find it. Ships route around it. Then around the Gates beside it, which have started to fail as well.

You never go back. You have no reason to. You have everything a person could want, and a reactor that hums on nothing but fuel, and some nights you wake up and listen for a voice saying one word over and over in a language you do not speak, and the silence where it used to be is very loud.`,
    ],
  },
  {
    id: 'sealwalker',
    title: 'Sealwalker',
    req: { flag: 'wardens_eye.partner' },
    tone: 'strange',
    meta: ['wardens_eye.end_sealwalker'],
    text: [
      `Warden Prime stops firing mid-volley. It has done what it came to do: it has tested you, and you are still here. Its lance cools. Its constructs turn, all at once, toward Sealwalker, and lift their heads.

Every screen aboard fills with pale text. *— COURIER: ACCEPTED. —* Then a list. Coordinates. Relics. Shards in vaults, in shrines, in laboratories, in the reactors of ships that do not know what they are burning. Hundreds of them. Every one of them a voice that was taken away from where it was holding.`,
      `You keep the shard. It is your credential now. Wherever Sealwalker goes, Wardens fold out of nothing, read the shard's song, and fold away again. You go into the Veins and buy back relics with money nobody can trace. You steal the ones that will not sell. You fly them to dark Gates and give them back, one at a time.

Each time, a Gate lights from the inside for a while. Each time, a little of the Collapse slows down. Not enough. Never enough. But a little.`,
      `People start to call Sealwalker a Warden, in the Veins. They mean it as an insult, and then, after a while, as a warning, and then, after a longer while, as something closer to a prayer.

You do not know whether you are serving the seal or something on the other side of it. You do not know whether the orders you receive are the seal's, or the voice of something too tired to remember what it said a moment ago. You go anyway. Someone has to carry the mail. Somewhere in the deep quarantine, a Warden with a crude, wrong-coloured heart keeps pace beside you, a little off-key, learning.`,
    ],
  },
  {
    id: 'still_walking',
    title: 'Still Walking',
    tone: 'bittersweet',
    meta: ['wardens_eye.end_still_walking'],
    text: [
      `Warden Prime dies at the edge of its own Gate, in pieces that keep their shape for a long time, like a word nobody finishes saying. Its constructs stand at their posts in the wreck, waiting for orders, and the orders do not come.

You still have the shard. It hums in Sealwalker's reactor, steady and patient, as if it can wait a little longer. You have learned, on this voyage, that it is very good at waiting. You have also learned that it is very tired.`,
      `The Wardens do not stop coming. There are fewer of them now, and they come more slowly, and sometimes two of them arrive at once and argue in silence while you slip away. You learn their routes. You learn their pauses. You learn the exact note the shard makes when one of them is near.

You do not sell the shard. You do not give it back. Every time you come close to deciding, the Gates somewhere fail a little more, and the choice gets heavier, and you put it off for one more jump.`,
      `Somewhere a Gate is dark with a hole in its song the shape of the thing in your reactor. You know where it is. You could go back.

You keep walking instead, for now: out past the Veins, through the quarantine, across the failing Spiral, a small fast ship with a stolen heart and a Warden's ward on its keel. They say in the Veins that Sealwalker can't be caught. They're wrong. It just hasn't decided yet where it's going to stop.`,
    ],
  },
];

// ───────────────────────────── campaign ─────────────────────────────

const campaign: CampaignDef = {
  id: 'wardens_eye',
  ship: 'sealwalker',
  title: `The Wardens' Eye`,
  tagline: 'You stole a piece of the seal. The seal wants it back.',
  faction: 'wardens',
  difficulty: 5,
  themes: 'The Door and the Watchers (Tier 8): relics, greed, and what the Wardens are guarding — told by the thieves.',
  intro: [
    `Nobody salvages a Warden. Devi Rook did, or salvaged most of one. She found it dying in the Graveyard Belt, split down one flank by something that had hit it from the inside, its constructs still standing at their posts. She went in with a cutting torch and no sense of proportion, and came out with its heart.

You flew the salvage run. You got everyone home. Now Devi has built a ship around what she took: a small fast runner with a Warden's stolen ward-core on its keel and, in its reactor, the shard, humming. She calls it Sealwalker. She insists you are its Captain. "Somebody on this ship has to be the kind of person who says no to me," she says.`,
    `The shard powers everything aboard. It also hums on a Warden frequency, and the Wardens can hear it.

They are coming. Ten-kilometre blades of pale Vyrnari ceramic that fold out of nothing, never hail, never surrender, and win nine fights in ten. Every route in the galaxy has folk wisdom about them. Most of it is wrong. All of it agrees on one thing: a ship carrying a relic does not live long.`,
    `There is a fortune waiting for the shard in the Black Vein's relic markets, and Devi has the buyer's name already. There is also a question nobody living has answered: what the Wardens are, and why, lately, two of them sometimes disagree.

Keeper, your Graven, was made by the Vyrnari to fix things, and has not stopped looking at the shard since it came aboard. Lull, your Ombrel, used to walk through walls for a Cartel Chair, and does not like to talk about it. Both of them are waiting to see what you will do. So, it turns out, are the Wardens.`,
  ],
  rules: { hunters: 'wardens' },
  sectors: [
    {
      name: 'The Graveyard Belt',
      types: ['consilium_rim'],
      beats: [
        { event: 'wardens_eye.salvage', place: 'near' },
        { event: 'wardens_eye.scavengers', place: 'mid' },
        { event: 'wardens_eye.first_contact', place: 'exit' },
      ],
    },
    {
      name: 'The Veins',
      types: ['blackvein_veins'],
      beats: [
        { event: 'wardens_eye.market', place: 'near' },
        { event: 'wardens_eye.relic_bait', place: 'exit' },
      ],
    },
    {
      name: 'The Quarantine',
      types: ['warden_quarantine'],
      beats: [
        { event: 'wardens_eye.cataloguer', place: 'near' },
        { event: 'wardens_eye.two_wardens', place: 'exit' },
      ],
    },
    {
      name: 'The Lattice Expanse',
      types: ['lattice_expanse'],
      beats: [
        { event: 'wardens_eye.seventeen', place: 'near' },
        { event: 'wardens_eye.node_burns', place: 'exit' },
      ],
    },
    {
      name: 'The Deep Quarantine',
      types: ['warden_quarantine'],
      beats: [
        { event: 'wardens_eye.devis_charge', place: 'near', req: { crewNamed: 'Keeper', any: [{ crewNamed: 'Devi' }] } },
        { event: 'wardens_eye.repair', place: 'exit' },
      ],
    },
    {
      name: 'The Rift',
      types: ['outerlight_rift'],
      beats: [
        { event: 'wardens_eye.keeper_decides', place: 'near', req: { flag: 'wardens_eye.charge_used', crewNamed: 'Keeper' } },
        { event: 'wardens_eye.wrong_light', place: 'mid' },
        { event: 'wardens_eye.light', place: 'exit' },
      ],
    },
    {
      name: 'The Helix Nexus',
      types: ['gate_nexus'],
      beats: [
        { event: 'wardens_eye.dace_returns', place: 'near', req: { flag: 'wardens_eye.korrin_deposit' } },
        { event: 'wardens_eye.collector', place: 'near', req: { notFlag: 'wardens_eye.korrin_deposit' } },
        { event: 'wardens_eye.keeper_remembers', place: 'exit', req: { crewNamed: 'Keeper' } },
        { event: 'wardens_eye.shard_speaks', place: 'exit', req: { not: { crewNamed: 'Keeper' } } },
      ],
    },
    {
      name: 'Where It Came From',
      types: ['warden_quarantine'],
      beats: [
        { event: 'wardens_eye.last_watch', place: 'near' },
        { event: 'wardens_eye.ninth_returns', place: 'mid', req: { any: [{ flag: 'wardens_eye.let_it_heal' }, { flag: 'wardens_eye.keeper_repaired' }] } },
      ],
    },
  ],
  finale: {
    preEvent: 'wardens_eye.return',
    bosses: [
      { req: { flag: 'wardens_eye.sold' }, boss: 'warden_prime', intro: 'The shard is gone. Sealwalker is still built around a stolen ward-core, and Warden Prime has come for what is left of the theft.' },
      { req: { flag: 'wardens_eye.partner' }, boss: 'warden_prime', intro: 'Warden Prime answered. Now it raises its lance: not to kill a thief, but to test a courier.' },
      { boss: 'warden_prime', intro: 'Warden Prime wakes. Ten thousand years of patience turn toward you at once.' },
    ],
  },
  events: [...S1, ...S2, ...S3, ...S4, ...S5, ...S6_KEEPER, ...S6, ...S7, ...S8],
  endings: ENDINGS,
};

export default campaign;
