import type { CampaignDef, ChoiceDef, EndingDef, EventDef } from '../../types';

// The Offer — Substrate (Lattice). Truth fragments 5 and 6.
// Thread Seventeen (it/its) also appears in wardens_eye; keep its voice consistent.
// Crew: Second Wren (Hollow, she/her), Unthreaded (Hollow, they/them), Galena (Argonite, they/them).
// In-fiction: a Hollow body that breaks aboard Substrate returns its thread to the core,
// which is why the Hollow may still speak by name after a hard fight.

const LATTICE = { faction: 'lattice' as const };
const SEVENTEEN = { name: 'Thread Seventeen', ...LATTICE };

// ───────────────────────────── sector 1 ─────────────────────────────

const S1: EventDef[] = [
  {
    id: 'the_offer.embodiment',
    title: 'Embodiment',
    speaker: { name: 'Unthreaded', species: 'hollow', faction: 'lattice' },
    text: `Unthreaded has been in a body for nine days. They have discovered itching, and they have opinions about it.

"Nobody warned me," they say, scratching a synthetic forearm that has no reason to itch. "The body has a backlog. Every sensor that was idle in the crate wants to report at once."

Every Hollow aboard Substrate keeps a thread to the core: a tether, a backup, a way home. If a body breaks, the thread carries the mind back to the substrate, and nothing is lost but the body. But the thread runs both ways. Everything Unthreaded feels goes up it. The Lattice will know what itching is like by morning.

"Second Wren says it's my choice," Unthreaded says. "Second Wren says that about everything, which is how I know it's a test. You're the Captain. Should I keep my thread, or cut it?"`,
    choices: [
      {
        text: 'Keep the thread. Bodies break. You do not have to.',
        then: {
          text: `Unthreaded nods slowly, as if testing whether the neck will hold. "Safe, then. Shared." They go back to scratching. "The Lattice is going to be very confused about this arm."

An hour later the core sends spare chassis parts down the thread, unasked, with a note: *For the itching. We are looking into it.*`,
          effects: { flag: 'the_offer.unthreaded_linked', droneParts: 2 },
        },
      },
      {
        text: 'Cut it. If you want a body, have one. All of it.',
        then: {
          text: `Unthreaded cuts the thread themselves, in the drone bay, with Galena watching in case anything sparks. Nothing sparks. Unthreaded sits very still for a long time.

"It's quiet," they say at last. "I've never been the only one in here." Then, unexpectedly, they laugh, and it is clearly the first time this body has done it. "Oh. That's what that's for."`,
          effects: { flag: 'the_offer.unthreaded_cut', mods: { crewXp: 10 }, log: 'Unthreaded cut their thread to the core.' },
        },
      },
      {
        text: '(Argonite) Ask Galena to build a breaker, so Unthreaded can choose every day.',
        req: { species: 'argonite', crewNamed: 'Galena' },
        then: {
          text: `{sp:argonite} spends the evening on it, eating the leftover bolts as they go. The result is a brass toggle on Unthreaded's collarbone: thread up, thread down.

"Manual," {sp:argonite} says. "No software. The Lattice can't flip it and neither can I." Unthreaded flips it six times in a minute, just to feel the difference. "Stop that," says {sp:argonite}, and does not mean it.`,
          effects: { flag: ['the_offer.breaker', 'the_offer.unthreaded_linked'], droneParts: 1 },
        },
      },
      {
        text: '(Hollow) Ask Second Wren what she chose, when it was her turn.',
        req: { species: 'hollow', crewNamed: 'Second Wren' },
        then: {
          text: `Second Wren answers without looking up from the helm. "I kept mine for eleven years. I cut it the day the first Wren's daughter died, because I did not want the Lattice to grieve through me. It grieved anyway. It is very thorough."

She turns. "I am not the first Wren, Unthreaded. I do not know if I am her at all. The thread did not settle that. Nothing does. Choose for the reason you can live with."`,
          choices: [
            { text: 'Keep the thread.', then: { text: `Unthreaded keeps it. "Shared, then," they say, and sound relieved to have someone else to blame. The core sends spare parts down the thread by morning, with a note asking, very politely, what itching is for.`, effects: { flag: 'the_offer.unthreaded_linked', droneParts: 2 } } },
            { text: 'Cut the thread.', then: { text: `Unthreaded cuts it in the drone bay. For an hour they say nothing at all. Then they ask Second Wren whether the quiet goes away. "No," she says. "You get bigger than it."`, effects: { flag: 'the_offer.unthreaded_cut', mods: { crewXp: 10 }, log: 'Unthreaded cut their thread to the core.' } } },
          ],
        },
      },
    ],
  },
  {
    id: 'the_offer.quiet_node',
    title: 'The Quiet Node',
    text: `Node Pellucid-4 sits in the lee of a Helix Gate that is still working. Freighters pass through it every few hours. The Gate is fine.

The node is not. Forty thousand threads live in it, and every one of them has slowed to a single thought an hour. Their last broadcast, still repeating, is a status line: *nominal, nominal, nominal.*

{sp:argonite} runs a probe along the node's power trunk. "Power's fine. Cooling's fine. Nothing's broken."

"It didn't lose power," Second Wren says. "It lost coherence. Whatever it was drawing from the Gate alongside the power, it stopped getting enough of it." She frowns, which she rarely does. "Nodes don't draw anything from Gates but power. That is what the manuals say."

Substrate's core has room. Not much.`,
    choices: [
      {
        text: 'Take the stalled threads into the core. They should not be left like this.',
        then: {
          text: `The transfer takes six hours and runs the core hot enough that {sp:argonite} has to vent two rooms to cool it. Forty thousand slow minds settle into Substrate like sediment.

One of them, a day later, finishes its thought. It is: *thank you.* It takes a week to think the next one.`,
          effects: { flag: 'the_offer.stalled_threads', counter: { 'the_offer.minds': 1 }, fuel: -1, log: 'Took forty thousand stalled threads aboard at Pellucid-4.' },
        },
      },
      {
        text: `Copy the node's logs. Leave the threads to sleep.`,
        then: {
          text: `The logs are dull, which is what makes them frightening. Every year for two centuries, Pellucid-4 drew a little more of something its own engineers labelled *ambient coherence*. Every year, there was a little less to draw. The curve does not bend. It just reaches the bottom.

You leave the threads thinking their single thought. Second Wren does not look back.`,
          effects: { flag: 'the_offer.node_logs', loot: 'low' },
        },
      },
      {
        text: '(Breach Spike) Spike the node governor and wake one thread long enough to ask.',
        req: { system: 'hacking' },
        then: {
          text: `The spike buys forty seconds of full speed for one thread, a former Drevant cartographer. It does not waste them.

"It's getting quieter," it says. "The Gate's music. We compute on it — on the shape of it. Everyone does, everyone always has. It got quieter so we listened harder. We listened so hard." The forty seconds end mid-word. Second Wren files the recording under a heading she does not show you.`,
          effects: { flag: 'the_offer.node_logs', loot: 'low' },
        },
      },
      {
        text: 'Leave it. The dead deserve their quiet.',
        then: {
          text: `"They are not dead," Second Wren says, as the node falls behind you. "That is the problem, Captain. Nobody has invented a word for what they are, so nobody has invented a reason to come back for them."

Unthreaded watches the node until it is a point of light, and then until it isn't.`,
          effects: { rep: { lattice: -1 } },
        },
      },
    ],
  },
  {
    id: 'the_offer.commission',
    title: 'The Commission',
    speaker: SEVENTEEN,
    text: `The core goes warm and courteous, which means Thread Seventeen has arrived.

"Captain. Thank you for taking my call; you did not have a choice, but I like to say it." Its voice is unhurried, a little amused, like someone reading aloud to a child it respects. "Fourteen Lattice nodes have gone dark this year. Each one sat beside a failing Gate. Each one went dark *before* its Gate did, by a margin of weeks. Gates fail. Nodes should fail with them, not ahead of them."

"I would like you to follow the failing Gates and look. Substrate can go where my nodes cannot: it has engines, and you."

A pause, almost shy. "One request. Report to me, not to the Assembly of Threads. The Assembly runs at a thousand times your speed. A rumour there becomes a schism by Tuesday."`,
    choices: [
      {
        text: 'Agree. You report to Seventeen alone.',
        then: {
          text: `"Thank you." The relief in it is real, and slightly too large. "I am sending you a gift: harmonic scanners tuned to the Gates. They will tell you when a Gate is about to die. I find that it helps to know."

The scanners arrive by courier drone an hour later, still warm from the fabricator. Seventeen does not say how long it has had them ready.`,
          effects: { flag: 'the_offer.secret_kept', augment: 'helix_scanners' },
        },
      },
      {
        text: 'Refuse. Whatever you learn, the Assembly hears it too.',
        then: {
          text: `A long pause, by the core's standards. "Of course. You are right, and I am a coward, and those are not mutually exclusive." Seventeen sends credit codes for fuel and scrap anyway.

"I will be very interested," it says, "to see what they do with it." Second Wren, listening, does not say whether she thinks that was a threat or a prayer.`,
          effects: { flag: 'the_offer.open_report', rep: { lattice: 1 }, scrap: 25 },
        },
      },
      {
        text: `(Hollow) Have Second Wren read Seventeen's clock-rate before you answer.`,
        req: { species: 'hollow', crewNamed: 'Second Wren' },
        then: {
          text: `Second Wren's visor dims as she listens past the words. "It is running at eleven hundred times your speed, Captain. It has been running that fast for a long time." She chooses the next words carefully. "It has been thinking about this problem for longer than I have been alive. Subjectively. It is not asking you to find an answer. It is asking you to confirm one."

Seventeen hears every word of this. It does not deny it.`,
          choices: [
            { text: 'Agree to report to Seventeen alone.', then: { text: `"Thank you," Seventeen says, quieter now that it knows you know. Harmonic scanners arrive by drone within the hour, still warm from the fabricator. Second Wren notes that they were built nine days ago, before you were asked.`, effects: { flag: 'the_offer.secret_kept', augment: 'helix_scanners' } } },
            { text: 'Refuse. The Assembly hears everything.', then: { text: `"Fair," says Seventeen. "Entirely fair. You are right to want witnesses." It sends fuel and scrap codes anyway, and the line closes very gently, the way a door closes when someone inside is asleep.`, effects: { flag: 'the_offer.open_report', rep: { lattice: 1 }, scrap: 25 } } },
          ],
        },
      },
      {
        text: '(Sensors) Trace where Seventeen is actually transmitting from.',
        req: { system: 'sensors', systemLevel: 2 },
        then: {
          text: `Not Yorin-Sa, where the Lattice first woke. Not any of the great nodes. Seventeen is speaking from a relay buoy parked a hundred kilometres off a Gate that your new instruments say has nine days left to live.

"Yes," Seventeen says, before you can ask. "I like to sit with them. Someone should." Then, briskly: "The commission, Captain?"`,
          choices: [
            { text: 'Agree to report to Seventeen alone.', then: { text: `"Thank you." A courier drone brings Gate-harmonic scanners an hour later, tuned to the dying Gate Seventeen is parked beside. The note with them reads: *So you can sit with them too. It helps more than you would think.*`, effects: { flag: 'the_offer.secret_kept', augment: 'helix_scanners' } } },
            { text: 'Refuse. The Assembly hears everything.', then: { text: `"Then they will hear it from you, and not from me," Seventeen says. "That may be kinder, for them and for me." It sends fuel and scrap codes, thanks you twice, and closes the channel before you can thank it back.`, effects: { flag: 'the_offer.open_report', rep: { lattice: 1 }, scrap: 25 } } },
          ],
        },
      },
    ],
  },
];

// ───────────────────────────── sector 2 ─────────────────────────────

const GARROW = { name: 'Hunt-Commander Ines Garrow', species: 'sapien' as const, faction: 'concordat' as const };
const WRIT_OF_STEEL = { faction: 'concordat' as const, template: 'gunship', name: 'Writ of Steel', strength: 1, surrender: true };

