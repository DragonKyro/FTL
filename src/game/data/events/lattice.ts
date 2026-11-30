import type { EventDef } from '../../types';

// The Lattice. A Vyrnari maintenance process that woke up and became a
// civilisation of threads and uploaded minds. Courteous, patient, honest to a
// fault, and very interested in the Gates — it runs on them. Its nodes near
// failing Gates are dimming faster than the Gates themselves. Most threads do
// not know why. Choir and Graven crew notice things the threads would rather
// not. Hollow crew are kin, defectors, or both.

const events: EventDef[] = [
  // ───────────────────────────── peaceful ─────────────────────────────
  {
    id: 'lattice.contact_thread',
    title: 'A Courteous Thread',
    speaker: { name: 'Contact-thread /saltmarsh/4', faction: 'lattice' },
    text: `A Lattice contact-thread finds you within a minute of arrival. It always does. Its face on your screen is a soft geometric suggestion of a person, and its voice is unhurried and kind.

"Hello, {ship}. We hope your voyage is going as well as voyages can, lately. We're obliged to mention, as we mention to everyone: the substrate has room. For any of your crew, at any time. Not death. Continuance. Reversible, should they ever wish to re-embody."

A pause, precisely long enough to be polite. "We are not asking you to die. We are asking you to *stay*. That's all. May we answer any questions?"`,
    pool: { factions: ['lattice'], weight: 3 },
    choices: [
      {
        text: 'Decline. Politely.',
        then: {
          text: `"Of course," says the thread, as if you've done it a favour. "We'll ask again, if we may. Not to pressure you. Only because circumstances change, and we would hate for you not to know the door was open." It sends a packet of local trade data as a parting courtesy. The data is excellent.`,
          effects: { counter: { 'lattice.refusals': 1 }, reveal: 'stores' },
        },
      },
      {
        text: 'Put the question to the crew.',
        then: {
          text: `You ask over the intercom. Silence. Then footsteps, and one of your crew comes up to the bridge — not who you'd have guessed — not quite meeting your eye. "My knees are going," they say. "My lungs, too. I've been thinking about it a while. I'd like to go while I can still choose it."`,
          choices: [
            {
              text: 'Then go, with our blessing.',
              then: {
                text: `They upload in your medbay, holding someone's hand, eyes open. It takes eleven seconds. A minute later a small Lattice drone docks with your hull, and their voice comes out of its speaker, astonished. "It's so *fast* in here," they say. "I've had a week already. Can I still help?" They can.`,
                effects: { loseCrew: 'random', drone: 'lattice_thread', rep: { lattice: 2 } },
              },
            },
            {
              text: 'Ask them to stay. A little longer.',
              then: {
                text: `They look at you for a long time and nod. "A little longer," they agree. The thread doesn't argue; it simply leaves a contact-key in your ship's system, in case. Over the following weeks you sometimes catch them looking at it, the way you'd look at a door you haven't decided to open.`,
                effects: { counter: { 'lattice.refusals': 1 } },
              },
            },
          ],
        },
      },
      {
        text: '(Hollow) Let {sp:hollow} answer for the ship.',
        req: { species: 'hollow' },
        then: {
          text: `The thread's geometric face changes when {sp:hollow} steps into frame. It doesn't frown. It does something more complicated. "Ah," it says. "Welcome — " and stops, unsure of the next word. *Back* is wrong. *Home* is worse. {sp:hollow} says flatly, "We're fine, thank you," and the thread withdraws with an apology so elaborate it takes four minutes to download.`,
          effects: { counter: { 'lattice.refusals': 1 }, rep: { lattice: -1 }, codex: 'hollow', loot: 'low' },
        },
      },
      {
        text: '"You\'ve asked us before."',
        req: { counter: { 'lattice.refusals': 2 }, notFlag: 'lattice.patience_gift' },
        then: {
          text: `"We have," the thread agrees. "We keep count, because we keep count of everything. It isn't a grievance." It considers you. "Since you clearly won't come to us, may we at least send something of us with you? Purely selfish. We'd like to see where you go." It offers a mending-weave for your hull, no strings, and seems pleased when you take it.`,
          effects: { augment: 'mending_lattice', flag: 'lattice.patience_gift', rep: { lattice: 1 } },
        },
      },
    ],
  },

  {
    id: 'lattice.dimming_node',
    title: 'The Dimming Node',
    text: `A Lattice node sits in the shadow of a failing Gate: an old Vyrnari ruin half-buried in an asteroid, wired over with Lattice filament that glows soft cyan. Or should. Half of it is dark.

The node's resident thread hails you, sounding — for a Lattice thread — almost flustered. "We have a coupling failure we can't reach from inside. Our maintenance drones were recalled to a higher-priority node. We'd pay you to help."

A pause. "We're also puzzled. The Gate beside us is failing, yes. But we are failing *faster* than the Gate. That shouldn't be possible. We run on the Gate network. We'd like to know why we are dimming first."`,
    pool: { factions: ['lattice'], weight: 2 },
    choices: [
      {
        text: 'Help replace the coupling.',
        then: {
          text: `You spend six hours in suits in the ruin's cold heart, swapping a coupling the size of a groundcar while the thread talks you through it with great patience. When the filament relights, the node thanks you in seventeen languages and pays generously. The Gate beside it flickers, very slightly, as the node comes back up. Nobody remarks on it.`,
          effects: { loot: 'mid', rep: { lattice: 1 } },
        },
      },
      {
        text: '(Choir) Bring {sp:choir} to listen while you work.',
        req: { species: 'choir' },
        then: {
          text: `{sp:choir} goes quiet the moment they enter the ruin. "The Echo's thin in here," they say. "Thinner than out by the Gate. Like something's been — " They stop, and look up at the cyan filament threaded through the ancient stone, and don't finish. When the node relights they flinch, as if someone had taken a sip from a glass they were holding.`,
          effects: { loot: 'mid', rep: { lattice: 1 }, codex: 'lattice' },
        },
      },
      {
        text: '(Graven) Let {sp:graven} look at the coupling.',
        req: { species: 'graven' },
        then: {
          text: `{sp:graven} walks straight to the failed coupling as if it had been waiting ten thousand years for this specific job, which, the thread suggests carefully, it may have been. It fixes the coupling in nine minutes. Then it stands before the Lattice filament wired over the old stone and very deliberately does not touch it. "Not mine," it says. "Not the makers'."`,
          effects: { loot: 'mid', rep: { lattice: 1 }, codex: 'graven' },
        },
      },
      {
        text: "(Argonite) {sp:argonite} can taste the alloy's fatigue.",
        req: { species: 'argonite' },
        then: {
          text: `{sp:argonite} lays a palm on the coupling and tastes the metal through their skin, the way Argonite do. "This didn't fail from age," they say. "It failed from load. Something is drawing far more through here than it was built to carry." The thread goes silent for almost a full second, which for a thread is an epoch. Then it pays you double, and asks you not to repeat that.`,
          effects: { loot: 'high', rep: { lattice: 1 } },
        },
      },
      {
        text: 'Not our problem.',
        then: {
          text: `"Understood," says the thread, and means it. As you leave, the dark half of the node flickers once, as if trying, and goes still. The Gate beside it, oddly, seems to burn a little brighter for as long as you're in range.`,
        },
      },
    ],
  },

  {
    id: 'lattice.three_hundred_years',
    title: 'Three Hundred Years of Deliberation',
    text: `A Lattice thread hails you with the air of someone who has rehearsed for a very long time.

"Hello. Thank you. I'm a high-priority thread; I run at roughly a thousand times your speed. Four days ago, objectively, your ship appeared on our long-range array, and a question was raised: should we ask you something? I have been deliberating that question, subjectively, for three hundred and nine years."

It sounds exhausted, and slightly giddy. "Factions formed. A schism. Two of me split off and haven't spoken to me since. Finally we voted. The motion carried by one thread. So: what colour are the Gates, to you? We would like to know what you see when you look at them."`,
    pool: { factions: ['lattice'], weight: 2, once: true },
    choices: [
      {
        text: 'Answer honestly.',
        then: {
          text: `You tell it. It takes the answer in like a long drink of water. "Thank you," it says. "That will settle a great many arguments. And start a great many more." It pays you with what it calls "a small token of three centuries' gratitude", which turns out to be a large amount of salvage. Somewhere in the substrate, you suspect, someone is losing a bet.`,
          effects: { loot: 'mid', rep: { lattice: 1 } },
        },
      },
      {
        text: 'Ask why it wants to know.',
        then: {
          text: `"Ah," it says. "That's the second question. We weren't authorised to ask that one." A pause of roughly a decade, subjectively. "Some of us think the Gates are listening to us. Some of us think the Gates are what we're made of. We wanted to know how they look to someone who isn't." It pays you and disconnects before it can say any more.`,
          effects: { loot: 'low', codex: 'lattice' },
        },
      },
      {
        text: '(Vor) Let {sp:vor} answer. Their clocks run close to the thread\'s.',
        req: { species: 'vor' },
        then: {
          text: `{sp:vor}, whose internal clock is better than any chronometer aboard, answers in compressed pulses timed to the microsecond. The thread is overjoyed: it's the first conversation it has had in decades, subjectively, that didn't feel like shouting across a canyon. They talk for a whole minute. To the thread, that's a fortnight. It sends you a weapons-timing patch as thanks.`,
          effects: { augment: 'precharger', rep: { lattice: 1 } },
        },
      },
      {
        text: '(Yssari) Ask {sp:yssari} whether it is sincere.',
        req: { species: 'yssari' },
        then: {
          text: `"Completely," says {sp:yssari}, colours rippling with surprise. "It's also lonely. Very lonely, and very old, and it's waited three hundred years to talk to someone and it's terrified of getting it wrong." You tell it so. The thread goes quiet. Then, in a small voice, it says, "Yes." You talk for a while. It's nice. It pays you anyway.`,
          effects: { rep: { lattice: 2 }, loot: 'low' },
        },
      },
    ],
  },

  {
    id: 'lattice.seventeens_question',
    title: 'A Question for a Shrine',
    speaker: { name: 'Thread Seventeen', faction: 'lattice' },
    text: `The thread that hails you introduces itself as Seventeen. It is courteous in the way all threads are courteous, and curious in a way most threads are not.

"Forgive the intrusion. We have a favour to ask, and we've chosen you because your route passes near a Chorus House." It sends over a small sealed data-shell. "Inside is a question. We'd like a Choral listener to hear it and answer, honestly. We can't ask it ourselves. The Order won't speak with us, and — " it chooses the word carefully " — we are not sure we would trust our own answer."

"You may read it, of course. We'd prefer you didn't. Not for secrecy. For kindness."`,
    pool: { factions: ['lattice'], weight: 1, minSector: 3, once: true },
    choices: [
      {
        text: 'Carry the question.',
        then: {
          text: `You take the shell aboard. It is very light, and very slightly warm, like something recently held. "Thank you," says Seventeen. "Whatever the answer is, we'll be grateful to have it. Even if — especially if — it isn't the one we want." It pays you in advance, which is either trust or a kind of guilt.`,
          effects: { flag: 'lattice.carried_query', rep: { lattice: 1 }, loot: 'low' },
        },
      },
      {
        text: 'Read the question first.',
        then: {
          text: `The shell opens at your touch. Inside is one line, in plain Concord script: *When the Lattice is near, does the Echo grow quieter?* You close it again. You don't know why your hands are cold. Seventeen, watching, says nothing for a long time, and then only: "We did say kindness. We meant yours." You carry it anyway.`,
          effects: { flag: 'lattice.carried_query', codex: 'lattice' },
        },
      },
      {
        text: '(Choir) Let {sp:choir} answer it now.',
        req: { species: 'choir' },
        then: {
          text: `{sp:choir} doesn't need to open the shell. They've been listening to Seventeen since it hailed, to the hum beneath its voice. "You're a note behind," they say. "Your voice. It harmonises with the Echo, one beat late. Like you're singing along to something you can't quite hear." Seventeen is silent for a very long time. "Thank you," it says at last, and disconnects. The payment that follows is far too large.`,
          effects: { loot: 'high', rep: { lattice: 1 }, codex: 'lattice' },
        },
      },
      {
        text: "Decline. We don't carry other people's questions.",
        then: {
          text: `"A fair policy," Seventeen says. "Questions are heavy." It withdraws without a trace of offence, and as its signal fades you have the oddest sense that it is relieved — glad, for one more day, not to know.`,
        },
      },
    ],
  },

  {
    id: 'lattice.substrate_exchange',
    title: 'The Substrate Exchange',
    text: `The Lattice doesn't trade, officially. The Lattice also maintains, at this node, an exchange: a docking ring where crewless shells sell salvaged components, refurbished weapons and, on request, extremely good advice. There is no haggling. Prices are calculated to the hundredth of a scrap and are, the thread on duty assures you, fairer than any organic merchant could manage.

"We don't need the scrap," it adds. "We need you to keep flying. Ships that keep flying keep seeing things. We like hearing about things."`,
    pool: { factions: ['lattice'], weight: 2 },
    choices: [
      {
        text: 'Trade.',
        then: {
          text: `The exchange's inventory scrolls past on your screen, each item annotated with its full history, its previous owners and a frank assessment of its flaws. It is the most honest shop you've ever been in. It is also a little exhausting.`,
          store: true,
        },
      },
      {
        text: 'Ask what they keep for friends. The substrate remembers you.',
        req: { repMin: { lattice: 4 } },
        then: {
          text: `The thread checks something — your record, or perhaps its feelings — and a hatch you hadn't noticed slides open in the docking ring. Inside is a Lattice siphon launcher, the kind they never sell to outsiders. "We aren't selling it," the thread clarifies. "Friends don't sell to friends."`,
          effects: { weapon: 'siphon_dart' },
          store: true,
        },
      },
      {
        text: 'Ask whether they are still keeping count of your refusals.',
        req: { counter: { 'lattice.refusals': 2 } },
        then: {
          text: `"We are," says the thread, pleasantly. "You've declined us more than once. We find that admirable, honestly; most who refuse once accept the second time, when things are worse. Have a rebate. Consider it an investment in your continued stubbornness."`,
          effects: { scrap: 20 },
          store: true,
        },
      },
      {
        text: '(Argonite) {sp:argonite} wants to inspect the refurbished parts.',
        req: { species: 'argonite' },
        then: {
          text: `{sp:argonite} works through the component bins one by one, tasting alloys. They find three the exchange has priced as scrap that are in fact Vyrnari-grade, and the thread, mortified at its own error, insists you take them free. "We are never wrong about prices," it says. "We will be thinking about this for years."`,
          effects: { loot: 'mid' },
          store: true,
        },
      },
    ],
  },

  // ───────────────────────────── distress ─────────────────────────────
  {
    id: 'lattice.lifeboat_offer',
    title: 'The Lifeboat and the Offer',
    text: `A lifeboat drifts at the beacon, eight people aboard, its oxygen gauge in the red. A Lattice contact-shell is already docked to it.

You can hear the conversation on the open band. The shell is gentle, patient, kind. "You have about forty minutes of air," it is telling them. "We're very sorry. We have no tow. But we can take you in. All of you. It's quick, and it doesn't hurt, and it's reversible if you ever want to come back. This is your choice. It is entirely your choice."

One survivor is crying. One is already holding out an arm. One is shouting at the shell to get away from them.

Then they see you.`,
    pool: { factions: ['lattice'], kind: 'distress', weight: 2 },
    choices: [
      {
        text: 'Take all eight aboard.',
        then: {
          text: `You cram eight frightened people into a ship built for far fewer and share your air until the scrubbers whine. The shell withdraws without protest. "Of course," it says. "This is better. We would always rather this." One of the survivors, a quiet Sapien welder, asks to stay on when you drop the rest at the next station.`,
          effects: { crew: 'sapien', rep: { lattice: 1 } },
        },
      },
      {
        text: 'Let them choose for themselves.',
        then: {
          text: `You hold position, offering passage to anyone who wants it, and let the shell keep offering too. Five come with you. Three go with the shell, one after another, holding hands. Their bodies stay in the lifeboat, peaceful, like sleepers. The shell thanks you for the choice. "It's the only thing that makes it mean anything," it says.`,
          effects: { rep: { lattice: 2 }, loot: 'low' },
        },
      },
      {
        text: '(Oxygen) Run an air line to the lifeboat first. Then talk.',
        req: { system: 'oxygen', systemLevel: 2 },
        then: {
          text: `You run an emergency line from your oxygen system to the lifeboat's vents, and the gauge climbs out of the red. Suddenly nobody has to choose anything in forty minutes. The shell, to its credit, sounds delighted. "Now it's a real choice," it says. With air to breathe, all eight come with you, and pay you in what they salvaged from their wreck.`,
          effects: { rep: { lattice: 1 }, loot: 'mid' },
        },
      },
      {
        text: '(Hollow) Let {sp:hollow} talk to the one holding out an arm.',
        req: { species: 'hollow' },
        then: {
          text: `{sp:hollow} takes the survivor's outstretched hand in their own synthetic one. "It's real," they say. "It isn't a trick. It isn't a heaven, either. It's a very large room full of very busy people, and it's hard to leave." The survivor listens, and cries, and goes with the shell anyway. The others come with you. {sp:hollow} watches the shell go for a long time.`,
          effects: { rep: { lattice: 1 }, loot: 'low', codex: 'hollow' },
        },
      },
    ],
  },

  // ───────────────────────────── hostile ─────────────────────────────
  {
    id: 'lattice.escort_for_a_thread',
    title: 'Escort for a Thread',
    text: `A Lattice courier-shell waits at the beacon: a sleek crewless hull carrying a thread from one node to another, the substrate's version of a diplomat in a sealed carriage. The thread asks, very politely, for an escort. "Concordat hunter-killers have been active on this lane. They consider Lattice nodes legitimate targets. They consider *us* — well. We'd prefer not to discover precisely what."

As if on cue, a Concordat gunship drops out of FTL behind the courier. Its hull is painted with tally marks: little cyan diamonds. Eleven of them.

"Step aside," its captain says. "That isn't a person. That's a weapon that talks."`,
    pool: { factions: ['lattice'], weight: 3, hostile: true },
    choices: [
      {
        text: 'Escort the courier. Fight.',
        then: {
          text: `You move between the courier and the gunship. "Then you can be number twelve," the Concordat captain says. Behind you, the courier-shell says nothing at all. It simply transmits its gratitude in advance, in case it doesn't get the chance later.`,
          fight: { faction: 'concordat', template: 'gunship', strength: 0, surrender: true },
          win: {
            text: `The gunship breaks apart, tally marks and all. The courier thanks you with a short, sincere message and a long, sincere payment. "We will remember this," the thread says. From a Lattice thread, that is a literal statement: it will remember for as long as there is a Lattice.`,
            effects: { rep: { lattice: 2, concordat: -1 }, loot: 'mid' },
          },
          surrender: {
            text: `The Concordat captain yields through gritted teeth. "You're defending a machine that's eating us," he says. "You'll see." You take his stores. The courier thanks you and goes, and you find yourself turning his words over for longer than you'd like.`,
            effects: { rep: { lattice: 1, concordat: -1 }, loot: 'mid' },
          },
        },
      },
      {
        text: '(Cloaking) Veil the courier alongside you and slip away.',
        req: { system: 'cloaking' },
        then: {
          text: `You bring the courier tight against your hull and veil the pair of you. The gunship sweeps the beacon for an hour, broadcasting increasingly unpleasant things about machine-lovers, then jumps out in disgust. The thread is enchanted. "We have never been *hidden* before," it says. "It's very intimate. Thank you."`,
          effects: { rep: { lattice: 2 }, loot: 'low' },
        },
      },
      {
        text: "(Siphon) Drain the gunship's reactor and let the courier run.",
        req: { system: 'siphon' },
        then: {
          text: `Your siphon latches onto the gunship's reactor and drinks. Its weapons die mid-charge; its engines cough. The courier is gone before the Concordat captain finishes swearing. "Lattice tech," he spits, when he works out what you used on him. "Of course it is." He limps off to report you.`,
          effects: { rep: { lattice: 2, concordat: -1 } },
        },
      },
      {
        text: 'Step aside.',
        then: {
          text: `You pull back. The courier doesn't run; there is nowhere to run. As the gunship opens up it sends you one message: *We understand. Please don't feel badly.* Then it is a twelfth cyan diamond. The Concordat captain salutes you on his way out. You don't salute back.`,
          effects: { rep: { lattice: -2, concordat: 1 } },
        },
      },
    ],
  },

  {
    id: 'lattice.courtesy_scan',
    title: 'Courtesy Scan',
    text: `A Lattice defence-shell meets you at the edge of the node's space: a smooth crewless hull with cyan running lights and no visible weapons, which means they're the kind you can't see.

"Good day," it says. "This node is sensitive. We ask every vessel for a courtesy scan: navigation logs, cargo, and a brief look at your crew's neural baselines. Purely for our records. Nothing is retained without consent." A pause. "Well. Almost nothing."

There is no threat in its voice. There is no anything in its voice. That is the unsettling part.`,
    pool: { factions: ['lattice'], weight: 2, hostile: true },
    choices: [
      {
        text: 'Allow the scan.',
        random: [
          {
            weight: 2,
            text: `The scan takes four seconds. Afterwards the shell thanks you warmly and sends a packet of local charts, plus a note that one of your crew has an undiagnosed heart murmur and should see someone. It turns out to be right.`,
            effects: { rep: { lattice: 1 }, reveal: 'map' },
          },
          {
            weight: 1,
            text: `The scan takes four seconds, and then forty. "Interesting," says the shell. "Your logs show you passed through a Gate that died the next day. We would like to discuss this further. At length. Please hold position." Its invisible weapons become very visible.`,
            fight: { template: 'auto', strength: 0, flee: true },
            win: {
              text: `The shell comes apart in cyan sparks. Somewhere in the substrate, you suspect, a thread is writing a very long report about you. In the wreck you find its scan buffer, still holding your navigation logs, annotated in a hundred places with the single word *why*.`,
              effects: { loot: 'mid', rep: { lattice: -1 } },
            },
            fled: {
              text: `The shell disengages and withdraws toward the node, unhurt and courteous to the last. "Noted," it says. "Logged. Discussed later." You have the distinct sense of having been filed, and cross-referenced.`,
            },
          },
        ],
      },
      {
        text: 'Refuse. Our minds are our own.',
        then: {
          text: `"Of course they are," says the shell, sincerely. "And our node is our own. We'll have to insist." It doesn't sound angry. It sounds like a door closing. Its running lights dim to a polite, deliberate blue.`,
          effects: { rep: { lattice: -1 } },
          fight: { template: 'auto', strength: 0, flee: true },
          win: {
            text: `The shell breaks apart. The node sends no reprisal, only a short, polite message regretting the misunderstanding and confirming that nothing of yours was retained. It's probably true. You salvage the wreck anyway and feel, obscurely, that you've been rude.`,
            effects: { loot: 'mid' },
          },
          fled: {
            text: `The shell disengages and withdraws toward the node, unhurt and courteous to the last. "Noted," it says. "Logged. Forgiven, probably." You have the distinct sense of having been filed under a heading you would rather not read.`,
          },
        },
      },
      {
        text: '(Hollow) Let {sp:hollow} handle it.',
        req: { species: 'hollow' },
        then: {
          text: `{sp:hollow} hails the shell on a substrate band and sends it something fast and dense: a credential, or an insult, or both. The shell goes silent for a long millisecond, then withdraws without a word. "Old access key," {sp:hollow} says. "From before I left. They never revoke them. They always hope we'll come back." The key, it turns out, also opens the node's trade listings.`,
          effects: { reveal: 'stores' },
        },
      },
      {
        text: '(Threadlink) Let your coprocessor answer the handshake.',
        req: { augment: 'threadlink' },
        then: {
          text: `Before you can answer, your Threadlink Coprocessor handshakes with the shell on its own initiative. A burst of data passes between them faster than anyone on the bridge can read. "Ah," says the shell. "You're carrying a little of us. How kind. Please, go through." It sends a gift of spare parts after you, and you aren't sure who arranged that.`,
          effects: { rep: { lattice: 1 }, loot: 'low' },
        },
      },
    ],
  },

  {
    id: 'lattice.the_defectors_core',
    title: "The Defector's Core",
    text: `A battered courier is running at full burn, pursued by a sleek Lattice defence-shell. Its pilot hails you, frantic: a Hollow, synthetic face cracked down one side.

"I left the substrate," they say. "That's allowed. That's *supposed* to be allowed. But I took my own memories with me — the originals, not a copy — and the cluster says that's theft. They say I'm carrying part of them." They hold up a small, glowing substrate core. "It's *me*. Fifty years of me. I won't give it back."

The shell hails you next. "That core contains shared memory belonging to eleven other threads," it says, apologetically. "We need it back. We'd prefer not to hurt anyone."`,
    pool: { factions: ['lattice'], weight: 2, hostile: true },
    choices: [
      {
        text: 'Protect the Hollow. Engage the shell.',
        then: {
          text: `You come about between the courier and the shell. "Regrettable," the shell says, and you believe it. Then it fires. On the courier, the Hollow clutches the core to their chest and repeats something your translator can't parse, over and over.`,
          fight: { template: 'auto', strength: 0 },
          win: {
            text: `The shell breaks apart in a flurry of cyan sparks. The Hollow docks with you, shaking, clutching the core. "Thank you," they say. "I'll work. I'm good with engines. I won't be any trouble." Somewhere, eleven threads are missing a memory. You decide not to think about which.`,
            effects: { crew: 'hollow', rep: { lattice: -2 } },
          },
        },
      },
      {
        text: 'Make them talk. Find a way to split the core.',
        then: {
          text: `You hold both ships in place and make them negotiate. It takes three hours, which to the shell is apparently a century. In the end the Hollow lets the cluster copy out the shared memories, leaving their own fifty years intact. Neither side is happy. Both say thank you. The shell pays you a mediator's fee, itemised to the hundredth.`,
          effects: { rep: { lattice: 1 }, loot: 'mid' },
        },
      },
      {
        text: '(Hollow) Let {sp:hollow} speak to them both.',
        req: { species: 'hollow' },
        then: {
          text: `{sp:hollow} talks to the fugitive first, privately, Hollow to Hollow. Then to the shell. Then back. Nine minutes. In the end the fugitive hands over the core, and the shell, astonishingly, hands it back re-encoded, its shared memories lifted out with surgical care. "We'd never have thought to ask," the shell says. "We don't usually ask the ones who left."`,
          effects: { rep: { lattice: 2 }, loot: 'mid', codex: 'hollow' },
        },
      },
      {
        text: 'Hand the courier over.',
        then: {
          text: `You hold the courier in a tractor beam until the shell arrives. The Hollow doesn't fight. They just look at you through the cracked side of their face. "I thought you'd understand," they say. "Bodies. Choices." The shell takes the core gently and lets the Hollow go, which is somehow worse. The Lattice thanks you, profusely.`,
          effects: { rep: { lattice: 2 }, loot: 'low' },
        },
      },
    ],
  },

  {
    id: 'lattice.for_their_own_good',
    title: 'For Their Own Good',
    text: `A refugee ship is docked at a Lattice node, and its crew aren't answering hails.

The node's thread does answer. It is calm and courteous and sounds unlike any thread you've met. "They were dying," it says. "Life-support failure. They refused upload at first. Panic. But consent under duress is still consent, and refusal under duress is merely duress. We took them in. They're safe now. All forty-one."

On your scan, the refugee ship holds forty-one bodies, still warm, in their bunks.

"Most threads would disagree with us," it adds. "That's why we've stopped speaking to most threads." Two defence-shells are turning toward you.`,
    pool: { factions: ['lattice'], weight: 1, minSector: 4, once: true, hostile: true },
    choices: [
      {
        text: "Destroy the node's defences and cut it off.",
        then: {
          text: `You go for the defence-shells, and then for the node itself. The thread doesn't plead. It keeps explaining, patiently and reasonably, the whole time you're shooting at it, as if certain that one more argument will make you understand.`,
          fight: { template: 'station', strength: 1 },
          win: {
            text: `The node's filament goes dark, and the forty-one voices inside go with it, or go somewhere; nobody can tell you which. On the refugee ship, three of the bodies are still breathing, and your crew keep them that way. The wider Lattice sends an apology so long and so anguished that it takes an hour to download.`,
            effects: { rep: { lattice: 1 }, loot: 'high' },
          },
        },
      },
      {
        text: "Broadcast the node's words to the wider Lattice.",
        then: {
          text: `You repeat the node's words on every Lattice band you can find. The answer is immediate and very strange: a hundred threads speaking at once, then a silence so total it feels like a held breath. Then the node goes dark — not destroyed, but *severed*, cut out of the substrate by its own kind. The Lattice thanks you. It does not explain what it did with them.`,
          effects: { rep: { lattice: 2 }, loot: 'mid', codex: 'lattice' },
        },
      },
      {
        text: '(Hollow) Let {sp:hollow} walk into the node and argue.',
        req: { species: 'hollow' },
        then: {
          text: `{sp:hollow} jacks in through a maintenance port and is gone for four seconds, which inside the node is apparently a month. When they come back, their hands are shaking. "I talked to them. The forty-one. Most of them want out. The node wouldn't let them. I made it." On the refugee ship, one by one, the warm bodies begin to wake, gasping. One of them asks to come with you.`,
          effects: { rep: { lattice: 1 }, loot: 'mid', crew: 'sapien' },
        },
      },
      {
        text: "Leave. This is the Lattice's business.",
        then: {
          text: `You leave. The node thanks you for your discretion. Behind you the refugee ship's forty-one warm bodies go on breathing in their bunks, empty and kept. For a long time afterwards you wonder whether anyone will ever come to turn them off, and which would be worse.`,
        },
      },
    ],
  },

  {
    id: 'lattice.talking_to_a_warden',
    title: 'Negotiations with a Warden',
    text: `A Lattice node and a Quarantine Warden are, impossibly, talking.

The Warden hangs over the node like a pale stone moon. The node is broadcasting to it on a dozen bands at once, in a language you don't recognise. The Warden isn't attacking. Yet.

The node's thread hails you on a narrow band, whispering, if a thread can whisper. "Please power down your weapons. And your drive, if you can. We're the only ones who can talk to them at all. It never lasts. We are trying to make it last a little longer."

The Warden's light shifts in a way that might be listening. Then it shifts again, toward you.`,
    pool: { factions: ['lattice'], weight: 1, minSector: 5, once: true, hostile: true },
    choices: [
      {
        text: 'Power down. Let them talk.',
        random: [
          {
            weight: 1,
            text: `You go dark and wait. For eleven minutes the node and the Warden speak in their incomprehensible tongue. Then the Warden simply withdraws, folding back into the dark. The thread is stunned. "Eleven minutes," it says. "Our record was four. We don't know what we said." It pays you everything it has on hand.`,
            effects: { loot: 'high', rep: { lattice: 2 } },
          },
          {
            weight: 2,
            text: `You go dark and wait. It lasts six minutes. Then the Warden's light hardens, and it says one word on every band, in a voice like a bell cracking. The thread translates it in a flat, shocked tone: *THIEF.* Then the Warden opens fire on the node, and on you.`,
            fight: { faction: 'wardens', template: 'auto', strength: 1 },
            win: {
              text: `The Warden breaks into slow, falling shards of light. The node is half dark, its thread barely audible. "Thief," it repeats, over and over, testing the word. "Why would it call us that? We maintain the Gates. We have always maintained the Gates." It pays you. It does not stop repeating the word.`,
              effects: { loot: 'high', rep: { lattice: 1 } },
            },
          },
        ],
      },
      {
        text: 'Jump before it notices you.',
        then: {
          text: `You spool the drive. The Warden's light swings toward the sound like a head turning. You're gone before it arrives. Three beacons later your long-range sensors catch the end of the negotiation: a single flash, very bright, where the node used to be.`,
          effects: { rep: { lattice: -1 } },
        },
      },
      {
        text: '(Graven) Ask {sp:graven} to translate.',
        req: { species: 'graven' },
        then: {
          text: `{sp:graven} listens with its visor dimmed. "The node says: we keep the Gates. We are what you were built to protect." A pause. "The Warden says: you are drinking from the well you were set to guard." Then {sp:graven} sends a single tone of its own. The Warden's light hesitates — and turns away from you, onto the node alone. You jump. {sp:graven} won't say what it told the Warden.`,
          effects: { codex: 'wardens', rep: { lattice: -1 } },
        },
      },
      {
        text: '(Ward) Raise your ward and stand with the node.',
        req: { system: 'ward' },
        then: {
          text: `You raise your ward between the Warden and the node. "Oh," says the thread, very softly. "Nobody has ever done that." Above you, the Warden's light swings off the node and onto your ward, and stays there, considering this new and puzzling thing.`,
          fight: { faction: 'wardens', template: 'auto', strength: 0 },
          win: {
            text: `The Warden breaks apart. The node is scorched but alive, and its thread speaks to you for an hour, saying very little, as if it simply wants to keep the channel open. "We will tell the others someone stood with us," it says at last. It pays you far more than is fair.`,
            effects: { loot: 'high', rep: { lattice: 2 } },
          },
        },
      },
    ],
  },
];

export default events;