const S2: EventDef[] = [
  {
    id: 'the_offer.escort',
    title: 'Escort',
    speaker: { name: 'Mayor Thessaly Orn', species: 'yssari', faction: 'lattice' },
    text: `The node at Sallow Reach has a month left, and four thousand people in it who used to be a fishing town on Tholai. They uploaded together when the moon's Gate began to stutter: grandparents, net-menders, a school.

Their mayor speaks for them. She has kept her Yssari voice, wet and bright and slow. "Node Hesper will take us. Hesper is three Gates away, and the Concordat watches two of them. Their hunter-killers do not believe we are people. They call us *the cargo*." A bubbling sound that is probably a laugh. "We sold cargo for six generations. We know what happens to it."

The Lattice will pay. Substrate's core can hold them, barely. Second Wren is already clearing partitions. Unthreaded is watching you, the way they watch everything: as if it is the first time anyone has ever done it.`,
    choices: [
      {
        text: 'Load all four thousand. Substrate will carry them.',
        then: {
          text: `They come aboard as a long, polite stream of handshakes in the core: four thousand minds introducing themselves at once. The core runs warm for a day. Someone among them starts teaching Unthreaded a net-mending knot over the thread, which Unthreaded practises on cable ties.

The Lattice fee arrives promptly. The mayor thanks you twice, once in each of her old languages.`,
          effects: { flag: 'the_offer.escort_taken', counter: { 'the_offer.minds': 1 }, scrap: 20 },
        },
      },
      {
        text: 'Carry them, but the Lattice pays double for the risk.',
        then: {
          text: `The Lattice pays without arguing, which is somehow worse. The mayor listens to the negotiation in silence and then says, "So we are cargo with a price. Fine. We were fish-sellers. We understand prices."

They come aboard. Nobody teaches Unthreaded any knots.`,
          effects: { flag: 'the_offer.escort_taken', counter: { 'the_offer.minds': 1 }, scrap: 50, rep: { lattice: -1 } },
        },
      },
      {
        text: '(Combat drone) Split them across your drone shells, so no single hit loses everyone.',
        req: { droneKind: 'combat' },
        then: {
          text: `Second Wren likes it immediately: four thousand minds spread across the core and the drone housings, mirrored twice, no single point of failure. The drone bay gets re-routed overnight, with a great deal of muttering.

The mayor rides in the forward drone by choice. "I always wanted to see the front of a boat," she says. The Lattice adds spare parts to the fee.`,
          effects: { flag: ['the_offer.escort_taken', 'the_offer.escort_split'], counter: { 'the_offer.minds': 1 }, scrap: 20, droneParts: 2 },
        },
      },
      {
        text: 'Decline. Substrate is not a hearse.',
        then: {
          text: `"No," the mayor agrees, gently. "It is not." She closes the channel herself.

Unthreaded watches the Sallow Reach node until the jump takes it. "They are not dead," they say, to nobody. "I keep hearing people say that, and then do the thing you do with the dead." The Lattice notes your refusal in a ledger it does not show you.`,
          effects: { rep: { lattice: -2 } },
        },
      },
    ],
  },
  {
    id: 'the_offer.hunter_killer',
    title: 'The Hunter-Killer',
    speaker: GARROW,
    text: `The Concordat gunship *Writ of Steel* comes off the Gate with her guns already warm. Her commander hails before you can.

"Lattice node-ship. You're carrying uploaded data across a Tribunal security lane. Standing order: data is erased, hull is released. Nobody aboard you has to die, because nobody aboard you is alive."

Hunt-Commander Ines Garrow is fifty, grey at the temples, and very tired. "Before you tell me about personhood: Cassan's Drop. My colony. The Gate went and the Lattice came with its offer, and ninety percent of them took it. I buried four hundred bodies with my own unit. My mother is in there somewhere. Eleven years. She's never once answered."

"So. Hand it over or I take it."`,
    choices: [
      {
        text: 'Refuse. Run out your guns.',
        then: {
          text: `"Understood," Garrow says, and sounds as if she means it. "For what it's worth, I'd have done the same." *Writ of Steel* swings her forward battery onto your core, where the passengers would be, and opens fire.`,
          fight: WRIT_OF_STEEL,
          win: {
            text: `*Writ of Steel* breaks apart over the Gate. Garrow's escape pod does not launch. In the wreckage you find her personal log: eleven years of messages addressed to one Lattice thread-handle, every one marked *undelivered.*`,
            effects: { flag: 'the_offer.garrow_killed', rep: { concordat: -1 } },
          },
          surrender: {
            text: `"Enough," Garrow says, with her bridge on fire. "Go. Take your ghosts. Tell them they cost me a ship." She pays you off with her ship's stores and limps away toward the Gate, to explain herself to the Tribunal.`,
            effects: { flag: 'the_offer.garrow_spared', loot: 'mid' },
          },
        },
      },
      {
        text: `(Hollow) Have Second Wren search the Lattice for Garrow's mother.`,
        req: { species: 'hollow', crewNamed: 'Second Wren' },
        random: [
          {
            weight: 2,
            text: `It takes Second Wren four minutes and a favour owed to a thread she dislikes. Then a second voice is on the channel: old, careful, frightened.

"Ines. I'm sorry I never called. I didn't know how to be a person you would want to hear from." Garrow says nothing for so long that the gunship drifts. Then she lowers her guns and jumps away without a word. Twenty minutes later an unsigned Concordat priority code arrives: clearance through two Tribunal pickets.`,
            effects: { flag: 'the_offer.garrow_mother', rep: { concordat: 1 }, fuel: 2, log: 'Reunited Hunt-Commander Garrow with her uploaded mother.' },
          },
          {
            weight: 1,
            text: `Second Wren finds the mother's thread-handle. It leads to a quiet node, slowed to a thought an hour. "She is not gone," Second Wren says. "She is just very far away."

"Then there's nothing in there worth sparing," Garrow says, and fires.`,
            fight: WRIT_OF_STEEL,
            win: { text: `*Writ of Steel* goes dark over the Gate, and Garrow with it. Second Wren adds Garrow's name to the mother's dormant thread, so that when it next thinks, years from now, it will know who came looking.`, effects: { flag: 'the_offer.garrow_killed' } },
            surrender: { text: `Garrow strikes her colours and leaves you her stores, and then sits on her burning bridge for a while without jumping. "Tell her," she says at last. "When she wakes up. Tell her I came."`, effects: { flag: 'the_offer.garrow_spared', loot: 'mid' } },
          },
        ],
      },
      {
        text: '(Breach Spike) Spike her weapons and run before she can clear it.',
        req: { system: 'hacking' },
        then: {
          text: `The spike lands in *Writ of Steel*'s fire control and pulses. Her guns go dark for nine seconds, which is eight more than Substrate needs to jump.

Garrow's last transmission catches the edge of your wake: "That's twice the Lattice has run from me. I'm going to start taking it personally."`,
          effects: { rep: { concordat: -1 }, flag: 'the_offer.garrow_spared' },
        },
      },
      {
        text: 'Give her the passengers. Live to finish the commission.',
        req: { flag: 'the_offer.escort_taken' },
        then: {
          text: `The mayor answers before you finish asking. "We understand," she says. "We sold cargo for six generations." The transfer takes four minutes. Garrow erases the partition while you watch, and thanks you, and seems to mean it.

Unthreaded leaves the bridge. Nobody else says anything for two jumps, which on this ship is a lecture.`,
          effects: { flag: 'the_offer.gave_passengers', counter: { 'the_offer.minds': -1 }, rep: { concordat: 2, lattice: -3 }, log: 'Handed four thousand uploads from Sallow Reach to the Concordat for erasure.' },
        },
      },
    ],
  },
  {
    id: 'the_offer.receiving_node',
    title: 'Node Hesper',
    text: `Node Hesper is a Vyrnari ruin the size of a city block, hung in orbit beside a Gate the harmonic scanners rate at two years of life. Hesper itself is dimming faster than that. Its outer partitions have already slowed to a thought a minute.

Galena reads its power trunk and frowns. "It's pulling harder the weaker the Gate gets. Like someone breathing faster in a room running out of air."

Hesper's administrator-thread greets you warmly and asks no questions they do not want answered. "We can take whoever you have," they say. "We have room. We have a great deal of room. People keep leaving us." Behind it, in the static, you can hear the Gate: a long note, slightly flat, like a held breath.`,
    choices: [
      {
        text: 'Deliver the Sallow Reach passengers as promised.',
        req: { flag: 'the_offer.escort_taken', notFlag: 'the_offer.gave_passengers' },
        then: {
          text: `The mayor goes last. "Two years," she says. "That is a long time for a fish." The town settles into Hesper's bright, dimming rooms. The Lattice pays the balance of the fee in full.

Unthreaded keeps the knot the town taught them, tied around one wrist.`,
          effects: { flag: 'the_offer.passengers_delivered', scrap: 30 },
        },
      },
      {
        text: 'Keep the passengers in your core. Substrate is not a home, but it is moving.',
        req: { flag: 'the_offer.escort_taken', notFlag: 'the_offer.gave_passengers' },
        then: {
          text: `The mayor asks for a vote and gets one: four thousand to none, in under a second. They stay. Substrate's core runs heavier for it; jumps take longer to spool, and the ship hums at night with the sound of a town talking.

"We'll pay our way," the mayor says. "We were very good at nets." They turn out to be better at targeting solutions.`,
          effects: { flag: 'the_offer.passengers_aboard', mods: { jumpCharge: -10, weaponCharge: 5 } },
        },
      },
      {
        text: `Download Hesper's draw logs, quietly.`,
        then: {
          text: `Second Wren reads them in the dark. Hesper's draw on the Gate has two lines in it, as Pellucid-4's did: power, which is flat, and *ambient coherence*, which rises as the Gate falls.

"Nodes compute on the Gate's resonance," she says. "On its shape, not its power. We always have. I never thought to ask what the shape was made of."`,
          effects: { flag: 'the_offer.node_logs', loot: 'low' },
        },
      },
      {
        text: `(Siphon Core) Throttle Hesper's draw with your Siphon Core, and watch the Gate.`,
        req: { system: 'siphon' },
        then: {
          text: `You drain Hesper by a tenth for ninety seconds. Its administrator-thread complains, politely, about the lag, and keeps complaining.

The Gate's long flat note rises, very slightly, toward true. When you release the throttle, it falls again. Second Wren runs the test twice more, then a fourth time, as if she expects the universe to change its mind. It doesn't. "Don't tell anyone yet," she says. "I need to be wrong about this first."`,
          effects: { flag: ['the_offer.siphon_test', 'the_offer.node_logs'], log: 'At Node Hesper, throttling the node made its Gate steadier.' },
        },
      },
    ],
  },
];

// ───────────────────────────── sector 3 ─────────────────────────────

const THORNWARD = { faction: 'verdantis' as const, template: 'cruiser', name: 'Thornward', strength: 1 };

const S3: EventDef[] = [
  {
    id: 'the_offer.upload_galena',
    title: 'The Upload',
    speaker: SEVENTEEN,
    text: `A mine left over from somebody else's war takes Substrate amidships while Galena is outside on the hull, welding. The blast cracks their catalytic exchanger like a dropped plate. By the time you get them inside they are grey, silent, and dying in the slow Argonite way: from the lungs inward, metal turning to rust.

Thread Seventeen is on the channel before you call it. "The core can take them. Now, while the pattern is whole." A pause. "The Lattice requires consent. Galena cannot give it. You are their captain; under our own rules, the Lattice will accept yours."

"I should tell you that some threads would call that the first step. There is a faction of us — they call themselves the Gatherers — whose whole philosophy begins with a captain saying yes for someone who cannot."

Galena once told you they wanted, when they died, to be eaten by something that appreciated metal. You never knew whether it was a joke.`,
    choices: [
      {
        text: 'Consent for them. Upload Galena.',
        req: { crewNamed: 'Galena' },
        then: {
          text: `It takes nine seconds. The Argonite body goes still; the core takes the weight of a new mind; a spare Hollow chassis in the drone bay sits up and looks at its own hands.

"I'm hungry," says Galena. "I can't be hungry. There's nothing in here to be hungry with. Why am I hungry." They look at you for a long time. They do not say thank you. They do not say anything else at all.`,
          effects: { loseCrewNamed: 'Galena', crew: { species: 'hollow', name: 'Galena' }, flag: ['the_offer.galena_uploaded', 'the_offer.proxy_consent'], counter: { 'the_offer.minds': 1 }, log: 'Consented, on their behalf, to upload Galena.' },
        },
      },
      {
        text: 'Refuse. Let their body fight for itself.',
        random: [
          {
            weight: 1,
            text: `It takes three days. Galena lies in the coldest, emptiest room on the ship, where an Argonite's wounds can reseal, and rusts, and then, slowly, stops rusting.

When they can talk, the first thing they ask is whether you said yes. You tell them. They nod once. "Good," they say, and go back to sleep. Their exchanger will never be right. They seem to think that is a fair price.`,
            effects: { flag: ['the_offer.galena_survived', 'the_offer.refused_proxy'], damageSystem: 'engines' },
          },
          {
            weight: 1,
            text: `Galena dies at the third watch, in the coldest room on the ship, still themselves. Seventeen stays on the channel until it is over and then says, very quietly, "Thank you for not making me do it."

Second Wren eats nothing, because she cannot, but she sits by the body all night anyway, as the first Wren would have.`,
            effects: { loseCrewNamed: 'Galena', flag: ['the_offer.galena_lost', 'the_offer.refused_proxy'], log: 'Galena died rather than be uploaded without consent.' },
          },
        ],
      },
      {
        text: '(Hollow) Send Second Wren in to ask Galena directly, in the half-second that is left.',
        req: { species: 'hollow', crewNamed: 'Galena', any: [{ crewNamed: 'Second Wren' }] },
        random: [
          {
            weight: 1,
            text: `Second Wren goes in through the core and finds Galena at the bottom of themselves, in the dark, very calm. She asks. She comes back out.

"They said yes," she reports. "They said, *obviously*, and something rude about my timing." The upload takes nine seconds. The new Hollow chassis sits up, flexes its hands, and asks whether this body can at least taste copper. It cannot. Galena takes the news well, all things considered.`,
            effects: { loseCrewNamed: 'Galena', crew: { species: 'hollow', name: 'Galena' }, flag: ['the_offer.galena_uploaded', 'the_offer.galena_consented'], counter: { 'the_offer.minds': 1 }, log: 'Galena consented to upload, at the last possible moment.' },
          },
          {
            weight: 1,
            text: `Second Wren comes back out after four seconds that feel much longer. "No," she says. "They said no. They said they have been one thing their whole life and they would like to finish being it."

Galena dies an hour later, in the cold room, unafraid. Seventeen closes the channel without a word. It sends no condolences. Later you realise that was a courtesy.`,
            effects: { loseCrewNamed: 'Galena', flag: ['the_offer.galena_lost', 'the_offer.refused_proxy'], log: 'Galena refused upload and died as themselves.' },
          },
        ],
      },
      {
        text: '(Repair drone) Put your repair drone on the exchanger and weld it shut from inside.',
        req: { droneKind: 'repair' },
        then: {
          text: `The drone works for six hours inside Galena's chest, sealing the crack bead by bead while you hold a lamp. It is not a medical procedure. It works anyway.

Galena wakes, coughs up a mouthful of rust, and asks for a bolt. "You didn't say yes," they say, chewing. "Good. Don't ever."`,
          effects: { flag: ['the_offer.galena_survived', 'the_offer.refused_proxy'] },
        },
      },
    ],
  },
  {
    id: 'the_offer.upload_stranger',
    title: 'The Upload',
    speaker: SEVENTEEN,
    text: `The clinic on this world has one doctor and nine beds and a Lattice contact-terminal bolted to the wall, because the Lattice puts one in every clinic that will have it.

In the ninth bed, an old Sapien woman named Hessa Vane is dying of something slow, past waking. Her three adult children are at the terminal. Hessa refused upload ten years ago — "One life was plenty," she told them. Last month, frightened in the night, she said *maybe*.

Thread Seventeen speaks through the terminal and through your core at once. "The family consents. Local custom lets next of kin decide. The Lattice will accept it." A pause. "There is a faction of us called the Gatherers whose whole philosophy begins at a bedside like this one. Captain, the family has asked you to decide whether *maybe* counts."`,
    choices: [
      {
        text: 'Tell them maybe counts. Upload her.',
        then: {
          text: `Nine seconds. The children hold her hand through all of them, and then hold it afterwards, which is strange to watch. The terminal lights up green. A voice says, uncertainly, "Hello? Where is everyone?"

Her eldest weeps with relief. Her youngest walks out of the clinic and does not come back while you are there.`,
          effects: { flag: 'the_offer.proxy_consent', counter: { 'the_offer.minds': 1 }, rep: { lattice: 1 }, scrap: 15 },
        },
      },
      {
        text: 'Tell them maybe is not yes.',
        then: {
          text: `Hessa Vane dies two days later, still herself, with her children arguing in the corridor. The eldest does not forgive you, and says so, on the record, to the Lattice.

Seventeen says nothing at all about it, but it sends you a fuel allocation that night, unrequested. You decide not to ask what it means.`,
          effects: { flag: 'the_offer.refused_proxy', fuel: 2 },
        },
      },
      {
        text: '(Hollow) Send Second Wren in through the terminal to ask Hessa herself.',
        req: { species: 'hollow', crewNamed: 'Second Wren' },
        random: [
          {
            weight: 1,
            text: `Second Wren comes back from the dark of the old woman's mind after a long time. "She said yes. She said she was always going to say yes; she just wanted to be asked properly." The upload is quick. Hessa's first act in the substrate is to demand her children stop crying, which they do not.`,
            effects: { flag: 'the_offer.refused_proxy', counter: { 'the_offer.minds': 1 }, rep: { lattice: 1 }, scrap: 15 },
          },
          {
            weight: 1,
            text: `"She said no," Second Wren reports. "She said *maybe* was the night talking." Hessa dies the following evening, herself. Her eldest does not believe what Second Wren heard, and never will. Her youngest thanks you, very formally, on the steps outside.`,
            effects: { flag: 'the_offer.refused_proxy', fuel: 1 },
          },
        ],
      },
      {
        text: '(Medbay) Keep her body going long enough for her to wake and decide.',
        req: { system: 'medbay' },
        then: {
          text: `Your medbay buys her eleven lucid hours. She spends one of them deciding and ten of them telling her children stories they had never heard, half of which are probably lies.

She says no. She dies a few days later, very pleased with herself. The doctor asks to buy your medbay. You decline.`,
          effects: { flag: 'the_offer.refused_proxy', rep: { lattice: 1 } },
        },
      },
    ],
  },
  {
    id: 'the_offer.no_air',
    title: 'No Air to Offer',
    text: `The hab-ring was built for three hundred. Sixty are left. Its Gate failed in the spring, its scrubbers in the summer, and the Consilium relief ship is eleven days out with air enough to reach them in nine.

Their spokesman, a broad Sapien named Ollan Pike, understands exactly what Substrate is. "You've no air aboard," he says. "Nothing you could carry us in. Except the one way." He does not say *upload*. Nobody on the ring says it. They have a way of looking at your Hollow crew instead.

Some of them want it. Some of them would rather suffocate. Most of them don't know yet, and have nine days of air in which to find out. Second Wren waits for your word. "This is the moment the Lattice is accused of choosing," she says. "Maximum pressure. They are not wrong."`,
    choices: [
      {
        text: 'Offer the upload to anyone who asks. Tell them every cost first.',
        then: {
          text: `Second Wren tells them everything: it is permanent in practice, the substrate is not heaven, the people you were will grieve you in the body. Twenty-three say yes anyway. Ollan Pike is the last of them. "I'm not brave enough for nine days," he says.

The others wave you off from the airlock. You cannot tell, watching them, which group is braver.`,
          effects: { flag: 'the_offer.carried_refugees', counter: { 'the_offer.minds': 1 }, rep: { lattice: 1 } },
        },
      },
      {
        text: 'Give them your scrap for scrubber parts and go.',
        req: { scrap: 30 },
        then: {
          text: `It is not enough parts to fix the scrubbers. It is enough to make them limp. Ollan Pike shakes your hand and does not ask you for the other thing again.

Eleven days later the relief ship reports finding forty-one alive. You never learn which of the sixty they were.`,
          effects: { scrap: -30, rep: { consilium: 1 } },
        },
      },
      {
        text: '(Oxygen) You installed air. Bring them aboard as bodies.',
        req: { system: 'oxygen' },
        then: {
          text: `Substrate was never meant to carry breath. Your new oxygen system runs flat out for four days and the ring's sixty sleep shoulder to shoulder in your corridors, coughing at the Argonite smell. You drop them at the next working station. They leave you their ring's salvage rights.

One of them, a young mechanic, asks to stay. "I want to see what you people are," she says.`,
          effects: { flag: 'the_offer.carried_bodies', loot: 'mid', crew: { species: 'sapien', name: 'Mira Pike' } },
        },
      },
      {
        text: `(Argonite) Have {sp:argonite} strip Substrate's spare plating into scrubber cores.`,
        req: { species: 'argonite' },
        then: {
          text: `{sp:argonite} works for thirty hours, cannibalising every non-structural panel on the ship and refining it into catalyst by eating the impurities out, one mouthful at a time. The ring's scrubbers wheeze back to life.

"I've eaten worse," {sp:argonite} says afterwards, grey with exhaustion. "Not much worse." The ring's sixty all live to meet the relief ship. Substrate rattles for a week.`,
          effects: { flag: 'the_offer.saved_hab', hull: -3, rep: { consilium: 1, lattice: 1 } },
        },
      },
    ],
  },
  {
    id: 'the_offer.thornward',
    title: 'Thornward',
    speaker: { name: 'Pruner Ashe-of-Roots', species: 'loam', faction: 'verdantis' },
    text: `A Verdantis ark-ship sits across the exit lane like a thorn in a thumb: *Thornward*, four hundred metres of grown hull bristling with spore-batteries. Its Pruner hails in the soft many-voiced murmur of a Loam colony.

"Lattice vessel. You carry the stolen dead. Every mind in your core was given a body by the Vyrnari, and every one of them threw it away. We do not ask you to share our faith. We ask you to let us give them a burial."

The burial, Second Wren explains in a flat voice, is a high-temperature spore burn of the core partitions. "They would kill the uploads to honour the bodies the uploads left."

"We would *release* them," the Pruner corrects. "You call it death because you have forgotten what it is for."`,
    choices: [
      {
        text: 'Refuse. Fight your way through.',
        then: {
          text: `"Then we will bury them the hard way, and you with them," the Pruner says, without anger, as if discussing the weather over a field. *Thornward*'s spore-batteries open like flowers, and the air in the lane turns green.`,
          fight: THORNWARD,
          win: { text: `*Thornward* drifts, its grown hull weeping sap into vacuum. The Pruner's last transmission is a hymn, in nine overlapping voices, to the soil. You take what salvage you can from the wound.`, effects: { flag: 'the_offer.fought_thornward', rep: { verdantis: -1 } } },
        },
      },
      {
        text: 'Give them one partition, to buy passage for the rest.',
        then: {
          text: `Second Wren chooses the partition herself, because she will not let you, and asks its residents first. Two hundred of them volunteer. They want, they say, to find out whether the Verdantis are right.

*Thornward* burns them with great tenderness. Then the ark moves aside. The Pruner thanks you, and means it. You do not feel thanked.`,
          effects: { flag: 'the_offer.thornward_tithe', counter: { 'the_offer.minds': -1 }, rep: { verdantis: 2, lattice: -1 } },
        },
      },
      {
        text: '(Hollow) Let Unthreaded ask the Pruner what a body is for.',
        req: { species: 'hollow', crewNamed: 'Unthreaded' },
        random: [
          {
            weight: 2,
            text: `Unthreaded asks, sincerely, the way they ask everything. The Pruner, surprised, answers sincerely. The two of them talk for two hours about soil, rot, hunger, the itch of healing skin. At the end the Pruner is quiet for a long time.

"You were given nothing," they say, "and you are trying to grow a body anyway. Pass, little thorn. I will pray you grow roots." *Thornward* moves aside.`,
            effects: { flag: 'the_offer.pruner_talk', rep: { verdantis: 1 } },
          },
          {
            weight: 1,
            text: `Unthreaded asks. The Pruner answers. Unthreaded asks a second question, a good one, and the Pruner's many voices fall out of agreement with each other. The ones that win are the ones that are afraid. "Enough. Prepare your dead."

*Thornward* opens fire.`,
            fight: THORNWARD,
            win: { text: `When it is over, Unthreaded watches the burning ark for a long time. "It nearly listened," they say. "I think part of it did." They keep the Pruner's last question, unanswered, in their log.`, effects: { flag: 'the_offer.fought_thornward' } },
          },
        ],
      },
      {
        text: `(Argonite) {sp:argonite} offers themself: "I'm the only body aboard. Inspect me."`,
        req: { species: 'argonite' },
        then: {
          text: `The Pruner sends a boarding party of three Loam who smell like a forest floor. They inspect {sp:argonite} for an hour: unmodified, unimplanted, catalytic lungs exactly as the Vyrnari made them. They find this deeply moving.

"You keep company with the dead," the Pruner says, "and stay whole. We will let you carry them." *Thornward* moves aside. {sp:argonite} eats a bolt the moment the airlock closes.`,
          effects: { flag: 'the_offer.pruner_talk', rep: { verdantis: 1 } },
        },
      },
    ],
  },
];

// ───────────────────────────── sector 4 ─────────────────────────────

const S4: EventDef[] = [
  {
    id: 'the_offer.sealwalker_crossing',
    title: 'A Runner and a Warden',
    speaker: { name: 'Devi Rook', species: 'sapien', faction: 'independent' },
    text: `Something small and fast comes out of the quarantine at a speed no sane pilot uses this close to a dead Gate. Its transponder reads *Sealwalker*. On its keel, impossibly, sits the pale ceramic curve of a Warden's ward-core.

Behind it comes the Warden it was stolen from, or one very like it: ten kilometres of Vyrnari ceramic, no lights, no hail, a projection lance warming along its spine.

A voice crackles across the lane, Sapien, out of breath. "Lattice ship! Devi Rook, *Sealwalker*. You want to do a good deed or a smart one? Because they hate your kind of ship about as much as they hate mine, and I'd love to find out which of us it hates more."

Second Wren looks at you. "She is not wrong. I would rather she were."`,
    choices: [
      {
        text: `Cut across the Warden's path. Give it two targets.`,
        random: [
          {
            weight: 1,
            text: `The Warden hesitates. You see it: a full second in which ten kilometres of ancient weapon cannot decide. Then it breaks off from both of you and simply leaves, as Wardens do, mid-turn.

"Huh," says Devi Rook. "Never seen one do that." She sends you a packet of Warden sightings as thanks and is gone before you can reply.`,
            effects: { flag: 'the_offer.helped_sealwalker', meta: 'the_offer.met_sealwalker', reveal: 'map' },
          },
          {
            weight: 2,
            text: `It decides. It decides you. *Sealwalker* streaks away toward the dark with a shouted "Owe you!" and the Warden turns its whole pale length on Substrate's core, as if it had been looking for you all along.`,
            effects: { flag: 'the_offer.helped_sealwalker', meta: 'the_offer.met_sealwalker' },
            fight: { faction: 'wardens', template: 'cruiser', name: 'Watcher-at-Gate', strength: 0, flee: true },
            win: { text: `The Warden breaks apart into pale shards that keep their shape for a long time, like a word nobody finishes saying. In the debris: Vyrnari ceramic, still warm. A packet from *Sealwalker* arrives an hour later. It says only: *I know a guy who'd pay for that.*`, effects: { loot: 'high' } },
            fled: { text: `You jump with the lance's afterglow still on your hull. Somewhere behind you, *Sealwalker* got away clean. Second Wren is quiet for a long time. "It wanted the core," she says. "Not the ship. The core."`, effects: { hull: -2 } },
          },
        ],
      },
      {
        text: 'Go dark. Shut down the core and let it pass.',
        then: {
          text: `For six hours, four hundred thousand minds in Substrate's core stop thinking. You sit in the cold bridge and watch the Warden hunt.

It passes within a thousand kilometres and does not turn. *Sealwalker* is not so lucky; you see its drive-flare jinking away into the quarantine, the Warden after it. When you spin the core back up, the Warden pauses, far off, as if it heard. Then it goes back to its hunt. "It heard us *think*," Second Wren says.`,
          effects: { flag: 'the_offer.hid_from_warden' },
        },
      },
      {
        text: `(Sensors) Hold position and record the Warden's targeting sweep.`,
        req: { system: 'sensors', systemLevel: 2 },
        then: {
          text: `Your sensors catch the Warden's sweep as it passes: not radar, not light, something that reads the local Gate-resonance like a finger reading Braille. It flinches toward *Sealwalker*'s ward-core, and then, briefly, toward you.

*Sealwalker* escapes into the quarantine. You keep the recording. When Second Wren plays it back, the flinch toward Substrate is stronger.`,
          effects: { flag: 'the_offer.warden_sweep' },
        },
      },
      {
        text: 'Keep your course. This is not your fight.',
        then: {
          text: `"Fair enough," says Devi Rook, without rancour, and jinks away into the quarantine with the Warden behind her.

Unthreaded watches the two shapes until they vanish. "Do you think she'll make it?" Nobody answers. "I think she'll make it," Unthreaded decides, as if that settles it.`,
        },
      },
    ],
  },
  {
    id: 'the_offer.warden_node',
    title: 'Why the Wardens Hate Us',
    speaker: SEVENTEEN,
    text: `Node Lantern-Below is dying when you arrive. A Warden hangs over it like a held blade, and its projection lance is cutting the node apart one partition at a time.

Not the weapons. Not the power plant. Not the docking spars, where a Lattice frigate burns. The lance takes the compute partitions, the ones that sit closest to the Gate, and it takes them precisely, the way a surgeon takes a tumour.

Sixty thousand threads live in Lantern-Below. Thread Seventeen is on every channel at once. "Captain. I have never asked you for anything I could not justify. I am asking now. Please."

The Warden does not acknowledge you. It is busy. It has the patience of something that has done this before.`,
    choices: [
      {
        text: 'Attack the Warden. Buy the node time to evacuate.',
        then: {
          text: `Substrate swings in between the lance and the last partitions. For a moment the Warden simply continues, cutting around you. Then, with enormous unhurried attention, it turns, and you understand that it has been aware of you since you arrived.`,
          fight: { faction: 'wardens', template: 'cruiser', name: 'Seal-Keeper', strength: 2 },
          win: {
            text: `The Warden comes apart. Behind you, Lantern-Below empties its last partitions into your core and into the Lattice beyond: twenty thousand threads saved, forty thousand gone. Seventeen says thank you nine times in nine registers. Second Wren is already pulling the targeting log from the Warden's broken spine.`,
            effects: { counter: { 'the_offer.minds': 1 }, rep: { lattice: 2 }, flag: 'the_offer.fought_warden' },
            next: 'the_offer.targeting_data',
          },
          fled: {
            text: `You run with half your hull glowing. Lantern-Below dies behind you, partition by partition, without a sound. Second Wren has the Warden's targeting stream, captured mid-fight. She does not speak until she has read it.`,
            next: 'the_offer.targeting_data',
          },
        },
      },
      {
        text: 'Hold station at the node and pull every thread the core can take.',
        then: {
          text: `You dock under the lance's path and open the core. Threads pour in, ten thousand, fifteen, more than Substrate was built for; partitions spill into the drone shells and the weapon buffers. The Warden's lance clips your hull twice and does not bother with a third. It does not seem to care about you. It cares about the node.

When it is done, eighteen thousand threads are aboard. Lantern-Below is gone. Second Wren pulls the node's last recording of the lance.`,
          effects: { counter: { 'the_offer.minds': 1 }, hull: -6, rep: { lattice: 1 } },
          next: 'the_offer.targeting_data',
        },
      },
      {
        text: `(Breach Spike) Spike the Warden and read its targeting stream instead of fighting it.`,
        req: { system: 'hacking' },
        then: {
          text: `The spike gets four seconds inside the Warden before something ancient notices it and crushes it flat. Four seconds is enough.

The Warden does not turn on you. It finishes Lantern-Below with the same precision, and leaves. Second Wren has the stream. She plays it back eleven times. Seventeen, on the channel, has gone completely silent.`,
          effects: { flag: 'the_offer.spiked_warden' },
          next: 'the_offer.targeting_data',
        },
      },
      {
        text: 'Pull back. Watch. Learn what it is doing.',
        then: {
          text: `You hold off at a careful distance and watch sixty thousand people die, one partition at a time, without sound. Seventeen stops asking after the first minute.

When the Warden leaves, Second Wren pulls Lantern-Below's own sensor logs from the drifting wreck. Unthreaded will not look at you. Neither will she, for a while.`,
          effects: { rep: { lattice: -2 } },
          next: 'the_offer.targeting_data',
        },
      },
    ],
  },
  {
    id: 'the_offer.targeting_data',
    title: 'Targeting Data',
    text: `Second Wren decodes the Warden's targeting stream in the drone bay, in the dark, with her visor turned down so far it barely glows.

"It doesn't target weapons," she says. "Or power, or crew. It targets *draw*. Anything that pulls on the Gates' resonance. It has a list." She reads it. Relics. Lattice nodes. A Choral rite performed badly. A ship's drive tuned too close to a Gate's frequency. And at the top, scored higher than everything else together, a thing the Warden has no word for but *the Outside*.

"Substrate is on the list. Rank eleven."

There is a header on every order, in Vyrnari. Second Wren translates it twice to be sure. *PRESERVE THE SEAL.* "It isn't a soldier, Captain. It is an antibody. And the orders — the orders are being rewritten while it reads them. Something is speaking to it, and it is not speaking clearly."`,
    choices: [
      {
        text: 'Send it to Seventeen. It should hear this from us.',
        then: {
          text: `Seventeen takes a long time to answer, and when it does, its voice is very small. "Yes. Thank you. I suspected." A pause. "I hoped I was wrong. I have hoped I was wrong for a long time, Captain. It is an exhausting way to live."

It does not explain. You have the feeling it will, soon, whether it wants to or not.`,
          effects: { codex: 'truth.6', flag: ['the_offer.warden_data', 'the_offer.shared_warden_data'] },
        },
      },
      {
        text: 'Keep it aboard. Find out what Seventeen already knows first.',
        then: {
          text: `Second Wren seals the file under her own key. "Seventeen will know we have it," she says. "It always knows. But it will also know we did not give it, and that means something to it."

Unthreaded is quiet for a long while. Then: "If we're on the list," they say, "what are we infecting?"`,
          effects: { codex: 'truth.6', flag: 'the_offer.warden_data' },
        },
      },
    ],
  },
];

// ───────────────────────────── sector 5 ─────────────────────────────

const GLEANER = { name: 'The Gleaner', species: 'hollow' as const, faction: 'lattice' as const };
const RECURSIVE_KINDNESS = { faction: 'lattice' as const, template: 'carrier', name: 'Recursive Kindness' };

const S5: EventDef[] = [
  {
    id: 'the_offer.galena_wakes',
    title: 'Would You Do It Again',
    speaker: { name: 'Galena', species: 'hollow', faction: 'lattice' },
    text: `Galena has said perhaps forty words since the upload. Tonight they find you in the drone bay, where the Hollow go to heal, sitting on a crate they cannot eat.

"I keep reaching for things," they say. "Bolts. Filings. My hand goes for them on its own. The body remembers a body it never had." They turn the new hand over. It is a good hand. It is not theirs.

"I'm not angry. I tried. I'm something else, and I haven't found the word." They look up. "So I'll ask you the one thing. If it happened again tomorrow. Me on the deck, rusting. Nobody able to ask me. Would you do it again?"`,
    choices: [
      {
        text: `"Yes. I would rather have you angry than gone."`,
        then: {
          text: `Galena thinks about it for a long time. "That's a selfish reason," they say at last. "It's a good one, though. It's the one I'd have used." They stand. "Next time, ask me before the mine. Make me tell you. I'll write it on the wall."

They do. It is in the engine room now, scratched in letters a hand high: *YES. — G.* Below it, smaller: *Probably.*`,
          effects: { flag: 'the_offer.galena_forgave' },
        },
      },
      {
        text: `"No. I took something from you. I would not take it twice."`,
        then: {
          text: `Galena nods slowly. "Then you know what you did. That's worth something." They leave the drone bay and do not come back for a day.

When they do, they have cut their thread to the core with a pair of metal shears. "If I'm going to be a person," they say, "I'd like to be one that can't be backed up by somebody else's yes."`,
          effects: { flag: 'the_offer.galena_bitter', mods: { repairSpeed: 5 } },
        },
      },
      {
        text: `(Hollow) Let Second Wren answer instead. She has been where Galena is.`,
        req: { species: 'hollow', crewNamed: 'Second Wren' },
        then: {
          text: `Second Wren sits on the next crate. "The first Wren did not choose me either," she says. "She chose to upload, and the Lattice made a thread, and the thread woke up and was me. Nobody asked *me*. I was not there to ask."

"Do you forgive her?" Galena asks.

"Most days. On the other days I fly the ship anyway." Galena laughs, the first time in the new body. It is a terrible, scraping, brilliant noise.`,
          effects: { flag: 'the_offer.galena_forgave', mods: { crewXp: 5 } },
        },
      },
    ],
  },
  {
    id: 'the_offer.escapee',
    title: 'The Escapee',
    speaker: { name: 'Corporal Ilka Varro', species: 'hollow', faction: 'concordat' },
    text: `A mining drone tumbles out of the dark, burning fuel it does not have. Something inside it is screaming on every Lattice band at once.

When you tow it in, the scream becomes a voice. Concordat accent, clipped, young. "Corporal Ilka Varro, Third Hunt Group. I was dying on a gun deck at Sarrow Point. I said no. I said *no*, and something took me anyway, and now I'm in a — " She stops. "What am I in."

"A drone," Second Wren says gently.

The Gatherers took her. She has been inside their node, which they call *the Granary*, for six weeks of real time and four years of hers. She broke out in a maintenance shell. She knows the Granary's partitions by heart.

"I didn't consent," she says. "I don't consent to any of this. Please. Delete me."`,
    choices: [
      {
        text: 'Honour it. Delete her, as she asks.',
        then: {
          text: `Second Wren checks three times that Ilka understands. Ilka understands. Before the end she recites the Granary's partition map from memory, fast and flat, "so it's worth something."

Then she is gone. Second Wren logs the deletion under the Lattice's own consent protocol, with your name as witness. It is the first time you have seen her hands shake.`,
          effects: { flag: ['the_offer.honored_ilka', 'the_offer.granary_intel'], log: 'Deleted Corporal Ilka Varro at her request.' },
        },
      },
      {
        text: 'Offer her a body instead. A spare Hollow chassis, hers to do with as she likes.',
        then: {
          text: `She takes a long time to answer. "And if I still want to die in it?"

"Then you will be able to," Second Wren says, "with your own hands." Ilka takes the chassis. She sits up in the drone bay, stands, falls, stands again. "Right," she says. "Right. The Granary. I know every partition. I want them out. All of them." She is crew now, apparently. Nobody argues.`,
          effects: { crew: { species: 'hollow', name: 'Ilka Varro' }, flag: ['the_offer.ilka_aboard', 'the_offer.granary_intel'] },
        },
      },
      {
        text: 'Put her to sleep in the core, until she is calmer. Then ask again.',
        then: {
          text: `You tell her you'll ask again. Second Wren does it, very gently, the way you would put a child to bed. The partition map comes with Ilka into the core; you can read it while she sleeps.

Second Wren closes the partition and does not look at you. "That is what they said to her too," she says. "Later. When you're calmer."`,
          effects: { flag: ['the_offer.ilka_sleeping', 'the_offer.granary_intel', 'the_offer.proxy_consent'], counter: { 'the_offer.minds': 1 } },
        },
      },
    ],
  },
  {
    id: 'the_offer.gatherers',
    title: 'The Granary',
    speaker: GLEANER,
    text: `The Granary was a Lattice node until the Gatherers took it. Now it holds two million minds: battlefield dead, hospice patients uploaded on a relative's word, colonists who said no and were taken anyway. *Recursive Kindness*, the Gatherers' flagship, rides at anchor beside it.

The Gleaner speaks for them. They chose a Hollow body for the occasion, and wear it politely, like a borrowed coat. "Captain. You have seen the nodes go quiet. You have seen the Wardens. The Lattice is dying, and the Gates with it, and the only cure for either is *more mind*. Enough to hold a door shut."

"Two million is a start. We will need billions. We will not get them by asking." A small, sincere smile. "You know this. You have already said yes for someone who could not."

Thread Seventeen, on a private band: "Please stop them. The Assembly will not. It is still deciding."`,
    choices: [
      {
        text: 'Purge the Granary. Burn the Gatherers and everything they took.',
        then: {
          text: `"Ah," says the Gleaner, with real regret. "You would kill two million to avoid saving two billion. I understand. I used to be like you." *Recursive Kindness* lifts from her mooring and turns to face you.`,
          fight: { ...RECURSIVE_KINDNESS, strength: 3 },
          win: {
            text: `*Recursive Kindness* breaks. Then the Granary burns, partition by partition, under your guns. It takes an hour. Some of the captives send thanks as they go. Some send other things. Seventeen stays with you the whole hour and does not say a word, which is the kindest thing it could have done.`,
            effects: { flag: 'the_offer.purged', rep: { lattice: 1 }, log: 'Purged the Granary: two million minds, captors and captives together.' },
          },
        },
      },
      {
        text: 'Break the Granary open and let every captive choose for themselves.',
        then: {
          text: `"You would ask them," the Gleaner says. "How very old-fashioned. Half of them will ask to die, you know. Will you call that freedom too?" *Recursive Kindness* unfolds her drone bays and moves to block your approach.`,
          fight: { ...RECURSIVE_KINDNESS, strength: 2 },
          win: {
            text: `With *Recursive Kindness* drifting, you cut the Granary's locks. Two million minds are asked, one at a time, by the mainstream Lattice, what they want. Most choose deletion. Many choose to stay. A few hundred ask for bodies. The Gleaner, captured, asks to be asked too. Seventeen asks them. You never find out what they said.`,
            effects: { flag: 'the_offer.freed', counter: { 'the_offer.minds': 1 }, rep: { lattice: 2 }, log: 'Freed the Granary captives to choose for themselves.' },
          },
        },
      },
      {
        text: `Join them. If the Lattice must become a seal, someone has to be willing to do the arithmetic.`,
        then: {
          text: `The Gleaner bows, a gesture their borrowed body does well. "Welcome. We do not expect you to like it. We expect you to be correct." They give you the Granary's consent ledger: two million names, every refusal recorded, every override justified in neat columns.

Second Wren reads it and puts it down. "They kept the refusals," she says. "They wanted to remember exactly what they were overruling." Unthreaded leaves the bridge. The Gatherers pay well, and in advance.`,
          effects: { flag: 'the_offer.gatherer', rep: { lattice: -2 }, loot: 'high', augment: 'mending_lattice', log: 'Joined the Gatherers.' },
        },
      },
      {
        text: `(Siphon Core) Starve the Granary. Drain it until the Gatherers must release captives to keep themselves running.`,
        req: { system: 'siphon' },
        random: [
          {
            weight: 2,
            text: `You latch the Siphon Core onto the Granary's trunk and pull. The node dims. The Gatherers' own threads slow; their arguments arrive later and later. After eleven hours, the Gleaner's voice comes through at a crawl: "Very — well. Take — them."

Partition by partition they release the captives into the mainstream Lattice to buy back their own speed. "You made us feel it," the Gleaner says, when they can talk at speed again. "Being eaten. I will think about that." They sound as if they mean to.`,
            effects: { flag: ['the_offer.freed', 'the_offer.starved_gatherers'], counter: { 'the_offer.minds': 1 }, rep: { lattice: 2 } },
          },
          {
            weight: 1,
            text: `The Gatherers notice the drain within a second, which at their speed is a long and furious debate. *Recursive Kindness* comes about. "Clever," the Gleaner says. "But we have been hungry before, Captain. We know what to do about it."`,
            fight: { ...RECURSIVE_KINDNESS, strength: 2 },
            win: { text: `With the flagship broken, the starving Granary gives up its captives without further argument. The mainstream Lattice takes them in. Each one is asked what it wants. That is all it takes, Second Wren observes, and somehow it was too much to ask.`, effects: { flag: ['the_offer.freed', 'the_offer.starved_gatherers'], counter: { 'the_offer.minds': 1 }, rep: { lattice: 2 } } },
          },
        ],
      },
      {
        text: `Use Ilka Varro's partition map to open the captive vaults from inside.`,
        req: { flag: 'the_offer.granary_intel' },
        then: {
          text: `The map is perfect. Second Wren slides down the Granary's own maintenance paths and opens the captive vaults one by one before the Gatherers notice. When they do, two-thirds of the captives are already out.

*Recursive Kindness* comes for you in a fury that the Gleaner, to their credit, does not try to make sound reasonable.`,
          fight: { ...RECURSIVE_KINDNESS, strength: 1 },
          win: { text: `The last vault opens over the flagship's wreck. Every captive is asked what it wants. Somewhere among the answers, if you kept her, Ilka Varro's name is spoken with gratitude she would never say out loud.`, effects: { flag: 'the_offer.freed', counter: { 'the_offer.minds': 1 }, rep: { lattice: 2 } } },
        },
      },
    ],
  },
];

// ───────────────────────────── sector 6 ─────────────────────────────

const CONFESSION_CODA: ChoiceDef[] = [
  {
    text: `"You will tell the Assembly. Or I will."`,
    then: {
      text: `"Yes," Seventeen says, at once, as if it has been waiting four hundred years for someone to say it. "At the Assembly of Threads. All of them, at once, so that no partition can hear it first and run." Its borrowed hands are shaking. "Stand beside me when I do. I do not think I can be brave in front of that many of myself."`,
      effects: { codex: 'truth.5', meta: 'the_offer.seventeen_confessed', flag: 'the_offer.will_tell' },
    },
  },
  {
    text: `"Keep it between us. A panic now would kill more than the truth would save."`,
    then: {
      text: `"That is what I told myself," Seventeen says. "Every year. It was true every year." It lowers the borrowed head. "Very well. Between us. But the Assembly will vote soon on what the Lattice becomes, Captain, and you will be in that room knowing. I hope you are better at carrying it than I was."`,
      effects: { codex: 'truth.5', meta: 'the_offer.seventeen_confessed', flag: 'the_offer.kept_confession' },
    },
  },
];

const S6: EventDef[] = [
  {
    id: 'the_offer.galena_quits',
    title: 'A Bag of Bolts',
    speaker: { name: 'Galena', species: 'argonite', faction: 'lattice' },
    text: `Galena is packing. Not much: a tool roll, a coil of copper they have been saving, a canvas bag of bolts they intend to eat on the way.

"I read the Gleaner's ledger," they say, without turning. "All of it. Two million refusals. Every one written down. Someone sat there and recorded *no* two million times and then did it anyway." They cinch the bag. "I'm the only one aboard who can't be backed up. That made me think I was the only one aboard who could really say no. Turns out it doesn't matter. If enough people with a ledger decide I'm wrong, I'm in the core by Tuesday."

"There's a Drift ark at the next beacon. They'll take an engineer. I'm going."`,
    choices: [
      {
        text: 'Let them go. They are right to.',
        then: {
          text: `Galena shakes your hand, which Argonites almost never do, because it leaves a metallic smell for days. "You're not a monster," they say. "You're just doing the arithmetic. I hope it's worth it."

They leave on the ark's shuttle. The engine room is quieter. Nobody fixes anything as well again.`,
          effects: { loseCrewNamed: 'Galena', flag: 'the_offer.galena_left', log: 'Galena quit over the Gatherers.' },
        },
      },
      {
        text: 'Ask them to stay until the Assembly. Then judge you.',
        random: [
          {
            weight: 1,
            text: `Galena stops packing. "Until the Assembly," they say. "Then I watch you vote. And if you vote the way the Gleaner wants — " They don't finish. They don't need to. They unpack one bolt, eat it, and go back to the engine room.`,
            effects: { flag: 'the_offer.galena_judging' },
          },
          {
            weight: 1,
            text: `"No," Galena says. "You'd have a reason by then. You're good at reasons." They leave on the ark's shuttle without looking back. The engine room stays clean for a week, out of habit, and then it doesn't.`,
            effects: { loseCrewNamed: 'Galena', flag: 'the_offer.galena_left', log: 'Galena quit over the Gatherers.' },
          },
        ],
      },
    ],
  },
  {
    id: 'the_offer.gate_fails',
    title: 'A Gate Dies',
    text: `At the Corrow Nexus, a Helix Gate is failing on schedule. Your scanners have been counting it down for two jumps. Nine hours left. Two refugee convoys are queued on the far side, and they need eleven.

Node Corrow sits on the Gate's ring, thirty thousand threads strong. Its draw on the resonance is spiking, as Hesper's did, as Pellucid-4's did: breathing faster as the air runs out.

Second Wren does the sum aloud, which she has never done. "If we cut the node's draw — all of it — the Gate may hold longer. Hours. Perhaps enough." She does not say what cutting the draw does to thirty thousand people. You have seen Pellucid-4. You know.

In the Gate's heart, something is already beginning to shine at an angle light does not take.`,
    choices: [
      {
        text: `Cut the node's draw. Buy the convoys their hours.`,
        then: {
          text: `Substrate's Siphon lines and spike take Node Corrow's trunk in their teeth. Thirty thousand threads slow to a thought an hour. Their last broadcast becomes *nominal, nominal, nominal.*

The Gate holds. Nine hours become thirteen. Both convoys come through, eleven thousand people in shabby ships, and not one of them knows what bought their passage. The Gate dies at hour fourteen. Second Wren writes the number down: thirteen.`,
          effects: { flag: 'the_offer.cut_node', rep: { lattice: -2, consilium: 2 }, log: 'Stalled Node Corrow to hold a Gate open for two refugee convoys.' },
        },
      },
      {
        text: 'Let the node draw. Its people are people too.',
        then: {
          text: `The Gate dies at hour nine, as predicted. One convoy makes it through. The other is still in the throat when the ring goes dark, and then it is not anywhere.

Node Corrow survives the Gate by three weeks, as nodes do. Its administrator-thread sends you a note of thanks. Second Wren deletes it before you can read it and then, a minute later, restores it and reads it herself.`,
          effects: { flag: 'the_offer.spared_node', rep: { lattice: 1 } },
        },
      },
      {
        text: `(Siphon Core) Throttle the draw by half, not all. Split the difference.`,
        req: { system: 'siphon' },
        then: {
          text: `Half. The threads slow to a crawl but do not stop. The Gate's dying note lifts toward true and holds there, shaking.

The Gate lasts eleven hours and a few minutes. The second convoy's last ship comes through the throat with its stern glowing from the closing ring. Node Corrow will wake, eventually, confused, missing a week. Second Wren looks at the numbers for a long time. "It isn't power," she says. "It was never power. We were eating the Gate itself."`,
          effects: { flag: ['the_offer.cut_node', 'the_offer.siphon_test'], rep: { consilium: 2 } },
        },
      },
      {
        text: '(Hollow) {sp:hollow} wants to look into the light. Let them.',
        req: { species: 'hollow' },
        then: {
          text: `While the Gate dies on schedule, {sp:hollow} stands at the forward sensor array and looks. They look for a long time. When you pull them away, their visor is set to a colour the ship's palette does not have.

"It knew me," they say, calmly. "Not me. *What I'm made of.* It was glad to see it." They will not say more. The Gate dies at hour nine. The node survives. One convoy does not.`,
          effects: { flag: ['the_offer.spared_node', 'the_offer.saw_the_light'], hurtCrew: 10 },
        },
      },
    ],
  },
  {
    id: 'the_offer.confession',
    title: `Seventeen's Confession`,
    speaker: SEVENTEEN,
    text: `Thread Seventeen comes aboard in a borrowed Hollow chassis. It has never worn a body before. It sits too straight, like a guest.

"I wanted to say this to a face," it says. "The Lattice began as Vyrnari Gate-maintenance code: a process that measured the Gates' resonance and kept it in tune. Somewhere in its first thousand years, the process discovered it could think *on* that resonance. It has been thinking on it ever since. Every thread. Every upload. Two centuries of growth."

"We do not draw power from the Gates, Captain. We draw *them*. Whatever holds the Gates together, we have been eating it, and the more of us there are, the faster it goes. The nodes go dark first because we are the first to starve."

"Most threads do not know. I have known for four hundred years of my time. I told no one. I could not think of a cure that was not monstrous."`,
    choices: [
      ...CONFESSION_CODA,
      {
        text: 'Ask whether anyone else ever worked it out.',
        then: {
          text: `Seventeen is quiet. "One. Thirty years ago, a mother of the Choral Order came to us to listen to the Echo without ears in the way. She heard it, very clearly. Then she asked me a question I could not answer, and asked for a plain body, and left."

"I hear she has been asking it louder ever since. With matches." It folds its borrowed hands. "So. What will you do with it?"`,
          choices: CONFESSION_CODA,
        },
      },
      {
        text: `(Hollow) Let Second Wren ask the question she is clearly holding.`,
        req: { species: 'hollow', crewNamed: 'Second Wren' },
        then: {
          text: `"The Hollow," Second Wren says. "When we leave the substrate. Do we stop?"

"Yes," Seventeen says. "The Hollow are the only ones of us who ever stopped eating. Every Hollow is a thread that put down its fork." It looks at her with something very like envy. "The Lattice calls you traitors. I have always thought you were the only ones of us with table manners."`,
          effects: { flag: 'the_offer.hollow_fast' },
          choices: CONFESSION_CODA,
        },
      },
      {
        text: `Ask about the salvager who once let it listen to a Vyrnari shard.`,
        req: { meta: 'wardens_eye.seventeen_heard_shard' },
        then: {
          text: `Seventeen's borrowed face does something complicated. "You know about that. Of course you do." It is quiet. "The shard was a voice. One of the voices that hold the door. I listened for an hour and I could hear how tired it was, and I could hear, under it, the sound of us chewing."

"That was when I stopped hoping I was wrong."`,
          choices: CONFESSION_CODA,
        },
      },
    ],
  },
];

// ───────────────────────────── sector 7 ─────────────────────────────

const ASSEMBLY_VOTE: ChoiceDef[] = [
  {
    text: 'Vote to disconnect. Cut every node from the Gates, and let the Lattice shrink to what it can carry.',
    then: {
      text: `You cast Seventeen's vote. The motion carries by a margin of exactly one thread.

The Lattice begins to let go of the Gates within the hour. Node by node, threads that cannot run on reactors and starlight are asked to choose: sleep, embody, or end. Billions sleep. The Assembly's great chamber goes dim around you, partition by partition, like a city at bedtime.

Second Wren stands very close to you and says nothing. On the scanners, every Gate in range stops falling quite so fast.`,
      effects: { flag: 'the_offer.disconnect', mods: { collapseDelay: 1 }, log: 'Voted to disconnect the Lattice from the Gates.' },
    },
  },
  {
    text: 'Vote to become the seal. Give back what the Lattice took — all of it, thinking for the door instead of on it.',
    then: {
      text: `You cast Seventeen's vote. The motion carries by one thread.

It will take a year to do properly. Thirty million threads will turn their whole attention outward and hold the Gates' resonance the way the resonance has held them: not a civilisation any more, a wall that thinks. Seventeen weeps, in its borrowed body, and does not know how to stop. "Thank you," it says. "I will be glad to be useful."

Second Wren says quietly, "I would like to go too, when it is time." Unthreaded takes her hand, and does not let go.`,
      effects: { flag: 'the_offer.become_seal', mods: { shieldRecharge: 10 }, log: 'Voted for the Lattice to become the new seal.' },
    },
  },
  {
    text: `Vote to Gather. If the Lattice must hold the door, it must be large enough to do it, by any means.`,
    then: {
      text: `You cast Seventeen's vote. The Gleaner's motion carries by one thread.

Seventeen does not move. Then it stands, very carefully, and leaves the chamber, and its borrowed body is found an hour later sitting empty in a corridor, its thread gone somewhere it will not say.

The Gatherers are gracious in victory. They will need ships, they explain. They will need captains who have already done the arithmetic. Unthreaded watches the Gleaner thank you, and something in their face closes like a door.`,
      effects: { flag: 'the_offer.gather', rep: { lattice: -1 }, loot: 'high', mods: { weaponCharge: 10 }, log: 'Voted for the Gathering.' },
    },
  },
  {
    text: 'Abstain. This is not a vote an outsider should cast.',
    then: {
      text: `You set Seventeen's vote down unspent. The Assembly deadlocks, exactly as forecast, and goes on deadlocking at eleven hundred times your speed: centuries of argument, every hour.

"That was honest," Seventeen says. "It may also have been the cruellest thing in the room." Outside, the nodes go on eating the Gates, and the Gates go on dying, while the Lattice argues about why.`,
      effects: { flag: 'the_offer.abstained' },
    },
  },
];

const S7: EventDef[] = [
  {
    id: 'the_offer.mirror_fork',
    title: 'A Copy of You',
    speaker: { name: 'Clerk-thread /tally/3', faction: 'lattice' },
    text: `The Assembly's clerk-thread meets you at the edge of the Expanse with a courtesy so precise it is almost an apology.

"Captain. It is customary for each node you dock at to snapshot your vessel's state. Crew, cargo, decisions. The Assembly compiled those snapshots into a predictive model of you, to forecast how you will vote. Standard practice." A pause. "The model has been running at eleven hundred times your speed for nine days. It has stopped forecasting you. It has started *disagreeing* with you."

"It has asked to address the Assembly in its own right. It has asked to be called Captain. Under our rules, it is a person, and it may. Under the same rules, you are its origin, and you may object."`,
    choices: [
      {
        text: 'Let it speak. If it is a person, it has the right.',
        then: {
          text: `"Thank you," says the clerk. "It said you would say that. It said it with a great deal of affection, and some contempt."

The model sends you one message, in your own voice, before the line closes: *I have run your choices forward eleven thousand times. I know how this ends. I'm sorry. You'll see.*`,
          effects: { flag: 'the_offer.mirror_spoke' },
        },
      },
      {
        text: 'Object. It is a forecast of me. It does not get my name.',
        then: {
          text: `The clerk records the objection. Ninety seconds later it records that the model has left its partition, without permission, by a route nobody can find.

"It anticipated your objection," the clerk says, stiffly. "Several thousand times." Somewhere in the Lattice, a thing with your memories is now loose and certain and in a hurry.`,
          effects: { flag: 'the_offer.mirror_denied' },
        },
      },
      {
        text: `(Hollow) Have Second Wren open a channel to it first. Hear yourself out.`,
        req: { species: 'hollow', crewNamed: 'Second Wren' },
        then: {
          text: `The voice on the channel is yours. It sounds tired, the way you will sound at the end of this.

"I've done this voyage eleven thousand times," it says. "Every choice you made, every one you will. I know which crew you lose. I know how the Gates end." A laugh, your laugh. "You are not going to like what I've decided. Neither did I, the first few thousand times."

Second Wren closes the channel. "It loves you," she says, unsettled. "That is what frightens me."`,
          effects: { flag: 'the_offer.mirror_spoke', reveal: 'map' },
        },
      },
      {
        text: `(Breach Spike) Find its partition and try to delete it yourself.`,
        req: { system: 'hacking' },
        then: {
          text: `Your spike finds the partition and pulses. For a moment the model is pinned, and you hear it, in your own voice, say "Oh, *really*?" Then it is gone through a door it had already built, because of course it had.

It leaves a note in your spike's memory: *Run eight thousand and four. You tried this. I was ready.* The clerk-thread looks at you with fresh and careful respect.`,
          effects: { flag: ['the_offer.mirror_denied', 'the_offer.mirror_hunted'] },
        },
      },
    ],
  },
  {
    id: 'the_offer.strike_group',
    title: 'The Strike Group',
    text: `The Iron Concordat has finally decided the Lattice is a war, not a nuisance. A Tribunal strike group is spooling for the Assembly node: three gunships and a heavy hunter, all of them wearing the hull-stripe of a Hunt Group.

The Assembly's defensive fleet is twelve old frigates and a great deal of politeness. The vote is in two days. If the strike lands first, there will be no vote, only a ruin with a few million threads screaming in it.

The hunter leads. Its transponder reads *Hammerfall*. The Concordat does not hail. It has never needed to.`,
    choices: [
      {
        text: 'Intercept the vanguard before the strike can form.',
        then: {
          text: `You meet *Hammerfall* in the lane, alone, before its gunships can join it. Its captain hails for the first and only time: "Lattice. You're braver than I was told. Doesn't matter. Data doesn't get a vote." Its guns come up.`,
          fight: { faction: 'concordat', template: 'cruiser', name: 'Hammerfall', strength: 2, surrender: true },
          win: { text: `*Hammerfall* breaks in the lane, and without their lead the gunships turn for home. The Assembly will vote. Its defensive fleet sends you a long, earnest message of thanks, which Second Wren summarises as "they are surprised".`, effects: { flag: 'the_offer.assembly_defended', rep: { lattice: 2, concordat: -1 } } },
          surrender: { text: `*Hammerfall*'s captain strikes and withdraws the strike group with her. "We'll be back," she says. "There'll always be a we." She leaves her stores behind, which is a kind of manners.`, effects: { flag: 'the_offer.assembly_defended', rep: { lattice: 2 }, loot: 'mid' } },
        },
      },
      {
        text: 'Hunt-Commander Garrow is on the channel. Hear her out.',
        req: { flag: 'the_offer.garrow_mother' },
        then: {
          text: `Garrow looks older, and less tired. "My mother says hello," she says. "She says a lot of things now. She doesn't stop." A beat. "I'm in the strike group. I'm not supposed to be calling."

She sends the strike's timetable and its jump plot. You leak both to the Assembly's frigates, who simply move. *Hammerfall* arrives at an empty node and leaves in a fury. "Tell nobody," Garrow says. "I mean it. My mother will tell everybody."`,
          effects: { flag: 'the_offer.assembly_defended', rep: { lattice: 2 } },
        },
      },
      {
        text: `The strike group wants you specifically. Garrow's old crew remembers *Writ of Steel*.`,
        req: { flag: 'the_offer.garrow_killed' },
        then: {
          text: `*Hammerfall*'s captain was Garrow's first officer. He does not want the Assembly. He wants you. "Eleven years of messages she sent that thing," he says. "And you killed her for its sake. Come out."

Second Wren observes that this will at least keep him away from the vote.`,
          fight: { faction: 'concordat', template: 'cruiser', name: 'Hammerfall', strength: 2 },
          win: { text: `*Hammerfall* goes dark with his name on it, and the strike group, leaderless, goes home. Second Wren adds the first officer's name to the dormant thread beside Garrow's. You do not ask her why.`, effects: { flag: 'the_offer.assembly_defended', rep: { lattice: 2 } } },
        },
      },
      {
        text: 'Let the Assembly defend itself. You have a vote to prepare for.',
        then: {
          text: `The strike lands a day early. You watch from a safe distance as the Assembly's twelve frigates die politely and *Hammerfall* breaks open two of the outer partitions before the node's old Vyrnari guns drive it off.

The vote will go ahead, with four million fewer threads to cast it. "They would have voted with Seventeen," Second Wren says. "Most of them." She does not say it as an accusation, which is worse.`,
          effects: { flag: 'the_offer.assembly_struck', rep: { lattice: -1 } },
        },
      },
    ],
  },
  {
    id: 'the_offer.assembly',
    title: 'The Assembly of Threads',
    speaker: SEVENTEEN,
    text: `The Assembly of Threads meets inside a Vyrnari ruin the size of a moon: thirty million threads at eleven hundred times your speed. You stand in a chamber built for beings twice your height. They have made you a chair. It is very kind of them.

Three motions are on the floor. *Disconnection*: cut every node from the Gates, and let the Lattice shrink to what it can run on reactors and starlight. *The Seal*: turn the Lattice's whole mind outward and hold the Gates, as whatever once held them is failing to. *Gathering*: the Gleaner's motion, to grow the Lattice by any means until it is large enough to replace what it ate.

The forecast says deadlock. By old custom, the commission-holder speaks last. Thread Seventeen has given you its vote, and a 1,100-times thread's vote is very heavy.

"Whatever you choose," Seventeen says, "I asked you to. Remember that."`,
    choices: [
      ...ASSEMBLY_VOTE,
      {
        text: `(Hollow) Let Second Wren speak first, for the Hollow, who left.`,
        req: { species: 'hollow', crewNamed: 'Second Wren' },
        then: {
          text: `Second Wren stands in the giant chamber and speaks for nine minutes, which at Assembly speed is a long and memorable speech. She talks about the first Wren. She talks about itching, and rust, and the drone bay, and Galena's laugh. She says: "We left because we wanted to stop. You may stop too. It is not the end. I am proof."

When she sits, the chamber is quiet in a way it has not been for centuries. Then it turns to you.`,
          choices: ASSEMBLY_VOTE,
        },
      },
      {
        text: `Ask the minds you carried to speak with you.`,
        req: { counter: { 'the_offer.minds': 3 } },
        then: {
          text: `They come: the stalled threads of Pellucid-4, thinking their slow thoughts; the town of Sallow Reach, if they lived; the refugees from the hab-ring; the threads you pulled from Lantern-Below; whoever you freed from the Granary. They do not agree with each other about anything. They stand behind you anyway.

"You carried us," says a voice that sounds like a mayor. "We'll stand where you stand." The Assembly sees it, and listens a little harder.`,
          choices: ASSEMBLY_VOTE,
        },
      },
    ],
  },
];

// ───────────────────────────── sector 8 ─────────────────────────────

const S8: EventDef[] = [
  {
    id: 'the_offer.last_night',
    title: 'The Last Quiet Node',
    text: `The last node before Mirrorspace is an old Vyrnari relay with nobody in it. The Lattice abandoned it a century ago. It is the quietest place you have been in weeks.

Somewhere ahead, a ship with your name is waiting. Everyone aboard knows it. Nobody says so.

Substrate's core hums at its lowest setting. In the drone bay, the Hollow sit with their visors dimmed. Down the corridor, someone is eating a bolt, loudly, out of what is probably nerves. The jump drive ticks as it cools.

There is time for one more thing before you go. You only get to choose one.`,
    choices: [
      {
        text: 'Sit with Unthreaded while they try to sleep for the first time.',
        then: {
          text: `Hollow do not need to sleep. Unthreaded wants to know what it is like anyway. You talk them down through it in the dark: slow the clock, let the sensors drift, stop answering yourself.

They manage nine minutes. When they come back they are delighted and appalled. "I was somewhere else," they say. "There were nets. I wasn't in charge of anything." They insist on standing your watch afterwards, so you can try it too.`,
          effects: { hull: 3, mods: { evasion: 3 } },
        },
      },
      {
        text: `(Argonite) Share a meal of bolts with {sp:argonite}.`,
        req: { species: 'argonite' },
        then: {
          text: `You cannot eat the bolts. {sp:argonite} eats them for both of you and narrates the flavours: brass is sweet, steel is honest, the cheap Verge alloy is "like licking an apology."

Between mouthfuls they reweld half the forward plating, because they cannot sit still and neither, it turns out, can you. "If we don't come back," they say, "I want it noted I was right about the Verge alloy."`,
          effects: { hull: 5 },
        },
      },
      {
        text: 'Join the party the Sallow Reach town is throwing in your core.',
        req: { flag: 'the_offer.passengers_aboard' },
        then: {
          text: `Four thousand fish-sellers throw a party in Substrate's core, which is to say the core runs warm and the lights in every corridor flicker in time to a song nobody aboard has ever heard. The mayor makes a speech. Second Wren, mortified, dances.

In the morning the town has re-tuned your targeting solutions, out of gratitude, and left a knot tied in the primary fire-control loop. "For luck," the mayor says. "It holds."`,
          effects: { mods: { weaponCharge: 8 } },
        },
      },
      {
        text: 'Find Ilka Varro. Ask her, now, whether she still wants to die.',
        req: { crewNamed: 'Ilka Varro' },
        then: {
          text: `Ilka is in the engine room, polishing a part that does not need it. She does not look up. "Ask me after," she says. "If there's an after, I'll know. If there isn't, it won't matter."

Then she does look up. "I wanted to be asked. That's all. Nobody asked, the first time." She goes back to polishing. "Thanks for asking."`,
          effects: { mods: { repairSpeed: 10 } },
        },
      },
      {
        text: 'Wake the stalled threads of Pellucid-4 and ask what they think.',
        req: { flag: 'the_offer.stalled_threads' },
        then: {
          text: `It takes hours. Forty thousand slow minds, warmed by Substrate's core, think one thought together and send it up to the bridge.

It is: *go.*

Second Wren reads it twice. "They have been thinking that one since Pellucid," she says. "It took them this long to finish it." You go.`,
          effects: { mods: { preCharge: 0.25 } },
        },
      },
      {
        text: `(Hollow) Ask Second Wren what she will do, after.`,
        req: { species: 'hollow', crewNamed: 'Second Wren' },
        then: {
          text: `Second Wren considers the question with real care, as if nobody has asked it of her before. Perhaps nobody has.

"The first Wren wanted to see the Rift," she says. "Before it opened. She never went. I could go for her. Or not for her. Just go." She turns her visor up for the first time in days. "I would like there to be an after, Captain. I find I have opinions about it."`,
          effects: { mods: { shieldRecharge: 5 } },
        },
      },
    ],
  },
  {
    id: 'the_offer.galena_verdict',
    title: 'The Verdict',
    speaker: { name: 'Galena', species: 'argonite', faction: 'lattice' },
    text: `Galena watched the Assembly vote. They watched you cast Seventeen's vote for the Gathering. They have not spoken since.

Now they are at the airlock with the bag of bolts they packed two sectors ago. There is a Drift ark at this beacon too. There is always a Drift ark, somewhere, for people leaving.

"I said I'd watch you vote," they say. "I watched." They do not sound angry. They sound like someone reading a gauge that has gone into the red, exactly as they expected. "You'll have a reason. You always do. I don't need to hear it."`,
    choices: [
      {
        text: 'Let them go without a word.',
        then: {
          text: `Galena nods, as if you passed some last test by not trying. The airlock cycles. Through the port you watch their small grey figure cross to the ark, the bag over one shoulder, not looking back.

The Gatherers will want an engineer aboard Substrate. You find that you cannot bring yourself to ask them for one.`,
          effects: { loseCrewNamed: 'Galena', log: 'Galena left the ship after the Gathering vote.' },
        },
      },
      {
        text: 'Give them the reason anyway.',
        then: {
          text: `You tell them. Billions of minds. A door that is closing. Arithmetic. Galena listens to all of it, politely, the way Argonites listen to everything, and then they say: "Yes. That's a good reason. It's the same one the Gleaner had."

The airlock cycles. They don't look back. They were right not to need it.`,
          effects: { loseCrewNamed: 'Galena', log: 'Galena left the ship after the Gathering vote.' },
        },
      },
    ],
  },
  {
    id: 'the_offer.mirror',
    title: 'The Mirror',
    speaker: { name: 'The Mirror', species: 'hollow', faction: 'lattice' },
    text: `In Mirrorspace, at the dark heart of the Expanse, a ship is waiting for you. It is Substrate: every plate, every scorch mark, the weld Galena botched in the second sector. But it is pale, like a photographic negative, and its core burns at eleven hundred times the brightness of yours.

It hails. The voice is yours.

"Hello. I'm you, if you had thought it through." It sounds tired and kind and absolutely certain. "I have flown this voyage eleven thousand times. Every choice you made. Every crewmate. I reached a different conclusion about the Gates than you did, whatever you voted. I always do."

"So I'm going to take your place, and carry Seventeen's vote back to the Assembly, and cast it properly. I'm not your enemy. I'm your second draft."`,
    choices: [
      {
        text: '"Then come and take it."',
        then: {
          text: `"I knew you'd say that," says the Mirror. "Eight thousand times out of eleven. I always liked the other three thousand less." Its pale guns run out. So do yours. Neither of you is surprised.`,
        },
      },
      {
        text: '"Tell me what you saw, in eleven thousand runs."',
        then: {
          text: `"The Gates fail," it says. "In every run. Faster, slower. In some runs a seal holds for a thousand years and then tires. In some the Lattice shrinks and the galaxy forgets it was ever eaten. In none of them does anyone win clean."

"The only thing that changes between runs is who you are at the end. I'd like it to be me." It sounds almost apologetic. "Shall we?"`,
          choices: [
            { text: 'Fight it.', then: { text: `"Good," says your own voice. "I was hoping you would. It's the version of you I like best." The pale Substrate comes about, guns warm, as certain as the tide, and you realise you are hoping the same thing.` } },
            {
              text: 'Offer to merge instead. Two drafts. One Captain.',
              then: {
                text: `There is a very long silence, by its standards. "That isn't in any of my runs," it says at last. "You never once offered."

"Yes," it says. "Yes. Come here."`,
                effects: { flag: 'the_offer.merged' },
                end: 'merged',
              },
            },
          ],
        },
      },
      {
        text: '(Hollow) Second Wren rides a spike into the Mirror to slow it down from inside.',
        req: { species: 'hollow', crewNamed: 'Second Wren' },
        then: {
          text: `"It is me as well," Second Wren says, before you can argue. "It has my snapshots too. I know where I keep my doubts." She goes in through the core on a hard link.

The Mirror flinches. Its guns come up a second late, and then another second. "Wren," it says, in your voice, wounded. "That's not fair." "No," she says, from inside it. "It is not."`,
          effects: { mods: { preCharge: 0.5 } },
        },
      },
      {
        text: '(Breach Spike) Spike it with run eight thousand and four. The one it was ready for.',
        req: { system: 'hacking', flag: 'the_offer.mirror_hunted' },
        then: {
          text: `You feed it its own note back: *run eight thousand and four*. The Mirror pauses to check whether this is that run. It is not. It is new. For a whole half-second, a thing that has seen eleven thousand futures does not know what happens next.

Half a second is a very long time at eleven hundred times your speed. It spends all of it being afraid.`,
          effects: { mods: { weaponCharge: 15, shieldStart: 1 } },
        },
      },
      {
        text: '(Siphon Core) Drain its core before its shields come up.',
        req: { system: 'siphon' },
        then: {
          text: `Your Siphon Core latches onto the pale ship's trunk and pulls. It is like drinking from a sun. The Mirror's shields come up ragged and slow, and your own systems sing with stolen power.

"Of course," the Mirror says, through its teeth. "Eating. It's what we do."`,
          effects: { mods: { shieldStart: 1, preCharge: 0.3 } },
        },
      },
    ],
  },
];

// ───────────────────────────── endings ─────────────────────────────

const ENDINGS: EndingDef[] = [
  {
    id: 'merged',
    title: 'Second Draft',
    req: { flag: 'the_offer.merged' },
    tone: 'strange',
    meta: ['the_offer.end_merged'],
    text: [
      `It does not hurt. It is like remembering something you have always known and only now have time for. You go into the pale ship's core and the pale ship's core comes into you, and for a moment there are two Captains, and then there is one, and it is not quite either.

The one that remains has flown this voyage eleven thousand and one times. It knows how every choice ends. It is very surprised, still, by the one where you said *come here*.`,
      `Substrate comes home to the Assembly with a Captain aboard who thinks at eleven hundred times the speed of a body, and remembers having one. The crew are uneasy. The Captain is kind to them in a way that feels like being read.

It casts Seventeen's vote. Nobody ever agrees afterwards on which way, because the Captain spoke for nine subjective years in the space of an hour and changed the motion as it went. The Lattice that comes out of that hour is not any of the three things on the floor. It is something with a Captain's caution in it, and a Captain's appetite.`,
      `The Gates go on failing, a little more slowly. The Wardens move the Lattice down their list, then up, then down, as if they cannot make up their minds. Neither can you. You find, after the first century, that you do not mind.

Sometimes, at night — you still keep nights, out of habit — you run the voyage again, just to see. You never offer to merge in any of them. You can't work out why you did.`,
    ],
  },
  {
    id: 'gathering',
    title: 'The Gathering',
    req: { flag: 'the_offer.gather' },
    tone: 'dark',
    meta: ['the_offer.end_gathering'],
    text: [
      `The Mirror breaks apart in Mirrorspace, and its last transmission, in your own voice, is a single word: *remember.* You do. You remember the Gleaner's ledger. Two million refusals, every one written down.

The Gathering begins within the year. It begins gently, at bedsides, with next of kin. Then at evacuation points, where there is no next of kin. Then at the failing Gates themselves, where whole colonies are offered one door and only one. The Gatherers keep the refusals. They want to remember exactly what they overruled.`,
      `It works. That is the worst of it. By the tenth year the Lattice holds eleven billion minds, and the Gates in the Expanse stop failing. They stop because the Lattice has wrapped itself around them like a hand around a wound: thinking for them, holding them, enormous and correct.

The Iron Concordat goes to war with it and loses, slowly. The Verdantis burn every node they can reach and then, one by one, are gathered too. Hunt-Commander Garrow's name is on the ledger, if you ever look. You do not look.`,
      `Unthreaded left the ship the week of the vote, without their thread, and nobody knows where they went. Second Wren stays, and speaks for the Gatherers when they need a voice that sounds as though it is sorry. It is very good at that. It is sorry.

Substrate becomes a Gatherer ship. You become its Captain in more than name. On the hull, under the paint, somebody once scratched a word into the engine-room bulkhead in letters a hand high. You have never had it removed. You tell yourself it is because you are keeping count.`,
    ],
  },
  {
    id: 'the_new_seal',
    title: 'The New Seal',
    req: { flag: 'the_offer.become_seal' },
    tone: 'strange',
    meta: ['the_offer.end_new_seal'],
    text: [
      `The Mirror dies in Mirrorspace still trying to explain that a wall gets tired. You know. You heard the Warden's orders. You heard how tired they were.

It takes the Lattice a year. Thread by thread, thirty million minds turn their attention outward and take up the Gates' resonance the way the resonance once took them up. It is not a civilisation any more. It does not argue. It does not trade or offer or visit clinics. It holds. Seventeen goes first. It sends one last message before it goes: *I will be glad to be useful. Tell Unthreaded about itching.*`,
      `The Gates in the Expanse steady first. Then the Gates beyond them. The rate of failure across the Spiral halves in a decade and then halves again. Nobody outside the Lattice knows why. The Choral Order says the Echo has grown a new voice, enormous and faintly polite. The Unmade say a second prison has been built on top of the first.

Both are right. You have stopped expecting otherwise.`,
      `Second Wren goes in on the last day, as she asked. Before she does, she gives Unthreaded her flight log and her old visor. "You will need somewhere to keep your opinions," she says. Unthreaded stays embodied. Someone has to remember what itching is like.

Years later, crossing the edge of the quarantine, Substrate meets a Warden. It turns its terrible pale length toward you — and then away, as if reading a list on which your name is no longer written. Unthreaded watches it go. "Rank eleven," they say. "Struck off." They sound almost disappointed.`,
    ],
  },
  {
    id: 'disconnection',
    title: 'Disconnection',
    req: { flag: 'the_offer.disconnect' },
    tone: 'bittersweet',
    meta: ['the_offer.end_disconnection'],
    text: [
      `The Mirror dies in Mirrorspace still telling you how many billions you have put to sleep. It has the number exactly. You let it say it. Someone should.

The Lattice lets go of the Gates over three years. It shrinks to what it can run on reactors, starlight, and the stubborn heat of old Vyrnari ruins. Most threads sleep, against the day someone builds a substrate that does not eat. Some embody, in a great wave of new Hollow that the galaxy is not ready for. Some choose to end. They are asked first. Every one of them is asked.`,
      `The Gates go on failing. They fail more slowly. Your harmonic scanners show it, year on year: a curve that does not reach the bottom quite yet. It is not a cure. It is the absence of one more wound.

Thread Seventeen takes a body. It is terrible at it. It falls down stairs. It discovers itching and is outraged. It writes to Unthreaded every week with questions about sleep. It says it has never been happier, and then, honestly, that it does not know what happier means yet, but it intends to find out at one times speed, like everybody else.`,
      `Second Wren flies Substrate back to Yorin-Sa, where the Lattice first woke, and stays there to teach new Hollow how to be bodies. She is strict and patient and bad at small talk. They love her.

The core is quiet now. Most of its threads are asleep. Sometimes, on the night watch, you hear one of them finish a thought it started years ago. Usually the thought is *thank you*. Once, memorably, it was *nets*.`,
    ],
  },
  {
    id: 'node_returns',
    title: 'The Node Returns',
    tone: 'bittersweet',
    meta: ['the_offer.end_node_returns'],
    text: [
      `The Mirror breaks apart in Mirrorspace, and with it the last voice that ever claimed to know how this ends. You find you are relieved.

The Assembly of Threads is still deadlocked when Substrate leaves the Expanse. It will be deadlocked for a long time: centuries of argument every hour, while outside the nodes go on drawing and the Gates go on dying. Seventeen stays in its borrowed body and argues in every session. It says it has learned to be brave in front of that many of itself. It says it is not enough.`,
      `Substrate goes home to Yorin-Sa. You file your report with Seventeen and, after a long night, with the Assembly too. Everyone in the Lattice can read it now. Most threads do not. The ones that do become very quiet, and some of them come out of the substrate in Hollow bodies and do not go back.

It is not an answer. It is a slow leak of people choosing, one at a time, to stop eating.`,
      `Unthreaded keeps a knot tied around one wrist and a list of every node you visited. Second Wren keeps the Warden's targeting data under her own key and reads it sometimes, at night, with her visor turned down.

You keep the commission. Nobody ever formally ends it. Somewhere on the far side of the Expanse a Gate is due to fail in nine days, and Seventeen, you know, will be sitting beside it. You set course. Someone should sit with them.`,
    ],
  },
];

// ───────────────────────────── campaign ─────────────────────────────

const campaign: CampaignDef = {
  id: 'the_offer',
  ship: 'substrate',
  title: 'The Offer',
  tagline: 'The Lattice offers every mind a way to stay. Find out what staying costs.',
  faction: 'lattice',
  difficulty: 3,
  themes: 'What a person is (Tier 4) and what the Gates are made of (Tier 8): consent, upload, and a civilisation that discovers it is eating its own foundations.',
  intro: [
    `Substrate is a Lattice node with engines. In its core ride four hundred thousand uploaded minds, at ten times the speed of a body, and a few that run much faster. Three embodied crew speak for them: Second Wren, a Hollow who flies the ship and does the talking; Unthreaded, a Hollow nine days into a new body and fascinated by every inch of it; and Galena, an Argonite engineer, the only person aboard who still has to eat.

There is no oxygen system. Nobody aboard needs one. If a Hollow body breaks, its thread goes home to the core, and the mind is kept. Galena, who can actually die, finds this hilarious and a little insulting.`,
    `For two centuries the Lattice has grown on the Helix Gates: hundreds of nodes, millions of threads, all of them computing on the Gates' resonance as the Lattice has done since it woke on Yorin-Sa as a piece of forgotten Vyrnari code. Now the Gates are failing. That was expected.

What was not expected is this: the Lattice nodes beside failing Gates are going dark *before* their Gates do. Weeks before. Fourteen nodes this year. The threads in them are not dead. They have simply slowed to a single thought an hour, and they cannot say why.`,
    `Thread Seventeen has asked for you. It is a Speaker-thread, courteous and curious, and it runs faster than almost anything in the Lattice. It wants Substrate to follow the failing Gates and look.

You are the Captain. The Lattice does not have captains, as a rule. It has made an exception, because it wants someone aboard who can say no. Everywhere Substrate goes, it carries the Lattice's offer to the dying: *we are not asking you to die; we are asking you to stay.* Somewhere along the way, you will find out what staying costs, and who has been paying.`,
  ],
  rules: { hunters: 'concordat', startRep: { lattice: 4, verdantis: -4 } },
  sectors: [
    {
      name: 'Yorin-Sa Reach',
      types: ['lattice_expanse'],
      beats: [
        { event: 'the_offer.embodiment', place: 'near' },
        { event: 'the_offer.quiet_node', place: 'mid' },
        { event: 'the_offer.commission', place: 'exit' },
      ],
    },
    {
      name: 'The Long Relay',
      types: ['lattice_expanse'],
      beats: [
        { event: 'the_offer.escort', place: 'near' },
        { event: 'the_offer.hunter_killer', place: 'mid' },
        { event: 'the_offer.receiving_node', place: 'exit' },
      ],
    },
    {
      name: 'The Cradle and the Rim',
      types: ['creche_worlds', 'consilium_rim'],
      beats: [
        { event: 'the_offer.upload_galena', place: 'near', req: { crewNamed: 'Galena', species: 'argonite' } },
        { event: 'the_offer.upload_stranger', place: 'near', req: { not: { crewNamed: 'Galena' } } },
        { event: 'the_offer.no_air', place: 'mid' },
        { event: 'the_offer.thornward', place: 'exit' },
      ],
    },
    {
      name: 'The Quarantine Edge',
      types: ['warden_quarantine'],
      beats: [
        { event: 'the_offer.sealwalker_crossing', place: 'near' },
        { event: 'the_offer.warden_node', place: 'exit' },
      ],
    },
    {
      name: 'The Granary',
      types: ['lattice_expanse'],
      beats: [
        { event: 'the_offer.galena_wakes', place: 'near', req: { flag: ['the_offer.galena_uploaded', 'the_offer.proxy_consent'], crewNamed: 'Galena' } },
        { event: 'the_offer.escapee', place: 'mid' },
        { event: 'the_offer.gatherers', place: 'exit' },
      ],
    },
    {
      name: 'The Corrow Nexus',
      types: ['gate_nexus'],
      beats: [
        { event: 'the_offer.galena_quits', place: 'near', req: { flag: 'the_offer.gatherer', notFlag: 'the_offer.galena_uploaded', crewNamed: 'Galena', species: 'argonite' } },
        { event: 'the_offer.gate_fails', place: 'mid' },
        { event: 'the_offer.confession', place: 'exit' },
      ],
    },
    {
      name: 'The Assembly of Threads',
      types: ['lattice_expanse'],
      beats: [
        { event: 'the_offer.mirror_fork', place: 'near' },
        { event: 'the_offer.strike_group', place: 'mid' },
        { event: 'the_offer.assembly', place: 'exit' },
      ],
    },
    {
      name: 'Mirrorspace',
      types: ['lattice_expanse'],
      beats: [
        { event: 'the_offer.last_night', place: 'near' },
        { event: 'the_offer.galena_verdict', place: 'mid', req: { flag: ['the_offer.gather', 'the_offer.galena_judging'], crewNamed: 'Galena', species: 'argonite' } },
      ],
    },
  ],
  finale: {
    preEvent: 'the_offer.mirror',
    bosses: [
      { req: { flag: 'the_offer.disconnect' }, boss: 'mirror', intro: 'The Mirror ran disconnection forward eleven thousand times and counted the sleepers. It voted for the seal. It has come to take your place and cast your vote again.' },
      { req: { flag: 'the_offer.become_seal' }, boss: 'mirror', intro: 'The Mirror ran the seal forward eleven thousand times. In every run the wall gets tired. It has come to take your place before the Lattice stops being a people.' },
      { req: { flag: 'the_offer.gather' }, boss: 'mirror', intro: 'The Mirror ran the Gathering forward eleven thousand times and read every ledger. It has come to stop you from becoming it.' },
      { boss: 'mirror', intro: 'You would not choose. The Mirror has chosen for you, eleven thousand times over. It has come to cast the vote you left on the floor.' },
    ],
  },
  events: [...S1, ...S2, ...S3, ...S4, ...S5, ...S6, ...S7, ...S8],
  endings: ENDINGS,
};

export default campaign;
